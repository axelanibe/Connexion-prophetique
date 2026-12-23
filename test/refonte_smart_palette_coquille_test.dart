// Refonte smart, tranche palette coquille, 17 déc. 2026.
// Palette bleu doux blanc validée Axel, 22 déc. 2026.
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
    expect(PaletteNouvelle.bleu, const Color(0xFF2673C4));
    expect(PaletteNouvelle.bleuDoux, const Color(0xFF5B9BD5));
    expect(PaletteNouvelle.bleuDouxSombre, const Color(0xFF9CC8F2));
    expect(PaletteNouvelle.bleuFonce, const Color(0xFF1E5FA6));
    expect(PaletteNouvelle.bleuProfond, const Color(0xFF2B6CB0));
    expect(PaletteNouvelle.bleuNuitProfond, const Color(0xFF1B4F82));
    expect(PaletteNouvelle.encre, const Color(0xFF17324D));
    expect(PaletteNouvelle.gris, const Color(0xFF5C7186));
    expect(PaletteNouvelle.surface, const Color(0xFFF7FAFF));
    expect(PaletteNouvelle.bordure, const Color(0xFFD9E6F5));
    expect(PaletteNouvelle.bordureForte, const Color(0xFFB9CFEA));
    expect(PaletteNouvelle.bleuPale, const Color(0xFFEAF3FE));
    expect(PaletteNouvelle.blanc, Colors.white);
    expect(PaletteNouvelle.fondSombre, const Color(0xFF102A44));
    expect(PaletteNouvelle.carteSombre, const Color(0xFF173A5E));
    expect(PaletteNouvelle.encreSombre, const Color(0xFFF2F7FD));
    expect(PaletteNouvelle.douxSombre, const Color(0xFFC9DDF2));
    expect(PaletteNouvelle.ligneSombre, const Color(0xFF2A537E));
    expect(PaletteNouvelle.fondDouxSombre, const Color(0xFF1E4568));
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
    expect(clair.tabBarTheme.labelColor, Colors.white);

    final sombre = buildThemeSombre();
    expect(sombre.colorScheme.primary, PaletteNouvelle.bleuDoux);
    expect(sombre.colorScheme.onPrimary, Colors.white);
    expect(sombre.navigationBarTheme.indicatorColor, PaletteNouvelle.bleuDoux);
    expect(sombre.tabBarTheme.labelColor, Colors.white);
  });

  testWidgets(
    'pilule verre icônes, badges, assistant discret distinct',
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
            onAssistant: () {},
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(BottomNavigationBar), findsNothing);
      expect(find.byKey(const ValueKey('piluleVerre')), findsOneWidget);
      expect(find.text('CONNEXION PROPHÉTIQUE'), findsOneWidget);
      expect(find.byIcon(LucideIcons.menu), findsNothing);
      // Assistant discret en-tête, icône seule, infobulle gardée.
      expect(find.byTooltip('Assistant'), findsOneWidget);
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(
          find.descendant(
            of: find.byKey(const ValueKey('piluleVerre')),
            matching: find.text(label),
          ),
          findsOneWidget,
          reason: label,
        );
      }
      expect(find.byKey(const ValueKey('badgeMessagerie')), findsOneWidget);
      expect(find.byKey(const ValueKey('badgeNotifications')), findsOneWidget);
      expect(find.text('3'), findsOneWidget);
      expect(find.text('7'), findsOneWidget);
      expect(find.text('10'), findsOneWidget);
      expect(find.byType(FloatingActionButton), findsNothing);
      notifications.value = 0;
      await tester.pump();
      expect(find.byKey(const ValueKey('badgeNotifications')), findsNothing);
      expect(find.text('10'), findsNothing);
      await tester.tap(find.byIcon(LucideIcons.users).last);
      await tester.pumpAndSettle();
      expect(find.text('Connexion réelle'), findsOneWidget);
      expect(find.byKey(const ValueKey('piluleVerre')), findsOneWidget);
      expect(find.byType(FloatingActionButton), findsNothing);
      expect(tester.takeException(), isNull);
    },
  );

}
