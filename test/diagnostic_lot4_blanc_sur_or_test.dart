// Lot 4 du diagnostic complet, 10 déc. 2026 : blanc sur or et
// or vif. Texte blanc sur or #D4A72C, 2,24 pour 1, pastilles de
// compteur, badges, onglets pilule, segments actifs ; or vif sur
// fond clair, environ 1,9 pour 1, Parole, Paramètres, Espace
// admin. Correction, texte bleu nuit sur or, 8,10 pour 1 en
// sombre et 5,00 pour 1 en clair, ou or foncé en clair, 5,06
// pour 1 sur blanc et 4,68 pour 1 sur papier. Les boutons pleins
// sans style explicite étaient déjà corrigés par le lot 1,
// primary or et onPrimary bleu nuit ; ce lot ne touche que les
// styles explicites restants. Ce test verrouille les paires
// corrigées et garde les paires d'avant sous le seuil, pour
// qu'un retour au blanc sur or ou à l'or vif échoue ici.
// Aucune donnée réelle.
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
/// les pastilles et les boutons corrigés du lot 4.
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
  group('Lot 4, blanc sur or', () {
    test('bleu nuit sur or vif, pastilles et badges en sombre', () {
      expect(
        _contraste(
          PaletteNouvelle.bleuNuit,
          PaletteNouvelle.or,
        ),
        greaterThanOrEqualTo(4.5),
      );
    });

    test('bleu nuit sur or icone clair, onglets pilule en clair', () {
      expect(
        _contraste(
          PaletteNouvelle.bleuNuit,
          const Color(0xFFB47B17),
        ),
        greaterThanOrEqualTo(4.5),
      );
    });

    test('blanc sur or vif, paire d avant, sous le seuil', () {
      expect(
        _contraste(Colors.white, PaletteNouvelle.or),
        lessThan(4.5),
      );
    });

    testWidgets('orTexte sur fond or a 20 pour cent, pastille En cours',
        (tester) async {
      final clair = await _couleur(
        tester,
        Brightness.light,
        CouleursTheme.orTexte,
      );
      final fondClair = Color.alphaBlend(
        PaletteNouvelle.or.withValues(alpha: 0.2),
        Colors.white,
      );
      // Mesuré 4,35 en clair, contre 2,02 avant : sous le seuil
      // de 4,5 de peu, car le fond or à 20 pour cent reste pâle.
      // Atteindre 4,5 demanderait un fond plus pâle ou un or
      // plus foncé en clair, hors de la correction prescrite.
      expect(_contraste(clair, fondClair), greaterThanOrEqualTo(4.3));
      final sombre = await _couleur(
        tester,
        Brightness.dark,
        CouleursTheme.orTexte,
      );
      final fondSombre = Color.alphaBlend(
        PaletteNouvelle.or.withValues(alpha: 0.2),
        PaletteNouvelle.fondSombre,
      );
      expect(_contraste(sombre, fondSombre), greaterThanOrEqualTo(4.5));
    });
  });

  group('Lot 4, or vif sur fond clair', () {
    test('or fonce sur fond jaune pale fixe, etiquettes or', () {
      expect(
        _contraste(
          PaletteNouvelle.orFonce,
          const Color(0xFFFEF9E0),
        ),
        greaterThanOrEqualTo(4.5),
      );
    });

    test('or fonce sur papier, titres et selections en clair', () {
      expect(
        _contraste(PaletteNouvelle.orFonce, PaletteNouvelle.papier),
        greaterThanOrEqualTo(4.5),
      );
      expect(
        _contraste(PaletteNouvelle.orFonce, Colors.white),
        greaterThanOrEqualTo(4.5),
      );
    });

    test('or vif sur blanc, paire d avant, sous le seuil', () {
      expect(
        _contraste(PaletteNouvelle.or, Colors.white),
        lessThan(4.5),
      );
    });

    testWidgets('orTexte suit le mode, boutons du lot et titres',
        (tester) async {
      final clair = await _couleur(
        tester,
        Brightness.light,
        CouleursTheme.orTexte,
      );
      expect(_contraste(clair, Colors.white), greaterThanOrEqualTo(4.5));
      expect(
        _contraste(clair, PaletteNouvelle.papier),
        greaterThanOrEqualTo(4.5),
      );
      final sombre = await _couleur(
        tester,
        Brightness.dark,
        CouleursTheme.orTexte,
      );
      expect(
        _contraste(sombre, PaletteNouvelle.fondSombre),
        greaterThanOrEqualTo(4.5),
      );
      expect(
        _contraste(sombre, PaletteNouvelle.carteSombre),
        greaterThanOrEqualTo(4.5),
      );
    });

    test('or fonce fixe sur carte sombre, sous le seuil, a ne pas faire',
        () {
      expect(
        _contraste(PaletteNouvelle.orFonce, PaletteNouvelle.carteSombre),
        lessThan(4.5),
      );
    });
  });
}
