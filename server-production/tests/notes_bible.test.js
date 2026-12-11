// Tests des notes personnelles sur les versets, lot 5,
// 11 déc. 2026. Aides pures et routes contre une fausse
// base en mémoire : propriété des notes, validation
// stricte, audit sans texte, migration idempotente.
//
// Lancer :  node --test tests/notes_bible.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

import {
  LONGUEUR_MAX_NOTE_BIBLE,
  MIGRATION_INDEX_NOTES_BIBLE,
  MIGRATION_NOTES_BIBLE,
  detailsAuditNoteBible,
  formaterNoteBible,
  referenceNoteBibleValide,
  schemaModificationNoteBible,
  schemaNoteBible,
  texteNoteBibleValide,
} from '../src/notes_bible.js';
import { registerNotesBibleRoutes } from '../src/routes_notes_bible.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

const httpError = (status, message) =>
  Object.assign(new Error(message), { statusCode: status });

// Fausse base : reconnaît les requêtes des routes notes et
// applique la borne membre_id comme PostgreSQL le ferait.
function fausseBase() {
  const notes = [];
  const audits = [];
  let seq = 0;
  const query = async (sql, params = []) => {
    if (sql.includes('INSERT INTO bible_notes')) {
      const [membre_id, livre, chapitre, verset, langue, texte] = params;
      const existante = notes.find((n) => n.membre_id === membre_id &&
        n.livre === livre && n.chapitre === chapitre &&
        n.verset === verset && n.langue === langue);
      if (existante) {
        existante.texte = texte;
        existante.modifie_le = new Date();
        return { rows: [existante] };
      }
      const row = {
        id: `00000000-0000-4000-8000-${String(++seq).padStart(12, '0')}`,
        membre_id, livre, chapitre, verset, langue, texte,
        cree_le: new Date(), modifie_le: new Date(),
      };
      notes.push(row);
      return { rows: [row] };
    }
    if (sql.includes('SELECT id FROM bible_notes')) {
      const [membre_id, livre, chapitre, verset, langue] = params;
      return {
        rows: notes.filter((n) => n.membre_id === membre_id &&
          n.livre === livre && n.chapitre === chapitre &&
          n.verset === verset && n.langue === langue),
      };
    }
    if (sql.includes('UPDATE bible_notes')) {
      const [texte, id, membre_id] = params;
      const row = notes.find((n) => n.id === id && n.membre_id === membre_id);
      if (!row) return { rows: [] };
      row.texte = texte;
      row.modifie_le = new Date();
      return { rows: [row] };
    }
    if (sql.includes('DELETE FROM bible_notes')) {
      const [id, membre_id] = params;
      const i = notes.findIndex((n) => n.id === id && n.membre_id === membre_id);
      if (i < 0) return { rows: [] };
      return { rows: notes.splice(i, 1) };
    }
    if (sql.includes('FROM bible_notes')) {
      const [membre_id, langue, motif] = params;
      return {
        rows: notes.filter((n) => n.membre_id === membre_id &&
          (langue == null || n.langue === langue) &&
          (motif == null ||
            n.texte.toLowerCase().includes(motif.replace(/[%\\]/g, '').toLowerCase()))),
      };
    }
    throw new Error(`Requête non simulée : ${sql}`);
  };
  const audit = async (c, req, action, entite, entiteId, details) => {
    audits.push({ action, entite, entiteId, details });
  };
  const routes = {};
  const app = {
    get: (p, opts, fn) => { routes[`GET ${p}`] = { opts, fn }; },
    post: (p, opts, fn) => { routes[`POST ${p}`] = { opts, fn }; },
    put: (p, opts, fn) => { routes[`PUT ${p}`] = { opts, fn }; },
    delete: (p, opts, fn) => { routes[`DELETE ${p}`] = { opts, fn }; },
  };
  const membreG = () => {};
  registerNotesBibleRoutes(app, {
    z, q: query, tx: (fn) => fn({ query }), membreG, httpError, audit,
  });
  return { notes, audits, routes, membreG };
}

const reqMembre = (mid, extra = {}) => ({
  user: { sub: `u-${mid}`, mid }, ip: '127.0.0.1', query: {}, params: {}, ...extra,
});
const reply = () => ({
  code(c) { this.statut = c; return this; },
  send(v) { this.corps = v; return v; },
});

// ── Validation stricte ─────────────────────────────────────
test('référence : bornes livre, chapitre, verset, langue', () => {
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 1, verset: 1, langue: 'fr' }), true);
  assert.equal(referenceNoteBibleValide({ livre: 65, chapitre: 22, verset: 21, langue: 'en' }), true);
  assert.equal(referenceNoteBibleValide({ livre: 18, chapitre: 150, verset: 6, langue: 'fr' }), true);
  assert.equal(referenceNoteBibleValide({ livre: 18, chapitre: 119, verset: 176, langue: 'fr' }), true);
  assert.equal(referenceNoteBibleValide({ livre: 66, chapitre: 1, verset: 1, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: -1, chapitre: 1, verset: 1, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 0, verset: 1, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 151, verset: 1, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 1, verset: 0, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 1, verset: 177, langue: 'fr' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0, chapitre: 1, verset: 1, langue: 'es' }), false);
  assert.equal(referenceNoteBibleValide({ livre: 0.5, chapitre: 1, verset: 1, langue: 'fr' }), false);
});

test('texte : rogné, non vide, longueur bornée', () => {
  assert.equal(texteNoteBibleValide('  Ma note  '), true);
  assert.equal(texteNoteBibleValide('   '), false);
  assert.equal(texteNoteBibleValide(''), false);
  assert.equal(texteNoteBibleValide(null), false);
  assert.equal(texteNoteBibleValide('a'.repeat(LONGUEUR_MAX_NOTE_BIBLE)), true);
  assert.equal(texteNoteBibleValide('a'.repeat(LONGUEUR_MAX_NOTE_BIBLE + 1)), false);
});

test('schéma création : strict, aucun champ en trop', () => {
  const ok = schemaNoteBible.parse({
    livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: '  Dieu aime  ',
  });
  assert.equal(ok.texte, 'Dieu aime');
  assert.throws(() => schemaNoteBible.parse({
    livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: 'x', membre_id: 'autre',
  }));
  assert.throws(() => schemaNoteBible.parse({
    livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: 'x', texte_verset: 'Car Dieu…',
  }));
  assert.throws(() => schemaNoteBible.parse({
    livre: 66, chapitre: 1, verset: 1, langue: 'fr', texte: 'x',
  }));
  assert.throws(() => schemaNoteBible.parse({
    livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: '   ',
  }));
  assert.throws(() => schemaModificationNoteBible.parse({ texte: 'x', livre: 1 }));
});

test('formatage : jamais de membre_id, dates ISO', () => {
  const note = formaterNoteBible({
    id: 'id-1', membre_id: 'secret', livre: 42, chapitre: 3, verset: 16,
    langue: 'fr', texte: 'Ma note',
    cree_le: new Date('2026-12-11T20:00:00Z'),
    modifie_le: new Date('2026-12-11T20:05:00Z'),
  });
  assert.equal('membre_id' in note, false);
  assert.equal(note.cree_le, '2026-12-11T20:00:00.000Z');
  assert.deepEqual(detailsAuditNoteBible(note),
    { livre: 42, chapitre: 3, verset: 16, langue: 'fr' });
});

// ── Routes : propriété et garde ────────────────────────────
test('routes : quatre routes, toutes sous garde membre', () => {
  const { routes, membreG } = fausseBase();
  assert.deepEqual(Object.keys(routes).sort(), [
    'DELETE /moi/notes-bible/:id',
    'GET /moi/notes-bible',
    'POST /moi/notes-bible',
    'PUT /moi/notes-bible/:id',
  ]);
  for (const route of Object.values(routes)) {
    assert.equal(route.opts.preHandler, membreG);
  }
});

test('créer, remplacer, lister : seulement mes notes', async () => {
  const { routes, audits } = fausseBase();
  const post = routes['POST /moi/notes-bible'].fn;
  const get = routes['GET /moi/notes-bible'].fn;

  const r1 = reply();
  await post(reqMembre('a', {
    body: { livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: 'Première' },
  }), r1);
  assert.equal(r1.statut, 201);
  assert.equal(r1.corps.texte, 'Première');
  assert.equal('membre_id' in r1.corps, false);

  const r2 = reply();
  await post(reqMembre('a', {
    body: { livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: 'Remplacée' },
  }), r2);
  assert.equal(r2.statut, 200);
  assert.equal(r2.corps.id, r1.corps.id);
  assert.equal(r2.corps.texte, 'Remplacée');

  // Même verset, autre langue : note distincte.
  const r3 = reply();
  await post(reqMembre('a', {
    body: { livre: 42, chapitre: 3, verset: 16, langue: 'en', texte: 'English note' },
  }), r3);
  assert.equal(r3.statut, 201);
  assert.notEqual(r3.corps.id, r1.corps.id);

  // Autre membre, même verset : sa propre note.
  const r4 = reply();
  await post(reqMembre('b', {
    body: { livre: 42, chapitre: 3, verset: 16, langue: 'fr', texte: 'Note de B' },
  }), r4);
  assert.equal(r4.statut, 201);

  const listeA = await get(reqMembre('a'));
  assert.equal(listeA.notes.length, 2);
  assert.equal(listeA.notes.some((n) => n.texte === 'Note de B'), false);
  const listeB = await get(reqMembre('b'));
  assert.deepEqual(listeB.notes.map((n) => n.texte), ['Note de B']);
  const listeEn = await get(reqMembre('a', { query: { langue: 'en' } }));
  assert.deepEqual(listeEn.notes.map((n) => n.texte), ['English note']);
  const recherche = await get(reqMembre('a', { query: { recherche: 'remplac' } }));
  assert.deepEqual(recherche.notes.map((n) => n.texte), ['Remplacée']);

  // Audit : actions tracées, texte jamais consigné.
  assert.deepEqual(audits.map((a) => a.action), [
    'bible_note.creee', 'bible_note.modifiee',
    'bible_note.creee', 'bible_note.creee',
  ]);
  for (const a of audits) assert.equal('texte' in a.details, false);
});

test('modifier et supprimer : la note d’un autre répond 404', async () => {
  const { routes, audits } = fausseBase();
  const post = routes['POST /moi/notes-bible'].fn;
  const put = routes['PUT /moi/notes-bible/:id'].fn;
  const del = routes['DELETE /moi/notes-bible/:id'].fn;
  const r = reply();
  await post(reqMembre('a', {
    body: { livre: 0, chapitre: 1, verset: 1, langue: 'fr', texte: 'Au commencement' },
  }), r);
  const id = r.corps.id;

  await assert.rejects(
    put(reqMembre('b', { params: { id }, body: { texte: 'Piratée' } })),
    (e) => e.statusCode === 404,
  );
  await assert.rejects(
    del(reqMembre('b', { params: { id } })),
    (e) => e.statusCode === 404,
  );

  const modifiee = await put(reqMembre('a', {
    params: { id }, body: { texte: '  Modifiée  ' },
  }));
  assert.equal(modifiee.texte, 'Modifiée');

  assert.deepEqual(await del(reqMembre('a', { params: { id } })), { ok: true });
  await assert.rejects(
    del(reqMembre('a', { params: { id } })),
    (e) => e.statusCode === 404,
  );
  assert.deepEqual(audits.map((a) => a.action), [
    'bible_note.creee', 'bible_note.modifiee', 'bible_note.supprimee',
  ]);
});

test('sans profil membre : 403, aucune note', async () => {
  const { routes } = fausseBase();
  const get = routes['GET /moi/notes-bible'].fn;
  await assert.rejects(
    get({ user: { sub: 'admin', mid: null }, query: {}, params: {} }),
    (e) => e.statusCode === 403,
  );
});

test('langue de filtre invalide : 400', async () => {
  const { routes } = fausseBase();
  const get = routes['GET /moi/notes-bible'].fn;
  await assert.rejects(
    get(reqMembre('a', { query: { langue: 'es' } })),
    (e) => e.statusCode === 400,
  );
});

// ── Migration et branchement ───────────────────────────────
test('migration : idempotente, cascade, unicité par verset', () => {
  assert.match(MIGRATION_NOTES_BIBLE, /CREATE TABLE IF NOT EXISTS bible_notes/);
  assert.match(MIGRATION_NOTES_BIBLE, /REFERENCES membres\(id\) ON DELETE CASCADE/);
  assert.match(MIGRATION_NOTES_BIBLE,
    /UNIQUE \(membre_id, livre, chapitre, verset, langue\)/);
  assert.match(MIGRATION_INDEX_NOTES_BIBLE, /CREATE INDEX IF NOT EXISTS/);
});

test('branchement serveur : routes et migration au démarrage', () => {
  assert.match(serveur, /registerNotesBibleRoutes\(app, \{ z, q, tx, membreG, httpError, audit \}\)/);
  assert.match(serveur, /await q\(MIGRATION_NOTES_BIBLE\)/);
  assert.match(serveur, /await q\(MIGRATION_INDEX_NOTES_BIBLE\)/);
});
