// Refonte smart, tranche palette coquille, 17 déc. 2026.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/design_config.dart';
import 'package:connexion_prophetique/main.dart' show Cp, buildTheme;
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';

final _membre = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

void main() {
  setUp(() => reglageTheme.mode.value = ThemeMode.light);
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  test('palette exacte, anciens fonds propres conservés', () {
    expect(PaletteNouvelle.bleu, const Color(0xFF1877F2));
    expect(PaletteNouvelle.bleuFonce, const Color(0xFF1463CC));
    expect(PaletteNouvelle.encre, const Color(0xFF050505));
    expect(PaletteNouvelle.gris, const Color(0xFF65676B));
    expect(PaletteNouvelle.surface, const Color(0xFFF0F2F5));
    expect(PaletteNouvelle.bordure, const Color(0xFFE4E6EB));
    expect(PaletteNouvelle.blanc, Colors.white);
    expect(PaletteNouvelle.carteBleuNuit, const Color(0xFF0B152B));
    expect(PaletteNouvelle.carteOr, const Color(0xFFD4A72C));
    expect(Cp.navy, PaletteNouvelle.encre);
    expect(Cp.gold, PaletteNouvelle.bleu);
    expect(Cp.goldDeep, PaletteNouvelle.bleuFonce);
  });

  test('thèmes clair et sombre sans bleu nuit ni or général', () {
    final clair = buildTheme(DesignConfig.defaults());
    expect(clair.colorScheme.primary, PaletteNouvelle.bleu);
    expect(clair.colorScheme.secondary, PaletteNouvelle.bleuFonce);
    expect(clair.colorScheme.surface, PaletteNouvelle.blanc);
    expect(clair.colorScheme.onSurface, PaletteNouvelle.encre);
    expect(clair.scaffoldBackgroundColor, PaletteNouvelle.surface);
    expect(clair.appBarTheme.backgroundColor, PaletteNouvelle.blanc);
    expect(clair.cardTheme.color, PaletteNouvelle.blanc);
    expect(clair.navigationBarTheme.backgroundColor, PaletteNouvelle.blanc);
    expect(clair.tabBarTheme.indicatorColor, PaletteNouvelle.bleu);

    final sombre = buildThemeSombre();
    expect(sombre.colorScheme.primary, PaletteNouvelle.bleu);
    expect(sombre.colorScheme.onPrimary, Colors.white);
    expect(sombre.navigationBarTheme.indicatorColor, PaletteNouvelle.bleu);
    expect(sombre.tabBarTheme.indicatorColor, PaletteNouvelle.bleu);
  });

  testWidgets(
    'une barre libellée, badges, assistant sans doublon ni recouvrement',
    (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      final nonLus = ValueNotifier<int>(3);
      final notifications = ValueNotifier<int>(7);
      await tester.pumpWidget(
        MaterialApp(
          theme: buildTheme(),
          home: NouvelleCoquille(
            membre: _membre,
            nonLus: nonLus,
            notificationsNonLues: notifications,
            accueil: const Center(child: Text('Accueil réel')),
            connexion: const Center(child: Text('Connexion réelle')),
            boutonFlottant: FloatingActionButton(
              key: const ValueKey('assistantTest'),
              onPressed: () {},
              child: const Icon(LucideIcons.sparkles),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();

      expect(find.byType(BottomNavigationBar), findsOneWidget);
      expect(find.byKey(const ValueKey('barreBasseUnique')), findsOneWidget);
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(
          find.descendant(
            of: find.byType(BottomNavigationBar),
            matching: find.text(label),
          ),
          findsOneWidget,
        );
      }
      expect(find.byKey(const ValueKey('badgeMessagerie')), findsOneWidget);
      expect(
        find.byKey(const ValueKey('badgeNotifications')),
        findsOneWidget,
      );
      expect(find.text('3'), findsOneWidget);
      expect(find.text('7'), findsOneWidget);

      final barre = tester.getRect(find.byType(BottomNavigationBar));
      final assistant = tester.getRect(
        find.byKey(const ValueKey('assistantTest')),
      );
      expect(assistant.bottom, lessThanOrEqualTo(barre.top));
      expect(
        find.descendant(
          of: find.byType(BottomNavigationBar),
          matching: find.byIcon(LucideIcons.sparkles),
        ),
        findsNothing,
      );

      notifications.value = 0;
      await tester.pump();
      expect(find.byKey(const ValueKey('badgeNotifications')), findsNothing);

      await tester.tap(
        find.descendant(
          of: find.byType(BottomNavigationBar),
          matching: find.text('Connexion'),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Connexion réelle'), findsOneWidget);
      expect(find.byType(BottomNavigationBar), findsOneWidget);
      expect(find.byKey(const ValueKey('assistantTest')), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );
}
