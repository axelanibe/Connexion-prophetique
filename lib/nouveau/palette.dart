// Bleu Facebook validé Axel, 23 déc. 2026.
// Fond F0F2F5, cartes blanches, bordures fines,
// encre lisible, aucun bleu sur bleu.
import 'package:flutter/material.dart';

import 'smart.dart' show contrasteRenforce;

/// Couleurs générales, bleu Facebook du 23 déc. 2026.
///
/// Les anciens noms bleuNuit, or et orFonce restent réservés
/// aux fonds propres déjà codés ailleurs, carte membre et
/// affiches comprises. Ils ne servent plus aux surfaces
/// générales. Les écrans généraux lisent bleu, bleuDoux,
/// bleuFonce, encre, gris, surface, bordure et blanc, ou
/// CouleursTheme.
abstract final class PaletteNouvelle {
  /// Bleu principal, actions et repères actifs.
  static const bleu = Color(0xFF1877F2);

  /// Bleu doux, icônes et lumière des héros.
  static const bleuDoux = Color(0xFF42A5F5);

  /// Bleu doux clair, textes et icônes en sombre, contraste.
  static const bleuDouxSombre = Color(0xFF9CC8F2);

  /// Bleu foncé, textes bleus sur fond clair.
  static const bleuFonce = Color(0xFF1463CC);

  /// Bleu profond, héros et cartes immersives.
  static const bleuProfond = Color(0xFF1463CC);
  static const bleuNuitProfond = Color(0xFF1463CC);
  static const encre = Color(0xFF050505);
  static const gris = Color(0xFF65676B);
  static const surface = Color(0xFFF0F2F5);
  static const bordure = Color(0xFFE4E6EB);
  static const bordureForte = Color(0xFFCCD0D5);
  static const bleuPale = Color(0xFFE7F3FF);
  static const blanc = Color(0xFFFFFFFF);
  static const papier = blanc;

  /// Fonds propres conservés, carte membre et affiches.
  static const carteBleuNuit = Color(0xFF0B152B);
  static const carteOr = Color(0xFFD4A72C);
  static const carteOrFonce = Color(0xFF8A6A12);

  /// Anciens noms généraux migrés refonte smart.
  static const bleuNuit = encre;
  static const or = bleu;
  static const orFonce = bleuFonce;

  /// Anciens noms généraux, valeurs refonte smart.
  static const grisBleu = surface;
  static const encreSecondaire = gris;
  static const rougeBadge = Color(0xFFE41E3F);

  /// Mode sombre conservé, accent bleu doux lisible.
  static const fondSombre = Color(0xFF102A44);
  static const carteSombre = Color(0xFF173A5E);
  static const encreSombre = Color(0xFFF2F7FD);
  static const douxSombre = Color(0xFFC9DDF2);
  static const ligneSombre = Color(0xFF2A537E);
  static const fondDouxSombre = Color(0xFF1E4568);

  /// Acier des heures couvertes de l'anneau de prière.
  static const acierCouvert = Color(0xFF7D93B5);

  /// Fond de l'anneau de prière en sombre.
  static const anneauFondSombre = Color(0xFF173A5E);
}

/// Couleurs générales qui suivent le thème ambiant.
/// En clair, palette Facebook du 23 déc. 2026. En
/// sombre, surfaces bleu profond et accent bleu doux.
/// Contraste renforcé, accessibilité : textes secondaires
/// et bordures passent en encre pleine, jamais de gris
/// pâle illisible.
abstract final class CouleursTheme {
  static bool estSombre(BuildContext context) =>
      Theme.of(context).brightness == Brightness.dark;

  static Color fond(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.fondSombre : PaletteNouvelle.surface;

  static Color carte(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.carteSombre : PaletteNouvelle.blanc;

  static Color encre(BuildContext context) =>
      estSombre(context) ? PaletteNouvelle.encreSombre : PaletteNouvelle.encre;

  static Color doux(BuildContext context) {
    if (contrasteRenforce.value) return encre(context);
    return estSombre(context)
        ? PaletteNouvelle.douxSombre
        : PaletteNouvelle.gris;
  }

  static Color ligne(BuildContext context) {
    if (contrasteRenforce.value) {
      return estSombre(context)
          ? PaletteNouvelle.douxSombre
          : PaletteNouvelle.bordureForte;
    }
    return estSombre(context)
        ? PaletteNouvelle.ligneSombre
        : PaletteNouvelle.bordure;
  }

  /// Bleu des textes et des chiffres. Bleu foncé en clair
  /// pour le contraste, bleu doux en sombre.
  static Color accentTexte(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.bleuDouxSombre
      : PaletteNouvelle.bleuFonce;

  /// Bleu unique des icônes, doux sur fond pâle.
  static Color accentIcone(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.bleuDouxSombre
      : PaletteNouvelle.bleu;

  /// Ancien nom gardé pour les écrans non migrés.
  static Color orTexte(BuildContext context) => accentTexte(context);

  /// Ancien nom gardé pour les écrans non migrés.
  static Color orIcone(BuildContext context) => accentIcone(context);

  /// Fond des pastilles et des zones douces.
  static Color pastille(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.fondDouxSombre
      : PaletteNouvelle.bleuPale;

  /// Texte secondaire général.
  static Color encreSecondaire(BuildContext context) => doux(context);

  /// Fond doux de sélection et de regroupement.
  static Color fondDoux(BuildContext context) => estSombre(context)
      ? PaletteNouvelle.fondDouxSombre
      : PaletteNouvelle.surface;
}
