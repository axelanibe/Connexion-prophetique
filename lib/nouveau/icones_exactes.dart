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

/// Comptabilité en argent, tranche SVG, 30 nov. 2026.
/// Recréé dans le style de la présentation Espace structure :
/// billet et pièce en tons argent, dégradés métalliques, sur
/// la pastille claire arrondie du lot. Les octets exacts du
/// SVG de la présentation ne sont pas lisibles directement,
/// ce dessin est une recréation fidèle dans ce style, pas une
/// extraction. Les couleurs sont intrinsèques, jamais teintées
/// par un colorFilter, sinon le métallique disparaît.
const svgComptabiliteArgent =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="agBillet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F5F7"/><stop offset=".5" stop-color="#9AA1AD"/><stop offset="1" stop-color="#E3E6EA"/></linearGradient><linearGradient id="agPiece" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FCFDFE"/><stop offset=".55" stop-color="#B9BFC9"/><stop offset="1" stop-color="#EDEFF2"/></linearGradient></defs><rect x="1.6" y="6.2" width="15.6" height="10.8" rx="2" fill="url(#agBillet)" stroke="#6B7280" stroke-width="1.1"/><circle cx="9.4" cy="11.6" r="3.1" fill="#FBFCFD" stroke="#6B7280" stroke-width="1"/><circle cx="9.4" cy="11.6" r="1.1" fill="#8B939F"/><path d="M4 8.6h1.8M4 14.6h1.8" stroke="#6B7280" stroke-width="1" stroke-linecap="round"/><circle cx="17.4" cy="16.6" r="4.2" fill="url(#agPiece)" stroke="#4B5563" stroke-width="1.2"/><circle cx="17.4" cy="16.6" r="2.3" fill="none" stroke="#6B7280" stroke-width="1"/><circle cx="17.4" cy="16.6" r=".8" fill="#6B7280"/></svg>';

/// Lien parent-enfant, tranche SVG, 30 nov. 2026 : un parent
/// bleu nuit et son enfant or, un cœur or au-dessus d'eux.
/// Même style que la Comptabilité argent, pastille claire
/// arrondie, couleurs intrinsèques, jamais teintées.
const svgLienParentEnfant =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12.8 5.2C11.9 4.3 10.5 4.8 10.5 6c0 1 1.2 1.7 2.3 2.6 1.1-.9 2.3-1.6 2.3-2.6 0-1.2-1.4-1.7-2.3-1.2Z" fill="#D4A017"/><circle cx="7.5" cy="7.2" r="2.6" fill="#0D1B3E"/><path d="M3.1 20.5v-3.4c0-2.6 2-4.4 4.4-4.4s4.4 1.8 4.4 4.4v3.4Z" fill="#0D1B3E"/><circle cx="16.8" cy="11" r="2" fill="#D4A017"/><path d="M13.7 20.5v-2.6c0-1.8 1.4-3.1 3.1-3.1s3.1 1.3 3.1 3.1v2.6Z" fill="#D4A017"/></svg>';

/// Icône Comptabilité en argent, couleurs intrinsèques.
class IconeComptabiliteArgent extends StatelessWidget {
  const IconeComptabiliteArgent({super.key, this.taille = 24});
  final double taille;

  @override
  Widget build(BuildContext context) {
    return SvgPicture.string(
      svgComptabiliteArgent,
      width: taille,
      height: taille,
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
