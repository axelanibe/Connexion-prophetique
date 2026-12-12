// Rôles de compte et isolation visiteur, lot C, 11 déc. 2026,
// maquette acces-non-membre validée.
//
// Trois niveaux, du plus faible au plus fort :
//   visiteur   compte Découvrir, contenu public seulement,
//              aucune fiche membre, aucun matricule.
//   membre     fiche membre validée par le Bureau, matricule,
//              carte et cotisation seulement après validation.
//   accueil    membre chargé de l'accueil, scan de carte en
//              plus des droits membre, lot D.
//   structure  admin_etablissement et admin_general, le Bureau.
//
// Les comptes existants gardent leur rôle. Le défaut de la
// colonne reste membre, la migration n'ajoute que les valeurs
// visiteur et accueil à l'énumération, sans toucher une ligne.
//
// Ce module ne contient que des aides pures, sans accès base,
// testées sans serveur, comme src/verify_carte.js.

export const ROLES_COMPTE = Object.freeze([
  'visiteur',
  'membre',
  'accueil',
  'admin_etablissement',
  'admin_general',
]);

export function estVisiteur(role) {
  return role === 'visiteur';
}

/// Membre validé ou plus : fiche membre, carte, cotisation,
/// votes, encadrement, documents internes. Jamais le visiteur.
export function estMembreOuPlus(role) {
  return role === 'membre' || role === 'accueil' ||
    role === 'admin_etablissement' || role === 'admin_general';
}

/// Structure, le Bureau : validation des demandes d'adhésion,
/// comptabilité, documents internes de gestion.
export function estStructure(role) {
  return role === 'admin_etablissement' || role === 'admin_general';
}

/// Rôle accueil du lot D : scan de carte hors ligne. La
/// structure garde le même droit, pour dépanner à l'entrée.
export function estAccueil(role) {
  return role === 'accueil' || estStructure(role);
}

// Notifications publiques, les seules qu'un visiteur peut
// recevoir : actualités, enseignements, camps, réunions et
// rappels de la chaîne de prière. Tout le reste, cotisation,
// paiement, messagerie, présence d'enfant, moyennes, appels,
// est réservé aux membres. Un type inconnu est réservé par
// défaut, jamais public par accident.
export const TYPES_NOTIFICATION_PUBLIQUE = Object.freeze([
  'nouvelle_actualite',
  'nouvel_enseignement',
  'nouveau_camp',
  'nouvelle_reunion',
  'chaine_priere',
]);

export function notificationAutoriseePourRole(type, role) {
  if (estMembreOuPlus(role)) return true;
  return TYPES_NOTIFICATION_PUBLIQUE.includes(type);
}

/// Catégories de poussée gardées pour un rôle : un visiteur
/// qui enregistre un jeton ne garde que les types publics,
/// même si son application demande la cotisation.
export function filtrerCategoriesPourRole(categories, role) {
  const liste = Array.isArray(categories) ? categories : [];
  return liste.filter((c) => notificationAutoriseePourRole(c, role));
}

// Parcours d'inscription, lot C : deux parcours explicites.
//   decouvrir  visiteur, e-mail et code, sans matricule,
//              sans établissement obligatoire.
//   membre     demande d'adhésion, établissement exigé,
//              validation du Bureau, matricule ensuite.
// Sans parcours, anciennes versions de l'application : le
// comportement d'avant est gardé, membre direct, pour ne pas
// casser les inscriptions des versions déjà installées. La
// nouvelle application envoie toujours un parcours. Limite
// connue : un client qui omet le parcours garde l'ancien
// chemin, à retirer quand les anciennes versions auront
// disparu. La fonction Plateforme, partenaire, garde son
// exception sans établissement, comme avant le lot C.
export function deciderParcoursInscription({ parcours, etablissement_id, fonction } = {}) {
  if (parcours === 'decouvrir') {
    return { parcours: 'decouvrir', role: 'visiteur', demandeMembre: false, refus: null };
  }
  if (parcours === 'membre') {
    if (!etablissement_id && fonction !== 'Plateforme') {
      return {
        parcours: 'membre',
        role: 'visiteur',
        demandeMembre: true,
        refus: { statut: 400, message: 'Choisissez votre établissement.' },
      };
    }
    return { parcours: 'membre', role: 'visiteur', demandeMembre: true, refus: null };
  }
  if (parcours == null || parcours === '') {
    return { parcours: 'ancien', role: 'membre', demandeMembre: false, refus: null };
  }
  return {
    parcours: null,
    role: null,
    demandeMembre: false,
    refus: { statut: 400, message: 'Parcours d’inscription invalide.' },
  };
}

/// Statuts d'une demande d'adhésion, liste fermée.
export const STATUTS_DEMANDE_ADHESION = Object.freeze([
  'en_attente',
  'validee',
  'refusee',
]);

/// Une demande peut être traitée seulement en attente, et un
/// administrateur d'établissement ne traite que les demandes
/// de son établissement. L'administrateur général traite tout,
/// y compris une demande sans établissement, Plateforme.
export function demandeTraitablePar(demande, { role, etablissementAdminId } = {}) {
  if (!demande || demande.statut !== 'en_attente') return false;
  if (role === 'admin_general') return true;
  if (role !== 'admin_etablissement') return false;
  return demande.etablissement_id != null &&
    demande.etablissement_id === etablissementAdminId;
}
