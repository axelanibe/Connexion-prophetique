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
  } finally {
    await client.query('RESET search_path').catch(() => {});
    await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`).catch(() => {});
    await client.end();
  }
});
