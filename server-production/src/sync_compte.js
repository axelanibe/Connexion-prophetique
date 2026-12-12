// Synchronisation compte et export des données personnelles,
// lots 6 et 7, 11 déc. 2026 nuit, maquettes validées.
//
// Lot 6 : favoris Bible, progression du plan de lecture de
// 365 jours et dernier chapitre lu suivent le compte sur tous
// les appareils. Le serveur ne conserve que des références
// (livre, chapitre, verset, langue, jour du plan), jamais le
// texte d'un verset. Par élément, le dernier changement
// l'emporte, les retraits sont des marques de suppression
// datées, donc rejouer le même envoi ne change rien.
// Lot 7 : export d'un seul fichier des données du membre,
// profil, carte, cotisations, inscriptions, notes, favoris
// et progression. Aucun mot de passe, aucun jeton, aucun
// code de pass : les requêtes nomment leurs colonnes une à
// une et le nettoyage ci-dessous retire toute clé sensible
// qui passerait quand même.
//
// Ce module ne contient que des constantes, des schémas et
// des aides pures, sans accès base, testé sans serveur.
import { z } from 'zod';

/// Bornes réelles de la Bible embarquée : 66 livres,
/// chapitre 1 à 150, verset 1 à 176, plan de 365 jours.
export const LIVRE_MAX_SYNC = 65;
export const CHAPITRE_MAX_SYNC = 150;
export const VERSET_MAX_SYNC = 176;
export const JOUR_PLAN_MAX = 365;

const dateIso = z.string().datetime();

/// Référence de verset synchronisée. Schéma strict : aucun
/// champ en trop, donc jamais de membre_id ni de texte de
/// verset côté client, la propriété vient du jeton seul.
export const schemaRefSync = z
  .object({
    livre: z.number().int().min(0).max(LIVRE_MAX_SYNC),
    chapitre: z.number().int().min(1).max(CHAPITRE_MAX_SYNC),
    verset: z.number().int().min(1).max(VERSET_MAX_SYNC),
    langue: z.enum(['fr', 'en']),
    modifie_le: dateIso,
    supprime: z.boolean().optional(),
  })
  .strict();

/// Un jour du plan de lecture, marqué lu ou retiré.
export const schemaJourPlanSync = z
  .object({
    jour: z.number().int().min(1).max(JOUR_PLAN_MAX),
    modifie_le: dateIso,
    supprime: z.boolean().optional(),
  })
  .strict();

/// Corps complet de POST /moi/bible-sync. Chaque section
/// est facultative, un ancien client qui n'envoie que les
/// favoris reste accepté, et l'envoi est idempotent.
export const schemaBibleSync = z
  .object({
    favoris: z.array(schemaRefSync).max(10000).optional().default([]),
    surlignages: z.array(schemaRefSync).max(10000).optional().default([]),
    plan_lecture: z.array(schemaJourPlanSync).max(JOUR_PLAN_MAX).optional().default([]),
    dernier_chapitre: z.array(schemaRefSync).max(2).optional().default([]),
    taille_texte: z
      .object({
        niveau: z.number().int().min(0).max(2),
        modifie_le: dateIso,
      })
      .strict()
      .nullable()
      .optional(),
  })
  .strict();

/// Dernier changement l'emporte, par élément. Rejouer le
/// même envoi, même date, n'applique rien : idempotence.
export function doitAppliquerSync(existantIso, nouveauIso) {
  if (!existantIso) return true;
  return new Date(nouveauIso).getTime() > new Date(existantIso).getTime();
}

/// Migrations idempotentes au démarrage, patron des favoris :
/// données effacées avec le compte, CASCADE sur membres.
export const MIGRATION_PLAN_LECTURE = `
CREATE TABLE IF NOT EXISTS bible_plan_lecture (
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  jour smallint NOT NULL CHECK (jour >= 1 AND jour <= 365),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  supprime_le timestamptz,
  PRIMARY KEY (membre_id, jour)
)`;

export const MIGRATION_DERNIER_CHAPITRE = `
CREATE TABLE IF NOT EXISTS bible_dernier_chapitre (
  membre_id uuid NOT NULL REFERENCES membres(id) ON DELETE CASCADE,
  langue text NOT NULL CHECK (langue IN ('fr', 'en')),
  livre smallint NOT NULL CHECK (livre >= 0 AND livre <= 65),
  chapitre smallint NOT NULL CHECK (chapitre >= 1 AND chapitre <= 150),
  verset smallint NOT NULL CHECK (verset >= 1 AND verset <= 176),
  modifie_le timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (membre_id, langue)
)`;

/// Détails d'audit d'une synchronisation : des compteurs
/// seulement, jamais une référence ni un contenu.
export function detailsAuditSync(corps) {
  return {
    favoris: corps.favoris?.length ?? 0,
    surlignages: corps.surlignages?.length ?? 0,
    plan_lecture: corps.plan_lecture?.length ?? 0,
    dernier_chapitre: corps.dernier_chapitre?.length ?? 0,
  };
}

/// Clés qui ne partent jamais dans un export, même si une
/// requête les ramenait un jour par erreur.
const CLE_SENSIBLE =
  /(mot_de_passe|password|passwd|hash|token|jeton|secret|code_pass|empreinte|signature|totp|2fa|api_key|cle_r2)/i;

/// Retire récursivement toute clé sensible d'une valeur
/// prête à exporter. Les autres données passent telles
/// quelles, dates déjà en texte ou objets Date sérialisés.
export function nettoyerExport(valeur) {
  if (Array.isArray(valeur)) return valeur.map(nettoyerExport);
  if (valeur && typeof valeur === 'object' && !(valeur instanceof Date)) {
    const propre = {};
    for (const [cle, v] of Object.entries(valeur)) {
      if (CLE_SENSIBLE.test(cle)) continue;
      propre[cle] = nettoyerExport(v);
    }
    return propre;
  }
  return valeur;
}

/// Assemble le fichier d'export du membre, sections fixes
/// dans un ordre stable, nettoyage des secrets appliqué.
export function assemblerExportDonnees({
  profil,
  carte,
  cotisations,
  inscriptions,
  notes,
  favoris,
  progression,
  exporteLe,
}) {
  return nettoyerExport({
    format: 'connexion-prophetique-export-v1',
    exporte_le: exporteLe,
    profil: profil ?? null,
    carte: carte ?? null,
    cotisations: cotisations ?? [],
    inscriptions: inscriptions ?? [],
    notes_bible: notes ?? [],
    favoris_bible: favoris ?? [],
    progression: progression ?? {},
  });
}
