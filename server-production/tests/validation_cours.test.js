// Validation des cours, 12 déc. 2026.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CATALOGUE_VALIDATION_COURS,
  ETATS_VALIDATION_COURS,
  POINTS_VALIDATION_COURS,
  transitionCoursAutorisee,
} from '../src/cours_bibliques.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const routes = fs.readFileSync(
  path.join(dossier, '..', 'src', 'routes_cours_bibliques.js'),
  'utf8',
);

test('quatre états et six points', () => {
  assert.deepEqual(ETATS_VALIDATION_COURS, [
    'brouillon',
    'relecture',
    'valide',
    'publie',
  ]);
  assert.equal(POINTS_VALIDATION_COURS.length, 6);
});

test('transitions sans saut de relecture', () => {
  assert.equal(transitionCoursAutorisee('brouillon', 'relecture'), true);
  assert.equal(transitionCoursAutorisee('brouillon', 'publie'), false);
  assert.equal(transitionCoursAutorisee('relecture', 'valide'), true);
  assert.equal(transitionCoursAutorisee('valide', 'publie'), true);
  assert.equal(transitionCoursAutorisee('publie', 'relecture'), true);
});

test('catalogue externe source droit doctrine, liens non inventés', () => {
  const externes = CATALOGUE_VALIDATION_COURS.filter(
    (c) => c.type === 'externe',
  );
  assert.ok(externes.length >= 12);
  for (const cours of externes) {
    assert.ok(cours.source);
    assert.ok(cours.droit);
    assert.ok(cours.doctrine);
    if (cours.lien) assert.match(cours.lien, /^https:\/\//);
  }
  for (const id of ['yale', 'mit', 'dallas']) {
    const cours = externes.find((c) => c.id.includes(id));
    assert.ok(cours, id);
    assert.equal(cours.lien, null);
  }
});

test('routes gardées et publication bloquée sans six points', () => {
  assert.match(routes, /\/admin\/cours-validation/);
  assert.match(routes, /adminG/);
  assert.match(routes, /\/cours-bibliques\/catalogue/);
  assert.match(routes, /points.*every|every.*points/s);
});
