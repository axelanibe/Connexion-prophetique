// Destinations de la nouvelle coquille, tranche T1, 26 nov. 2026.
// Les pages pas encore construites (T2 à T9) s'affichent en
// état neutre, titre seulement, aucun contenu inventé.
enum DestinationNouvelle {
  accueil('Accueil'),
  bible('Bible'),
  connexion('Connexion'),
  librairie('Librairie'),
  plus('Plus'),
  profil('Mon profil'),
  carte('Ma carte'),
  journal('Journal personnel'),
  opportunite('Opportunité'),
  suivi('Encadrement'),
  meditation('Méditation'),
  chainePriere('Chaîne de prière'),
  parametres('Paramètres'),
  aPropos('À propos'),
  croissance('Croissance spirituelle'),
  fonctions('Mes fonctions'),
  abonnement('Abonnement'),
  espaceStructure('Espace structure'),
  presences('Mes présences'),
  aide('Aide et contact'),
  documents('Mes documents'),
  notifications('Notifications'),
  messagerie('Messagerie'),
  structure('Structure'),
  etablissements('Nos établissements'),
  bureau('Le Bureau'),
  cotisations('Cotisations'),
  paroleVivante('Parole vivante'),
  mediaChretien('Média Chrétien'),
  elections('Élections'),
  camps('Camps'),
  competitions('Jeux bibliques'),
  donEntraide('Don et entraide'),
  demarche('Démarche administrative'),
  resultatsScolaires('Mes résultats scolaires'),
  // Lot D, 11 déc. 2026 : scan de carte hors ligne, rôle
  // accueil seulement, entrée dans Plus pour ce rôle.
  scanAccueil('Scan accueil'),
  // Désengorgement, 18 déc. 2026 : témoignages approuvés
  // par le Bureau, rubrique Média Chrétien existante,
  // ouverte depuis l'onglet Connexion sans fil social.
  temoignages('Témoignages validés'),
  // Refonte smart finale, 17 déc. 2026.
  nouveautes('Nouveautés'),
  accessibilite('Accessibilité'),
  horsLigne('Hors ligne'),
  statistiques('Statistiques'),
  finances('Finances');

  const DestinationNouvelle(this.titre);
  final String titre;
}
