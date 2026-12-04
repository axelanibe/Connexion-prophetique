// Tests du défi 2FA à usage unique et de l'anti-rejeu TOTP,
// audit point 1, 4 déc. 2026 (P0, gravité haute). Le serveur réel
// est lancé en processus enfant sur une base PostgreSQL de test
// (ne JAMAIS pointer vers la production).
//
// Lancer, base fraîche par fichier :
//   psql -h 127.0.0.1 -U postgres -c "CREATE DATABASE cp_audit_p1;"
//   cd server-production
//   TEST_DATABASE_URL=<redacted> JWT_SECRET=test-secret-pour-les-tests-32-chars node --test tests/double_authentification_defi.test.js
//   psql -h 127.0.0.1 -U postgres -c "DROP DATABASE cp_audit_p1;"
//
// La double authentification est posée directement en base
// (secret chiffré comme le serveur le fait), pour ne pas
// consommer le budget de 10 appels par minute de /auth/connexion
// en préparation : 7 connexions et 9 second pas sont utilisés
// ci-dessous, sous la limite.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import pg from 'pg';
import argon2 from 'argon2';
import { genererSecret2fa, genererCodeTotp, verifierCodeTotp, chiffrerSecret2fa } from '../src/double_authentification.js';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3493;
const BASE = `http://127.0.0.1:${PORT}`;
const DATABASE_URL = process.env.TEST_DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET || 'test-secret-pour-les-tests-32-chars';

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant: <redacted>');
  process.exit(0);
}

const MDP = 'MotDePasseTest123';
const SUFFIXE = Date.now().toString(36);
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

let server;
let client;
const admins = {};

// Code frais pour un succès attendu : le pas courant, ou le
// suivant si le pas courant a déjà servi, car l'anti-rejeu
// refuse tout pas inférieur ou égal au dernier mémorisé. Le pas
// est lu en base, pas deviné : si le pas voulu sort de la fenêtre
// de vérification (courant ± 1), on attend le pas suivant, pour
// ne jamais échouer sur une horloge. Un succès consomme au plus
// deux pas d'une même fenêtre, donc l'attente est d'au plus 30 s.
async function codeSucces(admin) {
  for (;;) {
    const courant = Math.floor(Date.now() / 30000);
    const ligne = (await client.query('SELECT dernier_pas_totp FROM utilisateurs WHERE id = $1', [admin.id])).rows[0];
    const dernier = ligne.dernier_pas_totp == null ? 0 : Number(ligne.dernier_pas_totp);
    const pas = Math.max(courant, dernier + 1);
    if (pas <= courant + 1) return genererCodeTotp(admin.secret, pas * 30000 + 1000);
    const reveil = (pas - 1) * 30000 + 1500;
    await new Promise((r) => setTimeout(r, Math.max(0, reveil - Date.now())));
  }
}

function sujetJeton(access) {
  return JSON.parse(Buffer.from(access.split('.')[1], 'base64url').toString('utf8')).sub;
}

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

async function post(chemin, corps) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function creerAdmin2fa(email) {
  const hash = await argon2.hash(MDP, { type: argon2.argon2id });
  const u = (
    await client.query(
      `INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1, $2, 'admin_general') RETURNING id`,
      [email, hash],
    )
  ).rows[0];
  const secret = genererSecret2fa();
  const cle = crypto.createHash('sha256').update(JWT_SECRET).update('2fa').digest();
  await client.query(
    'UPDATE utilisateurs SET secret_2fa_chiffre = $2, double_authentification_active = true WHERE id = $1',
    [u.id, chiffrerSecret2fa(secret, cle)],
  );
  return { id: u.id, email, secret };
}

async function connexion(email) {
  const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
  assert.equal(statut, 200, `connexion de ${email}`);
  return data;
}

async function defiEnBase(defi) {
  return (await client.query('SELECT * FROM defis_2fa WHERE empreinte = $1', [sha256(defi)])).rows[0];
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: {
      ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false',
      PAIRE_SECRET: 'paire-secret-test',
      CORS_ORIGINS: 'https://cors-test.example',
      PAYPAL_CLIENT_ID: 'test-id',
      PAYPAL_CLIENT_SECRET: 'test-secret',
    },
    silent: true,
  });
  await attendreSante();
  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();
  admins.a = await creerAdmin2fa(`ag-defi-a-${SUFFIXE}@test.ci`);
  admins.b = await creerAdmin2fa(`ag-defi-b-${SUFFIXE}@test.ci`);
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

// ── Unitaire : le pas accepté ───────────────────────────────────
test('unitaire : verifierCodeTotp renvoie le pas, nul si refus', () => {
  const secret = genererSecret2fa();
  const pas = verifierCodeTotp(secret, genererCodeTotp(secret));
  assert.equal(typeof pas, 'number');
  assert.equal(genererCodeTotp(secret, pas * 30000), genererCodeTotp(secret));
  assert.equal(verifierCodeTotp(secret, '12345'), null);
});

let defiA;
let codeA;

test('connexion avec 2FA : défi 64 hex, sans jeton, sans identifiant, empreinte seule en base', async () => {
  const data = await connexion(admins.a.email);
  assert.equal(data.double_authentification_requise, true);
  assert.match(data.defi, /^[0-9a-f]{64}$/);
  assert.equal(data.access, undefined);
  assert.equal(data.refresh, undefined);
  assert.equal(data.identifiant, undefined);
  defiA = data.defi;
  codeA = await codeSucces(admins.a);
  const ligne = await defiEnBase(defiA);
  assert.ok(ligne, 'le défi est gardé en base');
  assert.equal(ligne.utilisateur_id, admins.a.id);
  assert.equal(ligne.utilise, false);
  assert.ok(new Date(ligne.expire_le).getTime() > Date.now(), 'le défi expire dans le futur');
  assert.equal(JSON.stringify(ligne).includes(defiA), false, 'le jeton en clair n’est jamais stocké');
});

test('flux normal : connexion-2fa avec défi valide émet les jetons du bon utilisateur', async () => {
  const { statut, data } = await post('/auth/connexion-2fa', { defi: defiA, code: codeA });
  assert.equal(statut, 200);
  assert.equal(typeof data.access, 'string');
  assert.equal(data.refresh?.length, 64);
  assert.equal(sujetJeton(data.access), admins.a.id);
  const ligne = await defiEnBase(defiA);
  assert.equal(ligne.utilise, true, 'le défi est consommé');
  const u = (await client.query('SELECT dernier_pas_totp FROM utilisateurs WHERE id = $1', [admins.a.id])).rows[0];
  assert.notEqual(u.dernier_pas_totp, null, 'le pas accepté est mémorisé');
});

test('connexion-2fa sans défi : 401', async () => {
  const { statut, data } = await post('/auth/connexion-2fa', { code: genererCodeTotp(admins.a.secret) });
  assert.equal(statut, 401);
  assert.equal(data.erreur, 'Identifiants incorrects.');
});

test('défi expiré : 401, défi non consommé', async () => {
  const { defi } = await connexion(admins.a.email);
  await client.query("UPDATE defis_2fa SET expire_le = now() - interval '1 minute' WHERE empreinte = $1", [sha256(defi)]);
  const { statut } = await post('/auth/connexion-2fa', { defi, code: genererCodeTotp(admins.a.secret) });
  assert.equal(statut, 401);
  assert.equal((await defiEnBase(defi)).utilise, false, 'un échec ne consomme pas le défi');
});

let defiRejeu;
let codeRejeu;

test('même code TOTP deux fois : première 200, deuxième 401', async () => {
  const premier = await connexion(admins.a.email);
  defiRejeu = premier.defi;
  codeRejeu = await codeSucces(admins.a);
  const { statut } = await post('/auth/connexion-2fa', { defi: defiRejeu, code: codeRejeu });
  assert.equal(statut, 200);
  const { defi: nouveau } = await connexion(admins.a.email);
  const { statut: s2 } = await post('/auth/connexion-2fa', { defi: nouveau, code: codeRejeu });
  assert.equal(s2, 401, 'le même code, donc le même pas, ne passe jamais deux fois');
});

test('défi réutilisé : 401', async () => {
  const { statut } = await post('/auth/connexion-2fa', { defi: defiRejeu, code: genererCodeTotp(admins.a.secret) });
  assert.equal(statut, 401);
});

test('défi d’un autre utilisateur : 401', async () => {
  const { defi } = await connexion(admins.b.email);
  const { statut } = await post('/auth/connexion-2fa', { defi, code: genererCodeTotp(admins.a.secret) });
  assert.equal(statut, 401, 'le code de A ne passe pas sur le défi de B');
});

test('anciens défis invalidés : le premier 401, le second 200', async () => {
  // Admin B : son dernier pas est vierge, le succès ne dépend
  // pas de la fenêtre déjà consommée par les succès de A.
  const { defi: ancien } = await connexion(admins.b.email);
  const { defi: recent } = await connexion(admins.b.email);
  assert.equal((await defiEnBase(ancien)).utilise, true, 'le nouveau défi invalide l’ancien');
  const { statut: s1 } = await post('/auth/connexion-2fa', { defi: ancien, code: genererCodeTotp(admins.b.secret) });
  assert.equal(s1, 401);
  const { statut: s2, data } = await post('/auth/connexion-2fa', { defi: recent, code: await codeSucces(admins.b) });
  assert.equal(s2, 200);
  assert.equal(sujetJeton(data.access), admins.b.id);
});
