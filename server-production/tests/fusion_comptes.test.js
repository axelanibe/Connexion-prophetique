// Tests de la fusion de comptes, lot C comptes, 12 déc.
// 2026 : décision pure, masques, plan de réassignation,
// transaction complète contre un faux client pg, et
// branchements dans server.js, réponse générique, limites,
// prévention des doublons à l'inscription, ajout d'e-mail
// ouvert au visiteur et à l'ancien compte.
//
// Lancer :  node --test tests/fusion_comptes.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  DUREE_CODE_FUSION_MINUTES,
  MIGRATIONS_FUSION_COMPTES,
  TENTATIVES_CODE_FUSION_MAX,
  compterDonneesCompte,
  decisionFusion,
  fusionnerComptes,
  masquerEmail,
  masquerTelephone,
  planReassignation,
} from '../src/fusion_comptes.js';

const dossier = path.dirname(fileURLToPath(import.meta.url));
const serveur = fs.readFileSync(path.join(dossier, '..', 'server.js'), 'utf8');

const DEMANDEUR = {
  id: '11111111-1111-4111-8111-111111111111',
  email: 'jean@test.ci',
  telephone: null,
  nom_complet: 'JEAN TESTEUR',
  mot_de_passe_hash: 'hash-demandeur',
  role: 'visiteur',
  actif: true,
  supprime_le: null,
  email_verifie: true,
  google_sub: 'google-jean',
};
const ANCIEN = {
  id: '22222222-2222-4222-8222-222222222222',
  email: null,
  telephone: '+2250749369433',
  nom_complet: 'JEAN TESTEUR',
  mot_de_passe_hash: 'hash-ancien',
  role: 'membre',
  actif: true,
  supprime_le: null,
  email_verifie: true,
  google_sub: null,
};

test('décision : ancien sans e-mail vers compte e-mail vérifié', () => {
  assert.equal(decisionFusion({ demandeur: DEMANDEUR, ancien: ANCIEN }).ok, true);
});

test('décision : refus nets, même compte, e-mail non vérifié, admin, ancien avec e-mail', () => {
  assert.equal(
    decisionFusion({ demandeur: DEMANDEUR, ancien: DEMANDEUR }).ok,
    false,
  );
  assert.equal(
    decisionFusion({
      demandeur: { ...DEMANDEUR, email_verifie: false },
      ancien: ANCIEN,
    }).refus.statut,
    422,
  );
  assert.equal(
    decisionFusion({
      demandeur: DEMANDEUR,
      ancien: { ...ANCIEN, role: 'admin_general' },
    }).refus.statut,
    403,
  );
  assert.equal(
    decisionFusion({
      demandeur: { ...DEMANDEUR, role: 'admin_etablissement' },
      ancien: ANCIEN,
    }).refus.statut,
    403,
  );
  assert.equal(
    decisionFusion({
      demandeur: DEMANDEUR,
      ancien: { ...ANCIEN, email: 'autre@test.ci' },
    }).refus.statut,
    409,
  );
  assert.equal(
    decisionFusion({
      demandeur: DEMANDEUR,
      ancien: { ...ANCIEN, actif: false },
    }).ok,
    false,
  );
});

test('masques : ni numéro ni e-mail en clair à la comparaison', () => {
  assert.equal(masquerTelephone('+2250749369433'), '+225 ••• •• 33');
  assert.equal(masquerEmail('jean@test.ci'), 'j•••@test.ci');
  assert.equal(masquerTelephone(''), '•••');
  assert.equal(masquerEmail('pas-un-email'), '•••');
});

test('plan de réassignation : exclusions, composite écartée, doublons retirés', () => {
  const plan = planReassignation([
    { contrainte: 'a', table: 'paiements', colonne: 'membre_id', cible: 'membres' },
    { contrainte: 'b', table: 'journal_audit', colonne: 'utilisateur_id', cible: 'utilisateurs' },
    { contrainte: 'c', table: 'jetons_rafraichissement', colonne: 'utilisateur_id', cible: 'utilisateurs' },
    { contrainte: 'd', table: 'membres', colonne: 'utilisateur_id', cible: 'utilisateurs' },
    { contrainte: 'e', table: 'presences', colonne: 'membre_id', cible: 'membres' },
    { contrainte: 'e', table: 'presences', colonne: 'activite_id', cible: 'membres' },
    { contrainte: 'f', table: 'paiements', colonne: 'membre_id', cible: 'membres' },
    { contrainte: 'g', table: 'notification_tokens', colonne: 'utilisateur_id', cible: 'utilisateurs' },
    { contrainte: 'h', table: 'table;drop', colonne: 'membre_id', cible: 'membres' },
  ]);
  assert.deepEqual(plan, [
    { table: 'notification_tokens', colonne: 'utilisateur_id', cible: 'utilisateurs' },
    { table: 'paiements', colonne: 'membre_id', cible: 'membres' },
  ]);
});

test('migration : code et jeton hachés, jamais en clair', () => {
  const sql = MIGRATIONS_FUSION_COMPTES.join('\n');
  assert.match(sql, /demandes_fusion_comptes/);
  assert.match(sql, /code_hash text NOT NULL/);
  assert.match(sql, /confirmation_hash char\(64\)/);
  assert.equal(DUREE_CODE_FUSION_MINUTES, 10);
  assert.equal(TENTATIVES_CODE_FUSION_MAX, 5);
});

test('compteurs de comparaison : table absente compte zéro', async () => {
  const faux = {
    async query(sql, params) {
      if (sql.includes('information_schema.tables')) {
        return { rows: [{ table_name: 'paiements' }, { table_name: 'jeux_progression' }] };
      }
      if (sql.includes('FROM paiements')) return { rows: [{ n: 3 }] };
      if (sql.includes('FROM jeux_progression')) return { rows: [{ points: 120 }] };
      throw new Error(`requête inattendue : ${sql} ${params}`);
    },
  };
  const compteurs = await compterDonneesCompte(faux, 'membre-1');
  assert.equal(compteurs.paiements, 3);
  assert.equal(compteurs.points_jeux, 120);
  assert.equal(compteurs.favoris, 0);
  assert.deepEqual(await compterDonneesCompte(faux, null), {
    paiements: 0,
    cotisations: 0,
    presences: 0,
    favoris: 0,
    notes: 0,
    progression_cours: 0,
    points_jeux: 0,
  });
});

/// Faux client pg de la transaction de fusion : deux
/// fiches membres, paiements et présences déplacés, un
/// favori en doublon retiré, cotisation du même mois
/// additionnée, progression additionnée, demande doublon
/// retirée, audit avant suppression du doublon.
function fauxClientFusion() {
  const appels = [];
  let favorisVus = 0;
  const ficheDemandeur = {
    id: '33333333-3333-4333-8333-333333333333',
    utilisateur_id: DEMANDEUR.id,
    matricule: 'CP-JT-0002',
    nom_complet: 'JEAN TESTEUR',
  };
  const ficheAncien = {
    id: '44444444-4444-4444-8444-444444444444',
    utilisateur_id: ANCIEN.id,
    matricule: 'CP-JT-0001',
    nom_complet: 'JEAN TESTEUR',
  };
  const client = {
    appels,
    async query(sql, params = []) {
      appels.push({ sql, params });
      const s = sql.replace(/\s+/g, ' ').trim();
      if (s.startsWith('SELECT id, email, telephone')) {
        return { rows: [DEMANDEUR, ANCIEN] };
      }
      if (s.startsWith('SELECT * FROM membres')) {
        return { rows: [ficheDemandeur, ficheAncien] };
      }
      if (s.includes('to_regclass')) {
        return { rows: [{ t: params[0] === 'certificats' ? null : params[0] }] };
      }
      if (s.includes('set_config')) return { rows: [] };
      if (s.startsWith('UPDATE cotisations')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM cotisations')) return { rows: [], rowCount: 1 };
      if (s.startsWith('UPDATE jeux_progression')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM jeux_progression')) return { rows: [], rowCount: 1 };
      if (s.startsWith('SELECT * FROM demandes_adhesion')) {
        return {
          rows: [
            {
              id: 'demande-demandeur',
              utilisateur_id: DEMANDEUR.id,
              etablissement_id: 'etab-1',
              fonction: 'Membre',
              date_naissance: null,
              pays_residence: null,
            },
            {
              id: 'demande-ancien',
              utilisateur_id: ANCIEN.id,
              etablissement_id: null,
              fonction: '',
              date_naissance: null,
              pays_residence: null,
            },
          ],
        };
      }
      if (s.startsWith('UPDATE demandes_adhesion')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM demandes_adhesion')) return { rows: [], rowCount: 1 };
      if (s.includes('information_schema.table_constraints')) {
        return {
          rows: [
            { contrainte: 'a', table: 'paiements', colonne: 'membre_id', cible: 'membres' },
            { contrainte: 'b', table: 'presences', colonne: 'membre_id', cible: 'membres' },
            { contrainte: 'c', table: 'bible_favoris', colonne: 'membre_id', cible: 'membres' },
            { contrainte: 'd', table: 'bible_notes', colonne: 'membre_id', cible: 'membres' },
            { contrainte: 'e', table: 'journal_audit', colonne: 'utilisateur_id', cible: 'utilisateurs' },
            { contrainte: 'f', table: 'notification_tokens', colonne: 'utilisateur_id', cible: 'utilisateurs' },
            { contrainte: 'g', table: 'notification_tokens', colonne: 'membre_id', cible: 'membres' },
          ],
        };
      }
      if (s.startsWith('SELECT ctid')) {
        const table = s.match(/FROM (\w+)/)[1];
        const nombre = { paiements: 2, presences: 1, bible_favoris: 2, bible_notes: 1, notification_tokens: 1, mur_publications: 1 }[table] ?? 0;
        return { rows: Array.from({ length: nombre }, (_, i) => ({ ctid: `(${i},1)` })) };
      }
      if (s.startsWith('SAVEPOINT') || s.startsWith('RELEASE') || s.startsWith('ROLLBACK')) {
        return { rows: [] };
      }
      if (s.startsWith('UPDATE bible_favoris')) {
        favorisVus += 1;
        if (favorisVus === 2) {
          throw Object.assign(new Error('unique'), { code: '23505' });
        }
        return { rows: [], rowCount: 1 };
      }
      if (s.startsWith('UPDATE ') && s.includes('ctid')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM ') && s.includes('ctid')) return { rows: [], rowCount: 1 };
      if (s.includes('information_schema.columns')) {
        return {
          rows: [
            'etablissement_id', 'photo_id', 'photo_donnees', 'date_naissance',
            'pays_residence', 'ville', 'groupe_sanguin', 'annee_adhesion', 'fonction',
          ].map((column_name) => ({ column_name })),
        };
      }
      if (s.startsWith('UPDATE membres a SET')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM membres')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM jetons_rafraichissement')) return { rows: [], rowCount: 2 };
      if (s.startsWith('DELETE FROM codes_')) return { rows: [], rowCount: 0 };
      if (s.startsWith('DELETE FROM demandes_fusion_comptes')) return { rows: [], rowCount: 1 };
      if (s.includes('SET email = NULL')) return { rows: [], rowCount: 1 };
      if (s.startsWith('UPDATE utilisateurs SET email = $2')) {
        return {
          rows: [{
            id: ANCIEN.id,
            email: DEMANDEUR.email,
            telephone: ANCIEN.telephone,
            role: 'membre',
            etablissement_admin_id: null,
            fonction_admin: null,
          }],
          rowCount: 1,
        };
      }
      if (s.startsWith('INSERT INTO journal_audit')) return { rows: [], rowCount: 1 };
      if (s.startsWith('DELETE FROM utilisateurs')) return { rows: [], rowCount: 1 };
      throw new Error(`requête inattendue : ${s}`);
    },
  };
  return client;
}

test('transaction : un seul compte, matricule ancien, données réunies, audit', async () => {
  const client = fauxClientFusion();
  const sortie = await fusionnerComptes(client, {
    demandeurId: DEMANDEUR.id,
    ancienId: ANCIEN.id,
    ip: '127.0.0.1',
  });
  assert.equal(sortie.compte.id, ANCIEN.id);
  assert.equal(sortie.compte.email, DEMANDEUR.email);
  assert.equal(sortie.matricule, 'CP-JT-0001');
  // Paiements 2, présences 1, favori 1, note 1, jeton de
  // notification 2 colonnes, publication du mur 1.
  assert.equal(sortie.bilan.deplacees, 8);
  // Cotisation même mois, progression, demande, favori.
  assert.equal(sortie.bilan.doublonsRetires, 4);
  const textes = client.appels.map((a) => a.sql.replace(/\s+/g, ' '));
  const rang = (morceau) => textes.findIndex((t) => t.includes(morceau));
  // E-mail du doublon libéré avant de le poser sur l'ancien.
  assert.ok(rang('SET email = NULL') < rang('UPDATE utilisateurs SET email = $2'));
  // Audit écrit avant la suppression du doublon.
  assert.ok(rang('INSERT INTO journal_audit') < rang('DELETE FROM utilisateurs'));
  // Sessions révoquées avant la suppression.
  assert.ok(rang('DELETE FROM jetons_rafraichissement') < rang('DELETE FROM utilisateurs'));
  // Exception de figement posée en local de transaction.
  assert.ok(rang("set_config('cp.fusion_comptes'") >= 0);
  // L'audit ne porte ni e-mail ni numéro en clair.
  const audit = client.appels.find((a) => a.sql.includes('INSERT INTO journal_audit'));
  assert.equal(audit.params[1], 'compte.fusion');
  assert.ok(!audit.params[4].includes(DEMANDEUR.email));
  assert.ok(!audit.params[4].includes(ANCIEN.telephone));
});

test('routes : propriété, réponse générique, limites, code hors poussée', () => {
  for (const route of ['demander', 'verifier', 'confirmer']) {
    assert.match(serveur, new RegExp(`/moi/fusion-comptes/${route}`));
  }
  assert.match(serveur, /preHandler: compteG, \.\.\.limiteFusion\(5\)/);
  assert.match(serveur, /reponseGenerique/);
  // Le code part dans la cloche du compte ancien, la
  // poussée reste générique, sans le code.
  assert.match(serveur, /Votre code de fusion est \$\{code\}/);
  assert.match(serveur, /Un code de fusion vous attend dans l’application/);
  // Mot de passe redemandé à la confirmation.
  assert.match(serveur, /Mot de passe incorrect\./);
  // Jeton de confirmation haché, jamais en clair en base.
  assert.match(serveur, /confirmation_hash = \$2/);
  assert.match(serveur, /sha256\(b\.jeton_confirmation\)/);
});

test('prévention : inscription refusée si le numéro porte déjà un compte', () => {
  assert.match(serveur, /Un compte existe déjà avec ce numéro/);
  assert.match(serveur, /phoneVariantsServer\(b\.telephone\)/);
  // Les deux formes du numéro ivoirien sont générées, avec
  // et sans 0, sinon la variante sans 0 créait un doublon.
  // Prouvé sur PostgreSQL réel le 12 déc. 2026.
  assert.match(serveur, /avecZero/);
  assert.match(serveur, /\[canonique, avecZero, affiche\]/);
});

test('fusion : contrainte contact respectée pendant la libération', () => {
  // ck_contact exige e-mail ou téléphone. Le doublon sans
  // téléphone reçoit un numéro tombe provisoire, supprimé
  // avec lui dans la transaction. Prouvé sur PostgreSQL
  // réel le 12 déc. 2026.
  const module_ = fs.readFileSync(new URL('../src/fusion_comptes.js', import.meta.url), 'utf8');
  assert.match(module_, /COALESCE\(telephone, 'fusion-' \|\| id::text\)/);
});

test('ajout d’e-mail et de numéro ouverts au compte visiteur et ancien', () => {
  assert.match(serveur, /app\.post\('\/moi\/email\/demander', \{ preHandler: compteG/);
  assert.match(serveur, /app\.post\('\/moi\/email\/confirmer', \{ preHandler: compteG/);
  assert.match(serveur, /app\.post\('\/moi\/telephone', \{ preHandler: compteG \}/);
});

test('déclencheurs : figement gardé, exception fusion seulement', () => {
  assert.match(serveur, /current_setting\('cp\.fusion_comptes', true\)/);
  assert.match(serveur, /Paiement % confirmé : modification interdite/);
  assert.match(serveur, /Un certificat émis est figé/);
});
