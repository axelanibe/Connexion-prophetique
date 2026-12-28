// Palette logo colombe validée Axel, 23 déc. 2026.
// Bleu nuit 0B2A5E dominant, rouge D81E36 actions
// clés, or E8A317 accents larges, fond blanc doux.
import 'package:flutter/material.dart';

import 'smart.dart' show contrasteRenforce;

/// Couleurs générales alignées logo, 23 déc. 2026.
///
/// Les anciens noms bleuNuit, or et orFonce restent réservés
/// aux fonds propres déjà codés ailleurs, carte membre et
/// affiches comprises. Ils ne servent plus aux surfaces
/// générales. Les écrans généraux lisent bleu, bleuDoux,
/// bleuFonce, encre, gris, surface, bordure et blanc, ou
/// CouleursTheme.
abstract final class PaletteNouvelle {
  /// Bleu principal, actions et repères actifs.
  static const bleu = Color(0xFF0B2A5E);

  /// Bleu doux, icônes et lumière des héros.
  static const bleuDoux = Color(0xFF1D4E9E);

  /// Bleu doux clair, textes et icônes en sombre, contraste.
  static const bleuDouxSombre = Color(0xFFA9C2EA);

  /// Texte, icône et bordure sur carte sombre, 27 déc. 2026.
  /// Jamais or, alias bleu illisible sur bleu nuit.
  static const surSombre = bleuDouxSombre;

  /// Bleu foncé, textes bleus sur fond clair.
  static const bleuFonce = Color(0xFF081E42);

  /// Bleu profond, héros et cartes immersives.
  static const bleuProfond = Color(0xFF0B2A5E);
  static const bleuNuitProfond = Color(0xFF0B2A5E);
  static const encre = Color(0xFF131C30);
  static const gris = Color(0xFF5A6579);
  static const surface = Color(0xFFF7F9FC);
  static const bordure = Color(0xFFE2EAF4);
  static const bordureForte = Color(0xFFC3CFE2);
  static const bleuPale = Color(0xFFEBEFF7);
  static const blanc = Color(0xFFFFFFFF);
  static const titreProfond = Color(0xFF06173A);
  static const fondIcone = Color(0xFFEBEFF7);
  static const contourIcone = Color(0xFFDCE3F2);
  static const fondDouxMaquette = Color(0xFFEDF2F9);
  static const inactifPilule = Color(0xFF7C8496);
  static const chevron = Color(0xFF8A93A6);
  static const papier = blanc;

  /// Fonds propres conservés, carte membre et affiches.
  static const carteBleuNuit = Color(0xFF0B2A5E);
  static const carteOr = Color(0xFFE8A317);
  static const carteOrFonce = Color(0xFFB97A08);

  /// Anciens noms généraux migrés refonte smart.
  static const bleuNuit = encre;
  static const or = bleu;
  static const orFonce = bleuFonce;

  /// Anciens noms généraux, valeurs refonte smart.
  static const grisBleu = surface;
  static const encreSecondaire = gris;
  static const rougeBadge = Color(0xFFD81E36);

  /// Rouge logo, badges et actions clés seulement.
  static const rouge = rougeBadge;

  /// Or logo, accents larges seulement, jamais petit texte.
  static const orLogo = Color(0xFFE8A317);

  /// Mode sombre conservé, accent bleu doux lisible.
  static const fondSombre = Color(0xFF071A38);
  static const carteSombre = Color(0xFF0E2A52);
  static const encreSombre = Color(0xFFF4F7FC);
  static const douxSombre = Color(0xFFC7D5EA);
  static const ligneSombre = Color(0xFF1E4476);
  static const fondDouxSombre = Color(0xFF16355F);

  /// Acier des heures couvertes de l'anneau de prière.
  static const acierCouvert = Color(0xFF8299BC);

  /// Fond de l'anneau de prière en sombre.
  static const anneauFondSombre = Color(0xFF0E2A52);
}

/// Couleurs générales qui suivent le thème ambiant.
/// En clair, palette logo du 23 déc. 2026. En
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
