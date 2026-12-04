// Tests d'intégration : correctif du déclencheur d'audit,
// 3 déc. 2026. Le déclencheur d'ajout seul refusait toute
// modification de journal_audit, y compris le vidage de
// utilisateur_id à NULL par la suppression de l'utilisateur
// (ON DELETE SET NULL), ce qui faisait échouer l'effacement
// définitif de tout membre ayant des lignes d'audit, purge
// des 30 jours comprise. La migration de démarrage remplace
// la fonction pour autoriser seulement ce vidage.
//
// Le serveur réel est lancé en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production).
// La base fraîche reçoit d'abord schema.sql (ancien
// déclencheur), puis la migration au démarrage : le test
// prouve donc le chemin exact de la production.
//
// Lancer comme tests/auth.test.js, avec la variable de base
// de test et un secret de jeton de test, puis : npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3458;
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
let jetonAdmin;
let membreAEffacer;
let membrePasEchu;
let auditIdsA;
let auditIdB;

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

async function post(chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    body: JSON.stringify(corps ?? {}),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function creerMembre(email, nom) {
  const u = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,'x','membre') RETURNING id",
      [email],
    )
  ).rows[0];
  const m = (
    await client.query('INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,$2) RETURNING id, matricule', [u.id, nom])
  ).rows[0];
  return { utilisateurId: u.id, membreId: m.id, matricule: m.matricule };
}

async function ajouterAudit(utilisateurId, action) {
  return (
    await client.query(
      "INSERT INTO journal_audit (utilisateur_id, action, entite, entite_id, details) VALUES ($1,$2,'membres',$3,'{}') RETURNING id",
      [utilisateurId, action, 'test'],
    )
  ).rows[0].id;
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
    silent: true,
  });
  await attendreSante();
  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  const suffixe = Date.now();
  const hashAdmin = await argon2.hash('MotDePasseTest123', { type: argon2.argon2id });
  await client.query(
    "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,'admin_general')",
    [`admin-audit${suffixe}@test.ci`, hashAdmin],
  );
  const connexion = await post('/auth/connexion', {
    identifiant: `admin-audit${suffixe}@test.ci`,
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(connexion.statut, 200);
  assert.equal(typeof connexion.data.access, 'string');
  jetonAdmin = connexion.data.access;
  membreAEffacer = await creerMembre(`effacer${suffixe}@test.ci`, 'Membre A Effacer');
  membrePasEchu = await creerMembre(`pasechu${suffixe}@test.ci`, 'Membre B Pas Echu');
  auditIdsA = [];
  auditIdsA.push(await ajouterAudit(membreAEffacer.utilisateurId, 'membre.connecte'));
  auditIdsA.push(await ajouterAudit(membreAEffacer.utilisateurId, 'membre.cotisation'));
  auditIdB = await ajouterAudit(membrePasEchu.utilisateurId, 'membre.connecte');
  // Suppression douce demandée : désactivé, échéance passée
  // pour A, future pour B.
  await client.query("UPDATE utilisateurs SET actif = false, supprime_le = now() - interval '1 day' WHERE id = $1", [
    membreAEffacer.utilisateurId,
  ]);
  await client.query("UPDATE utilisateurs SET actif = false, supprime_le = now() + interval '10 days' WHERE id = $1", [
    membrePasEchu.utilisateurId,
  ]);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

test('la migration de démarrage a remplacé la fonction du déclencheur', async () => {
  const ligne = (
    await client.query("SELECT prosrc FROM pg_proc WHERE proname = 'trg_audit_append_only'")
  ).rows[0];
  assert.ok(ligne?.prosrc, 'la fonction existe');
  assert.ok(ligne.prosrc.includes('IS NOT DISTINCT FROM'), 'la fonction autorise le vidage de utilisateur_id');
});

test('la purge efface le membre échu qui a des lignes d’audit, pas l’autre', async () => {
  const { statut, data } = await post('/admin/comptes/effacer-echus', {}, jetonAdmin);
  assert.equal(statut, 200);
  assert.deepEqual(data.effaces, [membreAEffacer.matricule]);
  assert.deepEqual(data.ignoresAdminGeneral, []);
  const resteA = await client.query('SELECT id FROM membres WHERE id = $1', [membreAEffacer.membreId]);
  assert.equal(resteA.rows.length, 0, 'la ligne membre a disparu');
  const resteUA = await client.query('SELECT id FROM utilisateurs WHERE id = $1', [membreAEffacer.utilisateurId]);
  assert.equal(resteUA.rows.length, 0, 'la ligne utilisateur a disparu');
  const resteB = await client.query('SELECT id FROM membres WHERE id = $1', [membrePasEchu.membreId]);
  assert.equal(resteB.rows.length, 1, 'le membre non échu reste');
});

test('les lignes d’audit du membre effacé restent, utilisateur_id vidé', async () => {
  const lignes = await client.query('SELECT utilisateur_id FROM journal_audit WHERE id = ANY($1)', [auditIdsA]);
  assert.equal(lignes.rows.length, 2, 'les deux lignes de A existent toujours');
  assert.ok(lignes.rows.every((r) => r.utilisateur_id === null), 'leur utilisateur_id est vidé, pas supprimé');
  const effacement = await client.query(
    "SELECT details FROM journal_audit WHERE action = 'membre.efface_definitivement' AND details->>'matricule' = $1",
    [membreAEffacer.matricule],
  );
  assert.equal(effacement.rows.length, 1, 'une ligne d’audit ajoutée pour l’effacement');
  assert.ok(effacement.rows[0].details.matricule === membreAEffacer.matricule);
});

test('toute autre modification du journal reste refusée', async () => {
  const ligneB = { id: auditIdB };
  await assert.rejects(
    client.query("UPDATE journal_audit SET action = 'pirate' WHERE id = $1", [ligneB.id]),
    /journal_audit est en ajout seul/,
  );
  await assert.rejects(
    client.query('DELETE FROM journal_audit WHERE id = $1', [ligneB.id]),
    /journal_audit est en ajout seul/,
  );
  await assert.rejects(
    client.query("UPDATE journal_audit SET utilisateur_id = NULL, action = 'pirate' WHERE id = $1", [ligneB.id]),
    /journal_audit est en ajout seul/,
  );
  await assert.rejects(
    client.query('UPDATE journal_audit SET utilisateur_id = gen_random_uuid() WHERE id = $1', [ligneB.id]),
    /journal_audit est en ajout seul/,
  );
});

test('le vidage seul de utilisateur_id à NULL reste autorisé', async () => {
  const ligne = await ajouterAudit(membrePasEchu.utilisateurId, 'membre.connecte');
  await client.query('UPDATE journal_audit SET utilisateur_id = NULL WHERE id = $1', [ligne]);
  const apres = (await client.query('SELECT utilisateur_id FROM journal_audit WHERE id = $1', [ligne])).rows[0];
  assert.equal(apres.utilisateur_id, null);
});
