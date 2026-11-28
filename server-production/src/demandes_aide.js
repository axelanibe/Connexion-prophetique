// Demandes d'aide privées à la structure, 9 points, point 3,
// 28 nov. 2026 : la V2 d'Axel rend l'entraide privée, une demande
// d'aide va à la structure seulement, rien de public, visible
// seulement par le membre et la structure. À ne pas confondre
// avec l'entraide entre membres (src/entraide.js), publique.
//
// Ce module ne contient que des constantes et des aides pures,
// sans accès base, pour être testé sans serveur ni base, comme
// src/entraide.js. Les routes vivent dans server.js.

/// Motifs de demande d'aide.
export const MOTIFS_AIDE = [
  'Financière',
  'Alimentaire',
  'Santé',
  'Logement',
  'Scolarité',
  'Autre',
];

/// Statuts d'une demande : reçue, en cours, terminée, refusée.
export const STATUTS_AIDE = ['reçue', 'en cours', 'terminée', 'refusée'];

export const LONGUEUR_MAX_MOTIF_AIDE = 80;
export const LONGUEUR_MAX_DESCRIPTION_AIDE = 2000;

/// Refus d'enregistrement, null quand tout est bon. Le motif
/// et une description courte sont obligatoires.
export function validerDemandeAide({ motif, description }) {
  if (typeof motif !== 'string' || motif.trim() === '') return { statut: 400, message: 'Le motif est obligatoire.' };
  if (motif.trim().length > LONGUEUR_MAX_MOTIF_AIDE) return { statut: 400, message: 'Le motif est trop long.' };
  if (typeof description !== 'string' || description.trim() === '') return { statut: 400, message: 'La description est obligatoire.' };
  if (description.trim().length > LONGUEUR_MAX_DESCRIPTION_AIDE) return { statut: 400, message: 'La description est trop longue.' };
  return null;
}

/// Refus de changement de statut, null quand tout est bon.
export function validerStatutAide({ statut }) {
  if (!STATUTS_AIDE.includes(statut)) return { statut: 400, message: 'Le statut est invalide.' };
  return null;
}

/// Forme renvoyée : la demande avec le nom de son auteur,
/// jamais son contact, sans jamais exposer les demandes des
/// autres membres.
export function formaterDemandeAide(ligne) {
  return {
    id: ligne.id,
    motif: ligne.motif,
    description: ligne.description ?? '',
    statut: ligne.statut,
    reponse: ligne.reponse ?? '',
    auteur_id: ligne.membre_id,
    auteur_nom: ligne.auteur_nom ?? '',
    cree_le: ligne.cree_le instanceof Date ? ligne.cree_le.toISOString() : String(ligne.cree_le ?? ''),
    modifie_le: ligne.modifie_le instanceof Date ? ligne.modifie_le.toISOString() : String(ligne.modifie_le ?? ''),
  };
}
