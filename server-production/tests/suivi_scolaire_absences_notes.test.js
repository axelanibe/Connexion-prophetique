// Tests des absences scolaires et des notes par devoir et
// interrogation, 28 nov. 2026.
//
// Partie pure seulement : validateurs et formateurs du module
// src/suivi_scolaire_absences_notes.js, sans serveur ni base,
// comme neuf_points.test.js. Les routes sont vérifiées par
// présence dans server.js, ci-dessous. La partie intégration
// (routes contre une base de test) exigerait TEST_DATABASE_URL,
// comme pour les moyennes par matière.
//
// Lancer :  npm test   (depuis server-production)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  TYPES_NOTE_DEVOIR,
  validerAbsenceScolaire,
  validerNoteDevoir,
  formaterAbsenceScolaire,
  formaterNoteDevoir,
} from '../src/suivi_scolaire_absences_notes.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

// ── Absences : validation ────────────────────────────────────
test('validerAbsenceScolaire : date passée, motif court, justifiée ou non', () => {
  assert.equal(
    validerAbsenceScolaire({
      date_absence: '2026-11-27',
      motif: 'Malade',
      justifiee: true,
    }),
    null,
  );
  assert.equal(
    validerAbsenceScolaire({ date_absence: '2026-11-27' }),
    null,
  );
});

test('validerAbsenceScolaire : sans date, date future, motif trop long', () => {
  assert.equal(validerAbsenceScolaire({}).statut, 400);
  assert.equal(
    validerAbsenceScolaire({ date_absence: 'pas-une-date' }).statut,
    400,
  );
  assert.equal(
    validerAbsenceScolaire({ date_absence: '2099-01-01' }).statut,
    400,
  );
  assert.equal(
    validerAbsenceScolaire({
      date_absence: '2026-11-27',
      motif: 'x'.repeat(501),
    }).statut,
    400,
  );
  assert.equal(
    validerAbsenceScolaire({ date_absence: '2026-11-27', justifiee: 'oui' })
      .statut,
    400,
  );
});

// ── Notes : validation ───────────────────────────────────────
test('validerNoteDevoir : devoir et interrogation, note sur 20', () => {
  assert.deepEqual(TYPES_NOTE_DEVOIR, ['devoir', 'interrogation']);
  assert.equal(
    validerNoteDevoir({
      matiere: 'Mathématiques',
      type: 'devoir',
      note: 14.5,
      date_note: '2026-11-27',
      coefficient: 2,
    }),
    null,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Français',
      type: 'interrogation',
      note: 0,
      date_note: '2026-11-27',
    }),
    null,
  );
});

test('validerNoteDevoir : matière, type, note, date et coefficient', () => {
  assert.equal(
    validerNoteDevoir({ type: 'devoir', note: 10, date_note: '2026-11-27' })
      .statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'examen',
      note: 10,
      date_note: '2026-11-27',
    }).statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'devoir',
      note: 21,
      date_note: '2026-11-27',
    }).statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'devoir',
      note: -1,
      date_note: '2026-11-27',
    }).statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'devoir',
      note: 10,
      date_note: '2099-01-01',
    }).statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'devoir',
      note: 10,
      date_note: '2026-11-27',
      coefficient: 11,
    }).statut,
    400,
  );
  assert.equal(
    validerNoteDevoir({
      matiere: 'Maths',
      type: 'devoir',
      note: 10,
      date_note: '2026-11-27',
      coefficient: 0.25,
    }).statut,
    400,
  );
});

// ── Formatage ────────────────────────────────────────────────
test('formaterAbsenceScolaire et formaterNoteDevoir : champs, dates courtes', () => {
  const a = formaterAbsenceScolaire({
    id: '11111111-1111-4111-8111-111111111111',
    suivi_id: '22222222-2222-4222-8222-222222222222',
    date_absence: new Date('2026-11-27T00:00:00.000Z'),
    motif: 'Malade',
    justifiee: true,
    cree_le: new Date('2026-11-28T09:00:00.000Z'),
  });
  assert.equal(a.date_absence, '2026-11-27');
  assert.equal(a.justifiee, true);
  const n = formaterNoteDevoir({
    id: '33333333-3333-4333-8333-333333333333',
    suivi_id: '22222222-2222-4222-8222-222222222222',
    matiere: 'Mathématiques',
    type: 'devoir',
    note: '14.50',
    date_note: new Date('2026-11-26T00:00:00.000Z'),
    coefficient: '2.00',
    cree_le: new Date('2026-11-28T09:00:00.000Z'),
    modifie_le: new Date('2026-11-28T09:00:00.000Z'),
  });
  assert.equal(n.note, 14.5);
  assert.equal(n.coefficient, 2);
  assert.equal(n.date_note, '2026-11-26');
});

// ── Présence des routes et des tables ────────────────────────
test('routes : absences et notes, admin et moi, suppression', () => {
  assert.ok(
    serveur.includes(
      "app.post('/admin/suivis-scolaires/:id/absences'",
    ),
  );
  assert.ok(
    serveur.includes(
      "app.get('/admin/suivis-scolaires/:id/absences'",
    ),
  );
  assert.ok(
    serveur.includes("app.get('/moi/suivis-scolaires/:id/absences'"),
  );
  assert.ok(
    serveur.includes(
      "app.delete('/admin/suivis-scolaires/:id/absences/:absenceId'",
    ),
  );
  assert.ok(
    serveur.includes("app.post('/admin/suivis-scolaires/:id/notes'"),
  );
  assert.ok(
    serveur.includes("app.get('/admin/suivis-scolaires/:id/notes'"),
  );
  assert.ok(
    serveur.includes("app.get('/moi/suivis-scolaires/:id/notes'"),
  );
  assert.ok(
    serveur.includes(
      "app.delete('/admin/suivis-scolaires/:id/notes/:noteId'",
    ),
  );
});

test('migrations : les tables sont créées au démarrage', () => {
  assert.ok(
    serveur.includes('CREATE TABLE IF NOT EXISTS absences_scolaires ('),
  );
  assert.ok(
    serveur.includes('CREATE TABLE IF NOT EXISTS notes_devoirs ('),
  );
  assert.ok(
    serveur.includes(
      'CONSTRAINT uq_notes_devoirs_suivi UNIQUE (suivi_id, matiere, type, date_note)',
    ),
  );
});
