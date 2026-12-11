// Tests d'intégration : module Comptabilité, lot serveur,
// 28 nov. 2026, base 12e72a9. Règles du cahier RG01 à RG12.
// Le serveur réel est lancé en processus enfant sur une base
// PostgreSQL de test (ne JAMAIS pointer vers la production).
// Lancer :  npm test   (depuis server-production), avec
// TEST_DATABASE_URL vers une base fraîche et JWT_SECRET.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import argon2 from 'argon2';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PORT = 3467;
const BASE = `http://127.0.0.1:${PORT}`;
const DATABASE_URL = process.env.TEST_DATABASE_URL || '';
const JWT_SECRET = process.env.JWT_SECRET || 'secret-test-compta-32-caracteres-minimum';

if (!DATABASE_URL) {
  console.error('TEST_DATABASE_URL manquant: export TEST_DATABASE_URL=postgres://postgres:postgres@127.0.0.1:5432/compta_test');
  process.exit(process.env.REQUIRE_TEST_DB === '1' ? 1 : 0);
}

const MDP = 'MotDePasseTest123';
const SUFFIXE = Date.now().toString(36);
// PNG 1x1, justificatif valide pour le contrôle de type réel.
const PNG_1X1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

let server;
let client;
const comptes = {};
let banqueId;
let caisseId;
let deptAdminId;
let deptJeunesseId;
let periodeDecId;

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
  return { statut: r.status, data };
}
const post = (c, b, j) => appel('POST', c, b, j);
const get = (c, j) => appel('GET', c, undefined, j);
const patch = (c, b, j) => appel('PATCH', c, b, j);
const suppr = (c, j) => appel('DELETE', c, undefined, j);

async function appelMultipart(chemin, champs, fichier, jeton) {
  const form = new FormData();
  for (const [k, v] of Object.entries(champs)) form.append(k, String(v));
  if (fichier) form.append('justificatif', new Blob([fichier], { type: 'image/png' }), 'justificatif.png');
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: { ...(jeton ? { authorization: `Bearer ${jeton}` } : {}) },
    body: form,
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function appelMultipartFichier(chemin, nomChamp, contenu, nomFichier, jeton) {
  const form = new FormData();
  form.append(nomChamp, new Blob([contenu], { type: 'text/csv' }), nomFichier);
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: { ...(jeton ? { authorization: `Bearer ${jeton}` } : {}) },
    body: form,
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function connexion(email) {
  const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
  assert.equal(statut, 200, `connexion de ${email} : ${JSON.stringify(data)}`);
  return data.access;
}

async function creerCompte({ email, role, nom }) {
  const hash = await argon2.hash(MDP, { type: argon2.argon2id });
  const u = (await client.query(
    `INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,$3) RETURNING id`,
    [email, hash, role],
  )).rows[0];
  const etab = (await client.query(`SELECT id FROM etablissements LIMIT 1`)).rows[0];
  const membre = (await client.query(
    `INSERT INTO membres (utilisateur_id, nom_complet, etablissement_id, fonction) VALUES ($1,$2,$3,'Membre') RETURNING id`,
    [u.id, nom, etab?.id ?? null],
  )).rows[0];
  return { utilisateurId: u.id, membreId: membre.id, nom };
}

async function attribuerRole(membreId, role, departementId = null) {
  await client.query(
    `INSERT INTO compta_roles (membre_id, role, departement_id) VALUES ($1,$2,$3)
     ON CONFLICT (membre_id) DO UPDATE SET role = EXCLUDED.role, departement_id = EXCLUDED.departement_id`,
    [membreId, role, departementId],
  );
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

  comptes.admin = await creerCompte({ email: `admin-compta-${SUFFIXE}@test.ci`, role: 'admin_general', nom: 'Admin General Test' });
  comptes.comptable = await creerCompte({ email: `comptable-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Comptable Test' });
  comptes.responsable = await creerCompte({ email: `resp-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Responsable Jeunesse Test' });
  comptes.auditeur = await creerCompte({ email: `audit-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Auditeur Test' });
  comptes.membre = await creerCompte({ email: `membre-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Membre Simple Test' });

  const depts = (await client.query('SELECT id, nom FROM compta_departements')).rows;
  deptAdminId = depts.find((d) => d.nom === 'Administration générale').id;
  deptJeunesseId = depts.find((d) => d.nom === 'Jeunesse').id;
  await attribuerRole(comptes.comptable.membreId, 'comptable');
  await attribuerRole(comptes.responsable.membreId, 'responsable_departement', deptJeunesseId);
  await attribuerRole(comptes.auditeur.membreId, 'auditeur');
  // L'administrateur général porte aussi le rôle comptable, pour
  // prouver RG02 : même personne aux deux étapes, refusée.
  await attribuerRole(comptes.admin.membreId, 'comptable');
  await client.query('UPDATE compta_departements SET responsable_id = $1 WHERE id = $2', [comptes.responsable.membreId, deptJeunesseId]);

  comptes.jetonAdmin = await connexion(`admin-compta-${SUFFIXE}@test.ci`);
  comptes.jetonComptable = await connexion(`comptable-${SUFFIXE}@test.ci`);
  comptes.jetonResponsable = await connexion(`resp-${SUFFIXE}@test.ci`);
  comptes.jetonAuditeur = await connexion(`audit-${SUFFIXE}@test.ci`);
  comptes.jetonMembre = await connexion(`membre-${SUFFIXE}@test.ci`);

  const cpts = (await client.query('SELECT id, code FROM compta_comptes')).rows;
  banqueId = cpts.find((c) => c.code === 'BANQUE').id;
  caisseId = cpts.find((c) => c.code === 'CAISSE').id;
  periodeDecId = (await client.query("SELECT id FROM compta_periodes WHERE annee = 2026 AND mois = 12")).rows[0].id;
});

test.after(async () => {
  if (client) await client.end().catch(() => {});
  if (server) server.kill('SIGTERM');
});

// ── Migrations et graines ─────────────────────────────────────
test('migrations : tables compta_* et graines', async () => {
  const tables = (await client.query(
    `SELECT table_name FROM information_schema.tables WHERE table_name LIKE 'compta_%' ORDER BY table_name`,
  )).rows.map((r) => r.table_name);
  for (const t of ['compta_departements', 'compta_comptes', 'compta_plan', 'compta_taux', 'compta_transactions',
    'compta_validations', 'compta_budgets', 'compta_ecritures', 'compta_lignes', 'compta_periodes',
    'compta_audit', 'compta_rapprochements', 'compta_rapprochement_lignes', 'compta_parametres', 'compta_roles',
    'compta_alertes_budget']) {
    assert.ok(tables.includes(t), `table ${t} créée`);
  }
  const colonneTaux = (await client.query(
    `SELECT column_name FROM information_schema.columns WHERE table_name = 'compta_transactions' AND column_name = 'date_taux'`,
  )).rows[0];
  assert.ok(colonneTaux, 'colonne date_taux sur compta_transactions');
  assert.equal((await client.query('SELECT COUNT(*)::int AS n FROM compta_departements')).rows[0].n, 8);
  assert.equal((await client.query('SELECT COUNT(*)::int AS n FROM compta_comptes')).rows[0].n, 4);
  assert.equal((await client.query('SELECT COUNT(*)::int AS n FROM compta_plan')).rows[0].n, 14);
  const taux = (await client.query("SELECT taux_million FROM compta_taux WHERE devise_source = 'XOF' AND devise_cible = 'CAD' AND actif")).rows[0];
  assert.equal(Number(taux.taux_million), 2198);
  const eco = (await client.query("SELECT actif FROM compta_taux WHERE devise_source = 'ECO'")).rows[0];
  assert.equal(eco.actif, false);
  const params = (await client.query('SELECT * FROM compta_parametres')).rows[0];
  assert.equal(params.devise_defaut, 'XOF');
  assert.equal(params.devise_reference, 'CAD');
  assert.equal(params.eco_actif, false);
});

// ── Accès ─────────────────────────────────────────────────────
test('accès : sans jeton 401, membre simple 403, auditeur lit seulement', async () => {
  const sans = await get('/compta/tableau-de-bord');
  assert.equal(sans.statut, 401);
  const membre = await get('/compta/tableau-de-bord', comptes.jetonMembre);
  assert.equal(membre.statut, 403);
  const auditeur = await get('/compta/tableau-de-bord', comptes.jetonAuditeur);
  assert.equal(auditeur.statut, 200);
  const ecriture = await post('/compta/recettes', {
    montant_minor: 1000, devise: 'XOF', categorie: 'Dons', date_operation: '2026-11-10',
    compte_id: banqueId, libelle: 'Refus auditeur',
  }, comptes.jetonAuditeur);
  assert.equal(ecriture.statut, 403);
});

// ── Recette ───────────────────────────────────────────────────
let recetteId;
let recetteRef;
test('recette enregistrée : référence unique, conversion conservée, écriture équilibrée', async () => {
  const r = await post('/compta/recettes', {
    montant_minor: 650000, devise: 'XOF', categorie: 'Dons', date_operation: '2026-11-10',
    departement_id: deptAdminId, compte_id: banqueId, libelle: 'Dons, culte du dimanche',
  }, comptes.jetonComptable);
  assert.equal(r.statut, 201, JSON.stringify(r.data));
  recetteId = r.data.transaction.id;
  recetteRef = r.data.transaction.reference;
  assert.match(recetteRef, /^REC-2026-\d{4}$/);
  assert.equal(r.data.transaction.statut, 'comptabilisee');
  assert.equal(r.data.transaction.montant_minor, 650000);
  assert.equal(r.data.transaction.devise, 'XOF');
  assert.equal(r.data.transaction.taux_million, 2198);
  assert.equal(r.data.transaction.montant_ref_minor, 1429);
  const detail = await get(`/compta/transactions/${recetteId}`, comptes.jetonComptable);
  assert.equal(detail.statut, 200);
  assert.ok(detail.data.ecriture, 'écriture liée');
  const lignes = detail.data.ecriture.lignes;
  assert.equal(lignes.length, 2);
  const debit = lignes.reduce((s, l) => s + l.debit_minor, 0);
  const credit = lignes.reduce((s, l) => s + l.credit_minor, 0);
  assert.equal(debit, credit);
  assert.equal(debit, 650000);
  assert.equal(lignes.find((l) => l.debit_minor > 0).compte_code, '512');
  assert.equal(lignes.find((l) => l.credit_minor > 0).compte_code, '754');
});

// ── Dépense sans justificatif ─────────────────────────────────
test('dépense sans justificatif refusée, avec justificatif acceptée', async () => {
  const sans = await post('/compta/depenses', {
    montant_minor: 120000, devise: 'XOF', categorie: 'Location', date_operation: '2026-11-11',
    departement_id: deptJeunesseId, compte_id: banqueId, libelle: 'Location salle',
    beneficiaire: 'Salle municipale',
  }, comptes.jetonResponsable);
  assert.equal(sans.statut, 400);
  const avec = await appelMultipart('/compta/depenses', {
    montant_minor: 120000, devise: 'XOF', categorie: 'Location', date_operation: '2026-11-11',
    departement_id: deptJeunesseId, compte_id: banqueId, libelle: 'Location salle',
    beneficiaire: 'Salle municipale',
  }, PNG_1X1, comptes.jetonResponsable);
  assert.equal(avec.statut, 201, JSON.stringify(avec.data));
  assert.match(avec.data.transaction.reference, /^DEP-2026-\d{4}$/);
  assert.equal(avec.data.transaction.statut, 'en_attente');
  assert.ok(avec.data.transaction.justificatif_fichier_id, 'justificatif attaché');
  comptes.depenseJeunesseId = avec.data.transaction.id;
});

// ── Double validation ─────────────────────────────────────────
test('double validation : demandeur refusé, étape 1 puis étape 2 puis paiement', async () => {
  const id = comptes.depenseJeunesseId;
  // Le demandeur est responsable, pas comptable : 403.
  const parDemandeur = await post(`/compta/transactions/${id}/valider-1`, {}, comptes.jetonResponsable);
  assert.equal(parDemandeur.statut, 403);
  // Étape 2 avant étape 1 : 409.
  const tropTot = await post(`/compta/transactions/${id}/valider-2`, {}, comptes.jetonAdmin);
  assert.equal(tropTot.statut, 409);
  // Étape 1 par le comptable.
  const v1 = await post(`/compta/transactions/${id}/valider-1`, {}, comptes.jetonComptable);
  assert.equal(v1.statut, 200, JSON.stringify(v1.data));
  assert.equal(v1.data.transaction.statut, 'validee_1');
  // Étape 1 une deuxième fois : 409.
  const v1bis = await post(`/compta/transactions/${id}/valider-1`, {}, comptes.jetonComptable);
  assert.equal(v1bis.statut, 409);
  // Paiement avant étape 2 : 409.
  const totPaye = await post(`/compta/transactions/${id}/payer`, {}, comptes.jetonComptable);
  assert.equal(totPaye.statut, 409);
  // Étape 2 par l'administrateur général.
  const v2 = await post(`/compta/transactions/${id}/valider-2`, {}, comptes.jetonAdmin);
  assert.equal(v2.statut, 200, JSON.stringify(v2.data));
  assert.equal(v2.data.transaction.statut, 'a_payer');
  // Paiement : sortie de trésorerie comptée ici seulement, RG11.
  const payee = await post(`/compta/transactions/${id}/payer`, {}, comptes.jetonComptable);
  assert.equal(payee.statut, 200, JSON.stringify(payee.data));
  assert.equal(payee.data.transaction.statut, 'comptabilisee');
  const detail = await get(`/compta/transactions/${id}`, comptes.jetonComptable);
  assert.equal(detail.data.validations.length, 2);
  assert.ok(detail.data.ecriture, 'écriture de paiement liée');
  const lignes = detail.data.ecriture.lignes;
  assert.equal(lignes.reduce((s, l) => s + l.debit_minor, 0), 120000);
  assert.equal(lignes.reduce((s, l) => s + l.credit_minor, 0), 120000);
  assert.equal(lignes.find((l) => l.debit_minor > 0).compte_code, '613');
});

test('double validation : même personne aux deux étapes refusée, demandeur comptable refusé', async () => {
  // L'administrateur général porte le rôle comptable : il valide
  // l'étape 1, puis sa propre étape 2 est refusée, RG02.
  const cree = await appelMultipart('/compta/depenses', {
    montant_minor: 50000, devise: 'XOF', categorie: 'Transport', date_operation: '2026-11-12',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: 'Transport évangélisation',
  }, PNG_1X1, comptes.jetonResponsable);
  assert.equal(cree.statut, 201);
  const id = cree.data.transaction.id;
  const v1 = await post(`/compta/transactions/${id}/valider-1`, {}, comptes.jetonAdmin);
  assert.equal(v1.statut, 200, JSON.stringify(v1.data));
  const v2 = await post(`/compta/transactions/${id}/valider-2`, {}, comptes.jetonAdmin);
  assert.equal(v2.statut, 403, 'même personne aux deux étapes');
  // Le comptable demandeur ne valide pas sa propre demande, RG03.
  const propre = await appelMultipart('/compta/depenses', {
    montant_minor: 10000, devise: 'XOF', categorie: 'Communication', date_operation: '2026-11-12',
    departement_id: deptAdminId, compte_id: caisseId, libelle: 'Frais propres du comptable',
  }, PNG_1X1, comptes.jetonComptable);
  assert.equal(propre.statut, 201);
  const refuse = await post(`/compta/transactions/${propre.data.transaction.id}/valider-1`, {}, comptes.jetonComptable);
  assert.equal(refuse.statut, 403, 'demandeur qui approuve');
});

// ── Rejet ─────────────────────────────────────────────────────
test('rejet sans motif refusé, rejet avec motif notifié et tracé', async () => {
  const cree = await appelMultipart('/compta/depenses', {
    montant_minor: 30000, devise: 'XOF', categorie: 'Social', date_operation: '2026-11-13',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: 'Aide sociale',
  }, PNG_1X1, comptes.jetonResponsable);
  assert.equal(cree.statut, 201);
  const id = cree.data.transaction.id;
  const sansMotif = await post(`/compta/transactions/${id}/rejeter`, {}, comptes.jetonComptable);
  assert.equal(sansMotif.statut, 400);
  const rejet = await post(`/compta/transactions/${id}/rejeter`, { motif: 'Justificatif illisible.' }, comptes.jetonComptable);
  assert.equal(rejet.statut, 200, JSON.stringify(rejet.data));
  assert.equal(rejet.data.transaction.statut, 'rejetee');
  assert.equal(rejet.data.transaction.motif_rejet, 'Justificatif illisible.');
});

// ── Écriture déséquilibrée ────────────────────────────────────
test('écriture déséquilibrée refusée, équilibrée acceptée puis extournée', async () => {
  const desequilibree = await post('/compta/ecritures', {
    date_ecriture: '2026-11-14', libelle: 'Test déséquilibré', journal: 'od', devise: 'XOF',
    lignes: [
      { compte_code: '606', libelle: 'Charges', debit_minor: 100000, credit_minor: 0 },
      { compte_code: '512', libelle: 'Banque', debit_minor: 0, credit_minor: 90000 },
    ],
  }, comptes.jetonComptable);
  assert.equal(desequilibree.statut, 400);
  const equilibree = await post('/compta/ecritures', {
    date_ecriture: '2026-11-14', libelle: 'Régularisation test', journal: 'od', devise: 'XOF',
    lignes: [
      { compte_code: '606', libelle: 'Charges', debit_minor: 100000, credit_minor: 0 },
      { compte_code: '512', libelle: 'Banque', debit_minor: 0, credit_minor: 100000 },
    ],
  }, comptes.jetonComptable);
  assert.equal(equilibree.statut, 201, JSON.stringify(equilibree.data));
  assert.match(equilibree.data.ecriture.reference, /^JE-2026-\d{6}$/);
  const ext = await post(`/compta/ecritures/${equilibree.data.ecriture.id}/extourner`, { motif: 'Erreur de compte.' }, comptes.jetonComptable);
  assert.equal(ext.statut, 200, JSON.stringify(ext.data));
  assert.equal(ext.data.ecriture.statut, 'extournee');
  assert.ok(ext.data.contre_ecriture.reference.startsWith('JE-2026-'));
  const extBis = await post(`/compta/ecritures/${equilibree.data.ecriture.id}/extourner`, { motif: 'Encore.' }, comptes.jetonComptable);
  assert.equal(extBis.statut, 409);
});

// ── Devises ───────────────────────────────────────────────────
test('conversion : origine et converti conservés, USD vers CAD', async () => {
  const conv = await get('/compta/devises/convertir?montant_minor=100000&depuis=USD&vers=CAD', comptes.jetonComptable);
  assert.equal(conv.statut, 200);
  assert.equal(conv.data.taux_million, 1400000);
  assert.equal(conv.data.montant_converti_minor, 140000);
  const r = await post('/compta/recettes', {
    montant_minor: 50000, devise: 'USD', categorie: 'Partenariats', date_operation: '2026-11-15',
    departement_id: deptAdminId, compte_id: banqueId, libelle: 'Don partenaire, Canada',
  }, comptes.jetonComptable);
  assert.equal(r.statut, 201, JSON.stringify(r.data));
  assert.equal(r.data.transaction.montant_minor, 50000);
  assert.equal(r.data.transaction.montant_ref_minor, 70000);
  const eco = await post('/compta/recettes', {
    montant_minor: 1000, devise: 'ECO', categorie: 'Dons', date_operation: '2026-11-15',
    compte_id: banqueId, libelle: 'Don en Eco',
  }, comptes.jetonComptable);
  assert.equal(eco.statut, 400, 'ECO inactif refusé');
});

// ── Transfert et consolidation ────────────────────────────────
test('transfert interne pas une recette, consolidation sans doublon', async () => {
  const avant = await get('/compta/tableau-de-bord?periode=2026-11&devise_affichage=XOF', comptes.jetonAdmin);
  assert.equal(avant.statut, 200);
  const recettesAvant = avant.data.recettes_minor;
  const trf = await post('/compta/transferts', {
    compte_source_id: banqueId, compte_cible_id: caisseId, montant_minor: 200000,
    devise: 'XOF', libelle: 'Transfert banque vers caisse', date_operation: '2026-11-16',
  }, comptes.jetonComptable);
  assert.equal(trf.statut, 201, JSON.stringify(trf.data));
  assert.match(trf.data.transaction.reference, /^TRF-2026-\d{4}$/);
  assert.equal(trf.data.transaction.type, 'transfert');
  const apres = await get('/compta/tableau-de-bord?periode=2026-11&devise_affichage=XOF', comptes.jetonAdmin);
  assert.equal(apres.data.recettes_minor, recettesAvant, 'le transfert ne gonfle pas les recettes, RG08');
  // Consolidation : une recette Jeunesse + une recette Administration
  // comptent une fois chacune, sans doublon entre départements.
  const r1 = await post('/compta/recettes', {
    montant_minor: 100000, devise: 'XOF', categorie: 'Dons', date_operation: '2026-11-17',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: 'Don Jeunesse',
  }, comptes.jetonComptable);
  const r2 = await post('/compta/recettes', {
    montant_minor: 200000, devise: 'XOF', categorie: 'Dons', date_operation: '2026-11-17',
    departement_id: deptAdminId, compte_id: banqueId, libelle: 'Don Administration',
  }, comptes.jetonComptable);
  assert.equal(r1.statut, 201);
  assert.equal(r2.statut, 201);
  const fin = await get('/compta/tableau-de-bord?periode=2026-11&devise_affichage=XOF', comptes.jetonAdmin);
  assert.equal(fin.data.recettes_minor, recettesAvant + 300000);
  const liste = await get('/compta/transactions?type=recette&periode=2026-11&limite=100', comptes.jetonAdmin);
  const refs = liste.data.transactions.map((t) => t.reference);
  assert.equal(new Set(refs).size, refs.length, 'références uniques, RG01');
});

// ── Budgets ───────────────────────────────────────────────────
test('budgets : prévu, payé, engagé, disponible', async () => {
  const cree = await post('/compta/budgets', {
    nom: 'Conférence annuelle', type: 'departement', departement_id: deptJeunesseId,
    annee: 2026, mois: 11, montant_minor: 2000000, devise: 'XOF',
  }, comptes.jetonComptable);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  const id = cree.data.budget.id;
  const detail = await get(`/compta/budgets/${id}`, comptes.jetonComptable);
  assert.equal(detail.statut, 200);
  assert.equal(detail.data.budget.prevu_minor, 2000000);
  assert.equal(detail.data.budget.paye_minor, 120000);
  assert.equal(detail.data.budget.engage_minor, 50000);
  assert.equal(detail.data.budget.disponible_minor, 2000000 - 170000);
});

// ── Comptes, rapprochement, import ────────────────────────────
test('rapprochement CSV puis pointage', async () => {
  const csv = 'date,libelle,montant\n2026-11-10,Dons culte,650000\n2026-11-11,Location salle,-120000\n';
  const r = await appelMultipartFichier(`/compta/comptes/${banqueId}/rapprochement`, 'fichier', Buffer.from(csv, 'utf8'), 'releve.csv', comptes.jetonComptable);
  assert.equal(r.statut, 201, JSON.stringify(r.data));
  const id = r.data.rapprochement.id;
  assert.equal(r.data.rapprochement.total_lignes, 2);
  const detail = await get(`/compta/rapprochements/${id}`, comptes.jetonComptable);
  assert.equal(detail.data.lignes.length, 2);
  const pointe = await post(`/compta/rapprochements/${id}/pointer`, {
    ligne_id: detail.data.lignes[0].id, transaction_id: recetteId,
  }, comptes.jetonComptable);
  assert.equal(pointe.statut, 200, JSON.stringify(pointe.data));
  assert.equal(pointe.data.rapprochement.pointees, 1);
});

test('import historique idempotent par référence', async () => {
  const csv = 'reference,date,libelle,categorie,montant,devise,type\nHIST-2026-0001,2026-11-05,Don ancien,Dons,25000,XOF,recette\nHIST-2026-0002,2026-11-06,Charge ancienne,Administration,15000,XOF,depense\n';
  const form = new FormData();
  form.append('fichier', new Blob([Buffer.from(csv, 'utf8')], { type: 'text/csv' }), 'historique.csv');
  const envoyer = async () => {
    const f = new FormData();
    f.append('fichier', new Blob([Buffer.from(csv, 'utf8')], { type: 'text/csv' }), 'historique.csv');
    const r = await fetch(`${BASE}/compta/import-historique`, {
      method: 'POST', headers: { authorization: `Bearer ${comptes.jetonComptable}` }, body: f,
    });
    return { statut: r.status, data: await r.json() };
  };
  const premier = await envoyer();
  assert.equal(premier.statut, 200, JSON.stringify(premier.data));
  assert.equal(premier.data.importes, 2);
  assert.equal(premier.data.ignores, 0);
  const second = await envoyer();
  assert.equal(second.data.importes, 0);
  assert.equal(second.data.ignores, 2);
});

// ── Rapports, états, audit, rôles ────────────────────────────
test('rapports csv, xlsx et pdf ; états OBNL ; audit tracé', async () => {
  const csv = await fetch(`${BASE}/compta/rapports/recettes?periode=2026-11&format=csv`, {
    headers: { authorization: `Bearer ${comptes.jetonComptable}` },
  });
  assert.equal(csv.status, 200);
  const texte = await csv.text();
  assert.ok(texte.includes(recetteRef), 'le rapport reprend la recette');
  const xlsx = await fetch(`${BASE}/compta/rapports/balance?periode=2026-11&format=xlsx`, {
    headers: { authorization: `Bearer ${comptes.jetonComptable}` },
  });
  assert.equal(xlsx.status, 200);
  assert.match(xlsx.headers.get('content-type'), /spreadsheetml/);
  const pdf = await fetch(`${BASE}/compta/rapports/bilan?periode=2026-11&format=pdf`, {
    headers: { authorization: `Bearer ${comptes.jetonComptable}` },
  });
  assert.equal(pdf.status, 200);
  assert.match(pdf.headers.get('content-type'), /pdf/);
  const bilan = await get('/compta/etats/bilan?periode=2026-11', comptes.jetonComptable);
  assert.equal(bilan.statut, 200);
  assert.ok('fonds_associatifs' in bilan.data.passif_et_actif_net, 'présentation OBNL, pas société commerciale');
  const resultat = await get('/compta/etats/resultat?periode=2026-11', comptes.jetonComptable);
  assert.equal(resultat.statut, 200);
  assert.ok(typeof resultat.data.excedent_minor === 'number');
  const audit = await get('/compta/audit?objet=compta_transactions&limite=100', comptes.jetonAuditeur);
  assert.equal(audit.statut, 200);
  assert.ok(audit.data.audit.some((a) => a.action === 'transaction.recette_creee'), 'audit écrit sur action sensible');
  assert.ok(audit.data.audit.every((a) => a.avant !== undefined && a.apres !== undefined));
});

test('responsable limité à son département, rôles gérés par l’administrateur général', async () => {
  const liste = await get('/compta/transactions?limite=100', comptes.jetonResponsable);
  assert.equal(liste.statut, 200);
  assert.ok(liste.data.transactions.every((t) => t.departement_id === deptJeunesseId || t.departement_id === null));
  const autre = await get(`/compta/transactions/${recetteId}`, comptes.jetonResponsable);
  assert.equal(autre.statut, 404, 'détail hors périmètre masqué');
  const role = await post('/compta/roles', {
    membre_id: comptes.membre.membreId, role: 'auditeur',
  }, comptes.jetonAdmin);
  assert.equal(role.statut, 201, JSON.stringify(role.data));
  const lecture = await get('/compta/tableau-de-bord', comptes.jetonMembre);
  assert.equal(lecture.statut, 200, 'nouvel auditeur lit');
  const supprime = await suppr(`/compta/roles/${role.data.role.id}`, comptes.jetonAdmin);
  assert.equal(supprime.statut, 200);
  const plus = await get('/compta/tableau-de-bord', comptes.jetonMembre);
  assert.equal(plus.statut, 403, 'rôle retiré, accès fermé');
  const params = await get('/compta/parametres', comptes.jetonAdmin);
  assert.equal(params.statut, 200);
  assert.equal(params.data.parametres.eco_actif, false);
  const patchComptable = await patch('/compta/parametres', { eco_actif: true }, comptes.jetonComptable);
  assert.equal(patchComptable.statut, 403, 'paramètres réservés à l’administrateur général');
});

// ── Correctifs, bloc 12e72a9, 28 nov. 2026 ────────────────────
// Points 1, 3, 4, 5, 7, 8, 12, 14, 15. Ces tests sont placés
// avant les clôtures de période : novembre doit rester ouvert.
const PDF_MINIMAL = Buffer.from(
  '%PDF-1.4\n1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 100 100] >>\nendobj\ntrailer\n<< /Root 1 0 R >>\n%%EOF\n', 'utf8');

async function appelMultipartPdf(chemin, champs, jeton) {
  const form = new FormData();
  for (const [k, v] of Object.entries(champs)) form.append(k, String(v));
  form.append('justificatif', new Blob([PDF_MINIMAL], { type: 'application/pdf' }), 'justificatif.pdf');
  const r = await fetch(`${BASE}${chemin}`, {
    method: 'POST',
    headers: { ...(jeton ? { authorization: `Bearer ${jeton}` } : {}) },
    body: form,
  });
  let data = null;
  try { data = await r.json(); } catch (_) {}
  return { statut: r.status, data };
}

async function payerDepenseComplete(id) {
  const v1 = await post(`/compta/transactions/${id}/valider-1`, {}, comptes.jetonComptable);
  assert.equal(v1.statut, 200, JSON.stringify(v1.data));
  const v2 = await post(`/compta/transactions/${id}/valider-2`, {}, comptes.jetonAdmin);
  assert.equal(v2.statut, 200, JSON.stringify(v2.data));
  const payee = await post(`/compta/transactions/${id}/payer`, {}, comptes.jetonComptable);
  assert.equal(payee.statut, 200, JSON.stringify(payee.data));
}

test('correctifs : noms joints, date du taux et totaux complets du compte', async () => {
  const detail = await get(`/compta/transactions/${recetteId}`, comptes.jetonComptable);
  assert.equal(detail.statut, 200);
  assert.equal(detail.data.transaction.departement_nom, 'Administration générale');
  assert.equal(detail.data.transaction.compte_nom, 'Banque principale');
  assert.equal(detail.data.transaction.date_taux, '2026-11-01', 'taux semé du 1er novembre, RG07');
  assert.equal(detail.data.conversion.date_taux, '2026-11-01');
  const liste = await get('/compta/transactions?limite=5', comptes.jetonComptable);
  assert.ok('departement_nom' in liste.data.transactions[0]);
  assert.ok('compte_nom' in liste.data.transactions[0]);
  // Totaux complets : un compte neuf, 51 recettes de 1 000 XOF
  // insérées en une seule requête SQL, le détail ne renvoie
  // que 50 mouvements, les totaux disent 51 000. L'insertion
  // directe évite 51 appels HTTP, la limite est de 120 par
  // minute pour toute la suite de tests.
  const cree = await post('/compta/comptes', {
    code: `TOT-${SUFFIXE}`, libelle: 'Compte totaux test', type: 'banque', devise: 'XOF', solde_initial_minor: 0,
  }, comptes.jetonComptable);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  const compteId = cree.data.compte.id;
  const valeurs = Array.from({ length: 51 }, (_, i) =>
    `('TOT-${SUFFIXE}-${String(i).padStart(2, '0')}', 'recette', 'Don totaux ${i}', 'Dons', 1000, 'XOF', 2198, '2026-11-01', 2, '2026-11-10', '${compteId}', 'comptabilisee')`).join(',\n');
  await client.query(
    `INSERT INTO compta_transactions (reference, type, libelle, categorie, montant_minor, devise, taux_million, date_taux, montant_ref_minor, date_operation, compte_id, statut)
     VALUES ${valeurs}`);
  const compte = await get(`/compta/comptes/${compteId}`, comptes.jetonComptable);
  assert.equal(compte.statut, 200);
  assert.equal(compte.data.mouvements.length, 50, 'affichage limité à 50');
  assert.equal(compte.data.compte.entrees_minor, 51000, 'total complet, pas les 50 derniers');
  assert.equal(compte.data.compte.sorties_minor, 0);
});

test('correctifs : états en devise demandée, CAD par défaut', async () => {
  const cad = await get('/compta/etats/resultat?periode=2026-11', comptes.jetonComptable);
  assert.equal(cad.statut, 200);
  assert.equal(cad.data.devise, 'CAD');
  const xof = await get('/compta/etats/resultat?periode=2026-11&devise=XOF', comptes.jetonComptable);
  assert.equal(xof.statut, 200);
  assert.equal(xof.data.devise, 'XOF');
  assert.ok(xof.data.produits_minor > cad.data.produits_minor, 'les montants suivent la devise demandée');
  const bilan = await get('/compta/etats/bilan?periode=2026-11&devise=XOF', comptes.jetonComptable);
  assert.equal(bilan.statut, 200);
  assert.equal(bilan.data.devise, 'XOF');
});

test('correctifs : filtres periode des budgets et de l’audit', async () => {
  const nov = await post('/compta/budgets', {
    nom: `Budget periode nov ${SUFFIXE}`, type: 'mensuel', departement_id: deptJeunesseId,
    annee: 2026, mois: 11, montant_minor: 100000, devise: 'XOF',
  }, comptes.jetonComptable);
  assert.equal(nov.statut, 201, JSON.stringify(nov.data));
  const dec = await post('/compta/budgets', {
    nom: `Budget periode dec ${SUFFIXE}`, type: 'mensuel', departement_id: deptJeunesseId,
    annee: 2026, mois: 12, montant_minor: 100000, devise: 'XOF',
  }, comptes.jetonComptable);
  assert.equal(dec.statut, 201, JSON.stringify(dec.data));
  const listeNov = await get('/compta/budgets?periode=2026-11', comptes.jetonComptable);
  const idsNov = listeNov.data.budgets.map((b) => b.id);
  assert.ok(idsNov.includes(nov.data.budget.id));
  assert.ok(!idsNov.includes(dec.data.budget.id), 'le budget de décembre ne sort pas en novembre');
  const listeDec = await get('/compta/budgets?periode=2026-12', comptes.jetonComptable);
  const idsDec = listeDec.data.budgets.map((b) => b.id);
  assert.ok(idsDec.includes(dec.data.budget.id));
  assert.ok(!idsDec.includes(nov.data.budget.id));
  const auditNov = await get('/compta/audit?periode=2026-11', comptes.jetonAuditeur);
  assert.equal(auditNov.statut, 200);
  assert.ok(auditNov.data.total > 0);
  const auditVide = await get('/compta/audit?periode=2020-01', comptes.jetonAuditeur);
  assert.equal(auditVide.statut, 200);
  assert.equal(auditVide.data.total, 0);
});

test('correctifs : clé plan et justificatif PDF servi avec contrôle d’accès', async () => {
  const cree = await post('/compta/plan', {
    code: '999', libelle: 'Compte test plan', type: 'charge',
  }, comptes.jetonComptable);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  assert.equal(cree.data.plan.code, '999', 'clé {plan}, pas {compte}');
  assert.equal(cree.data.compte, undefined);
  const modifie = await patch(`/compta/plan/${cree.data.plan.id}`, { libelle: 'Compte test plan modifié' }, comptes.jetonComptable);
  assert.equal(modifie.statut, 200, JSON.stringify(modifie.data));
  assert.equal(modifie.data.plan.libelle, 'Compte test plan modifié');
  assert.equal(modifie.data.compte, undefined);
  const depense = await appelMultipartPdf('/compta/depenses', {
    montant_minor: 15000, devise: 'XOF', categorie: 'Administration', date_operation: '2026-11-18',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: 'Fournitures, justificatif PDF',
    beneficiaire: 'Papeterie test',
  }, comptes.jetonResponsable);
  assert.equal(depense.statut, 201, JSON.stringify(depense.data));
  const fichierId = depense.data.transaction.justificatif_fichier_id;
  assert.ok(fichierId, 'justificatif PDF attaché');
  const sansJeton = await fetch(`${BASE}/fichiers/${fichierId}`);
  assert.equal(sansJeton.status, 401, 'sans jeton, authentification requise');
  const membre = await fetch(`${BASE}/fichiers/${fichierId}`, {
    headers: { authorization: `Bearer ${comptes.jetonMembre}` },
  });
  assert.equal(membre.status, 404, 'membre simple, sans rôle comptable');
  const comptable = await fetch(`${BASE}/fichiers/${fichierId}`, {
    headers: { authorization: `Bearer ${comptes.jetonComptable}` },
  });
  assert.equal(comptable.status, 200, 'comptable autorisé');
  assert.match(comptable.headers.get('content-type'), /pdf/);
  // Non-régression : le justificatif image d'avant reste servi.
  const detailPng = await get(`/compta/transactions/${comptes.depenseJeunesseId}`, comptes.jetonComptable);
  const pngId = detailPng.data.transaction.justificatif_fichier_id;
  const png = await fetch(`${BASE}/fichiers/${pngId}`, {
    headers: { authorization: `Bearer ${comptes.jetonComptable}` },
  });
  assert.equal(png.status, 200);
  assert.match(png.headers.get('content-type'), /image\/png/);
});

test('correctifs : rapport événement filtré par activité', async () => {
  const libelleA = `Camp test A ${SUFFIXE}`;
  const libelleB = `Camp test B ${SUFFIXE}`;
  const a = await post('/compta/recettes', {
    montant_minor: 40000, devise: 'XOF', categorie: 'Recettes d’événements', date_operation: '2026-11-19',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: libelleA, activite: `Camp A ${SUFFIXE}`,
  }, comptes.jetonComptable);
  assert.equal(a.statut, 201, JSON.stringify(a.data));
  const b = await post('/compta/recettes', {
    montant_minor: 30000, devise: 'XOF', categorie: 'Recettes d’événements', date_operation: '2026-11-19',
    departement_id: deptJeunesseId, compte_id: caisseId, libelle: libelleB, activite: `Camp B ${SUFFIXE}`,
  }, comptes.jetonComptable);
  assert.equal(b.statut, 201, JSON.stringify(b.data));
  const rapport = await fetch(
    `${BASE}/compta/rapports/evenement?periode=2026-11&activite=${encodeURIComponent(`Camp A ${SUFFIXE}`)}&format=csv`,
    { headers: { authorization: `Bearer ${comptes.jetonComptable}` } },
  );
  assert.equal(rapport.status, 200);
  const texte = await rapport.text();
  assert.ok(texte.includes(libelleA), 'l’activité demandée sort');
  assert.ok(!texte.includes(libelleB), 'l’autre activité ne sort pas');
});

test('correctifs : alertes budget dédupliquées par budget, seuil et période', async () => {
  const cree = await post('/compta/budgets', {
    nom: `Budget dedup ${SUFFIXE}`, type: 'mensuel', departement_id: deptJeunesseId,
    annee: 2026, mois: 11, montant_minor: 100000, devise: 'XOF',
  }, comptes.jetonComptable);
  assert.equal(cree.statut, 201, JSON.stringify(cree.data));
  const budgetId = cree.data.budget.id;
  const compter = async () => (await client.query(
    'SELECT COUNT(*)::int AS n FROM compta_alertes_budget WHERE budget_id = $1', [budgetId],
  )).rows[0].n;
  assert.equal(await compter(), 0);
  for (const jour of ['2026-11-21', '2026-11-22']) {
    const dep = await appelMultipart('/compta/depenses', {
      montant_minor: 10000, devise: 'XOF', categorie: 'Logistique', date_operation: jour,
      departement_id: deptJeunesseId, compte_id: caisseId, libelle: `Logistique dedup ${jour}`,
      beneficiaire: 'Fournisseur test',
    }, PNG_1X1, comptes.jetonResponsable);
    assert.equal(dep.statut, 201, JSON.stringify(dep.data));
    await payerDepenseComplete(dep.data.transaction.id);
  }
  assert.equal(await compter(), 1, 'deux paiements au-dessus du seuil, une seule alerte');
});

// ── Période clôturée, en dernier ──────────────────────────────
test('période clôturée verrouillée, RG09', async () => {
  const cloture = await post(`/compta/periodes/${periodeDecId}/cloturer`, {}, comptes.jetonAdmin);
  assert.equal(cloture.statut, 200, JSON.stringify(cloture.data));
  assert.equal(cloture.data.periode.statut, 'cloturee');
  const recette = await post('/compta/recettes', {
    montant_minor: 10000, devise: 'XOF', categorie: 'Dons', date_operation: '2026-12-15',
    compte_id: banqueId, libelle: 'Don en décembre clôturé',
  }, comptes.jetonComptable);
  assert.equal(recette.statut, 409, 'recette en période clôturée refusée');
  const ecriture = await post('/compta/ecritures', {
    date_ecriture: '2026-12-15', libelle: 'Écriture en décembre clôturé', journal: 'od', devise: 'XOF',
    lignes: [
      { compte_code: '606', libelle: 'Charges', debit_minor: 5000, credit_minor: 0 },
      { compte_code: '512', libelle: 'Banque', debit_minor: 0, credit_minor: 5000 },
    ],
  }, comptes.jetonComptable);
  assert.equal(ecriture.statut, 409, 'écriture en période clôturée refusée');
  const recloture = await post(`/compta/periodes/${periodeDecId}/cloturer`, {}, comptes.jetonAdmin);
  assert.equal(recloture.statut, 409);
});

// ── Clôture par AAAA-MM, périodes clôturées visibles ──────────
// Correction de vérification finale, 28 nov. 2026 : le dialogue
// de clôture demande AAAA-MM, le serveur n'acceptait que
// l'identifiant, la clôture échouait toujours en 404.
test('clôture par AAAA-MM acceptée, périodes clôturées visibles', async () => {
  const cloture = await post('/compta/periodes/2026-11/cloturer', {}, comptes.jetonAdmin);
  assert.equal(cloture.statut, 200, JSON.stringify(cloture.data));
  assert.equal(cloture.data.periode.statut, 'cloturee');
  const params = await get('/compta/parametres', comptes.jetonAdmin);
  assert.equal(params.statut, 200);
  assert.ok(params.data.parametres.periodes_cloturees.includes('2026-11'));
  assert.ok(params.data.parametres.periodes_cloturees.includes('2026-12'));
  const recloture = await post('/compta/periodes/2026-11/cloturer', {}, comptes.jetonAdmin);
  assert.equal(recloture.statut, 409);
  const inconnue = await post('/compta/periodes/2027-01/cloturer', {}, comptes.jetonAdmin);
  assert.equal(inconnue.statut, 404);
});
