// Studio actualités, 28 nov. 2026 : catégories, audiences,
// épinglage, brouillon et format Événement. Ce module ne
// contient que des constantes et des aides pures, sans accès
// base, pour être testé sans serveur ni base, comme
// src/demandes_aide.js. Les routes vivent dans server.js.

/// Catégories d'une actualité, liste fermée du studio.
export const CATEGORIES_ACTUALITE = [
  'Actualité',
  'Enseignement',
  'Vie de l’église',
  'Jeunesse & Campus',
  'Urgence',
];

/// Audiences d'une actualité : tous les membres, les
/// responsables et ouvriers, les jeunes et étudiants, les
/// parents. Le filtrage se fait côté application, la route
/// publique des actualités ne connaît pas le membre.
export const AUDIENCES_ACTUALITE = ['tous', 'responsables', 'jeunes', 'parents'];

export const LIBELLES_AUDIENCE_ACTUALITE = {
  tous: 'Tous les membres',
  responsables: 'Responsables & Ouvriers',
  jeunes: 'Jeunes & Étudiants',
  parents: 'Parents',
};

export const LONGUEUR_MAX_LIEU_EVENEMENT = 200;

/// Refus d'enregistrement, null quand tout est bon. La
/// catégorie et l'audience sont des listes fermées, la date
/// d'un événement ne se met pas dans le passé, le lieu tient
/// en 200 caractères.
export function validerPublicationStudio({
  categorie,
  audience,
  epingle,
  brouillon,
  notifier,
  date_evenement,
  lieu_evenement,
}) {
  if (categorie !== undefined && categorie !== null && !CATEGORIES_ACTUALITE.includes(categorie)) {
    return { statut: 400, message: 'Catégorie invalide.' };
  }
  if (audience !== undefined && audience !== null && !AUDIENCES_ACTUALITE.includes(audience)) {
    return { statut: 400, message: 'Audience invalide.' };
  }
  if (epingle !== undefined && epingle !== null && typeof epingle !== 'boolean') {
    return { statut: 400, message: 'Épinglage invalide.' };
  }
  if (brouillon !== undefined && brouillon !== null && typeof brouillon !== 'boolean') {
    return { statut: 400, message: 'Brouillon invalide.' };
  }
  if (notifier !== undefined && notifier !== null && typeof notifier !== 'boolean') {
    return { statut: 400, message: 'Notification invalide.' };
  }
  if (date_evenement !== undefined && date_evenement !== null) {
    const date = date_evenement instanceof Date ? date_evenement : new Date(date_evenement);
    if (Number.isNaN(date.getTime())) return { statut: 400, message: 'Date d’événement invalide.' };
    if (date < new Date(new Date().toISOString().slice(0, 10))) {
      return { statut: 400, message: 'La date de l’événement ne se met pas dans le passé.' };
    }
  }
  if (lieu_evenement !== undefined && lieu_evenement !== null && String(lieu_evenement).length > LONGUEUR_MAX_LIEU_EVENEMENT) {
    return { statut: 400, message: 'Lieu trop long.' };
  }
  return null;
}

/// Forme renvoyée : l'actualité avec ses champs du studio,
/// jamais rien d'autre.
export function formaterActualiteStudio(ligne) {
  return {
    id: ligne.id,
    etablissement_id: ligne.etablissement_id ?? null,
    titre: ligne.titre,
    texte: ligne.texte,
    image_id: ligne.image_id ?? null,
    categorie: ligne.categorie ?? 'Actualité',
    epingle: ligne.epingle === true,
    brouillon: ligne.brouillon === true,
    audience: ligne.audience ?? 'tous',
    date_evenement: ligne.date_evenement instanceof Date
      ? ligne.date_evenement.toISOString()
      : ligne.date_evenement ?? null,
    lieu_evenement: ligne.lieu_evenement ?? null,
    notifier: ligne.notifier !== false,
    publiee_le: ligne.publiee_le instanceof Date ? ligne.publiee_le.toISOString() : String(ligne.publiee_le ?? ''),
    programmee_le: ligne.programmee_le instanceof Date
      ? ligne.programmee_le.toISOString()
      : ligne.programmee_le ?? null,
  };
}
