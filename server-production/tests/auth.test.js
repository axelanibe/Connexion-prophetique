// Tests d'intégration : authentification et gardes d'accès.
// Le serveur réel est lancé en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production).
//
// Lancer :  TEST_DATABASE_URL="postgresql://..." TEST_JWT_SECRET="..." node --test tests/auth.test.js
// ou simplement : npm test   (avec .env.test, voir ci-dessous)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3456;
const BASE = `http://127.0.0.1:${PORT}`;
const DATABASE_URL = process.env.TEST_DATABASE_URL;
const JWT_SECRET = process.env.TEST_JWT_SECRET || 'secret-de-test-32-caracteres-minimum!!';

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant : les tests d\u2019intégration sont ignorés.');
  process.exit(0);
}

let server;
let client;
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
  // Compte administrateur général pour les tests de connexion et
  // de gardes, 22 nov. 2026 : rien ne le créait avant, la
  // connexion admin@test.ci échouait en 401 sur une base neuve.
  const hashAdmin = await argon2.hash('MotDePasseTest123', { type: argon2.argon2id });
  const admin = (
    await client.query(
      "INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ('admin@test.ci',$1,'admin_general') RETURNING id",
      [hashAdmin],
    )
  ).rows[0];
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

async function get(chemin, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    headers: jeton ? { authorization: `Bearer ${jeton}` } : {},
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function suppr(chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'DELETE',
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

const EMAIL_MEMBRE = `membre${Date.now()}@test.ci`;
const MDP_MEMBRE = 'MotDePasseTest123';
let jetonsMembre;
let jetonsAdmin;

// ── Inscription ──────────────────────────────────────────────
// MO-25 (b), 22 nov. 2026 : l'inscription par e-mail ne renvoie
// plus de jetons tout de suite, 202 avec vérification requise ;
// les jetons arrivent après vérification du code. Le code est
// posé directement en base ici, l'envoi d'e-mail n'est pas testé.
test('inscription : crée un membre, 202 sans jeton, puis jetons après vérification', async () => {
  const { statut, data } = await post('/auth/inscription', {
    email: EMAIL_MEMBRE,
    mot_de_passe: MDP_MEMBRE,
    nom_complet: 'Testeur Intégration',
  });
  assert.equal(statut, 202);
  assert.equal(data.verification_requise, true);
  assert.equal(data.access, undefined);
  const u = (await client.query('SELECT id FROM utilisateurs WHERE lower(email) = lower($1)', [EMAIL_MEMBRE])).rows[0];
  const membre = (await client.query('SELECT id, matricule FROM membres WHERE utilisateur_id = $1', [u.id])).rows[0];
  assert.ok(membre?.id, 'le membre est créé');
  assert.ok(membre?.matricule?.startsWith('CP-'), 'le matricule est généré');
  const codeHash = await argon2.hash('123456', { type: argon2.argon2id });
  await client.query(
    "INSERT INTO codes_verification_email (utilisateur_id, email, code_hash, expire_le) VALUES ($1,$2,$3, now() + interval '30 minutes')",
    [u.id, EMAIL_MEMBRE, codeHash],
  );
  const verif = await post('/auth/verifier-email', { email: EMAIL_MEMBRE, code: '123456' });
  assert.equal(verif.statut, 200);
  assert.equal(typeof verif.data.access, 'string');
  assert.equal(verif.data.refresh?.length, 64);
});

test('inscription : e-mail invalide refusé', async () => {
  const { statut } = await post('/auth/inscription', {
    email: 'pas-un-email',
    mot_de_passe: MDP_MEMBRE,
    nom_complet: 'Testeur Intégration',
  });
  assert.equal(statut, 400);
});

// E-mail obligatoire, 7 déc. 2026 : sans e-mail, même avec un
// téléphone, l'inscription est refusée, plus de compte créé
// sans code de vérification.
test('inscription : sans e-mail refusée', async () => {
  const telephone = `+22507${String(Date.now()).slice(-5)}123`;
  const { statut } = await post('/auth/inscription', {
    telephone,
    mot_de_passe: MDP_MEMBRE,
    nom_complet: 'Testeur Sans Email',
  });
  assert.equal(statut, 400);
  const u = (await client.query('SELECT id FROM utilisateurs WHERE telephone = $1', [telephone])).rows[0];
  assert.equal(u, undefined, 'aucun compte créé sans e-mail');
});

test('inscription : mot de passe trop court refusé', async () => {
  const { statut } = await post('/auth/inscription', {
    email: `court${Date.now()}@test.ci`,
    mot_de_passe: 'court',
    nom_complet: 'Testeur Intégration',
  });
  assert.equal(statut, 400);
});

// ── Connexion ────────────────────────────────────────────────
test('connexion : succès avec de bons identifiants', async () => {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: EMAIL_MEMBRE,
    mot_de_passe: MDP_MEMBRE,
  });
  assert.equal(statut, 200);
  assert.equal(typeof data.access, 'string');
  assert.equal(data.refresh?.length, 64);
  jetonsMembre = data;
});

test('connexion : mot de passe erroné → 401', async () => {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: EMAIL_MEMBRE,
    mot_de_passe: 'MauvaisMotDePasse999',
  });
  assert.equal(statut, 401);
  assert.match(data.erreur || '', /incorrects/i);
});

test('connexion : utilisateur inconnu → 401 sans énumération', async () => {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: 'inexistantxyz@test.ci',
    mot_de_passe: 'NimporteQuoi123',
  });
  assert.equal(statut, 401);
  assert.match(data.erreur || '', /incorrects/i, 'même message que pour un mauvais mot de passe');
});

test('connexion : admin_general', async () => {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: 'admin@test.ci',
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(statut, 200);
  jetonsAdmin = data;
});

// ── Gardes /admin ────────────────────────────────────────────
test('garde admin : sans jeton → 401', async () => {
  const { statut } = await get('/admin/paiements/doublons');
  assert.equal(statut, 401);
});

test('garde admin : jeton membre → 403', async () => {
  const { statut } = await get('/admin/paiements/doublons', jetonsMembre.access);
  assert.equal(statut, 403);
});

test('garde admin : jeton admin_general → 200', async () => {
  const { statut } = await get('/admin/paiements/doublons', jetonsAdmin.access);
  assert.equal(statut, 200);
});

// ── Rafraîchissement et déconnexion ──────────────────────────
test('rafraichir : rotation des jetons', async () => {
  const ancienRefresh = jetonsMembre.refresh;
  const { statut, data } = await post('/auth/rafraichir', { refresh: ancienRefresh });
  assert.equal(statut, 200);
  assert.notEqual(data.refresh, ancienRefresh, 'le refresh tourne (aléatoire)');
  assert.equal(typeof data.access, 'string');
  // L'ancien refresh est révoqué : le réutiliser dans la fenêtre
  // de grâce de 60 s rend la même paire, sans nouveau jeton.
  const { statut: s2, data: d2 } = await post('/auth/rafraichir', { refresh: ancienRefresh });
  assert.equal(s2, 200, 'fenêtre de grâce : la même paire est rendue');
  assert.equal(d2.refresh, data.refresh, 'aucun nouveau jeton émis');
  assert.equal(d2.access, data.access, 'même accès rendu');
  jetonsMembre = data;
});

test('deconnexion : le refresh est révoqué', async () => {
  const { statut: s1 } = await post('/auth/deconnexion', { refresh: jetonsMembre.refresh });
  assert.equal(s1, 200);
  const { statut: s2 } = await post('/auth/rafraichir', { refresh: jetonsMembre.refresh });
  assert.equal(s2, 401);
});

// ── Révocation des droits, P6 ───────────────────────────────
// Comptes dédiés à chaque test, pour ne pas toucher aux jetons
// partagés plus haut.
let p6Compteur = 0;
async function creerCompteP6(role = 'membre') {
  p6Compteur += 1;
  const email = `p6-${Date.now()}-${p6Compteur}@test.ci`;
  const hash = await argon2.hash('MotDePasseTest123', { type: argon2.argon2id });
  const u = (
    await client.query(
      'INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,$3) RETURNING id',
      [email, hash, role],
    )
  ).rows[0];
  const m = (
    await client.query(
      'INSERT INTO membres (utilisateur_id, nom_complet) VALUES ($1,$2) RETURNING id',
      [u.id, `Test P6 ${p6Compteur}`],
    )
  ).rows[0];
  return { email, utilisateurId: u.id, membreId: m.id };
}

async function connecterP6(email) {
  const { statut, data } = await post('/auth/connexion', {
    identifiant: email,
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(statut, 200, `connexion ${email}`);
  return data;
}

// Jeton d'accès signé comme issueTokens (même charge, 15 min),
// sans passer par /auth/connexion : la limite de 10 connexions
// par minute et par adresse s'appliquerait sinon à toute la
// suite. Les tests qui vérifient la connexion elle-même, rôle
// repris et suppression demandée, gardent connecterP6.
function jetonP6(compte, role = 'membre') {
  const maintenant = Math.floor(Date.now() / 1000);
  const entete = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const charge = Buffer.from(
    JSON.stringify({
      sub: compte.utilisateurId,
      role,
      mid: compte.membreId ?? null,
      eid: null,
      fad: null,
      iat: maintenant,
      exp: maintenant + 900,
    }),
  ).toString('base64url');
  const signature = crypto.createHmac('sha256', JWT_SECRET).update(`${entete}.${charge}`).digest('base64url');
  return `${entete}.${charge}.${signature}`;
}

test('révocation P6 : compte désactivé → 401 sur /moi avec jeton encore valide', async () => {
  const c = await creerCompteP6('membre');
  const access = jetonP6(c);
  assert.equal((await get('/moi', access)).statut, 200);
  await client.query('UPDATE utilisateurs SET actif = false WHERE id = $1', [c.utilisateurId]);
  assert.equal((await get('/moi', access)).statut, 401, 'jeton encore valide mais compte désactivé');
  await client.query('UPDATE utilisateurs SET actif = true WHERE id = $1', [c.utilisateurId]);
  assert.equal((await get('/moi', access)).statut, 200, 'réactivé : le même jeton repasse');
});

test('révocation P6 : rôle changé en base → 401 admin et membreG, puis reprise par rafraîchissement', async () => {
  const c = await creerCompteP6('admin_general');
  const jetons = await connecterP6(c.email);
  assert.equal((await get('/admin/paiements/doublons', jetons.access)).statut, 200);
  assert.equal((await get('/moi', jetons.access)).statut, 200);
  await client.query("UPDATE utilisateurs SET role = 'membre' WHERE id = $1", [c.utilisateurId]);
  assert.equal((await get('/admin/paiements/doublons', jetons.access)).statut, 401, 'ancien rôle admin refusé');
  assert.equal((await get('/moi', jetons.access)).statut, 401, 'ancien rôle refusé aussi sur membreG');
  const { statut, data } = await post('/auth/rafraichir', { refresh: jetons.refresh });
  assert.equal(statut, 200, 'le rafraîchissement reprend le rôle en base');
  assert.equal((await get('/moi', data.access)).statut, 200, 'nouveau jeton, nouveau rôle');
  assert.equal((await get('/admin/paiements/doublons', data.access)).statut, 403, 'membre sur route admin');
});

test('révocation P6 : adhésion suspendue → 403 sur /moi et sur une écriture', async () => {
  const c = await creerCompteP6('membre');
  const access = jetonP6(c);
  assert.equal((await get('/moi', access)).statut, 200);
  await client.query("UPDATE membres SET statut_adhesion = 'suspendue' WHERE id = $1", [c.membreId]);
  assert.equal((await get('/moi', access)).statut, 403, 'adhésion suspendue bloque /moi');
  assert.equal((await post('/moi/activite', {}, access)).statut, 403, 'adhésion suspendue bloque une écriture');
  await client.query("UPDATE membres SET statut_adhesion = 'validee' WHERE id = $1", [c.membreId]);
  assert.equal((await get('/moi', access)).statut, 200, 'adhésion rétablie : accès rendu');
});

test('révocation P6 : adhésion suspendue bloque le membre mais pas les routes admin', async () => {
  const c = await creerCompteP6('admin_general');
  const access = jetonP6(c, 'admin_general');
  await client.query("UPDATE membres SET statut_adhesion = 'suspendue' WHERE id = $1", [c.membreId]);
  assert.equal((await get('/moi', access)).statut, 403, 'comme membre, bloqué');
  assert.equal((await get('/admin/paiements/doublons', access)).statut, 200, 'comme admin, gardé');
});

test('révocation P6 : messagerie suspendue → 403 écritures et appels, lectures gardées', async () => {
  const a = await creerCompteP6('membre');
  const b = await creerCompteP6('membre');
  const accessA = jetonP6(a);
  const conv = await post(
    '/messagerie/conversations',
    { type: 'directe', participant_member_ids: [b.membreId] },
    accessA,
  );
  assert.equal(conv.statut, 201, 'conversation directe créée');
  const idConv = conv.data.id;
  assert.ok(idConv, 'id de conversation');
  const msg = await post(`/messagerie/conversations/${idConv}/messages`, { content: 'Bonjour test.' }, accessA);
  assert.equal(msg.statut, 201, 'message avant suspension');
  await client.query("UPDATE membres SET messagerie_suspendu_jusquau = now() + interval '1 hour' WHERE id = $1", [a.membreId]);
  assert.equal(
    (await post(`/messagerie/conversations/${idConv}/messages`, { content: 'Après suspension.' }, accessA)).statut,
    403,
    'message refusé pendant la suspension',
  );
  assert.equal(
    (await post(`/messagerie/conversations/${idConv}/appels`, { type: 'audio' }, accessA)).statut,
    403,
    'appel refusé pendant la suspension',
  );
  assert.equal(
    (await post('/messagerie/conversations', { type: 'directe', participant_member_ids: [b.membreId] }, accessA)).statut,
    403,
    'nouvelle conversation refusée pendant la suspension',
  );
  assert.equal((await get(`/messagerie/conversations/${idConv}`, accessA)).statut, 200, 'lecture gardée');
  await client.query('UPDATE membres SET messagerie_suspendu_jusquau = NULL WHERE id = $1', [a.membreId]);
  assert.equal(
    (await post(`/messagerie/conversations/${idConv}/messages`, { content: 'Après la suspension.' }, accessA)).statut,
    201,
    'message de nouveau accepté',
  );
});

test('révocation P6 : suppression demandée, annulation toujours possible malgré actif=false', async () => {
  const c = await creerCompteP6('membre');
  const jetons = await connecterP6(c.email);
  const demande = await suppr('/moi/compte', { mot_de_passe: 'MotDePasseTest123' }, jetons.access);
  assert.equal(demande.statut, 200);
  assert.equal(demande.data.suppression_demandee, true);
  assert.equal((await get('/moi', jetons.access)).statut, 401, 'compte désactivé : /moi refuse');
  const reconnexion = await post('/auth/connexion', {
    identifiant: c.email,
    mot_de_passe: 'MotDePasseTest123',
  });
  assert.equal(reconnexion.statut, 200);
  assert.equal(reconnexion.data.suppression_demandee, true, 'la reconnexion ne sert qu’à annuler');
  const annulation = await post('/moi/compte/annuler', {}, reconnexion.data.access);
  assert.equal(annulation.statut, 200);
  assert.equal(annulation.data.annulee, true);
  assert.equal((await get('/moi', reconnexion.data.access)).statut, 200, 'compte réactivé');
});
