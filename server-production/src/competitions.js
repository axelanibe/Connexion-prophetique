/**
 * Règles métier pures pour Jeux & Compétitions.
 * Les routes doivent toujours appliquer les contrôles d'accès côté serveur.
 */
export const COMPETITION_PERMISSIONS = Object.freeze({
  lire: 'competitions.lire',
  creer: 'competitions.creer',
  modifier: 'competitions.modifier',
  inscrire: 'competitions.inscrire',
  homologuer: 'competitions.homologuer',
  questionsGerer: 'competitions.questions.gerer',
  questionsValider: 'competitions.questions.valider',
  resultatsCorriger: 'competitions.resultats.corriger',
  resultatsValider: 'competitions.resultats.valider',
  classementPublier: 'competitions.classement.publier',
  footballGerer: 'competitions.football.gerer',
  saisonGerer: 'competitions.saison.gerer',
});

export function validerSaison(input = {}) {
  const nom = typeof input.nom === 'string' ? input.nom.trim() : '';
  if (nom.length < 3 || nom.length > 120) return { ok: false, erreur: 'Le nom doit contenir entre 3 et 120 caractères.' };
  const debut = dateIsoValide(input.date_debut);
  const fin = dateIsoValide(input.date_fin);
  if (!debut || !fin) return { ok: false, erreur: 'Dates invalides : format AAAA-MM-JJ attendu.' };
  if (input.date_fin < input.date_debut) return { ok: false, erreur: 'La fin doit être postérieure ou égale au début.' };
  return { ok: true, valeur: { nom, date_debut: input.date_debut, date_fin: input.date_fin } };
}

export function validerCompetition(input = {}) {
  const titre = typeof input.titre === 'string' ? input.titre.trim() : '';
  if (titre.length < 3 || titre.length > 160) return { ok: false, erreur: 'Le titre doit contenir entre 3 et 160 caractères.' };
  if (!['quiz_biblique', 'football', 'autre'].includes(input.discipline)) return { ok: false, erreur: 'Discipline invalide.' };
  const statut = input.statut ?? 'brouillon';
  if (!['brouillon', 'ouverte', 'en_cours', 'terminee', 'annulee'].includes(statut)) return { ok: false, erreur: 'Statut invalide.' };
  if (input.date_debut != null && !dateIsoValide(input.date_debut)) return { ok: false, erreur: 'Date de début invalide.' };
  if (input.date_fin != null && !dateIsoValide(input.date_fin)) return { ok: false, erreur: 'Date de fin invalide.' };
  if (input.date_debut && input.date_fin && input.date_fin < input.date_debut) return { ok: false, erreur: 'La fin doit être postérieure ou égale au début.' };
  return { ok: true, valeur: { titre, description: typeof input.description === 'string' ? input.description.trim() : '', discipline: input.discipline, statut, date_debut: input.date_debut ?? null, date_fin: input.date_fin ?? null } };
}

export function validerScoreMatch(input = {}) {
  const domicile = input.score_domicile;
  const exterieur = input.score_exterieur;
  if (!Number.isInteger(domicile) || domicile < 0 || domicile > 99 || !Number.isInteger(exterieur) || exterieur < 0 || exterieur > 99) {
    return { ok: false, erreur: 'Les scores doivent être des entiers de 0 à 99.' };
  }
  return { ok: true, valeur: { score_domicile: domicile, score_exterieur: exterieur } };
}

export function compteAuClassementNational(competition) {
  return competition?.statut === 'terminee'
    && competition?.statut_homologation === 'homologuee'
    && competition?.compte_classement_national === true;
}

function dateIsoValide(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}


/**
 * Vérifie la hiérarchie nationale sans assimiler les établissements
 * aux délégations. Les niveaux sont stricts : national > régional > local.
 */
export function niveauDelegationParentValide({ niveau, parentId = null, parentNiveau = null } = {}) {
  if (niveau === 'national') return parentId == null && parentNiveau == null;
  if (niveau === 'regional') return parentId != null && parentNiveau === 'national';
  if (niveau === 'local') return parentId != null && parentNiveau === 'regional';
  return false;
}
