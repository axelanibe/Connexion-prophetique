import test from 'node:test';
import assert from 'node:assert/strict';
import { corrigerReponsesQuiz, normaliserReponseQuiz, validerQuestionQuiz } from '../src/quiz_competitions.js';

test('normalise les réponses courtes sans tenir compte des accents ni des espaces', () => {
  assert.equal(normaliserReponseQuiz('  Jésus   CHRIST  '), 'jesus christ');
});

test('valide les formats QCM, vrai/faux et réponse courte', () => {
  assert.equal(validerQuestionQuiz({ type: 'qcm', enonce: 'Qui a construit l’arche ?', points: 2, options: [{ id: 'a', texte: 'Moïse' }, { id: 'b', texte: 'Noé' }], reponse_correcte: 'b' }).ok, true);
  assert.equal(validerQuestionQuiz({ type: 'vrai_faux', enonce: 'David était roi.', reponse_correcte: true }).ok, true);
  assert.equal(validerQuestionQuiz({ type: 'reponse_courte', enonce: 'Quel est le premier livre ?', reponses_acceptees: ['Genèse'] }).ok, true);
});

test('refuse les QCM sans bonne option et les pénalités hors limites', () => {
  assert.equal(validerQuestionQuiz({ type: 'qcm', enonce: 'Question valide ?', options: [{ id: 'a', texte: 'A' }, { id: 'b', texte: 'B' }], reponse_correcte: 'c' }).ok, false);
  assert.equal(validerQuestionQuiz({ type: 'vrai_faux', enonce: 'Question valide ?', reponse_correcte: true, penalite: -1 }).ok, false);
});

test('calcule les points côté serveur pour les trois types de question', () => {
  const resultat = corrigerReponsesQuiz({
    questions: [
      { id: 'q1', type: 'qcm', points: 2, penalite: 1, reponse_correcte: 'b' },
      { id: 'q2', type: 'vrai_faux', points: 1, reponse_correcte: false },
      { id: 'q3', type: 'reponse_courte', points: 3, reponses_acceptees: ['Jérusalem'] },
    ],
    reponses: { q1: 'b', q2: true, q3: 'JERUSALEM', score: 9999 },
  });
  assert.deepEqual({ score: resultat.score, total: resultat.total }, { score: 2, total: 6 });
  assert.deepEqual(resultat.details.map((d) => d.correcte), [true, false, true]);
});

test('les réponses manquantes sont fausses et les pénalités sont appliquées', () => {
  const resultat = corrigerReponsesQuiz({ questions: [{ id: 'q1', type: 'qcm', points: 2, penalite: 1, reponse_correcte: 'oui' }], reponses: {} });
  assert.equal(resultat.score, -1);
});
