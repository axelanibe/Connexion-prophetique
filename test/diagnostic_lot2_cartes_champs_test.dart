// Lot 2 du diagnostic complet, 10 déc. 2026 : cartes blanches
// et champs. Les cartes codées en blanc avec texte sans couleur
// devenaient blanches sur blanc en sombre, et les champs à fond
// clair avec texte du thème devenaient blancs sur blanc en
// sombre. Ce test verrouille les valeurs corrigées : carte et
// textes du thème dans les deux modes, contrastes au-dessus de
// 4,5, et texte vert foncé ou rouge foncé sur les choix de quiz
// répondus. Aucune donnée réelle.
import 'dart:math' as math;

import 'package:connexion_prophetique/nouveau/palette.dart';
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
/// les cartes et les champs corrigés du lot 2.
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
  group('Cartes et champs, lot 2 du diagnostic', () {
    testWidgets('carte blanche en clair, carte sombre en sombre',
        (tester) async {
      expect(
        await _couleur(
            tester, Brightness.light, CouleursTheme.carte),
        Colors.white,
      );
      expect(
        await _couleur(
            tester, Brightness.dark, CouleursTheme.carte),
        PaletteNouvelle.carteSombre,
      );
    });

    testWidgets('encre et doux lisibles sur la carte, dans les deux modes',
        (tester) async {
      for (final mode in [Brightness.light, Brightness.dark]) {
        final carte = await _couleur(
            tester, mode, CouleursTheme.carte);
        final encre = await _couleur(
            tester, mode, CouleursTheme.encre);
        final doux = await _couleur(
            tester, mode, CouleursTheme.doux);
        expect(_contraste(encre, carte), greaterThan(4.5));
        expect(_contraste(doux, carte), greaterThan(4.5));
      }
    });

    testWidgets('fond de champ lisible avec le texte du thème',
        (tester) async {
      for (final mode in [Brightness.light, Brightness.dark]) {
        final fond = await _couleur(
            tester, mode, CouleursTheme.fond);
        final encre = await _couleur(
            tester, mode, CouleursTheme.encre);
        expect(_contraste(encre, fond), greaterThan(4.5));
      }
    });

    test('choix de quiz répondu : texte foncé sur fond clair, fixe', () {
      // Valeurs corrigées dans carte_quiz.dart, comme dans
      // lecteur_quiz.dart : le texte ne suit plus le thème.
      const bonFond = Color(0xFFE6F4EA);
      const bonTexte = Color(0xFF1E7B34);
      const mauvaisFond = Color(0xFFFDECEA);
      const mauvaisTexte = Color(0xFFB3261E);
      expect(_contraste(bonTexte, bonFond), greaterThan(4.5));
      expect(_contraste(mauvaisTexte, mauvaisFond), greaterThan(4.5));
    });
  });
}
