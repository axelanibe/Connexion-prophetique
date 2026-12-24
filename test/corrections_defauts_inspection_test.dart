import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/activites_venir.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/modeles_connexion.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/recherche_globale.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';

class _FauxConnexion extends Fake implements ServiceConnexion {}

void main() {
  test('lieu triplé dédupliqué', () {
    expect(lieuPropre("CÔTE D'IVOIRE, CÔTE D'IVOIRE", "CÔTE D'IVOIRE"),
        "CÔTE D'IVOIRE");
    expect(PaletteNouvelle.bleuNuit, PaletteNouvelle.encre);
    expect(PaletteNouvelle.or, PaletteNouvelle.bleu);
  });

  testWidgets('coquille téléphone et desktop, sans hamburger, libellés, largeur',
      (tester) async {
    tester.binding.defaultBinaryMessenger.setMockStreamHandler(
      const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
      MockStreamHandler.inline(onListen: (_, __) {}),
    );
    reglageTheme.mode.value = ThemeMode.dark;
    addTearDown(() => reglageTheme.mode.value = ThemeMode.system);
    for (final taille in [const Size(390, 844), const Size(1920, 959)]) {
      tester.view.physicalSize = taille;
      tester.view.devicePixelRatio = 1;
      await tester.pumpWidget(MaterialApp(
        theme: buildTheme(),
        darkTheme: buildThemeSombre(),
        themeMode: ThemeMode.dark,
        home: NouvelleCoquille(
          membre: Member('Test Membre', 'CP-TEST-0000', 'Bureau national',
              DateTime(2025)),
          nonLus: ValueNotifier<int>(3),
          notificationsNonLues: ValueNotifier<int>(5),
          onRecherche: () {},
          accueil: const Center(child: Text('Accueil réel')),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.byIcon(LucideIcons.menu), findsNothing);
      expect(find.bySemanticsLabel('CONNEXION PROPHÉTIQUE'), findsWidgets);
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(
            find.descendant(
                of: find.byKey(const ValueKey('piluleVerre')),
                matching: find.text(label)),
            findsOneWidget);
      }
      final contenu = find.text('Accueil réel');
      expect(tester.getSize(find.ancestor(of: contenu, matching: find.byType(ConstrainedBox)).first).width,
          lessThanOrEqualTo(1080));
      expect(contenu, findsOneWidget);
      await expectLater(
        find.byType(NouvelleCoquille),
        matchesGoldenFile(taille.width < 500
            ? 'goldens/corrections_coquille_390.png'
            : 'goldens/corrections_coquille_1920.png'),
      );
      expect(find.byType(Drawer), findsNothing);
    }
    addTearDown(tester.view.resetPhysicalSize);
  });

  testWidgets('recherche globale trouve visite et actions', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildThemeSombre(),
      home: PageRechercheGlobale(
        serviceConnexion: _FauxConnexion(),
        onOuvrirDestination: (_) {},
      ),
    ));
    await tester.pump();
    expect(find.text('Actions'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'visite');
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.text('Visite guidée'), findsOneWidget);
  });
}
