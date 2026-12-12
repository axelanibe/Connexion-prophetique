// Tests des heures calmes, lot 9, 11 déc. 2026.
// Partie pure de src/fcm.js, sans serveur ni base.
import test from 'node:test';
import assert from 'node:assert/strict';

import { dansHeuresCalmes } from '../src/fcm.js';

const ligne = {
  heures_calmes_actives: true,
  heures_calmes_debut: 22,
  heures_calmes_fin: 7,
  decalage_minutes: 0,
};

test('plage de nuit, heure locale du membre', () => {
  assert.equal(
    dansHeuresCalmes(ligne, 'nouvelle_actualite', new Date('2026-12-11T23:00:00Z')),
    true,
  );
  assert.equal(
    dansHeuresCalmes(ligne, 'nouvelle_actualite', new Date('2026-12-11T03:00:00Z')),
    true,
  );
  assert.equal(
    dansHeuresCalmes(ligne, 'nouvelle_actualite', new Date('2026-12-11T07:00:00Z')),
    false,
  );
  assert.equal(
    dansHeuresCalmes(ligne, 'nouvelle_actualite', new Date('2026-12-11T12:00:00Z')),
    false,
  );
});

test('décalage du membre appliqué, jamais deviné', () => {
  const toronto = { ...ligne, decalage_minutes: -300 };
  // 03 h UTC vaut 22 h locale à Toronto, plage commencée.
  assert.equal(
    dansHeuresCalmes(toronto, 'nouveau_camp', new Date('2026-12-12T03:00:00Z')),
    true,
  );
  assert.equal(
    dansHeuresCalmes(toronto, 'nouveau_camp', new Date('2026-12-11T17:00:00Z')),
    false,
  );
});

test('appel entrant jamais retenu, réglage coupé jamais actif', () => {
  assert.equal(
    dansHeuresCalmes(ligne, 'appel_entrant', new Date('2026-12-11T23:00:00Z')),
    false,
  );
  assert.equal(
    dansHeuresCalmes(
      { ...ligne, heures_calmes_actives: false },
      'nouvelle_actualite',
      new Date('2026-12-11T23:00:00Z'),
    ),
    false,
  );
  assert.equal(dansHeuresCalmes(null, 'nouvelle_actualite'), false);
  assert.equal(
    dansHeuresCalmes(
      { ...ligne, heures_calmes_debut: 99 },
      'nouvelle_actualite',
      new Date('2026-12-11T23:00:00Z'),
    ),
    false,
  );
});
