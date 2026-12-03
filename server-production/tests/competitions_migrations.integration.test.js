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
  path.join(dossier, '..', 'migrations', '20261207_competitions_quiz_review.sql'),
  path.join(dossier, '..', 'migrations', '20261208_competitions_qualifications.sql'),
];

test('Migrations Jeux & Compétitions : application, rejeu et intégrité PostgreSQL', {
  skip: !process.env.TEST_DATABASE_URL,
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

    const national = (await client.query(
      "INSERT INTO competition_delegations (code, nom, niveau) VALUES ('NAT', 'National', 'national') RETURNING id",
    )).rows[0].id;
    const regional = (await client.query(
      "INSERT INTO competition_delegations (code, nom, niveau, parent_id) VALUES ('REG', 'Régionale', 'regional', $1) RETURNING id",
      [national],
    )).rows[0].id;
    await client.query(
      "INSERT INTO competition_delegations (code, nom, niveau, parent_id) VALUES ('LOC', 'Locale', 'local', $1)",
      [regional],
    );

    await assert.rejects(
      client.query(
        "INSERT INTO competition_delegations (code, nom, niveau, parent_id) VALUES ('BAD', 'Parent incorrect', 'regional', $1)",
        [regional],
      ),
      /niveau national/,
    );

    const membre = randomUUID();
    await client.query('INSERT INTO membres (id) VALUES ($1)', [membre]);
    await client.query(
      'INSERT INTO competition_delegation_membres (delegation_id, membre_id) VALUES ($1, $2)',
      [regional, membre],
    );
    await assert.rejects(
      client.query(
        "INSERT INTO competition_delegation_membres (delegation_id, membre_id) VALUES ($1, $2)",
        [national, membre],
      ),
      /ux_competition_delegation_membre_actif/,
    );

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
        "UPDATE competitions SET statut_homologation = 'homologuee', compte_classement_national = false WHERE id = $1",
        [recreatif],
      ),
      /ck_competitions_football_recreatif_non_homologable/,
      'une rencontre récréative ne peut jamais être homologuée ni intégrée au palmarès national',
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
  } finally {
    await client.query('RESET search_path').catch(() => {});
    await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`).catch(() => {});
    await client.end();
  }
});
