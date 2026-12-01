// Tests des 9 points, 28 nov. 2026.
//
// Partie pure seulement : validateurs et formateurs des
// demandes d'aide et des démarches, sans serveur ni base,
// comme entraide.test.js. Les routes sont vérifiées par
// présence dans server.js, ci-dessous. La partie intégration
// (routes contre une base de test) exigerait TEST_DATABASE_URL,
// comme pour les stories et les témoignages.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  MOTIFS_AIDE,
  STATUTS_AIDE,
  validerDemandeAide,
  validerStatutAide,
  formaterDemandeAide,
} from '../src/demandes_aide.js';
import {
  TYPES_DEMARCHE,
  LIBELLES_DEMARCHE,
  PIECES_PAR_TYPE,
  STATUTS_DEMARCHE,
  validerDemandeAdministrative,
  validerStatutDemarche,
  formaterDemandeAdministrative,
} from '../src/demandes_administratives.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// ── Demandes d'aide, point 3 ──────────────────────────────────
test('demandes aide : 6 motifs, 4 statuts', () => {
  assert.deepEqual(MOTIFS_AIDE, [
    'Financière',
    'Alimentaire',
    'Santé',
    'Logement',
    'Scolarité',
    'Autre',
  ]);
  assert.deepEqual(STATUTS_AIDE, ['reçue', 'en cours', 'terminée', 'refusée']);
});

test('validerDemandeAide : motif et description obligatoires', () => {
  assert.equal(validerDemandeAide({ motif: 'Santé', description: 'Besoin d’aide.' }), null);
  assert.equal(validerDemandeAide({ motif: '', description: 'x' }).statut, 400);
  assert.equal(validerDemandeAide({ motif: 'Santé', description: '' }).statut, 400);
  assert.equal(validerDemandeAide({ motif: 'Santé', description: '   ' }).statut, 400);
  assert.equal(validerDemandeAide({ motif: 'x'.repeat(81), description: 'x' }).statut, 400);
  assert.equal(validerDemandeAide({ motif: 'Santé', description: 'x'.repeat(2001) }).statut, 400);
  assert.equal(validerDemandeAide({}).statut, 400);
});

test('validerStatutAide : 4 statuts seulement', () => {
  for (const s of STATUTS_AIDE) assert.equal(validerStatutAide({ statut: s }), null);
  assert.equal(validerStatutAide({ statut: 'ouverte' }).statut, 400);
  assert.equal(validerStatutAide({}).statut, 400);
});

test('formaterDemandeAide : auteur, jamais le contact', () => {
  const ligne = formaterDemandeAide({
    id: 'd1',
    motif: 'Santé',
    description: 'Besoin.',
    statut: 'reçue',
    auteur_nom: 'Test Membre',
    telephone: '0102030405',
    email: 'test@example.com',
  });
  assert.equal(ligne.motif, 'Santé');
  assert.equal(ligne.auteur_nom, 'Test Membre');
  assert.equal(ligne.telephone, undefined);
  assert.equal(ligne.email, undefined);
});

// ── Démarches administratives, point 8 ────────────────────────
test('démarches : 4 types décidés, pièces écrites avant de commencer', () => {
  assert.deepEqual(TYPES_DEMARCHE, [
    'attestation_membre',
    'certificat_etablissement',
    'absence',
    'autre_secretariat',
  ]);
  assert.equal(LIBELLES_DEMARCHE.attestation_membre, 'Attestation de membre');
  assert.equal(LIBELLES_DEMARCHE.absence, 'Absence');
  for (const t of TYPES_DEMARCHE) {
    assert.ok(Array.isArray(PIECES_PAR_TYPE[t]), t);
    assert.ok(PIECES_PAR_TYPE[t].length > 0, t);
  }
  assert.deepEqual(STATUTS_DEMARCHE, ['reçue', 'en cours', 'terminée']);
});

test('validerDemandeAdministrative : objet et description obligatoires', () => {
  assert.equal(validerDemandeAdministrative({ type: 'attestation_membre', objet: 'Attestation', description: 'Pour un dossier.' }), null);
  assert.equal(validerDemandeAdministrative({ type: 'autre', objet: 'x', description: 'y' }).statut, 400);
  assert.equal(validerDemandeAdministrative({ type: 'absence', objet: '', description: 'y' }).statut, 400);
  assert.equal(validerDemandeAdministrative({ type: 'absence', objet: 'x', description: 'y', date_debut: '2026-12-01' }).statut, 400);
  assert.equal(validerDemandeAdministrative({ type: 'absence', objet: 'x', description: 'y', date_debut: '2026-12-02', date_fin: '2026-12-01' }).statut, 400);
  assert.equal(validerDemandeAdministrative({ type: 'absence', objet: 'x', description: 'y', date_debut: '2026-12-01', date_fin: '2026-12-02' }), null);
  assert.equal(validerDemandeAdministrative({}).statut, 400);
});

test('validerStatutDemarche : 3 statuts seulement', () => {
  for (const s of STATUTS_DEMARCHE) assert.equal(validerStatutDemarche({ statut: s }), null);
  assert.equal(validerStatutDemarche({ statut: 'refusée' }).statut, 400);
  assert.equal(validerStatutDemarche({}).statut, 400);
  // « validée » n'est qu'un libellé d'affichage : le client
  // envoie « terminée », sinon le bouton Valider échoue en 400.
  assert.equal(validerStatutDemarche({ statut: 'validée' }).statut, 400);
});

test('formaterDemandeAdministrative : libellé et pièces', () => {
  const ligne = formaterDemandeAdministrative({
    id: 'd1',
    type: 'absence',
    objet: 'Absence du 1er décembre',
    description: 'Déplacement.',
    statut: 'reçue',
    membre_id: 'm1',
    auteur_nom: 'Test Membre',
    etablissement: 'Céleste',
    pieces: [{ id: 'f1', nom: 'justificatif.pdf' }],
  });
  assert.equal(ligne.libelle, 'Absence');
  assert.equal(ligne.pieces.length, 1);
  assert.equal(ligne.auteur_nom, 'Test Membre');
  assert.equal(ligne.demandeur_nom, 'Test Membre');
  assert.equal(ligne.etablissement, 'Céleste');
});

// ── Présence des routes et migrations, points 2 à 8 ──────────
test('routes demandes aide et démarches dans server.js', () => {
  for (const route of [
    "app.post('/moi/demandes-aide'",
    "app.get('/moi/demandes-aide'",
    "app.get('/admin/demandes-aide'",
    "app.patch('/admin/demandes-aide/:id'",
    "app.post('/moi/demandes-administratives'",
    "app.get('/moi/demandes-administratives'",
    "app.get('/admin/demandes-administratives'",
    "app.patch('/admin/demandes-administratives/:id'",
    "app.get('/demandes-administratives/:id/pieces/:fichierId'",
    'CREATE TABLE IF NOT EXISTS demandes_aide',
    'CREATE TABLE IF NOT EXISTS demandes_administratives',
  ]) {
    assert.ok(serveur.includes(route), route);
  }
});

test('inscription camp : participants, hébergement, repas, transport', () => {
  for (const morceau of [
    "participants: z.number().int().min(1).max(10)",
    "hebergement: z.enum(['sans', 'dortoir'])",
    "repas: z.enum(['sans', 'pension'])",
    "transport: z.enum(['propres_moyens', 'car'])",
    'ADD COLUMN IF NOT EXISTS participants int NOT NULL DEFAULT 1',
    "app.patch('/admin/inscriptions/:id'",
    "app.delete('/admin/inscriptions/:id'",
    'camp.inscription_modifiee',
    'camp.inscription_retiree',
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});

test('scolaire : série, rang et matières', () => {
  for (const morceau of [
    'ADD COLUMN IF NOT EXISTS serie text',
    'ADD COLUMN IF NOT EXISTS rang integer',
    'CREATE TABLE IF NOT EXISTS resultats_matieres',
    "app.post('/admin/suivis-scolaires/:id/matieres'",
    "app.get('/admin/suivis-scolaires/:id/matieres'",
    "app.get('/moi/suivis-scolaires/:id/matieres'",
    "app.delete('/admin/suivis-scolaires/:id/matieres/:matiereId'",
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});

test('finance : purge des refusés après 72 heures, point 6', () => {
  for (const morceau of [
    'purgerPaiementsRefuses',
    "statut = 'refuse' AND cree_le < now() - interval '72 hours'",
    "DELETE FROM journal_audit WHERE entite = 'paiements'",
    'setInterval(purgerPaiementsRefuses, 60 * 60 * 1000)',
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});

test('déconnecter tous les appareils : garder_jeton, point 2', () => {
  assert.ok(serveur.includes("app.post('/auth/deconnecter-tous'"), 'route');
  assert.ok(serveur.includes('garder_jeton'), 'garder_jeton');
});
