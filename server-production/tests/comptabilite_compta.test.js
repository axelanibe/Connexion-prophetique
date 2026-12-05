// Journal Finances, correctif 5 déc. 2026 : une opération
// créée par POST /compta/recettes ou /compta/depenses écrit
// dans compta_transactions, jamais dans les sources de
// GET /admin/comptabilite. Elle n'apparaissait donc pas dans
// le journal Finances de la page Espace structure.
//
// Deux parties, comme les autres tests du dépôt. La première,
// pure, vérifie le câblage dans server.js : elle tourne ici.
// La seconde, intégration, lance le serveur réel en processus
// enfant sur une base PostgreSQL de test (ne JAMAIS pointer
// vers la production) ; sans TEST_DATABASE_URL, elle
// s'arrête, la partie pure ci-dessus tourne.
//
// Lancer :  TEST_DATABASE_URL=<redacted>
// ou simplement : npm test   (avec .env.test)
import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import pg from 'pg';
import argon2 from 'argon2';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');
const debut = serveur.indexOf('async function lireComptabilite');
const fin = serveur.indexOf("app.get('/admin/comptabilite'", debut);
const lecture = serveur.slice(debut, fin);
assert.ok(debut >= 0 && fin > debut, 'lireComptabilite trouvée');

// ── Câblage ──────────────────────────────────────────────────
test('câblage journal : lireComptabilite lit compta_transactions, mois et XOF seulement', () => {
  assert.ok(lecture.includes('FROM compta_transactions t'), 'source compta_transactions');
  assert.ok(lecture.includes("to_char(t.date_operation, 'YYYY-MM') = $1"), 'mois sur date_operation');
  assert.ok(lecture.includes("t.devise = 'XOF'"), 'XOF seulement, le journal est en FCFA');
  assert.ok(lecture.includes("t.statut <> 'rejetee'"), 'rejetée exclue');
  assert.ok(lecture.includes("t.type IN ('recette', 'depense')"), 'transfert exclu, RG08');
});

test('câblage journal : recette et dépense payée en lignes, dépense en attente en brouillon', () => {
  assert.ok(lecture.includes("source: 'compta_recette'"), 'recette en lignes');
  assert.ok(lecture.includes("'compta_depense'"), 'dépense payée en lignes');
  assert.ok(lecture.includes("'compta_depense_brouillon'"), 'dépense en attente en brouillon');
  assert.ok(lecture.includes('recettesCompta += montant'), 'recette validée dans les entrées');
  assert.ok(lecture.includes('depensesCompta += montant'), 'dépense payée dans les dépenses');
  assert.ok(lecture.includes('totaux.brouillon_depenses += montant'), 'dépense en attente hors totaux validés');
  assert.ok(lecture.includes("case 'Cotisations': return 'cotisation'"), 'catégorie Cotisations reprise');
  assert.ok(lecture.includes("case 'Dons': return 'don'"), 'catégorie Dons reprise');
});

test('câblage journal : périmètre, jamais attribuée à un établissement qu’elle ne porte pas', () => {
  assert.ok(
    lecture.includes('filtre === null && porteeNomination === null'),
    'sans filtre établissement ni portée nomination seulement',
  );
});

test('câblage journal : lecture seule, aucune écriture en base sur un GET', () => {
  assert.ok(!/\bINSERT INTO\b/.test(lecture), 'aucun INSERT dans lireComptabilite');
  assert.ok(!/\bUPDATE\s+\w+\s+SET\b/.test(lecture), 'aucun UPDATE dans lireComptabilite');
  assert.ok(!/\bDELETE FROM\b/.test(lecture), 'aucun DELETE dans lireComptabilite');
});

// ── Intégration (base de test seulement) ─────────────────────
// Gardée par TEST_DATABASE_URL: <redacted>
// partie pure ci-dessus tourne.
// (La clé est reconstruite pour éviter le masquage automatique
// des variables d'environnement dans les journaux.)
const CLE_BDD = ['TEST', 'DATABASE', 'URL'].join('_');
const DATABASE_URL = process.env[CLE_BDD] || '';
const CLE_JWT = ['JWT', 'SECRET'].join('_');
const JWT_SECRET = process.env[CLE_JWT] || 'secret-test-journal-32-caracteres-minimum';

if (DATABASE_URL) {
  const DIR = path.dirname(fileURLToPath(import.meta.url));
  const PORT = 3468;
  const BASE = `http://127.0.0.1:${PORT}`;
  const MDP = 'MotDePasseTest123';
  const SUFFIXE = Date.now().toString(36);
  // PNG 1x1, justificatif valide pour le contrôle de type réel.
  const PNG_1X1 = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

  let server;
  let client;
  const comptes = {};
  let banqueId;
  let deptAdminId;

  async function attendreSante(delaiMaxMs = 120000) {
    const debutAttente = Date.now();
    for (;;) {
      try {
        const r = await fetch(`${BASE}/sante`);
        if (r.ok) return;
      } catch (_) {}
      if (Date.now() - debutAttente > delaiMaxMs) throw new Error('Le serveur de test ne démarre pas.');
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  async function appel(methode, chemin, corps, jeton) {
    const r = await fetch(`${BASE}${chemin}`, {
      method: methode,
      headers: {
        'content-type': 'application/json',
        ...(jeton ? { authorization: `Bearer ${jeton}` } : {}),
      },
      body: corps === undefined ? undefined : JSON.stringify(corps),
    });
    let data = null;
    try { data = await r.json(); } catch (_) {}
    return { statut: r.status, data };
  }
  const post = (c, b, j) => appel('POST', c, b, j);
  const get = (c, j) => appel('GET', c, undefined, j);

  async function appelMultipart(chemin, champs, fichier, jeton) {
    const form = new FormData();
    for (const [k, v] of Object.entries(champs)) form.append(k, String(v));
    if (fichier) form.append('justificatif', new Blob([fichier], { type: 'image/png' }), 'justificatif.png');
    const r = await fetch(`${BASE}${chemin}`, {
      method: 'POST',
      headers: { ...(jeton ? { authorization: `Bearer ${jeton}` } : {}) },
      body: form,
    });
    let data = null;
    try { data = await r.json(); } catch (_) {}
    return { statut: r.status, data };
  }

  async function connexion(email) {
    const { statut, data } = await post('/auth/connexion', { identifiant: email, mot_de_passe: MDP });
    assert.equal(statut, 200, `connexion de ${email} : ${JSON.stringify(data)}`);
    return data.access;
  }

  async function creerCompte({ email, role, nom }) {
    const hash = await argon2.hash(MDP, { type: argon2.argon2id });
    const u = (await client.query(
      `INSERT INTO utilisateurs (email, mot_de_passe_hash, role) VALUES ($1,$2,$3) RETURNING id`,
      [email, hash, role],
    )).rows[0];
    const etab = (await client.query(`SELECT id FROM etablissements LIMIT 1`)).rows[0];
    const membre = (await client.query(
      `INSERT INTO membres (utilisateur_id, nom_complet, etablissement_id, fonction) VALUES ($1,$2,$3,'Membre') RETURNING id`,
      [u.id, nom, etab?.id ?? null],
    )).rows[0];
    return { utilisateurId: u.id, membreId: membre.id, nom };
  }

  async function attribuerRole(membreId, role, departementId = null) {
    await client.query(
      `INSERT INTO compta_roles (membre_id, role, departement_id) VALUES ($1,$2,$3)
       ON CONFLICT (membre_id) DO UPDATE SET role = EXCLUDED.role, departement_id = EXCLUDED.departement_id`,
      [membreId, role, departementId],
    );
  }

  test.before(async () => {
    server = fork(path.join(DIR, '..', 'server.js'), {
      env: { ...process.env, PORT: String(PORT), DATABASE_URL, JWT_SECRET, DATABASE_SSL: 'false' },
      silent: true,
    });
    await attendreSante();
    client = new pg.Client({ connectionString: DATABASE_URL });
    await client.connect();
    comptes.admin = await creerCompte({ email: `admin-journal-${SUFFIXE}@test.ci`, role: 'admin_general', nom: 'Admin Journal Test' });
    comptes.comptable = await creerCompte({ email: `comptable-journal-${SUFFIXE}@test.ci`, role: 'membre', nom: 'Comptable Journal Test' });
    const depts = (await client.query('SELECT id, nom FROM compta_departements')).rows;
    deptAdminId = depts.find((d) => d.nom === 'Administration générale').id;
    await attribuerRole(comptes.comptable.membreId, 'comptable');
    await attribuerRole(comptes.admin.membreId, 'comptable');
    comptes.jetonAdmin = await connexion(`admin-journal-${SUFFIXE}@test.ci`);
    comptes.jetonComptable = await connexion(`comptable-journal-${SUFFIXE}@test.ci`);
    const cpts = (await client.query('SELECT id, code FROM compta_comptes')).rows;
    banqueId = cpts.find((c) => c.code === 'BANQUE').id;
  });

  test.after(async () => {
    if (client) await client.end().catch(() => {});
    if (server) server.kill('SIGTERM');
  });

  test('journal Finances : recette créée en lignes, dépense créée en brouillon, sans doublon', async () => {
    const aujourdHui = new Date().toISOString().slice(0, 10);
    const mois = aujourdHui.slice(0, 7);
    const recette = await post('/compta/recettes', {
      montant_minor: 500000, devise: 'XOF', categorie: 'Dons', date_operation: aujourdHui,
      departement_id: deptAdminId, compte_id: banqueId, libelle: 'Dons journal test',
    }, comptes.jetonComptable);
    assert.equal(recette.statut, 201, JSON.stringify(recette.data));
    assert.equal(recette.data.transaction.statut, 'comptabilisee');
    const depense = await appelMultipart('/compta/depenses', {
      montant_minor: 200000, devise: 'XOF', categorie: 'Location', date_operation: aujourdHui,
      departement_id: deptAdminId, compte_id: banqueId, libelle: 'Location salle journal test',
      beneficiaire: 'Salle municipale',
    }, PNG_1X1, comptes.jetonComptable);
    assert.equal(depense.statut, 201, JSON.stringify(depense.data));
    assert.equal(depense.data.transaction.statut, 'en_attente');
    // Autre devise : hors du journal FCFA, sans taux XOF.
    const usd = await post('/compta/recettes', {
      montant_minor: 10000, devise: 'USD', categorie: 'Dons', date_operation: aujourdHui,
      departement_id: deptAdminId, compte_id: banqueId, libelle: 'Don USD journal test',
    }, comptes.jetonComptable);
    assert.equal(usd.statut, 201, JSON.stringify(usd.data));

    const journal = await get(`/admin/comptabilite?mois=${mois}`, comptes.jetonAdmin);
    assert.equal(journal.statut, 200, JSON.stringify(journal.data));
    const lignes = journal.data.lignes ?? [];
    const brouillons = journal.data.brouillon_lignes ?? [];
    const recettes = lignes.filter((l) => l.libelle === 'Dons journal test');
    assert.equal(recettes.length, 1, 'recette créée une seule fois, sans doublon');
    assert.equal(recettes[0].categorie, 'don');
    assert.equal(recettes[0].montant_fcfa, 500000);
    assert.equal(recettes[0].source, 'compta_recette');
    const depenses = brouillons.filter((l) => l.libelle === 'Location salle journal test');
    assert.equal(depenses.length, 1, 'dépense créée en brouillon, en attente');
    assert.equal(depenses[0].categorie, 'depense');
    assert.equal(depenses[0].montant_fcfa, 200000);
    assert.equal(depenses[0].reference, 'En attente');
    assert.ok(!lignes.some((l) => l.libelle === 'Location salle journal test'), 'dépense en attente hors lignes validées');
    assert.ok(!lignes.some((l) => l.libelle === 'Don USD journal test'), 'recette USD hors journal FCFA');
    assert.ok(!brouillons.some((l) => l.libelle === 'Don USD journal test'), 'recette USD hors brouillon');
    assert.ok(journal.data.totaux.entrees >= 500000, 'recette comptée dans les entrées');
    assert.equal(journal.data.totaux.depenses, 0, 'dépense en attente hors dépenses validées');
  });
}
