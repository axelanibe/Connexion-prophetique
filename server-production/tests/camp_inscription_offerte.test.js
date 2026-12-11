// Tests du lot 6, camp programme et inscription,
// 11 déc. 2026. Partie pure seulement, sans serveur ni
// base, comme camp_planning.test.js. Les routes et les
// gardes sont vérifiés par présence dans server.js. La
// partie intégration exigerait TEST_DATABASE_URL vers une
// base fraîche, jamais la production.
//
// Lancer : node --test tests/camp_inscription_offerte.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  NB_ECHEANCES_CAMP,
  montantEcheanceCamp,
  resteAPayerCamp,
  normaliserContactBeneficiaire,
  contactBeneficiaireValide,
  validerBeneficiairesCamp,
  prochaineEcheanceCamp,
  totalEcheanceCamp,
} from '../src/camp_inscription_offerte.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

test('exemple du lot : 15 000 pour soi, 6 fois 2 500', () => {
  assert.equal(NB_ECHEANCES_CAMP, 6);
  for (let numero = 1; numero <= 6; numero++) {
    assert.equal(montantEcheanceCamp(15000, numero), 2500);
  }
});

test('exemple du lot : 3 personnes, total 45 000, 6 échéances de 7 500', () => {
  const lignes = [
    { id: 'soi', montant_du: 15000 },
    { id: 'b1', montant_du: 15000 },
    { id: 'b2', montant_du: 15000 },
  ];
  const total = lignes.reduce((s, l) => s + l.montant_du, 0);
  assert.equal(total, 45000);
  for (let numero = 1; numero <= 6; numero++) {
    assert.equal(totalEcheanceCamp(lignes, numero), 7500);
  }
});

test('montant non divisible : la sixième échéance prend le reste', () => {
  const montants = [1, 2, 3, 4, 5, 6].map((n) => montantEcheanceCamp(10000, n));
  assert.deepEqual(montants, [1666, 1666, 1666, 1666, 1666, 1670]);
  assert.equal(montants.reduce((s, m) => s + m, 0), 10000);
  assert.equal(montantEcheanceCamp(0, 1), 0);
  assert.equal(montantEcheanceCamp(15000, 0), 0);
  assert.equal(montantEcheanceCamp(15000, 7), 0);
});

test('reste à payer : couvre le reste si déjà inscrit et payé en partie', () => {
  assert.equal(resteAPayerCamp(15000, 0), 15000);
  assert.equal(resteAPayerCamp(15000, 5000), 10000);
  assert.equal(resteAPayerCamp(15000, 15000), 0);
  assert.equal(resteAPayerCamp(15000, 20000), 0);
  assert.equal(resteAPayerCamp(0, 0), 0);
});

test('contact bénéficiaire : normalisation e-mail et téléphone', () => {
  assert.equal(
    normaliserContactBeneficiaire('  Test@Example.COM '),
    'test@example.com',
  );
  assert.equal(
    normaliserContactBeneficiaire('+225 07 08 09 10 11'),
    '+225708091011',
  );
  assert.equal(
    normaliserContactBeneficiaire('00225 708091011'),
    '+225708091011',
  );
  assert.equal(contactBeneficiaireValide('test@example.com'), true);
  assert.equal(contactBeneficiaireValide('test@'), false);
  assert.equal(contactBeneficiaireValide('+2250708091011'), true);
  assert.equal(contactBeneficiaireValide('123'), false);
});

test('bénéficiaires : nombre de personnes et champs obligatoires', () => {
  const bon = [{ nom: 'Bénéficiaire Test', contact: '0102030405' }];
  assert.equal(validerBeneficiairesCamp([], 1), null);
  assert.equal(validerBeneficiairesCamp(bon, 2), null);
  // Chaque personne supplémentaire doit avoir son bénéficiaire.
  assert.equal(validerBeneficiairesCamp([], 3).statut, 400);
  assert.equal(validerBeneficiairesCamp(bon, 3).statut, 400);
  assert.equal(validerBeneficiairesCamp(bon, 11).statut, 400);
  assert.equal(
    validerBeneficiairesCamp([{ nom: 'A', contact: '0102030405' }], 2).statut,
    400,
  );
  assert.equal(
    validerBeneficiairesCamp([{ nom: 'Nom Test', contact: '123' }], 2).statut,
    400,
  );
  assert.equal(
    validerBeneficiairesCamp(
      [{ nom: 'Nom Test', contact: '0102030405', message: 'x'.repeat(501) }],
      2,
    ).statut,
    400,
  );
});

test('bénéficiaires distincts : même contact refusé, formes équivalentes aussi', () => {
  const doublon = [
    { nom: 'Premier Test', contact: 'test@example.com' },
    { nom: 'Deuxième Test', contact: 'TEST@example.com' },
  ];
  assert.equal(validerBeneficiairesCamp(doublon, 3).statut, 409);
  const doublonTelephone = [
    { nom: 'Premier Test', contact: '+225 07 08 09 10 11' },
    { nom: 'Deuxième Test', contact: '00225708091011' },
  ];
  assert.equal(validerBeneficiairesCamp(doublonTelephone, 3).statut, 409);
});

test('prochaine échéance : première non confirmée pour toutes les lignes dues', () => {
  const lignes = [
    { id: 'soi', montant_du: 15000 },
    { id: 'b1', montant_du: 10000 },
    { id: 'paye', montant_du: 0 },
  ];
  assert.equal(prochaineEcheanceCamp(lignes, new Set()), 1);
  assert.equal(
    prochaineEcheanceCamp(lignes, new Set(['soi:1', 'b1:1'])),
    2,
  );
  // Une seule ligne confirmée sur l'échéance 2 : on y reste,
  // pour reprendre les demandes en attente sans doublon.
  assert.equal(
    prochaineEcheanceCamp(lignes, new Set(['soi:1', 'b1:1', 'soi:2'])),
    2,
  );
  const toutes = new Set();
  for (const id of ['soi', 'b1']) {
    for (let n = 1; n <= 6; n++) toutes.add(`${id}:${n}`);
  }
  assert.equal(prochaineEcheanceCamp(lignes, toutes), null);
  assert.equal(prochaineEcheanceCamp([{ id: 'x', montant_du: 0 }], new Set()), null);
});

test('routes du plan et migration dans server.js', () => {
  for (const morceau of [
    "app.post('/evenements/:id/inscription'",
    "app.get('/evenements/:id/plan-camp'",
    "app.post('/evenements/:id/plan-camp/echeance'",
    'CREATE TABLE IF NOT EXISTS plans_camp',
    'CREATE TABLE IF NOT EXISTS plans_camp_lignes',
    'uq_paiements_plan_echeance',
    'UNIQUE (payeur_membre_id, evenement_id)',
    'pg_advisory_xact_lock',
    'validerBeneficiairesCamp(beneficiaires, participants)',
    'Vous ne pouvez pas vous offrir ce camp à vous-même',
    'Chaque bénéficiaire doit être une personne distincte',
    'personneDansPlanCamp',
    'annonce_inscription_seule',
    'Camp offert, inscription enregistrée',
    'Votre pass sera disponible après la validation complète',
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});

test('gardes anti-doublon : confirmation par ligne de plan, plafond au tarif', () => {
  for (const morceau of [
    'WHERE plan_ligne_id = $1 AND echeance_numero = $2',
    'paye + cible.montant_fcfa > tarif',
    'plan_ligne_id IS NULL AND id <> $4',
    'Ce camp se paie en six échéances dans votre plan',
    'Ce camp est déjà dans un plan en six échéances',
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});

test('programme du camp : garde serveur inchangée, campeur et parent', () => {
  for (const morceau of [
    'async function peutVoirChronogramme',
    "l.statut = 'valide'",
    'Le programme est visible par les campeurs inscrits et leurs parents.',
    "app.get('/evenements/:id/chronogramme'",
    "app.post('/admin/evenements/:id/chronogramme'",
  ]) {
    assert.ok(serveur.includes(morceau), morceau);
  }
});
