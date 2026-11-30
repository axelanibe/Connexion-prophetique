// Grille unique de l'application, 9 points, point 1, 28 nov. 2026.
// Une seule valeur par élément, appliquée partout, pour que les
// pages ne grandissent plus chacune avec leurs propres marges.
// Les hauteurs sont fixes, jamais un ratio : sur grand écran
// une tuile garde la même hauteur qu'au téléphone.
import 'package:flutter/material.dart';

class Grille {
  /// Marge de page, gauche et droite.
  static const double margePage = 16;

  /// Écart entre deux sections.
  static const double section = 16;

  /// Écart entre deux tuiles ou deux lignes.
  static const double tuile = 8;

  /// Écart entre un titre de section et son contenu.
  static const double titreContenu = 8;

  /// Intérieur d'une carte.
  static const double carte = 12;

  /// Bas de page avant la barre de navigation.
  static const double basPage = 16;

  /// Bas de page de l'accueil, pour dégager le bouton
  /// flottant Assistant : 48 px de bouton + 16 px + 8 px.
  static const double basBoutonAssistant = 72;

  /// Largeur maximale du contenu sur grand écran, centré.
  static const double largeurMax = 720;

  /// Hauteur fixe d'une tuile d'accès rapide.
  static const double hauteurTuileAcces = 76;

  /// Hauteur fixe d'une tuile de sujet ou de moyen.
  static const double hauteurTuileLigne = 76;
}

/// Contenu centré et plafonné en largeur sur grand écran.
/// En dessous de la largeur maximale, il prend toute la largeur.
class ContenuCentre extends StatelessWidget {
  const ContenuCentre({super.key, required this.enfant, this.largeurMax = Grille.largeurMax});
  final Widget enfant;
  final double largeurMax;

  @override
  Widget build(BuildContext context) {
    return Align(
      alignment: Alignment.topCenter,
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: largeurMax),
        child: enfant,
      ),
    );
  }
}

/// Échappe une cellule CSV : guillemets doublés, cellule entre
/// guillemets quand elle contient une virgule, un guillemet ou
/// un retour à la ligne.
String csvCellule(Object? valeur) {
  final texte = (valeur ?? '').toString();
  if (texte.contains(',') || texte.contains('"') || texte.contains('\n')) {
    return '"${texte.replaceAll('"', '""')}"';
  }
  return texte;
}

/// Construit un CSV avec en-tête, une ligne par élément.
String construireCsv(List<String> entetes, List<List<Object?>> lignes) {
  final tampon = StringBuffer();
  tampon.writeln(entetes.map(csvCellule).join(','));
  for (final ligne in lignes) {
    tampon.writeln(ligne.map(csvCellule).join(','));
  }
  return tampon.toString();
}
