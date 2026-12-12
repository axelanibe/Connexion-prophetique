// Icône Média Chrétien, 11 déc. 2026. Monogramme MC bleu
// nuit, blanc et or, asset SVG propre rendu par flutter_svg,
// déjà présent dans le projet. Tuile bleu nuit à bordure or,
// lisible en clair comme en sombre, traits épais pensés pour
// 24, 32 et 48 px. Aucun texte, rien à couper.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../i18n.dart';

/// Chemin de l'asset, déclaré dans pubspec.yaml.
const cheminIconeMediaChretien = 'assets/media_chretien_mc.svg';

class IconeMediaChretien extends StatelessWidget {
  const IconeMediaChretien({super.key, this.taille = 32});

  /// Côté du carré, en pixels logiques.
  final double taille;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: tr('Média Chrétien'),
      image: true,
      child: SvgPicture.asset(
        cheminIconeMediaChretien,
        width: taille,
        height: taille,
        fit: BoxFit.contain,
      ),
    );
  }
}
