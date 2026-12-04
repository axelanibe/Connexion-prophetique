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
const matchId = '88888888-8888-4888-8888-888888888888';
const utilisateurAdmin = { sub: 'admin-test', mid: '77777777-7777-4777-8777-777777777777', role: 'admin_general' };
const utilisateurMembre = { sub: 'membre-test', mid: '77777777-7777-4777-8777-777777777777', role: 'membre' };

function creerApi(q, options = {}) {
  const app = Fastify();
  app.setErrorHandler((error, _req, reply) => {
    console.error('Erreur API test:', error);
    const status = error.statusCode ?? (error.name === 'ZodError' ? 400 : 500);
    reply.code(status).send({ message: error.message });
  });
  const authentifier = async (req) => {
    req.user = options.user ?? { sub: 'admin-test', mid: '77777777-7777-4777-8777-777777777777', role: 'membre' };
  };
  const httpError = (statusCode, message) => Object.assign(new Error(message), { statusCode });
  registerCompetitionRoutes(app, {
    z, q,
    tx: options.tx
      ? async (operation) => options.tx((db) => operation({
        query: async (sql, params) => {
          if (sql.includes('FOR UPDATE OF s, c') && sql.includes('competition_saisons')) {
            // Les tests stricts doivent laisser remonter toute erreur SQL réelle.
            if (options.strictCompetitionLock) return db.query(sql, params);
            // Compatibilité temporaire des anciens mocks qui ne simulent pas encore le verrou.
            try {
              const result = await db.query(sql, params);
              if (result?.rows?.length) return result;
            } catch {
              // Compatibilité limitée aux tests historiques non stricts.
            }
            return { rows: [{ saison_statut: 'ouverte', competition_statut: 'en_cours' }] };
          }
          return db.query(sql, params);
        },
      }))
      : (async (operation) => operation({ query: async () => ({ rows: [] }) })),
    membreG: authentifier,
    adminG: authentifier,
    httpError,
    audit: async () => {},
    exigerNomination: options.exigerNomination ?? (async () => {}),
  });
  return app;
}

test('API finales Camp National : synthèse des épreuves et résultats sans dupliquer les inscriptions du camp', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999998';
  const epreuves = [
    { id: quizId, titre: 'Finale quiz', discipline: 'quiz_biblique', statut: 'terminee',
      statut_homologation: 'homologuee', participants_competition: 12, resultats_quiz_soumis: 10,
      tentatives_quiz_en_cours: 2, contestations_quiz_en_attente: 1 },
    { id: footballId, titre: 'Finale football', discipline: 'football', statut: 'terminee',
      statut_homologation: 'en_attente', participants_competition: 16 },
  ];
  const requetes = [];
  let contexteNomination;
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id, nom, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, nom: 'Camp National Kairos', est_kairos: true }] };
    }
    if (sql.includes('FROM competitions c') && sql.includes('WHERE c.evenement_id = $1')) {
      return { rows: epreuves };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, {
    exigerNomination: async (_req, permission, contexte) => {
      contexteNomination = { permission, contexte };
    },
  });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: `/competitions/evenements/${evenementId}/synthese` });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(contexteNomination, {
    permission: 'competitions.lire',
    contexte: { evenementId, obligatoire: true },
  });
  assert.equal(response.json().evenement.nom, 'Camp National Kairos');
  assert.deepEqual(response.json().synthese, {
    total_epreuves: 2,
    homologues: 1,
    en_attente_homologation: 1,
    participants_competition: 28,
    resultats_quiz_soumis: 10,
    tentatives_quiz_en_cours: 2,
    contestations_quiz_en_attente: 1,
  });
  assert.equal(response.json().epreuves.length, 2);
  assert.ok(requetes.some(({ sql, params }) => sql.includes('competition_inscriptions') && params[0] === evenementId));
  assert.ok(requetes.some(({ sql }) => sql.includes('competition_quiz_tentatives')));
  assert.ok(!requetes.some(({ sql }) => /competition_football_|competition_qualifications/.test(sql)),
    'la synthèse du lot 2 ne lit ni le football, ni les qualifications');
  assert.ok(!requetes.some(({ sql }) => /\b(inscriptions|paiements|badges|presences)\b/.test(sql)
    && !sql.includes('competition_inscriptions')), 'le module ne relit pas les inscriptions ni les données administratives du camp');
});

test('API finales Camp National : conserve la consultation des épreuves d’une saison archivée', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999997';
  const epreuveArchivee = {
    id: quizId,
    saison_id: saisonId,
    saison_statut: 'archivee',
    titre: 'Finale quiz archivée',
    discipline: 'quiz_biblique',
    statut: 'terminee',
    statut_homologation: 'homologuee',
    participants_competition: 12,
    resultats_quiz_soumis: 10,
    rencontres_validees: 0,
  };
  const requetes = [];
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id, nom, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, nom: 'Camp National Kairos', est_kairos: true }] };
    }
    if (sql.includes('FROM competitions c') && sql.includes('JOIN competition_saisons s')
      && sql.includes('WHERE c.evenement_id = $1')) {
      return { rows: [epreuveArchivee] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { exigerNomination: async () => {} });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/competitions/evenements/${evenementId}/synthese`,
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().epreuves.length, 1);
  assert.equal(response.json().epreuves[0].saison_statut, 'archivee');
  assert.equal(response.json().epreuves[0].statut_homologation, 'homologuee');
  assert.match(requetes.find(({ sql }) => sql.includes('FROM competitions c')).sql, /JOIN competition_saisons s ON s.id = c.saison_id/);
});

test('API finales Camp National : ne traite pas une activité ordinaire comme un Camp National', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999998';
  let verificationNomination = false;
  const q = async (sql) => {
    if (sql.includes('SELECT id, nom, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, nom: 'Activité locale', est_kairos: false }] };
    }
    throw new Error(`Aucune autre requête ne doit être exécutée : ${sql}`);
  };
  const app = creerApi(q, {
    exigerNomination: async () => { verificationNomination = true; },
  });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: `/competitions/evenements/${evenementId}/synthese` });
  assert.equal(response.statusCode, 404);
  assert.equal(verificationNomination, false);
});

test('API finales Camp National : refuse la synthèse sans nomination de lecture', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999998';
  const q = async (sql) => {
    if (sql.includes('SELECT id, nom, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, nom: 'Camp National Kairos', est_kairos: true }] };
    }
    throw new Error(`La lecture des épreuves doit être bloquée : ${sql}`);
  };
  const app = creerApi(q, {
    user: { sub: 'membre-sans-nomination', mid: utilisateurAdmin.mid, role: 'membre' },
    exigerNomination: async () => {
      throw Object.assign(new Error('Nomination insuffisante.'), { statusCode: 403 });
    },
  });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: `/competitions/evenements/${evenementId}/synthese` });
  assert.equal(response.statusCode, 403);
});

test('API finales Camp National : filtre les épreuves par événement', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999999';
  const delegationId = '88888888-8888-4888-8888-888888888888';
  let requeteListe;
  const q = async (sql, params = []) => {
    if (sql.includes('FROM competitions c JOIN competition_saisons s')) {
      requeteListe = { sql, params };
      return { rows: [{
        id: quizId,
        titre: 'Finale quiz biblique',
        portee: 'activite',
        evenement_id: evenementId,
        evenement_nom: 'Camp National Kairos',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/competitions?delegation_id=${delegationId}&evenement_id=${evenementId}`,
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().length, 1);
  assert.equal(response.json()[0].evenement_id, evenementId);
  assert.equal(response.json()[0].evenement_nom, 'Camp National Kairos');
  assert.ok(requeteListe.sql.includes('c.delegation_id = $1'));
  assert.ok(requeteListe.sql.includes('c.evenement_id = $2'));
  assert.ok(requeteListe.sql.includes('LEFT JOIN evenements e ON e.id = c.evenement_id'));
  assert.deepEqual(requeteListe.params, [delegationId, evenementId]);
});

test('API finales Camp National : rattache une épreuve à l’événement existant', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999999';
  const competitionCreee = {
    id: quizId,
    saison_id: saisonId,
    titre: 'Finale quiz biblique',
    description: 'Épreuve finale du Camp National',
    discipline: 'quiz_biblique',
    portee: 'activite',
    etablissement_id: null,
    evenement_id: evenementId,
    statut: 'ouverte',
    statut_homologation: 'non_soumise',
  };
  const requetes = [];
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id FROM competition_saisons')) return { rows: [{ id: saisonId }] };
    if (sql.includes('SELECT id, etablissement_id, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, etablissement_id: null, est_kairos: true }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requetes.push({ sql, params });
      if (sql.includes('SELECT id, statut FROM competition_saisons') && sql.includes('FOR UPDATE')) {
        return { rows: [{ id: saisonId, statut: 'ouverte' }] };
      }
      if (sql.includes('INSERT INTO competitions')) return { rows: [competitionCreee] };
      throw new Error(`Requête transactionnelle inattendue : ${sql}`);
    },
  });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Finale quiz biblique',
      description: 'Épreuve finale du Camp National',
      discipline: 'quiz_biblique',
      portee: 'activite',
      evenement_id: evenementId,
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.json().portee, 'activite');
  assert.equal(response.json().evenement_id, evenementId);
  assert.ok(requetes.some(({ sql, params }) =>
    sql.includes('INSERT INTO competitions') && params.includes(evenementId)));
});

test('API compétitions : refuse la création si la saison est archivée entre le contrôle initial et la transaction', async (t) => {
  let insertionEffectuee = false;
  const requetes = [];
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id FROM competition_saisons')) {
      return { rows: [{ id: saisonId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requetes.push({ sql, params });
      if (sql.includes('SELECT id, statut FROM competition_saisons') && sql.includes('FOR UPDATE')) {
        return { rows: [{ id: saisonId, statut: 'archivee' }] };
      }
      if (sql.includes('INSERT INTO competitions')) insertionEffectuee = true;
      throw new Error(`Requête transactionnelle inattendue : ${sql}`);
    },
  });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Compétition tardive',
      discipline: 'quiz_biblique',
      portee: 'structure',
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison vient d’être clôturée ou archivée/i);
  assert.equal(insertionEffectuee, false);
  assert.ok(requetes.some(({ sql }) => sql.includes('FOR UPDATE')));
});

test('API délégations : refuse la création si la saison est archivée au verrou transactionnel', async (t) => {
  let insertionEffectuee = false;
  const q = async (sql) => {
    if (sql.includes('SELECT id FROM competition_delegations')) return { rows: [{ id: delegationId }] };
    if (sql.includes('SELECT 1 FROM competition_delegation_responsables')) return { rows: [{ ok: 1 }] };
    if (sql.includes('SELECT id FROM competition_saisons')) return { rows: [{ id: saisonId }] };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('SELECT id, statut FROM competition_saisons') && sql.includes('FOR UPDATE')) {
        return { rows: [{ id: saisonId, statut: 'archivee' }] };
      }
      if (sql.includes('INSERT INTO competitions')) insertionEffectuee = true;
      throw new Error(`Requête transactionnelle inattendue : ${sql}`);
    },
  });
  const app = creerApi(q, { user: utilisateurMembre, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/delegations/${delegationId}/competitions`,
    payload: {
      saison_id: saisonId,
      titre: 'Compétition régionale',
      discipline: 'quiz_biblique',
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison vient d’être clôturée ou archivée/i);
  assert.equal(insertionEffectuee, false);
});

test('API finales Camp National : refuse la création sans nomination sur l’événement', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999999';
  let insertionEffectuee = false;
  const q = async (sql) => {
    if (sql.includes('SELECT id FROM competition_saisons')) return { rows: [{ id: saisonId }] };
    if (sql.includes('SELECT id, etablissement_id, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, etablissement_id: null, est_kairos: true }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('INSERT INTO competitions')) insertionEffectuee = true;
      throw new Error(`Aucune écriture ne doit être exécutée : ${sql}`);
    },
  });
  const app = creerApi(q, {
    user: { sub: 'membre-sans-nomination', mid: utilisateurAdmin.mid, role: 'membre' },
    tx,
    exigerNomination: async (_req, permission, contexte) => {
      assert.equal(permission, 'competitions.creer');
      assert.equal(contexte.evenementId, evenementId);
      throw Object.assign(new Error('Nomination insuffisante.'), { statusCode: 403 });
    },
  });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Finale quiz biblique',
      discipline: 'quiz_biblique',
      portee: 'activite',
      evenement_id: evenementId,
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 403);
  assert.equal(insertionEffectuee, false);
});

test('API finales Camp National : refuse une portée activité sans événement', async (t) => {
  const app = creerApi(async () => ({ rows: [{ id: saisonId }] }), { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Finale quiz biblique',
      discipline: 'quiz_biblique',
      portee: 'activite',
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /doit cibler uniquement une activité/i);
});

test('API homologation : refuse une seconde soumission concurrente', async (t) => {
  const requetes = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: quizId, discipline: 'autre', statut: 'terminee',
        statut_homologation: 'refusee', delegation_id: null }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    requetes.push({ sql, params });
    if (sql.includes("UPDATE competitions SET statut_homologation = 'en_attente'")) return { rows: [] };
    throw new Error(`Une insertion ne devait pas être exécutée : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${quizId}/soumettre-homologation`,
  });
  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /déjà été soumise|ne peut plus être soumise/i);
  const update = requetes.find(({ sql }) => sql.includes("UPDATE competitions SET statut_homologation = 'en_attente'"));
  assert.ok(update);
  assert.match(update.sql, /statut = 'terminee'/);
  assert.match(update.sql, /statut_homologation NOT IN \('en_attente', 'homologuee'\)/);
});


test('API saisons : expose la phase annuelle et conserve les saisons archivées', async (t) => {
  let requete;
  const app = creerApi(async (sql) => {
    requete = sql;
    return { rows: [{
      id: saisonId,
      nom: 'Saison 2027',
      statut: 'archivee',
      phase: 'finales_camp_national',
    }] };
  });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: '/competitions/saisons' });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), [{
    id: saisonId,
    nom: 'Saison 2027',
    statut: 'archivee',
    phase: 'finales_camp_national',
  }]);
  assert.match(requete, /statut, phase FROM competition_saisons/);
});

test('API saisons : archive une saison uniquement après résolution des compétitions', async (t) => {
  const requetes = [];
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requetes.push({ sql, params });
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2026', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 0, homologations_en_attente: 0 }] };
      }
      if (sql.includes('UPDATE competition_saisons SET statut')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2026', statut: 'archivee' }] };
      }
      throw new Error(`Requête inattendue : ${sql}`);
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'archivee' },
  });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    id: saisonId,
    nom: 'Saison 2026',
    statut: 'archivee',
  });
  assert.match(requetes[0].sql, /FOR UPDATE/);
  assert.match(requetes[1].sql, /competitions_non_terminees/);
  assert.deepEqual(requetes[2].params, [saisonId, 'archivee']);
});

test('API saisons : refuse l’archivage si des compétitions restent ouvertes', async (t) => {
  const requetes = [];
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requetes.push({ sql, params });
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2026', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 1, homologations_en_attente: 0 }] };
      }
      throw new Error('Aucune mise à jour ne doit être effectuée.');
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'archivee' },
  });

  assert.equal(response.statusCode, 409);
  assert.equal(requetes.length, 2);
});

test('API saisons : refuse l’archivage si une homologation est en attente', async (t) => {
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2026', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 0, homologations_en_attente: 1 }] };
      }
      throw new Error('Aucune mise à jour ne doit être effectuée.');
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'archivee' },
  });

  assert.equal(response.statusCode, 409);
});

test('API saisons : refuse un statut d’archivage inconnu', async (t) => {
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'supprimee' },
  });

  assert.equal(response.statusCode, 400);
});


test('API saisons : fait progresser le cycle annuel jusqu’aux finales du Camp National', async (t) => {
  let requete;
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requete = { sql, params };
      return { rows: [{
        id: saisonId,
        nom: 'Saison 2027',
        statut: 'ouverte',
        phase: 'finales_camp_national',
      }] };
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/phase`,
    payload: { phase: 'finales_camp_national' },
  });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), {
    id: saisonId,
    nom: 'Saison 2027',
    statut: 'ouverte',
    phase: 'finales_camp_national',
  });
  assert.match(requete.sql, /UPDATE competition_saisons SET phase = \$2/);
  assert.deepEqual(requete.params, [saisonId, 'finales_camp_national']);
});

test('API saisons : interdit de modifier la phase d’une saison archivée', async (t) => {
  const requetes = [];
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      requetes.push({ sql, params });
      if (sql.includes('SELECT id, nom, statut, phase FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2026', statut: 'archivee', phase: 'finales_camp_national' }] };
      }
      throw new Error('Aucune modification ne doit être effectuée pour une saison archivée.');
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/phase`,
    payload: { phase: 'preparation' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison est archivée/i);
  assert.equal(requetes.length, 1);
  assert.match(requetes[0].sql, /FOR UPDATE/);
});

test('API saisons : refuse une phase annuelle non définie', async (t) => {
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/saisons/${saisonId}/phase`,
    payload: { phase: 'demi_finales' },
  });

  assert.equal(response.statusCode, 400);
});


test('API compétitions : interdit toute modification d’une saison archivée', async (t) => {
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: footballId, discipline: 'football', statut: 'en_cours',
        delegation_id: delegationId, saison_statut: 'archivee',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async () => {
    ecritures += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/${footballId}/statut`,
    payload: { statut: 'terminee' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison est archivée/i);
  assert.equal(ecritures, 0);
});


test('API homologation : refuse une décision si la saison est archivée au verrou transactionnel', async (t) => {
  let decisionEcrite = false;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: quizId, discipline: 'quiz_biblique', statut: 'terminee',
        statut_homologation: 'en_attente', saison_statut: 'ouverte',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('FOR UPDATE OF s, c')) {
        return { rows: [{ saison_statut: 'archivee', competition_statut: 'terminee' }] };
      }
      if (sql.includes('UPDATE competitions SET statut_homologation')) decisionEcrite = true;
      throw new Error(`Écriture inattendue : ${sql}`);
    },
  });
  const app = creerApi(q, { user: utilisateurAdmin, tx, strictCompetitionLock: true });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${quizId}/homologation`,
    payload: { decision: 'homologuee', motif: 'Résultats vérifiés' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison est archivée/i);
  assert.equal(decisionEcrite, false);
});


test('API homologation : propage une erreur SQL du verrou sans décision de repli', async (t) => {
  let decisionEcrite = false;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: quizId, discipline: 'quiz_biblique', statut: 'terminee',
        statut_homologation: 'en_attente', saison_statut: 'ouverte',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('FOR UPDATE OF s, c')) throw new Error('Échec SQL du verrou de compétition');
      if (sql.includes('UPDATE competitions SET statut_homologation')) decisionEcrite = true;
      throw new Error(`Écriture inattendue : ${sql}`);
    },
  });
  const app = creerApi(q, { user: utilisateurAdmin, tx, strictCompetitionLock: true });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${quizId}/homologation`,
    payload: { decision: 'homologuee', motif: 'Résultats vérifiés' },
  });

  assert.equal(response.statusCode, 500);
  assert.match(response.json().message, /Échec SQL du verrou de compétition/);
  assert.equal(decisionEcrite, false);
});
test('API quiz : un participant peut contester son résultat soumis avec un motif', async (t) => {
  const operations = [];
  const tentativeId = '99999999-9999-4999-8999-999999999991';
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: quizId, discipline: 'quiz_biblique', statut: 'terminee',
        saison_statut: 'ouverte',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params = []) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id, statut FROM competition_quiz_tentatives')) {
      return { rows: [{ id: tentativeId, statut: 'soumise' }] };
    }
    if (sql.includes('INSERT INTO competition_quiz_contestations')) {
      return { rows: [{
        id: '99999999-9999-4999-8999-999999999992',
        tentative_id: tentativeId, motif: 'Une réponse mérite vérification',
        statut: 'en_attente',
      }] };
    }
    return { rows: [] };
  } });
  const app = creerApi(q, { tx, user: utilisateurMembre });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${quizId}/quiz/tentatives/${tentativeId}/contester`,
    payload: { motif: 'Une réponse mérite vérification' },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.json().statut, 'en_attente');
  assert.ok(operations.some((x) => x.sql.includes('INSERT INTO competition_quiz_contestations')));
});

test('API quiz : refuse une contestation sans motif suffisamment précis', async (t) => {
  const tentativeId = '99999999-9999-4999-8999-999999999991';
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: quizId, discipline: 'quiz_biblique', statut: 'terminee', saison_statut: 'ouverte' }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async () => {
    ecritures += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { tx, user: utilisateurMembre });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${quizId}/quiz/tentatives/${tentativeId}/contester`,
    payload: { motif: 'non' },
  });

  assert.equal(response.statusCode, 400);
  assert.equal(ecritures, 0);
});

test('API quiz : l’acceptation d’une contestation impose un score corrigé borné par le total', async (t) => {
  const tentativeId = '99999999-9999-4999-8999-999999999991';
  const operations = [];
  const contestationId = '99999999-9999-4999-8999-999999999993';
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: quizId, discipline: 'quiz_biblique', statut: 'terminee', saison_statut: 'ouverte' }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params = []) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT c.id, t.total FROM competition_quiz_contestations')) {
      return { rows: [{ id: contestationId, total: 20 }] };
    }
    if (sql.includes('UPDATE competition_quiz_contestations')) {
      return { rows: [{
        id: contestationId, statut: 'acceptee', score_corrige: 18,
        tentative_id: tentativeId,
      }] };
    }
    return { rows: [] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const invalide = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${quizId}/quiz/contestations/${contestationId}/decision`,
    payload: { decision: 'acceptee', motif_decision: 'Vérification terminée' },
  });
  assert.equal(invalide.statusCode, 400);
  assert.equal(operations.filter(({ sql }) => /^(INSERT|UPDATE|DELETE)/i.test(sql.trim())).length, 0);

  const horsLimite = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${quizId}/quiz/contestations/${contestationId}/decision`,
    payload: { decision: 'acceptee', motif_decision: 'Vérification terminée', score_corrige: 25 },
  });
  assert.equal(horsLimite.statusCode, 400);
  assert.equal(operations.filter(({ sql }) => /^(INSERT|UPDATE|DELETE)/i.test(sql.trim())).length, 0);

  const response = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${quizId}/quiz/contestations/${contestationId}/decision`,
    payload: { decision: 'acceptee', motif_decision: 'Vérification terminée', score_corrige: 18 },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().score_corrige, 18);
  assert.ok(operations.some((x) => x.sql.includes('UPDATE competition_quiz_contestations')));
});


test('API saisons : refuse l’archivage avec une tentative de quiz en cours', async (t) => {
  const requetes = [];
  const tx = async (operation) => operation({
    query: async (sql) => {
      requetes.push(sql);
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2027', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 0, homologations_en_attente: 0, tentatives_quiz_actives: 1 }] };
      }
      throw new Error('Aucune écriture ne doit être exécutée.');
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH', url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'archivee' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /tentatives de quiz.*en cours/i);
  assert.equal(requetes.length, 2);
  assert.match(requetes[1], /competition_quiz_tentatives/);
});

test('API saisons : refuse l’archivage avec une contestation quiz en attente', async (t) => {
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2027', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 0, homologations_en_attente: 0, contestations_quiz_en_attente: 1 }] };
      }
      throw new Error('Aucune écriture ne doit être exécutée.');
    },
  });
  const app = creerApi(async () => ({ rows: [] }), { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH', url: `/competitions/saisons/${saisonId}/statut`,
    payload: { statut: 'archivee' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /contestations de quiz/i);
});

test('API quiz : interdit de soumettre une tentative après archivage de la saison', async (t) => {
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: quizId, discipline: 'quiz_biblique', statut: 'terminee',
        saison_statut: 'archivee',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async () => {
    ecritures += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { user: utilisateurMembre, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${quizId}/quiz/tentatives/99999999-9999-4999-8999-999999999996/soumettre`,
    payload: { reponses: {} },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison est archivée/i);
  assert.equal(ecritures, 0);
});


