// Refonte smart, 17 déc. 2026. Palette validée par Axel,
// même bleu et même design que e-System Church : blanc
// dominant, cartes blanches, surface grise douce, bordures
// fines, encre presque noire, bleu vif en accent.
import 'package:flutter/material.dart';

/// Couleurs générales de la refonte smart.
///
/// Les anciens noms bleuNuit, or et orFonce restent réservés
/// aux fonds propres déjà codés ailleurs, carte membre et
/// affiches comprises. Ils ne servent plus aux surfaces
/// générales. Les écrans généraux lisent bleu, bleuFonce,
/// encre, gris, surface, bordure et blanc, ou CouleursTheme.
abstract final class PaletteNouvelle {
  static const bleu = Color(0xFF1877F2);
  static const bleuFonce = Color(0xFF1463CC);
  static const encre = Color(0xFF050505);
  static const gris = Color(0xFF65676B);
  static const surface = Color(0xFFF0F2F5);
  static const bordure = Color(0xFFE4E6EB);
  static const bordureForte = Color(0xFFCED0D4);
  static const bleuPale = Color(0xFFE7F3FF);
  static const bleuProfond = Color(0xFF0B3D91);
  static const blanc = Color(0xFFFFFFFF);
  static const papier = blanc;

  /// Fonds propres conservés, carte membre et affiches.
  static const carteBleuNuit = Color(0xFF0B152B);
  static const carteOr = Color(0xFFD4A72C);
  static const carteOrFonce = Color(0xFF8A6A12);

  /// Anciens noms généraux migrés refonte smart.
  static const bleuNuit = bleuFonce;
  static const or = bleu;
  static const orFonce = bleuFonce;

  /// Anciens noms généraux, valeurs refonte smart.
  static const grisBleu = surface;
  static const encreSecondaire = gris;
  static const rougeBadge = Color(0xFFE41E3F);

  /// Mode sombre conservé, accent bleu refonte smart.
  static const fondSombre = Color(0xFF0A141F);
  static const carteSombre = Color(0xFF122335);
  static const encreSombre = Color(0xFFEDF1F5);
  static const douxSombre = Color(0xFFFFFFFF);
  static const ligneSombre = Color(0xFF24384E);
  static const fondDouxSombre = Color(0xFF16324F);

  /// Acier des heures couvertes de l'anneau de prière.
  static const acierCouvert = Color(0xFF7D93B5);

  /// Fond de l'anneau de prière en sombre.
  static const anneauFondSombre = Color(0xFF182B42);
}

/// Couleurs générales qui suivent le thème ambiant.
/// En clair, palette refonte smart exacte. En sombre,
/// surfaces sombres conservées et accent bleu.
abstract final class CouleursTheme {
  static bool estSombre(BuildContext context) =>
      Theme.of(context).brightness == Brightness.dark;

  static Color fond(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.fondSombre : PaletteNouvelle.surface;

  static Color carte(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.carteSombre : PaletteNouvelle.blanc;

  static Color encre(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.encreSombre : PaletteNouvelle.encre;

  static Color doux(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.douxSombre : PaletteNouvelle.gris;

  static Color ligne(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.ligneSombre
      : PaletteNouvelle.bordure;

  /// Bleu des textes et des chiffres. Bleu foncé en clair
  /// pour le contraste, bleu vif en sombre.
  static Color accentTexte(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.bleu : PaletteNouvelle.bleuFonce;

  /// Bleu des icônes et des repères actifs.
  static Color accentIcone(BuildContext context) => PaletteNouvelle.bleu;

  /// Ancien nom gardé pour les écrans non migrés.
  /// La valeur est le bleu refonte smart, jamais l'or.
  static Color orTexte(BuildContext context) => accentTexte(context);

  /// Ancien nom gardé pour les écrans non migrés.
  /// La valeur est le bleu refonte smart, jamais l'or.
  static Color orIcone(BuildContext context) => accentIcone(context);

  /// Fond des pastilles et des zones douces.
  static Color pastille(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.ligneSombre
      : PaletteNouvelle.surface;

  /// Texte secondaire général.
  static Color encreSecondaire(BuildContext context) => doux(context);

  /// Fond doux de sélection et de regroupement.
  static Color fondDoux(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.fondDouxSombre
      : PaletteNouvelle.surface;
}
