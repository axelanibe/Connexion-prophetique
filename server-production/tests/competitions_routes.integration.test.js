import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { z } from 'zod';
import { registerCompetitionRoutes } from '../src/routes_competitions.js';

const saisonId = '11111111-1111-4111-8111-111111111111';
const quizId = '22222222-2222-4222-8222-222222222222';
const footballId = '33333333-3333-4333-8333-333333333333';
const delegationId = '44444444-4444-4444-8444-444444444444';
const equipeA = '55555555-5555-4555-8555-555555555555';
const equipeB = '66666666-6666-4666-8666-666666666666';

function creerApi(q) {
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    const status = error.statusCode ?? (error.name === 'ZodError' ? 400 : 500);
    reply.code(status).send({ message: error.message });
  });
  const authentifier = async (req) => {
    req.user = { sub: 'admin-test', mid: '77777777-7777-4777-8777-777777777777', role: 'membre' };
  };
  const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });
  registerCompetitionRoutes(app, {
    z, q,
    tx: async (operation) => operation({ query: async () => ({ rows: [] }) }),
    membreG: authentifier,
    adminG: authentifier,
    httpError,
    audit: async () => {},
    exigerNomination: async () => {},
  });
  return app;
}

test('API palmarès national : exécute réellement les classements homologués quiz et football', async (t) => {
  const requetes = [];
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT c.id, c.titre, c.discipline')) {
      return { rows: [
        { id: quizId, titre: 'Quiz national', discipline: 'quiz_biblique', saison_id: saisonId, saison: '2026', delegation: 'Délégation Nord' },
        { id: footballId, titre: 'Coupe régionale', discipline: 'football', saison_id: saisonId, saison: '2026', delegation: 'Délégation Nord' },
      ] };
    }
    if (sql.includes('WITH meilleures_tentatives')) {
      return { rows: [
        { competition_id: quizId, membre_id: 'membre-a', nom_complet: 'Awa', score: 9, total: 10, soumise_le: '2026-10-01T10:00:00Z' },
        { competition_id: quizId, membre_id: 'membre-b', nom_complet: 'Boris', score: 7, total: 10, soumise_le: '2026-10-01T11:00:00Z' },
      ] };
    }
    if (sql.includes('FROM competition_football_equipes')) {
      return { rows: [
        { competition_id: footballId, id: equipeA, nom: 'Les Aigles' },
        { competition_id: footballId, id: equipeB, nom: 'Les Béliers' },
      ] };
    }
    if (sql.includes('FROM competition_football_matchs')) {
      return { rows: [
        { competition_id: footballId, equipe_domicile_id: equipeA, equipe_exterieur_id: equipeB, score_domicile: 2, score_exterieur: 0, statut: 'valide' },
        { competition_id: footballId, equipe_domicile_id: equipeB, equipe_exterieur_id: equipeA, score_domicile: 5, score_exterieur: 0, statut: 'soumis' },
      ] };
    }
    throw new Error(`Requête inattendue dans le test : ${sql}`);
  };
  const app = creerApi(q);
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: '/classements-nationaux' });
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.equal(body.classements.quiz_biblique.length, 1);
  assert.equal(body.classements.football.length, 1);
  assert.deepEqual(
    body.classements.quiz_biblique[0].classement.map((ligne) => [ligne.nom_complet, ligne.rang, ligne.score]),
    [['Awa', 1, 9], ['Boris', 2, 7]],
  );
  assert.deepEqual(
    body.classements.football[0].classement.map((ligne) => [ligne.nom, ligne.points, ligne.joues]),
    [['Les Aigles', 3, 1], ['Les Béliers', 0, 1]],
  );
  assert.ok(requetes.some(({ sql }) => sql.includes("c.statut = 'terminee'")));
  assert.ok(requetes.some(({ sql }) => sql.includes("c.statut_homologation = 'homologuee'")));
  assert.ok(requetes.some(({ sql }) => sql.includes('c.compte_classement_national = true')));
  assert.ok(requetes.some(({ sql }) => sql.includes("AND statut = 'valide'")),
    'les matchs soumis ne sont pas chargés dans le classement national');
});

test('API palmarès national : valide les filtres et les transmet comme paramètres SQL', async (t) => {
  const requetes = [];
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    return { rows: [] };
  };
  const app = creerApi(q);
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/classements-nationaux?saison_id=${saisonId}&discipline=football&delegation_id=${delegationId}`,
  });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(requetes[0].params, [saisonId, 'football', delegationId]);
  assert.ok(requetes[0].sql.includes('c.saison_id = $1'));
  assert.ok(requetes[0].sql.includes('c.discipline = $2'));
  assert.ok(requetes[0].sql.includes('c.delegation_id = $3'));
  assert.deepEqual(response.json().classements, { quiz_biblique: [], football: [] });
});

test('API palmarès national : rejette un filtre de discipline inconnu', async (t) => {
  const app = creerApi(async () => ({ rows: [] }));
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: '/classements-nationaux?discipline=esport',
  });
  assert.equal(response.statusCode, 400);
});
