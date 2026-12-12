// Lots 6 et 7, 11 déc. 2026 nuit : synchronisation compte
// et export des données. Schéma strict, propriété par le
// jeton seul, idempotence, export sans secrets.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  schemaBibleSync,
  doitAppliquerSync,
  detailsAuditSync,
  nettoyerExport,
  assemblerExportDonnees,
} from '../src/sync_compte.js';

const ref = {
  livre: 42,
  chapitre: 3,
  verset: 16,
  langue: 'fr',
  modifie_le: '2026-12-11T20:00:00.000Z',
};

test('sync, un envoi complet passe, plan et dernier chapitre compris', () => {
  const corps = schemaBibleSync.parse({
    favoris: [ref],
    plan_lecture: [{ jour: 12, modifie_le: ref.modifie_le }],
    dernier_chapitre: [ref],
  });
  assert.equal(corps.favoris.length, 1);
  assert.equal(corps.plan_lecture[0].jour, 12);
  assert.deepEqual(corps.surlignages, []);
});

test('sync, schéma strict, membre_id et texte de verset refusés', () => {
  assert.throws(() =>
    schemaBibleSync.parse({ favoris: [{ ...ref, membre_id: 'autre' }] }),
  );
  assert.throws(() =>
    schemaBibleSync.parse({ favoris: [{ ...ref, texte: 'verset' }] }),
  );
  assert.throws(() => schemaBibleSync.parse({ membre_id: 'autre' }));
});

test('sync, bornes réelles, jour 366 et livre 66 refusés', () => {
  assert.throws(() =>
    schemaBibleSync.parse({
      plan_lecture: [{ jour: 366, modifie_le: ref.modifie_le }],
    }),
  );
  assert.throws(() =>
    schemaBibleSync.parse({ favoris: [{ ...ref, livre: 66 }] }),
  );
});

test('sync, idempotence, rejouer la même date n’applique rien', () => {
  assert.equal(doitAppliquerSync(null, ref.modifie_le), true);
  assert.equal(doitAppliquerSync(ref.modifie_le, ref.modifie_le), false);
  assert.equal(
    doitAppliquerSync(ref.modifie_le, '2026-12-11T19:00:00.000Z'),
    false,
  );
  assert.equal(
    doitAppliquerSync(ref.modifie_le, '2026-12-11T21:00:00.000Z'),
    true,
  );
});

test('sync, audit en compteurs seulement, aucun contenu', () => {
  const details = detailsAuditSync({ favoris: [ref], plan_lecture: [] });
  assert.deepEqual(details, {
    favoris: 1,
    surlignages: 0,
    plan_lecture: 0,
    dernier_chapitre: 0,
  });
});

test('export, aucun secret, même imbriqué', () => {
  const propre = nettoyerExport({
    profil: { nom_complet: 'Membre', mot_de_passe_hash: 'x' },
    inscriptions: [{ evenement: 'Camp', code_pass: 'abc' }],
    jeton: 'y',
    secret_2fa: 'z',
  });
  const texte = JSON.stringify(propre);
  assert.equal(texte.includes('mot_de_passe'), false);
  assert.equal(texte.includes('code_pass'), false);
  assert.equal(texte.includes('jeton'), false);
  assert.equal(propre.profil.nom_complet, 'Membre');
  assert.equal(propre.inscriptions[0].evenement, 'Camp');
});

test('export, sections fixes et ordre stable', () => {
  const fichier = assemblerExportDonnees({
    profil: { nom_complet: 'Membre', token: 'x' },
    carte: { matricule: 'CP-000001' },
    cotisations: [],
    inscriptions: [],
    notes: [],
    favoris: [ref],
    progression: { plan_lecture_jours_lus: [1, 2] },
    exporteLe: '2026-12-11T20:00:00.000Z',
  });
  assert.deepEqual(Object.keys(fichier), [
    'format',
    'exporte_le',
    'profil',
    'carte',
    'cotisations',
    'inscriptions',
    'notes_bible',
    'favoris_bible',
    'progression',
  ]);
  assert.equal(JSON.stringify(fichier).includes('token'), false);
});
