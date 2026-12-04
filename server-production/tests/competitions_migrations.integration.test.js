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
  path.join(dossier, '..', 'migrations', '20261205_competitions_phases_saison.sql'),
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

  } finally {
    await client.query('RESET search_path').catch(() => {});
    await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`).catch(() => {});
    await client.end();
  }
});
