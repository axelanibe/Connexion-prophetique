import test from 'node:test';
import assert from 'node:assert/strict';
import Fastify from 'fastify';
import { z } from 'zod';
import { registerCompetitionRoutes } from '../src/routes_competitions.js';
import { validerMatch, validerResultatMatch, gagnantMatch } from '../src/competitions.js';

// Règles pures, sans base.
test('valide un défi de 10 indices distincts de la banque', () => {
  const indices = [0, 5, 12, 20, 33, 41, 47, 55, 63, 79];
  assert.equal(validerMatch({ defie_id: 'b', langue: 'fr', indices }).ok, true);
  assert.equal(validerMatch({ defie_id: 'b', indices: indices.slice(0, 9) }).ok, false);
  assert.equal(validerMatch({ defie_id: 'b', indices: [0, 0, 2, 3, 4, 5, 6, 7, 8, 9] }).ok, false);
  assert.equal(validerMatch({ defie_id: 'b', indices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 80] }).ok, false);
  assert.equal(validerMatch({ defie_id: 'b', langue: 'de', indices }).ok, false);
});

test('valide un résultat de match, niveau et score de 0 à 10', () => {
  assert.equal(validerResultatMatch({ niveau: 7, score: 8 }).ok, true);
  assert.equal(validerResultatMatch({ niveau: 11, score: 8 }).ok, false);
  assert.equal(validerResultatMatch({ niveau: 7, score: -1 }).ok, false);
});

test('le gagnant monte le plus haut, puis le meilleur score, sinon égalité', () => {
  assert.equal(gagnantMatch({ niveauDefiant: 7, scoreDefiant: 5, niveauDefie: 3, scoreDefie: 9 }), 'defiant');
  assert.equal(gagnantMatch({ niveauDefiant: 3, scoreDefiant: 9, niveauDefie: 7, scoreDefie: 5 }), 'defie');
  assert.equal(gagnantMatch({ niveauDefiant: 7, scoreDefiant: 8, niveauDefie: 7, scoreDefie: 5 }), 'defiant');
  assert.equal(gagnantMatch({ niveauDefiant: 7, scoreDefiant: 5, niveauDefie: 7, scoreDefie: 5 }), null);
});

// Routes, avec une fausse base en mémoire.
const moiId = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const adversaireId = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const tiersId = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
const indices = [0, 5, 12, 20, 33, 41, 47, 55, 63, 79];

function creerApi() {
  const matchs = new Map();
  const membres = new Set([moiId, adversaireId, tiersId]);
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    const status = error.statusCode ?? (error.name === 'ZodError' ? 400 : 500);
    reply.code(status).send({ message: error.message });
  });
  const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });
  let utilisateur = { sub: 'moi', mid: moiId, role: 'membre' };
  const q = async (sql, params = []) => {
    if (sql.includes('FROM membres WHERE id = $1')) {
      return { rows: membres.has(params[0]) ? [{ id: params[0] }] : [] };
    }
    if (sql.includes('FROM competition_matchs') && sql.includes('statut IN')) {
      const actif = [...matchs.values()].find((m) =>
        ['en_attente', 'accepte', 'en_cours'].includes(m.statut)
        && ((m.defiant_id === params[0] && m.defie_id === params[1])
          || (m.defiant_id === params[1] && m.defie_id === params[0])));
      return { rows: actif ? [{ id: actif.id }] : [] };
    }
    if (sql.includes('FROM competition_matchs m') && sql.includes('JOIN membres o')) {
      return { rows: [...matchs.values()]
        .filter((m) => m.defiant_id === params[0] || m.defie_id === params[0])
        .map((m) => ({ ...m, adversaire_nom: 'Adversaire', adversaire_matricule: 'CP-XX-0000' })) };
    }
    if (sql.includes('FROM competition_matchs m') && sql.includes('JOIN membres d')) {
      const m = matchs.get(params[0]);
      if (!m) return { rows: [] };
      return { rows: [{ ...m, defiant_nom: 'Moi', defiant_matricule: 'CP-MO-0001', defie_nom: 'Adversaire', defie_matricule: 'CP-AD-0002' }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const clientTx = {
    query: async (sql, params = []) => {
      if (sql.includes('SELECT * FROM competition_matchs WHERE id = $1 FOR UPDATE')) {
        const m = matchs.get(params[0]);
        return { rows: m ? [{ ...m }] : [] };
      }
      if (sql.includes('INSERT INTO competition_matchs')) {
        const id = `10000000-0000-4000-8000-00000000000${matchs.size + 1}`;
        const m = { id, defiant_id: params[0], defie_id: params[1], langue: params[2], questions: params[3], statut: 'en_attente', niveau_defiant: null, score_defiant: null, joue_defiant_le: null, niveau_defie: null, score_defie: null, joue_defie_le: null, gagnant_id: null, cree_le: new Date().toISOString(), accepte_le: null, termine_le: null };
        matchs.set(id, m);
        return { rows: [{ id, defiant_id: m.defiant_id, defie_id: m.defie_id, statut: m.statut, langue: m.langue, questions: m.questions, cree_le: m.cree_le }] };
      }
      if (sql.includes("SET statut = 'accepte'")) {
        const m = matchs.get(params[0]);
        m.statut = 'accepte';
        m.accepte_le = new Date().toISOString();
        return { rows: [{ ...m }] };
      }
      if (sql.includes("SET statut = 'refuse'")) {
        const m = matchs.get(params[0]);
        m.statut = 'refuse';
        return { rows: [{ ...m }] };
      }
      if (sql.includes('niveau_defiant = $2')) {
        const m = matchs.get(params[0]);
        m.niveau_defiant = params[1];
        m.score_defiant = params[2];
        m.joue_defiant_le = new Date().toISOString();
        if (m.statut === 'accepte') m.statut = 'en_cours';
        return { rows: [{ ...m }] };
      }
      if (sql.includes('niveau_defie = $2')) {
        const m = matchs.get(params[0]);
        m.niveau_defie = params[1];
        m.score_defie = params[2];
        m.joue_defie_le = new Date().toISOString();
        if (m.statut === 'accepte') m.statut = 'en_cours';
        return { rows: [{ ...m }] };
      }
      if (sql.includes("SET statut = 'termine'")) {
        const m = matchs.get(params[0]);
        m.statut = 'termine';
        m.gagnant_id = params[1];
        m.termine_le = new Date().toISOString();
        return { rows: [{ ...m }] };
      }
      throw new Error(`Requête inattendue : ${sql}`);
    },
  };
  registerCompetitionRoutes(app, {
    z, q,
    tx: async (operation) => operation(clientTx),
    membreG: async (req) => { req.user = utilisateur; },
    adminG: async (req) => { req.user = utilisateur; },
    httpError,
    audit: async () => {},
    exigerNomination: async () => {},
  });
  return { app, matchs, changerUtilisateur: (u) => { utilisateur = u; } };
}

test('défi : crée un match en attente, refuse soi-même et le doublon actif', async (t) => {
  const { app, matchs } = creerApi();
  t.after(() => app.close());
  const cree = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: adversaireId, langue: 'fr', indices } });
  assert.equal(cree.statusCode, 201);
  assert.equal(matchs.size, 1);
  const corps = JSON.parse(cree.body);
  assert.equal(corps.statut, 'en_attente');
  const doublon = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: adversaireId, langue: 'fr', indices } });
  assert.equal(doublon.statusCode, 409);
  const soi = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: moiId, langue: 'fr', indices } });
  assert.equal(soi.statusCode, 400);
  const inconnu = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: 'dddddddd-dddd-4ddd-8ddd-dddddddddddd', langue: 'fr', indices } });
  assert.equal(inconnu.statusCode, 404);
});

test('acceptation : seul le défié accepte, une seule fois', async (t) => {
  const { app, matchs, changerUtilisateur } = creerApi();
  t.after(() => app.close());
  const cree = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: adversaireId, langue: 'fr', indices } });
  const id = JSON.parse(cree.body).id;
  const parDefiant = await app.inject({ method: 'POST', url: `/matchs/${id}/accepter` });
  assert.equal(parDefiant.statusCode, 403);
  changerUtilisateur({ sub: 'adversaire', mid: adversaireId, role: 'membre' });
  const accepte = await app.inject({ method: 'POST', url: `/matchs/${id}/accepter` });
  assert.equal(accepte.statusCode, 200);
  assert.equal(matchs.get(id).statut, 'accepte');
  const encore = await app.inject({ method: 'POST', url: `/matchs/${id}/accepter` });
  assert.equal(encore.statusCode, 409);
});

test('résultat : un seul par joueur, le match se termine avec le gagnant', async (t) => {
  const { app, matchs, changerUtilisateur } = creerApi();
  t.after(() => app.close());
  const cree = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: adversaireId, langue: 'fr', indices } });
  const id = JSON.parse(cree.body).id;
  changerUtilisateur({ sub: 'adversaire', mid: adversaireId, role: 'membre' });
  await app.inject({ method: 'POST', url: `/matchs/${id}/accepter` });
  changerUtilisateur({ sub: 'moi', mid: moiId, role: 'membre' });
  const mien = await app.inject({ method: 'POST', url: `/matchs/${id}/resultat`, payload: { niveau: 7, score: 8 } });
  assert.equal(mien.statusCode, 200);
  assert.equal(matchs.get(id).statut, 'en_cours');
  const doublon = await app.inject({ method: 'POST', url: `/matchs/${id}/resultat`, payload: { niveau: 3, score: 3 } });
  assert.equal(doublon.statusCode, 409);
  changerUtilisateur({ sub: 'adversaire', mid: adversaireId, role: 'membre' });
  const sien = await app.inject({ method: 'POST', url: `/matchs/${id}/resultat`, payload: { niveau: 3, score: 9 } });
  assert.equal(sien.statusCode, 200);
  const fini = matchs.get(id);
  assert.equal(fini.statut, 'termine');
  assert.equal(fini.gagnant_id, moiId);
  const ferme = await app.inject({ method: 'POST', url: `/matchs/${id}/resultat`, payload: { niveau: 10, score: 10 } });
  assert.equal(ferme.statusCode, 409);
});

test('lecture : mes matchs seulement, un tiers est refusé', async (t) => {
  const { app, changerUtilisateur } = creerApi();
  t.after(() => app.close());
  const cree = await app.inject({ method: 'POST', url: '/matchs', payload: { defie_id: adversaireId, langue: 'fr', indices } });
  const id = JSON.parse(cree.body).id;
  changerUtilisateur({ sub: 'tiers', mid: tiersId, role: 'membre' });
  const detail = await app.inject({ method: 'GET', url: `/matchs/${id}` });
  assert.equal(detail.statusCode, 403);
  const liste = await app.inject({ method: 'GET', url: '/matchs' });
  assert.equal(liste.statusCode, 200);
  assert.deepEqual(JSON.parse(liste.body), []);
});
