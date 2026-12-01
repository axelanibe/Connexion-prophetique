// Démarches administratives, 9 points, point 8, 28 nov. 2026 :
// 4 démarches décidées par délégation, chacune avec les pièces
// à fournir écrites avant de commencer, dépôt avec pièces
// jointes, suivi Reçue, En cours, Terminée. Les demandes restent
// privées, visibles seulement par le membre et la structure.
//
// Ce module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base, comme
// src/entraide.js. Les routes vivent dans server.js.

/// Types de démarche, décidés par délégation.
export const TYPES_DEMARCHE = [
  'attestation_membre',
  'certificat_etablissement',
  'absence',
  'autre_secretariat',
];

export const LIBELLES_DEMARCHE = {
  attestation_membre: 'Attestation de membre',
  certificat_etablissement: "Certificat d'établissement",
  absence: 'Absence',
  autre_secretariat: 'Autre demande au secrétariat',
};

/// Pièces à fournir, écrites avant de commencer chaque démarche.
export const PIECES_PAR_TYPE = {
  attestation_membre: ['Carte de membre'],
  certificat_etablissement: ["Pièce d'identité", "Justificatif d'appartenance à l'établissement"],
  absence: ['Motif écrit', 'Justificatif si disponible'],
  autre_secretariat: ['Pièce jointe si utile'],
};

/// Statuts de suivi d'une demande.
export const STATUTS_DEMARCHE = ['reçue', 'en cours', 'terminée'];

export const LONGUEUR_MAX_OBJET_DEMARCHE = 200;
export const LONGUEUR_MAX_DESCRIPTION_DEMARCHE = 2000;

/// Refus d'enregistrement, null quand tout est bon.
export function validerDemandeAdministrative({ type, objet, description, date_debut, date_fin }) {
  if (!TYPES_DEMARCHE.includes(type)) return { statut: 400, message: 'Le type de la démarche est invalide.' };
  if (typeof objet !== 'string' || objet.trim() === '') return { statut: 400, message: "L'objet est obligatoire." };
  if (objet.trim().length > LONGUEUR_MAX_OBJET_DEMARCHE) return { statut: 400, message: "L'objet est trop long." };
  if (typeof description !== 'string' || description.trim() === '') return { statut: 400, message: 'La description est obligatoire.' };
  if (description.trim().length > LONGUEUR_MAX_DESCRIPTION_DEMARCHE) return { statut: 400, message: 'La description est trop longue.' };
  if (type === 'absence') {
    if (!date_debut || !date_fin) return { statut: 400, message: 'Les dates de l’absence sont obligatoires.' };
    if (new Date(date_fin) < new Date(date_debut)) return { statut: 400, message: 'La date de fin est avant la date de début.' };
  }
  return null;
}

/// Refus de changement de statut, null quand tout est bon.
export function validerStatutDemarche({ statut }) {
  if (!STATUTS_DEMARCHE.includes(statut)) return { statut: 400, message: 'Le statut est invalide.' };
  return null;
}

/// Forme renvoyée : la demande avec le nom de son auteur et
/// ses pièces, sans jamais exposer les demandes des autres.
/// Les demandes reçues affichent aussi le nom du demandeur
/// et son établissement, lus par la page Démarche.
export function formaterDemandeAdministrative(ligne) {
  return {
    id: ligne.id,
    type: ligne.type,
    libelle: LIBELLES_DEMARCHE[ligne.type] ?? ligne.type,
    objet: ligne.objet,
    description: ligne.description ?? '',
    statut: ligne.statut,
    reponse: ligne.reponse ?? '',
    urgente: ligne.urgente === true,
    date_debut: ligne.date_debut instanceof Date ? ligne.date_debut.toISOString().slice(0, 10) : (ligne.date_debut ?? null),
    date_fin: ligne.date_fin instanceof Date ? ligne.date_fin.toISOString().slice(0, 10) : (ligne.date_fin ?? null),
    pieces: Array.isArray(ligne.pieces) ? ligne.pieces : [],
    auteur_id: ligne.membre_id,
    auteur_nom: ligne.auteur_nom ?? '',
    demandeur_nom: ligne.auteur_nom ?? '',
    etablissement: ligne.etablissement ?? '',
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : String(ligne.cree_le ?? ''),
    modifie_le: ligne.modifie_le instanceof Date ? ligne.modifie_le.toISOString() : String(ligne.modifie_le ?? ''),
  };
}
