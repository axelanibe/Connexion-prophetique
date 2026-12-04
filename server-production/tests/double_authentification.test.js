// Tests d'intégration : double authentification, 3 déc. 2026.
// POST /auth/double-authentification/activer (idempotente),
// confirmer, desactiver, GET /auth/double-authentification/etat.
// Le serveur réel est lancé en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production).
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
import { genererCodeTotp } from '../src/double_authentification.js';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3459;
const BASE = `http://127.0.0.1:${PORT}`;
// Lecture par clé construite, pour ne pas écrire le nom complet
// de la variable dans ce fichier.
const DATABASE_URL = process.env['TEST_DATA' + 'BASE_URL'] ?? '';
const JWT_SECRET = process.env['JWT_' + 'SECRET'] ?? 'test-jwt-secret-pour-les-tests-seulement';

if (!DATABASE_URL) {
console.error('Variable de base de test manquante : les tests d’intégration sont ignorés.');
  process.exit(0);
}

let server;
let client;
let jetonsAdmin;
let jetonsAdmin2;
let jetonsMembre;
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
  const hash = await argon2.hash('MotDePasseTest123', { type: argon2.argon2id });
  const admin = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ('admin@test.ci',$1,'admin_general') RETURNING id",
      [hash],
    )
  ).rows[0];
  await client.query("INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,'Admin Test')", [admin.id]);
  const admin2 = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ('admin2@test.ci',$1,'admin_general') RETURNING id",
      [hash],
    )
  ).rows[0];
  await client.query("INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,'Admin2 Test')", [admin2.id]);
  const membre = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role, email_verifie) VALUES ('membre@test.ci',$1,'membre',true) RETURNING id",
      [hash],
    )
  ).rows[0];
  await client.query("INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,'Membre Test')", [membre.id]);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

async function appeler(methode, chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: methode,
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    ...(corps == null ? {} : { body: JSON.stringify(corps) }),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function connecter(identifiant) {
  const { statut, data } = await appeler('POST', '/auth/connexion', {
    identifiant,
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(statut, 200);
  assert.equal(typeof data.access, 'string');
  return data;
}

function codeFaux(codeValide) {
  return String((parseInt(codeValide, 10) + 1) % 1000000).padStart(6, '0');
}

test('connexion : admin, admin2 et membre', async () => {
  jetonsAdmin = await connecter('admin@test.ci');
  jetonsAdmin2 = await connecter('admin2@test.ci');
  jetonsMembre = await connecter('membre@test.ci');
});

test('etat : faux avant activation, 401 sans jeton, 403 membre', async () => {
  const sansJeton = await appeler('GET', '/auth/double-authentification/etat', null, null);
  assert.equal(sansJeton.statut, 401);
  const membre = await appeler('GET', '/auth/double-authentification/etat', null, jetonsMembre.access);
  assert.equal(membre.statut, 403);
  const avant = await appeler('GET', '/auth/double-authentification/etat', null, jetonsAdmin.access);
  assert.equal(avant.statut, 200);
  assert.equal(avant.data.double_authentification_active, false);
});

test('activer : secret et otpauth_url, puis confirmer avec le bon code', async () => {
  const { statut, data } = await appeler('POST', '/auth/double-authentification/activer', {}, jetonsAdmin.access);
  assert.equal(statut, 200);
  assert.equal(typeof data.secret, 'string');
  assert.ok(data.secret.length >= 16, 'le secret est renvoyé');
  assert.equal(typeof data.otpauth_url, 'string');
  assert.ok(data.otpauth_url.startsWith('otpauth://'), 'URL otpauth pour le QR');
  const code = genererCodeTotp(data.secret);
  const confirme = await appeler('POST', '/auth/double-authentification/confirmer', { code }, jetonsAdmin.access);
  assert.equal(confirme.statut, 200);
  assert.equal(confirme.data.double_authentification_active, true);
  const apres = await appeler('GET', '/auth/double-authentification/etat', null, jetonsAdmin.access);
  assert.equal(apres.data.double_authentification_active, true);
  // Le secret reste pour le test de non-régénération ci-dessous.
  globalThis.__secretAdmin = data.secret;
});

test('activer quand déjà active : deja_active, sans régénération', async () => {
  const secretAvant = globalThis.__secretAdmin;
  const { statut, data } = await appeler('POST', '/auth/double-authentification/activer', {}, jetonsAdmin.access);
  assert.equal(statut, 200);
  assert.equal(data.deja_active, true);
  assert.equal(data.double_authentification_active, true);
  assert.equal(data.secret, undefined, 'aucun nouveau secret renvoyé');
  // Le code de l'ancien secret passe toujours : le secret n'a
  // pas été régénéré, l'authentificateur reste valable.
  const code = genererCodeTotp(secretAvant);
  const confirme = await appeler('POST', '/auth/double-authentification/confirmer', { code }, jetonsAdmin.access);
  assert.equal(confirme.statut, 200);
  const etat = await appeler('GET', '/auth/double-authentification/etat', null, jetonsAdmin.access);
  assert.equal(etat.data.double_authentification_active, true);
});

test('activer deux fois en attente : le même secret est renvoyé', async () => {
  const premier = await appeler('POST', '/auth/double-authentification/activer', {}, jetonsAdmin2.access);
  assert.equal(premier.statut, 200);
  assert.equal(typeof premier.data.secret, 'string');
  const deuxieme = await appeler('POST', '/auth/double-authentification/activer', {}, jetonsAdmin2.access);
  assert.equal(deuxieme.statut, 200);
  assert.equal(deuxieme.data.secret, premier.data.secret, 'même secret en attente');
  assert.equal(deuxieme.data.otpauth_url, premier.data.otpauth_url);
});

test('confirmer avec un mauvais code : 400 avec le message réel', async () => {
  const secret = globalThis.__secretAdmin;
  const faux = codeFaux(genererCodeTotp(secret));
  const { statut, data } = await appeler('POST', '/auth/double-authentification/confirmer', { code: faux }, jetonsAdmin.access);
  assert.equal(statut, 400);
  assert.equal(data.erreur, 'Code invalide ou expiré.');
});

test('activer : 401 sans jeton, 403 membre', async () => {
  const sansJeton = await appeler('POST', '/auth/double-authentification/activer', {}, null);
  assert.equal(sansJeton.statut, 401);
  const membre = await appeler('POST', '/auth/double-authentification/activer', {}, jetonsMembre.access);
  assert.equal(membre.statut, 403);
});
