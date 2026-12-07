import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { z } from 'zod';
import { registerCampQuestionnaireRoutes } from '../src/routes_camp_questionnaires.js';

const campId = '11111111-1111-4111-8111-111111111111';
const retraiteId = '22222222-2222-4222-8222-222222222222';
const competitionId = '33333333-3333-4333-8333-333333333333';
const brouillonId = '44444444-4444-4444-8444-444444444444';

function creerApi({ nominationOk = true } = {}) {
  const questionnaires = [];
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    const status = error.statusCode ?? (error.name === 'ZodError' ? 400 : 500);
    reply.code(status).send({ message: error.message });
  });
  const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });
  const q = async (sql, params = []) => {
    if (sql.includes("FROM evenements WHERE id = $1")) {
      if (params[0] === campId) return { rows: [{ id: campId, type: 'camp', nom: 'Camp National Kairos' }] };
      if (params[0] === retraiteId) return { rows: [{ id: retraiteId, type: 'retraite', nom: 'Retraite de jeûne' }] };
      return { rows: [] };
    }
    if (sql.includes('FROM camp_questionnaires WHERE evenement_id = $1 ORDER BY cree_le')) {
      return { rows: questionnaires.filter((r) => r.evenement_id === params[0]) };
    }
    if (sql.includes('FROM competitions WHERE id = $1')) {
      if (params[0] === competitionId) return { rows: [{ id: competitionId, discipline: 'quiz_biblique', statut: 'ouverte' }] };
      if (params[0] === brouillonId) return { rows: [{ id: brouillonId, discipline: 'quiz_biblique', statut: 'brouillon' }] };
      return { rows: [] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const clientTx = {
    query: async (sql, params = []) => {
      if (sql.includes('INSERT INTO camp_questionnaires')) {
        const existant = questionnaires.find((r) =>
          r.evenement_id === params[0] && r.type === params[1] && r.reference === params[2]);
        if (existant) return { rows: [] };
        const row = { id: `50000000-0000-4000-8000-00000000000${questionnaires.length + 1}`, evenement_id: params[0], type: params[1], reference: params[2], cree_le: new Date().toISOString() };
        questionnaires.push(row);
        return { rows: [row] };
      }
      if (sql.includes('FROM camp_questionnaires WHERE evenement_id = $1 AND type = $2')) {
        const row = questionnaires.find((r) =>
          r.evenement_id === params[0] && r.type === params[1] && r.reference === params[2]);
        return { rows: row ? [row] : [] };
      }
      if (sql.includes('DELETE FROM camp_questionnaires')) {
        const index = questionnaires.findIndex((r) => r.id === params[0] && r.evenement_id === params[1]);
        if (index < 0) return { rows: [] };
        const [row] = questionnaires.splice(index, 1);
        return { rows: [{ id: row.id }] };
      }
      throw new Error(`Requête inattendue : ${sql}`);
    },
  };
  registerCampQuestionnaireRoutes(app, {
    z, q,
    tx: async (operation) => operation(clientTx),
    membreG: async (req) => { req.user = { sub: 'admin-test', mid: 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa', role: 'admin_general' }; },
    adminG: async (req) => { req.user = { sub: 'admin-test', role: 'admin_general' }; },
    httpError,
    audit: async () => {},
    exigerNomination: async () => {
      if (!nominationOk) throw httpError(403, 'Cette nomination ne permet pas cette action.');
    },
  });
  return { app, questionnaires };
}

test('ajout : personnage et compétition, sans doublon, lecture pour les membres', async (t) => {
  const { app, questionnaires } = creerApi();
  t.after(() => app.close());
  const ajout = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'personnage', reference: 'Moïse' } });
  assert.equal(ajout.statusCode, 201);
  const doublon = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'personnage', reference: 'Moïse' } });
  assert.equal(doublon.statusCode, 201);
  assert.equal(questionnaires.length, 1);
  const competition = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'competition', reference: competitionId } });
  assert.equal(competition.statusCode, 201);
  const liste = await app.inject({ method: 'GET', url: `/evenements/${campId}/questionnaires` });
  assert.equal(liste.statusCode, 200);
  assert.equal(JSON.parse(liste.body).length, 2);
});

test('ajout : refuse une compétition brouillon ou absente, et un camp absent', async (t) => {
  const { app } = creerApi();
  t.after(() => app.close());
  const brouillon = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'competition', reference: brouillonId } });
  assert.equal(brouillon.statusCode, 409);
  const absente = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'competition', reference: '55555555-5555-4555-8555-555555555555' } });
  assert.equal(absente.statusCode, 404);
  const campAbsent = await app.inject({ method: 'POST', url: '/evenements/66666666-6666-4666-8666-666666666666/questionnaires', payload: { type: 'personnage', reference: 'Moïse' } });
  assert.equal(campAbsent.statusCode, 404);
});

test('retrait : supprime le questionnaire, 404 ensuite', async (t) => {
  const { app } = creerApi();
  t.after(() => app.close());
  const ajout = await app.inject({ method: 'POST', url: `/evenements/${retraiteId}/questionnaires`, payload: { type: 'personnage', reference: 'David' } });
  const id = JSON.parse(ajout.body).id;
  const retire = await app.inject({ method: 'DELETE', url: `/evenements/${retraiteId}/questionnaires/${id}` });
  assert.equal(retire.statusCode, 200);
  const encore = await app.inject({ method: 'DELETE', url: `/evenements/${retraiteId}/questionnaires/${id}` });
  assert.equal(encore.statusCode, 404);
});

test('écriture : refusée sans nomination', async (t) => {
  const { app } = creerApi({ nominationOk: false });
  t.after(() => app.close());
  const ajout = await app.inject({ method: 'POST', url: `/evenements/${campId}/questionnaires`, payload: { type: 'personnage', reference: 'Moïse' } });
  assert.equal(ajout.statusCode, 403);
});
