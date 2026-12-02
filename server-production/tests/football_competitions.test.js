import test from 'node:test';
import assert from 'node:assert/strict';
import { calculerClassementFootball, validerCompositionFootball, validerEquipeFootball, validerRencontreFootball } from '../src/football_competitions.js';

test('valide les noms et codes des équipes', () => {
  assert.equal(validerEquipeFootball({ nom: 'Les Étoiles', code: 'ETO' }).ok, true);
  assert.equal(validerEquipeFootball({ nom: 'A', code: '!' }).ok, false);
});

test('valide les joueurs et empêche les numéros invalides', () => {
  assert.equal(validerCompositionFootball({ membre_id: 'membre-1', numero: 10, poste: 'Attaquant' }).ok, true);
  assert.equal(validerCompositionFootball({ membre_id: 'membre-1', numero: 0 }).ok, false);
});

test('refuse les rencontres entre une équipe contre elle-même', () => {
  assert.equal(validerRencontreFootball({ equipe_domicile_id: 'A', equipe_exterieur_id: 'A' }).ok, false);
  assert.equal(validerRencontreFootball({ equipe_domicile_id: 'A', equipe_exterieur_id: 'B', journee: 2 }).ok, true);
});

test('classe uniquement les matchs validés avec le barème 3-1-0', () => {
  const classement = calculerClassementFootball(
    [{ id: 'A', nom: 'Aigles' }, { id: 'B', nom: 'Béliers' }, { id: 'C', nom: 'Cèdres' }],
    [
      { equipe_domicile_id: 'A', equipe_exterieur_id: 'B', score_domicile: 2, score_exterieur: 0, statut: 'valide' },
      { equipe_domicile_id: 'B', equipe_exterieur_id: 'C', score_domicile: 1, score_exterieur: 1, statut: 'valide' },
      { equipe_domicile_id: 'C', equipe_exterieur_id: 'A', score_domicile: 5, score_exterieur: 0, statut: 'soumis' },
    ],
  );
  assert.deepEqual(classement.map((e) => [e.equipe_id, e.points, e.joues]), [['A', 3, 1], ['B', 1, 2], ['C', 1, 1]]);
});
