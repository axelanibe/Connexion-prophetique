// Module Comptabilité, lot serveur, 28 nov. 2026, base 12e72a9.
// Vrai logiciel de comptabilité, cahier des charges et maquette
// (28 écrans, 13 vues) adaptés au serveur actuel, Render et
// PostgreSQL, pas Firebase. Le module étend la Comptabilité
// actuelle (/admin/comptabilite, paiements, dons), il ne la
// remplace pas : les tables existantes restent telles quelles,
// RG10, aucun double comptage.
//
// Règles appliquées ici, jamais seulement dans l'interface :
// RG01 référence unique, RG02 double validation, RG03 jamais
// sa propre demande, RG04 écriture comptabilisée jamais
// supprimée, RG05 correction par contre-écriture tracée, RG06
// écriture équilibrée, RG07 taux historique conservé, RG08
// transfert interne jamais une recette, RG09 période clôturée
// verrouillée, RG10 consolidation sans doublon, RG11 engagé
// distinct du payé, RG12 justificatif conservé et protégé.
// Montants en unités mineures entières (bigint), jamais de
// flottants. Devise de référence CAD, devise par défaut XOF,
// Eco prêt en réglage, inactif. Aucune écriture en base lors
// d'une lecture. Aucun montant financier dans les notifications.
import crypto from 'node:crypto';
import { fileTypeFromBuffer } from 'file-type';

export const COMPTA_DEVISE_DEFAUT = 'XOF';
export const COMPTA_DEVISE_REFERENCE = 'CAD';
export const COMPTA_DEVISES = ['XOF', 'XAF', 'CAD', 'USD', 'EUR', 'ECO'];
export const COMPTA_TYPES_TRANSACTION = ['recette', 'depense', 'transfert'];
export const COMPTA_STATUTS = ['en_attente', 'validee_1', 'validee_2', 'a_payer', 'payee', 'comptabilisee', 'rejetee'];
export const COMPTA_ROLES = ['comptable', 'auditeur', 'responsable_departement'];
export const COMPTA_JOURNAUX = ['recettes', 'depenses', 'banque', 'caisse', 'od'];
export const COMPTA_TYPES_RAPPORT = ['bilan', 'resultat', 'tresorerie', 'balance', 'grand-livre', 'recettes', 'depenses', 'departement', 'evenement', 'budgets', 'en-attente'];
export const COMPTA_CATEGORIES_RECETTE = ['Dons', 'Offrandes', 'Cotisations', 'Contributions des membres', 'Partenariats', 'Sponsoring', 'Collectes', "Recettes d'événements", 'Autres revenus'];
export const COMPTA_CATEGORIES_DEPENSE = ['Transport', 'Logistique', 'Communication', 'Restauration', 'Hébergement', 'Location', 'Administration', 'Événementiel', 'Social', 'Autres'];

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const PERIODE_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
const TAILLE_MAX_JUSTIFICATIF = 10 * 1024 * 1024;
const MIMES_JUSTIFICATIF = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/gif'];

/// Code du plan comptable pour un compte de trésorerie.
export function codePlanCompte(typeCompte) {
  if (typeCompte === 'caisse') return '530';
  return '512';
}

/// Code produit selon la catégorie de recette.
export function codePlanProduit(categorie) {
  if (categorie === 'Cotisations') return '706';
  if (categorie === 'Dons' || categorie === 'Offrandes' || categorie === 'Collectes') return '754';
  if (categorie === 'Partenariats' || categorie === 'Sponsoring') return '758';
  return '758';
}

/// Code charge selon la catégorie de dépense.
export function codePlanCharge(categorie) {
  if (categorie === 'Transport') return '625';
  if (categorie === 'Location') return '613';
  if (categorie === 'Communication') return '626';
  if (categorie === 'Social') return '658';
  return '606';
}

/// Conversion entière, arrondie au plus proche, sans flottant :
/// montant * taux_million / 1 000 000.
export function convertirMinor(montantMinor, tauxMillion) {
  const n = (BigInt(montantMinor) * BigInt(tauxMillion) + 500000n) / 1000000n;
  return Number(n);
}

/// Période YYYY-MM d'une date YYYY-MM-DD (ou d'un objet Date,
/// pg renvoie les colonnes date comme des Date).
export function periodeDe(dateOperation) {
  if (dateOperation instanceof Date) return dateOperation.toISOString().slice(0, 7);
  return String(dateOperation).slice(0, 7);
}

/// Date YYYY-MM-DD, depuis une chaîne ou un objet Date pg.
export function dateISO(valeur) {
  if (valeur instanceof Date) return valeur.toISOString().slice(0, 10);
  return String(valeur).slice(0, 10);
}

export function registerComptaRoutes(app, d) {
  const { z, q, tx, guard, audit, httpError, notifierMembre, genererXlsx, genererPdfExport } = d;
  const adminGeneralG = guard('admin_general');

  const uuid = z.string().regex(UUID_RE);
  const montantSchema = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);
  const deviseSchema = z.enum(COMPTA_DEVISES);
  const dateSchema = z.string().regex(DATE_RE);
  const periodeSchema = z.string().regex(PERIODE_RE);

  // ── Accès comptabilité ──────────────────────────────────────
  // Administrateur général : tout. Sinon, rôle lu dans
  // compta_roles pour le membre du jeton (mid). Un administrateur
  // technique sans rôle comptable n'est pas approbateur.
  const exigerCompta = (...roles) => async (req, reply) => {
    try {
      await req.jwtVerify();
    } catch {
      return reply.code(401).send({ erreur: 'Authentification requise.' });
    }
    const ligne = (await q(
      'SELECT role, etablissement_admin_id FROM utilisateurs WHERE id = $1', [req.user.sub],
    )).rows[0];
    if (!ligne) return reply.code(401).send({ erreur: 'Authentification requise.' });
    req.user.role = ligne.role;
    req.user.eid = ligne.etablissement_admin_id ?? null;
    if (ligne.role === 'admin_general') {
      req.compta = { role: 'admin_general', departement_id: null };
      return;
    }
    if (!req.user.mid) return reply.code(403).send({ erreur: 'Accès refusé.' });
    const role = (await q(
      'SELECT role, departement_id FROM compta_roles WHERE membre_id = $1', [req.user.mid],
    )).rows[0];
    if (!role || !roles.includes(role.role)) {
      return reply.code(403).send({ erreur: 'Accès refusé.' });
    }
    req.compta = { role: role.role, departement_id: role.departement_id ?? null, membre_id: req.user.mid };
  };

  // Lecture : admin général, comptable, auditeur, responsable.
  const lectureG = exigerCompta('comptable', 'auditeur', 'responsable_departement');
  // Écriture courante : admin général, comptable.
  const ecritureG = exigerCompta('comptable');
  // Écriture avec périmètre départemental : + responsable.
  const ecritureDeptG = exigerCompta('comptable', 'responsable_departement');

  // Périmètre d'un responsable : son département seulement, les
  // autres voient tout. Sur un détail hors périmètre, 404.
  const scopeDept = (req) => (req.compta?.role === 'responsable_departement' ? req.compta.departement_id : null);
  const horsPerimetre = (req, departementId) => {
    const s = scopeDept(req);
    return s != null && departementId !== s;
  };

  // ── Aides base ──────────────────────────────────────────────
  const versNombre = (v) => (v == null ? null : Number(v));
  const formaterTransaction = (t) => ({
    id: t.id,
    reference: t.reference,
    type: t.type,
    libelle: t.libelle,
    categorie: t.categorie,
    montant_minor: versNombre(t.montant_minor),
    devise: t.devise,
    taux_million: versNombre(t.taux_million),
    date_taux: t.date_taux instanceof Date ? t.date_taux.toISOString().slice(0, 10) : (t.date_taux ?? null),
    montant_ref_minor: versNombre(t.montant_ref_minor),
    date_operation: t.date_operation instanceof Date ? t.date_operation.toISOString().slice(0, 10) : t.date_operation,
    departement_id: t.departement_id,
    departement_nom: t.departement_nom ?? null,
    activite: t.activite,
    compte_id: t.compte_id,
    compte_nom: t.compte_nom ?? null,
    compte_cible_id: t.compte_cible_id,
    beneficiaire: t.beneficiaire,
    demandeur_id: t.demandeur_id,
    statut: t.statut,
    motif_rejet: t.motif_rejet,
    justificatif_fichier_id: t.justificatif_fichier_id,
    cree_par: t.cree_par,
    cree_le: t.cree_le instanceof Date ? t.cree_le.toISOString() : String(t.cree_le ?? ''),
    modifie_le: t.modifie_le instanceof Date ? t.modifie_le.toISOString() : String(t.modifie_le ?? ''),
  });

  async function auditCompta(c, req, action, objetType, objetId, avant, apres, justification) {
    await c.query(
      `INSERT INTO compta_audit (acteur_id, action, objet_type, objet_id, avant, apres, justification)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [req?.user?.sub ?? null, action, objetType, objetId ?? null,
        avant ? JSON.stringify(avant) : null, apres ? JSON.stringify(apres) : null,
        justification ?? null],
    );
  }

  async function periodeCloturee(c, periode) {
    const r = (await c.query('SELECT statut FROM compta_periodes WHERE annee = $1 AND mois = $2', [
      Number(periode.slice(0, 4)), Number(periode.slice(5, 7)),
    ])).rows[0];
    return r?.statut === 'cloturee';
  }

  async function exigerPeriodeOuverte(c, periode) {
    if (await periodeCloturee(c, periode)) throw httpError(409, 'Période clôturée, aucune écriture possible.');
  }

  // Taux le plus récent pour une paire, ou l'inverse calculé.
  // Retourne { taux_million, date_taux }. RG07 : le taux appliqué
  // est figé sur la transaction, jamais recalculé après.
  async function tauxPour(c, source, cible) {
    if (source === cible) return { taux_million: 1000000, date_taux: new Date().toISOString().slice(0, 10) };
    // c est soit le client d'une transaction (c.query), soit la
    // fonction q du pool.
    const query = typeof c === 'function' ? c : (s, p) => c.query(s, p);
    const direct = (await query(
      `SELECT taux_million, date_taux FROM compta_taux
        WHERE devise_source = $1 AND devise_cible = $2 AND actif AND taux_million IS NOT NULL
        ORDER BY date_taux DESC, cree_le DESC LIMIT 1`,
      [source, cible],
    )).rows[0];
    if (direct) {
      return {
        taux_million: Number(direct.taux_million),
        date_taux: direct.date_taux instanceof Date ? direct.date_taux.toISOString().slice(0, 10) : String(direct.date_taux),
      };
    }
    const inverse = (await query(
      `SELECT taux_million, date_taux FROM compta_taux
        WHERE devise_source = $1 AND devise_cible = $2 AND actif AND taux_million IS NOT NULL
        ORDER BY date_taux DESC, cree_le DESC LIMIT 1`,
      [cible, source],
    )).rows[0];
    if (inverse) {
      const t = Math.round(1000000000000 / Number(inverse.taux_million));
      return {
        taux_million: t,
        date_taux: inverse.date_taux instanceof Date ? inverse.date_taux.toISOString().slice(0, 10) : String(inverse.date_taux),
      };
    }
    throw httpError(400, `Taux de change introuvable de ${source} vers ${cible}.`);
  }

  // Conversion par pivot CAD quand aucune paire directe n'existe.
  async function convertirDevise(c, montantMinor, depuis, vers) {
    if (depuis === vers) return montantMinor;
    try {
      const t = await tauxPour(c, depuis, vers);
      return convertirMinor(montantMinor, t.taux_million);
    } catch {
      const versRef = await tauxPour(c, depuis, COMPTA_DEVISE_REFERENCE);
      const enRef = convertirMinor(montantMinor, versRef.taux_million);
      const depuisRef = await tauxPour(c, COMPTA_DEVISE_REFERENCE, vers);
      return convertirMinor(enRef, depuisRef.taux_million);
    }
  }

  async function prochaineReference(c, prefixe, annee) {
    const n = (await c.query("SELECT nextval('compta_seq_ref') AS n")).rows[0].n;
    const largeur = prefixe === 'JE' ? 6 : 4;
    return `${prefixe}-${annee}-${String(n).padStart(largeur, '0')}`;
  }

  // Écriture équilibrée, RG06, période ouverte, RG09. Les lignes
  // sont insérées avec l'écriture, dans la même transaction.
  async function creerEcriture(c, req, { dateEcriture, libelle, journal, devise, lignes, transactionId }) {
    const debit = lignes.reduce((s, l) => s + (l.debit_minor || 0), 0);
    const credit = lignes.reduce((s, l) => s + (l.credit_minor || 0), 0);
    if (debit <= 0 || debit !== credit) throw httpError(400, 'Écriture déséquilibrée, débit total différent du crédit total.');
    const periode = periodeDe(dateEcriture);
    await exigerPeriodeOuverte(c, periode);
    const reference = await prochaineReference(c, 'JE', dateEcriture.slice(0, 4));
    const ecriture = (await c.query(
      `INSERT INTO compta_ecritures (reference, date_ecriture, libelle, journal, devise, statut, transaction_id, periode, cree_par)
       VALUES ($1,$2,$3,$4,$5,'comptabilisee',$6,$7,$8)
       RETURNING id, reference, date_ecriture, libelle, journal, devise, statut, transaction_id, periode`,
      [reference, dateEcriture, libelle, journal, devise, transactionId ?? null, periode, req.user.sub],
    )).rows[0];
    for (const l of lignes) {
      await c.query(
        `INSERT INTO compta_lignes (ecriture_id, compte_code, libelle, debit_minor, credit_minor)
         VALUES ($1,$2,$3,$4,$5)`,
        [ecriture.id, l.compte_code, l.libelle, l.debit_minor || 0, l.credit_minor || 0],
      );
    }
    return ecriture;
  }

  async function membreIdPourUtilisateur(utilisateurId) {
    if (!utilisateurId) return null;
    const r = (await q('SELECT id FROM membres WHERE utilisateur_id = $1', [utilisateurId])).rows[0];
    return r?.id ?? null;
  }

  async function notifierRolesCompta(roles, titre, message) {
    try {
      const rows = (await q(
        'SELECT membre_id FROM compta_roles WHERE role = ANY($1)', [roles],
      )).rows;
      for (const r of rows) await notifierMembre(r.membre_id, 'compta', titre, message, 'compta', null);
    } catch (e) { app.log.error(e); }
  }

  async function notifierAdminsGeneraux(titre, message) {
    try {
      const rows = (await q(
        `SELECT m.id FROM membres m JOIN utilisateurs u ON u.id = m.utilisateur_id
          WHERE u.role = 'admin_general'`,
      )).rows;
      for (const r of rows) await notifierMembre(r.id, 'compta', titre, message, 'compta', null);
    } catch (e) { app.log.error(e); }
  }

  // Lecture multipart : champs texte et un seul fichier.
  async function lireMultipart(req, { maxOctets = TAILLE_MAX_JUSTIFICATIF } = {}) {
    const champs = {};
    let fichier = null;
    for await (const partie of req.parts()) {
      if (partie.type === 'field') {
        champs[partie.fieldname] = partie.value;
        continue;
      }
      if (partie.type !== 'file') continue;
      if (fichier != null) {
        for await (const _ of partie.file) { /* un seul fichier, on vide le reste */ }
        continue;
      }
      const morceaux = [];
      let taille = 0;
      for await (const morceau of partie.file) {
        taille += morceau.length;
        if (taille > maxOctets) throw httpError(413, 'Fichier trop volumineux.');
        morceaux.push(morceau);
      }
      fichier = { octets: Buffer.concat(morceaux), nom: partie.filename || 'fichier', mimetype: partie.mimetype };
    }
    return { champs, fichier };
  }

  // Justificatif vers la table fichiers, type réel lu dans les
  // octets, RG12. Renvoie l'id du fichier, ou null.
  async function enregistrerJustificatif(c, req, fichier) {
    if (!fichier) return null;
    if (fichier.octets.length === 0) throw httpError(400, 'Justificatif vide.');
    const ft = await fileTypeFromBuffer(fichier.octets);
    if (!ft || !MIMES_JUSTIFICATIF.includes(ft.mime)) throw httpError(415, 'Type de justificatif non autorisé.');
    const sha = crypto.createHash('sha256').update(fichier.octets).digest('hex');
    const cle = `compta/${crypto.randomUUID()}.${ft.ext}`;
    const row = (await c.query(
      `INSERT INTO fichiers (cle_stockage, nom_original, type_mime_reel, taille_octets, sha256, verifie, donnees)
       VALUES ($1,$2,$3,$4,$5,true,$6) RETURNING id`,
      [cle, String(fichier.nom).slice(0, 200), ft.mime, fichier.octets.length, sha, fichier.octets],
    )).rows[0];
    await audit(c, req, 'fichier.televerse', 'fichiers', row.id, { type: 'compta', mime: ft.mime });
    return row.id;
  }

  function lireEntier(valeur, nom) {
    const n = Number(valeur);
    if (!Number.isInteger(n) || n <= 0) throw httpError(400, `${nom} invalide.`);
    return n;
  }

  function parametresEcoActif(c) {
    return c.query('SELECT eco_actif FROM compta_parametres LIMIT 1').then((r) => r.rows[0]?.eco_actif === true);
  }

  async function verifierDevise(c, devise) {
    if (devise === 'ECO' && !(await parametresEcoActif(c))) {
      throw httpError(400, 'La devise ECO n’est pas encore active.');
    }
  }

  // Solde d'un compte, dans sa devise : initial + recettes
  // comptabilisées − dépenses payées + transferts reçus − émis.
  async function soldeCompte(c, compte) {
    const query = typeof c === 'function' ? c : (s, p) => c.query(s, p);
    // Le solde affiché ne compte que les flux dans la devise du
    // compte, plus l'initial : on ne mélange jamais deux devises.
    const fluxDevise = (await query(
      `SELECT COALESCE(SUM(CASE
         WHEN type = 'recette' AND statut = 'comptabilisee' THEN montant_minor
         WHEN type = 'depense' AND statut IN ('payee','comptabilisee') THEN -montant_minor
         WHEN type = 'transfert' AND statut = 'comptabilisee' AND compte_cible_id = $2 THEN montant_minor
         WHEN type = 'transfert' AND statut = 'comptabilisee' AND compte_id = $2 THEN -montant_minor
         ELSE 0 END), 0)::bigint AS flux
       FROM compta_transactions WHERE devise = $1 AND (compte_id = $2 OR compte_cible_id = $2)`,
      [compte.devise, compte.id],
    )).rows[0];
    return Number(compte.solde_initial_minor) + Number(fluxDevise.flux);
  }

  const formaterCompte = async (c, compte) => ({
    id: compte.id,
    code: compte.code,
    libelle: compte.libelle,
    type: compte.type,
    devise: compte.devise,
    solde_initial_minor: versNombre(compte.solde_initial_minor),
    solde_minor: await soldeCompte(c, compte),
    actif: compte.actif,
    cree_le: compte.cree_le instanceof Date ? compte.cree_le.toISOString() : String(compte.cree_le ?? ''),
  });

  // ── Tableau de bord ─────────────────────────────────────────
  app.get('/compta/tableau-de-bord', { preHandler: lectureG }, async (req) => {
    const periode = typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)
      ? req.query.periode
      : new Date().toISOString().slice(0, 7);
    const deviseAffichage = req.query.devise_affichage === 'CAD' ? 'CAD' : 'XOF';
    const deptFiltre = typeof req.query.departement_id === 'string' && UUID_RE.test(req.query.departement_id)
      ? req.query.departement_id : null;
    const dept = scopeDept(req) ?? deptFiltre;
    const [annee, mois] = periode.split('-').map(Number);
    const debut = `${periode}-01`;
    const fin = new Date(annee, mois, 1).toISOString().slice(0, 10);
    const lignes = (await q(
      `SELECT type, statut, devise, montant_minor, montant_ref_minor, taux_million, compte_id, compte_cible_id
       FROM compta_transactions
       WHERE date_operation >= $1 AND date_operation < $2
         AND ($3::uuid IS NULL OR departement_id = $3)`,
      [debut, fin, dept],
    )).rows;
    let recettes = 0;
    let depensesPayees = 0;
    let engagees = 0;
    for (const l of lignes) {
      const montant = deviseAffichage === 'CAD'
        ? Number(l.montant_ref_minor)
        : (l.devise === 'XOF' ? Number(l.montant_minor) : null);
      if (montant == null) continue;
      if (l.type === 'recette' && l.statut === 'comptabilisee') recettes += montant;
      if (l.type === 'depense' && ['payee', 'comptabilisee'].includes(l.statut)) depensesPayees += montant;
      if (l.type === 'depense' && ['a_payer', 'validee_1', 'validee_2'].includes(l.statut)) engagees += montant;
    }
    const comptes = (await q('SELECT * FROM compta_comptes WHERE actif ORDER BY cree_le')).rows;
    const tresorerie = [];
    for (const cpt of comptes) {
      const solde = await soldeCompte(q, cpt);
      let soldeAffiche = solde;
      if (cpt.devise !== deviseAffichage) {
        try { soldeAffiche = await convertirDevise(q, solde, cpt.devise, deviseAffichage); } catch { soldeAffiche = null; }
      }
      tresorerie.push({ compte_id: cpt.id, libelle: cpt.libelle, devise: cpt.devise, solde_minor: solde, solde_affiche_minor: soldeAffiche });
    }
    const budgets = (await q(
      `SELECT id, montant_minor, devise FROM compta_budgets
        WHERE annee = $1 AND (mois IS NULL OR mois = $2)
          AND ($3::uuid IS NULL OR departement_id = $3)`,
      [annee, mois, dept],
    )).rows;
    let budgetPrevu = 0;
    let budgetConsomme = 0;
    for (const b of budgets) {
      let prevu = Number(b.montant_minor);
      if (b.devise !== deviseAffichage) {
        try { prevu = await convertirDevise(q, prevu, b.devise, deviseAffichage); } catch { continue; }
      }
      budgetPrevu += prevu;
    }
    budgetConsomme = depensesPayees + engagees;
    const enAttente = (await q(
      `SELECT COUNT(*)::int AS n FROM compta_transactions
        WHERE type = 'depense' AND statut IN ('en_attente','validee_1','validee_2')
          AND ($1::uuid IS NULL OR departement_id = $1)`,
      [dept],
    )).rows[0].n;
    const dernieres = (await q(
      `SELECT t.*, d.nom AS departement_nom, c.libelle AS compte_nom
       FROM compta_transactions t
       LEFT JOIN compta_departements d ON d.id = t.departement_id
       LEFT JOIN compta_comptes c ON c.id = t.compte_id
       WHERE ($1::uuid IS NULL OR t.departement_id = $1)
       ORDER BY t.date_operation DESC, t.cree_le DESC LIMIT 10`,
      [dept],
    )).rows.map(formaterTransaction);
    const alertes = [];
    if (budgetPrevu > 0 && budgetConsomme / budgetPrevu >= 0.9) {
      alertes.push({ type: 'budget', message: 'Budget consommé à 90 % ou plus.' });
    }
    const rapp = (await q(
      "SELECT COUNT(*)::int AS n FROM compta_rapprochements WHERE statut = 'en_cours'",
    )).rows[0].n;
    if (rapp > 0) alertes.push({ type: 'rapprochement', message: `${rapp} rapprochement(s) en cours.` });
    return {
      periode, devise_affichage: deviseAffichage, departement_id: dept,
      recettes_minor: recettes, depenses_payees_minor: depensesPayees,
      engagees_minor: engagees, excedent_minor: recettes - depensesPayees,
      tresorerie, budget_prevu_minor: budgetPrevu, budget_consomme_minor: budgetConsomme,
      budget_consomme_pct: budgetPrevu > 0 ? Math.round((budgetConsomme / budgetPrevu) * 100) : 0,
      en_attente: enAttente, alertes, dernieres_operations: dernieres,
    };
  });

  // ── Transactions ────────────────────────────────────────────
  app.get('/compta/transactions', { preHandler: lectureG }, async (req) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limite = Math.min(100, Math.max(1, Number(req.query.limite) || 20));
    const conditions = [];
    const params = [];
    if (typeof req.query.recherche === 'string' && req.query.recherche.trim() !== '') {
      params.push(`%${req.query.recherche.trim()}%`, `%${req.query.recherche.trim()}%`);
      conditions.push(`(t.libelle ILIKE $${params.length - 1} OR t.reference ILIKE $${params.length})`);
    }
    if (COMPTA_TYPES_TRANSACTION.includes(req.query.type)) { params.push(req.query.type); conditions.push(`t.type = $${params.length}`); }
    if (COMPTA_STATUTS.includes(req.query.statut)) { params.push(req.query.statut); conditions.push(`t.statut = $${params.length}`); }
    if (COMPTA_DEVISES.includes(req.query.devise)) { params.push(req.query.devise); conditions.push(`t.devise = $${params.length}`); }
    if (typeof req.query.departement_id === 'string' && UUID_RE.test(req.query.departement_id)) { params.push(req.query.departement_id); conditions.push(`t.departement_id = $${params.length}`); }
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) {
      params.push(req.query.periode); conditions.push(`to_char(t.date_operation, 'YYYY-MM') = $${params.length}`);
    }
    const dept = scopeDept(req);
    if (dept) { params.push(dept); conditions.push(`t.departement_id = $${params.length}`); }
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = (await q(`SELECT COUNT(*)::int AS n FROM compta_transactions ${ou.replaceAll('t.', '')}`, params)).rows[0].n;
    const lignes = (await q(
      `SELECT t.*, d.nom AS departement_nom, c.libelle AS compte_nom
       FROM compta_transactions t
       LEFT JOIN compta_departements d ON d.id = t.departement_id
       LEFT JOIN compta_comptes c ON c.id = t.compte_id
       ${ou} ORDER BY t.date_operation DESC, t.cree_le DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limite, (page - 1) * limite],
    )).rows;
    return { transactions: lignes.map(formaterTransaction), total, page, limite };
  });

  async function chargerTransaction(req, id) {
    if (!UUID_RE.test(id ?? '')) throw httpError(404, 'Transaction introuvable.');
    const t = (await q(
      `SELECT t.*, d.nom AS departement_nom, c.libelle AS compte_nom
       FROM compta_transactions t
       LEFT JOIN compta_departements d ON d.id = t.departement_id
       LEFT JOIN compta_comptes c ON c.id = t.compte_id
       WHERE t.id = $1`, [id],
    )).rows[0];
    if (!t) throw httpError(404, 'Transaction introuvable.');
    if (horsPerimetre(req, t.departement_id)) throw httpError(404, 'Transaction introuvable.');
    return t;
  }

  app.get('/compta/transactions/:id', { preHandler: lectureG }, async (req) => {
    const t = await chargerTransaction(req, req.params.id);
    const validations = (await q(
      'SELECT * FROM compta_validations WHERE transaction_id = $1 ORDER BY etape', [t.id],
    )).rows.map((v) => ({
      id: v.id, transaction_id: v.transaction_id, etape: v.etape, valideur_id: v.valideur_id,
      decision: v.decision, motif: v.motif,
      cree_le: v.cree_le instanceof Date ? v.cree_le.toISOString() : String(v.cree_le ?? ''),
    }));
    const ecriture = (await q(
      `SELECT e.*, COALESCE(json_agg(json_build_object('compte_code', l.compte_code, 'libelle', l.libelle, 'debit_minor', l.debit_minor, 'credit_minor', l.credit_minor) ORDER BY l.id) FILTER (WHERE l.id IS NOT NULL), '[]') AS lignes
       FROM compta_ecritures e LEFT JOIN compta_lignes l ON l.ecriture_id = e.id
       WHERE e.transaction_id = $1 GROUP BY e.id ORDER BY e.cree_le LIMIT 1`,
      [t.id],
    )).rows[0] ?? null;
    if (ecriture) {
      ecriture.lignes = ecriture.lignes.map((l) => ({ ...l, debit_minor: Number(l.debit_minor), credit_minor: Number(l.credit_minor) }));
      ecriture.date_ecriture = ecriture.date_ecriture instanceof Date ? ecriture.date_ecriture.toISOString().slice(0, 10) : ecriture.date_ecriture;
    }
    let taux = null;
    if (t.devise !== COMPTA_DEVISE_REFERENCE) {
      taux = {
        taux_million: Number(t.taux_million),
        devise_reference: COMPTA_DEVISE_REFERENCE,
        date_taux: t.date_taux instanceof Date ? t.date_taux.toISOString().slice(0, 10) : (t.date_taux ?? null),
      };
    }
    return { transaction: formaterTransaction(t), validations, ecriture, conversion: taux };
  });

  // Corps commun recette / dépense, multipart ou JSON.
  async function lireOperation(req, { justificatifObligatoire }) {
    const estMultipart = String(req.headers['content-type'] || '').includes('multipart/form-data');
    let champs = {};
    let fichier = null;
    if (estMultipart) {
      ({ champs, fichier } = await lireMultipart(req));
    } else {
      champs = req.body ?? {};
    }
    if (justificatifObligatoire && !fichier) throw httpError(400, 'Justificatif obligatoire.');
    const b = z.object({
      montant_minor: z.coerce.number().int().positive(),
      devise: deviseSchema.default(COMPTA_DEVISE_DEFAUT),
      categorie: z.string().trim().min(1).max(120),
      date_operation: dateSchema,
      departement_id: z.string().regex(UUID_RE).nullish(),
      activite: z.string().trim().max(200).nullish(),
      compte_id: uuid,
      libelle: z.string().trim().min(1).max(500),
      beneficiaire: z.string().trim().max(300).nullish(),
    }).parse({
      montant_minor: champs.montant_minor,
      devise: champs.devise || COMPTA_DEVISE_DEFAUT,
      categorie: champs.categorie,
      date_operation: champs.date_operation,
      departement_id: champs.departement_id || null,
      activite: champs.activite || null,
      compte_id: champs.compte_id,
      libelle: champs.libelle,
      beneficiaire: champs.beneficiaire || null,
    });
    return { b, fichier };
  }

  async function creerTransactionOperation(req, { type, b, fichier }) {
    const dept = scopeDept(req);
    if (dept && b.departement_id && b.departement_id !== dept) throw httpError(403, 'Accès refusé.');
    const departementId = b.departement_id ?? dept ?? null;
    const cree = await tx(async (c) => {
      await verifierDevise(c, b.devise);
      await exigerPeriodeOuverte(c, periodeDe(b.date_operation));
      const compte = (await c.query(
        'SELECT * FROM compta_comptes WHERE id = $1 AND actif', [b.compte_id],
      )).rows[0];
      if (!compte) throw httpError(400, 'Compte introuvable.');
      if (departementId) {
        const d = (await c.query('SELECT id FROM compta_departements WHERE id = $1 AND actif', [departementId])).rows[0];
        if (!d) throw httpError(400, 'Département introuvable.');
      }
      const taux = await tauxPour(c, b.devise, COMPTA_DEVISE_REFERENCE);
      const montantRef = convertirMinor(b.montant_minor, taux.taux_million);
      const fichierId = await enregistrerJustificatif(c, req, fichier);
      const prefixe = type === 'recette' ? 'REC' : 'DEP';
      const reference = await prochaineReference(c, prefixe, b.date_operation.slice(0, 4));
      const statut = type === 'recette' ? 'comptabilisee' : 'en_attente';
      const row = (await c.query(
        `INSERT INTO compta_transactions (reference, type, libelle, categorie, montant_minor, devise, taux_million, date_taux, montant_ref_minor,
           date_operation, departement_id, activite, compte_id, beneficiaire, demandeur_id, statut, justificatif_fichier_id, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18) RETURNING *`,
        [reference, type, b.libelle, b.categorie, b.montant_minor, b.devise, taux.taux_million, taux.date_taux, montantRef,
          b.date_operation, departementId, b.activite, b.compte_id, b.beneficiaire, req.user.sub, statut, fichierId, req.user.sub],
      )).rows[0];
      if (type === 'recette') {
        await creerEcriture(c, req, {
          dateEcriture: b.date_operation,
          libelle: b.libelle,
          journal: 'recettes',
          devise: b.devise,
          transactionId: row.id,
          lignes: [
            { compte_code: codePlanCompte(compte.type), libelle: compte.libelle, debit_minor: b.montant_minor, credit_minor: 0 },
            { compte_code: codePlanProduit(b.categorie), libelle: b.categorie, debit_minor: 0, credit_minor: b.montant_minor },
          ],
        });
      }
      await auditCompta(c, req, type === 'recette' ? 'transaction.recette_creee' : 'transaction.depense_demandee',
        'compta_transactions', row.id, null, { reference, statut, montant_minor: b.montant_minor, devise: b.devise });
      return row;
    });
    return cree;
  }

  app.post('/compta/recettes', { preHandler: ecritureG }, async (req, reply) => {
    const { b, fichier } = await lireOperation(req, { justificatifObligatoire: false });
    const cree = await creerTransactionOperation(req, { type: 'recette', b, fichier });
    return reply.code(201).send({ transaction: formaterTransaction(cree) });
  });

  app.post('/compta/depenses', { preHandler: ecritureDeptG }, async (req, reply) => {
    const { b, fichier } = await lireOperation(req, { justificatifObligatoire: true });
    const cree = await creerTransactionOperation(req, { type: 'depense', b, fichier });
    // Notification aux comptables, sans montant.
    await notifierRolesCompta(['comptable'], 'Nouvelle demande de dépense', 'Une nouvelle demande de dépense attend votre validation.');
    return reply.code(201).send({ transaction: formaterTransaction(cree) });
  });

  // ── Double validation, RG02, RG03 ───────────────────────────
  app.post('/compta/transactions/:id/valider-1', { preHandler: ecritureG }, async (req) => {
    const t = await chargerTransaction(req, req.params.id);
    if (t.type !== 'depense') throw httpError(400, 'Seule une dépense se valide.');
    if (t.statut !== 'en_attente') throw httpError(409, 'La demande n’est plus en attente.');
    if (req.user.sub === t.demandeur_id) throw httpError(403, 'Le demandeur ne peut pas approuver sa propre demande.');
    // Comptable seulement : le rôle est lu dans compta_roles, pas
    // dans le jeton. L'administrateur général sans rôle comptable
    // ne passe pas ici, la deuxième validation lui est réservée.
    const role = (await q('SELECT role FROM compta_roles WHERE membre_id = $1', [req.user.mid ?? '00000000-0000-0000-0000-000000000000'])).rows[0];
    if (req.compta?.role !== 'comptable' && role?.role !== 'comptable') throw httpError(403, 'Première validation réservée au comptable.');
    const maj = await tx(async (c) => {
      const deja = (await c.query(
        'SELECT id FROM compta_validations WHERE transaction_id = $1 AND etape = 1', [t.id],
      )).rows[0];
      if (deja) throw httpError(409, 'Première validation déjà enregistrée.');
      await c.query(
        `INSERT INTO compta_validations (transaction_id, etape, valideur_id, decision) VALUES ($1,1,$2,'validee')`,
        [t.id, req.user.sub],
      );
      const row = (await c.query(
        "UPDATE compta_transactions SET statut = 'validee_1', modifie_le = now() WHERE id = $1 RETURNING *", [t.id],
      )).rows[0];
      await auditCompta(c, req, 'transaction.validee_1', 'compta_transactions', t.id,
        { statut: 'en_attente' }, { statut: 'validee_1' });
      return row;
    });
    await notifierAdminsGeneraux('Première validation effectuée', 'Une dépense attend votre seconde validation.');
    return { transaction: formaterTransaction(maj) };
  });

  app.post('/compta/transactions/:id/valider-2', { preHandler: adminGeneralG }, async (req) => {
    const t = await chargerTransaction(req, req.params.id);
    if (t.type !== 'depense') throw httpError(400, 'Seule une dépense se valide.');
    if (t.statut !== 'validee_1') throw httpError(409, 'La demande n’est pas en attente de seconde validation.');
    if (req.user.sub === t.demandeur_id) throw httpError(403, 'Le demandeur ne peut pas approuver sa propre demande.');
    const maj = await tx(async (c) => {
      const v1 = (await c.query(
        'SELECT valideur_id FROM compta_validations WHERE transaction_id = $1 AND etape = 1 AND decision = \'validee\'', [t.id],
      )).rows[0];
      if (!v1) throw httpError(409, 'Première validation manquante.');
      if (v1.valideur_id === req.user.sub) throw httpError(403, 'La même personne ne peut pas valider aux deux étapes.');
      const deja = (await c.query(
        'SELECT id FROM compta_validations WHERE transaction_id = $1 AND etape = 2', [t.id],
      )).rows[0];
      if (deja) throw httpError(409, 'Seconde validation déjà enregistrée.');
      await c.query(
        `INSERT INTO compta_validations (transaction_id, etape, valideur_id, decision) VALUES ($1,2,$2,'validee')`,
        [t.id, req.user.sub],
      );
      const row = (await c.query(
        "UPDATE compta_transactions SET statut = 'a_payer', modifie_le = now() WHERE id = $1 RETURNING *", [t.id],
      )).rows[0];
      await auditCompta(c, req, 'transaction.validee_2', 'compta_transactions', t.id,
        { statut: 'validee_1' }, { statut: 'a_payer' });
      return row;
    });
    const demandeurMembre = await membreIdPourUtilisateur(t.demandeur_id);
    if (demandeurMembre) await notifierMembre(demandeurMembre, 'compta', 'Dépense approuvée', 'Votre demande de dépense a été approuvée et peut être payée.', 'compta', t.id);
    await notifierRolesCompta(['comptable'], 'Dépense approuvée', 'Une dépense approuvée attend son paiement.');
    return { transaction: formaterTransaction(maj) };
  });

  app.post('/compta/transactions/:id/rejeter', { preHandler: ecritureDeptG }, async (req) => {
    const { motif } = z.object({ motif: z.string().trim().min(3).max(500) }).parse(req.body ?? {});
    const t = await chargerTransaction(req, req.params.id);
    if (t.type !== 'depense') throw httpError(400, 'Seule une dépense se rejette.');
    if (!['en_attente', 'validee_1'].includes(t.statut)) throw httpError(409, 'La demande ne peut plus être rejetée.');
    const estAdmin = req.user.role === 'admin_general';
    if (t.statut === 'validee_1' && !estAdmin) throw httpError(403, 'Seul l’administrateur général rejette à cette étape.');
    if (req.user.sub === t.demandeur_id) throw httpError(403, 'Le demandeur ne peut pas rejeter sa propre demande.');
    const etape = t.statut === 'validee_1' ? 2 : 1;
    const maj = await tx(async (c) => {
      await c.query(
        `INSERT INTO compta_validations (transaction_id, etape, valideur_id, decision, motif)
         VALUES ($1,$2,$3,'rejetee',$4) ON CONFLICT (transaction_id, etape) DO NOTHING`,
        [t.id, etape, req.user.sub, motif],
      );
      const row = (await c.query(
        "UPDATE compta_transactions SET statut = 'rejetee', motif_rejet = $2, modifie_le = now() WHERE id = $1 RETURNING *",
        [t.id, motif],
      )).rows[0];
      await auditCompta(c, req, 'transaction.rejetee', 'compta_transactions', t.id,
        { statut: t.statut }, { statut: 'rejetee', motif_rejet: motif }, motif);
      return row;
    });
    const demandeurMembre = await membreIdPourUtilisateur(t.demandeur_id);
    if (demandeurMembre) await notifierMembre(demandeurMembre, 'compta', 'Dépense rejetée', `Votre demande de dépense a été rejetée. Motif : ${motif}`, 'compta', t.id);
    return { transaction: formaterTransaction(maj) };
  });

  app.post('/compta/transactions/:id/payer', { preHandler: ecritureG }, async (req) => {
    const t = await chargerTransaction(req, req.params.id);
    if (t.type !== 'depense') throw httpError(400, 'Seule une dépense se paie.');
    if (t.statut !== 'a_payer') throw httpError(409, 'La dépense n’est pas à payer.');
    const maj = await tx(async (c) => {
      await exigerPeriodeOuverte(c, periodeDe(t.date_operation));
      const compte = (await c.query('SELECT * FROM compta_comptes WHERE id = $1', [t.compte_id])).rows[0];
      if (!compte) throw httpError(400, 'Compte introuvable.');
      // RG11 : la sortie de trésorerie n'est comptée qu'au
      // paiement effectif, c'est ici que l'écriture sort.
      await creerEcriture(c, req, {
        dateEcriture: dateISO(t.date_operation),
        libelle: t.libelle,
        journal: 'depenses',
        devise: t.devise,
        transactionId: t.id,
        lignes: [
          { compte_code: codePlanCharge(t.categorie), libelle: t.categorie, debit_minor: Number(t.montant_minor), credit_minor: 0 },
          { compte_code: codePlanCompte(compte.type), libelle: compte.libelle, debit_minor: 0, credit_minor: Number(t.montant_minor) },
        ],
      });
      const row = (await c.query(
        "UPDATE compta_transactions SET statut = 'comptabilisee', modifie_le = now() WHERE id = $1 RETURNING *", [t.id],
      )).rows[0];
      await auditCompta(c, req, 'transaction.payee', 'compta_transactions', t.id,
        { statut: 'a_payer' }, { statut: 'comptabilisee' });
      return row;
    });
    const demandeurMembre = await membreIdPourUtilisateur(t.demandeur_id);
    if (demandeurMembre) await notifierMembre(demandeurMembre, 'compta', 'Paiement effectué', 'Votre dépense a été payée.', 'compta', t.id);
    await alerterBudgets(t);
    return { transaction: formaterTransaction(maj) };
  });

  // Alertes budget après paiement : 90 % vers le responsable,
  // dépassement vers l'administrateur général. Sans montant.
  // Déduplication : une alerte par budget, seuil et période,
  // table compta_alertes_budget, un second franchissement du
  // même seuil dans la même période ne renotifie pas.
  async function alerteBudgetDejaEnvoyee(budgetId, seuil, periode) {
    const inseree = (await q(
      `INSERT INTO compta_alertes_budget (budget_id, seuil, periode)
       VALUES ($1,$2,$3) ON CONFLICT (budget_id, seuil, periode) DO NOTHING RETURNING id`,
      [budgetId, seuil, periode],
    )).rows[0];
    return !inseree;
  }

  async function alerterBudgets(t) {
    try {
      const budgets = (await q(
        `SELECT b.id, b.montant_minor, b.devise, b.seuils, b.departement_id, b.activite, b.annee, b.mois, d.responsable_id
         FROM compta_budgets b LEFT JOIN compta_departements d ON d.id = b.departement_id
         WHERE (b.departement_id IS NULL OR b.departement_id = $1)
           AND (b.activite IS NULL OR b.activite = $2)
           AND b.annee = $3 AND (b.mois IS NULL OR b.mois = $4)`,
        [t.departement_id, t.activite, Number(dateISO(t.date_operation).slice(0, 4)), Number(dateISO(t.date_operation).slice(5, 7))],
      )).rows;
      const periode = dateISO(t.date_operation).slice(0, 7);
      for (const b of budgets) {
        const consomme = await consommationBudget(b);
        const prevuCad = await convertirDevise(q, Number(b.montant_minor), b.devise, COMPTA_DEVISE_REFERENCE);
        if (!prevuCad || prevuCad <= 0) continue;
        const ratio = consomme / prevuCad;
        const seuils = b.seuils ?? [70, 90, 100];
        if (ratio >= 1 && seuils.includes(100)) {
          if (await alerteBudgetDejaEnvoyee(b.id, 100, periode)) continue;
          await notifierAdminsGeneraux('Budget dépassé', 'Un budget est dépassé.');
        } else if (ratio >= 0.9 && seuils.includes(90) && b.responsable_id) {
          if (await alerteBudgetDejaEnvoyee(b.id, 90, periode)) continue;
          await notifierMembre(b.responsable_id, 'compta', 'Budget à 90 %', 'Un budget dont vous êtes responsable atteint 90 %.', 'compta', b.id);
        }
      }
    } catch (e) { app.log.error(e); }
  }

  // Sommes d'un budget, dans la devise demandée : payé et engagé,
  // RG11. Chaque transaction est convertie depuis sa devise
  // d'origine, jamais additionnée telle quelle.
  async function sommesBudget(b, deviseCible) {
    const lignes = (await q(
      `SELECT montant_minor, montant_ref_minor, devise, statut FROM compta_transactions
       WHERE type = 'depense'
         AND ($1::uuid IS NULL OR departement_id = $1)
         AND ($2::text IS NULL OR activite = $2)
         AND EXTRACT(YEAR FROM date_operation) = $3
         AND ($4::int IS NULL OR EXTRACT(MONTH FROM date_operation) = $4)
         AND statut IN ('payee','comptabilisee','a_payer','validee_1','validee_2')`,
      [b.departement_id, b.activite, b.annee, b.mois],
    )).rows;
    let paye = 0;
    let engage = 0;
    for (const l of lignes) {
      let montant;
      if (l.devise === deviseCible) montant = Number(l.montant_minor);
      else if (deviseCible === COMPTA_DEVISE_REFERENCE) montant = Number(l.montant_ref_minor);
      else montant = await convertirDevise(q, Number(l.montant_minor), l.devise, deviseCible);
      if (['payee', 'comptabilisee'].includes(l.statut)) paye += montant;
      else engage += montant;
    }
    return { paye, engage };
  }

  // Consommation d'un budget, en CAD : payé + engagé, RG11.
  async function consommationBudget(b) {
    const { paye, engage } = await sommesBudget(b, COMPTA_DEVISE_REFERENCE);
    return paye + engage;
  }

  // ── Transferts internes, RG08 ───────────────────────────────
  app.post('/compta/transferts', { preHandler: ecritureG }, async (req, reply) => {
    const b = z.object({
      compte_source_id: uuid,
      compte_cible_id: uuid,
      montant_minor: montantSchema,
      devise: deviseSchema.default(COMPTA_DEVISE_DEFAUT),
      libelle: z.string().trim().min(1).max(500),
      date_operation: dateSchema.default(new Date().toISOString().slice(0, 10)),
    }).parse(req.body ?? {});
    if (b.compte_source_id === b.compte_cible_id) throw httpError(400, 'Les deux comptes doivent être différents.');
    const cree = await tx(async (c) => {
      await verifierDevise(c, b.devise);
      await exigerPeriodeOuverte(c, periodeDe(b.date_operation));
      const source = (await c.query('SELECT * FROM compta_comptes WHERE id = $1 AND actif', [b.compte_source_id])).rows[0];
      const cible = (await c.query('SELECT * FROM compta_comptes WHERE id = $1 AND actif', [b.compte_cible_id])).rows[0];
      if (!source || !cible) throw httpError(400, 'Compte introuvable.');
      const taux = await tauxPour(c, b.devise, COMPTA_DEVISE_REFERENCE);
      const reference = await prochaineReference(c, 'TRF', b.date_operation.slice(0, 4));
      const row = (await c.query(
        `INSERT INTO compta_transactions (reference, type, libelle, categorie, montant_minor, devise, taux_million, date_taux, montant_ref_minor,
           date_operation, compte_id, compte_cible_id, demandeur_id, statut, cree_par)
         VALUES ($1,'transfert',$2,'Transfert interne',$3,$4,$5,$6,$7,$8,$9,$10,$11,'comptabilisee',$11) RETURNING *`,
        [reference, b.libelle, b.montant_minor, b.devise, taux.taux_million, taux.date_taux, convertirMinor(b.montant_minor, taux.taux_million),
          b.date_operation, b.compte_source_id, b.compte_cible_id, req.user.sub],
      )).rows[0];
      await creerEcriture(c, req, {
        dateEcriture: b.date_operation,
        libelle: b.libelle,
        journal: 'banque',
        devise: b.devise,
        transactionId: row.id,
        lignes: [
          { compte_code: codePlanCompte(cible.type), libelle: cible.libelle, debit_minor: b.montant_minor, credit_minor: 0 },
          { compte_code: codePlanCompte(source.type), libelle: source.libelle, debit_minor: 0, credit_minor: b.montant_minor },
        ],
      });
      await auditCompta(c, req, 'transaction.transfert_cree', 'compta_transactions', row.id, null,
        { reference, montant_minor: b.montant_minor, devise: b.devise });
      return row;
    });
    return reply.code(201).send({ transaction: formaterTransaction(cree) });
  });

  // ── Budgets ─────────────────────────────────────────────────
  const budgetSchema = z.object({
    nom: z.string().trim().min(1).max(200),
    type: z.enum(['annuel', 'mensuel', 'departement', 'activite']),
    departement_id: z.string().regex(UUID_RE).nullish(),
    activite: z.string().trim().max(200).nullish(),
    annee: z.number().int().min(2000).max(2100),
    mois: z.number().int().min(1).max(12).nullish(),
    montant_minor: montantSchema,
    devise: deviseSchema.default(COMPTA_DEVISE_DEFAUT),
    seuils: z.array(z.number().int().min(1).max(100)).max(5).optional(),
  });

  async function detailBudget(b) {
    const { paye, engage } = await sommesBudget(b, b.devise);
    const prevu = Number(b.montant_minor);
    const consomme = paye + engage;
    const seuils = b.seuils ?? [70, 90, 100];
    const ratio = prevu > 0 ? consomme / prevu : 0;
    return {
      id: b.id, nom: b.nom, type: b.type, departement_id: b.departement_id, activite: b.activite,
      annee: b.annee, mois: b.mois, montant_minor: prevu, devise: b.devise, seuils,
      prevu_minor: prevu, paye_minor: paye,
      engage_minor: engage,
      disponible_minor: Math.max(0, prevu - consomme),
      consomme_pct: Math.round(ratio * 100),
      alertes: seuils.filter((s) => ratio * 100 >= s).map((s) => `Seuil ${s} % atteint.`),
      cree_par: b.cree_par,
      cree_le: b.cree_le instanceof Date ? b.cree_le.toISOString() : String(b.cree_le ?? ''),
    };
  }

  app.get('/compta/budgets', { preHandler: lectureG }, async (req) => {
    const params = [];
    const conditions = [];
    if (typeof req.query.departement_id === 'string' && UUID_RE.test(req.query.departement_id)) { params.push(req.query.departement_id); conditions.push(`departement_id = $${params.length}`); }
    // Filtre periode AAAA-MM : année exacte, mois exact ou
    // budget annuel sans mois. Sans periode, annee et mois
    // séparés gardent leur sens d'avant.
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) {
      const [annee, mois] = req.query.periode.split('-').map(Number);
      params.push(annee); conditions.push(`annee = $${params.length}`);
      params.push(mois); conditions.push(`(mois IS NULL OR mois = $${params.length})`);
    } else {
      if (req.query.annee) { params.push(Number(req.query.annee)); conditions.push(`annee = $${params.length}`); }
      if (req.query.mois) { params.push(Number(req.query.mois)); conditions.push(`mois = $${params.length}`); }
    }
    const dept = scopeDept(req);
    if (dept) { params.push(dept); conditions.push(`departement_id = $${params.length}`); }
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const lignes = (await q(`SELECT * FROM compta_budgets ${ou} ORDER BY annee DESC, mois DESC NULLS LAST, nom`, params)).rows;
    const details = [];
    for (const b of lignes) details.push(await detailBudget(b));
    return { budgets: details };
  });

  app.post('/compta/budgets', { preHandler: ecritureG }, async (req, reply) => {
    const b = budgetSchema.parse(req.body ?? {});
    const cree = (await q(
      `INSERT INTO compta_budgets (nom, type, departement_id, activite, annee, mois, montant_minor, devise, seuils, cree_par)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [b.nom, b.type, b.departement_id ?? null, b.activite ?? null, b.annee, b.mois ?? null,
        b.montant_minor, b.devise, b.seuils ?? [70, 90, 100], req.user.sub],
    )).rows[0];
    await tx(async (c) => {
      await auditCompta(c, req, 'budget.cree', 'compta_budgets', cree.id, null, { nom: b.nom, montant_minor: b.montant_minor });
    });
    return reply.code(201).send({ budget: await detailBudget(cree) });
  });

  app.get('/compta/budgets/:id', { preHandler: lectureG }, async (req) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Budget introuvable.');
    const b = (await q('SELECT * FROM compta_budgets WHERE id = $1', [req.params.id])).rows[0];
    if (!b) throw httpError(404, 'Budget introuvable.');
    if (horsPerimetre(req, b.departement_id)) throw httpError(404, 'Budget introuvable.');
    return { budget: await detailBudget(b) };
  });

  app.patch('/compta/budgets/:id', { preHandler: ecritureG }, async (req) => {
    const b = z.object({
      nom: z.string().trim().min(1).max(200).optional(),
      montant_minor: montantSchema.optional(),
      seuils: z.array(z.number().int().min(1).max(100)).max(5).optional(),
    }).parse(req.body ?? {});
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Budget introuvable.');
    const avant = (await q('SELECT * FROM compta_budgets WHERE id = $1', [req.params.id])).rows[0];
    if (!avant) throw httpError(404, 'Budget introuvable.');
    if (horsPerimetre(req, avant.departement_id)) throw httpError(404, 'Budget introuvable.');
    const maj = await tx(async (c) => {
      const sets = [];
      const params = [];
      if (b.nom !== undefined) { params.push(b.nom); sets.push(`nom = $${params.length}`); }
      if (b.montant_minor !== undefined) { params.push(b.montant_minor); sets.push(`montant_minor = $${params.length}`); }
      if (b.seuils !== undefined) { params.push(b.seuils); sets.push(`seuils = $${params.length}`); }
      if (!sets.length) return avant;
      params.push(req.params.id);
      const row = (await c.query(
        `UPDATE compta_budgets SET ${sets.join(', ')} WHERE id = $${params.length} RETURNING *`, params,
      )).rows[0];
      await auditCompta(c, req, 'budget.modifie', 'compta_budgets', row.id,
        { nom: avant.nom, montant_minor: Number(avant.montant_minor) },
        { nom: row.nom, montant_minor: Number(row.montant_minor) });
      return row;
    });
    return { budget: await detailBudget(maj) };
  });

  // ── Départements ────────────────────────────────────────────
  app.get('/compta/departements', { preHandler: lectureG }, async (req) => {
    const dept = scopeDept(req);
    const lignes = (await q(
      'SELECT * FROM compta_departements WHERE actif AND ($1::uuid IS NULL OR id = $1) ORDER BY nom', [dept],
    )).rows;
    return {
      departements: lignes.map((d) => ({
        id: d.id, nom: d.nom, responsable_id: d.responsable_id, actif: d.actif,
        cree_le: d.cree_le instanceof Date ? d.cree_le.toISOString() : String(d.cree_le ?? ''),
      })),
    };
  });

  app.get('/compta/departements/:id', { preHandler: lectureG }, async (req) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Département introuvable.');
    const d = (await q('SELECT * FROM compta_departements WHERE id = $1', [req.params.id])).rows[0];
    if (!d) throw httpError(404, 'Département introuvable.');
    if (horsPerimetre(req, d.id)) throw httpError(404, 'Département introuvable.');
    const agg = (await q(
      `SELECT
         COALESCE(SUM(CASE WHEN type = 'recette' AND statut = 'comptabilisee' THEN montant_ref_minor ELSE 0 END),0)::bigint AS recettes_ref,
         COALESCE(SUM(CASE WHEN type = 'depense' AND statut IN ('payee','comptabilisee') THEN montant_ref_minor ELSE 0 END),0)::bigint AS depenses_ref,
         COALESCE(SUM(CASE WHEN type = 'depense' AND statut IN ('a_payer','validee_1','validee_2') THEN montant_ref_minor ELSE 0 END),0)::bigint AS engagees_ref
       FROM compta_transactions WHERE departement_id = $1`,
      [d.id],
    )).rows[0];
    const budgets = (await q(
      'SELECT COALESCE(SUM(montant_minor),0)::bigint AS s, devise FROM compta_budgets WHERE departement_id = $1 GROUP BY devise',
      [d.id],
    )).rows;
    let budgetRef = 0;
    for (const b of budgets) budgetRef += await convertirDevise(q, Number(b.s), b.devise, COMPTA_DEVISE_REFERENCE);
    const responsable = d.responsable_id
      ? (await q('SELECT id, nom_complet FROM membres WHERE id = $1', [d.responsable_id])).rows[0] ?? null
      : null;
    return {
      departement: {
        id: d.id, nom: d.nom, responsable_id: d.responsable_id,
        responsable_nom: responsable?.nom_complet ?? null, actif: d.actif,
      },
      budget_ref_minor: budgetRef,
      recettes_ref_minor: Number(agg.recettes_ref),
      depenses_ref_minor: Number(agg.depenses_ref),
      engagees_ref_minor: Number(agg.engagees_ref),
      solde_analytique_ref_minor: Number(agg.recettes_ref) - Number(agg.depenses_ref),
    };
  });

  // ── Comptes et trésorerie ───────────────────────────────────
  app.get('/compta/comptes', { preHandler: lectureG }, async () => {
    const lignes = (await q('SELECT * FROM compta_comptes ORDER BY cree_le')).rows;
    const comptes = [];
    for (const cpt of lignes) comptes.push(await formaterCompte(q, cpt));
    return { comptes };
  });

  app.get('/compta/comptes/:id', { preHandler: lectureG }, async (req) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Compte introuvable.');
    const cpt = (await q('SELECT * FROM compta_comptes WHERE id = $1', [req.params.id])).rows[0];
    if (!cpt) throw httpError(404, 'Compte introuvable.');
    const mouvements = (await q(
      `SELECT t.*, d.nom AS departement_nom, c.libelle AS compte_nom
       FROM compta_transactions t
       LEFT JOIN compta_departements d ON d.id = t.departement_id
       LEFT JOIN compta_comptes c ON c.id = t.compte_id
       WHERE t.compte_id = $1 OR t.compte_cible_id = $1 ORDER BY t.date_operation DESC, t.cree_le DESC LIMIT 50`,
      [cpt.id],
    )).rows.map(formaterTransaction);
    // Entrées et sorties complètes, calculées côté serveur sur
    // tous les mouvements du compte, dans sa devise, mêmes
    // règles de statut que le solde. Les 50 mouvements ne
    // servent plus qu'à l'affichage du détail.
    const totaux = (await q(
      `SELECT
         COALESCE(SUM(CASE WHEN type = 'recette' AND statut = 'comptabilisee' THEN montant_minor ELSE 0 END),0)::bigint AS entrees,
         COALESCE(SUM(CASE WHEN type = 'depense' AND statut IN ('payee','comptabilisee') THEN montant_minor ELSE 0 END),0)::bigint AS sorties
       FROM compta_transactions WHERE devise = $1 AND compte_id = $2`,
      [cpt.devise, cpt.id],
    )).rows[0];
    const compte = await formaterCompte(q, cpt);
    return {
      compte: {
        ...compte,
        entrees_minor: Number(totaux.entrees),
        sorties_minor: Number(totaux.sorties),
      },
      mouvements,
    };
  });

  app.post('/compta/comptes', { preHandler: ecritureG }, async (req, reply) => {
    const b = z.object({
      code: z.string().trim().min(1).max(20),
      libelle: z.string().trim().min(1).max(200),
      type: z.enum(['banque', 'caisse', 'mobile_money', 'autre']),
      devise: deviseSchema.default(COMPTA_DEVISE_DEFAUT),
      solde_initial_minor: z.number().int().min(0).default(0),
    }).parse(req.body ?? {});
    const cree = await tx(async (c) => {
      const row = (await c.query(
        `INSERT INTO compta_comptes (code, libelle, type, devise, solde_initial_minor)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [b.code, b.libelle, b.type, b.devise, b.solde_initial_minor],
      )).rows[0];
      await auditCompta(c, req, 'compte.cree', 'compta_comptes', row.id, null,
        { code: b.code, solde_initial_minor: b.solde_initial_minor });
      return row;
    });
    return reply.code(201).send({ compte: await formaterCompte(q, cree) });
  });

  app.post('/compta/soldes-initiaux', { preHandler: ecritureG }, async (req) => {
    const b = z.object({ compte_id: uuid, solde_initial_minor: z.number().int().min(0) }).parse(req.body ?? {});
    const maj = await tx(async (c) => {
      const avant = (await c.query('SELECT * FROM compta_comptes WHERE id = $1 FOR UPDATE', [b.compte_id])).rows[0];
      if (!avant) throw httpError(404, 'Compte introuvable.');
      const row = (await c.query(
        'UPDATE compta_comptes SET solde_initial_minor = $2 WHERE id = $1 RETURNING *', [b.compte_id, b.solde_initial_minor],
      )).rows[0];
      await auditCompta(c, req, 'compte.solde_initial', 'compta_comptes', row.id,
        { solde_initial_minor: Number(avant.solde_initial_minor) },
        { solde_initial_minor: b.solde_initial_minor });
      return row;
    });
    return { compte: await formaterCompte(q, maj) };
  });

  // ── Rapprochement bancaire ──────────────────────────────────
  function analyserCsv(texte) {
    const lignes = String(texte).replace(/^\uFEFF/, '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (!lignes.length) throw httpError(400, 'Fichier CSV vide.');
    const separateur = lignes[0].includes(';') ? ';' : ',';
    const entete = lignes[0].split(separateur).map((h) => h.trim().toLowerCase());
    return lignes.slice(1).map((ligne) => {
      const cellules = ligne.split(separateur).map((c) => c.trim().replace(/^"|"$/g, ''));
      const obj = {};
      entete.forEach((h, i) => { obj[h] = cellules[i] ?? ''; });
      return obj;
    });
  }

  app.post('/compta/comptes/:id/rapprochement', { preHandler: ecritureG }, async (req, reply) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Compte introuvable.');
    const cpt = (await q('SELECT * FROM compta_comptes WHERE id = $1', [req.params.id])).rows[0];
    if (!cpt) throw httpError(404, 'Compte introuvable.');
    const { fichier } = await lireMultipart(req, { maxOctets: 5 * 1024 * 1024 });
    if (!fichier) throw httpError(400, 'Fichier CSV obligatoire.');
    const rangees = analyserCsv(fichier.octets.toString('utf8'));
    const mouvements = [];
    for (const r of rangees) {
      const date = r.date || r.date_mouvement || '';
      const libelle = r.libelle || r.description || '';
      const montant = Number(String(r.montant ?? '').replace(/\s/g, '').replace(',', '.'));
      if (!DATE_RE.test(date) || !libelle || !Number.isInteger(montant)) continue;
      mouvements.push({ date, libelle, montant });
    }
    if (!mouvements.length) throw httpError(400, 'Aucun mouvement valide dans le CSV.');
    const cree = await tx(async (c) => {
      const rapp = (await c.query(
        `INSERT INTO compta_rapprochements (compte_id, date_import, total_lignes, pointees, statut, cree_par)
         VALUES ($1, CURRENT_DATE, $2, 0, 'en_cours', $3) RETURNING *`,
        [cpt.id, mouvements.length, req.user.sub],
      )).rows[0];
      for (const m of mouvements) {
        await c.query(
          `INSERT INTO compta_rapprochement_lignes (rapprochement_id, date_mouvement, libelle, montant_minor)
           VALUES ($1,$2,$3,$4)`,
          [rapp.id, m.date, m.libelle, m.montant],
        );
      }
      await auditCompta(c, req, 'rapprochement.cree', 'compta_rapprochements', rapp.id, null,
        { compte_id: cpt.id, total_lignes: mouvements.length });
      return rapp;
    });
    return reply.code(201).send({
      rapprochement: {
        id: cree.id, compte_id: cree.compte_id, date_import: cree.date_import,
        total_lignes: cree.total_lignes, pointees: cree.pointees, statut: cree.statut,
      },
    });
  });

  app.get('/compta/rapprochements/:id', { preHandler: lectureG }, async (req) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Rapprochement introuvable.');
    const rapp = (await q('SELECT * FROM compta_rapprochements WHERE id = $1', [req.params.id])).rows[0];
    if (!rapp) throw httpError(404, 'Rapprochement introuvable.');
    const lignes = (await q(
      'SELECT * FROM compta_rapprochement_lignes WHERE rapprochement_id = $1 ORDER BY date_mouvement, id', [rapp.id],
    )).rows.map((l) => ({
      id: l.id, rapprochement_id: l.rapprochement_id,
      date_mouvement: l.date_mouvement instanceof Date ? l.date_mouvement.toISOString().slice(0, 10) : l.date_mouvement,
      libelle: l.libelle, montant_minor: Number(l.montant_minor),
      transaction_id: l.transaction_id, pointe: l.pointe,
    }));
    return {
      rapprochement: {
        id: rapp.id, compte_id: rapp.compte_id, date_import: rapp.date_import,
        total_lignes: rapp.total_lignes, pointees: rapp.pointees, statut: rapp.statut,
      },
      lignes,
    };
  });

  app.post('/compta/rapprochements/:id/pointer', { preHandler: ecritureG }, async (req) => {
    const b = z.object({ ligne_id: uuid, transaction_id: uuid }).parse(req.body ?? {});
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Rapprochement introuvable.');
    const maj = await tx(async (c) => {
      const rapp = (await c.query('SELECT * FROM compta_rapprochements WHERE id = $1 FOR UPDATE', [req.params.id])).rows[0];
      if (!rapp) throw httpError(404, 'Rapprochement introuvable.');
      const ligne = (await c.query(
        'SELECT * FROM compta_rapprochement_lignes WHERE id = $1 AND rapprochement_id = $2', [b.ligne_id, rapp.id],
      )).rows[0];
      if (!ligne) throw httpError(404, 'Ligne introuvable.');
      if (ligne.pointe) throw httpError(409, 'Ligne déjà pointée.');
      const t = (await c.query('SELECT id FROM compta_transactions WHERE id = $1', [b.transaction_id])).rows[0];
      if (!t) throw httpError(404, 'Transaction introuvable.');
      await c.query(
        'UPDATE compta_rapprochement_lignes SET pointe = true, transaction_id = $2 WHERE id = $1', [b.ligne_id, b.transaction_id],
      );
      const compte = (await c.query(
        'SELECT COUNT(*)::int AS n FROM compta_rapprochement_lignes WHERE rapprochement_id = $1 AND pointe', [rapp.id],
      )).rows[0].n;
      const statut = compte >= rapp.total_lignes ? 'termine' : 'en_cours';
      const row = (await c.query(
        'UPDATE compta_rapprochements SET pointees = $2, statut = $3 WHERE id = $1 RETURNING *', [rapp.id, compte, statut],
      )).rows[0];
      await auditCompta(c, req, 'rapprochement.pointe', 'compta_rapprochements', rapp.id,
        { pointees: rapp.pointees }, { pointees: compte });
      return row;
    });
    return { rapprochement: { id: maj.id, total_lignes: maj.total_lignes, pointees: maj.pointees, statut: maj.statut } };
  });

  // ── Journal, grand livre, balance ───────────────────────────
  function formaterEcriture(e) {
    return {
      id: e.id, reference: e.reference,
      date_ecriture: e.date_ecriture instanceof Date ? e.date_ecriture.toISOString().slice(0, 10) : e.date_ecriture,
      libelle: e.libelle, journal: e.journal, devise: e.devise, statut: e.statut,
      transaction_id: e.transaction_id, periode: e.periode, cree_par: e.cree_par,
      lignes: (e.lignes ?? []).map((l) => ({
        compte_code: l.compte_code, libelle: l.libelle,
        debit_minor: Number(l.debit_minor), credit_minor: Number(l.credit_minor),
      })),
    };
  }

  async function chargerEcritures(conditions, params, page, limite) {
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = (await q(`SELECT COUNT(*)::int AS n FROM compta_ecritures ${ou}`, params)).rows[0].n;
    const lignes = (await q(
      `SELECT e.*, COALESCE(json_agg(json_build_object('compte_code', l.compte_code, 'libelle', l.libelle, 'debit_minor', l.debit_minor, 'credit_minor', l.credit_minor) ORDER BY l.id) FILTER (WHERE l.id IS NOT NULL), '[]') AS lignes
       FROM compta_ecritures e LEFT JOIN compta_lignes l ON l.ecriture_id = e.id
       ${ou} GROUP BY e.id ORDER BY e.date_ecriture DESC, e.cree_le DESC
       LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limite, (page - 1) * limite],
    )).rows;
    return { ecritures: lignes.map(formaterEcriture), total, page, limite };
  }

  app.get('/compta/journal', { preHandler: lectureG }, async (req) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limite = Math.min(100, Math.max(1, Number(req.query.limite) || 20));
    const conditions = [];
    const params = [];
    if (COMPTA_JOURNAUX.includes(req.query.journal)) { params.push(req.query.journal); conditions.push(`journal = $${params.length}`); }
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) { params.push(req.query.periode); conditions.push(`periode = $${params.length}`); }
    return chargerEcritures(conditions, params, page, limite);
  });

  app.get('/compta/grand-livre', { preHandler: lectureG }, async (req) => {
    const params = [];
    const conditions = ["e.statut = 'comptabilisee'"];
    if (typeof req.query.compte_code === 'string' && req.query.compte_code.trim() !== '') { params.push(req.query.compte_code.trim()); conditions.push(`l.compte_code = $${params.length}`); }
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) { params.push(req.query.periode); conditions.push(`e.periode = $${params.length}`); }
    const lignes = (await q(
      `SELECT l.compte_code, l.libelle, e.reference, e.date_ecriture, l.debit_minor, l.credit_minor
       FROM compta_lignes l JOIN compta_ecritures e ON e.id = l.ecriture_id
       WHERE ${conditions.join(' AND ')} ORDER BY l.compte_code, e.date_ecriture`,
      params,
    )).rows;
    const parCompte = {};
    for (const l of lignes) {
      parCompte[l.compte_code] ??= { compte_code: l.compte_code, debit_minor: 0, credit_minor: 0, lignes: [] };
      parCompte[l.compte_code].debit_minor += Number(l.debit_minor);
      parCompte[l.compte_code].credit_minor += Number(l.credit_minor);
      parCompte[l.compte_code].lignes.push({
        reference: l.reference,
        date_ecriture: l.date_ecriture instanceof Date ? l.date_ecriture.toISOString().slice(0, 10) : l.date_ecriture,
        libelle: l.libelle, debit_minor: Number(l.debit_minor), credit_minor: Number(l.credit_minor),
      });
    }
    for (const cpt of Object.values(parCompte)) cpt.solde_minor = cpt.debit_minor - cpt.credit_minor;
    return { comptes: Object.values(parCompte) };
  });

  app.get('/compta/balance', { preHandler: lectureG }, async (req) => {
    const params = [];
    const conditions = ["e.statut = 'comptabilisee'"];
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) { params.push(req.query.periode); conditions.push(`e.periode = $${params.length}`); }
    const lignes = (await q(
      `SELECT l.compte_code,
         COALESCE(SUM(l.debit_minor),0)::bigint AS debit,
         COALESCE(SUM(l.credit_minor),0)::bigint AS credit
       FROM compta_lignes l JOIN compta_ecritures e ON e.id = l.ecriture_id
       WHERE ${conditions.join(' AND ')} GROUP BY l.compte_code ORDER BY l.compte_code`,
      params,
    )).rows.map((l) => ({ compte_code: l.compte_code, debit_minor: Number(l.debit), credit_minor: Number(l.credit) }));
    return {
      periode: req.query.periode ?? null,
      comptes: lignes,
      total_debit_minor: lignes.reduce((s, l) => s + l.debit_minor, 0),
      total_credit_minor: lignes.reduce((s, l) => s + l.credit_minor, 0),
    };
  });

  // ── Plan comptable ──────────────────────────────────────────
  app.get('/compta/plan', { preHandler: lectureG }, async () => {
    const lignes = (await q('SELECT * FROM compta_plan ORDER BY code')).rows;
    return {
      plan: lignes.map((p) => ({
        id: p.id, code: p.code, libelle: p.libelle, type: p.type,
        parent_code: p.parent_code, actif: p.actif,
      })),
    };
  });

  app.post('/compta/plan', { preHandler: ecritureG }, async (req, reply) => {
    const b = z.object({
      code: z.string().trim().min(1).max(20),
      libelle: z.string().trim().min(1).max(200),
      type: z.enum(['actif', 'passif', 'fonds', 'produit', 'charge']),
      parent_code: z.string().trim().max(20).nullish(),
    }).parse(req.body ?? {});
    const cree = await tx(async (c) => {
      const row = (await c.query(
        'INSERT INTO compta_plan (code, libelle, type, parent_code) VALUES ($1,$2,$3,$4) RETURNING *',
        [b.code, b.libelle, b.type, b.parent_code ?? null],
      )).rows[0];
      await auditCompta(c, req, 'plan.cree', 'compta_plan', row.id, null, { code: b.code });
      return row;
    });
    return reply.code(201).send({ plan: { id: cree.id, code: cree.code, libelle: cree.libelle, type: cree.type, parent_code: cree.parent_code, actif: cree.actif } });
  });

  app.patch('/compta/plan/:id', { preHandler: ecritureG }, async (req) => {
    const b = z.object({
      libelle: z.string().trim().min(1).max(200).optional(),
      actif: z.boolean().optional(),
    }).parse(req.body ?? {});
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Compte introuvable.');
    const maj = await tx(async (c) => {
      const avant = (await c.query('SELECT * FROM compta_plan WHERE id = $1 FOR UPDATE', [req.params.id])).rows[0];
      if (!avant) throw httpError(404, 'Compte introuvable.');
      const sets = [];
      const params = [];
      if (b.libelle !== undefined) { params.push(b.libelle); sets.push(`libelle = $${params.length}`); }
      if (b.actif !== undefined) { params.push(b.actif); sets.push(`actif = $${params.length}`); }
      if (!sets.length) return avant;
      params.push(req.params.id);
      const row = (await c.query(`UPDATE compta_plan SET ${sets.join(', ')} WHERE id = $${params.length} RETURNING *`, params)).rows[0];
      await auditCompta(c, req, 'plan.modifie', 'compta_plan', row.id,
        { libelle: avant.libelle, actif: avant.actif }, { libelle: row.libelle, actif: row.actif });
      return row;
    });
    return { plan: { id: maj.id, code: maj.code, libelle: maj.libelle, type: maj.type, parent_code: maj.parent_code, actif: maj.actif } };
  });

  // ── Écritures manuelles et extourne, RG04, RG05, RG06 ──────
  app.post('/compta/ecritures', { preHandler: ecritureG }, async (req, reply) => {
    const b = z.object({
      date_ecriture: dateSchema,
      libelle: z.string().trim().min(1).max(500),
      journal: z.enum(COMPTA_JOURNAUX).default('od'),
      devise: deviseSchema.default(COMPTA_DEVISE_DEFAUT),
      lignes: z.array(z.object({
        compte_code: z.string().trim().min(1).max(20),
        libelle: z.string().trim().min(1).max(300),
        debit_minor: z.number().int().min(0).default(0),
        credit_minor: z.number().int().min(0).default(0),
      })).min(2).max(50),
    }).parse(req.body ?? {});
    const cree = await tx(async (c) => {
      await verifierDevise(c, b.devise);
      const ecriture = await creerEcriture(c, req, {
        dateEcriture: b.date_ecriture, libelle: b.libelle, journal: b.journal,
        devise: b.devise, lignes: b.lignes, transactionId: null,
      });
      await auditCompta(c, req, 'ecriture.creee', 'compta_ecritures', ecriture.id, null,
        { reference: ecriture.reference, journal: b.journal });
      return ecriture;
    });
    const detail = (await q(
      `SELECT e.*, COALESCE(json_agg(json_build_object('compte_code', l.compte_code, 'libelle', l.libelle, 'debit_minor', l.debit_minor, 'credit_minor', l.credit_minor) ORDER BY l.id) FILTER (WHERE l.id IS NOT NULL), '[]') AS lignes
       FROM compta_ecritures e LEFT JOIN compta_lignes l ON l.ecriture_id = e.id WHERE e.id = $1 GROUP BY e.id`,
      [cree.id],
    )).rows[0];
    return reply.code(201).send({ ecriture: formaterEcriture(detail) });
  });

  app.post('/compta/ecritures/:id/extourner', { preHandler: ecritureG }, async (req) => {
    const { motif } = z.object({ motif: z.string().trim().min(3).max(500) }).parse(req.body ?? {});
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Écriture introuvable.');
    const resultat = await tx(async (c) => {
      const orig = (await c.query('SELECT * FROM compta_ecritures WHERE id = $1 FOR UPDATE', [req.params.id])).rows[0];
      if (!orig) throw httpError(404, 'Écriture introuvable.');
      if (orig.statut === 'extournee') throw httpError(409, 'Écriture déjà extournée.');
      await exigerPeriodeOuverte(c, orig.periode);
      const lignesOrig = (await c.query('SELECT * FROM compta_lignes WHERE ecriture_id = $1 ORDER BY id', [orig.id])).rows;
      const dateInverse = orig.date_ecriture instanceof Date ? orig.date_ecriture.toISOString().slice(0, 10) : String(orig.date_ecriture).slice(0, 10);
      const inverse = await creerEcriture(c, req, {
        dateEcriture: dateInverse,
        libelle: `Extourne de ${orig.reference} : ${motif}`,
        journal: orig.journal,
        devise: orig.devise,
        transactionId: orig.transaction_id,
        lignes: lignesOrig.map((l) => ({
          compte_code: l.compte_code, libelle: l.libelle,
          debit_minor: Number(l.credit_minor), credit_minor: Number(l.debit_minor),
        })),
      });
      const marque = (await c.query(
        "UPDATE compta_ecritures SET statut = 'extournee' WHERE id = $1 RETURNING *", [orig.id],
      )).rows[0];
      await auditCompta(c, req, 'ecriture.extournee', 'compta_ecritures', orig.id,
        { statut: 'comptabilisee' }, { statut: 'extournee', contre_ecriture: inverse.reference }, motif);
      return { originale: marque, contre_ecriture: inverse };
    });
    return { ecriture: formaterEcriture({ ...resultat.originale, lignes: [] }), contre_ecriture: resultat.contre_ecriture };
  });

  // ── États financiers, présentation OBNL ─────────────────────
  // Totaux par type de compte du plan, convertis dans la
  // devise demandée, CAD par défaut, devise de référence.
  // Chaque groupe (type, devise d'origine) est converti une
  // seule fois, taux mis en cache, jamais de flottant.
  async function totauxParType(req, periode, exercice, deviseCible = COMPTA_DEVISE_REFERENCE) {
    const params = [];
    const conditions = ["e.statut = 'comptabilisee'"];
    if (periode) { params.push(periode); conditions.push(`e.periode = $${params.length}`); }
    if (exercice) { params.push(String(exercice)); conditions.push(`to_char(e.date_ecriture, 'YYYY') = $${params.length}`); }
    const lignes = (await q(
      `SELECT p.type, e.devise, COALESCE(SUM(l.debit_minor),0)::bigint AS debit, COALESCE(SUM(l.credit_minor),0)::bigint AS credit
       FROM compta_lignes l JOIN compta_ecritures e ON e.id = l.ecriture_id
       LEFT JOIN compta_plan p ON p.code = l.compte_code
       WHERE ${conditions.join(' AND ')} GROUP BY p.type, e.devise`,
      params,
    )).rows;
    const convertirGroupe = async (montant, depuis) => {
      if (montant === 0 || depuis === deviseCible) return montant;
      // Pivot CAD si aucune paire directe n'existe.
      return convertirDevise(q, montant, depuis, deviseCible);
    };
    const tot = { actif: 0, passif: 0, fonds: 0, produit: 0, charge: 0 };
    for (const l of lignes) {
      const type = l.type ?? 'actif';
      if (tot[type] === undefined) continue;
      try {
        const debit = await convertirGroupe(Number(l.debit), l.devise);
        const credit = await convertirGroupe(Number(l.credit), l.devise);
        tot[type] += debit - credit;
      } catch {
        // Groupe sans taux vers la devise demandée : il est
        // ignoré, comme un solde sans taux dans le tableau
        // de bord, plutôt que de mélanger deux devises.
        continue;
      }
    }
    return tot;
  }

  // Devise demandée pour un état : CAD reste la référence
  // et le défaut, toute autre devise acceptée est honorée.
  function lireDeviseEtat(req) {
    const devise = typeof req.query.devise === 'string' ? req.query.devise.toUpperCase() : '';
    return COMPTA_DEVISES.includes(devise) && devise !== 'ECO' ? devise : COMPTA_DEVISE_REFERENCE;
  }

  function lirePeriodeExercice(req) {
    const periode = typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode) ? req.query.periode : null;
    const exercice = typeof req.query.exercice === 'string' && /^\d{4}$/.test(req.query.exercice) ? req.query.exercice : null;
    return { periode, exercice };
  }

  app.get('/compta/etats/bilan', { preHandler: lectureG }, async (req) => {
    const { periode, exercice } = lirePeriodeExercice(req);
    const devise = lireDeviseEtat(req);
    const tot = await totauxParType(req, periode, exercice, devise);
    // Actif net : trésorerie et créances (débit net des comptes
    // d'actif). Fonds associatifs et dettes au passif.
    const actif = tot.actif;
    const fonds = -tot.fonds;
    const dettes = -tot.passif;
    const excedent = (-tot.produit) - tot.charge;
    return {
      periode, exercice, devise,
      actif: { tresorerie_et_actif: actif, total: actif },
      passif_et_actif_net: { fonds_associatifs: fonds, dettes: dettes, excedent_periode: excedent, total: fonds + dettes + excedent },
      equilibre: actif === fonds + dettes + excedent,
    };
  });

  app.get('/compta/etats/resultat', { preHandler: lectureG }, async (req) => {
    const { periode, exercice } = lirePeriodeExercice(req);
    const devise = lireDeviseEtat(req);
    const tot = await totauxParType(req, periode, exercice, devise);
    const produits = -tot.produit;
    const charges = tot.charge;
    return {
      periode, exercice, devise,
      produits_minor: produits, charges_minor: charges,
      excedent_minor: produits - charges,
    };
  });

  app.get('/compta/etats/tresorerie', { preHandler: lectureG }, async (req) => {
    const { periode, exercice } = lirePeriodeExercice(req);
    const deviseDemandee = lireDeviseEtat(req);
    const params = [];
    const conditions = [];
    if (periode) { params.push(periode); conditions.push(`to_char(date_operation, 'YYYY-MM') = $${params.length}`); }
    if (exercice) { params.push(String(exercice)); conditions.push(`to_char(date_operation, 'YYYY') = $${params.length}`); }
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const agg = (await q(
      `SELECT
         COALESCE(SUM(CASE WHEN type = 'recette' AND statut = 'comptabilisee' THEN montant_ref_minor ELSE 0 END),0)::bigint AS entrees,
         COALESCE(SUM(CASE WHEN type = 'depense' AND statut IN ('payee','comptabilisee') THEN montant_ref_minor ELSE 0 END),0)::bigint AS sorties
       FROM compta_transactions ${ou}`,
      params,
    )).rows[0];
    const comptes = (await q('SELECT * FROM compta_comptes WHERE actif')).rows;
    let soldeCloture = 0;
    for (const cpt of comptes) {
      const s = await soldeCompte(q, cpt);
      soldeCloture += cpt.devise === deviseDemandee ? s : await convertirDevise(q, s, cpt.devise, deviseDemandee).catch(() => 0);
    }
    // Entrées et sorties sont conservées en CAD, devise de
    // référence : on les convertit dans la devise demandée,
    // sans taux on garde le CAD et on l'affiche tel quel.
    let devise = deviseDemandee;
    let entrees = Number(agg.entrees);
    let sorties = Number(agg.sorties);
    if (deviseDemandee !== COMPTA_DEVISE_REFERENCE) {
      try {
        entrees = await convertirDevise(q, entrees, COMPTA_DEVISE_REFERENCE, deviseDemandee);
        sorties = await convertirDevise(q, sorties, COMPTA_DEVISE_REFERENCE, deviseDemandee);
      } catch {
        devise = COMPTA_DEVISE_REFERENCE;
        entrees = Number(agg.entrees);
        sorties = Number(agg.sorties);
        soldeCloture = 0;
        for (const cpt of comptes) {
          const s = await soldeCompte(q, cpt);
          soldeCloture += cpt.devise === COMPTA_DEVISE_REFERENCE ? s : await convertirDevise(q, s, cpt.devise, COMPTA_DEVISE_REFERENCE).catch(() => 0);
        }
      }
    }
    return {
      periode, exercice, devise,
      entrees_exploitation_minor: entrees,
      sorties_exploitation_minor: sorties,
      variation_nette_minor: entrees - sorties,
      solde_cloture_minor: soldeCloture,
    };
  });

  // ── Rapports ────────────────────────────────────────────────
  function echapperCsv(v) {
    const s = String(v ?? '');
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }

  async function lignesRapport(type, req) {
    const periode = typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode) ? req.query.periode : null;
    const dept = scopeDept(req) ?? (typeof req.query.departement_id === 'string' && UUID_RE.test(req.query.departement_id) ? req.query.departement_id : null);
    const params = [];
    const conditions = [];
    if (periode) { params.push(periode); conditions.push(`to_char(date_operation, 'YYYY-MM') = $${params.length}`); }
    if (dept) { params.push(dept); conditions.push(`departement_id = $${params.length}`); }
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    if (type === 'balance') {
      const b = await q(`SELECT 'balance' AS t`, []);
      void b;
      const lignes = (await q(
        `SELECT l.compte_code, COALESCE(SUM(l.debit_minor),0)::bigint AS debit, COALESCE(SUM(l.credit_minor),0)::bigint AS credit
         FROM compta_lignes l JOIN compta_ecritures e ON e.id = l.ecriture_id
         WHERE e.statut = 'comptabilisee' ${periode ? `AND e.periode = '${periode}'` : ''}
         GROUP BY l.compte_code ORDER BY l.compte_code`,
      )).rows;
      return {
        titre: 'Balance générale', colonnes: ['Compte', 'Débit', 'Crédit'],
        lignes: lignes.map((l) => [l.compte_code, Number(l.debit), Number(l.credit)]),
      };
    }
    if (type === 'grand-livre') {
      const lignes = (await q(
        `SELECT e.reference, e.date_ecriture, l.compte_code, l.libelle, l.debit_minor, l.credit_minor
         FROM compta_lignes l JOIN compta_ecritures e ON e.id = l.ecriture_id
         WHERE e.statut = 'comptabilisee' ${periode ? `AND e.periode = '${periode}'` : ''}
         ORDER BY l.compte_code, e.date_ecriture`,
      )).rows;
      return {
        titre: 'Grand livre', colonnes: ['Écriture', 'Date', 'Compte', 'Libellé', 'Débit', 'Crédit'],
        lignes: lignes.map((l) => [l.reference, l.date_ecriture instanceof Date ? l.date_ecriture.toISOString().slice(0, 10) : l.date_ecriture, l.compte_code, l.libelle, Number(l.debit_minor), Number(l.credit_minor)]),
      };
    }
    if (type === 'budgets') {
      const budgets = (await q(
        `SELECT * FROM compta_budgets ${dept ? 'WHERE departement_id = $1' : ''} ORDER BY annee DESC, nom`, dept ? [dept] : [],
      )).rows;
      const lignes = [];
      for (const b of budgets) {
        const d = await detailBudget(b);
        lignes.push([d.nom, d.annee, d.mois ?? '', d.prevu_minor, d.paye_minor, d.engage_minor, d.disponible_minor, d.consomme_pct]);
      }
      return {
        titre: 'Rapport des budgets', colonnes: ['Budget', 'Année', 'Mois', 'Prévu', 'Payé', 'Engagé', 'Disponible', 'Consommé %'],
        lignes,
      };
    }
    if (type === 'en-attente') {
      const lignes = (await q(
        `SELECT reference, date_operation, libelle, montant_minor, devise, statut FROM compta_transactions
         WHERE type = 'depense' AND statut IN ('en_attente','validee_1','validee_2','a_payer') ${dept ? 'AND departement_id = $1' : ''} ORDER BY date_operation`,
        dept ? [dept] : [],
      )).rows;
      return {
        titre: 'Opérations en attente', colonnes: ['Référence', 'Date', 'Libellé', 'Montant', 'Devise', 'Statut'],
        lignes: lignes.map((l) => [l.reference, l.date_operation instanceof Date ? l.date_operation.toISOString().slice(0, 10) : l.date_operation, l.libelle, Number(l.montant_minor), l.devise, l.statut]),
      };
    }
    if (type === 'bilan' || type === 'resultat' || type === 'tresorerie') {
      const tot = await totauxParType(req, periode, null);
      if (type === 'bilan') {
        return {
          titre: 'Bilan comptable', colonnes: ['Poste', 'Montant (CAD)'],
          lignes: [['Actif', tot.actif], ['Fonds associatifs', -tot.fonds], ['Dettes', -tot.passif], ['Excédent de la période', (-tot.produit) - tot.charge]],
        };
      }
      if (type === 'resultat') {
        return {
          titre: 'Compte de résultat', colonnes: ['Poste', 'Montant (CAD)'],
          lignes: [['Produits', -tot.produit], ['Charges', tot.charge], ['Excédent', (-tot.produit) - tot.charge]],
        };
      }
      return {
        titre: 'État de trésorerie', colonnes: ['Poste', 'Montant (CAD)'],
        lignes: [['Actif net', tot.actif], ['Produits', -tot.produit], ['Charges', tot.charge]],
      };
    }
    // recettes, depenses, departement, evenement : lignes de transactions.
    const typeTx = type === 'recettes' ? 'recette' : type === 'depenses' ? 'depense' : null;
    const condTx = [...conditions];
    const paramsTx = [...params];
    if (typeTx) { paramsTx.push(typeTx); condTx.push(`type = $${paramsTx.length}`); }
    // Rapport événement : filtre par activité, nom libre saisi
    // dans le formulaire, comme les écrans de la maquette.
    if (type === 'evenement' && typeof req.query.activite === 'string' && req.query.activite.trim() !== '') {
      paramsTx.push(req.query.activite.trim()); condTx.push(`activite = $${paramsTx.length}`);
    }
    const ouTx = condTx.length ? `WHERE ${condTx.join(' AND ')}` : '';
    const lignes = (await q(
      `SELECT reference, date_operation, libelle, categorie, montant_minor, devise, montant_ref_minor, statut
       FROM compta_transactions ${ouTx} ORDER BY date_operation`,
      paramsTx,
    )).rows;
    return {
      titre: `Rapport ${type}`,
      colonnes: ['Référence', 'Date', 'Libellé', 'Catégorie', 'Montant', 'Devise', 'Montant (CAD)', 'Statut'],
      lignes: lignes.map((l) => [l.reference, l.date_operation instanceof Date ? l.date_operation.toISOString().slice(0, 10) : l.date_operation, l.libelle, l.categorie, Number(l.montant_minor), l.devise, Number(l.montant_ref_minor), l.statut]),
    };
  }

  app.get('/compta/rapports/:type', { preHandler: lectureG }, async (req, reply) => {
    const type = req.params.type;
    if (!COMPTA_TYPES_RAPPORT.includes(type)) throw httpError(404, 'Rapport introuvable.');
    const format = ['csv', 'xlsx', 'pdf'].includes(req.query.format) ? req.query.format : 'csv';
    const rapport = await lignesRapport(type, req);
    const nom = `compta-${type}-${new Date().toISOString().slice(0, 10)}`;
    if (format === 'xlsx') {
      const tampon = genererXlsx(rapport.titre, rapport.colonnes, rapport.lignes);
      return reply.type('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
        .header('Content-Disposition', `attachment; filename="${nom}.xlsx"`).send(tampon);
    }
    if (format === 'pdf') {
      const tampon = await genererPdfExport(rapport.titre, rapport.colonnes, rapport.lignes);
      return reply.type('application/pdf')
        .header('Content-Disposition', `attachment; filename="${nom}.pdf"`).send(tampon);
    }
    const csv = [rapport.colonnes.map(echapperCsv).join(';'), ...rapport.lignes.map((l) => l.map(echapperCsv).join(';'))].join('\n');
    return reply.type('text/csv; charset=utf-8')
      .header('Content-Disposition', `attachment; filename="${nom}.csv"`).send(csv);
  });

  // ── Devises ─────────────────────────────────────────────────
  app.get('/compta/devises', { preHandler: lectureG }, async () => {
    const lignes = (await q(
      `SELECT DISTINCT ON (devise_source, devise_cible) devise_source, devise_cible, taux_million, date_taux, actif
       FROM compta_taux ORDER BY devise_source, devise_cible, date_taux DESC, cree_le DESC`,
    )).rows;
    return {
      devise_defaut: COMPTA_DEVISE_DEFAUT,
      devise_reference: COMPTA_DEVISE_REFERENCE,
      taux: lignes.map((t) => ({
        devise_source: t.devise_source, devise_cible: t.devise_cible,
        taux_million: t.taux_million == null ? null : Number(t.taux_million),
        date_taux: t.date_taux instanceof Date ? t.date_taux.toISOString().slice(0, 10) : t.date_taux,
        actif: t.actif,
      })),
    };
  });

  app.post('/compta/devises/taux', { preHandler: ecritureG }, async (req, reply) => {
    const b = z.object({
      devise_source: deviseSchema,
      devise_cible: deviseSchema.default(COMPTA_DEVISE_REFERENCE),
      taux_million: z.number().int().positive(),
      date_taux: dateSchema.default(new Date().toISOString().slice(0, 10)),
    }).parse(req.body ?? {});
    if (b.devise_source === 'ECO' || b.devise_cible === 'ECO') {
      const ecoActif = (await q('SELECT eco_actif FROM compta_parametres LIMIT 1')).rows[0]?.eco_actif === true;
      if (!ecoActif) throw httpError(400, 'La devise ECO n’est pas encore active.');
    }
    const cree = await tx(async (c) => {
      const row = (await c.query(
        `INSERT INTO compta_taux (devise_source, devise_cible, taux_million, date_taux, cree_par)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [b.devise_source, b.devise_cible, b.taux_million, b.date_taux, req.user.sub],
      )).rows[0];
      await auditCompta(c, req, 'taux.cree', 'compta_taux', row.id, null,
        { devise_source: b.devise_source, devise_cible: b.devise_cible, taux_million: b.taux_million });
      return row;
    });
    return reply.code(201).send({
      taux: {
        id: cree.id, devise_source: cree.devise_source, devise_cible: cree.devise_cible,
        taux_million: Number(cree.taux_million),
        date_taux: cree.date_taux instanceof Date ? cree.date_taux.toISOString().slice(0, 10) : cree.date_taux,
      },
    });
  });

  app.get('/compta/devises/convertir', { preHandler: lectureG }, async (req) => {
    const b = z.object({
      montant_minor: z.coerce.number().int().positive(),
      depuis: deviseSchema,
      vers: deviseSchema.default(COMPTA_DEVISE_REFERENCE),
    }).parse(req.query ?? {});
    const taux = await tauxPour(q, b.depuis, b.vers);
    return {
      montant_minor: b.montant_minor, depuis: b.depuis, vers: b.vers,
      taux_million: taux.taux_million, date_taux: taux.date_taux,
      montant_converti_minor: convertirMinor(b.montant_minor, taux.taux_million),
    };
  });

  // ── Audit, lecture seule ────────────────────────────────────
  app.get('/compta/audit', { preHandler: lectureG }, async (req) => {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limite = Math.min(100, Math.max(1, Number(req.query.limite) || 20));
    const conditions = [];
    const params = [];
    if (typeof req.query.objet === 'string' && req.query.objet.trim() !== '') { params.push(req.query.objet.trim()); conditions.push(`objet_type = $${params.length}`); }
    if (typeof req.query.acteur === 'string' && UUID_RE.test(req.query.acteur)) { params.push(req.query.acteur); conditions.push(`acteur_id = $${params.length}`); }
    // Filtre periode AAAA-MM sur la date de la trace.
    if (typeof req.query.periode === 'string' && PERIODE_RE.test(req.query.periode)) { params.push(req.query.periode); conditions.push(`to_char(cree_le, 'YYYY-MM') = $${params.length}`); }
    const ou = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const total = (await q(`SELECT COUNT(*)::int AS n FROM compta_audit ${ou}`, params)).rows[0].n;
    const lignes = (await q(
      `SELECT * FROM compta_audit ${ou} ORDER BY cree_le DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limite, (page - 1) * limite],
    )).rows;
    return {
      audit: lignes.map((a) => ({
        id: a.id, acteur_id: a.acteur_id, action: a.action, objet_type: a.objet_type, objet_id: a.objet_id,
        avant: a.avant, apres: a.apres, justification: a.justification,
        cree_le: a.cree_le instanceof Date ? a.cree_le.toISOString() : String(a.cree_le ?? ''),
      })),
      total, page, limite,
    };
  });

  // ── Paramètres ──────────────────────────────────────────────
  app.get('/compta/parametres', { preHandler: lectureG }, async () => {
    const p = (await q('SELECT * FROM compta_parametres LIMIT 1')).rows[0];
    if (!p) throw httpError(404, 'Paramètres introuvables.');
    const fermees = (await q(
      "SELECT annee, mois FROM compta_periodes WHERE statut = 'cloturee' ORDER BY annee, mois",
    )).rows.map((r) => `${r.annee}-${String(r.mois).padStart(2, '0')}`);
    return {
      parametres: {
        devise_defaut: p.devise_defaut, devise_reference: p.devise_reference,
        eco_actif: p.eco_actif, seuils: p.seuils, exercice: p.exercice,
        periodes_cloturees: fermees,
      },
    };
  });

  app.patch('/compta/parametres', { preHandler: adminGeneralG }, async (req) => {
    const b = z.object({
      devise_defaut: deviseSchema.optional(),
      eco_actif: z.boolean().optional(),
      seuils: z.array(z.number().int().min(1).max(100)).max(5).optional(),
      exercice: z.number().int().min(2000).max(2100).optional(),
    }).parse(req.body ?? {});
    const maj = await tx(async (c) => {
      const avant = (await c.query('SELECT * FROM compta_parametres LIMIT 1 FOR UPDATE')).rows[0];
      if (!avant) throw httpError(404, 'Paramètres introuvables.');
      const sets = [];
      const params = [];
      if (b.devise_defaut !== undefined) { params.push(b.devise_defaut); sets.push(`devise_defaut = $${params.length}`); }
      if (b.eco_actif !== undefined) { params.push(b.eco_actif); sets.push(`eco_actif = $${params.length}`); }
      if (b.seuils !== undefined) { params.push(b.seuils); sets.push(`seuils = $${params.length}`); }
      if (b.exercice !== undefined) { params.push(b.exercice); sets.push(`exercice = $${params.length}`); }
      if (!sets.length) return avant;
      const row = (await c.query(`UPDATE compta_parametres SET ${sets.join(', ')} RETURNING *`, params)).rows[0];
      await auditCompta(c, req, 'parametres.modifies', 'compta_parametres', row.id,
        { devise_defaut: avant.devise_defaut, eco_actif: avant.eco_actif },
        { devise_defaut: row.devise_defaut, eco_actif: row.eco_actif });
      return row;
    });
    return {
      parametres: {
        devise_defaut: maj.devise_defaut, devise_reference: maj.devise_reference,
        eco_actif: maj.eco_actif, seuils: maj.seuils, exercice: maj.exercice,
      },
    };
  });

  // ── Périodes ────────────────────────────────────────────────
  app.post('/compta/periodes/:id/cloturer', { preHandler: adminGeneralG }, async (req) => {
    const id = req.params.id ?? '';
    const maj = await tx(async (c) => {
      // L'interface demande AAAA-MM, l'identifiant reste accepté.
      let avant;
      if (PERIODE_RE.test(id)) {
        const [annee, mois] = id.split('-').map(Number);
        avant = (await c.query('SELECT * FROM compta_periodes WHERE annee = $1 AND mois = $2 FOR UPDATE', [annee, mois])).rows[0];
      } else if (UUID_RE.test(id)) {
        avant = (await c.query('SELECT * FROM compta_periodes WHERE id = $1 FOR UPDATE', [id])).rows[0];
      }
      if (!avant) throw httpError(404, 'Période introuvable.');
      if (avant.statut === 'cloturee') throw httpError(409, 'Période déjà clôturée.');
      const row = (await c.query(
        "UPDATE compta_periodes SET statut = 'cloturee', cloturee_par = $2, cloturee_le = now() WHERE id = $1 RETURNING *",
        [avant.id, req.user.sub],
      )).rows[0];
      await auditCompta(c, req, 'periode.cloturee', 'compta_periodes', row.id,
        { statut: 'ouverte' }, { statut: 'cloturee' });
      return row;
    });
    await notifierAdminsGeneraux('Clôture comptable', 'Une période comptable vient d’être clôturée.');
    return {
      periode: {
        id: maj.id, annee: maj.annee, mois: maj.mois, statut: maj.statut,
        cloturee_par: maj.cloturee_par,
        cloturee_le: maj.cloturee_le instanceof Date ? maj.cloturee_le.toISOString() : String(maj.cloturee_le ?? ''),
      },
    };
  });

  // ── Import d'historique, idempotent par référence ───────────
  app.post('/compta/import-historique', { preHandler: ecritureG }, async (req) => {
    const { champs, fichier } = await lireMultipart(req, { maxOctets: 5 * 1024 * 1024 });
    if (!fichier) throw httpError(400, 'Fichier CSV obligatoire.');
    const rangees = analyserCsv(fichier.octets.toString('utf8'));
    const compteDefaut = champs.compte_id && UUID_RE.test(champs.compte_id)
      ? champs.compte_id
      : (await q('SELECT id FROM compta_comptes WHERE actif ORDER BY cree_le LIMIT 1')).rows[0]?.id;
    if (!compteDefaut) throw httpError(400, 'Aucun compte pour l’import.');
    let importes = 0;
    let ignores = 0;
    for (const r of rangees) {
      const reference = String(r.reference || '').trim();
      const date = String(r.date || '').trim();
      const libelle = String(r.libelle || '').trim();
      const categorie = String(r.categorie || '').trim() || 'Autres revenus';
      const montant = Number(String(r.montant ?? '').replace(/\s/g, '').replace(',', '.'));
      const devise = String(r.devise || 'XOF').trim().toUpperCase();
      const type = String(r.type || 'recette').trim().toLowerCase();
      if (!reference || !DATE_RE.test(date) || !libelle || !Number.isInteger(montant) || montant <= 0
        || !COMPTA_DEVISES.includes(devise) || !['recette', 'depense'].includes(type)) {
        ignores += 1;
        continue;
      }
      try {
        const ok = await tx(async (c) => {
          const existe = (await c.query('SELECT id FROM compta_transactions WHERE reference = $1', [reference])).rows[0];
          if (existe) return false;
          if (await periodeCloturee(c, periodeDe(date))) return false;
          await verifierDevise(c, devise);
          const compte = (await c.query('SELECT * FROM compta_comptes WHERE id = $1', [compteDefaut])).rows[0];
          if (!compte) throw httpError(400, 'Compte introuvable.');
          const taux = await tauxPour(c, devise, COMPTA_DEVISE_REFERENCE);
          const row = (await c.query(
            `INSERT INTO compta_transactions (reference, type, libelle, categorie, montant_minor, devise, taux_million, date_taux, montant_ref_minor,
               date_operation, compte_id, demandeur_id, statut, cree_par)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,'comptabilisee',$12) RETURNING *`,
            [reference, type, libelle, categorie, montant, devise, taux.taux_million, taux.date_taux,
              convertirMinor(montant, taux.taux_million), date, compteDefaut, req.user.sub],
          )).rows[0];
          await creerEcriture(c, req, {
            dateEcriture: date,
            libelle,
            journal: type === 'recette' ? 'recettes' : 'depenses',
            devise,
            transactionId: row.id,
            lignes: type === 'recette'
              ? [
                { compte_code: codePlanCompte(compte.type), libelle: compte.libelle, debit_minor: montant, credit_minor: 0 },
                { compte_code: codePlanProduit(categorie), libelle: categorie, debit_minor: 0, credit_minor: montant },
              ]
              : [
                { compte_code: codePlanCharge(categorie), libelle: categorie, debit_minor: montant, credit_minor: 0 },
                { compte_code: codePlanCompte(compte.type), libelle: compte.libelle, debit_minor: 0, credit_minor: montant },
              ],
          });
          await auditCompta(c, req, 'transaction.importee', 'compta_transactions', row.id, null, { reference });
          return true;
        });
        if (ok) importes += 1;
        else ignores += 1;
      } catch {
        ignores += 1;
      }
    }
    return { importes, ignores };
  });

  // ── Rôles comptables ────────────────────────────────────────
  app.get('/compta/roles', { preHandler: lectureG }, async () => {
    const lignes = (await q(
      `SELECT r.*, m.nom_complet AS membre_nom FROM compta_roles r
       LEFT JOIN membres m ON m.id = r.membre_id ORDER BY r.cree_le`,
    )).rows;
    return {
      roles: lignes.map((r) => ({
        id: r.id, membre_id: r.membre_id, membre_nom: r.membre_nom ?? null,
        role: r.role, departement_id: r.departement_id,
        cree_le: r.cree_le instanceof Date ? r.cree_le.toISOString() : String(r.cree_le ?? ''),
      })),
    };
  });

  app.post('/compta/roles', { preHandler: adminGeneralG }, async (req, reply) => {
    const b = z.object({
      membre_id: uuid,
      role: z.enum(COMPTA_ROLES),
      departement_id: z.string().regex(UUID_RE).nullish(),
    }).parse(req.body ?? {});
    if (b.role === 'responsable_departement' && !b.departement_id) throw httpError(400, 'Un responsable a un département.');
    const cree = await tx(async (c) => {
      const membre = (await c.query('SELECT id FROM membres WHERE id = $1', [b.membre_id])).rows[0];
      if (!membre) throw httpError(404, 'Membre introuvable.');
      if (b.departement_id) {
        const d = (await c.query('SELECT id FROM compta_departements WHERE id = $1', [b.departement_id])).rows[0];
        if (!d) throw httpError(404, 'Département introuvable.');
      }
      const row = (await c.query(
        `INSERT INTO compta_roles (membre_id, role, departement_id, cree_par)
         VALUES ($1,$2,$3,$4)
         ON CONFLICT (membre_id) DO UPDATE SET role = EXCLUDED.role, departement_id = EXCLUDED.departement_id
         RETURNING *`,
        [b.membre_id, b.role, b.departement_id ?? null, req.user.sub],
      )).rows[0];
      await auditCompta(c, req, 'role.attribue', 'compta_roles', row.id, null,
        { membre_id: b.membre_id, role: b.role });
      return row;
    });
    return reply.code(201).send({
      role: {
        id: cree.id, membre_id: cree.membre_id, role: cree.role, departement_id: cree.departement_id,
      },
    });
  });

  app.delete('/compta/roles/:id', { preHandler: adminGeneralG }, async (req) => {
    if (!UUID_RE.test(req.params.id ?? '')) throw httpError(404, 'Rôle introuvable.');
    await tx(async (c) => {
      const avant = (await c.query('SELECT * FROM compta_roles WHERE id = $1', [req.params.id])).rows[0];
      if (!avant) throw httpError(404, 'Rôle introuvable.');
      await c.query('DELETE FROM compta_roles WHERE id = $1', [req.params.id]);
      await auditCompta(c, req, 'role.retire', 'compta_roles', req.params.id,
        { membre_id: avant.membre_id, role: avant.role }, null);
    });
    return { supprime: true };
  });
}
