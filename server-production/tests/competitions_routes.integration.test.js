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
      tentatives_quiz_en_cours: 2, contestations_quiz_en_attente: 1,
      rencontres_validees: 0, rencontres_non_resolues: 0, decisions_qualification: 1 },
    { id: footballId, titre: 'Finale football', discipline: 'football', statut: 'terminee',
      statut_homologation: 'en_attente', participants_competition: 16,
      rencontres_validees: 4, rencontres_non_resolues: 2, decisions_qualification: 2 },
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
    rencontres_validees: 4,
    rencontres_non_resolues: 2,
    decisions_qualification: 3,
  });
  assert.equal(response.json().epreuves.length, 2);
  assert.ok(requetes.some(({ sql, params }) => sql.includes('competition_inscriptions') && params[0] === evenementId));
  assert.ok(requetes.some(({ sql }) => sql.includes('competition_quiz_tentatives')));
  assert.ok(requetes.some(({ sql }) => sql.includes('competition_football_matchs')),
    'la synthèse des lots 2 et 3 lit les tentatives de quiz et les rencontres de football');
  assert.ok(requetes.some(({ sql }) => sql.includes('competition_qualifications')),
    'la synthèse compte les décisions de qualification du registre');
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
  assert.ok(requeteListe.sql.includes('i.membre_id = $3'));
  assert.deepEqual(requeteListe.params, [delegationId, evenementId, utilisateurAdmin.mid]);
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

test('API palmarès national : exécute réellement le classement quiz homologué', async (t) => {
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
        { competition_id: footballId, id: equipeA, nom: 'Équipe A' },
        { competition_id: footballId, id: equipeB, nom: 'Équipe B' },
      ] };
    }
    if (sql.includes('FROM competition_football_matchs')) {
      return { rows: [
        { competition_id: footballId, equipe_domicile_id: equipeA, equipe_exterieur_id: equipeB, score_domicile: 2, score_exterieur: 1, statut: 'valide' },
      ] };
    }
    throw new Error(`Requête inattendue dans le test : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: '/classements-nationaux' });
  assert.equal(response.statusCode, 200);
  const body = response.json();
  assert.equal(body.classements.quiz_biblique.length, 1);
  assert.equal(body.classements.football.length, 1);
  assert.deepEqual(
    body.classements.football[0].classement.map((ligne) => [ligne.nom, ligne.rang, ligne.points]),
    [['Équipe A', 1, 3], ['Équipe B', 2, 0]],
  );
  assert.deepEqual(
    body.classements.quiz_biblique[0].classement.map((ligne) => [ligne.nom_complet, ligne.rang, ligne.score]),
    [['Awa', 1, 9], ['Boris', 2, 7]],
  );
  assert.ok(requetes.some(({ sql }) => sql.includes("c.statut = 'terminee'")));
  assert.ok(requetes.some(({ sql }) => sql.includes("c.statut_homologation = 'homologuee'")));
  assert.ok(requetes.some(({ sql }) => sql.includes('c.compte_classement_national = true')));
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

test('API palmarès national : filtre les résultats homologués par événement du Camp National', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999997';
  const requetes = [];
  const app = creerApi(async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, est_kairos: true }] };
    }
    return { rows: [] };
  }, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/classements-nationaux?evenement_id=${evenementId}`,
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().evenement_id, evenementId);
  assert.deepEqual(response.json().classements, {
    quiz_biblique: [],
    football: [],
  });
  assert.ok(requetes[0].sql.includes('SELECT id, est_kairos FROM evenements'));
  assert.deepEqual(requetes[0].params, [evenementId]);
  assert.ok(requetes[1].sql.includes('c.evenement_id = $1'));
  assert.deepEqual(requetes[1].params, [evenementId]);
});

test('API palmarès national : refuse de filtrer sur une activité ordinaire', async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999996';
  const requetes = [];
  const app = creerApi(async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT id, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, est_kairos: false }] };
    }
    throw new Error('Aucune requête de classement ne doit être exécutée.');
  }, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/classements-nationaux?evenement_id=${evenementId}`,
  });

  assert.equal(response.statusCode, 404);
  assert.equal(requetes.length, 1);
  assert.deepEqual(requetes[0].params, [evenementId]);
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


test('API qualifications nationales : enregistre une décision manuelle fondée sur un résultat homologué', async (t) => {
  const operations = [];
  const qualificationId = '99999999-9999-4999-8999-999999999981';
  const q = async (sql) => {
    if (sql.includes('FROM competitions c') && sql.includes('JOIN competition_saisons')) {
      return { rows: [{
        id: quizId, saison_id: saisonId, discipline: 'quiz_biblique',
        statut: 'terminee', statut_homologation: 'homologuee',
        compte_classement_national: true, saison_statut: 'ouverte',
      }] };
    }
    if (sql.includes('FROM competition_quiz_tentatives')) {
      return { rows: [{ id: '99999999-9999-4999-8999-999999999982' }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('FOR UPDATE OF s, c')) {
      return { rows: [{
        saison_statut: 'ouverte', statut: 'terminee',
        statut_homologation: 'homologuee', compte_classement_national: true,
        discipline: 'quiz_biblique',
      }] };
    }
    return { rows: [{
      id: qualificationId, saison_id: saisonId, competition_id: quizId,
      discipline: 'quiz_biblique', cible_type: 'membre',
      membre_id: utilisateurMembre.mid, equipe_id: null,
      decision: 'qualifie', motif: 'Décision du comité national',
      decide_par: utilisateurAdmin.sub,
    }] };
  } });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/saisons/${saisonId}/qualifications`,
    payload: {
      competition_id: quizId, cible_type: 'membre',
      membre_id: utilisateurMembre.mid, decision: 'qualifie',
      motif: 'Décision du comité national',
    },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.json().decision, 'qualifie');
  assert.match(operations[0].sql, /FOR UPDATE OF s, c/);
  assert.ok(operations.some(({ sql }) => /INSERT INTO competition_qualifications/.test(sql)));
  assert.ok(operations.some(({ params = [] }) => params.includes('Décision du comité national')));
});

test('API qualifications nationales : recontrôle sous verrou une saison archivée pendant la validation', async (t) => {
  let insertions = 0;
  const q = async (sql) => {
    if (sql.includes('FROM competitions c') && sql.includes('JOIN competition_saisons')) {
      return { rows: [{
        id: quizId, saison_id: saisonId, discipline: 'quiz_biblique',
        statut: 'terminee', statut_homologation: 'homologuee',
        compte_classement_national: true, saison_statut: 'ouverte',
      }] };
    }
    if (sql.includes('FROM competition_quiz_tentatives')) {
      return { rows: [{ id: '99999999-9999-4999-8999-999999999982' }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql) => {
    if (sql.includes('FOR UPDATE OF s, c')) return { rows: [{
      saison_statut: 'archivee', statut: 'terminee',
      statut_homologation: 'homologuee', compte_classement_national: true,
      discipline: 'quiz_biblique',
    }] };
    if (sql.includes('INSERT INTO competition_qualifications')) insertions += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { user: utilisateurAdmin, tx, strictCompetitionLock: true });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/saisons/${saisonId}/qualifications`,
    payload: {
      competition_id: quizId, cible_type: 'membre',
      membre_id: utilisateurMembre.mid, decision: 'qualifie',
      motif: 'Décision du comité national',
    },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /saison est archivée/i);
  assert.equal(insertions, 0);
});

test('API qualifications nationales : refuse toute sélection automatique ou toute cible sans participation', async (t) => {
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('FROM competitions c') && sql.includes('JOIN competition_saisons')) {
      return { rows: [{
        id: quizId, saison_id: saisonId, discipline: 'quiz_biblique',
        statut: 'terminee', statut_homologation: 'homologuee',
        compte_classement_national: true, saison_statut: 'ouverte',
      }] };
    }
    if (sql.includes('FROM competition_quiz_tentatives')) return { rows: [] };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async () => {
    ecritures += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/saisons/${saisonId}/qualifications`,
    payload: {
      competition_id: quizId, cible_type: 'membre',
      membre_id: utilisateurMembre.mid, decision: 'qualifie',
      motif: 'Décision du comité national',
    },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /aucun résultat de quiz/i);
  assert.equal(ecritures, 0);
});

test('API qualifications nationales : interdit les décisions sur une saison archivée ou un résultat non homologué', async (t) => {
  let ecritures = 0;
  let archivee = true;
  const q = async (sql) => {
    if (sql.includes('FROM competitions c') && sql.includes('JOIN competition_saisons')) {
      return { rows: [{
        id: quizId, saison_id: saisonId, discipline: 'quiz_biblique',
        statut: 'terminee', statut_homologation: archivee ? 'homologuee' : 'en_attente',
        compte_classement_national: archivee, saison_statut: archivee ? 'archivee' : 'ouverte',
      }] };
    }
    throw new Error(`Aucune autre lecture attendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async () => {
    ecritures += 1;
    return { rows: [] };
  } });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const payload = {
    competition_id: quizId, cible_type: 'membre',
    membre_id: utilisateurMembre.mid, decision: 'qualifie',
    motif: 'Décision du comité national',
  };
  const archive = await app.inject({
    method: 'POST', url: `/competitions/saisons/${saisonId}/qualifications`, payload,
  });
  assert.equal(archive.statusCode, 409);
  assert.match(archive.json().message, /saison est archivée/i);

  archivee = false;
  const attente = await app.inject({
    method: 'POST', url: `/competitions/saisons/${saisonId}/qualifications`, payload,
  });
  assert.equal(attente.statusCode, 409);
  assert.match(attente.json().message, /terminée et homologuée/i);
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
test('API football : crée une rencontre après contrôle du périmètre des deux équipes', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const requetes = [];
  let insertion;
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    if (sql.includes('SELECT id FROM competition_football_equipes')) {
      return { rows: [{ id: equipeA }, { id: equipeB }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    insertion = { sql, params };
    return { rows: [{ id: matchId, competition_id: footballId, equipe_domicile_id: equipeA,
      equipe_exterieur_id: equipeB, journee: 2, statut: 'planifie' }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs`,
    payload: { equipe_domicile_id: equipeA, equipe_exterieur_id: equipeB, journee: 2 },
  });
  assert.equal(response.statusCode, 201);
  assert.equal(response.json().id, matchId);
  assert.ok(requetes.some(({ sql, params }) =>
    sql.includes('competition_football_equipes') && params[0] === footballId));
  assert.match(insertion.sql, /INSERT INTO competition_football_matchs/);
  assert.deepEqual(insertion.params.slice(0, 4), [footballId, equipeA, equipeB, 2]);
});

test('API football : refuse une rencontre si une équipe appartient à une autre compétition', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    if (sql.includes('SELECT id FROM competition_football_equipes')) return { rows: [{ id: equipeA }] };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs`,
    payload: { equipe_domicile_id: equipeA, equipe_exterieur_id: equipeB },
  });
  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /deux équipes doivent appartenir/);
});

test('API football : soumet un score uniquement pour une rencontre planifiée ou contestée', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let miseAJour;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    miseAJour = { sql, params };
    return { rows: [{ id: matchId, score_domicile: 2, score_exterieur: 1, statut: 'soumis' }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/${footballId}/football/matchs/${matchId}/score`,
    payload: { score_domicile: 2, score_exterieur: 1 },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statut, 'soumis');
  assert.match(miseAJour.sql, /statut IN \('planifie','conteste'\)/);
  assert.deepEqual(miseAJour.params.slice(0, 4), [matchId, footballId, 2, 1]);
});

test('API football : refuse un score invalide avant toute écriture', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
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
    url: `/competitions/${footballId}/football/matchs/${matchId}/score`,
    payload: { score_domicile: -1, score_exterieur: 1 },
  });
  assert.equal(response.statusCode, 400);
  assert.equal(ecritures, 0);
});

test('API football : modifie la programmation uniquement avant la soumission du score', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let auditEvent;
  let update;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    update = { sql, params };
    return { rows: [{ id: matchId, journee: 3, date_prevue: '2026-12-10T18:00:00.000Z', lieu: 'Stade municipal', statut: 'planifie' }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  // Le hook d'audit est remplacé par le harnais commun ; l'assertion porte sur le verrou SQL.
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/${footballId}/football/matchs/${matchId}`,
    payload: { journee: 3, date_prevue: '2026-12-10T18:00:00.000Z', lieu: 'Stade municipal' },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statut, 'planifie');
  assert.match(update.sql, /statut = 'planifie'/);
  assert.deepEqual(update.params, [matchId, footballId, 3, '2026-12-10T18:00:00.000Z', 'Stade municipal']);
});

test('API football : valide un score soumis et refuse une rencontre non soumise', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let update;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    update = { sql, params };
    return { rows: [{ id: matchId, score_domicile: 2, score_exterieur: 1, statut: 'valide' }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${footballId}/football/matchs/${matchId}/valider`,
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statut, 'valide');
  assert.match(update.sql, /statut = 'soumis'/);
  assert.deepEqual(update.params, [matchId, footballId, utilisateurAdmin.sub]);
});

test('API football : conteste un score soumis avec un motif obligatoire', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let update;
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    ecritures += 1;
    update = { sql, params };
    return { rows: [{ id: matchId, statut: 'conteste', motif_contestation: 'Score à vérifier' }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const invalide = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${footballId}/football/matchs/${matchId}/contester`,
    payload: { motif: 'non' },
  });
  assert.equal(invalide.statusCode, 400);
  assert.equal(ecritures, 0);

  const response = await app.inject({
    method: 'POST',
    url: `/admin/competitions/${footballId}/football/matchs/${matchId}/contester`,
    payload: { motif: 'Score à vérifier' },
  });
  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statut, 'conteste');
  assert.match(update.sql, /statut = 'soumis'/);
  assert.deepEqual(update.params, [matchId, footballId, 'Score à vérifier']);
});

test('API football : remplace la feuille de match après validation des joueurs actifs de la bonne équipe', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const operations = [];
  const joueurA = '99999999-9999-4999-8999-999999999991';
  const joueurB = '99999999-9999-4999-8999-999999999992';
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id, statut FROM competition_football_matchs')) {
      return { rows: [{ id: matchId, statut: 'planifie' }] };
    }
    if (sql.includes('SELECT id FROM competition_football_joueurs')) {
      return { rows: [{ id: joueurA }, { id: joueurB }] };
    }
    if (sql.startsWith('DELETE FROM competition_football_feuilles_match')) return { rows: [] };
    if (sql.includes('INSERT INTO competition_football_feuilles_match')) {
      return { rows: [{ id: joueurA }] };
    }
    throw new Error(`Écriture inattendue : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PUT',
    url: `/competitions/${footballId}/football/matchs/${matchId}/equipes/${equipeA}/feuille`,
    payload: { joueurs: [
      { joueur_id: joueurA, statut: 'titulaire' },
      { joueur_id: joueurB, statut: 'remplacant' },
    ] },
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().joueurs.length, 2);
  assert.ok(operations.some(({ sql }) => sql.startsWith('DELETE FROM competition_football_feuilles_match')));
  assert.equal(operations.filter(({ sql }) => sql.includes('INSERT INTO competition_football_feuilles_match')).length, 2);
  const selectionMatch = operations.find(({ sql }) => sql.includes('SELECT id, statut FROM competition_football_matchs'));
  assert.deepEqual(selectionMatch.params, [matchId, footballId, equipeA]);
});

test('API football : refuse une feuille contenant un joueur inactif ou appartenant à une autre équipe sans effacer la feuille existante', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const operations = [];
  const joueurA = '99999999-9999-4999-8999-999999999991';
  const joueurB = '99999999-9999-4999-8999-999999999992';
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id, statut FROM competition_football_matchs')) {
      return { rows: [{ id: matchId, statut: 'planifie' }] };
    }
    if (sql.includes('SELECT id FROM competition_football_joueurs')) return { rows: [{ id: joueurA }] };
    throw new Error(`Écriture inattendue : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PUT',
    url: `/competitions/${footballId}/football/matchs/${matchId}/equipes/${equipeA}/feuille`,
    payload: { joueurs: [
      { joueur_id: joueurA, statut: 'titulaire' },
      { joueur_id: joueurB, statut: 'remplacant' },
    ] },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /actif et appartenir à cette équipe/);
  assert.equal(operations.some(({ sql }) => sql.startsWith('DELETE FROM competition_football_feuilles_match')), false);
});

test('API football : verrouille la feuille de match dès que le résultat est soumis', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const operations = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id, statut FROM competition_football_matchs')) {
      return { rows: [{ id: matchId, statut: 'soumis' }] };
    }
    throw new Error(`Écriture inattendue : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PUT',
    url: `/competitions/${footballId}/football/matchs/${matchId}/equipes/${equipeA}/feuille`,
    payload: { joueurs: [] },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /verrouillée après la soumission/);
  assert.equal(operations.some(({ sql }) => sql.startsWith('DELETE FROM competition_football_feuilles_match')), false);
});

test('API football : retourne le calendrier complet trié par journée et date', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let requete;
  const matchs = [
    { id: matchId, journee: 1, equipe_domicile: 'Les Aigles', equipe_exterieur: 'Les Béliers', statut: 'planifie' },
  ];
  const q = async (sql, params) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    if (sql.includes('FROM competition_football_matchs m') && sql.includes('ORDER BY m.journee')) {
      requete = { sql, params };
      return { rows: matchs };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({ method: 'GET', url: `/competitions/${footballId}/football/matchs` });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), matchs);
  assert.deepEqual(requete.params, [footballId]);
  assert.match(requete.sql, /ORDER BY m\.journee, m\.date_prevue NULLS LAST/);
});

test('API football : expose les événements uniquement pour une rencontre de la compétition', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const evenements = [{ id: 'event-1', type: 'but', minute: 42, equipe: 'Les Aigles', joueur: 'Joueur A' }];
  const requetes = [];
  const q = async (sql, params) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    if (sql.includes('SELECT id FROM competition_football_matchs')) return { rows: [{ id: matchId }] };
    if (sql.includes('FROM competition_football_evenements ev')) return { rows: evenements };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/competitions/${footballId}/football/matchs/${matchId}/evenements`,
  });
  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), evenements);
  assert.ok(requetes.some(({ sql, params }) => sql.includes('SELECT id FROM competition_football_matchs')
    && params[0] === matchId && params[1] === footballId));
});

test('API football : enregistre un événement uniquement avec des joueurs inscrits sur la feuille', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const joueurA = '99999999-9999-4999-8999-999999999991';
  const joueurB = '99999999-9999-4999-8999-999999999992';
  const operations = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id FROM competition_football_matchs')) return { rows: [{ id: matchId }] };
    if (sql.includes('SELECT joueur_id FROM competition_football_feuilles_match')) {
      return { rows: [{ joueur_id: joueurA }, { joueur_id: joueurB }] };
    }
    if (sql.includes('INSERT INTO competition_football_evenements')) {
      return { rows: [{ id: 'event-1', type: 'remplacement', minute: 60, equipe_id: equipeA,
        joueur_id: joueurA, joueur_remplace_id: joueurB, detail: null }] };
    }
    throw new Error(`Requête inattendue dans la transaction : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs/${matchId}/evenements`,
    payload: { equipe_id: equipeA, type: 'remplacement', minute: 60, joueur_id: joueurA, joueur_remplace_id: joueurB },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.json().type, 'remplacement');
  assert.ok(operations.some(({ sql, params }) => sql.includes('FOR UPDATE')
    && params[0] === matchId && params[1] === footballId && params[2] === equipeA));
  assert.ok(operations.some(({ sql, params }) => sql.includes('FROM competition_football_feuilles_match')
    && params[3].length === 2));
});

test('API football : refuse un événement si un joueur ne figure pas sur la feuille de cette équipe', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const joueurA = '99999999-9999-4999-8999-999999999991';
  const joueurB = '99999999-9999-4999-8999-999999999992';
  const operations = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id FROM competition_football_matchs')) return { rows: [{ id: matchId }] };
    if (sql.includes('SELECT joueur_id FROM competition_football_feuilles_match')) return { rows: [] };
    throw new Error(`Écriture inattendue : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs/${matchId}/evenements`,
    payload: { equipe_id: equipeA, type: 'but', minute: 25, joueur_id: joueurB },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /doivent figurer sur la feuille de match/);
  assert.equal(operations.some(({ sql }) => sql.includes('INSERT INTO competition_football_evenements')), false);
});

test('API football : exige deux joueurs distincts pour un remplacement', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let transactions = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => { transactions++; return operation({ query: async () => ({ rows: [] }) }); };
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs/${matchId}/evenements`,
    payload: { equipe_id: equipeA, type: 'remplacement', joueur_id: '99999999-9999-4999-8999-999999999991',
      joueur_remplace_id: '99999999-9999-4999-8999-999999999991' },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /doivent être différents/);
  assert.equal(transactions, 0);
});

test('API football : retourne 404 si la modification du joueur ne met aucune ligne à jour', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const joueurId = '99999999-9999-4999-8999-999999999993';
  const operations = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.includes('SELECT id, membre_id FROM competition_football_joueurs')) {
      return { rows: [{ id: joueurId, membre_id: '99999999-9999-4999-8999-999999999994' }] };
    }
    if (sql.includes('SELECT 1 FROM competition_football_feuilles_match')) return { rows: [] };
    if (sql.includes('SELECT id FROM competition_football_joueurs')) return { rows: [] };
    if (sql.includes('UPDATE competition_football_joueurs')) return { rows: [] };
    throw new Error(`Requête inattendue dans la transaction : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/${footballId}/football/equipes/${equipeA}/joueurs/${joueurId}`,
    payload: { numero: 12, poste: 'Défenseur' },
  });

  assert.equal(response.statusCode, 404);
  assert.match(response.json().message, /Joueur introuvable dans cette compétition/);
  assert.equal(operations.some(({ sql }) => sql.includes('competition.audit')), false);
});

test('API football : convertit un conflit concurrent de numéro de maillot en HTTP 409', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const joueurId = '99999999-9999-4999-8999-999999999991';
  const requetes = [];
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql) => {
    requetes.push(sql);
    if (sql.includes('SELECT id, membre_id FROM competition_football_joueurs')) {
      return { rows: [{ id: joueurId, membre_id: '99999999-9999-4999-8999-999999999992' }] };
    }
    if (sql.includes('SELECT 1 FROM competition_football_feuilles_match')) return { rows: [] };
    if (sql.includes('SELECT id FROM competition_football_joueurs')) return { rows: [] };
    if (sql.includes('UPDATE competition_football_joueurs')) {
      throw Object.assign(new Error('duplicate key value violates unique constraint'), {
        code: '23505',
        constraint: 'ux_competition_football_numero_actif',
      });
    }
    throw new Error(`Requête inattendue dans la transaction : ${sql}`);
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'PATCH',
    url: `/competitions/${footballId}/football/equipes/${equipeA}/joueurs/${joueurId}`,
    payload: { numero: 12, poste: 'Défenseur' },
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /numéro de maillot est déjà utilisé/);
  assert.equal(requetes.some((sql) => sql.includes('UPDATE competition_football_joueurs')), true);
});

test('API football : convertit les conflits concurrents d’inscription en HTTP 409', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const membreId = '99999999-9999-4999-8999-999999999995';
  const conflits = [
    ['ux_competition_football_joueur_actif', /membre est déjà inscrit/],
    ['ux_competition_football_numero_actif', /numéro de maillot est déjà utilisé/],
  ];

  for (const [constraint, message] of conflits) {
    await t.test(constraint, async (st) => {
      const q = async (sql) => {
        if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
          return { rows: [{ id: footballId, discipline: 'football', statut: 'en_cours', delegation_id: delegationId }] };
        }
        if (sql.includes('SELECT id FROM competition_football_equipes')) return { rows: [{ id: equipeA }] };
        if (sql.includes('SELECT id FROM membres')) return { rows: [{ id: membreId }] };
        if (sql.includes('SELECT id FROM competition_football_joueurs')) return { rows: [] };
        throw new Error(`Requête inattendue : ${sql}`);
      };
      const tx = async (operation) => operation({ query: async (sql) => {
        if (sql.includes('INSERT INTO competition_football_joueurs')) {
          throw Object.assign(new Error('duplicate key value violates unique constraint'), {
            code: '23505',
            constraint,
          });
        }
        throw new Error(`Requête inattendue dans la transaction : ${sql}`);
      } });
      const app = creerApi(q, { tx, user: utilisateurAdmin });
      st.after(() => app.close());

      const response = await app.inject({
        method: 'POST',
        url: `/competitions/${footballId}/football/equipes/${equipeA}/joueurs`,
        payload: { membre_id: membreId, numero: 12, poste: 'Défenseur' },
      });

      assert.equal(response.statusCode, 409);
      assert.match(response.json().message, message);
    });
  }
});

test('API football : enregistre explicitement le mode récréatif à la création', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let insertion;
  const q = async (sql) => {
    if (sql.includes('SELECT id FROM competition_saisons')) return { rows: [{ id: saisonId }] };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({
    query: async (sql, params = []) => {
      insertion = { sql, params };
      return { rows: [{
        id: footballId,
        saison_id: saisonId,
        titre: 'Match amical',
        discipline: 'football',
        mode_football: 'recreatif',
        statut: 'ouverte',
      }] };
    },
  });
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Match amical',
      discipline: 'football',
      mode_football: 'recreatif',
      statut: 'ouverte',
      portee: 'structure',
    },
  });

  assert.equal(response.statusCode, 201);
  assert.equal(response.json().mode_football, 'recreatif');
  assert.match(insertion.sql, /mode_football/);
  assert.ok(insertion.params.includes('recreatif'));
});

test('API football : bloque l’homologation nationale d’une rencontre récréative', async (t) => {
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee')) {
      return { rows: [{
        id: footballId,
        discipline: 'football',
        mode_football: 'recreatif',
        statut: 'terminee',
        statut_homologation: 'non_soumise',
        saison_statut: 'ouverte',
      }] };
    }
    throw new Error(`Aucune autre requête ne doit être exécutée : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/soumettre-homologation`,
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /football récréatif/i);
});

test('API football récréatif : le gestionnaire confirme directement un score amical soumis', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let update;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: footballId, discipline: 'football', mode_football: 'recreatif',
        statut: 'en_cours', delegation_id: delegationId, saison_statut: 'ouverte',
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    update = { sql, params };
    return { rows: [{
      id: matchId, score_domicile: 2, score_exterieur: 2,
      statut: 'valide', valide_le: new Date().toISOString(),
    }] };
  } });
  const app = creerApi(q, { tx, user: utilisateurAdmin });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: `/competitions/${footballId}/football/matchs/${matchId}/confirmer-amical`,
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statut, 'valide');
  assert.match(update.sql, /statut = 'soumis'/);
  assert.deepEqual(update.params, [matchId, footballId, utilisateurAdmin.sub]);
});

test('API football récréatif : refuse la validation administrative des scores', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  let ecritures = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: footballId, discipline: 'football', mode_football: 'recreatif',
        statut: 'en_cours', delegation_id: delegationId, saison_statut: 'ouverte',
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
    method: 'POST',
    url: `/admin/competitions/${footballId}/football/matchs/${matchId}/valider`,
  });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /rencontres récréatives/i);
  assert.equal(ecritures, 0);
});

test('API Camp National : refuse une finale de football en mode récréatif', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const evenementId = '99999999-9999-4999-8999-999999999997';
  let transactions = 0;
  const q = async (sql) => {
    if (sql.includes('SELECT id FROM competition_saisons')) return { rows: [{ id: saisonId }] };
    if (sql.includes('SELECT id, etablissement_id, est_kairos FROM evenements')) {
      return { rows: [{ id: evenementId, etablissement_id: null, est_kairos: true }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => {
    transactions += 1;
    return operation({ query: async () => ({ rows: [] }) });
  };
  const app = creerApi(q, { user: utilisateurAdmin, tx });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'POST',
    url: '/competitions',
    payload: {
      saison_id: saisonId,
      titre: 'Finale football Kairos',
      discipline: 'football',
      mode_football: 'recreatif',
      portee: 'activite',
      evenement_id: evenementId,
      statut: 'ouverte',
    },
  });

  assert.equal(response.statusCode, 400);
  assert.match(response.json().message, /finale de football du Camp National/i);
  assert.equal(transactions, 0);
});

test('API football : les statistiques individuelles ne comptent que les rencontres validées', { skip: 'Football retiré le 11 déc. 2026, routes non enregistrées.' }, async (t) => {
  const requetes = [];
  const joueurId = '99999999-9999-4999-8999-999999999994';
  const q = async (sql, params = []) => {
    requetes.push({ sql, params });
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: [{
        id: footballId, discipline: 'football', mode_football: 'competitif',
        statut: 'en_cours', delegation_id: delegationId, saison_statut: 'ouverte',
      }] };
    }
    if (sql.includes('FROM competition_football_joueurs j') &&
        sql.includes('JOIN competition_football_equipes e')) {
      return { rows: [{
        id: joueurId, equipe_id: '99999999-9999-4999-8999-999999999995',
        equipe: 'Équipe test', joueur: 'Joueur test',
      }] };
    }
    if (sql.includes('count(DISTINCT f.match_id)')) {
      return { rows: [{
        feuilles_validees: 3, buts: 2, cartons_jaunes: 1,
        cartons_rouges: 0, entrees: 1, sorties: 1,
      }] };
    }
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const app = creerApi(q, { user: utilisateurMembre });
  t.after(() => app.close());

  const response = await app.inject({
    method: 'GET',
    url: `/competitions/${footballId}/football/joueurs/${joueurId}/statistiques`,
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.json().statistiques.buts, 2);
  assert.equal(response.json().statistiques.feuilles_validees, 3);
  const requeteStats = requetes.find((r) => r.sql.includes('count(DISTINCT f.match_id)'));
  assert.match(requeteStats.sql, /mf\.statut = 'valide'/);
  assert.deepEqual(requeteStats.params, [footballId, joueurId]);
});

test('API saisons : refuse l’archivage avec des rencontres football non résolues', async (t) => {
  const tx = async (operation) => operation({
    query: async (sql) => {
      if (sql.includes('SELECT id, nom, statut FROM competition_saisons')) {
        return { rows: [{ id: saisonId, nom: 'Saison 2027', statut: 'cloturee' }] };
      }
      if (sql.includes('count(*) FILTER')) {
        return { rows: [{ competitions_non_terminees: 0, homologations_en_attente: 0, matchs_football_non_resolus: 2 }] };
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
  assert.match(response.json().message, /rencontres de football.*pas encore validées/i);
});

function creerApiSuppression({ competition, tentatives = false, matchs = false, exigerNomination, operations }) {
  const q = async (sql) => {
    if (sql.includes('SELECT c.id, c.portee, c.etablissement_id, c.evenement_id, c.delegation_id')) {
      return { rows: competition ? [competition] : [] };
    }
    if (sql.includes('SELECT 1 FROM competition_quiz_tentatives')) return { rows: tentatives ? [{ '?column?': 1 }] : [] };
    if (sql.includes('SELECT 1 FROM competition_football_matchs')) return { rows: matchs ? [{ '?column?': 1 }] : [] };
    throw new Error(`Requête inattendue : ${sql}`);
  };
  const tx = async (operation) => operation({ query: async (sql, params) => {
    operations.push({ sql, params });
    if (sql.startsWith('DELETE FROM competitions ')) return { rows: [{ id: competition.id }] };
    if (sql.startsWith('DELETE FROM ')) return { rows: [] };
    throw new Error(`Écriture inattendue : ${sql}`);
  } });
  return creerApi(q, { tx, user: utilisateurAdmin, ...(exigerNomination ? { exigerNomination } : {}) });
}

const brouillonQuiz = {
  id: quizId, discipline: 'quiz_biblique', statut: 'brouillon',
  statut_homologation: 'non_soumise', saison_statut: 'ouverte',
  delegation_id: null, etablissement_id: null, evenement_id: null,
};

const ordreSuppressionsEnfants = [
  'competition_football_feuilles_match',
  'competition_football_evenements',
  'competition_football_matchs',
  'competition_football_joueurs',
  'competition_football_equipes',
  'competition_quiz_questions',
  'competition_quiz_contestations',
  'competition_quiz_tentatives',
  'competition_inscriptions',
  'competition_homologations',
  'competition_journal',
  'competition_qualifications',
];

test('API compétitions : supprime un brouillon vide avec ses enfants et retourne supprimee', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: brouillonQuiz, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 200);
  assert.deepEqual(response.json(), { id: quizId, supprimee: true });
  const suppressions = operations
    .filter(({ sql }) => sql.startsWith('DELETE FROM '))
    .map(({ sql }) => sql.match(/^DELETE FROM (\w+)/)[1]);
  assert.deepEqual(suppressions, [...ordreSuppressionsEnfants, 'competitions']);
  const suppressionCompetition = operations.find(({ sql }) => sql.startsWith('DELETE FROM competitions '));
  assert.deepEqual(suppressionCompetition.params, [quizId, 'brouillon']);
});

test('API compétitions : refuse la suppression d’un brouillon avec une tentative de quiz', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: brouillonQuiz, tentatives: true, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /tentatives de quiz/);
  assert.equal(operations.length, 0);
});

test('API compétitions : refuse la suppression d’un brouillon avec une rencontre de football', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: brouillonQuiz, matchs: true, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /rencontres de football/);
  assert.equal(operations.length, 0);
});

test('API compétitions : refuse la suppression d’une compétition ouverte', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: { ...brouillonQuiz, statut: 'ouverte' }, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /brouillon/);
  assert.equal(operations.length, 0);
});

test('API compétitions : refuse la suppression d’un brouillon en attente d’homologation', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: { ...brouillonQuiz, statut_homologation: 'en_attente' }, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 409);
  assert.match(response.json().message, /homologation/);
  assert.equal(operations.length, 0);
});

test('API compétitions : refuse la suppression sans le périmètre competitions.modifier', async (t) => {
  const operations = [];
  const refuser = async () => {
    const erreur = new Error('Cette nomination ne permet pas cette action.');
    erreur.statusCode = 403;
    throw erreur;
  };
  const app = creerApiSuppression({ competition: brouillonQuiz, exigerNomination: refuser, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 403);
  assert.equal(operations.length, 0);
});

test('API compétitions : retourne 404 pour une compétition inconnue', async (t) => {
  const operations = [];
  const app = creerApiSuppression({ competition: null, operations });
  t.after(() => app.close());

  const response = await app.inject({ method: 'DELETE', url: `/competitions/${quizId}` });

  assert.equal(response.statusCode, 404);
  assert.match(response.json().message, /introuvable/);
  assert.equal(operations.length, 0);
});
