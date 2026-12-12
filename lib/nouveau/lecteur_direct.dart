// Lecteur de direct intégré Média Chrétien, 11 déc. 2026.
// Même patron conditionnel que link_view.dart. Cadre intégré
// sur le web, vue web intégrée sur téléphone, repli ouvrir
// ailleurs. Hôtes autorisés seulement, voir
// lecteur_direct_commun.dart.
export 'lecteur_direct_commun.dart';
export 'lecteur_direct_mobile.dart'
    if (dart.library.html) 'lecteur_direct_web.dart';
