// Notes personnelles sur les versets, lot 5, 11 déc. 2026,
// maquette validée. Notes privées sur le compte, tous
// appareils : le serveur conserve la référence du verset
// (livre, chapitre, verset, langue) et le texte de la note
// du membre, jamais le texte du verset. Une note par verset
// et par langue, comme l'ancienne note locale. Aucune route
// publique, aucune route administrateur : un membre ne voit,
// ne modifie et ne supprime que ses propres notes.
//
// Ce module ne contient que des constantes, des schémas et
// des aides pures, sans accès base, pour être testé sans
// serveur ni base, comme src/dictionnaire.js. Les routes
// vivent dans src/routes_notes_bible.js.
import { z } from 'zod';

/// Langues de la Bible embarquée, Louis Segond et King James.
export const LANGUES_NOTE_BIBLE = ['fr', 'en'];

/// Bornes de la référence : 66 livres (0 à 65), chapitre
/// 1 à 150 (Psaumes), verset 1 à 176 (Psaume 119).
export const LIVRE_MAX_NOTE_BIBLE = 65;
export const CHAPITRE_MAX_NOTE_BIBLE = 150;
export const VERSET_MAX_NOTE_BIBLE = 176;

/// Longueur maximale du texte d'une note, en caractères.
export const LONGUEUR_MAX_NOTE_BIBLE = 4000;

/// Nombre maximal de notes rendues en une lecture.
export const LIMITE_LISTE_NOTES_BIBLE = 1000;

export const COLONNES_NOTE_BIBLE =
  'id, livre, chapitre, verset, langue, texte, cree_le, modifie_le';

/// Migration idempotente au démarrage, selon le patron des
/// favoris Bible : les notes disparaissent avec le compte
/// (CASCADE sur membres), une note par verset et par langue.
export const MIGRATION_NOTES_BIBLE = `
CREATE TABLE IF NOT EXISTS bible_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  livre smallint NOT NULL CHECK (livre >= 0 AND livre <= 65),
  chapitre smallint NOT NULL CHECK (chapitre >= 1 AND chapitre <= 150),
  verset smallint NOT NULL CHECK (verset >= 1 AND verset <= 176),
  langue text NOT NULL CHECK (langue IN ('fr', 'en')),
  texte text NOT NULL CHECK (char_length(texte) >= 1 AND char_length(texte) <= 4000),
  cree_le timestamptz NOT NULL DEFAULT now(),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  UNIQUE (membre_id, livre, chapitre, verset, langue)
)`;

export const MIGRATION_INDEX_NOTES_BIBLE =
  'CREATE INDEX IF NOT EXISTS bible_notes_membre_idx ON bible_notes (membre_id, modifie_le DESC)';

const texteNoteSchema = z
  .string()
  .transform((v) => v.trim())
  .pipe(z.string().min(1).max(LONGUEUR_MAX_NOTE_BIBLE));

/// Création ou remplacement de la note d'un verset.
/// Schéma strict : aucun champ en trop n'est accepté, donc
/// jamais de membre_id ni de texte de verset côté client.
export const schemaNoteBible = z
  .object({
    livre: z.number().int().min(0).max(LIVRE_MAX_NOTE_BIBLE),
    chapitre: z.number().int().min(1).max(CHAPITRE_MAX_NOTE_BIBLE),
    verset: z.number().int().min(1).max(VERSET_MAX_NOTE_BIBLE),
    langue: z.enum(LANGUES_NOTE_BIBLE),
    texte: texteNoteSchema,
  })
  .strict();

/// Modification du texte seul, la référence ne bouge pas.
export const schemaModificationNoteBible = z
  .object({ texte: texteNoteSchema })
  .strict();

/// Référence de verset valide, ou non. Aide pure pour les
/// contrôles hors zod et les tests.
export function referenceNoteBibleValide({ livre, chapitre, verset, langue } = {}) {
  if (!Number.isInteger(livre) || livre < 0 || livre > LIVRE_MAX_NOTE_BIBLE) return false;
  if (!Number.isInteger(chapitre) || chapitre < 1 || chapitre > CHAPITRE_MAX_NOTE_BIBLE) return false;
  if (!Number.isInteger(verset) || verset < 1 || verset > VERSET_MAX_NOTE_BIBLE) return false;
  return LANGUES_NOTE_BIBLE.includes(langue);
}

/// Texte de note valide après rognage, ou non.
export function texteNoteBibleValide(texte) {
  if (typeof texte !== 'string') return false;
  const propre = texte.trim();
  return propre.length >= 1 && propre.length <= LONGUEUR_MAX_NOTE_BIBLE;
}

/// Note rendue au membre : jamais de membre_id, dates en ISO.
export function formaterNoteBible(row) {
  const iso = (v) => (v instanceof Date ? v.toISOString() : new Date(v).toISOString());
  return {
    id: row.id,
    livre: row.livre,
    chapitre: row.chapitre,
    verset: row.verset,
    langue: row.langue,
    texte: row.texte,
    cree_le: iso(row.cree_le),
    modifie_le: iso(row.modifie_le),
  };
}

/// Détails d'audit d'une note : la référence seulement,
/// jamais le texte, la note reste privée même au journal.
export function detailsAuditNoteBible(note) {
  return {
    livre: note.livre,
    chapitre: note.chapitre,
    verset: note.verset,
    langue: note.langue,
  };
}
