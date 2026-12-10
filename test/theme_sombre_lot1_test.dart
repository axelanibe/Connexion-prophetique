// Lot 1 du diagnostic complet, 10 déc. 2026 : thème sombre central.
// primary bleu nuit sur fond sombre, 1,02 pour 1, rendait invisibles
// les boutons sans style. Ce test verrouille les valeurs corrigées :
// primary or, onPrimary bleu nuit, couleurs explicites des thèmes de
// boutons, contrastes au-dessus de 4,5. Aucune donnée réelle.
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

void main() {
  group('Thème sombre, lot 1 du diagnostic', () {
    test('primary or et onPrimary bleu nuit, lisibles sur fond sombre', () {
      final sombre = buildThemeSombre();
      expect(sombre.colorScheme.primary, PaletteNouvelle.or);
      expect(sombre.colorScheme.onPrimary, PaletteNouvelle.bleuNuit);
      expect(
        _contraste(
          sombre.colorScheme.primary,
          sombre.scaffoldBackgroundColor,
        ),
        greaterThan(4.5),
      );
      expect(
        _contraste(
          sombre.colorScheme.onPrimary,
          sombre.colorScheme.primary,
        ),
        greaterThan(4.5),
      );
    });

    test('thèmes de boutons : couleurs explicites, désactivé par défaut',
        () {
      final sombre = buildThemeSombre();
      const encre = Color(0xFFEDF1F5);
      const ligne = Color(0xFF24384E);
      final contour = sombre.outlinedButtonTheme.style!;
      expect(contour.foregroundColor!.resolve({}), encre);
      expect(contour.foregroundColor!.resolve({WidgetState.disabled}),
          isNull);
      expect(contour.side!.resolve({}), const BorderSide(color: ligne));
      final texte = sombre.textButtonTheme.style!;
      expect(texte.foregroundColor!.resolve({}), encre);
      expect(texte.foregroundColor!.resolve({WidgetState.disabled}), isNull);
      final pleins = sombre.filledButtonTheme.style!;
      expect(pleins.backgroundColor!.resolve({}), PaletteNouvelle.or);
      expect(
        pleins.foregroundColor!.resolve({}),
        PaletteNouvelle.bleuNuit,
      );
      expect(pleins.backgroundColor!.resolve({WidgetState.disabled}),
          isNull);
      final surleves = sombre.elevatedButtonTheme.style!;
      expect(surleves.backgroundColor!.resolve({}), PaletteNouvelle.or);
      expect(
        surleves.foregroundColor!.resolve({}),
        PaletteNouvelle.bleuNuit,
      );
      expect(
        _contraste(encre, sombre.scaffoldBackgroundColor),
        greaterThan(4.5),
      );
      expect(
        _contraste(encre, sombre.cardTheme.color!),
        greaterThan(4.5),
      );
    });

    testWidgets('boutons sans style lisibles en sombre', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: buildThemeSombre(),
          home: Scaffold(
            body: Column(
              children: [
                OutlinedButton(
                  onPressed: () {},
                  child: const Text('Écouter'),
                ),
                TextButton(
                  onPressed: () {},
                  child: const Text('Voir tout'),
                ),
                FilledButton(
                  onPressed: () {},
                  child: const Text('Enregistrer'),
                ),
                ElevatedButton(
                  onPressed: () {},
                  child: const Text('Confirmer'),
                ),
              ],
            ),
          ),
        ),
      );
      await tester.pump();
      final contexte =
          tester.element(find.byType(OutlinedButton).first);
      final theme = Theme.of(contexte);
      expect(
        theme.outlinedButtonTheme.style!.foregroundColor!.resolve({}),
        const Color(0xFFEDF1F5),
      );
      expect(
        theme.textButtonTheme.style!.foregroundColor!.resolve({}),
        const Color(0xFFEDF1F5),
      );
      expect(
        theme.filledButtonTheme.style!.backgroundColor!.resolve({}),
        PaletteNouvelle.or,
      );
      expect(
        theme.filledButtonTheme.style!.foregroundColor!.resolve({}),
        PaletteNouvelle.bleuNuit,
      );
      expect(find.text('Écouter'), findsOneWidget);
      expect(find.text('Voir tout'), findsOneWidget);
      expect(find.text('Enregistrer'), findsOneWidget);
      expect(find.text('Confirmer'), findsOneWidget);
    });
  });
}
