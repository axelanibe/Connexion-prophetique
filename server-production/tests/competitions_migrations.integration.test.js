import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const { Client } = pg;
const dossier = path.dirname(fileURLToPath(import.meta.url));
const migrations = [
  path.join(dossier, '..', 'migrations', '20261202_jeux_competitions.sql'),
  path.join(dossier, '..', 'migrations', '20261203_competitions_delegations.sql'),
  path.join(dossier, '..', 'migrations', '20261204_competitions_football.sql'),
  path.join(dossier, '..', 'migrations', '20261205_competitions_phases_saison.sql'),
  path.join(dossier, '..', 'migrations', '20261206_competitions_football_modes.sql'),
  path.join(dossier, '..', 'migrations', '20261206_jeux_matchs.sql'),
  path.join(dossier, '..', 'migrations', '20261206_jeux_camp_questionnaires.sql'),
  path.join(dossier, '..', 'migrations', '20261207_competitions_quiz_review.sql'),
  path.join(dossier, '..', 'migrations', '20261208_competitions_football_recreatif_classement.sql'),
  path.join(dossier, '..', 'migrations', '20261208_competitions_qualifications.sql'),
];

test('Migrations Jeux & Compétitions : application, rejeu et intégrité PostgreSQL', {
  // En CI (REQUIRE_TEST_DB=1), l'absence de base fait tourner le test,
  // qui échoue sur la connexion, au lieu de passer silencieusement.
  skip: !process.env.TEST_DATABASE_URL && process.env.REQUIRE_TEST_DB !== '1',
}, async () => {
  const client = new Client({ connectionString: process.env.TEST_DATABASE_URL });
  const schema = `jc_test_${randomUUID().replaceAll('-', '')}`;
  await client.connect();
  try {
    await client.query(`CREATE SCHEMA "${schema}"`);
    await client.query(`SET search_path TO "${schema}"`);
    await client.query(`
      CREATE TABLE utilisateurs (id uuid PRIMARY KEY);
      CREATE TABLE membres (id uuid PRIMARY KEY);
      CREATE TABLE etablissements (id uuid PRIMARY KEY);
      CREATE TABLE evenements (id uuid PRIMARY KEY);
      CREATE TABLE fonctions_admin (
        code text PRIMARY KEY,
        libelle text NOT NULL,
        description text NOT NULL,
        droits jsonb NOT NULL,
        permissions jsonb NOT NULL,
        ordre integer NOT NULL
      );
    `);

    for (const migration of migrations) {
      const sql = await fs.readFile(migration, 'utf8');
      await client.query(sql);
      await client.query(sql);
    }

    const tables = (await client.query(`
      SELECT count(*)::int AS total
      FROM information_schema.tables
      WHERE table_schema = $1 AND table_type = 'BASE TABLE'
    `, [schema])).rows[0].total;
    assert.ok(tables >= 10, 'les tables métier sont créées');

    const quizReviewSchema = (await client.query(
      `SELECT
         (SELECT count(*) FROM information_schema.columns
          WHERE table_schema = $1 AND table_name = 'competition_quiz_tentatives' AND column_name = 'reponses')::int AS reponses,
         (SELECT count(*) FROM information_schema.tables
          WHERE table_schema = $1 AND table_name = 'competition_quiz_contestations')::int AS contestations`,
      [schema],
    )).rows[0];
    assert.equal(quizReviewSchema.reponses, 1, 'les réponses soumises sont conservées');
    assert.equal(quizReviewSchema.contestations, 1, 'le registre des contestations est créé');

    const footballTables = (await client.query(
      `SELECT table_name FROM information_schema.tables
       WHERE table_schema = $1 AND table_name = ANY($2::text[])`,
      [schema, [
        'competition_football_equipes',
        'competition_football_joueurs',
        'competition_football_matchs',
        'competition_football_feuilles_match',
        'competition_football_evenements',
      ]],
    )).rows.map((row) => row.table_name);
    assert.equal(footballTables.length, 5, 'les cinq tables football sont installées');

    const saison = (await client.query(
      "INSERT INTO competition_saisons (nom, date_debut, date_fin) VALUES ('Saison test football', '2026-01-01', '2026-12-31') RETURNING id",
    )).rows[0].id;
    const modeColonne = (await client.query(
      "SELECT column_name FROM information_schema.columns WHERE table_schema = $1 AND table_name = 'competitions' AND column_name = 'mode_football'",
      [schema],
    )).rows[0];
    assert.ok(modeColonne, 'le mode football est ajouté au schéma');

    const competition = (await client.query(
      "INSERT INTO competitions (saison_id, titre, discipline, mode_football, statut) VALUES ($1, 'Tournoi test', 'football', 'competitif', 'ouverte') RETURNING id",
      [saison],
    )).rows[0].id;
    await assert.rejects(
      client.query(
        "INSERT INTO competitions (saison_id, titre, discipline, statut) VALUES ($1, 'Football sans mode', 'football', 'ouverte')",
        [saison],
      ),
      /ck_competitions_mode_football/,
      'toute épreuve football doit déclarer son mode',
    );

    const recreatif = (await client.query(
      "INSERT INTO competitions (saison_id, titre, discipline, mode_football, statut) VALUES ($1, 'Rencontre amicale', 'football', 'recreatif', 'ouverte') RETURNING id",
      [saison],
    )).rows[0].id;
    await assert.rejects(
      client.query(
        "UPDATE competitions SET statut_homologation = 'homologuee' WHERE id = $1",
        [recreatif],
      ),
      /ck_competitions_football_recreatif_non_homologable/,
      'une rencontre récréative ne peut jamais être homologuée ni intégrée au palmarès national',
    );
    await assert.rejects(
      client.query(
        'UPDATE competitions SET compte_classement_national = true WHERE id = $1',
        [recreatif],
      ),
      /ck_competitions_football_recreatif_non_homologable/,
      'une rencontre récréative ne peut pas compter au palmarès national',
    );

    const equipeA = (await client.query(
      "INSERT INTO competition_football_equipes (competition_id, nom, code) VALUES ($1, 'Équipe A', 'EQA') RETURNING id",
      [competition],
    )).rows[0].id;
    const equipeB = (await client.query(
      "INSERT INTO competition_football_equipes (competition_id, nom, code) VALUES ($1, 'Équipe B', 'EQB') RETURNING id",
      [competition],
    )).rows[0].id;
    const joueurA = randomUUID();
    const joueurB = randomUUID();
    await client.query('INSERT INTO membres (id) VALUES ($1), ($2)', [joueurA, joueurB]);
    const inscriptionA = (await client.query(
      "INSERT INTO competition_football_joueurs (competition_id, equipe_id, membre_id, numero) VALUES ($1, $2, $3, 10) RETURNING id",
      [competition, equipeA, joueurA],
    )).rows[0].id;
    await client.query(
      "INSERT INTO competition_football_joueurs (competition_id, equipe_id, membre_id, numero) VALUES ($1, $2, $3, 9)",
      [competition, equipeB, joueurB],
    );
    await assert.rejects(
      client.query(
        "INSERT INTO competition_football_joueurs (competition_id, equipe_id, membre_id, numero) VALUES ($1, $2, $3, 11)",
        [competition, equipeB, joueurA],
      ),
      /ux_competition_football_joueur_actif/,
      'un membre ne peut être actif dans deux équipes de la même compétition',
    );
    const match = (await client.query(
      "INSERT INTO competition_football_matchs (competition_id, equipe_domicile_id, equipe_exterieur_id) VALUES ($1, $2, $3) RETURNING id",
      [competition, equipeA, equipeB],
    )).rows[0].id;
    await client.query(
      "INSERT INTO competition_football_feuilles_match (match_id, competition_id, equipe_id, joueur_id, statut) VALUES ($1, $2, $3, $4, 'titulaire')",
      [match, competition, equipeA, inscriptionA],
    );
    await assert.rejects(
      client.query(
        "INSERT INTO competition_football_matchs (competition_id, equipe_domicile_id, equipe_exterieur_id) VALUES ($1, $2, $2)",
        [competition, equipeA],
      ),
      /ck_competition_football_equipes_distinctes/,
      'une équipe ne peut pas jouer contre elle-même',
    );

    const qualifications = (await client.query(
      `SELECT
         (SELECT count(*) FROM information_schema.tables
          WHERE table_schema = $1 AND table_name = 'competition_qualifications')::int AS table_exists,
         (SELECT count(*) FROM information_schema.columns
          WHERE table_schema = $1 AND table_name = 'competition_qualifications'
            AND column_name IN ('decision', 'motif', 'decide_par', 'decide_le'))::int AS decision_fields,
         (SELECT count(*) FROM pg_constraint
          WHERE conrelid = format('%I.%I', $1, 'competition_qualifications')::regclass
            AND conname IN (
              'fk_competition_qualification_saison_competition',
              'fk_competition_qualification_equipe_competition'
            ))::int AS reference_constraints`,
      [schema],
    )).rows[0];
    assert.equal(qualifications.table_exists, 1, 'le registre des qualifications est créé');
    assert.equal(qualifications.decision_fields, 4, 'les décisions sont motivées et horodatées');
    assert.equal(qualifications.reference_constraints, 2,
     'les références empêchent de lier une décision à une autre saison ou compétition');

    const matchs = (await client.query(
      `SELECT
         (SELECT count(*) FROM information_schema.tables
          WHERE table_schema = $1 AND table_name = 'competition_matchs')::int AS table_exists,
         (SELECT count(*) FROM pg_constraint
          WHERE conrelid = format('%I.%I', $1, 'competition_matchs')::regclass
            AND conname IN (
              'ck_competition_match_joueurs_distincts',
              'ck_competition_match_questions',
              'ck_competition_match_gagnant'
            ))::int AS regles,
         (SELECT count(*) FROM pg_indexes
          WHERE schemaname = $1 AND tablename = 'competition_matchs'
            AND indexname = 'ux_competition_match_actif')::int AS index_actif`,
      [schema],
    )).rows[0];
    assert.equal(matchs.table_exists, 1, 'la table des matchs est créée');
    assert.equal(matchs.regles, 3, 'les règles du match sont en place');
    assert.equal(matchs.index_actif, 1, 'une seule rencontre active entre deux membres');
    const joueurA2 = randomUUID();
    const joueurB2 = randomUUID();
    await client.query('INSERT INTO membres (id) VALUES ($1), ($2)', [joueurA2, joueurB2]);
    await assert.rejects(
      client.query(
        "INSERT INTO competition_matchs (defiant_id, defie_id, questions) VALUES ($1, $1, '[0,1,2,3,4,5,6,7,8,9]')",
        [joueurA2],
      ),
      /ck_competition_match_joueurs_distincts/,
      'on ne se défie pas soi-même',
    );
    await assert.rejects(
      client.query(
        "INSERT INTO competition_matchs (defiant_id, defie_id, questions) VALUES ($1, $2, '[0,1,2]')",
        [joueurA2, joueurB2],
      ),
      /ck_competition_match_questions/,
      'un match compte 10 questions',
    );
    const defi = (await client.query(
      "INSERT INTO competition_matchs (defiant_id, defie_id, questions) VALUES ($1, $2, '[0,1,2,3,4,5,6,7,8,9]') RETURNING id",
      [joueurA2, joueurB2],
    )).rows[0].id;
    await assert.rejects(
      client.query(
        "INSERT INTO competition_matchs (defiant_id, defie_id, questions) VALUES ($1, $2, '[0,1,2,3,4,5,6,7,8,9]')",
        [joueurB2, joueurA2],
      ),
      /ux_competition_match_actif/,
      'une seule rencontre active entre deux membres, dans les deux sens',
    );
    await client.query(
      "UPDATE competition_matchs SET statut = 'termine', gagnant_id = $2 WHERE id = $1",
      [defi, joueurA2],
    );
    const apres = (await client.query(
      "INSERT INTO competition_matchs (defiant_id, defie_id, questions) VALUES ($1, $2, '[0,1,2,3,4,5,6,7,8,9]') RETURNING id",
      [joueurB2, joueurA2],
    )).rows[0].id;
    assert.ok(apres, 'un nouveau défi est possible une fois le match terminé');

    const campQuestionnaires = (await client.query(
      `SELECT
         (SELECT count(*) FROM information_schema.tables
          WHERE table_schema = $1 AND table_name = 'camp_questionnaires')::int AS table_exists,
         (SELECT count(*) FROM pg_constraint
          WHERE conrelid = format('%I.%I', $1, 'camp_questionnaires')::regclass
            AND conname = 'camp_questionnaires_evenement_id_type_reference_key')::int AS unicite`,
      [schema],
    )).rows[0];
    assert.equal(campQuestionnaires.table_exists, 1, 'la table des questionnaires du camp est créée');
    assert.equal(campQuestionnaires.unicite, 1, 'un questionnaire n’est ajouté qu’une fois par camp');
    const evenement = (await client.query(
      "INSERT INTO evenements (id) VALUES (gen_random_uuid()) RETURNING id",
    )).rows[0].id;
    await client.query(
      "INSERT INTO camp_questionnaires (evenement_id, type, reference) VALUES ($1, 'personnage', 'Moïse')",
      [evenement],
    );
    await assert.rejects(
      client.query(
        "INSERT INTO camp_questionnaires (evenement_id, type, reference) VALUES ($1, 'personnage', 'Moïse')",
        [evenement],
      ),
      /camp_questionnaires_evenement_id_type_reference_key/,
      'le même questionnaire ne se répète pas pour un camp',
    );

  } finally {
    await client.query('RESET search_path').catch(() => {});
    await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`).catch(() => {});
    await client.end();
  }
});
