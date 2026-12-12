// Jeux bibliques, 11 déc. 2026, maquette validée : banque de
// questions, duels, défi cellule, paliers avec jokers,
// progression et classement doux. Garde membreG partout, le
// visiteur est refusé, req.user.mid requis sur chaque route.
// Écritures auditées. Aucun message libre entre membres :
// blocage et signalement à motifs fermés seulement.
import crypto from 'node:crypto';

export const LANGUES_JEUX = ['fr', 'en'];
export const NIVEAUX_JEUX = ['débutant', 'moyen', 'avancé'];
export const QUESTIONS_DUEL = 10;
export const QUESTIONS_DEFI = 10;
export const QUESTIONS_PALIER = 15;
export const TEMPS_QUESTION_DUEL_MS = 20000;
export const DUREE_INVITATION_MS = 48 * 3600 * 1000;
export const DUREE_DEFI_MS = 7 * 24 * 3600 * 1000;
export const DUREE_AIDE_MS = 60000;
export const MIN_PARTICIPANTS_DEFI = 5;
export const MAX_INVITATIONS_SEMAINE = 2;
export const MOTIFS_SIGNALEMENT = ['triche', 'propos', 'harcelement', 'autre'];
export const TYPES_JOKER = ['cinquante', 'public', 'cellule'];
// Points de connaissance : bonne réponse de duel 10, de palier
// 20. Le défi cellule ne donne aucun point, badge seulement.
export const POINTS_BONNE_DUEL = 10;
export const POINTS_BONNE_PALIER = 20;

// ── Aides pures, testées sans base ──────────────────────────

// Niveau d'une question de palier selon son rang, 1 à 15 :
// 5 débutant, 5 moyen, 5 avancé, difficulté croissante.
export function niveauPalier(rang) {
  if (rang <= 5) return 'débutant';
  if (rang <= 10) return 'moyen';
  return 'avancé';
}

// Temps limite d'une question de palier, en secondes :
// 30 puis 45 puis 60 selon le rang.
export function tempsLimitePalier(rang) {
  if (rang <= 5) return 30;
  if (rang <= 10) return 45;
  return 60;
}

// Niveau gardé après un échec en palier : paliers de sécurité
// 5 et 10. Réussies vaut le nombre de bonnes réponses avant
// l'échec. En dessous de 5, le niveau gardé vaut 0.
export function niveauSecuritePalier(reussies) {
  if (reussies >= 10) return 10;
  if (reussies >= 5) return 5;
  return 0;
}

// Gagnant d'un duel terminé : score d'abord, temps total
// ensuite, le plus rapide gagne. Égalité si tout est égal.
// Chaque côté vaut { score, temps_ms }.
export function gagnantDuel(a, b) {
  if (a.score !== b.score) return a.score > b.score ? 'a' : 'b';
  if (a.temps_ms !== b.temps_ms) return a.temps_ms < b.temps_ms ? 'a' : 'b';
  return 'egalite';
}

// Résultat d'un côté du défi cellule : moyenne par
// participant, jamais le total, pour ne pas avantager la
// grande cellule. Classé seulement à partir de 5 participants.
export function moyenneDefi(scores) {
  const participants = scores.length;
  const total = scores.reduce((s, v) => s + v, 0);
  return {
    participants,
    total,
    moyenne: participants ? Math.round((total / participants) * 100) / 100 : 0,
    classe: participants >= MIN_PARTICIPANTS_DEFI,
  };
}

// Expiration d'une invitation de duel : 48 heures après sa
// création. Retourne une Date.
export function expirationInvitation(creeLe) {
  return new Date(new Date(creeLe).getTime() + DUREE_INVITATION_MS);
}

// Heures calmes, 22 h à 7 h, heure Africa/Abidjan. Pendant
// ces heures, notification par cloche seulement, pas de poussée.
export function heuresCalmes(date = new Date()) {
  const heure = parseInt(
    new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Abidjan',
      hour: 'numeric',
      hourCycle: 'h23',
    }).format(date),
    10,
  ) % 24;
  return heure >= 22 || heure < 7;
}

// Pourcentages d'une aide cellule ou d'un vote du public :
// tableau de choix 0 à 3, retourne 4 pourcentages entiers,
// somme 100 quand il y a au moins une réponse, sinon des zéros.
export function pourcentagesAide(choix) {
  const comptes = [0, 0, 0, 0];
  for (const c of choix) {
    if (Number.isInteger(c) && c >= 0 && c <= 3) comptes[c] += 1;
  }
  const total = comptes.reduce((s, v) => s + v, 0);
  if (!total) return [0, 0, 0, 0];
  const pct = comptes.map((n) => Math.floor((n / total) * 100));
  let reste = 100 - pct.reduce((s, v) => s + v, 0);
  // Le reste va aux plus grands comptes, un point à la fois.
  const ordre = [0, 1, 2, 3].sort((x, y) => comptes[y] - comptes[x]);
  for (const i of ordre) {
    if (reste <= 0) break;
    pct[i] += 1;
    reste -= 1;
  }
  return pct;
}

// Répartition neutre du joker public quand l'historique est
// trop petit : 50, 25, 15, 10, orientée vers la bonne réponse.
// Ce n'est pas une statistique réelle, la réponse de la route
// le dit avec source égale neutre.
export function pourcentagesPublicNeutres(bonneReponse) {
  const valeurs = [25, 15, 10];
  const pct = [0, 0, 0, 0];
  pct[bonneReponse] = 50;
  let i = 0;
  for (let k = 0; k < 4; k += 1) {
    if (k !== bonneReponse) {
      pct[k] = valeurs[i];
      i += 1;
    }
  }
  return pct;
}

// Niveau de connaissance depuis les points. Seuils simples,
// affichés tels quels dans la progression.
export function niveauDepuisPoints(points) {
  if (points >= 5000) return { niveau: 6, libelle: 'Maître de la Parole' };
  if (points >= 2500) return { niveau: 5, libelle: 'Enseignant' };
  if (points >= 1200) return { niveau: 4, libelle: 'Disciple affermi' };
  if (points >= 500) return { niveau: 3, libelle: 'Lecteur assidu' };
  if (points >= 150) return { niveau: 2, libelle: 'Apprenti' };
  return { niveau: 1, libelle: 'Débutant' };
}

// Référence biblique obligatoire, format livre chapitre:verset,
// par exemple Genèse 2:8 ou 1 Samuel 16:13.
export function referenceValide(reference) {
  return /^.+\s\d+:\d+(-\d+)?$/.test(String(reference ?? '').trim());
}

// Code court d'invitation, 6 caractères sans ambiguïté.
export function codeCourt() {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i += 1) {
    code += alphabet[crypto.randomInt(alphabet.length)];
  }
  return code;
}

// Mélange une copie du tableau, ordre propre à chaque joueur.
export function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(i + 1);
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// ── Migrations idempotentes, aussi dans schema.sql ──────────

export const MIGRATIONS_JEUX = [
  `CREATE TABLE IF NOT EXISTS jeux_questions (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    theme text NOT NULL,
    niveau text NOT NULL CHECK (niveau IN ('débutant', 'moyen', 'avancé')),
    enonce text NOT NULL,
    choix jsonb NOT NULL,
    bonne_reponse int NOT NULL CHECK (bonne_reponse BETWEEN 0 AND 3),
    reference text NOT NULL,
    explication text NOT NULL DEFAULT '',
    validee boolean NOT NULL DEFAULT false,
    cree_par uuid REFERENCES utilisateurs(id) ON DELETE SET NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_questions_langue_enonce UNIQUE (langue, enonce)
  )`,
  `CREATE INDEX IF NOT EXISTS ix_jeux_questions_filtre ON jeux_questions (langue, niveau, theme)`,
  `CREATE TABLE IF NOT EXISTS jeux_duels (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    code text NOT NULL UNIQUE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'invite'
      CHECK (statut IN ('invite', 'en_cours', 'termine', 'refuse', 'expire', 'abandonne')),
    createur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    adversaire_id uuid REFERENCES membres(id) ON DELETE CASCADE,
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    ordre_createur jsonb NOT NULL DEFAULT '[]'::jsonb,
    ordre_adversaire jsonb NOT NULL DEFAULT '[]'::jsonb,
    score_createur int NOT NULL DEFAULT 0,
    score_adversaire int NOT NULL DEFAULT 0,
    temps_createur_ms bigint NOT NULL DEFAULT 0,
    temps_adversaire_ms bigint NOT NULL DEFAULT 0,
    termine_createur boolean NOT NULL DEFAULT false,
    termine_adversaire boolean NOT NULL DEFAULT false,
    gagnant_id uuid REFERENCES membres(id) ON DELETE SET NULL,
    egalite boolean NOT NULL DEFAULT false,
    abandon_par uuid REFERENCES membres(id) ON DELETE SET NULL,
    expire_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    termine_le timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS ix_jeux_duels_createur ON jeux_duels (createur_id, cree_le DESC)`,
  `CREATE INDEX IF NOT EXISTS ix_jeux_duels_adversaire ON jeux_duels (adversaire_id, cree_le DESC)`,
  `CREATE TABLE IF NOT EXISTS jeux_duel_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    duel_id uuid NOT NULL REFERENCES jeux_duels(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    bonne boolean NOT NULL,
    temps_ms int NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_duel_reponse UNIQUE (duel_id, membre_id, question_id)
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_blocages (
    bloqueur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    bloque_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    cree_le timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (bloqueur_id, bloque_id)
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_signalements (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    signaleur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    motif text NOT NULL CHECK (motif IN ('triche', 'propos', 'harcelement', 'autre')),
    cree_le timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_defis_cellule (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    etablissement_adverse_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'invite'
      CHECK (statut IN ('invite', 'en_cours', 'termine', 'refuse', 'expire')),
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    cree_par uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    debut_le timestamptz NOT NULL DEFAULT now(),
    fin_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_defi_participations (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    defi_id uuid NOT NULL REFERENCES jeux_defis_cellule(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    etablissement_id uuid NOT NULL REFERENCES etablissements(id) ON DELETE CASCADE,
    score int NOT NULL DEFAULT 0,
    temps_ms bigint NOT NULL DEFAULT 0,
    reponses jsonb NOT NULL DEFAULT '[]'::jsonb,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_defi_participation UNIQUE (defi_id, membre_id)
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_paliers (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    langue text NOT NULL CHECK (langue IN ('fr', 'en')),
    statut text NOT NULL DEFAULT 'en_cours'
      CHECK (statut IN ('en_cours', 'termine', 'abandonne')),
    question_ids jsonb NOT NULL DEFAULT '[]'::jsonb,
    reussies int NOT NULL DEFAULT 0,
    niveau_atteint int NOT NULL DEFAULT 0,
    joker_cinquante_utilise boolean NOT NULL DEFAULT false,
    joker_public_utilise boolean NOT NULL DEFAULT false,
    joker_cellule_utilise boolean NOT NULL DEFAULT false,
    cree_le timestamptz NOT NULL DEFAULT now(),
    termine_le timestamptz
  )`,
  `CREATE INDEX IF NOT EXISTS ix_jeux_paliers_membre ON jeux_paliers (membre_id, cree_le DESC)`,
  `CREATE TABLE IF NOT EXISTS jeux_palier_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    palier_id uuid NOT NULL REFERENCES jeux_paliers(id) ON DELETE CASCADE,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    rang int NOT NULL,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    bonne boolean NOT NULL,
    temps_ms int NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_palier_reponse UNIQUE (palier_id, question_id)
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_aides_cellule (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    palier_id uuid NOT NULL REFERENCES jeux_paliers(id) ON DELETE CASCADE,
    demandeur_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    etablissement_id uuid REFERENCES etablissements(id) ON DELETE SET NULL,
    question_id uuid NOT NULL REFERENCES jeux_questions(id) ON DELETE CASCADE,
    statut text NOT NULL DEFAULT 'en_attente'
      CHECK (statut IN ('en_attente', 'expire', 'termine')),
    joker_rendu boolean NOT NULL DEFAULT false,
    expire_le timestamptz NOT NULL,
    cree_le timestamptz NOT NULL DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_aide_reponses (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    aide_id uuid NOT NULL REFERENCES jeux_aides_cellule(id) ON DELETE CASCADE,
    membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
    choix int NOT NULL CHECK (choix BETWEEN 0 AND 3),
    cree_le timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_jeux_aide_reponse UNIQUE (aide_id, membre_id)
  )`,
  `CREATE TABLE IF NOT EXISTS jeux_progression (
    membre_id uuid PRIMARY KEY REFERENCES membres(id) ON DELETE CASCADE,
    points int NOT NULL DEFAULT 0,
    classement_opt_in boolean NOT NULL DEFAULT false,
    serie_jours int NOT NULL DEFAULT 0,
    derniere_activite date,
    modifie_le timestamptz NOT NULL DEFAULT now()
  )`,
];

// Seed de la banque, une seule fois quand la table est vide.
// Clé unique langue et énoncé, doublons ignorés.
export async function semerQuestionsJeuxSiVide(q, seed) {
  const { rows } = await q('SELECT count(*)::int AS n FROM jeux_questions');
  if (rows[0].n > 0) return 0;
  let inseres = 0;
  for (let i = 0; i < seed.length; i += 50) {
    const lot = seed.slice(i, i + 50);
    const valeurs = [];
    const params = [];
    lot.forEach((item, k) => {
      const b = k * 9;
      valeurs.push(`($${b + 1},$${b + 2},$${b + 3},$${b + 4},$${b + 5},$${b + 6},$${b + 7},$${b + 8},$${b + 9})`);
      params.push(
        item.langue, item.theme, item.niveau, item.enonce,
        JSON.stringify(item.choix), item.bonne_reponse,
        item.reference, item.explication, item.validee === true,
      );
    });
    const r = await q(
      `INSERT INTO jeux_questions (langue, theme, niveau, enonce, choix, bonne_reponse, reference, explication, validee)
       VALUES ${valeurs.join(',')}
       ON CONFLICT (langue, enonce) DO NOTHING`,
      params,
    );
    inseres += r.rowCount ?? 0;
  }
  return inseres;
}

// ── Routes ──────────────────────────────────────────────────

export function registerJeuxBibliquesRoutes(app, {
  z, q, tx, membreG, contenuG, httpError, audit,
  notifierMembre, notifierClocheSeule,
}) {
  const idSchema = z.object({ id: z.string().uuid() });
  const langueSchema = z.enum(LANGUES_JEUX).default('fr');
  const reponseSchema = z.object({
    question_id: z.string().uuid(),
    choix: z.number().int().min(0).max(3),
    temps_ms: z.number().int().min(0).max(3600000).default(0),
  });

  // Profil membre requis partout, visiteur déjà refusé par
  // membreG. Un administrateur sans profil membre est refusé.
  const membreId = (req) => {
    const mid = req.user?.mid;
    if (!mid) throw httpError(403, 'Un profil membre est requis pour les jeux bibliques.');
    return mid;
  };

  const auditQ = (req, action, entite, entiteId, details) =>
    audit({ query: q }, req, action, entite, entiteId, details);

  // Cellule du membre, null si aucun rattachement.
  const celluleDuMembre = async (c, mid) => {
    const r = await c.query('SELECT etablissement_id FROM membres WHERE id = $1', [mid]);
    return r.rows[0]?.etablissement_id ?? null;
  };

  // Notification jeux : heures calmes 22 h à 7 h Abidjan,
  // cloche seulement. Invitations limitées à 2 par semaine et
  // par membre, comptées sur les notifications de type jeux
  // des 7 derniers jours. Au delà, cloche seulement aussi.
  const notifierJeux = async (membre, titre, message, lienType, lienId, invitation = false) => {
    if (!membre || !notifierMembre || !notifierClocheSeule) return;
    let clocheSeule = heuresCalmes(new Date());
    if (!clocheSeule && invitation) {
      const r = await q(
        `SELECT count(*)::int AS n FROM notifications
         WHERE membre_id = $1 AND type = 'jeux' AND cree_le > now() - interval '7 days'`,
        [membre],
      );
      if (r.rows[0].n >= MAX_INVITATIONS_SEMAINE) clocheSeule = true;
    }
    if (clocheSeule) {
      await notifierClocheSeule(membre, 'jeux', titre, message, lienType, lienId);
    } else {
      await notifierMembre(membre, 'jeux', titre, message, lienType, lienId);
    }
  };

  // Points et série de jours, jour calendaire Africa/Abidjan.
  // Activité le lendemain, série plus un. Même jour, inchangée.
  // Trou d'un jour ou plus, série repart à 1.
  const jourAbidjan = (date = new Date()) =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Abidjan' }).format(date);
  const ajouterPoints = async (c, mid, points) => {
    const jour = jourAbidjan();
    const hier = jourAbidjan(new Date(Date.now() - 24 * 3600 * 1000));
    const r = await c.query(
      'SELECT serie_jours, derniere_activite FROM jeux_progression WHERE membre_id = $1',
      [mid],
    );
    const avant = r.rows[0];
    const dernier = avant?.derniere_activite
      ? new Date(avant.derniere_activite).toISOString().slice(0, 10)
      : null;
    let serie = 1;
    if (dernier === jour) serie = Math.max(1, avant.serie_jours);
    else if (dernier === hier) serie = (avant.serie_jours || 0) + 1;
    await c.query(
      `INSERT INTO jeux_progression (membre_id, points, serie_jours, derniere_activite)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (membre_id) DO UPDATE SET
         points = jeux_progression.points + EXCLUDED.points,
         serie_jours = EXCLUDED.serie_jours,
         derniere_activite = EXCLUDED.derniere_activite,
         modifie_le = now()`,
      [mid, points, serie, jour],
    );
  };

  // Tirage de questions validées, ordre aléatoire en base.
  const tirerQuestions = async (c, langue, nombre, niveau = null) => {
    const r = await c.query(
      `SELECT id FROM jeux_questions
       WHERE langue = $1 AND validee = true AND ($2::text IS NULL OR niveau = $2)
       ORDER BY random() LIMIT $3`,
      [langue, niveau, nombre],
    );
    if (r.rows.length < nombre) {
      throw httpError(422, 'La banque de questions est insuffisante pour cette partie.');
    }
    return r.rows.map((row) => row.id);
  };

  // Questions publiques dans l'ordre donné, jamais la bonne
  // réponse ni l'explication avant de répondre.
  const questionsPubliques = async (c, ids) => {
    if (!ids.length) return [];
    const r = await c.query(
      `SELECT id, langue, theme, niveau, enonce, choix, reference
       FROM jeux_questions WHERE id = ANY($1::uuid[])`,
      [ids],
    );
    const parId = new Map(r.rows.map((row) => [row.id, row]));
    return ids.map((id) => parId.get(id)).filter(Boolean);
  };

  const questionComplete = async (c, id) => {
    const r = await c.query('SELECT * FROM jeux_questions WHERE id = $1', [id]);
    return r.rows[0] ?? null;
  };

  // Blocage dans un sens ou dans l'autre, duel refusé.
  const bloqueEntre = async (c, a, b) => {
    const r = await c.query(
      `SELECT 1 FROM jeux_blocages
       WHERE (bloqueur_id = $1 AND bloque_id = $2)
          OR (bloqueur_id = $2 AND bloque_id = $1)`,
      [a, b],
    );
    return r.rows.length > 0;
  };

  const membreExiste = async (c, id) => {
    const r = await c.query('SELECT id, nom_complet FROM membres WHERE id = $1', [id]);
    return r.rows[0] ?? null;
  };

  // ── Banque de questions ───────────────────────────────────

  // Lecture membre, filtres facultatifs, sans bonne réponse.
  app.get('/jeux/questions', { preHandler: membreG }, async (req) => {
    membreId(req);
    const langue = req.query?.langue || null;
    const niveau = req.query?.niveau || null;
    const theme = req.query?.theme || null;
    if (langue && !LANGUES_JEUX.includes(langue)) throw httpError(400, 'Langue invalide.');
    if (niveau && !NIVEAUX_JEUX.includes(niveau)) throw httpError(400, 'Niveau invalide.');
    const r = await q(
      `SELECT id, langue, theme, niveau, enonce, choix, reference
       FROM jeux_questions
       WHERE validee = true
         AND ($1::text IS NULL OR langue = $1)
         AND ($2::text IS NULL OR niveau = $2)
         AND ($3::text IS NULL OR theme = $3)
       ORDER BY theme, enonce LIMIT 200`,
      [langue, niveau, theme],
    );
    return r.rows;
  });

  // Ajout par la structure, garde contenuG, audit. Référence
  // livre chapitre:verset obligatoire, 4 choix, bonne de 0 à 3.
  const questionSchema = z.object({
    langue: z.enum(LANGUES_JEUX),
    theme: z.string().trim().min(1).max(120),
    niveau: z.enum(NIVEAUX_JEUX),
    enonce: z.string().trim().min(3).max(1000),
    choix: z.array(z.string().trim().min(1).max(500)).length(4),
    bonne_reponse: z.number().int().min(0).max(3),
    reference: z.string().trim().max(120).refine(referenceValide, {
      message: 'Référence au format livre chapitre:verset requise.',
    }),
    explication: z.string().trim().max(2000).default(''),
  });
  app.post('/jeux/questions', { preHandler: contenuG }, async (req, reply) => {
    membreId(req);
    const b = questionSchema.parse(req.body ?? {});
    let row;
    try {
      row = (await q(
        `INSERT INTO jeux_questions
           (langue, theme, niveau, enonce, choix, bonne_reponse, reference, explication, validee, cree_par)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,true,$9)
         RETURNING id, langue, theme, niveau, enonce, choix, reference, validee, cree_le`,
        [b.langue, b.theme, b.niveau, b.enonce, JSON.stringify(b.choix),
          b.bonne_reponse, b.reference, b.explication, req.user.sub],
      )).rows[0];
    } catch (e) {
      if (e?.code === '23505') throw httpError(409, 'Cette question existe déjà dans cette langue.');
      throw e;
    }
    await auditQ(req, 'jeux.question.ajoutee', 'jeux_questions', row.id,
      { langue: b.langue, theme: b.theme, niveau: b.niveau });
    return reply.code(201).send(row);
  });

  // ── Blocages et signalements ──────────────────────────────

  app.get('/jeux/blocages', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const r = await q(
      `SELECT b.bloque_id AS membre_id, m.nom_complet, b.cree_le
       FROM jeux_blocages b JOIN membres m ON m.id = b.bloque_id
       WHERE b.bloqueur_id = $1 ORDER BY b.cree_le DESC`,
      [mid],
    );
    return r.rows;
  });

  app.post('/jeux/blocages', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = z.object({ membre_id: z.string().uuid() }).parse(req.body ?? {});
    if (b.membre_id === mid) throw httpError(422, 'On ne se bloque pas soi-même.');
    if (!(await membreExiste({ query: q }, b.membre_id))) {
      throw httpError(404, 'Membre introuvable.');
    }
    await q(
      `INSERT INTO jeux_blocages (bloqueur_id, bloque_id) VALUES ($1,$2)
       ON CONFLICT DO NOTHING`,
      [mid, b.membre_id],
    );
    await auditQ(req, 'jeux.blocage.ajoute', 'jeux_blocages', b.membre_id, {});
    return reply.code(201).send({ bloque: true, membre_id: b.membre_id });
  });

  app.delete('/jeux/blocages/:membre_id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { membre_id } = z.object({ membre_id: z.string().uuid() }).parse(req.params);
    await q(
      'DELETE FROM jeux_blocages WHERE bloqueur_id = $1 AND bloque_id = $2',
      [mid, membre_id],
    );
    await auditQ(req, 'jeux.blocage.retire', 'jeux_blocages', membre_id, {});
    return { bloque: false, membre_id };
  });

  // Signalement à motif fermé, aucun texte libre. Audit seul,
  // la structure lit le journal.
  app.post('/jeux/signalements', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = z.object({
      membre_id: z.string().uuid(),
      motif: z.enum(MOTIFS_SIGNALEMENT),
    }).parse(req.body ?? {});
    if (b.membre_id === mid) throw httpError(422, 'On ne se signale pas soi-même.');
    if (!(await membreExiste({ query: q }, b.membre_id))) {
      throw httpError(404, 'Membre introuvable.');
    }
    const row = (await q(
      `INSERT INTO jeux_signalements (signaleur_id, membre_id, motif)
       VALUES ($1,$2,$3) RETURNING id, motif, cree_le`,
      [mid, b.membre_id, b.motif],
    )).rows[0];
    await auditQ(req, 'jeux.signalement', 'jeux_signalements', row.id,
      { membre_id: b.membre_id, motif: b.motif });
    return reply.code(201).send(row);
  });

  // ── Duels ─────────────────────────────────────────────────

  // Vue d'un duel pour un participant : mon ordre de
  // questions, mes réponses déjà verrouillées, scores des deux.
  const vueDuel = async (c, duel, mid) => {
    const jeSuisCreateur = duel.createur_id === mid;
    const monOrdre = jeSuisCreateur ? duel.ordre_createur : duel.ordre_adversaire;
    const reponses = (await c.query(
      `SELECT question_id, choix, bonne, temps_ms FROM jeux_duel_reponses
       WHERE duel_id = $1 AND membre_id = $2`,
      [duel.id, mid],
    )).rows;
    const noms = (await c.query(
      'SELECT id, nom_complet FROM membres WHERE id = ANY($1::uuid[])',
      [[duel.createur_id, duel.adversaire_id].filter(Boolean)],
    )).rows;
    const nom = (id) => noms.find((n) => n.id === id)?.nom_complet ?? null;
    return {
      id: duel.id,
      code: duel.code,
      langue: duel.langue,
      statut: duel.statut,
      createur_id: duel.createur_id,
      createur_nom: nom(duel.createur_id),
      adversaire_id: duel.adversaire_id,
      adversaire_nom: duel.adversaire_id ? nom(duel.adversaire_id) : null,
      score_createur: duel.score_createur,
      score_adversaire: duel.score_adversaire,
      temps_createur_ms: Number(duel.temps_createur_ms),
      temps_adversaire_ms: Number(duel.temps_adversaire_ms),
      termine_createur: duel.termine_createur,
      termine_adversaire: duel.termine_adversaire,
      gagnant_id: duel.gagnant_id,
      egalite: duel.egalite,
      abandon_par: duel.abandon_par,
      expire_le: duel.expire_le,
      cree_le: duel.cree_le,
      termine_le: duel.termine_le,
      questions: await questionsPubliques(c, monOrdre ?? []),
      mes_reponses: reponses,
    };
  };

  const chargerDuel = async (c, id, verrou = false) => {
    const r = await c.query(
      `SELECT * FROM jeux_duels WHERE id = $1${verrou ? ' FOR UPDATE' : ''}`,
      [id],
    );
    return r.rows[0] ?? null;
  };

  // Invitation passée de 48 heures, statut expire posé à la
  // lecture ou à l'action, sans tâche de fond.
  const expirerDuelSiBesoin = async (c, duel) => {
    if (duel.statut === 'invite' && new Date(duel.expire_le) < new Date()) {
      const r = await c.query(
        `UPDATE jeux_duels SET statut = 'expire' WHERE id = $1 RETURNING *`,
        [duel.id],
      );
      return r.rows[0];
    }
    return duel;
  };

  const participantDuel = (duel, mid) =>
    duel.createur_id === mid || duel.adversaire_id === mid;

  // Création commune, duel neuf et revanche. 10 questions,
  // mêmes pour les deux, ordre mélangé par joueur et stocké.
  const creerDuel = async (req, mid, adversaireId, langue, codeChoisi = null) => {
    const duel = await tx(async (c) => {
      if (adversaireId) {
        if (adversaireId === mid) throw httpError(422, 'On ne se défie pas soi-même.');
        if (!(await membreExiste(c, adversaireId))) throw httpError(404, 'Membre introuvable.');
        if (await bloqueEntre(c, mid, adversaireId)) {
          throw httpError(403, 'Duel refusé, un blocage existe entre ces membres.');
        }
      }
      const ids = await tirerQuestions(c, langue, QUESTIONS_DUEL);
      let row = null;
      for (let essai = 0; essai < 5 && !row; essai += 1) {
        const code = codeChoisi ?? codeCourt();
        await c.query('SAVEPOINT duel_code');
        try {
          row = (await c.query(
            `INSERT INTO jeux_duels
               (code, langue, createur_id, adversaire_id, question_ids,
                ordre_createur, ordre_adversaire, expire_le)
             VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
            [code, langue, mid, adversaireId, JSON.stringify(ids),
              JSON.stringify(melanger(ids)), JSON.stringify(melanger(ids)),
              expirationInvitation(new Date())],
          )).rows[0];
          await c.query('RELEASE SAVEPOINT duel_code');
        } catch (e) {
          // Collision de code, retour au point de sauvegarde,
          // la transaction reste saine pour un nouvel essai.
          await c.query('ROLLBACK TO SAVEPOINT duel_code');
          await c.query('RELEASE SAVEPOINT duel_code');
          if (e?.code !== '23505') throw e;
          if (codeChoisi) throw httpError(409, 'Ce code de duel est déjà pris.');
          row = null;
        }
      }
      if (!row) throw httpError(409, 'Code de duel indisponible, réessayez.');
      await audit(c, req, 'jeux.duel.cree', 'jeux_duels', row.id,
        { adversaire_id: adversaireId, langue });
      return row;
    });
    if (adversaireId) {
      await notifierJeux(adversaireId, 'Invitation à un duel biblique',
        'Un membre vous invite à un duel de questions bibliques. Vous avez 48 heures pour répondre.',
        'jeux_duel', duel.id, true);
    }
    return duel;
  };

  // POST /jeux/duels, adversaire nommé ou invitation ouverte
  // par code court à partager. Code choisi accepté en option.
  app.post('/jeux/duels', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = z.object({
      adversaire_id: z.string().uuid().optional().nullable(),
      code: z.string().trim().toUpperCase()
        .regex(/^[A-Z0-9]{4,10}$/).optional().nullable(),
      langue: langueSchema,
    }).parse(req.body ?? {});
    const duel = await creerDuel(req, mid, b.adversaire_id ?? null, b.langue, b.code ?? null);
    return reply.code(201).send(await vueDuel({ query: q }, duel, mid));
  });

  // Rejoindre une invitation ouverte par son code.
  app.post('/jeux/duels/rejoindre', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const b = z.object({
      code: z.string().trim().toUpperCase().min(4).max(10),
    }).parse(req.body ?? {});
    const duel = await tx(async (c) => {
      const r = await c.query(
        'SELECT * FROM jeux_duels WHERE code = $1 FOR UPDATE', [b.code]);
      let row = r.rows[0];
      if (!row) throw httpError(404, 'Code de duel introuvable.');
      row = await expirerDuelSiBesoin(c, row);
      if (row.statut === 'expire') throw httpError(410, 'Cette invitation a expiré.');
      if (row.statut !== 'invite' || row.adversaire_id) {
        throw httpError(409, 'Ce duel n\'attend plus d\'adversaire.');
      }
      if (row.createur_id === mid) throw httpError(422, 'C\'est votre propre invitation.');
      if (await bloqueEntre(c, mid, row.createur_id)) {
        throw httpError(403, 'Duel refusé, un blocage existe entre ces membres.');
      }
      const maj = (await c.query(
        `UPDATE jeux_duels SET adversaire_id = $2, statut = 'en_cours'
         WHERE id = $1 RETURNING *`,
        [row.id, mid],
      )).rows[0];
      await audit(c, req, 'jeux.duel.rejoint', 'jeux_duels', row.id, {});
      return maj;
    });
    await notifierJeux(duel.createur_id, 'Duel accepté',
      'Votre invitation de duel biblique a été acceptée. La partie peut commencer.',
      'jeux_duel', duel.id);
    return vueDuel({ query: q }, duel, mid);
  });

  // Accepter une invitation reçue, sans pénalité en cas de refus.
  app.post('/jeux/duels/:id/accepter', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const duel = await tx(async (c) => {
      let row = await chargerDuel(c, id, true);
      if (!row) throw httpError(404, 'Duel introuvable.');
      row = await expirerDuelSiBesoin(c, row);
      if (row.adversaire_id !== mid) throw httpError(403, 'Cette invitation ne vous est pas adressée.');
      if (row.statut === 'expire') throw httpError(410, 'Cette invitation a expiré.');
      if (row.statut !== 'invite') throw httpError(409, 'Ce duel n\'est plus en invitation.');
      const maj = (await c.query(
        `UPDATE jeux_duels SET statut = 'en_cours' WHERE id = $1 RETURNING *`, [id],
      )).rows[0];
      await audit(c, req, 'jeux.duel.accepte', 'jeux_duels', id, {});
      return maj;
    });
    await notifierJeux(duel.createur_id, 'Duel accepté',
      'Votre invitation de duel biblique a été acceptée. La partie peut commencer.',
      'jeux_duel', duel.id);
    return vueDuel({ query: q }, duel, mid);
  });

  app.post('/jeux/duels/:id/refuser', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const duel = await tx(async (c) => {
      let row = await chargerDuel(c, id, true);
      if (!row) throw httpError(404, 'Duel introuvable.');
      row = await expirerDuelSiBesoin(c, row);
      if (row.adversaire_id !== mid) throw httpError(403, 'Cette invitation ne vous est pas adressée.');
      if (row.statut !== 'invite') throw httpError(409, 'Ce duel n\'est plus en invitation.');
      const maj = (await c.query(
        `UPDATE jeux_duels SET statut = 'refuse', termine_le = now()
         WHERE id = $1 RETURNING *`, [id],
      )).rows[0];
      await audit(c, req, 'jeux.duel.refuse', 'jeux_duels', id, {});
      return maj;
    });
    return vueDuel({ query: q }, duel, mid);
  });

  // Réponse verrouillée, une seule par question et par joueur.
  // 20 secondes par question, temps plafonné, dépassement faux.
  // Le serveur corrige et rend référence et explication.
  app.post('/jeux/duels/:id/repondre', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = reponseSchema.parse(req.body ?? {});
    const resultat = await tx(async (c) => {
      const duel = await chargerDuel(c, id, true);
      if (!duel) throw httpError(404, 'Duel introuvable.');
      if (!participantDuel(duel, mid)) throw httpError(403, 'Vous ne participez pas à ce duel.');
      if (duel.statut !== 'en_cours') throw httpError(409, 'Ce duel n\'est pas en cours.');
      if (!duel.question_ids.includes(b.question_id)) {
        throw httpError(422, 'Cette question ne fait pas partie du duel.');
      }
      const deja = (await c.query(
        `SELECT 1 FROM jeux_duel_reponses
         WHERE duel_id = $1 AND membre_id = $2 AND question_id = $3`,
        [id, mid, b.question_id],
      )).rows[0];
      if (deja) throw httpError(409, 'Réponse déjà verrouillée pour cette question.');
      const question = await questionComplete(c, b.question_id);
      const temps = Math.min(b.temps_ms, TEMPS_QUESTION_DUEL_MS);
      const bonne = b.choix === question.bonne_reponse
        && b.temps_ms <= TEMPS_QUESTION_DUEL_MS;
      await c.query(
        `INSERT INTO jeux_duel_reponses (duel_id, membre_id, question_id, choix, bonne, temps_ms)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [id, mid, b.question_id, b.choix, bonne, temps],
      );
      const jeSuisCreateur = duel.createur_id === mid;
      const compte = (await c.query(
        `SELECT count(*)::int AS n FROM jeux_duel_reponses
         WHERE duel_id = $1 AND membre_id = $2`,
        [id, mid],
      )).rows[0].n;
      const termineMoi = compte >= QUESTIONS_DUEL;
      let maj = (await c.query(
        jeSuisCreateur
          ? `UPDATE jeux_duels SET
               score_createur = score_createur + $2,
               temps_createur_ms = temps_createur_ms + $3,
               termine_createur = $4
             WHERE id = $1 RETURNING *`
          : `UPDATE jeux_duels SET
               score_adversaire = score_adversaire + $2,
               temps_adversaire_ms = temps_adversaire_ms + $3,
               termine_adversaire = $4
             WHERE id = $1 RETURNING *`,
        [id, bonne ? 1 : 0, temps, termineMoi],
      )).rows[0];
      if (bonne) await ajouterPoints(c, mid, POINTS_BONNE_DUEL);
      else await ajouterPoints(c, mid, 0);
      // Fin quand les deux ont terminé : score, puis temps.
      if (maj.termine_createur && maj.termine_adversaire) {
        const verdict = gagnantDuel(
          { score: maj.score_createur, temps_ms: Number(maj.temps_createur_ms) },
          { score: maj.score_adversaire, temps_ms: Number(maj.temps_adversaire_ms) },
        );
        maj = (await c.query(
          `UPDATE jeux_duels SET statut = 'termine', termine_le = now(),
             egalite = $2, gagnant_id = $3
           WHERE id = $1 RETURNING *`,
          [id, verdict === 'egalite',
            verdict === 'a' ? maj.createur_id
              : verdict === 'b' ? maj.adversaire_id : null],
        )).rows[0];
      }
      await audit(c, req, 'jeux.duel.reponse', 'jeux_duels', id,
        { question_id: b.question_id, bonne });
      return { duel: maj, question, bonne, temps };
    });
    return {
      bonne: resultat.bonne,
      bonne_reponse: resultat.question.bonne_reponse,
      reference: resultat.question.reference,
      explication: resultat.question.explication,
      temps_ms: resultat.temps,
      score_createur: resultat.duel.score_createur,
      score_adversaire: resultat.duel.score_adversaire,
      statut: resultat.duel.statut,
      gagnant_id: resultat.duel.gagnant_id,
      egalite: resultat.duel.egalite,
    };
  });

  // Abandon : en partie, l'autre gagne. En invitation, le
  // créateur annule, l'adversaire refuse, sans pénalité.
  app.post('/jeux/duels/:id/abandonner', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const duel = await tx(async (c) => {
      let row = await chargerDuel(c, id, true);
      if (!row) throw httpError(404, 'Duel introuvable.');
      if (!participantDuel(row, mid)) throw httpError(403, 'Vous ne participez pas à ce duel.');
      row = await expirerDuelSiBesoin(c, row);
      if (row.statut === 'invite') {
        const statut = row.createur_id === mid ? 'abandonne' : 'refuse';
        const maj = (await c.query(
          `UPDATE jeux_duels SET statut = $2, abandon_par = $3, termine_le = now()
           WHERE id = $1 RETURNING *`,
          [id, statut, mid],
        )).rows[0];
        await audit(c, req, 'jeux.duel.abandon', 'jeux_duels', id, { statut });
        return maj;
      }
      if (row.statut !== 'en_cours') throw httpError(409, 'Ce duel est déjà terminé.');
      const autre = row.createur_id === mid ? row.adversaire_id : row.createur_id;
      const maj = (await c.query(
        `UPDATE jeux_duels SET statut = 'termine', termine_le = now(),
           abandon_par = $2, gagnant_id = $3, egalite = false
         WHERE id = $1 RETURNING *`,
        [id, mid, autre],
      )).rows[0];
      await audit(c, req, 'jeux.duel.abandon', 'jeux_duels', id, { gagnant_id: autre });
      return maj;
    });
    return vueDuel({ query: q }, duel, mid);
  });

  // Revanche : nouveau duel contre le même adversaire, même
  // langue, blocage revérifié.
  app.post('/jeux/duels/:id/revanche', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const ancien = await chargerDuel({ query: q }, id);
    if (!ancien) throw httpError(404, 'Duel introuvable.');
    if (!participantDuel(ancien, mid)) throw httpError(403, 'Vous ne participez pas à ce duel.');
    if (ancien.statut !== 'termine') throw httpError(409, 'La revanche suit un duel terminé.');
    const autre = ancien.createur_id === mid ? ancien.adversaire_id : ancien.createur_id;
    const duel = await creerDuel(req, mid, autre, ancien.langue);
    return reply.code(201).send(await vueDuel({ query: q }, duel, mid));
  });

  // Historique et statistiques de mes duels.
  app.get('/jeux/duels', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const r = await q(
      `SELECT d.*, mc.nom_complet AS createur_nom, ma.nom_complet AS adversaire_nom
       FROM jeux_duels d
       LEFT JOIN membres mc ON mc.id = d.createur_id
       LEFT JOIN membres ma ON ma.id = d.adversaire_id
       WHERE d.createur_id = $1 OR d.adversaire_id = $1
       ORDER BY d.cree_le DESC LIMIT 100`,
      [mid],
    );
    const duels = [];
    for (const row of r.rows) {
      const duel = await expirerDuelSiBesoin({ query: q }, row);
      duels.push({
        id: duel.id, code: duel.code, langue: duel.langue, statut: duel.statut,
        createur_id: duel.createur_id, createur_nom: row.createur_nom,
        adversaire_id: duel.adversaire_id, adversaire_nom: row.adversaire_nom,
        score_createur: duel.score_createur, score_adversaire: duel.score_adversaire,
        gagnant_id: duel.gagnant_id, egalite: duel.egalite,
        expire_le: duel.expire_le, cree_le: duel.cree_le, termine_le: duel.termine_le,
      });
    }
    const termines = duels.filter((d) => d.statut === 'termine');
    return {
      duels,
      statistiques: {
        joues: termines.length,
        gagnes: termines.filter((d) => d.gagnant_id === mid).length,
        perdus: termines.filter((d) => d.gagnant_id && d.gagnant_id !== mid).length,
        egalites: termines.filter((d) => d.egalite).length,
        en_cours: duels.filter((d) => d.statut === 'en_cours').length,
        invitations: duels.filter((d) => d.statut === 'invite').length,
      },
    };
  });

  // Détail, participants seulement.
  app.get('/jeux/duels/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    let duel = await chargerDuel({ query: q }, id);
    if (!duel) throw httpError(404, 'Duel introuvable.');
    if (!participantDuel(duel, mid)) throw httpError(403, 'Vous ne participez pas à ce duel.');
    duel = await expirerDuelSiBesoin({ query: q }, duel);
    return vueDuel({ query: q }, duel, mid);
  });

  // ── Défi cellule ──────────────────────────────────────────

  // Responsable d'une cellule : admin_etablissement de cette
  // cellule, ou admin_general.
  const responsableCellule = (req, etablissementId) =>
    req.user.role === 'admin_general'
    || (req.user.role === 'admin_etablissement' && req.user.eid === etablissementId);

  const chargerDefi = async (c, id, verrou = false) => {
    const r = await c.query(
      `SELECT * FROM jeux_defis_cellule WHERE id = $1${verrou ? ' FOR UPDATE' : ''}`,
      [id],
    );
    return r.rows[0] ?? null;
  };

  // Semaine écoulée : invitation expirée, défi en cours terminé.
  const majStatutDefi = async (c, defi) => {
    if (new Date(defi.fin_le) >= new Date()) return defi;
    if (defi.statut === 'invite' || defi.statut === 'en_cours') {
      const statut = defi.statut === 'invite' ? 'expire' : 'termine';
      const r = await c.query(
        'UPDATE jeux_defis_cellule SET statut = $2 WHERE id = $1 RETURNING *',
        [defi.id, statut],
      );
      return r.rows[0];
    }
    return defi;
  };

  // Résultat : moyenne par participant des deux côtés, classé
  // seulement avec 5 participants de chaque côté, badge
  // seulement pour la cellule gagnante, aucun point.
  const resultatDefi = async (c, defi) => {
    const r = await c.query(
      `SELECT etablissement_id, score FROM jeux_defi_participations WHERE defi_id = $1`,
      [defi.id],
    );
    const scores = (etab) => r.rows
      .filter((p) => p.etablissement_id === etab).map((p) => p.score);
    const maison = moyenneDefi(scores(defi.etablissement_id));
    const adverse = moyenneDefi(scores(defi.etablissement_adverse_id));
    const classe = maison.classe && adverse.classe;
    let gagnant = null;
    if (classe && defi.statut === 'termine' && maison.moyenne !== adverse.moyenne) {
      gagnant = maison.moyenne > adverse.moyenne
        ? defi.etablissement_id : defi.etablissement_adverse_id;
    }
    return {
      classe,
      minimum_participants: MIN_PARTICIPANTS_DEFI,
      cellule: { etablissement_id: defi.etablissement_id, ...maison },
      cellule_adverse: { etablissement_id: defi.etablissement_adverse_id, ...adverse },
      gagnant_etablissement_id: gagnant,
      badge: gagnant ? { type: 'defi_cellule', etablissement_id: gagnant } : null,
    };
  };

  const vueDefi = async (c, defi, avecQuestions = false) => {
    const noms = (await c.query(
      'SELECT id, nom FROM etablissements WHERE id = ANY($1::uuid[])',
      [[defi.etablissement_id, defi.etablissement_adverse_id]],
    )).rows;
    const nom = (id) => noms.find((n) => n.id === id)?.nom ?? null;
    const vue = {
      id: defi.id,
      etablissement_id: defi.etablissement_id,
      etablissement_nom: nom(defi.etablissement_id),
      etablissement_adverse_id: defi.etablissement_adverse_id,
      etablissement_adverse_nom: nom(defi.etablissement_adverse_id),
      langue: defi.langue,
      statut: defi.statut,
      debut_le: defi.debut_le,
      fin_le: defi.fin_le,
      cree_le: defi.cree_le,
      resultat: await resultatDefi(c, defi),
    };
    if (avecQuestions) {
      vue.questions = await questionsPubliques(c, defi.question_ids ?? []);
    }
    return vue;
  };

  // Création par le responsable de sa cellule. La cellule
  // défiante vient du jeton, admin_etablissement, ou du profil
  // membre pour un admin_general.
  app.post('/jeux/defis-cellule', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = z.object({
      etablissement_adverse_id: z.string().uuid(),
      langue: langueSchema,
    }).parse(req.body ?? {});
    const maCellule = req.user.role === 'admin_etablissement'
      ? req.user.eid
      : await celluleDuMembre({ query: q }, mid);
    if (!maCellule || !responsableCellule(req, maCellule)) {
      throw httpError(403, 'Seul le responsable de la cellule lance un défi.');
    }
    if (b.etablissement_adverse_id === maCellule) {
      throw httpError(422, 'Une cellule ne se défie pas elle-même.');
    }
    const defi = await tx(async (c) => {
      const adverse = (await c.query(
        'SELECT id FROM etablissements WHERE id = $1',
        [b.etablissement_adverse_id],
      )).rows[0];
      if (!adverse) throw httpError(404, 'Cellule adverse introuvable.');
      const ids = await tirerQuestions(c, b.langue, QUESTIONS_DEFI);
      const row = (await c.query(
        `INSERT INTO jeux_defis_cellule
           (etablissement_id, etablissement_adverse_id, langue, question_ids, cree_par, fin_le)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [maCellule, b.etablissement_adverse_id, b.langue, JSON.stringify(ids), mid,
          new Date(Date.now() + DUREE_DEFI_MS)],
      )).rows[0];
      await audit(c, req, 'jeux.defi_cellule.cree', 'jeux_defis_cellule', row.id,
        { etablissement_adverse_id: b.etablissement_adverse_id, langue: b.langue });
      return row;
    });
    // Responsables de la cellule adverse prévenus, invitation.
    const responsables = (await q(
      `SELECT m.id FROM membres m
       JOIN utilisateurs u ON u.id = m.utilisateur_id
       WHERE u.role = 'admin_etablissement' AND u.etablissement_admin_id = $1`,
      [b.etablissement_adverse_id],
    )).rows;
    for (const r of responsables) {
      await notifierJeux(r.id, 'Défi entre cellules',
        'Une cellule vous invite à un défi biblique de 7 jours. À vous de répondre.',
        'jeux_defi_cellule', defi.id, true);
    }
    return reply.code(201).send(await vueDefi({ query: q }, defi));
  });

  const repondreInvitationDefi = async (req, accepter) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const defi = await tx(async (c) => {
      let row = await chargerDefi(c, id, true);
      if (!row) throw httpError(404, 'Défi introuvable.');
      row = await majStatutDefi(c, row);
      if (!responsableCellule(req, row.etablissement_adverse_id)) {
        throw httpError(403, 'Seul le responsable de la cellule adverse répond.');
      }
      if (row.statut === 'expire') throw httpError(410, 'Cette invitation a expiré.');
      if (row.statut !== 'invite') throw httpError(409, 'Ce défi n\'est plus en invitation.');
      const maj = (await c.query(
        'UPDATE jeux_defis_cellule SET statut = $2 WHERE id = $1 RETURNING *',
        [id, accepter ? 'en_cours' : 'refuse'],
      )).rows[0];
      await audit(c, req,
        accepter ? 'jeux.defi_cellule.accepte' : 'jeux.defi_cellule.refuse',
        'jeux_defis_cellule', id, {});
      return maj;
    });
    return vueDefi({ query: q }, defi);
  };
  app.post('/jeux/defis-cellule/:id/accepter', { preHandler: membreG },
    async (req) => repondreInvitationDefi(req, true));
  app.post('/jeux/defis-cellule/:id/refuser', { preHandler: membreG },
    async (req) => repondreInvitationDefi(req, false));

  // Participation : série de 10 questions, une fois par membre,
  // isolation stricte, on joue seulement pour sa cellule.
  app.post('/jeux/defis-cellule/:id/participer', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = z.object({
      reponses: z.array(reponseSchema).length(QUESTIONS_DEFI),
    }).parse(req.body ?? {});
    const participation = await tx(async (c) => {
      let defi = await chargerDefi(c, id, true);
      if (!defi) throw httpError(404, 'Défi introuvable.');
      defi = await majStatutDefi(c, defi);
      if (defi.statut !== 'en_cours') throw httpError(409, 'Ce défi n\'est pas en cours.');
      const maCellule = await celluleDuMembre(c, mid);
      if (maCellule !== defi.etablissement_id
        && maCellule !== defi.etablissement_adverse_id) {
        throw httpError(403, 'Vous participez seulement pour votre cellule.');
      }
      const deja = (await c.query(
        'SELECT 1 FROM jeux_defi_participations WHERE defi_id = $1 AND membre_id = $2',
        [id, mid],
      )).rows[0];
      if (deja) throw httpError(409, 'Participation déjà enregistrée pour ce défi.');
      const attendues = new Set(defi.question_ids);
      const vues = new Set(b.reponses.map((r) => r.question_id));
      if (vues.size !== QUESTIONS_DEFI
        || [...vues].some((qid) => !attendues.has(qid))) {
        throw httpError(422, 'Les réponses doivent couvrir les 10 questions du défi.');
      }
      let score = 0;
      let tempsTotal = 0;
      const detail = [];
      for (const r of b.reponses) {
        const question = await questionComplete(c, r.question_id);
        const temps = Math.min(r.temps_ms, TEMPS_QUESTION_DUEL_MS);
        const bonne = r.choix === question.bonne_reponse
          && r.temps_ms <= TEMPS_QUESTION_DUEL_MS;
        if (bonne) score += 1;
        tempsTotal += temps;
        detail.push({
          question_id: r.question_id, choix: r.choix, bonne,
          bonne_reponse: question.bonne_reponse,
          reference: question.reference, explication: question.explication,
          temps_ms: temps,
        });
      }
      const row = (await c.query(
        `INSERT INTO jeux_defi_participations
           (defi_id, membre_id, etablissement_id, score, temps_ms, reponses)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, score, temps_ms, cree_le`,
        [id, mid, maCellule, score, tempsTotal, JSON.stringify(detail)],
      )).rows[0];
      await ajouterPoints(c, mid, 0);
      await audit(c, req, 'jeux.defi_cellule.participation',
        'jeux_defis_cellule', id, { score });
      return { row, detail, defi };
    });
    return reply.code(201).send({
      participation_id: participation.row.id,
      score: participation.row.score,
      temps_ms: Number(participation.row.temps_ms),
      reponses: participation.detail,
      defi: await vueDefi({ query: q }, participation.defi),
    });
  });

  // Liste des défis de ma cellule.
  app.get('/jeux/defis-cellule', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const maCellule = await celluleDuMembre({ query: q }, mid);
    if (!maCellule) return { defis: [] };
    const r = await q(
      `SELECT * FROM jeux_defis_cellule
       WHERE etablissement_id = $1 OR etablissement_adverse_id = $1
       ORDER BY cree_le DESC LIMIT 50`,
      [maCellule],
    );
    const defis = [];
    for (const row of r.rows) {
      const defi = await majStatutDefi({ query: q }, row);
      defis.push(await vueDefi({ query: q }, defi));
    }
    return { defis };
  });

  // Détail avec questions, membres des deux cellules seulement.
  app.get('/jeux/defis-cellule/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    let defi = await chargerDefi({ query: q }, id);
    if (!defi) throw httpError(404, 'Défi introuvable.');
    const maCellule = await celluleDuMembre({ query: q }, mid);
    if (maCellule !== defi.etablissement_id
      && maCellule !== defi.etablissement_adverse_id
      && req.user.role !== 'admin_general') {
      throw httpError(403, 'Ce défi concerne deux autres cellules.');
    }
    defi = await majStatutDefi({ query: q }, defi);
    const vue = await vueDefi({ query: q }, defi, true);
    const mienne = (await q(
      `SELECT score, temps_ms, cree_le FROM jeux_defi_participations
       WHERE defi_id = $1 AND membre_id = $2`,
      [id, mid],
    )).rows[0];
    vue.ma_participation = mienne
      ? { score: mienne.score, temps_ms: Number(mienne.temps_ms), cree_le: mienne.cree_le }
      : null;
    return vue;
  });

  // ── Paliers ───────────────────────────────────────────────

  const chargerPalier = async (c, id, verrou = false) => {
    const r = await c.query(
      `SELECT * FROM jeux_paliers WHERE id = $1${verrou ? ' FOR UPDATE' : ''}`,
      [id],
    );
    return r.rows[0] ?? null;
  };

  // Vue d'une session : rang courant, question courante sans
  // bonne réponse, temps limite, jokers restants.
  const vuePalier = async (c, palier) => {
    const rang = palier.reussies + 1;
    const enCours = palier.statut === 'en_cours' && rang <= QUESTIONS_PALIER;
    const questionId = enCours ? palier.question_ids[palier.reussies] : null;
    const questions = questionId ? await questionsPubliques(c, [questionId]) : [];
    return {
      id: palier.id,
      langue: palier.langue,
      statut: palier.statut,
      reussies: palier.reussies,
      niveau_atteint: palier.niveau_atteint,
      rang_courant: enCours ? rang : null,
      niveau_question: enCours ? niveauPalier(rang) : null,
      temps_limite_s: enCours ? tempsLimitePalier(rang) : null,
      question: questions[0] ?? null,
      jokers: {
        cinquante: !palier.joker_cinquante_utilise,
        public: !palier.joker_public_utilise,
        cellule: !palier.joker_cellule_utilise,
      },
      cree_le: palier.cree_le,
      termine_le: palier.termine_le,
    };
  };

  // Session serveur : 15 questions, 5 par niveau, ordre de
  // difficulté croissante figé à la création.
  app.post('/jeux/paliers', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const b = z.object({ langue: langueSchema }).parse(req.body ?? {});
    const palier = await tx(async (c) => {
      const ids = [];
      for (const niveau of NIVEAUX_JEUX) {
        ids.push(...await tirerQuestions(c, b.langue, 5, niveau));
      }
      const row = (await c.query(
        `INSERT INTO jeux_paliers (membre_id, langue, question_ids)
         VALUES ($1,$2,$3) RETURNING *`,
        [mid, b.langue, JSON.stringify(ids)],
      )).rows[0];
      await audit(c, req, 'jeux.palier.cree', 'jeux_paliers', row.id,
        { langue: b.langue });
      return row;
    });
    return reply.code(201).send(await vuePalier({ query: q }, palier));
  });

  app.get('/jeux/paliers/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const palier = await chargerPalier({ query: q }, id);
    if (!palier || palier.membre_id !== mid) throw httpError(404, 'Session introuvable.');
    return vuePalier({ query: q }, palier);
  });

  // Réponse verrouillée à la question courante. Temps limite
  // 30, 45 ou 60 secondes selon le rang, dépassement faux.
  // Échec : fin de partie, niveau de sécurité 5 ou 10 gardé.
  app.post('/jeux/paliers/:id/repondre', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = reponseSchema.parse(req.body ?? {});
    const resultat = await tx(async (c) => {
      const palier = await chargerPalier(c, id, true);
      if (!palier || palier.membre_id !== mid) throw httpError(404, 'Session introuvable.');
      if (palier.statut !== 'en_cours') throw httpError(409, 'Cette partie est terminée.');
      const rang = palier.reussies + 1;
      const questionId = palier.question_ids[palier.reussies];
      if (b.question_id !== questionId) {
        throw httpError(422, 'Répondez à la question courante du palier.');
      }
      const deja = (await c.query(
        'SELECT 1 FROM jeux_palier_reponses WHERE palier_id = $1 AND question_id = $2',
        [id, b.question_id],
      )).rows[0];
      if (deja) throw httpError(409, 'Réponse déjà verrouillée pour cette question.');
      const question = await questionComplete(c, b.question_id);
      const limiteMs = tempsLimitePalier(rang) * 1000;
      const temps = Math.min(b.temps_ms, limiteMs);
      const bonne = b.choix === question.bonne_reponse && b.temps_ms <= limiteMs;
      await c.query(
        `INSERT INTO jeux_palier_reponses (palier_id, question_id, rang, choix, bonne, temps_ms)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [id, b.question_id, rang, b.choix, bonne, temps],
      );
      let maj;
      if (bonne) {
        const reussies = palier.reussies + 1;
        const fini = reussies >= QUESTIONS_PALIER;
        maj = (await c.query(
          `UPDATE jeux_paliers SET reussies = $2,
             niveau_atteint = $2,
             statut = $3,
             termine_le = CASE WHEN $3 = 'termine' THEN now() ELSE termine_le END
           WHERE id = $1 RETURNING *`,
          [id, reussies, fini ? 'termine' : 'en_cours'],
        )).rows[0];
        await ajouterPoints(c, mid, POINTS_BONNE_PALIER);
      } else {
        maj = (await c.query(
          `UPDATE jeux_paliers SET statut = 'termine', termine_le = now(),
             niveau_atteint = $2
           WHERE id = $1 RETURNING *`,
          [id, niveauSecuritePalier(palier.reussies)],
        )).rows[0];
        await ajouterPoints(c, mid, 0);
      }
      await audit(c, req, 'jeux.palier.reponse', 'jeux_paliers', id,
        { rang, bonne, niveau_atteint: maj.niveau_atteint });
      return { palier: maj, question, bonne, rang, temps };
    });
    return {
      bonne: resultat.bonne,
      bonne_reponse: resultat.question.bonne_reponse,
      reference: resultat.question.reference,
      explication: resultat.question.explication,
      temps_ms: resultat.temps,
      palier: await vuePalier({ query: q }, resultat.palier),
    };
  });

  // Abandon : le niveau atteint est gardé, sans chute.
  app.post('/jeux/paliers/:id/abandonner', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const palier = await tx(async (c) => {
      const row = await chargerPalier(c, id, true);
      if (!row || row.membre_id !== mid) throw httpError(404, 'Session introuvable.');
      if (row.statut !== 'en_cours') throw httpError(409, 'Cette partie est terminée.');
      const maj = (await c.query(
        `UPDATE jeux_paliers SET statut = 'abandonne', termine_le = now(),
           niveau_atteint = reussies
         WHERE id = $1 RETURNING *`,
        [id],
      )).rows[0];
      await audit(c, req, 'jeux.palier.abandon', 'jeux_paliers', id,
        { niveau_atteint: maj.niveau_atteint });
      return maj;
    });
    return vuePalier({ query: q }, palier);
  });

  // Jokers, une fois chacun, définitif. Cinquante rend deux
  // indices à masquer. Public rend des pourcentages depuis
  // l'historique des réponses, sinon répartition neutre
  // annoncée comme telle. Cellule ouvre une demande de 60
  // secondes aux membres de la même cellule.
  app.post('/jeux/paliers/:id/jokers', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = z.object({
      type: z.enum(TYPES_JOKER),
      question_id: z.string().uuid(),
    }).parse(req.body ?? {});
    const colonne = {
      cinquante: 'joker_cinquante_utilise',
      public: 'joker_public_utilise',
      cellule: 'joker_cellule_utilise',
    }[b.type];
    const sortie = await tx(async (c) => {
      const palier = await chargerPalier(c, id, true);
      if (!palier || palier.membre_id !== mid) throw httpError(404, 'Session introuvable.');
      if (palier.statut !== 'en_cours') throw httpError(409, 'Cette partie est terminée.');
      const questionId = palier.question_ids[palier.reussies];
      if (b.question_id !== questionId) {
        throw httpError(422, 'Le joker vise la question courante du palier.');
      }
      if (palier[colonne]) throw httpError(409, 'Ce joker a déjà été utilisé.');
      const question = await questionComplete(c, b.question_id);
      await c.query(
        `UPDATE jeux_paliers SET ${colonne} = true WHERE id = $1`, [id]);
      await audit(c, req, 'jeux.palier.joker', 'jeux_paliers', id,
        { type: b.type, question_id: b.question_id });
      if (b.type === 'cinquante') {
        const faux = [0, 1, 2, 3].filter((i) => i !== question.bonne_reponse);
        return { corps: { type: b.type, indices_a_masquer: melanger(faux).slice(0, 2) } };
      }
      if (b.type === 'public') {
        const r = await c.query(
          `SELECT choix FROM jeux_duel_reponses WHERE question_id = $1
           UNION ALL
           SELECT choix FROM jeux_palier_reponses WHERE question_id = $1`,
          [b.question_id],
        );
        if (r.rows.length >= 10) {
          return {
            corps: {
              type: b.type, source: 'historique', reponses: r.rows.length,
              pourcentages: pourcentagesAide(r.rows.map((x) => x.choix)),
            },
          };
        }
        return {
          corps: {
            type: b.type, source: 'neutre', reponses: r.rows.length,
            pourcentages: pourcentagesPublicNeutres(question.bonne_reponse),
          },
        };
      }
      // Aide cellule : une seule demande active par session,
      // non annulable, 60 secondes pour répondre.
      const active = (await c.query(
        `SELECT 1 FROM jeux_aides_cellule
         WHERE palier_id = $1 AND statut = 'en_attente' AND expire_le > now()`,
        [id],
      )).rows[0];
      if (active) throw httpError(409, 'Une demande d\'aide est déjà en cours.');
      const maCellule = await celluleDuMembre(c, mid);
      if (!maCellule) throw httpError(422, 'Aucune cellule de rattachement pour ce joker.');
      const aide = (await c.query(
        `INSERT INTO jeux_aides_cellule
           (palier_id, demandeur_id, etablissement_id, question_id, expire_le)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [id, mid, maCellule, b.question_id, new Date(Date.now() + DUREE_AIDE_MS)],
      )).rows[0];
      return { corps: null, aide, maCellule };
    });
    if (sortie.aide) {
      // Membres de la cellule prévenus doucement, heures
      // calmes gardées, plafond de 100 envois.
      const membres = (await q(
        `SELECT id FROM membres
         WHERE etablissement_id = $1 AND id <> $2 LIMIT 100`,
        [sortie.maCellule, mid],
      )).rows;
      for (const m of membres) {
        await notifierJeux(m.id, 'Aide de cellule',
          'Un membre de votre cellule demande un coup de main sur une question biblique. 60 secondes pour répondre.',
          'jeux_aide_cellule', sortie.aide.id);
      }
      return reply.code(201).send({
        type: 'cellule',
        aide_id: sortie.aide.id,
        expire_le: sortie.aide.expire_le,
      });
    }
    return sortie.corps;
  });

  // Demandes en attente pour les membres de ma cellule,
  // question sans bonne réponse, demandeur jamais nommé.
  app.get('/jeux/aides-cellule/en-attente', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const maCellule = await celluleDuMembre({ query: q }, mid);
    if (!maCellule) return { aides: [] };
    const r = await q(
      `SELECT a.id, a.question_id, a.expire_le, a.cree_le,
              qq.theme, qq.niveau, qq.enonce, qq.choix, qq.reference
       FROM jeux_aides_cellule a
       JOIN jeux_questions qq ON qq.id = a.question_id
       WHERE a.etablissement_id = $1 AND a.demandeur_id <> $2
         AND a.statut = 'en_attente' AND a.expire_le > now()
         AND NOT EXISTS (
           SELECT 1 FROM jeux_aide_reponses ar
           WHERE ar.aide_id = a.id AND ar.membre_id = $2)
       ORDER BY a.cree_le`,
      [maCellule, mid],
    );
    return {
      aides: r.rows.map((row) => ({
        id: row.id,
        expire_le: row.expire_le,
        cree_le: row.cree_le,
        question: {
          id: row.question_id, theme: row.theme, niveau: row.niveau,
          enonce: row.enonce, choix: row.choix, reference: row.reference,
        },
      })),
    };
  });

  // Réponse d'un membre de la cellule, anonyme, une seule.
  app.post('/jeux/aides-cellule/:id/repondre', { preHandler: membreG }, async (req, reply) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const b = z.object({ choix: z.number().int().min(0).max(3) }).parse(req.body ?? {});
    await tx(async (c) => {
      const aide = (await c.query(
        'SELECT * FROM jeux_aides_cellule WHERE id = $1 FOR UPDATE', [id],
      )).rows[0];
      if (!aide) throw httpError(404, 'Demande d\'aide introuvable.');
      if (aide.demandeur_id === mid) throw httpError(422, 'On ne répond pas à sa propre demande.');
      const maCellule = await celluleDuMembre(c, mid);
      if (!maCellule || maCellule !== aide.etablissement_id) {
        throw httpError(403, 'Cette aide concerne une autre cellule.');
      }
      if (aide.statut !== 'en_attente' || new Date(aide.expire_le) <= new Date()) {
        throw httpError(410, 'Cette demande d\'aide a expiré.');
      }
      const deja = (await c.query(
        'SELECT 1 FROM jeux_aide_reponses WHERE aide_id = $1 AND membre_id = $2',
        [id, mid],
      )).rows[0];
      if (deja) throw httpError(409, 'Réponse déjà enregistrée.');
      await c.query(
        `INSERT INTO jeux_aide_reponses (aide_id, membre_id, choix)
         VALUES ($1,$2,$3)`,
        [id, mid, b.choix],
      );
      await audit(c, req, 'jeux.aide_cellule.reponse', 'jeux_aides_cellule', id, {});
    });
    return reply.code(201).send({ enregistree: true });
  });

  // Résultat pour le demandeur : pourcentages sans noms.
  // Zéro réponse après 60 secondes : statut expire et joker
  // rendu, réutilisable une fois.
  app.get('/jeux/aides-cellule/:id', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const { id } = idSchema.parse(req.params);
    const sortie = await tx(async (c) => {
      const aide = (await c.query(
        'SELECT * FROM jeux_aides_cellule WHERE id = $1 FOR UPDATE', [id],
      )).rows[0];
      if (!aide || aide.demandeur_id !== mid) throw httpError(404, 'Demande d\'aide introuvable.');
      const reponses = (await c.query(
        'SELECT choix FROM jeux_aide_reponses WHERE aide_id = $1', [id],
      )).rows;
      let statut = aide.statut;
      let jokerRendu = aide.joker_rendu;
      if (statut === 'en_attente' && new Date(aide.expire_le) <= new Date()) {
        if (reponses.length === 0 && !jokerRendu) {
          await c.query(
            `UPDATE jeux_paliers SET joker_cellule_utilise = false WHERE id = $1`,
            [aide.palier_id],
          );
          jokerRendu = true;
        }
        statut = reponses.length === 0 ? 'expire' : 'termine';
        await c.query(
          `UPDATE jeux_aides_cellule SET statut = $2, joker_rendu = $3 WHERE id = $1`,
          [id, statut, jokerRendu],
        );
        await audit(c, req, 'jeux.aide_cellule.cloture', 'jeux_aides_cellule', id,
          { statut, reponses: reponses.length, joker_rendu: jokerRendu });
      }
      return { aide, reponses, statut, jokerRendu };
    });
    return {
      id,
      statut: sortie.statut,
      expire_le: sortie.aide.expire_le,
      reponses: sortie.reponses.length,
      pourcentages: pourcentagesAide(sortie.reponses.map((r) => r.choix)),
      joker_rendu: sortie.jokerRendu,
    };
  });

  // ── Progression et classement doux ────────────────────────

  // Points, niveau, badges calculés, série de jours et
  // statistiques duels et paliers.
  app.get('/jeux/progression', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const prog = (await q(
      'SELECT * FROM jeux_progression WHERE membre_id = $1', [mid],
    )).rows[0];
    const points = prog?.points ?? 0;
    const duels = (await q(
      `SELECT
         count(*) FILTER (WHERE statut = 'termine')::int AS joues,
         count(*) FILTER (WHERE statut = 'termine' AND gagnant_id = $1)::int AS gagnes,
         count(*) FILTER (WHERE statut = 'termine' AND egalite)::int AS egalites
       FROM jeux_duels WHERE createur_id = $1 OR adversaire_id = $1`,
      [mid],
    )).rows[0];
    const paliers = (await q(
      `SELECT count(*)::int AS sessions,
              COALESCE(max(niveau_atteint), 0)::int AS meilleur_niveau
       FROM jeux_paliers WHERE membre_id = $1`,
      [mid],
    )).rows[0];
    const defiGagne = (await q(
      `SELECT 1 FROM jeux_defi_participations p
       JOIN jeux_defis_cellule d ON d.id = p.defi_id
       WHERE p.membre_id = $1 AND d.statut = 'termine'
       LIMIT 1`,
      [mid],
    )).rows[0];
    // Badge défi : participation à un défi terminé et classé
    // gagné par ma cellule, revérifié par les moyennes.
    let badgeDefi = false;
    if (defiGagne) {
      const defis = (await q(
        `SELECT d.* FROM jeux_defis_cellule d
         JOIN jeux_defi_participations p ON p.defi_id = d.id
         WHERE p.membre_id = $1 AND d.statut = 'termine'`,
        [mid],
      )).rows;
      const maCellule = await celluleDuMembre({ query: q }, mid);
      for (const defi of defis) {
        const resultat = await resultatDefi({ query: q }, defi);
        if (resultat.gagnant_etablissement_id
          && resultat.gagnant_etablissement_id === maCellule) {
          badgeDefi = true;
          break;
        }
      }
    }
    const serie = prog?.serie_jours ?? 0;
    const badges = [];
    if (duels.gagnes >= 1) badges.push('premiere_victoire_duel');
    if (duels.gagnes >= 10) badges.push('dix_victoires_duel');
    if (paliers.meilleur_niveau >= 5) badges.push('palier_5');
    if (paliers.meilleur_niveau >= 10) badges.push('palier_10');
    if (paliers.meilleur_niveau >= 15) badges.push('palier_15');
    if (serie >= 7) badges.push('serie_7_jours');
    if (badgeDefi) badges.push('defi_cellule');
    return {
      points,
      ...niveauDepuisPoints(points),
      badges,
      serie_jours: serie,
      classement_opt_in: prog?.classement_opt_in ?? false,
      statistiques: {
        duels: {
          joues: duels.joues,
          gagnes: duels.gagnes,
          perdus: duels.joues - duels.gagnes - duels.egalites,
          egalites: duels.egalites,
        },
        paliers: {
          sessions: paliers.sessions,
          meilleur_niveau: paliers.meilleur_niveau,
        },
      },
    };
  });

  // Classement doux : seuls les membres volontaires, opt-in,
  // sont affichés. Défaut non classé. Portée cellule ou
  // structure entière.
  app.get('/jeux/classement', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const portee = req.query?.portee || 'structure';
    if (!['cellule', 'structure'].includes(portee)) {
      throw httpError(400, 'Portée invalide, cellule ou structure.');
    }
    const maCellule = portee === 'cellule'
      ? await celluleDuMembre({ query: q }, mid) : null;
    if (portee === 'cellule' && !maCellule) {
      return { portee, classement: [], ma_position: null, opt_in: false };
    }
    const r = await q(
      `SELECT p.membre_id, m.nom_complet, p.points
       FROM jeux_progression p
       JOIN membres m ON m.id = p.membre_id
       WHERE p.classement_opt_in = true
         AND ($1::uuid IS NULL OR m.etablissement_id = $1)
       ORDER BY p.points DESC, m.nom_complet
       LIMIT 50`,
      [maCellule],
    );
    const classement = r.rows.map((row, i) => ({
      position: i + 1,
      membre_id: row.membre_id,
      nom_complet: row.nom_complet,
      points: row.points,
      ...niveauDepuisPoints(row.points),
    }));
    const mienne = classement.find((ligne) => ligne.membre_id === mid);
    const prog = (await q(
      'SELECT classement_opt_in FROM jeux_progression WHERE membre_id = $1', [mid],
    )).rows[0];
    return {
      portee,
      classement,
      ma_position: mienne?.position ?? null,
      opt_in: prog?.classement_opt_in ?? false,
    };
  });

  app.post('/jeux/classement/opt-in', { preHandler: membreG }, async (req) => {
    const mid = membreId(req);
    const b = z.object({ actif: z.boolean() }).parse(req.body ?? {});
    await tx(async (c) => {
      await c.query(
        `INSERT INTO jeux_progression (membre_id, classement_opt_in)
         VALUES ($1, $2)
         ON CONFLICT (membre_id) DO UPDATE SET
           classement_opt_in = EXCLUDED.classement_opt_in,
           modifie_le = now()`,
        [mid, b.actif],
      );
      await audit(c, req, 'jeux.classement.opt_in', 'jeux_progression', mid,
        { actif: b.actif });
    });
    return { opt_in: b.actif };
  });
}
