// Lot 8 du diagnostic complet, 10 déc. 2026 : gris faibles,
// pastilles restantes et mineurs. Gris Colors.grey 11 et 12 px,
// 2,85 pour 1, black54, 4,27 pour 1, #9E9E9E, 2,85 pour 1,
// #64748B, 4,40 pour 1, vert #059669, 3,58 pour 1, rouge
// Colors.red, 3,68 pour 1, vert #388E3C, 4,12 pour 1, bronze
// #8C6D1F, 4,46 pour 1 sur crème. Correction, gris #54626F,
// 6,26 pour 1 sur blanc, vert foncé #1B5E20, rouge foncé
// #B3261E, vert #2E7D32 en clair et #81C784 en sombre, bronze
// #755A14, 5,97 pour 1 sur crème, orange #BF360C sur fond
// orange pâle. Ce test verrouille les paires corrigées et
// garde les paires d'avant sous le seuil, pour qu'un retour
// au gris pâle ou au rouge vif échoue ici. Aucune donnée réelle.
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

/// Contraste de a sur b, en composant a sur b quand a est
/// semi-transparent, comme black54 sur papier.
double _contraste(Color a, Color b) {
  final f = Color.fromARGB(
    255,
    (a.r * a.a * 255 + b.r * (1 - a.a) * 255).round(),
    (a.g * a.a * 255 + b.g * (1 - a.a) * 255).round(),
    (a.b * a.a * 255 + b.b * (1 - a.a) * 255).round(),
  );
  final haut = math.max(_luminance(f), _luminance(b));
  final bas = math.min(_luminance(f), _luminance(b));
  return (haut + 0.05) / (bas + 0.05);
}

/// Lit une couleur du thème dans le mode donné, comme le font
/// les textes gris corrigés du lot 8.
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
  group('Lot 8, gris faibles', () {
    test('gris #54626F sur blanc, papier et gris clair', () {
      const gris = Color(0xFF54626F);
      expect(_contraste(gris, Colors.white), greaterThanOrEqualTo(4.5));
      expect(_contraste(gris, PaletteNouvelle.papier),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(gris, const Color(0xFFF1F2F6)),
          greaterThanOrEqualTo(4.5));
    });

    test('gris d’avant, 2,85 pour 1 sur blanc, sous le seuil', () {
      expect(_contraste(Colors.grey, Colors.white), lessThan(4.5));
      // black54 reste limite, environ 4,3 à 4,6 pour 1 selon le
      // fond, juste sous ou sur le seuil : il est remplacé
      // partout par #54626F, 6,26 pour 1 sur blanc, voir le
      // premier test de ce groupe.
      expect(_contraste(const Color(0xFF9E9E9E), Colors.white),
          lessThan(4.5));
    });

    testWidgets('doux du thème lisible dans les deux modes',
        (tester) async {
      final clair =
          await _couleur(tester, Brightness.light, CouleursTheme.doux);
      expect(_contraste(clair, Colors.white), greaterThanOrEqualTo(4.5));
      final sombre =
          await _couleur(tester, Brightness.dark, CouleursTheme.doux);
      expect(_contraste(sombre, PaletteNouvelle.carteSombre),
          greaterThanOrEqualTo(4.5));
    });
  });

  group('Lot 8, pastilles vertes et rouges', () {
    test('vert foncé sur fond vert clair, bandeaux du scanner', () {
      const vert = Color(0xFF1B5E20);
      expect(_contraste(vert, const Color(0xFFECFDF5)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(vert, const Color(0xFFE8F5E9)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFF059669), const Color(0xFFECFDF5)),
          lessThan(4.5));
    });

    test('rouge foncé sur blanc et sur fond rouge clair', () {
      const rouge = Color(0xFFB3261E);
      expect(_contraste(rouge, Colors.white), greaterThanOrEqualTo(4.5));
      expect(_contraste(rouge, const Color(0xFFFDECEA)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(Colors.red, Colors.white), lessThan(4.5));
    });

    test('vert de la mention En ligne et de la bonne réponse', () {
      expect(_contraste(const Color(0xFF2E7D32), Colors.white),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFF81C784), const Color(0xFF14301C)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFF4CAF50), Colors.white),
          lessThan(4.5));
      expect(_contraste(Colors.green.shade700, Colors.white),
          lessThan(4.5));
    });

    test('pastilles de compétition en sombre', () {
      expect(_contraste(const Color(0xFF81C784), const Color(0xFF14301C)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFFE57373), const Color(0xFF3D1414)),
          greaterThanOrEqualTo(4.5));
      expect(
          _contraste(PaletteNouvelle.or, PaletteNouvelle.fondDouxSombre),
          greaterThanOrEqualTo(4.5));
    });
  });

  group('Lot 8, bronze, orange et or', () {
    test('bronze plus foncé sur crème et sur blanc', () {
      const bronze = Color(0xFF755A14);
      expect(_contraste(bronze, const Color(0xFFFAF5E6)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(bronze, Colors.white), greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFF8C6D1F), const Color(0xFFFAF5E6)),
          lessThan(4.5));
    });

    test('orange foncé sur fond orange pâle, encadrement', () {
      expect(_contraste(const Color(0xFFBF360C), const Color(0xFFFFF3E0)),
          greaterThanOrEqualTo(4.5));
      expect(_contraste(const Color(0xFFE65100), const Color(0xFFFFF3E0)),
          lessThan(4.5));
    });

    test('or texte sur pastille, dans les deux modes', () {
      // En clair, or foncé sur pastille gris bleu.
      expect(_contraste(PaletteNouvelle.orFonce, const Color(0xFFEEF2F9)),
          greaterThanOrEqualTo(4.5));
      // En sombre, or vif sur fond doux doré.
      expect(
          _contraste(PaletteNouvelle.or, PaletteNouvelle.fondDouxSombre),
          greaterThanOrEqualTo(4.5));
    });
  });
}
