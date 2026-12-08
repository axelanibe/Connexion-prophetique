// Nouvelle coquille, tranche T1, 26 nov. 2026.
// Palette de la maquette : elle remplace l'ancienne palette
// avec l'ancienne version, à la bascule T11.
import 'package:flutter/material.dart';

/// Couleurs de la maquette, reprise de l'ancienne palette.
abstract final class PaletteNouvelle {
  static const bleuNuit = Color(0xFF0B152B);
  static const or = Color(0xFFD4A72C);
  static const orFonce = Color(0xFF8A6A12);
  static const papier = Color(0xFFF5F6FA);
  static const rougeBadge = Color(0xFFD92D20);

  /// Mode sombre de la maquette design, 28 nov. 2026 : fond
  /// bleu nuit profond, cartes bleu nuit clair, encre claire,
  /// or à la place de l'or foncé pour les textes dorés.
  static const fondSombre = Color(0xFF0A141F);
  static const carteSombre = Color(0xFF122335);
  static const encreSombre = Color(0xFFEDF1F5);
  /// Texte secondaire. En sombre, blanc comme dans Muse et
  /// Facebook, consigne d'Axel du 3 déc. 2026 : la hiérarchie
  /// se fait par la taille et la graisse, pas par le gris.
  static const douxSombre = Color(0xFFFFFFFF);
  static const ligneSombre = Color(0xFF24384E);
  static const fondDouxSombre = Color(0xFF2A2110);

  /// Acier des heures couvertes de l'anneau de prière, maquette.
  static const acierCouvert = Color(0xFF7D93B5);

  /// Fond de l'anneau de prière en sombre, maquette.
  static const anneauFondSombre = Color(0xFF182B42);
}

/// Couleurs qui suivent le thème ambiant, maquette design.
/// En clair, les valeurs de la maquette ; en sombre, les
/// valeurs sombres de la maquette. Les écrans convertis au
/// mode sombre lisent leurs couleurs ici, jamais en dur.
abstract final class CouleursTheme {
  static bool estSombre(BuildContext context) =>
      Theme.of(context).brightness == Brightness.dark;

  static Color fond(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.fondSombre
      : PaletteNouvelle.papier;

  static Color carte(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.carteSombre : Colors.white;

  static Color encre(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.encreSombre
      : PaletteNouvelle.bleuNuit;

  static Color doux(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.douxSombre
      : const Color(0xFF54626F);

  static Color ligne(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.ligneSombre
      : const Color(0xFFDCE2E9);

  /// Or des textes et des chiffres : or foncé en clair, or
  /// vif en sombre, maquette design.
  static Color orTexte(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.or
      : PaletteNouvelle.orFonce;

  /// Or des icônes : or de la maquette Paramètres en clair,
  /// or vif en sombre. Les icônes dorées lisent leur couleur
  /// ici, jamais en dur, calibration des thèmes, 2 déc. 2026.
  static Color orIcone(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.or
      : const Color(0xFFB47B17);

  /// Fond des pastilles gris bleu : clair de la maquette en
  /// clair, ligne sombre en sombre, calibration des thèmes,
  /// 2 déc. 2026.
  static Color pastille(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.ligneSombre
      : const Color(0xFFEEF2F9);

  /// Fond doux doré, pastille de l'état vide et de Mon temps.
  static Color fondDoux(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.fondDouxSombre
      : const Color(0xFFFBF3D9);
}
