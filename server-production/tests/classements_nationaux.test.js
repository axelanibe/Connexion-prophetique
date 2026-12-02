import test from 'node:test';
import assert from 'node:assert/strict';
import { calculerClassementQuiz } from '../src/classements_nationaux.js';

test('retient le meilleur score soumis de chaque membre', () => {
  const classement = calculerClassementQuiz([
    { membre_id: 'A', nom_complet: 'Awa', score: 5, total: 10, soumise_le: '2026-01-02T10:00:00Z' },
    { membre_id: 'A', nom_complet: 'Awa', score: 8, total: 10, soumise_le: '2026-01-03T10:00:00Z' },
    { membre_id: 'B', nom_complet: 'Boris', score: 7, total: 10, soumise_le: '2026-01-02T11:00:00Z' },
  ]);
  assert.deepEqual(classement.map((ligne) => [ligne.membre_id, ligne.score]), [
    ['A', 8], ['B', 7],
  ]);
});

test('attribue le même rang aux scores ex aequo', () => {
  const classement = calculerClassementQuiz([
    { membre_id: 'A', nom_complet: 'Awa', score: 9, total: 10, soumise_le: '2026-01-02T10:00:00Z' },
    { membre_id: 'B', nom_complet: 'Boris', score: 9, total: 10, soumise_le: '2026-01-02T11:00:00Z' },
    { membre_id: 'C', nom_complet: 'Chloé', score: 7, total: 10, soumise_le: '2026-01-02T12:00:00Z' },
  ]);
  assert.deepEqual(classement.map((ligne) => ligne.rang), [1, 1, 3]);
});

test('ignore les résultats incomplets ou invalides', () => {
  const classement = calculerClassementQuiz([
    { membre_id: 'A', nom_complet: 'Awa', score: null, total: 10 },
    { membre_id: 'B', nom_complet: 'Boris', score: 3, total: 0 },
    { membre_id: 'C', nom_complet: 'Chloé', score: 4, total: 10 },
  ]);
  assert.deepEqual(classement.map((ligne) => ligne.membre_id), ['C']);
});


test('conserve les scores négatifs issus des pénalités et les classe correctement', () => {
  const classement = calculerClassementQuiz([
    { membre_id: 'A', nom_complet: 'Awa', score: -2, total: 10, soumise_le: '2026-01-02T10:00:00Z' },
    { membre_id: 'B', nom_complet: 'Boris', score: 0, total: 10, soumise_le: '2026-01-02T11:00:00Z' },
    { membre_id: 'C', nom_complet: 'Chloé', score: -5, total: 10, soumise_le: '2026-01-02T12:00:00Z' },
  ]);
  assert.deepEqual(classement.map((ligne) => [ligne.membre_id, ligne.score, ligne.rang]), [
    ['B', 0, 1], ['A', -2, 2], ['C', -5, 3],
  ]);
});
