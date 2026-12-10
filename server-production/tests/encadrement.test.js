// Tests de l'encadrement spirituel, 9 déc. 2026.
//
// Partie pure seulement : elle teste les aides de
// src/encadrement.js sans serveur ni base, et tourne ici. La
// partie intégration (routes contre une base de test) n'est pas
// écrite : elle exigerait TEST_DATABASE_URL, comme pour le
// parrainage. Les routes sont vérifiées par le contrôle de
// démarrage et par l'exercice réel contre le serveur en ligne,
// comme pour les autres tranches serveur.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  STATUTS_ENCADREMENT,
  uuidValide,
  validerAffectation,
  validerContact,
  formaterAffectation,
  formaterMembreEncadrement,
} from '../src/encadrement.js';

const UUID_A = '11111111-1111-4111-8111-111111111111';
const UUID_B = '22222222-2222-4222-8222-222222222222';

// ── Constantes ───────────────────────────────────────────────
test('constantes : statut actif puis clos', () => {
  assert.deepEqual(STATUTS_ENCADREMENT, ['actif', 'clos']);
});

// ── UUID ─────────────────────────────────────────────────────
test('uuidValide : UUID seulement, jamais un nom ni une chaîne vide', () => {
  assert.equal(uuidValide(UUID_A), true);
  assert.equal(uuidValide(''), false);
  assert.equal(uuidValide('Jean'), false);
  assert.equal(uuidValide(null), false);
  assert.equal(uuidValide('11111111-1111-4111-8111'), false);
});

// ── Affectation ──────────────────────────────────────────────
test('validerAffectation : deux membres distincts, par identifiant', () => {
  assert.equal(validerAffectation({ jeune_id: UUID_A, responsable_id: UUID_B }), null);
  assert.equal(validerAffectation({ jeune_id: '', responsable_id: UUID_B }).statut, 400);
  assert.equal(validerAffectation({ jeune_id: UUID_A, responsable_id: '' }).statut, 400);
  assert.equal(validerAffectation({ jeune_id: UUID_A, responsable_id: UUID_A }).statut, 400);
});

// ── Contact ──────────────────────────────────────────────────
test('validerContact : note absente ou courte acceptée, note trop longue refusée', () => {
  assert.equal(validerContact({}), null);
  assert.equal(validerContact({ note: '' }), null);
  assert.equal(validerContact({ note: 'Échange après le culte.' }), null);
  assert.equal(validerContact({ note: 'x'.repeat(1000) }), null);
  assert.equal(validerContact({ note: 'x'.repeat(1001) }).statut, 400);
  assert.equal(validerContact({ note: 12 }).statut, 400);
});

// ── Format ───────────────────────────────────────────────────
test('formaterAffectation : noms, dates et statut, contact null tant qu’aucun échange n’est noté', () => {
  const forme = formaterAffectation({
    id: 'a1', jeune_id: UUID_A, jeune_nom: 'JEAN KOUASSI',
    responsable_id: UUID_B, responsable_nom: 'MARIE DUPONT',
    statut: 'actif', date_debut: '2026-12-09', dernier_contact_le: null, note: '',
  });
  assert.equal(forme.jeune_nom, 'JEAN KOUASSI');
  assert.equal(forme.responsable_nom, 'MARIE DUPONT');
  assert.equal(forme.date_debut, '2026-12-09');
  assert.equal(forme.statut, 'actif');
  assert.equal(forme.dernier_contact_le, null);
  assert.equal(forme.note, '');
});

test('formaterAffectation : dernier contact et note quand un échange est noté', () => {
  const forme = formaterAffectation({
    id: 'a1', jeune_id: UUID_A, jeune_nom: 'JEAN KOUASSI',
    responsable_id: UUID_B, responsable_nom: 'MARIE DUPONT',
    statut: 'actif', date_debut: '2026-12-01', dernier_contact_le: '2026-12-08', note: 'Échange après le culte.',
  });
  assert.equal(forme.dernier_contact_le, '2026-12-08');
  assert.equal(forme.note, 'Échange après le culte.');
});

test('formaterMembreEncadrement : membre sans responsable ni demande', () => {
  const forme = formaterMembreEncadrement({
    id: UUID_A, nom_complet: 'JEAN KOUASSI', matricule: 'CP-AA-2526',
    etablissement: 'Bureau national', affectation_id: null,
    responsable_id: null, responsable_nom: '', demande_le: null,
    dernier_contact_le: null, note: '',
  });
  assert.equal(forme.nom_complet, 'JEAN KOUASSI');
  assert.equal(forme.matricule, 'CP-AA-2526');
  assert.equal(forme.affectation_id, null);
  assert.equal(forme.responsable_nom, '');
  assert.equal(forme.demande_le, null);
});

test('formaterMembreEncadrement : membre suivi, avec demande effacée', () => {
  const forme = formaterMembreEncadrement({
    id: UUID_A, nom_complet: 'JEAN KOUASSI', matricule: 'CP-AA-2526',
    etablissement: '', affectation_id: 'a1',
    responsable_id: UUID_B, responsable_nom: 'MARIE DUPONT', demande_le: null,
    dernier_contact_le: '2026-12-08', note: 'Échange après le culte.',
  });
  assert.equal(forme.responsable_nom, 'MARIE DUPONT');
  assert.equal(forme.dernier_contact_le, '2026-12-08');
  assert.equal(forme.demande_le, null);
});
