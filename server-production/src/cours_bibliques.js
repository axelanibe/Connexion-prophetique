// Cours bibliques structurés, lot 5, 11 déc. 2026 nuit,
// maquette validée. Progression sur le compte du membre :
// le serveur conserve les leçons validées, jamais le texte
// des versets ni les réponses du quiz. Propriété stricte :
// chaque lecture et écriture est bornée par le membre du
// jeton, aucun identifiant de membre accepté du client.
// Le serveur connaît l'ordre des leçons par thème, comme le
// catalogue client, et revérifie le score et le déblocage
// avant d'écrire. Contenu d'exemple côté client, à valider
// par la structure, le serveur ne garde que les identifiants.
//
// Ce module ne contient que des constantes, un schéma et
// des aides pures, sans accès base, pour être testé sans
// serveur ni base, comme src/notes_bible.js. Les routes
// vivent dans src/routes_cours_bibliques.js.
import { z } from 'zod';

/// Thèmes et leçons dans l'ordre, mêmes identifiants que le
/// catalogue client lib/nouveau/modeles_cours_bibliques.dart.
export const THEMES_COURS_BIBLIQUES = [
  { id: 'decouvrir-bible', lecons: ['decouvrir-1', 'decouvrir-2'] },
  { id: 'priere', lecons: ['priere-1', 'priere-2', 'priere-3'] },
  { id: 'confiance', lecons: ['confiance-1', 'confiance-2'] },
];

export const LECONS_COURS_BIBLIQUES = THEMES_COURS_BIBLIQUES.flatMap(
  (t) => t.lecons,
);

/// Quiz de trois questions, deux bonnes réponses valident.
export const QUESTIONS_QUIZ_COURS = 3;
export const BONNES_REPONSES_MIN_COURS = 2;

export const COLONNES_PROGRESSION_COURS =
  'id, lecon_id, bonnes_reponses, termine_le';

/// Migration idempotente au démarrage, selon le patron des
/// notes Bible : la progression disparaît avec le compte
/// (CASCADE sur membres), une ligne par leçon validée.
export const MIGRATION_COURS_BIBLIQUES = `
CREATE TABLE IF NOT EXISTS cours_bibliques_progression (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  lecon_id text NOT NULL CHECK (char_length(lecon_id) BETWEEN 1 AND 80),
  bonnes_reponses smallint NOT NULL CHECK (bonnes_reponses >= 2 AND bonnes_reponses <= 3),
  termine_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (membre_id, lecon_id)
)`;

export const MIGRATION_INDEX_COURS_BIBLIQUES =
  'CREATE INDEX IF NOT EXISTS cours_bibliques_progression_membre_idx ON cours_bibliques_progression (membre_id)';

/// Validation d'une leçon après son quiz. Schéma strict :
/// aucun champ en trop n'est accepté, donc jamais de
/// membre_id côté client, la propriété vient du jeton.
export const schemaProgressionCours = z
  .object({
    lecon_id: z.enum(LECONS_COURS_BIBLIQUES),
    bonnes_reponses: z
      .number()
      .int()
      .min(BONNES_REPONSES_MIN_COURS)
      .max(QUESTIONS_QUIZ_COURS),
  })
  .strict();

/// Thème d'une leçon et son rang dans le thème, ou null
/// quand l'identifiant est inconnu du catalogue.
export function positionLeconCours(leconId) {
  for (const theme of THEMES_COURS_BIBLIQUES) {
    const index = theme.lecons.indexOf(leconId);
    if (index >= 0) return { theme: theme.id, index, lecons: theme.lecons };
  }
  return null;
}

/// Vrai quand la leçon peut être validée : première du
/// thème, déjà validée, ou précédente du thème validée.
/// Les suivantes restent verrouillées, côté serveur aussi.
export function leconCoursDebloquee(leconId, leconsTerminees) {
  const position = positionLeconCours(leconId);
  if (!position) return false;
  const terminees = new Set(leconsTerminees ?? []);
  if (position.index <= 0) return true;
  if (terminees.has(leconId)) return true;
  return terminees.has(position.lecons[position.index - 1]);
}

/// Score qui valide la leçon, ou non. Aide pure pour les
/// contrôles hors zod et les tests.
export function scoreCoursValide(bonnesReponses) {
  return (
    Number.isInteger(bonnesReponses) &&
    bonnesReponses >= BONNES_REPONSES_MIN_COURS &&
    bonnesReponses <= QUESTIONS_QUIZ_COURS
  );
}

/// Ligne de progression rendue au membre : jamais de
/// membre_id, date en ISO.
export function formaterProgressionCours(row) {
  const iso = (v) =>
    v instanceof Date ? v.toISOString() : new Date(v).toISOString();
  return {
    lecon_id: row.lecon_id,
    bonnes_reponses: row.bonnes_reponses,
    termine_le: iso(row.termine_le),
  };
}

/// Détails d'audit : la leçon et le score seulement, jamais
/// les réponses du quiz.
export function detailsAuditCours(row) {
  return { lecon_id: row.lecon_id, bonnes_reponses: row.bonnes_reponses };
}

export const ETATS_VALIDATION_COURS = ['brouillon', 'relecture', 'valide', 'publie'];
export const POINTS_VALIDATION_COURS = [
  'titre_lecons', 'versets_exacts', 'questions_reponses',
  'doctrine', 'francais', 'anglais',
];
export const CATALOGUE_VALIDATION_COURS = [
  { id:'decouvrir-bible', titre:'Découvrir la Bible', type:'interne', source:'CONNEXION PROPHÉTIQUE', droit:'Contenu de la structure', doctrine:'À valider par le Bureau', langue:'fr-en', format:'Leçons et quiz', lien:null },
  { id:'priere', titre:'Prière', type:'interne', source:'CONNEXION PROPHÉTIQUE', droit:'Contenu de la structure', doctrine:'À valider par le Bureau', langue:'fr-en', format:'Leçons et quiz', lien:null },
  { id:'confiance', titre:'Confiance', type:'interne', source:'CONNEXION PROPHÉTIQUE', droit:'Contenu de la structure', doctrine:'À valider par le Bureau', langue:'fr-en', format:'Leçons et quiz', lien:null },
  { id:'thirdmill-dieu', titre:'Nous croyons en Dieu', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'thirdmill-jesus', titre:'Nous croyons en Jésus', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'thirdmill-ancien', titre:'Ancien Testament', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'thirdmill-nouveau', titre:'Nouveau Testament', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'thirdmill-histoire', titre:'Histoire de l’Église', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'thirdmill-pratique', titre:'Théologie pratique', type:'externe', source:'Thirdmill', droit:'Téléchargement et copies à partager autorisés par la source', doctrine:'Réformée, à signaler', langue:'fr', format:'Vidéo, audio, manuscrit, guide', lien:'https://nexus.thirdmill.org/fr/explore' },
  { id:'fun-theologie', titre:'La théologie à l’université', type:'externe', source:'FUN MOOC, Strasbourg et Genève', droit:'Lien externe seulement, aucune copie', doctrine:'Universitaire protestante', langue:'fr', format:'MOOC, six semaines', lien:'https://www.fun-mooc.fr/en/cours/la-theologie-a-luniversite-introduction-a-la-theologie-protestante/' },
  { id:'yale-externe', titre:'Cours Yale', type:'externe', source:'Yale', droit:'Lien externe seulement, aucune copie', doctrine:'À vérifier par le Bureau', langue:'en', format:'Lien externe', lien:null },
  { id:'mit-externe', titre:'Cours MIT', type:'externe', source:'MIT', droit:'Lien externe seulement, aucune copie', doctrine:'À vérifier par le Bureau', langue:'en', format:'Lien externe', lien:null },
  { id:'dallas-externe', titre:'Cours Dallas Theological Seminary', type:'externe', source:'Dallas Theological Seminary', droit:'Lien externe seulement, aucune copie', doctrine:'À vérifier par le Bureau', langue:'en', format:'Lien externe', lien:null },
  { id:'poythress-plus-tard', titre:'Vern Poythress, Westminster', type:'externe', source:'Westminster Theological Seminary', droit:'CC BY-SA 4.0 ou GNU FDL, attribution', doctrine:'Réformée, niveau avancé', langue:'en', format:'Plus tard, anglais', lien:null },
  { id:'openlearn-plus-tard', titre:'OpenLearn, Open University', type:'externe', source:'Open University', droit:'Creative Commons non commercial, attribution', doctrine:'Religion, à vérifier', langue:'en', format:'Plus tard, anglais', lien:null },
];
export const MIGRATION_VALIDATION_COURS = `
CREATE TABLE IF NOT EXISTS cours_validation (
  cours_id text PRIMARY KEY,
  etat text NOT NULL DEFAULT 'brouillon' CHECK (etat IN ('brouillon','relecture','valide','publie')),
  points jsonb NOT NULL DEFAULT '[false,false,false,false,false,false]'::jsonb,
  remarques text NOT NULL DEFAULT '',
  lien_externe text,
  maj_par uuid,
  maj_le timestamptz NOT NULL DEFAULT now()
)`;
export function transitionCoursAutorisee(de, vers) {
  const ok = {
    brouillon:['brouillon','relecture'],
    relecture:['relecture','brouillon','valide'],
    valide:['valide','relecture','publie'],
    publie:['publie','relecture'],
  };
  return (ok[de] ?? []).includes(vers);
}
export const schemaValidationCours = z.object({
  etat: z.enum(ETATS_VALIDATION_COURS).optional(),
  points: z.array(z.boolean()).length(6).optional(),
  remarques: z.string().max(4000).optional(),
  lien_externe: z.string().url().startsWith('https://').nullable().optional(),
}).strict();
