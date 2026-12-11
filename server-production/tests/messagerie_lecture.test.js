// Tests d'intégration : reçus de lecture, niveau 1, 10 déc. 2026.
// Une coche grise : le message est arrivé au serveur. Deux
// coches bleues : tous les autres participants ont lu, leur
// last_read_at est postérieur au message. La route POST
// /messagerie/conversations/:id/lu pose la dernière lecture de
// l'appelant, le détail de la conversation l'expose.
// Le serveur réel est lancé en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production).
//
// Lancer :  TEST_DATABASE_URL="postgresql://..." TEST_JWT_SECRET="..." node --test tests/messagerie_lecture.test.js
// ou simplement : npm test   (avec .env.test, voir ci-dessous)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3463;
const BASE = `http://127.0.0.1:${PORT}`;
const DATABASE_URL = process.env.TEST_DATABASE_URL;
const JWT_SECRET = process.env.TEST_JWT_SECRET || 'secret-de-test-32-caracteres-minimum!!';

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant : les tests d’intégration sont ignorés.');
  process.exit(0);
}

const MDP = 'MotDePasseTest123';
const SUFFIXE = Date.now().toString(36);

let server;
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
    body: corps === undefined ? undefined : JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function get(chemin, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    headers: jeton ? { authorization: `Bearer ${jeton}` } : {},
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function connexion(email) {
  const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
  assert.equal(statut, 200, `connexion de ${email}`);
  return data.access;
}

// Comptes de test, créés directement en base (le fichier ne dépend
// d'aucun compte préexistant). E-mails uniques par exécution.
const comptes = {};
let client;
let etabIspam;

async function creerCompte(clientPg, { email, role, nom, etablissementMembreId }) {
  const hash = await argon2.hash(MDP, { type: argon2.argon2id });
  const u = (
    await clientPg.query(
      `INSERT INTO utilisateurs (email, mot_de_passe_hash, role, etablissement_admin_id) VALUES ($1,$2,$3,NULL) RETURNING id`,
      [email, hash, role],
    )
  ).rows[0];
  let membre = null;
  if (etablissementMembreId !== undefined) {
    membre = (
      await clientPg.query(
        `INSERT INTO membres (utilisateur_id, nom_complet, etablissement_id, fonction) VALUES ($1,$2,$3,'Membre') RETURNING id, matricule`,
        [u.id, nom, etablissementMembreId],
      )
    ).rows[0];
  }
  return { utilisateurId: u.id, membreId: membre?.id ?? null, matricule: membre?.matricule ?? null };
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
    silent: true,
  });
  await attendreSante();

  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  etabIspam = (await client.query(`SELECT id FROM etablissements WHERE nom = 'ISPAM'`)).rows[0];
  if (!etabIspam) etabIspam = (await client.query(`INSERT INTO etablissements (nom) VALUES ('ISPAM') RETURNING id`)).rows[0];

  comptes.a = await creerCompte(client, { email: `membre-a-lec-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre A Lecture', etablissementMembreId: etabIspam.id });
  comptes.b = await creerCompte(client, { email: `membre-b-lec-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre B Lecture', etablissementMembreId: etabIspam.id });
  comptes.c = await creerCompte(client, { email: `membre-c-lec-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre C Lecture', etablissementMembreId: etabIspam.id });

  comptes.jetonA = await connexion(`membre-a-lec-${SUFFIXE}@test.ci`);
  comptes.jetonB = await connexion(`membre-b-lec-${SUFFIXE}@test.ci`);
  comptes.jetonC = await connexion(`membre-c-lec-${SUFFIXE}@test.ci`);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

let convAB;

test('lecture : la dernière lecture est nulle avant ouverture', async () => {
  const cree = await post('/messagerie/conversations', { type: 'directe', participant_member_ids: [comptes.b.membreId] }, comptes.jetonA);
  assert.equal(cree.statut, 201, `création de la conversation : ${JSON.stringify(cree.data)}`);
  convAB = cree.data;
  const envoi = await post(`/messagerie/conversations/${convAB.id}/messages`, { content: 'Bonjour, message à lire.' }, comptes.jetonA);
  assert.equal(envoi.statut, 201, `envoi du message : ${JSON.stringify(envoi.data)}`);
  const detail = await get(`/messagerie/conversations/${convAB.id}`, comptes.jetonA);
  assert.equal(detail.statut, 200);
  assert.equal(detail.data.participants.length, 2, 'deux participants');
  for (const p of detail.data.participants) {
    assert.ok('last_read_at' in p, 'le détail expose last_read_at');
    assert.equal(p.last_read_at, null, 'jamais lu avant ouverture');
  }
});

test('lecture : marquer lue pose la date, visible par l’autre', async () => {
  const marque = await post(`/messagerie/conversations/${convAB.id}/lu`, {}, comptes.jetonB);
  assert.equal(marque.statut, 200, `marquer lue : ${JSON.stringify(marque.data)}`);
  assert.ok(marque.data.last_read_at, 'la date posée est renvoyée');
  const detail = await get(`/messagerie/conversations/${convAB.id}`, comptes.jetonA);
  assert.equal(detail.statut, 200);
  const luB = detail.data.participants.find((p) => p.member_id === comptes.b.membreId);
  const luA = detail.data.participants.find((p) => p.member_id === comptes.a.membreId);
  assert.ok(luB, 'le second participant est dans le détail');
  assert.ok(luB.last_read_at, 'la dernière lecture de B est posée');
  assert.equal(luA.last_read_at, null, 'A n’a pas encore marqué lu');
  const enBase = (await client.query(`SELECT last_read_at FROM conversation_participants WHERE conversation_id = $1 AND member_id = $2`, [convAB.id, comptes.b.membreId])).rows[0];
  assert.ok(enBase.last_read_at, 'la base porte la dernière lecture de B');
});

test('lecture : non participant et identifiant invalide, 404', async () => {
  const pourC = await post(`/messagerie/conversations/${convAB.id}/lu`, {}, comptes.jetonC);
  assert.equal(pourC.statut, 404, 'non participant : 404, sans révéler l’existence');
  const mauvaisId = await post('/messagerie/conversations/pas-un-uuid/lu', {}, comptes.jetonA);
  assert.equal(mauvaisId.statut, 404, 'identifiant invalide : 404');
  const sansJeton = await post(`/messagerie/conversations/${convAB.id}/lu`, {});
  assert.equal(sansJeton.statut, 401, 'sans jeton : 401');
});
