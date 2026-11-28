// Icônes exactes de la maquette, lot design, 28 nov. 2026.
// Extraites telles quelles de la maquette principale, jamais
// un substitut proche. La bulle Messagerie est déjà branchée
// ailleurs et ne change pas ; le sourire de l'Assistant est
// dans le lot story, pas ici.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

import 'palette.dart';

/// Loupe-horloge d'Opportunité, maquette principale, ligne
/// 2599 : lentille horloge, deux aiguilles, manche de loupe.
const svgLoupeHorloge =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v3l2 2"/></svg>';

/// Marque-page plein, maquette principale, lignes 1481 et
/// suivantes : rempli, jamais en contour. Il marque ce qui
/// est gardé, épisodes, enseignements et publications.
const svgMarquePagePlein =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';

/// Loupe-horloge exacte de la maquette. Sans couleur, elle
/// suit le thème, encre en clair comme en sombre.
class IconeLoupeHorloge extends StatelessWidget {
  const IconeLoupeHorloge({
    super.key,
    this.taille = 24,
    this.couleur,
  });
  final double taille;
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgLoupeHorloge,
      width: taille,
      height: taille,
      colorFilter: ColorFilter.mode(
        couleur ?? CouleursTheme.encre(context),
        BlendMode.srcIn,
      ),
    );
  }
}

/// Marque-page plein exact de la maquette. Sans couleur, il
/// suit le thème, or foncé en clair, or vif en sombre.
class IconeMarquePagePlein extends StatelessWidget {
  const IconeMarquePagePlein({
    super.key,
    this.taille = 24,
    this.couleur,
  });
  final double taille;
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgMarquePagePlein,
      width: taille,
      height: taille,
      colorFilter: ColorFilter.mode(
        couleur ?? CouleursTheme.orTexte(context),
        BlendMode.srcIn,
      ),
    );
  }
}
