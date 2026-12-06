// Tests des photos des membres en lot, 5 déc. 2026 : la photo
// d'un membre ne sort plus jamais dans une liste, elle se va
// chercher en un seul appel, GET /messagerie/membres-photos,
// même règle que le mur.
//
// Partie pure seulement : elle teste les aides de
// src/messagerie.js sans serveur ni base, et tourne ici. La
// partie intégration (route contre une base de test) n'est pas
// écrite : elle exigerait TEST_DATABASE_URL, indisponible ici.
// La route est vérifiée par le contrôle de démarrage et par
// l'exercice réel contre le serveur en ligne, comme pour les
// autres tranches serveur.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  LIMITE_PHOTOS_MEMBRES,
  formaterDemandeAide,
  parseIdsPhotos,
} from '../src/messagerie.js';

const ID_A = '11111111-2222-3333-4444-555555555555';
const ID_B = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';

// ── Validation de la liste d'identifiants ────────────────────
test('parseIdsPhotos : un identifiant valide est gardé', () => {
  assert.deepEqual(parseIdsPhotos(ID_A), { ids: [ID_A] });
});

test('parseIdsPhotos : plusieurs identifiants, espaces et doublons gardés tels quels', () => {
  assert.deepEqual(parseIdsPhotos(` ${ID_A} , ${ID_B} `), { ids: [ID_A, ID_B] });
});

test('parseIdsPhotos : identifiants invalides écartés, sans erreur', () => {
  assert.deepEqual(parseIdsPhotos(`${ID_A},pas-un-uuid,${ID_B}`), { ids: [ID_A, ID_B] });
});

test('parseIdsPhotos : liste vide refusée', () => {
  assert.deepEqual(parseIdsPhotos(''), { erreur: 'La liste des membres est invalide.' });
  assert.deepEqual(parseIdsPhotos(' , , '), { erreur: 'La liste des membres est invalide.' });
  assert.deepEqual(parseIdsPhotos(null), { erreur: 'La liste des membres est invalide.' });
});

test('parseIdsPhotos : plus de 100 identifiants refusés', () => {
  const centUn = Array.from({ length: LIMITE_PHOTOS_MEMBRES + 1 }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`).join(',');
  assert.deepEqual(parseIdsPhotos(centUn), { erreur: 'La liste des membres est invalide.' });
});

test('parseIdsPhotos : 100 identifiants acceptés', () => {
  const cent = Array.from({ length: LIMITE_PHOTOS_MEMBRES }, (_, i) => `00000000-0000-4000-8000-${String(i).padStart(12, '0')}`).join(',');
  assert.equal(parseIdsPhotos(cent).ids.length, LIMITE_PHOTOS_MEMBRES);
});

// ── Demande d'aide : identifiant du demandeur ────────────────
test('formaterDemandeAide : demandeur_id renvoyé', () => {
  const formatee = formaterDemandeAide({
    id: 'c1',
    type: 'aide',
    title: 'Aide : Problème',
    aide_motif: 'probleme',
    aide_statut: 'ouvert',
    demandeur_id: ID_A,
    demandeur_nom: 'MARIE DUPONT',
    demandeur_matricule: 'CP-MD-2527',
    created_at: '2026-12-05T10:00:00.000Z',
    last_message_at: '2026-12-05T10:00:00.000Z',
  });
  assert.equal(formatee.demandeur_id, ID_A);
  assert.equal(formatee.demandeur_nom, 'MARIE DUPONT');
});

test('formaterDemandeAide : demandeur_id nul quand absent', () => {
  const formatee = formaterDemandeAide({
    id: 'c1',
    type: 'aide',
    aide_motif: 'probleme',
    aide_statut: 'ouvert',
    demandeur_nom: null,
    demandeur_matricule: null,
  });
  assert.equal(formatee.demandeur_id, null);
});
