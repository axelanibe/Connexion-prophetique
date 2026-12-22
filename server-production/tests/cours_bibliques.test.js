// Tests des cours bibliques structurés, lot 5, 11 déc.
// 2026 nuit. Aides pures et routes contre une fausse base
// en mémoire : propriété stricte de la progression,
// déblocage revérifié, score strict, audit sans réponses,
// migration idempotente.
//
// Lancer :  node --test tests/cours_bibliques.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  LECONS_COURS_BIBLIQUES,
  MIGRATION_COURS_BIBLIQUES,
  MIGRATION_INDEX_COURS_BIBLIQUES,
  detailsAuditCours,
  formaterProgressionCours,
  leconCoursDebloquee,
  positionLeconCours,
  schemaProgressionCours,
  scoreCoursValide,
} from '../src/cours_bibliques.js';
import { registerCoursBibliquesRoutes } from '../src/routes_cours_bibliques.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

const httpError = (status, message) =>
  Object.assign(new Error(message), { statusCode: status });

// Fausse base : reconnaît les requêtes des routes cours et
// applique la borne membre_id comme PostgreSQL le ferait.
function fausseBase() {
  const lignes = [];
  const audits = [];
  let seq = 0;
  const query = async (sql, params = []) => {
    if (sql.includes('INSERT INTO cours_bibliques_progression')) {
      const [membre_id, lecon_id, bonnes_reponses] = params;
      const existante = lignes.find(
        (l) => l.membre_id === membre_id && l.lecon_id === lecon_id,
      );
      if (existante) {
        existante.bonnes_reponses = Math.max(
          existante.bonnes_reponses,
          bonnes_reponses,
        );
        existante.termine_le = new Date();
        return { rows: [existante] };
      }
      const row = {
        id: `id-${++seq}`,
        membre_id,
        lecon_id,
        bonnes_reponses,
        termine_le: new Date(),
      };
      lignes.push(row);
      return { rows: [row] };
    }
    if (sql.includes('FROM cours_validation WHERE')) {
      return { rows: [{ etat: 'publie' }] };
    }
    if (sql.includes('FROM cours_validation')) return { rows: [] };
    if (sql.includes('FROM cours_bibliques_progression')) {
      const [membre_id] = params;
      return { rows: lignes.filter((l) => l.membre_id === membre_id) };
    }
    throw new Error(`Requête non reconnue : ${sql}`);
  };
  const audit = async (c, req, action, table, id, details) => {
    audits.push({ action, table, id, details });
  };
  return { lignes, audits, query, audit };
}

function fausseApp(base) {
  const routes = new Map();
  const app = {
    get: (url, opts, handler) => routes.set(`GET ${url}`, { opts, handler }),
    post: (url, opts, handler) =>
      routes.set(`POST ${url}`, { opts, handler }),
    put: (url, opts, handler) => routes.set(`PUT ${url}`, { opts, handler }),
  };
  const membreG = () => {};
  registerCoursBibliquesRoutes(app, {
    q: base.query,
    tx: async (fn) => fn({ query: base.query }),
    membreG,
    adminG: () => {},
    httpError,
    audit: base.audit,
  });
  return { routes, membreG };
}

const reponse = () => ({
  codeStatut: 200,
  corps: null,
  code(c) {
    this.codeStatut = c;
    return this;
  },
  send(corps) {
    this.corps = corps;
    return corps;
  },
});

test('catalogue : sept leçons, ordre par thème', () => {
  assert.deepEqual(LECONS_COURS_BIBLIQUES, [
    'decouvrir-1',
    'decouvrir-2',
    'priere-1',
    'priere-2',
    'priere-3',
    'confiance-1',
    'confiance-2',
  ]);
  assert.equal(positionLeconCours('priere-2').theme, 'priere');
  assert.equal(positionLeconCours('inconnue'), null);
});

test('déblocage : première libre, suivante verrouillée', () => {
  assert.equal(leconCoursDebloquee('decouvrir-1', []), true);
  assert.equal(leconCoursDebloquee('decouvrir-2', []), false);
  assert.equal(leconCoursDebloquee('decouvrir-2', ['decouvrir-1']), true);
  assert.equal(leconCoursDebloquee('decouvrir-2', ['decouvrir-2']), true);
  assert.equal(leconCoursDebloquee('inconnue', []), false);
  // Une leçon d'un autre thème ne débloque rien.
  assert.equal(leconCoursDebloquee('priere-2', ['decouvrir-1']), false);
});

test('score : deux bonnes réponses au moins, trois au plus', () => {
  assert.equal(scoreCoursValide(2), true);
  assert.equal(scoreCoursValide(3), true);
  assert.equal(scoreCoursValide(1), false);
  assert.equal(scoreCoursValide(4), false);
  assert.equal(scoreCoursValide(2.5), false);
});

test('schéma strict : aucun membre_id, leçon connue, score borné', () => {
  assert.deepEqual(
    schemaProgressionCours.parse({ lecon_id: 'priere-1', bonnes_reponses: 2 }),
    { lecon_id: 'priere-1', bonnes_reponses: 2 },
  );
  assert.throws(() =>
    schemaProgressionCours.parse({
      lecon_id: 'priere-1',
      bonnes_reponses: 2,
      membre_id: 'autre',
    }),
  );
  assert.throws(() =>
    schemaProgressionCours.parse({ lecon_id: 'inconnue', bonnes_reponses: 2 }),
  );
  assert.throws(() =>
    schemaProgressionCours.parse({ lecon_id: 'priere-1', bonnes_reponses: 1 }),
  );
});

test('format et audit : jamais de membre_id ni de réponses', () => {
  const row = {
    id: 'id-1',
    membre_id: 'membre-secret',
    lecon_id: 'priere-1',
    bonnes_reponses: 3,
    termine_le: new Date('2026-12-11T00:00:00Z'),
  };
  assert.deepEqual(formaterProgressionCours(row), {
    lecon_id: 'priere-1',
    bonnes_reponses: 3,
    termine_le: '2026-12-11T00:00:00.000Z',
  });
  assert.deepEqual(detailsAuditCours(row), {
    lecon_id: 'priere-1',
    bonnes_reponses: 3,
  });
});

test('migration idempotente, cascade compte, score borné en base', () => {
  assert.match(MIGRATION_COURS_BIBLIQUES, /CREATE TABLE IF NOT EXISTS/);
  assert.match(MIGRATION_COURS_BIBLIQUES, /ON DELETE CASCADE/);
  assert.match(MIGRATION_COURS_BIBLIQUES, /UNIQUE \(membre_id, lecon_id\)/);
  assert.match(MIGRATION_INDEX_COURS_BIBLIQUES, /CREATE INDEX IF NOT EXISTS/);
  assert.match(serveur, /registerCoursBibliquesRoutes/);
  assert.match(serveur, /MIGRATION_COURS_BIBLIQUES/);
});

test('routes : propriété stricte, déblocage, revalidation', async () => {
  const base = fausseBase();
  const { routes, membreG } = fausseApp(base);
  const get = routes.get('GET /moi/cours-bibliques');
  const post = routes.get('POST /moi/cours-bibliques/progression');
  assert.equal(get.opts.preHandler, membreG);
  assert.equal(post.opts.preHandler, membreG);

  const reqA = { user: { mid: 'membre-a' }, body: {} };
  const reqB = { user: { mid: 'membre-b' }, body: {} };

  // Leçon verrouillée refusée, rien n'est écrit.
  await assert.rejects(
    () =>
      post.handler(
        { ...reqA, body: { lecon_id: 'decouvrir-2', bonnes_reponses: 3 } },
        reponse(),
      ),
    (e) => e.statusCode === 409,
  );
  assert.equal(base.lignes.length, 0);

  // Première leçon validée, puis la suivante se débloque.
  const r1 = reponse();
  await post.handler(
    { ...reqA, body: { lecon_id: 'decouvrir-1', bonnes_reponses: 2 } },
    r1,
  );
  assert.equal(r1.codeStatut, 201);
  assert.equal(r1.corps.lecon_id, 'decouvrir-1');
  assert.equal('membre_id' in r1.corps, false);

  const r2 = reponse();
  await post.handler(
    { ...reqA, body: { lecon_id: 'decouvrir-2', bonnes_reponses: 3 } },
    r2,
  );
  assert.equal(r2.codeStatut, 201);

  // Revalidation : pas de doublon, meilleur score gardé.
  const r3 = reponse();
  await post.handler(
    { ...reqA, body: { lecon_id: 'decouvrir-2', bonnes_reponses: 2 } },
    r3,
  );
  assert.equal(r3.codeStatut, 200);
  assert.equal(r3.corps.bonnes_reponses, 3);
  assert.equal(base.lignes.length, 2);

  // L'autre membre ne voit rien de cette progression.
  const vuB = await get.handler(reqB);
  assert.deepEqual(vuB.progression, []);
  const vuA = await get.handler(reqA);
  assert.equal(vuA.progression.length, 2);

  // Audit sans réponses du quiz.
  assert.equal(base.audits.length, 3);
  assert.deepEqual(base.audits[0].details, {
    lecon_id: 'decouvrir-1',
    bonnes_reponses: 2,
  });
});

test('routes : sans profil membre, refus clair', async () => {
  const base = fausseBase();
  const { routes } = fausseApp(base);
  const get = routes.get('GET /moi/cours-bibliques');
  await assert.rejects(
    () => get.handler({ user: { mid: null } }),
    (e) => e.statusCode === 403,
  );
});
