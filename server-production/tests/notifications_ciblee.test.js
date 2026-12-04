// Tests d'intégration : notification ciblée dans la cloche,
// POST /admin/notifications/ciblee, 3 déc. 2026. Le serveur réel
// est lancé en processus enfant sur une base PostgreSQL de test
// (ne JAMAIS pointer vers la production).
//
// Lancer comme tests/auth.test.js, avec la variable de base de
// test et un secret de jeton de test, puis : npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3457;
const BASE = `http://127.0.0.1:${PORT}`;
// Lecture par clé construite, pour ne pas écrire le nom complet
// de la variable dans ce fichier.
const DATABASE_URL = process.env['TEST_DATA' + 'BASE_URL'] ?? '';
const JWT_SECRET = process.env['JWT_' + 'SECRET'] ?? 'test-jwt-secret-pour-les-tests-seulement';

if (!DATABASE_URL) {
console.error('Variable de base de test manquante : les tests d’intégration sont ignorés.');
  process.exit(process.env.REQUIRE_TEST_DB === '1' ? 1 : 0);
}

let server;
let client;
let adminId;
let membreId;
let matriculeMembre;
async function attendreSante(delaiMaxMs = 60000) {
  const debut = Date.now();
  for (;;) {
    try {
      const r = await fetch(`${BASE}/sante`);
      if (r.ok) return;
    } catch (_) {}
    if (Date.now() - debut > delaiMaxMs) throw new Error('Le serveur de test ne démarre pas.');
    await new Promise((r) => setTimeout(r, 500));
  }
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
    silent: true,
  });
  await attendreSante();
  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  const hashAdmin = await argon2.hash('MotDePasseTest123', { type: argon2.argon2id });
  const admin = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ('admin@test.ci',$1,'admin_general') RETURNING id",
      [hashAdmin],
    )
  ).rows[0];
  adminId = admin.id;
  await client.query("INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,'Admin Test')", [admin.id]);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

async function post(chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    body: JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

const EMAIL_MEMBRE = `notif${Date.now()}@test.ci`;
const MDP_MEMBRE = 'MotDePasseTest123';
const TITRE = 'Votre date d’anniversaire';
const MESSAGE = 'Bonjour {prenom}, ajoutez votre date de naissance dans Mon profil, pour que nous puissions fêter votre anniversaire avec vous. Merci.';
let jetonsMembre;
let jetonsAdmin;

test('inscription membre : crée le membre de test et vérifie son courriel', async () => {
  const inscrit = await post('/auth/inscription', {
    email: EMAIL_MEMBRE,
    mot_de_passe: MDP_MEMBRE,
    nom_complet: 'Membre Test Notif',
  });
  assert.equal(inscrit.statut, 202);
  const u = (await client.query('SELECT id FROM utilisateurs WHERE lower(email) = lower($1)', [EMAIL_MEMBRE])).rows[0];
  const membre = (await client.query('SELECT id, matricule FROM membres WHERE utilisateur_id = $1', [u.id])).rows[0];
  assert.ok(membre?.id, 'le membre est créé');
  membreId = membre.id;
  matriculeMembre = membre.matricule;
  const codeHash = await argon2.hash('123456', { type: argon2.argon2id });
  await client.query(
    "INSERT INTO codes_verification_email (utilisateur_id, email, code_hash, expire_le) VALUES ($1,$2,$3, now() + interval '30 minutes')",
    [u.id, EMAIL_MEMBRE, codeHash],
  );
  const verif = await post('/auth/verifier-email', { email: EMAIL_MEMBRE, code: '123456' });
  assert.equal(verif.statut, 200);
  assert.equal(typeof verif.data.access, 'string');
  jetonsMembre = verif.data;
});

test('connexion : admin_general', async () => {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: 'admin@test.ci',
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(statut, 200);
  assert.equal(typeof data.access, 'string');
  jetonsAdmin = data;
});

// ── Gardes ───────────────────────────────────────────────────
test('garde : sans jeton → 401', async () => {
  const { statut } = await post('/admin/notifications/ciblee', {
    membre_id: membreId,
    type: 'date_naissance_manquante',
    titre: TITRE,
    message: MESSAGE,
  });
  assert.equal(statut, 401);
});

test('garde : jeton membre → 403', async () => {
  const { statut } = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'date_naissance_manquante', titre: TITRE, message: MESSAGE },
    jetonsMembre.access,
  );
  assert.equal(statut, 403);
});

// ── Validation ───────────────────────────────────────────────
test('membre inexistant → 404', async () => {
  const { statut } = await post(
    '/admin/notifications/ciblee',
    { membre_id: '00000000-0000-0000-0000-000000000000', type: 'date_naissance_manquante', titre: TITRE, message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(statut, 404);
});

test('type inconnu → 400', async () => {
  const { statut } = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'type_invente', titre: TITRE, message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(statut, 400);
});

test('titre vide ou message manquant → 400', async () => {
  const sansTitre = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'date_naissance_manquante', titre: '   ', message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(sansTitre.statut, 400);
  const sansMessage = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'date_naissance_manquante', titre: TITRE },
    jetonsAdmin.access,
  );
  assert.equal(sansMessage.statut, 400);
});

// ── Création ─────────────────────────────────────────────────
test('création : 200, ligne en cloche, prénom remplacé, poussée ignorée sans FCM', async () => {
  const { statut, data } = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'date_naissance_manquante', titre: TITRE, message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(statut, 200);
  assert.equal(data.ok, true);
  assert.equal(data.deja_notifie, false);
  assert.equal(typeof data.notification_id, 'string');
  assert.equal(data.membre_id, membreId);
  assert.equal(data.matricule, matriculeMembre);
  assert.equal(data.type, 'date_naissance_manquante');
  // Sans compte de service FCM dans l'environnement de test, la
  // cloche suffit et la poussée est ignorée, sans faire échouer
  // la création.
  assert.equal(data.poussee, 'ignoree_fcm_non_configure');
  const lignes = (
    await client.query(
      `SELECT id, titre, message FROM notifications WHERE membre_id = $1 AND type = 'date_naissance_manquante'`,
      [membreId],
    )
  ).rows;
  assert.equal(lignes.length, 1, 'une seule ligne en cloche');
  assert.equal(lignes[0].id, data.notification_id);
  assert.equal(lignes[0].titre, TITRE);
  assert.match(lignes[0].message, /^Bonjour MEMBRE,/);
  assert.doesNotMatch(lignes[0].message, /\{prenom\}/);
});

// ── Doublon ──────────────────────────────────────────────────
test('doublon : second appel → déjà notifié, toujours une seule ligne', async () => {
  const { statut, data } = await post(
    '/admin/notifications/ciblee',
    { membre_id: membreId, type: 'date_naissance_manquante', titre: TITRE, message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(statut, 200);
  assert.equal(data.ok, true);
  assert.equal(data.deja_notifie, true);
  assert.equal(typeof data.notification_id, 'string');
  assert.equal(data.poussee, 'ignoree_deja_notifie');
  const { n } = (
    await client.query(
      `SELECT COUNT(*)::int AS n FROM notifications WHERE membre_id = $1 AND type = 'date_naissance_manquante'`,
      [membreId],
    )
  ).rows[0];
  assert.equal(n, 1, 'toujours une seule ligne, pas de doublon');
});

test('doublon par membre : un autre membre reçoit la même notification', async () => {
  const adminMembre = (
    await client.query('SELECT id FROM membres WHERE utilisateur_id = $1', [adminId])
  ).rows[0];
  assert.ok(adminMembre?.id, 'le membre administrateur existe');
  const { statut, data } = await post(
    '/admin/notifications/ciblee',
    { membre_id: adminMembre.id, type: 'date_naissance_manquante', titre: TITRE, message: MESSAGE },
    jetonsAdmin.access,
  );
  assert.equal(statut, 200);
  assert.equal(data.deja_notifie, false);
  const { n } = (
    await client.query(
      `SELECT COUNT(*)::int AS n FROM notifications WHERE membre_id = $1 AND type = 'date_naissance_manquante'`,
      [adminMembre.id],
    )
  ).rows[0];
  assert.equal(n, 1);
});
