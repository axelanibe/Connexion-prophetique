// Fusion de comptes, lot C comptes, 12 déc. 2026.
//
// Cas visé : un ancien compte sans e-mail, identifié par son
// numéro, et un second compte créé plus tard avec un e-mail
// vérifié. La fusion garde l'ancien compte, son matricule et
// son numéro, il reçoit l'e-mail vérifié, le mot de passe et
// le lien Google éventuel du compte e-mail. Toutes les
// données du doublon sont réassignées dans la même
// transaction, puis le doublon est supprimé. Un seul compte
// reste, sans perte : paiements, cotisations, présences,
// favoris, notes et progression compris.
//
// Propriété prouvée des deux côtés avant toute fusion :
// session du compte e-mail, code à usage unique envoyé au
// compte ancien, comparaison montrée, mot de passe du
// compte e-mail redemandé à la confirmation. Les routes
// vivent dans server.js, ce module porte la décision pure,
// les compteurs de comparaison et la transaction de fusion,
// testables avec un faux client pg.

/// Durée de vie du code envoyé au compte ancien, en minutes.
export const DUREE_CODE_FUSION_MINUTES = 10;

/// Durée de vie du jeton de confirmation, en minutes. Il ne
/// naît qu'après le code vérifié et ne sert qu'une fois.
export const DUREE_CONFIRMATION_FUSION_MINUTES = 10;

/// Tentatives de code au plus, ensuite le code est brûlé.
export const TENTATIVES_CODE_FUSION_MAX = 5;

/// Demandes de code au plus par compte et par heure, pour
/// qu'un compte ne puisse pas inonder le compte d'un autre.
export const DEMANDES_FUSION_PAR_HEURE_MAX = 5;

/// Migration idempotente au démarrage. Le code et le jeton
/// de confirmation ne sont jamais gardés en clair : code
/// haché en Argon2id, jeton en empreinte sha256.
export const MIGRATIONS_FUSION_COMPTES = [
  `CREATE TABLE IF NOT EXISTS demandes_fusion_comptes (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    demandeur_utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
    ancien_utilisateur_id uuid NOT NULL REFERENCES utilisateurs(id) ON DELETE CASCADE,
    code_hash text NOT NULL,
    expire_le timestamptz NOT NULL,
    tentatives integer NOT NULL DEFAULT 0,
    etat text NOT NULL DEFAULT 'code_envoye'
      CHECK (etat IN ('code_envoye', 'code_verifie', 'terminee')),
    confirmation_hash char(64),
    confirmation_expire_le timestamptz,
    cree_le timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE INDEX IF NOT EXISTS ix_demandes_fusion_demandeur
     ON demandes_fusion_comptes (demandeur_utilisateur_id, cree_le DESC)`,
  `CREATE INDEX IF NOT EXISTS ix_demandes_fusion_ancien
     ON demandes_fusion_comptes (ancien_utilisateur_id, cree_le DESC)`,
];

/// Numéro masqué pour l'écran de comparaison : indicatif et
/// deux derniers chiffres seulement.
export function masquerTelephone(telephone) {
  const t = String(telephone ?? '').trim();
  if (t.length <= 4) return '•••';
  return `${t.slice(0, 4)} ••• •• ${t.slice(-2)}`;
}

/// E-mail masqué pour l'écran de comparaison : première
/// lettre et domaine seulement.
export function masquerEmail(email) {
  const e = String(email ?? '').trim();
  const arobase = e.indexOf('@');
  if (arobase <= 0) return '•••';
  return `${e[0]}•••${e.slice(arobase)}`;
}

const ROLES_FUSIONNABLES = ['visiteur', 'membre'];

/// Décision pure de fusion. Demandeur : le compte connecté,
/// avec e-mail vérifié. Ancien : le compte sans e-mail,
/// identifié par son numéro. Un rôle d'administration des
/// deux côtés refuse la fusion en libre service : la
/// structure tranche, jamais un privilège perdu ou gagné
/// par une fusion. Renvoie { ok: true } ou un refus motivé.
export function decisionFusion({ demandeur, ancien } = {}) {
  const refus = (statut, message) => ({ ok: false, refus: { statut, message } });
  if (!demandeur || !ancien) return refus(400, 'Comptes introuvables.');
  if (demandeur.id === ancien.id) {
    return refus(400, 'Ce numéro est déjà celui de votre compte.');
  }
  if (!demandeur.email || demandeur.email_verifie !== true) {
    return refus(
      422,
      'Ajoutez d’abord un e-mail vérifié à votre compte, dans les Paramètres.',
    );
  }
  if (demandeur.actif === false || ancien.actif === false || ancien.supprime_le) {
    return refus(409, 'Un des deux comptes est désactivé. Contactez la structure.');
  }
  if (!ROLES_FUSIONNABLES.includes(demandeur.role) || !ROLES_FUSIONNABLES.includes(ancien.role)) {
    return refus(
      403,
      'Un compte d’administration ne se fusionne pas ici. Contactez la structure.',
    );
  }
  if (ancien.email) {
    return refus(
      409,
      'Ce compte a déjà un e-mail. Connectez-vous avec cet e-mail, ou contactez la structure.',
    );
  }
  if (!ancien.telephone) {
    return refus(409, 'Ce compte n’a pas de numéro. Contactez la structure.');
  }
  return { ok: true, refus: null };
}

/// Tables jamais réassignées en bloc pendant la fusion :
/// audit en ajout seul, sessions et codes révoqués ou
/// effacés, fiche membre traitée à part, demande de fusion
/// elle-même effacée avec le doublon.
export const TABLES_SANS_REASSIGNATION = new Set([
  'journal_audit',
  'jetons_rafraichissement',
  'codes_verification_email',
  'codes_changement_email',
  'demandes_fusion_comptes',
  'membres',
]);

/// Colonnes membre sans clé étrangère dure, relevées dans
/// server.js : stories, prières de story, réponses audio,
/// témoignages et mur portent l'identifiant membre sans
/// contrainte. Sans cette liste, elles resteraient sur le
/// doublon supprimé.
export const COLONNES_MEMBRE_SANS_FK = [
  { table: 'stories', colonne: 'auteur_id' },
  { table: 'prieres_story', colonne: 'membre_id' },
  { table: 'reponses_story_audio', colonne: 'auteur_id' },
  { table: 'temoignages', colonne: 'auteur_id' },
  { table: 'temoignages', colonne: 'modere_par' },
  { table: 'mur_publications', colonne: 'auteur_id' },
];

const IDENTIFIANT_SQL = /^[a-z_][a-z0-9_]*$/;

/// Identifiant SQL sûr, ou null. Les noms viennent de
/// information_schema, jamais du client, le contrôle reste
/// strict avant toute interpolation.
export function identifiantSqlSur(nom) {
  return typeof nom === 'string' && IDENTIFIANT_SQL.test(nom) ? nom : null;
}

/// Plan de réassignation depuis les clés étrangères lues en
/// base : une entrée par colonne simple qui vise
/// utilisateurs ou membres, tables exclues retirées,
/// doublons retirés. Une clé composite est écartée, la
/// déplacer colonne par colonne la casserait.
export function planReassignation(lignesFk) {
  const parContrainte = new Map();
  for (const ligne of lignesFk ?? []) {
    const cle = ligne.contrainte;
    if (!parContrainte.has(cle)) parContrainte.set(cle, []);
    parContrainte.get(cle).push(ligne);
  }
  const plan = [];
  const vues = new Set();
  for (const lignes of parContrainte.values()) {
    if (lignes.length !== 1) continue;
    const { table, colonne, cible } = lignes[0];
    if (TABLES_SANS_REASSIGNATION.has(table)) continue;
    if (cible !== 'utilisateurs' && cible !== 'membres') continue;
    if (!identifiantSqlSur(table) || !identifiantSqlSur(colonne)) continue;
    const cle = `${table}.${colonne}`;
    if (vues.has(cle)) continue;
    vues.add(cle);
    plan.push({ table, colonne, cible });
  }
  return plan.sort((a, b) => a.table.localeCompare(b.table) || a.colonne.localeCompare(b.colonne));
}

const erreur = (statut, message) => Object.assign(new Error(message), { statusCode: statut });

/// Compteurs montrés à la comparaison, pour un compte :
/// paiements, cotisations, présences, favoris, notes,
/// progression. Une table absente compte zéro, la
/// comparaison ne casse jamais sur une base ancienne.
const COMPTEURS = [
  ['paiements', 'paiements'],
  ['cotisations', 'cotisations'],
  ['presences', 'presences'],
  ['presences_accueil', 'presences_accueil'],
  ['bible_favoris', 'favoris'],
  ['bible_notes', 'notes'],
  ['cours_bibliques_progression', 'progression_cours'],
];

export async function compterDonneesCompte(c, membreId) {
  const compteurs = {
    paiements: 0,
    cotisations: 0,
    presences: 0,
    favoris: 0,
    notes: 0,
    progression_cours: 0,
    points_jeux: 0,
  };
  if (!membreId) return compteurs;
  const existantes = new Set(
    (
      await c.query(
        `SELECT table_name FROM information_schema.tables
          WHERE table_schema = 'public' AND table_name = ANY($1::text[])`,
        [[...COMPTEURS.map(([t]) => t), 'jeux_progression']],
      )
    ).rows.map((r) => r.table_name),
  );
  for (const [table, cle] of COMPTEURS) {
    if (!existantes.has(table)) continue;
    const n = (
      await c.query(`SELECT count(*)::int AS n FROM ${table} WHERE membre_id = $1`, [membreId])
    ).rows[0].n;
    if (cle === 'presences_accueil') compteurs.presences += n;
    else compteurs[cle] = n;
  }
  if (existantes.has('jeux_progression')) {
    const ligne = (
      await c.query('SELECT points FROM jeux_progression WHERE membre_id = $1', [membreId])
    ).rows[0];
    compteurs.points_jeux = ligne?.points ?? 0;
  }
  return compteurs;
}

/// Réassigne les lignes d'une colonne, une par une. Un
/// conflit d'unicité ou de contrôle veut dire que le compte
/// gardé a déjà l'équivalent, favori, présence, suivi,
/// blocage de soi : la ligne du doublon part, comptée,
/// jamais la ligne gardée. Tout autre refus annule la
/// transaction entière, rien n'est à moitié fusionné.
async function reassignerColonne(c, { table, colonne }, sourceId, cibleId, bilan) {
  const lignes = (
    await c.query(`SELECT ctid::text AS ctid FROM ${table} WHERE ${colonne} = $1`, [sourceId])
  ).rows;
  for (const { ctid } of lignes) {
    await c.query('SAVEPOINT fusion_ligne');
    try {
      await c.query(`UPDATE ${table} SET ${colonne} = $1 WHERE ctid = $2::tid`, [cibleId, ctid]);
      await c.query('RELEASE SAVEPOINT fusion_ligne');
      bilan.deplacees += 1;
      bilan.parTable[table] = (bilan.parTable[table] ?? 0) + 1;
    } catch (e) {
      await c.query('ROLLBACK TO SAVEPOINT fusion_ligne');
      await c.query('RELEASE SAVEPOINT fusion_ligne');
      if (e.code !== '23505' && e.code !== '23514') throw e;
      await c.query(`DELETE FROM ${table} WHERE ctid = $1::tid`, [ctid]);
      bilan.doublonsRetires += 1;
    }
  }
}

async function tableExiste(c, table) {
  const ligne = (await c.query('SELECT to_regclass($1) AS t', [table])).rows[0];
  return ligne?.t != null;
}

/// Fusion transactionnelle. Le client c est celui de tx() :
/// tout réussit ou tout revient en arrière. Renvoie le
/// compte gardé, prêt pour issueTokens, et le bilan compté.
/// L'audit est écrit dans la transaction, avec les deux
/// identifiants et les compteurs, jamais un e-mail ni un
/// numéro en clair.
export async function fusionnerComptes(c, { demandeurId, ancienId, ip = null } = {}) {
  // Verrou des deux comptes, ordre stable par identifiant :
  // deux fusions simultanées ne se croisent jamais.
  const comptes = (
    await c.query(
      `SELECT id, email, telephone, nom_complet, mot_de_passe_hash, role,
              etablissement_admin_id, fonction_admin, actif, supprime_le,
              email_verifie, google_sub
         FROM utilisateurs WHERE id = ANY($1::uuid[]) ORDER BY id FOR UPDATE`,
      [[demandeurId, ancienId]],
    )
  ).rows;
  const demandeur = comptes.find((u) => u.id === demandeurId);
  const ancien = comptes.find((u) => u.id === ancienId);
  const decision = decisionFusion({ demandeur, ancien });
  if (!decision.ok) throw erreur(decision.refus.statut, decision.refus.message);
  if (demandeur.google_sub && ancien.google_sub && demandeur.google_sub !== ancien.google_sub) {
    throw erreur(409, 'Deux comptes Google différents sont liés. Contactez la structure.');
  }

  const fiches = (
    await c.query('SELECT * FROM membres WHERE utilisateur_id = ANY($1::uuid[]) FOR UPDATE', [
      [demandeurId, ancienId],
    ])
  ).rows;
  const ficheDemandeur = fiches.find((m) => m.utilisateur_id === demandeurId) ?? null;
  const ficheAncien = fiches.find((m) => m.utilisateur_id === ancienId) ?? null;

  // Certificat actif des deux côtés : un certificat émis ne
  // se supprime pas, la structure révoque d'abord celui du
  // doublon. Refus net, avant tout déplacement.
  if (ficheDemandeur && ficheAncien && (await tableExiste(c, 'certificats'))) {
    const actifs = (
      await c.query(
        `SELECT membre_id FROM certificats
          WHERE membre_id = ANY($1::uuid[]) AND revoque_le IS NULL`,
        [[ficheDemandeur.id, ficheAncien.id]],
      )
    ).rows;
    if (actifs.length > 1) {
      throw erreur(
        409,
        'Les deux comptes ont un certificat actif. Contactez la structure pour fusionner.',
      );
    }
  }

  // Exception contrôlée des déclencheurs de figement,
  // paiements confirmés et certificats : seulement dans
  // cette transaction, seulement le membre_id, voir la
  // migration dans server.js. Le réglage meurt avec la
  // transaction.
  await c.query("SELECT set_config('cp.fusion_comptes', '1', true)");

  const bilan = { deplacees: 0, doublonsRetires: 0, parTable: {} };

  if (ficheDemandeur && ficheAncien) {
    // Cotisations du même mois des deux côtés : les montants
    // s'additionnent sur le compte gardé, le total payé ne
    // se perd pas, puis le doublon du mois part.
    if (await tableExiste(c, 'cotisations')) {
      await c.query(
        `UPDATE cotisations a SET montant_fcfa = a.montant_fcfa + d.montant_fcfa
           FROM cotisations d
          WHERE a.membre_id = $1 AND d.membre_id = $2 AND a.mois = d.mois`,
        [ficheAncien.id, ficheDemandeur.id],
      );
      const retirees = await c.query(
        `DELETE FROM cotisations d USING cotisations a
          WHERE d.membre_id = $2 AND a.membre_id = $1 AND a.mois = d.mois`,
        [ficheAncien.id, ficheDemandeur.id],
      );
      bilan.doublonsRetires += retirees.rowCount ?? 0;
    }
    // Progression des jeux : points additionnés, meilleure
    // série gardée, activité la plus récente gardée.
    if (await tableExiste(c, 'jeux_progression')) {
      await c.query(
        `UPDATE jeux_progression a SET
           points = a.points + d.points,
           serie_jours = GREATEST(a.serie_jours, d.serie_jours),
           classement_opt_in = a.classement_opt_in OR d.classement_opt_in,
           derniere_activite = GREATEST(a.derniere_activite, d.derniere_activite),
           modifie_le = now()
          FROM jeux_progression d
          WHERE a.membre_id = $1 AND d.membre_id = $2`,
        [ficheAncien.id, ficheDemandeur.id],
      );
      const retiree = await c.query(
        `DELETE FROM jeux_progression d USING jeux_progression a
          WHERE d.membre_id = $2 AND a.membre_id = $1`,
        [ficheAncien.id, ficheDemandeur.id],
      );
      bilan.doublonsRetires += retiree.rowCount ?? 0;
    }
  }

  // Demande d'adhésion : une par compte. Ancien déjà membre,
  // la demande du doublon est sans objet. Deux demandes, les
  // champs vides de l'ancienne se remplissent depuis celle
  // du doublon, puis celle du doublon part.
  if (await tableExiste(c, 'demandes_adhesion')) {
    const demandes = (
      await c.query(
        'SELECT * FROM demandes_adhesion WHERE utilisateur_id = ANY($1::uuid[]) FOR UPDATE',
        [[demandeurId, ancienId]],
      )
    ).rows;
    const demandeDemandeur = demandes.find((d) => d.utilisateur_id === demandeurId);
    const demandeAncien = demandes.find((d) => d.utilisateur_id === ancienId);
    if (demandeDemandeur && (ficheAncien || demandeAncien)) {
      if (!ficheAncien && demandeAncien) {
        await c.query(
          `UPDATE demandes_adhesion SET
             etablissement_id = COALESCE(etablissement_id, $2),
             fonction = CASE WHEN fonction = '' THEN $3 ELSE fonction END,
             date_naissance = COALESCE(date_naissance, $4),
             pays_residence = COALESCE(pays_residence, $5)
           WHERE id = $1`,
          [
            demandeAncien.id,
            demandeDemandeur.etablissement_id,
            demandeDemandeur.fonction ?? '',
            demandeDemandeur.date_naissance,
            demandeDemandeur.pays_residence,
          ],
        );
      }
      await c.query('DELETE FROM demandes_adhesion WHERE id = $1', [demandeDemandeur.id]);
      bilan.doublonsRetires += 1;
    }
  }

  // Toutes les clés étrangères vers les comptes et les
  // fiches, lues en base au moment de la fusion : une table
  // ajoutée demain est couverte sans toucher ce module.
  const lignesFk = (
    await c.query(
      `SELECT tc.constraint_name AS contrainte, tc.table_name AS table,
              kcu.column_name AS colonne, ccu.table_name AS cible
         FROM information_schema.table_constraints tc
         JOIN information_schema.key_column_usage kcu
           ON kcu.constraint_name = tc.constraint_name
          AND kcu.table_schema = tc.table_schema
         JOIN information_schema.constraint_column_usage ccu
           ON ccu.constraint_name = tc.constraint_name
          AND ccu.table_schema = tc.table_schema
        WHERE tc.constraint_type = 'FOREIGN KEY'
          AND tc.table_schema = 'public'
          AND ccu.table_name IN ('utilisateurs', 'membres')`,
    )
  ).rows;
  for (const entree of planReassignation(lignesFk)) {
    if (entree.cible === 'utilisateurs') {
      await reassignerColonne(c, entree, demandeurId, ancienId, bilan);
    } else if (ficheDemandeur && ficheAncien) {
      await reassignerColonne(c, entree, ficheDemandeur.id, ficheAncien.id, bilan);
    }
  }
  if (ficheDemandeur && ficheAncien) {
    for (const entree of COLONNES_MEMBRE_SANS_FK) {
      if (await tableExiste(c, entree.table)) {
        await reassignerColonne(c, entree, ficheDemandeur.id, ficheAncien.id, bilan);
      }
    }
  }

  // Fiche membre : l'ancienne reste, matricule compris, ses
  // champs vides se remplissent depuis celle du doublon.
  // Sans fiche ancienne, celle du doublon change de compte,
  // matricule gardé aussi.
  let ficheGardee = ficheAncien;
  if (ficheDemandeur && ficheAncien) {
    const colonnes = new Set(
      (
        await c.query(
          `SELECT column_name FROM information_schema.columns
            WHERE table_schema = 'public' AND table_name = 'membres'`,
        )
      ).rows.map((r) => r.column_name),
    );
    const remplissages = [
      'etablissement_id',
      'photo_id',
      'photo_donnees',
      'date_naissance',
      'pays_residence',
      'ville',
      'groupe_sanguin',
      'annee_adhesion',
    ].filter((col) => colonnes.has(col));
    const morceaux = remplissages.map((col) => `${col} = COALESCE(a.${col}, d.${col})`);
    if (colonnes.has('fonction')) {
      morceaux.push(`fonction = CASE WHEN a.fonction = '' THEN d.fonction ELSE a.fonction END`);
    }
    morceaux.push('valide_jusqua = GREATEST(a.valide_jusqua, d.valide_jusqua)');
    morceaux.push('inscrit_le = LEAST(a.inscrit_le, d.inscrit_le)');
    await c.query(
      `UPDATE membres a SET ${morceaux.join(', ')} FROM membres d
        WHERE a.id = $1 AND d.id = $2`,
      [ficheAncien.id, ficheDemandeur.id],
    );
    await c.query('DELETE FROM membres WHERE id = $1', [ficheDemandeur.id]);
  } else if (ficheDemandeur) {
    await c.query('UPDATE membres SET utilisateur_id = $2 WHERE id = $1', [
      ficheDemandeur.id,
      ancienId,
    ]);
    ficheGardee = { ...ficheDemandeur, utilisateur_id: ancienId };
  }

  // Sessions et codes des deux comptes révoqués : après la
  // fusion, une seule session fraîche est émise par la
  // route, pour le compte gardé.
  for (const table of [
    'jetons_rafraichissement',
    'codes_verification_email',
    'codes_changement_email',
  ]) {
    if (await tableExiste(c, table)) {
      await c.query(`DELETE FROM ${table} WHERE utilisateur_id = ANY($1::uuid[])`, [
        [demandeurId, ancienId],
      ]);
    }
  }
  if (await tableExiste(c, 'demandes_fusion_comptes')) {
    await c.query(
      `DELETE FROM demandes_fusion_comptes
        WHERE demandeur_utilisateur_id = ANY($1::uuid[])
           OR ancien_utilisateur_id = ANY($1::uuid[])`,
      [[demandeurId, ancienId]],
    );
  }

  // Le compte gardé reçoit l'e-mail vérifié, le mot de passe
  // et le lien Google du doublon. L'e-mail du doublon est
  // d'abord libéré, l'index unique ne voit jamais deux
  // comptes avec la même adresse, même dans la transaction.
  // La contrainte ck_contact exige un contact par compte :
  // sans téléphone, le doublon reçoit un numéro tombe
  // provisoire, supprimé avec lui dans cette transaction.
  await c.query(
    `UPDATE utilisateurs
        SET email = NULL, google_sub = NULL,
            telephone = COALESCE(telephone, 'fusion-' || id::text)
      WHERE id = $1`,
    [demandeurId],
  );
  const garde = (
    await c.query(
      `UPDATE utilisateurs SET
         email = $2,
         email_verifie = true,
         mot_de_passe_hash = $3,
         mot_de_passe_temporaire_expire_le = NULL,
         google_sub = COALESCE(google_sub, $4),
         nom_complet = COALESCE(NULLIF(nom_complet, ''), $5),
         role = $6,
         actif = true,
         supprime_le = NULL
       WHERE id = $1
       RETURNING id, email, telephone, role, etablissement_admin_id, fonction_admin`,
      [
        ancienId,
        demandeur.email,
        demandeur.mot_de_passe_hash,
        demandeur.google_sub,
        demandeur.nom_complet,
        ficheGardee ? 'membre' : 'visiteur',
      ],
    )
  ).rows[0];

  await c.query(
    'INSERT INTO journal_audit (utilisateur_id, action, entite, entite_id, details, adresse_ip) VALUES ($1,$2,$3,$4,$5,$6)',
    [
      ancienId,
      'compte.fusion',
      'utilisateurs',
      ancienId,
      JSON.stringify({
        ancien_utilisateur_id: ancienId,
        doublon_utilisateur_id: demandeurId,
        matricule_garde: ficheGardee?.matricule ?? null,
        lignes_deplacees: bilan.deplacees,
        doublons_retires: bilan.doublonsRetires,
        par_table: bilan.parTable,
      }),
      ip,
    ],
  );

  // Le doublon part. Ce qui reste accroché à lui par clé
  // étrangère suit sa règle, SET NULL pour l'audit ancien,
  // CASCADE pour ses restes de session déjà effacés.
  await c.query('DELETE FROM utilisateurs WHERE id = $1', [demandeurId]);

  return {
    compte: garde,
    membreId: ficheGardee?.id ?? null,
    matricule: ficheGardee?.matricule ?? null,
    bilan,
  };
}
