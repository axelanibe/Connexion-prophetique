// Tests d'intégration : lot scanner QR espèces, 29 nov. 2026,
// base 372b058. Le serveur réel est lancé en processus enfant
// sur une base PostgreSQL de test (ne JAMAIS pointer vers la
// production). Lancer : npm test (depuis server-production),
// avec TEST_DATABASE_URL vers une base fraîche et JWT_SECRET.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3469;
const BASE = `http://127.0.0.1:${PORT}`;
const DATABASE_URL = process.env.TEST_DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET;

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant: export TEST_DATABASE_URL=postgresql://postgres@localhost:5432/cp_test');
  process.exit(process.env.REQUIRE_TEST_DB === '1' ? 1 : 0);
}

const MDP = 'MotDePasseTest123';
// Majuscules seulement : les routes mettent le matricule en
// majuscules avant la recherche, un suffixe minuscule ne
// serait jamais retrouvé.
const SUFFIXE = Date.now().toString(36).toUpperCase();
const CODE_PASS = 'abcdef0123456789';

let server;
let client;
let jetonAdmin;
let jetonMembre;
let adminUtilisateurId;
let etabId;
let campId;
let membreId;
let membre2Id;
let membre3Id;

async function attendreSante(delaiMaxMs = 120000) {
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

async function appel(methode, chemin, corps, jeton) {
  const r = await fetch(`${BASE}${chemin}`, {
    method: methode,
    headers: {
      'content-type': 'application/json',
      ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
    },
    body: corps === undefined ? undefined : JSON.stringify(corps),
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  const brut = r.headers.get('content-type') || '';
  return { statut: r.status, data, type: brut };
}
const post = (c, b, j) => appel('POST', c, b, j);
const get = (c, j) => appel('GET', c, undefined, j);

async function connexion(email) {
  const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
  assert.equal(statut, 200, `connexion de ${email} : ${JSON.stringify(data)}`);
  return data.access;
}

async function creerCompte({ email, role, nom, matricule }) {
  const hash = await argon2.hash(MDP, { type: argon2.argon2id });
  const u = (await client.query(
    `INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,$3) RETURNING id`,
    [email, hash, role],
  )).rows[0];
  const membre = matricule
    ? (await client.query(
        `INSERT INTO membres (utilisateur_id, nom_complet, etablissement_id, fonction, matricule) VALUES ($1,$2,$3,'Membre',$4) RETURNING id`,
        [u.id, nom, etabId, matricule],
      )).rows[0]
    : (await client.query(
        `INSERT INTO membres (utilisateur_id, nom_complet, etablissement_id, fonction) VALUES ($1,$2,$3,'Membre') RETURNING id`,
        [u.id, nom, etabId],
      )).rows[0];
  return { utilisateurId: u.id, membreId: membre.id };
}

async function insererPaiement({ reference, type, membreId: mid, montant, evenementId = null, numero = null, statut = 'en_attente', moyen = 'especes' }) {
  // ck_confirmation : un confirmé exige un mode et une date.
  // ck_validation_structure : une validation par la structure
  // exige un valideur.
  const confirme = statut === 'confirme';
  const r = (await client.query(
    `INSERT INTO paiements (reference, type, membre_id, montant_fcfa, evenement_id, numero_versement, statut, moyen, mode_confirmation, confirme_le, confirme_par)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) RETURNING id`,
    [reference, type, mid, montant, evenementId, numero, statut, moyen, confirme ? 'validation_structure' : null, confirme ? new Date() : null, confirme ? adminUtilisateurId : null],
  )).rows[0];
  return r.id;
}

async function idParReference(reference) {
  return (await client.query(`SELECT id FROM paiements WHERE reference = $1`, [reference])).rows[0].id;
}

test.before(async () => {
  server = fork(path.join(DIR, '..', 'server.js'), {
    env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
    silent: true,
  });
  await attendreSante();
  client = new pg.Client({ connectionString: DATABASE_URL });
  await client.connect();

  let etab = (await client.query(`SELECT id FROM etablissements WHERE nom = 'ISPAM'`)).rows[0];
  if (!etab) etab = (await client.query(`INSERT INTO etablissements (nom) VALUES ('ISPAM') RETURNING id`)).rows[0];
  etabId = etab.id;

  const admin = await creerCompte({ email: `admin-scan-${SUFFIXE}@test.ci`, role: 'admin_general', nom: 'Admin Scan Test' });
  adminUtilisateurId = admin.utilisateurId;
  const membre = await creerCompte({ email: `membre-scan-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre Scan Test', matricule: `CP-SCAN-${SUFFIXE}` });
  membreId = membre.membreId;
  jetonAdmin = await connexion(`admin-scan-${SUFFIXE}@test.ci`);
  jetonMembre = await connexion(`membre-scan-${SUFFIXE}@test.ci`);

  campId = (await client.query(
    `INSERT INTO evenements (nom, type, tarif_fcfa, publie, est_kairos, date_debut) VALUES ('KAIROS 2027','camp',15000,true,true,'2027-07-15') RETURNING id`,
  )).rows[0].id;
  await client.query(
    `INSERT INTO inscriptions (evenement_id, membre_id, code_pass, badge_numero) VALUES ($1,$2,$3,1)`,
    [campId, membreId, CODE_PASS],
  );

  const m2 = await creerCompte({ email: `membre2-scan-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre Deux Test', matricule: `CP-SCAN2-${SUFFIXE}` });
  membre2Id = m2.membreId;
  await client.query(
    `INSERT INTO inscriptions (evenement_id, membre_id, code_pass, badge_numero) VALUES ($1,$2,$3,2)`,
    [campId, membre2Id, '1234567890abcdef'],
  );
  const m3 = await creerCompte({ email: `membre3-scan-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre Trois Test', matricule: `CP-SCAN3-${SUFFIXE}` });
  membre3Id = m3.membreId;
  await client.query(
    `INSERT INTO inscriptions (evenement_id, membre_id, code_pass, badge_numero) VALUES ($1,$2,$3,3)`,
    [campId, membre3Id, 'fedcba0987654321'],
  );
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

// ── Résolution du pass ──────────────────────────────────────────
test('camp-resoudre : code_pass, PASS:, matricule', async () => {
  const matricule = `CP-SCAN-${SUFFIXE}`;
  for (const corps of [
    { code: CODE_PASS },
    { code: `PASS:${matricule}:${campId}` },
    { code: matricule, evenement_id: campId },
  ]) {
    const { statut, data } = await post('/admin/paiements/camp-resoudre', corps, jetonAdmin);
    assert.equal(statut, 200, JSON.stringify(data));
    assert.equal(data.matricule, matricule);
    assert.equal(data.badge_id, 'KP2027-0001');
    assert.equal(data.camp_nom, 'KAIROS 2027');
    assert.equal(data.tarif_fcfa, 15000);
    assert.equal(data.restant, 15000);
    assert.equal(data.prochain_numero, 1);
    assert.equal(data.prochain_montant, 2500);
  }
});

test('camp-resoudre : code inconnu 404, gardes 401 et 403', async () => {
  const { statut } = await post('/admin/paiements/camp-resoudre', { code: 'zzzznonexistant' }, jetonAdmin);
  assert.equal(statut, 404);
  const sansJeton = await post('/admin/paiements/camp-resoudre', { code: CODE_PASS });
  assert.equal(sansJeton.statut, 401);
  const membre = await post('/admin/paiements/camp-resoudre', { code: CODE_PASS }, jetonMembre);
  assert.equal(membre.statut, 403);
});

// ── Encaissement espèces camp ───────────────────────────────────
test('camp-especes : versement 1, doublon renvoyé, puis total', async () => {
  const { statut, data } = await post('/admin/paiements/camp-especes', { code: CODE_PASS }, jetonAdmin);
  assert.equal(statut, 201, JSON.stringify(data));
  assert.equal(data.montant_fcfa, 2500);
  assert.equal(data.numero_versement, 1);
  assert.equal(data.statut, 'en_attente');
  const doublon = await post('/admin/paiements/camp-especes', { code: CODE_PASS }, jetonAdmin);
  assert.equal(doublon.statut, 200);
  assert.equal(doublon.data.reference, data.reference);
  // Un versement en attente bloque le total.
  const totalBloque = await post('/admin/paiements/camp-especes', { code: CODE_PASS, total: true }, jetonAdmin);
  assert.equal(totalBloque.statut, 409);
  // Total pour un autre inscrit, sans demande en attente.
  const total = await post('/admin/paiements/camp-especes', { code: 'fedcba0987654321', total: true }, jetonAdmin);
  assert.equal(total.statut, 201, JSON.stringify(total.data));
  assert.equal(total.data.montant_fcfa, 15000);
  assert.equal(total.data.numero_versement, null);
  // Une fois soldé, 409.
  const idTotal = await idParReference(total.data.reference);
  const valide = await post(`/admin/paiements/${idTotal}/valider`, {}, jetonAdmin);
  assert.equal(valide.statut, 200, JSON.stringify(valide.data));
  const solde = await post('/admin/paiements/camp-especes', { code: 'fedcba0987654321' }, jetonAdmin);
  assert.equal(solde.statut, 409);
});

// ── Encaissement espèces carte ──────────────────────────────────
test('carte-especes : création, doublon, déjà réglée', async () => {
  const matricule = `CP-SCAN-${SUFFIXE}`;
  const { statut, data } = await post('/admin/paiements/carte-especes', { matricule }, jetonAdmin);
  assert.equal(statut, 201, JSON.stringify(data));
  assert.equal(data.montant_fcfa, 1000);
  assert.equal(data.type, 'carte');
  assert.equal(data.statut, 'en_attente');
  const doublon = await post('/admin/paiements/carte-especes', { matricule }, jetonAdmin);
  assert.equal(doublon.statut, 200);
  assert.equal(doublon.data.reference, data.reference);
  const idCarte = await idParReference(data.reference);
  const valide = await post(`/admin/paiements/${idCarte}/valider`, {}, jetonAdmin);
  assert.equal(valide.statut, 200, JSON.stringify(valide.data));
  const reglee = await post('/admin/paiements/carte-especes', { matricule }, jetonAdmin);
  assert.equal(reglee.statut, 409);
  const inconnue = await post('/admin/paiements/carte-especes', { matricule: 'CP-INCONNU-0000' }, jetonAdmin);
  assert.equal(inconnue.statut, 404);
});

// ── Tout valider ────────────────────────────────────────────────
test('tout-valider : un par un, un échec ne bloque pas les autres', async () => {
  const ref1 = `TEST-COT-${SUFFIXE}-1`;
  const ref2 = `TEST-COT-${SUFFIXE}-2`;
  const refDoublon = `TEST-COT-${SUFFIXE}-3`;
  const id1 = await insererPaiement({ reference: ref1, type: 'cotisation', membreId: membre2Id, montant: 1000 });
  const id2 = await insererPaiement({ reference: ref2, type: 'cotisation', membreId: membre2Id, montant: 1000 });
  // Versement 1 déjà confirmé, puis un deuxième en attente avec
  // le même numéro : sa validation échoue, sans bloquer les autres.
  await insererPaiement({ reference: `TEST-CAMP-${SUFFIXE}-0`, type: 'camp', membreId: membre2Id, montant: 2500, evenementId: campId, numero: 1, statut: 'confirme' });
  await insererPaiement({ reference: refDoublon, type: 'camp', membreId: membre2Id, montant: 2500, evenementId: campId, numero: 1 });
  const { statut, data } = await post('/admin/paiements/tout-valider', {}, jetonAdmin);
  assert.equal(statut, 200, JSON.stringify(data));
  assert.ok(data.total >= 3, `total ${data.total}`);
  assert.equal(data.valides, data.total - 1);
  assert.equal(data.echecs.length, 1);
  assert.equal(data.echecs[0].reference, refDoublon);
  for (const id of [id1, id2]) {
    const ligne = (await client.query(`SELECT statut FROM paiements WHERE id = $1`, [id])).rows[0];
    assert.equal(ligne.statut, 'confirme');
  }
  const audits = (await client.query(
    `SELECT COUNT(*)::int AS n FROM journal_audit WHERE action = 'paiement.valide' AND entite_id::text IN ($1,$2)`,
    [id1, id2],
  )).rows[0].n;
  assert.equal(audits, 2);
});

// ── Refuser et réintégrer ───────────────────────────────────────
test('refuser avec motif, puis réintégrer', async () => {
  const ref = `TEST-REF-${SUFFIXE}`;
  const id = await insererPaiement({ reference: ref, type: 'cotisation', membreId: membre2Id, montant: 1000 });
  const refuse = await post(`/admin/paiements/${id}/refuser`, { motif: 'Justificatif illisible.' }, jetonAdmin);
  assert.equal(refuse.statut, 200, JSON.stringify(refuse.data));
  let ligne = (await client.query(`SELECT statut, motif_refus FROM paiements WHERE id = $1`, [id])).rows[0];
  assert.equal(ligne.statut, 'refuse');
  assert.equal(ligne.motif_refus, 'Justificatif illisible.');
  const refuseEncore = await post(`/admin/paiements/${id}/refuser`, { motif: 'Encore.' }, jetonAdmin);
  assert.equal(refuseEncore.statut, 409);
  const reintegre = await post(`/admin/paiements/${id}/reintegrer`, {}, jetonAdmin);
  assert.equal(reintegre.statut, 200, JSON.stringify(reintegre.data));
  ligne = (await client.query(`SELECT statut, motif_refus, refuse_le, refuse_par FROM paiements WHERE id = $1`, [id])).rows[0];
  assert.equal(ligne.statut, 'en_attente');
  assert.equal(ligne.motif_refus, null);
  assert.equal(ligne.refuse_le, null);
  assert.equal(ligne.refuse_par, null);
  const valide = await post(`/admin/paiements/${id}/valider`, {}, jetonAdmin);
  assert.equal(valide.statut, 200, JSON.stringify(valide.data));
});

// ── Facture admin ───────────────────────────────────────────────
test('facture admin : 409 avant validation, 200 après', async () => {
  const ref = `TEST-FAC-${SUFFIXE}`;
  const id = await insererPaiement({ reference: ref, type: 'cotisation', membreId: membre2Id, montant: 1000 });
  const avant = await get(`/admin/paiements/${ref}/facture`, jetonAdmin);
  assert.equal(avant.statut, 409);
  const valide = await post(`/admin/paiements/${id}/valider`, {}, jetonAdmin);
  assert.equal(valide.statut, 200, JSON.stringify(valide.data));
  const apres = await get(`/admin/paiements/${ref}/facture`, jetonAdmin);
  assert.equal(apres.statut, 200, `facture ${ref}`);
  assert.ok(apres.type.includes('pdf'), `type ${apres.type}`);
  const inconnue = await get('/admin/paiements/TEST-ABSENT-0000/facture', jetonAdmin);
  assert.equal(inconnue.statut, 404);
  const sansJeton = await get(`/admin/paiements/${ref}/facture`);
  assert.equal(sansJeton.statut, 401);
});
