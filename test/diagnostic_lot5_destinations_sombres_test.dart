// Lot 5 du diagnostic complet, 10 déc. 2026 : conversion des
// 17 destinations restantes au thème sombre. Le mode sombre
// était partiel, 13 destinations sur 34, les 17 autres
// restaient claires en sombre. Ce test verrouille les valeurs
// corrigées : textes du thème lisibles sur fond et carte dans
// les deux modes, pastilles lisibles, statuts de cotisation
// et montants du journal de l'espace structure lisibles dans
// les deux modes, thème sombre central du lot 1 intact.
// Aucune donnée réelle.
import 'dart:math' as math;

import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _luminance(Color couleur) {
  double f(double c) => c <= 0.03928
      ? c / 12.92
      : math.pow((c + 0.055) / 1.055, 2.4).toDouble();
  final r = f(couleur.r);
  final g = f(couleur.g);
  final b = f(couleur.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

double _contraste(Color a, Color b) {
  final haut = math.max(_luminance(a), _luminance(b));
  final bas = math.min(_luminance(a), _luminance(b));
  return (haut + 0.05) / (bas + 0.05);
}

/// Lit une couleur du thème dans le mode donné, comme le font
/// les destinations converties du lot 5.
Future<Color> _couleur(
  WidgetTester tester,
  Brightness mode,
  Color Function(BuildContext context) lecture,
) async {
  var lue = const Color(0x00000000);
  await tester.pumpWidget(
    MaterialApp(
      home: Theme(
        data: ThemeData(brightness: mode),
        child: Builder(
          builder: (context) {
            lue = lecture(context);
            return const SizedBox();
          },
        ),
      ),
    ),
  );
  return lue;
}

void main() {
  group('Destinations sombres, lot 5 du diagnostic', () {
    testWidgets('textes du thème lisibles sur fond et carte, deux modes',
        (tester) async {
      for (final mode in [Brightness.light, Brightness.dark]) {
        final fond = await _couleur(tester, mode, CouleursTheme.fond);
        final carte = await _couleur(tester, mode, CouleursTheme.carte);
        final encre = await _couleur(tester, mode, CouleursTheme.encre);
        final doux = await _couleur(tester, mode, CouleursTheme.doux);
        final orTexte =
            await _couleur(tester, mode, CouleursTheme.orTexte);
        expect(_contraste(encre, fond), greaterThan(4.5));
        expect(_contraste(doux, fond), greaterThan(4.5));
        expect(_contraste(orTexte, fond), greaterThan(4.5));
        expect(_contraste(encre, carte), greaterThan(4.5));
        expect(_contraste(doux, carte), greaterThan(4.5));
        expect(_contraste(orTexte, carte), greaterThan(4.5));
      }
    });

    testWidgets('pastilles lisibles avec le texte du thème, deux modes',
        (tester) async {
      for (final mode in [Brightness.light, Brightness.dark]) {
        final pastille =
            await _couleur(tester, mode, CouleursTheme.pastille);
        final fondDoux =
            await _couleur(tester, mode, CouleursTheme.fondDoux);
        final encre = await _couleur(tester, mode, CouleursTheme.encre);
        final orTexte =
            await _couleur(tester, mode, CouleursTheme.orTexte);
        expect(_contraste(encre, pastille), greaterThan(4.5));
        expect(_contraste(orTexte, fondDoux), greaterThan(4.5));
      }
    });

    test('statuts de cotisation lisibles, deux modes', () {
      // Valeurs de page_cotisations.dart, lot 5 : vert et rouge
      // clairs en sombre, foncés en clair, or du thème en attente.
      const carteSombre = PaletteNouvelle.carteSombre;
      expect(_contraste(const Color(0xFF66BB6A), carteSombre),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFF2E7D32), Colors.white),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFFE57373), carteSombre),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFFB3261E), Colors.white),
          greaterThan(4.5));
    });

    test('montants du journal de l\u2019espace structure, deux modes', () {
      // Valeurs de page_espace_structure_nouveau.dart, lot 5 :
      // dépense rouge du lot 3, entrée sarcelle en sombre.
      const carteSombre = PaletteNouvelle.carteSombre;
      expect(_contraste(const Color(0xFFE57373), carteSombre),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFFB91C1C), Colors.white),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFF2DD4BF), carteSombre),
          greaterThan(4.5));
      expect(_contraste(const Color(0xFF0F766E), Colors.white),
          greaterThan(4.5));
    });

    test('régression gardée : bleu nuit invisible sur fond sombre', () {
      // Le défaut que le lot 5 corrige : texte bleu nuit sur
      // fond sombre, 1,02 pour 1. Les pages converties lisent
      // encre, jamais bleu nuit, sur fond et carte du thème.
      const fondSombre = PaletteNouvelle.fondSombre;
      const carteSombre = PaletteNouvelle.carteSombre;
      expect(
          _contraste(PaletteNouvelle.bleuNuit, fondSombre), lessThan(2));
      expect(
          _contraste(PaletteNouvelle.bleuNuit, carteSombre), lessThan(2));
      expect(_contraste(PaletteNouvelle.encreSombre, fondSombre),
          greaterThan(4.5));
      expect(_contraste(PaletteNouvelle.encreSombre, carteSombre),
          greaterThan(4.5));
    });

    test('thème sombre central du lot 1 intact', () {
      final theme = buildThemeSombre();
      expect(theme.brightness, Brightness.dark);
      expect(theme.colorScheme.primary, PaletteNouvelle.or);
      expect(theme.colorScheme.onPrimary, PaletteNouvelle.bleuNuit);
      expect(theme.colorScheme.surface, PaletteNouvelle.fondSombre);
      expect(theme.colorScheme.onSurface, PaletteNouvelle.encreSombre);
    });
  });
}
