// Rôles de compte et isolation visiteur, lot C, 11 déc. 2026,
// maquette acces-non-membre validée. Miroir d'affichage de
// server-production/src/roles_acces.js : le serveur reste la
// seule autorité, ces règles ne font que cacher ce que le
// serveur refuserait de toute façon.
//
// Visiteur, contenu public seulement : accueil et actualités,
// Bible, Média Chrétien, Parole Vivante, camps, chaîne de
// prière, librairie, Assistant, établissements, à propos,
// aide, paramètres. Jamais cotisation, carte, votes,
// encadrement, documents internes, comptabilité, messagerie,
// mur des membres. Invitation douce à devenir membre,
// fermable, sans blocage.
import 'destinations.dart';

enum RoleCompte {
  visiteur,
  membre,
  accueil,
  structure,
  inconnu;

  static RoleCompte depuis(String? role) => switch (role) {
        'visiteur' => RoleCompte.visiteur,
        'membre' => RoleCompte.membre,
        'accueil' => RoleCompte.accueil,
        'admin_etablissement' || 'admin_general' => RoleCompte.structure,
        _ => RoleCompte.inconnu,
      };
}

extension RoleCompteRegles on RoleCompte {
  bool get estVisiteur => this == RoleCompte.visiteur;

  /// Membre validé ou plus. Inconnu, session d'avant le lot C
  /// sans rôle lisible, est traité comme membre pour ne pas
  /// casser les comptes existants, le serveur tranche.
  bool get estMembreOuPlus => this != RoleCompte.visiteur;

  bool get estAccueil =>
      this == RoleCompte.accueil || this == RoleCompte.structure;
}

/// Destinations publiques du visiteur, liste fermée.
const destinationsVisiteur = <DestinationNouvelle>{
  DestinationNouvelle.accueil,
  DestinationNouvelle.bible,
  DestinationNouvelle.camps,
  DestinationNouvelle.plus,
  DestinationNouvelle.mediaChretien,
  DestinationNouvelle.paroleVivante,
  DestinationNouvelle.chainePriere,
  DestinationNouvelle.librairie,
  DestinationNouvelle.etablissements,
  DestinationNouvelle.bureau,
  DestinationNouvelle.aPropos,
  DestinationNouvelle.aide,
  DestinationNouvelle.parametres,
  DestinationNouvelle.nouveautes,
  DestinationNouvelle.accessibilite,
  DestinationNouvelle.horsLigne,
};

/// Destination ouvrable par ce rôle. Le scan d'accueil, lot D,
/// est réservé au rôle accueil et à la structure, même pour
/// un membre ordinaire.
bool destinationAutorisee(RoleCompte role, DestinationNouvelle destination) {
  if (destination == DestinationNouvelle.scanAccueil) {
    return role.estAccueil;
  }
  // Membre et admin séparés, refonte smart finale :
  // l'espace admin et ses statistiques sont réservés au
  // rôle structure. Un membre ne voit aucune porte admin,
  // le serveur reste la seule autorité.
  if (destination == DestinationNouvelle.espaceStructure ||
      destination == DestinationNouvelle.statistiques ||
      destination == DestinationNouvelle.finances) {
    return role == RoleCompte.structure;
  }
  if (role.estVisiteur) return destinationsVisiteur.contains(destination);
  return true;
}

/// Onglets de la barre du bas selon le rôle : le visiteur n'a
/// pas l'onglet Connexion, mur des membres.
List<DestinationNouvelle> ongletsPourRole(RoleCompte role) => role.estVisiteur
    ? const [
        DestinationNouvelle.accueil,
        DestinationNouvelle.bible,
        DestinationNouvelle.camps,
        DestinationNouvelle.plus,
      ]
    : const [
        DestinationNouvelle.accueil,
        DestinationNouvelle.bible,
        DestinationNouvelle.camps,
        DestinationNouvelle.connexion,
        DestinationNouvelle.plus,
      ];

/// Onglets de l'espace admin, séparé de l'espace membre.
/// Tableau, Membres, Finances, Scan, Plus. Chaque entrée
/// ouvre une page réelle existante, aucune porte morte.
const ongletsAdmin = <DestinationNouvelle>[
  DestinationNouvelle.espaceStructure,
  DestinationNouvelle.structure,
  DestinationNouvelle.finances,
  DestinationNouvelle.scanAccueil,
  DestinationNouvelle.plus,
];
