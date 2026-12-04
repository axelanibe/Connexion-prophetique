import test from 'node:test';
import assert from 'node:assert/strict';
import { niveauDelegationParentValide, validerCompetition, validerSaison, validerScoreMatch } from '../src/competitions.js';

test('valide une saison et normalise son nom', () => {
  const r = validerSaison({ nom: ' Saison 2027 ', date_debut: '2027-01-01', date_fin: '2027-12-31' });
  assert.equal(r.ok, true);
  assert.equal(r.valeur.nom, 'Saison 2027');
});
test('refuse les dates impossibles et inversées', () => {
  assert.equal(validerSaison({ nom: 'Saison 2027', date_debut: '2027-02-30', date_fin: '2027-12-31' }).ok, false);
  assert.equal(validerSaison({ nom: 'Saison 2027', date_debut: '2027-12-31', date_fin: '2027-01-01' }).ok, false);
});
test('contrôle discipline et statut de compétition', () => {
  assert.equal(validerCompetition({ titre: 'Quiz biblique', discipline: 'quiz_biblique' }).ok, true);
  assert.equal(validerCompetition({ titre: 'Quiz biblique', discipline: 'inconnue' }).ok, false);
  assert.equal(validerCompetition({ titre: 'Quiz biblique', discipline: 'quiz_biblique', statut: 'publiee' }).ok, false);
  assert.equal(validerCompetition({ titre: 'Quiz biblique', discipline: 'quiz_biblique', statut: 'ouverte' }).ok, true);
  assert.equal(validerCompetition({ titre: 'Quiz biblique', discipline: 'quiz_biblique', statut: 'brouillon' }).ok, true);
});
test('valide les scores de football', () => {
  assert.equal(validerScoreMatch({ score_domicile: 2, score_exterieur: 1 }).ok, true);
  assert.equal(validerScoreMatch({ score_domicile: -1, score_exterieur: 1 }).ok, false);
  assert.equal(validerScoreMatch({ score_domicile: 1.5, score_exterieur: 1 }).ok, false);
});


test('respecte la hiérarchie nationale, régionale et locale des délégations', () => {
  assert.equal(niveauDelegationParentValide({ niveau: 'national' }), true);
  assert.equal(niveauDelegationParentValide({ niveau: 'national', parentId: 'parent', parentNiveau: 'regional' }), false);
  assert.equal(niveauDelegationParentValide({ niveau: 'regional', parentId: 'national-id', parentNiveau: 'national' }), true);
  assert.equal(niveauDelegationParentValide({ niveau: 'regional', parentId: 'local-id', parentNiveau: 'local' }), false);
  assert.equal(niveauDelegationParentValide({ niveau: 'local', parentId: 'regional-id', parentNiveau: 'regional' }), true);
  assert.equal(niveauDelegationParentValide({ niveau: 'local', parentId: null, parentNiveau: null }), false);
});
