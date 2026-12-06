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

/// Main de prière, défaut 5, 5 déc. 2026, décision d'Axel,
/// corrigée le 5 déc. 2026 puis le 6 déc. 2026 : l'ancien
/// tracé trois lobes lisait la lettre A à 17-22 px (arche
/// pointue, sommets recouverts, couture M12 16V21). Nouveau
/// tracé : trois doigts droits bien espacés, x 7, 12 et 17,
/// trait épais 2,5, coupe en U et courte couture basse, il
/// ne converge plus vers une pointe. Vérifié par capture
/// agrandie x8 à 17 px, 6 déc. 2026.
/// Remplace la chaîne de la tuile Chaîne de prière et du
/// tiroir. Trait currentColor, bouts ronds, style Lucide
/// comme svgLoupeHorloge.
const svgMainPriere =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 12.5V6.5"/><path d="M12 12.5V4"/><path d="M17 12.5V6.5"/><path d="M7 12.5C6.5 16.5 7.5 21 12 21C16.5 21 17.5 16.5 17 12.5"/><path d="M12 15V21"/></svg>';

/// Main de prière exacte. Sans couleur, elle suit le
/// thème, or d'icône comme les autres icônes du menu Plus
/// et du tiroir, or de la maquette en clair, or vif en
/// sombre. La couleur fixe bronze ne suit pas le thème
/// sombre, elle restait sombre quand les autres passaient
/// à l'or vif, pastille non conforme, 5 déc. 2026.
class IconeMainPriere extends StatelessWidget {
  const IconeMainPriere({
    super.key,
    this.taille = 24,
    this.couleur,
  });
  final double taille;
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgMainPriere,
      width: taille,
      height: taille,
      colorFilter: ColorFilter.mode(
        couleur ?? CouleursTheme.orIcone(context),
        BlendMode.srcIn,
      ),
    );
  }
}

/// Loupe-horloge exacte de la maquette. Sans couleur, elle
/// suit le thème, or d'icône comme les autres icônes du
/// menu Plus et du tiroir, même raison que IconeMainPriere.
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
        couleur ?? CouleursTheme.orIcone(context),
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

/// Comptabilité en or trait fin, calibration des thèmes,
/// 2 déc. 2026 : remplace l'argent de la tranche SVG du
/// 30 nov. 2026, illisible sur la pastille claire, les
/// remplissages clairs disparaissaient et ne restaient que
/// les contours gris. Billet et pièce, trait fin currentColor,
/// stroke 2, bouts ronds, style Lucide comme svgLoupeHorloge.
/// La couleur vient du thème, or d'icône, jamais en dur.
const svgComptabiliteArgent =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="11" rx="2"/><circle cx="9" cy="11.5" r="2.5"/><path d="M4.5 11.5h.01M13.5 11.5h.01"/><circle cx="17.5" cy="16.5" r="4"/><circle cx="17.5" cy="16.5" r="1.5"/></svg>';

/// Lien parent-enfant, tranche SVG, 30 nov. 2026 : un parent
/// bleu nuit et son enfant or, un cœur or au-dessus d'eux.
/// Même style que la Comptabilité argent, pastille claire
/// arrondie, couleurs intrinsèques, jamais teintées.
const svgLienParentEnfant =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.8 5.2C11.9 4.3 10.5 4.8 10.5 6c0 1 1.2 1.7 2.3 2.6 1.1-.9 2.3-1.6 2.3-2.6 0-1.2-1.4-1.7-2.3-1.2Z" fill="#D4A017"/><circle cx="7.5" cy="7.2" r="2.6" fill="#0D1B3E"/><path d="M3.1 20.5v-3.4c0-2.6 2-4.4 4.4-4.4s4.4 1.8 4.4 4.4v3.4Z" fill="#0D1B3E"/><circle cx="16.8" cy="11" r="2" fill="#D4A017"/><path d="M13.7 20.5v-2.6c0-1.8 1.4-3.1 3.1-3.1s3.1 1.3 3.1 3.1v2.6Z" fill="#D4A017"/></svg>';

/// Icône Comptabilité en or du thème, sans couleur elle
/// suit le thème, or de la maquette en clair, or vif en
/// sombre, comme IconeMarquePagePlein.
class IconeComptabiliteArgent extends StatelessWidget {
  const IconeComptabiliteArgent({
    super.key,
    this.taille = 24,
    this.couleur,
  });
  final double taille;
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgComptabiliteArgent,
      width: taille,
      height: taille,
      colorFilter: ColorFilter.mode(
        couleur ?? CouleursTheme.orIcone(context),
        BlendMode.srcIn,
      ),
    );
  }
}

/// Icône Lien parent-enfant, couleurs intrinsèques.
class IconeLienParentEnfant extends StatelessWidget {
  const IconeLienParentEnfant({super.key, this.taille = 24});
  final double taille;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgLienParentEnfant,
      width: taille,
      height: taille,
    );
  }
}
