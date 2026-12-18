import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/visite_guidee.dart';

void main() {
  setUp(() => reglageTheme.mode.value = ThemeMode.light);
  testWidgets('accueil Facebook composer Amen Partager', (tester) async {
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    var composer = 0;
    var partager = 0;
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: Scaffold(
        body: PageAccueil(
          nomMembre: 'Axel Maurice Anibe',
          onComposer: () => composer++,
          onDirect: () {},
          onPhoto: () {},
          onChainePriere: () {},
          onMaCarte: () {},
          onOuvrirBible: () {},
          onPartager: () => partager++,
          bandeStories: const SizedBox(height: 188, child: Text('Stories')),
          versetPriere: const VersetPriere(
            texte: 'Texte de test.',
            reference: 'Philippiens 4:6',
          ),
        ),
      ),
    ));
    expect(find.text('Quoi de neuf, Axel ?'), findsOneWidget);
    expect(find.text('En direct'), findsOneWidget);
    expect(find.text('Photo'), findsOneWidget);
    expect(find.text('Prière'), findsWidgets);
    expect(find.text('Maintenant'), findsOneWidget);
    expect(find.text('Amen'), findsOneWidget);
    await tester.tap(find.text('Quoi de neuf, Axel ?'));
    await tester.tap(find.text('Amen'));
    await tester.tap(find.text('Partager'));
    await tester.pump();
    expect(composer, 1);
    expect(partager, 1);
    await expectLater(
      find.byType(PageAccueil),
      matchesGoldenFile('goldens/refonte_facebook_accueil_390.png'),
    );
  });

  testWidgets('coquille Facebook titre onglets badges', (tester) async {
    tester.binding.defaultBinaryMessenger.setMockStreamHandler(
      const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
      MockStreamHandler.inline(onListen: (_, __) {}),
    );
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: NouvelleCoquille(
        membre: Member('Axel Maurice Anibe', 'CP-AA-2526', 'Bureau national',
            DateTime(2025, 1, 1)),
        nonLus: ValueNotifier<int>(2),
        notificationsNonLues: ValueNotifier<int>(1),
        onRecherche: () {},
        onAssistant: () {},
        accueil: const Center(child: Text('Accueil réel')),
      ),
    ));
    await tester.pump();
    expect(find.text('connexion prophétique'), findsOneWidget);
    expect(find.byIcon(LucideIcons.menu), findsNothing);
    expect(find.byIcon(LucideIcons.search), findsOneWidget);
    expect(find.byKey(const ValueKey('badgePlus')), findsOneWidget);
    expect(find.text('3'), findsOneWidget);
    expect(find.byType(BottomNavigationBar), findsNothing);
    expect(find.byKey(const ValueKey('barreBasseUnique')), findsOneWidget);
    await expectLater(
      find.byType(NouvelleCoquille),
      matchesGoldenFile('goldens/refonte_facebook_coquille_390.png'),
    );
  });

  testWidgets('menu Plus profil groupes badges', (tester) async {
    tester.view.physicalSize = const Size(390, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    DestinationNouvelle? ouverte;
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: Scaffold(
        body: PagePlus(
          onNaviguer: (d) => ouverte = d,
          membre: Member('Axel Maurice Anibe', 'CP-AA-2526',
              'Bureau national', DateTime(2025, 1, 1)),
          nonLus: ValueNotifier<int>(2),
          notificationsNonLues: ValueNotifier<int>(1),
          onRecherche: () {},
          onAssistant: () {},
        ),
      ),
    ));
    expect(find.text('Menu'), findsOneWidget);
    expect(find.text('Axel Maurice Anibe'), findsOneWidget);
    expect(find.textContaining('CP-AA-2526'), findsOneWidget);
    expect(find.text('Mon compte'), findsOneWidget);
    expect(find.text('Échanges'), findsOneWidget);
    expect(find.text('Assistant CP'), findsOneWidget);
    tester.view.physicalSize = const Size(390, 844);
    await tester.pump();
    await expectLater(
      find.byType(PagePlus),
      matchesGoldenFile('goldens/refonte_facebook_plus_390.png'),
    );
    tester.view.physicalSize = const Size(390, 2400);
    await tester.pump();
    await tester.tap(find.text('Axel Maurice Anibe'));
    expect(ouverte, DestinationNouvelle.profil);
  });

  testWidgets('visite guidée bouton lisible', (tester) async {
    await tester.pumpWidget(const MaterialApp(
      home: VisiteGuideePage(suite: SizedBox.shrink()),
    ));
    final bouton = tester.widget<ElevatedButton>(
      find.widgetWithText(ElevatedButton, 'Commencer'),
    );
    expect(bouton.style?.backgroundColor?.resolve({}), Colors.white);
    expect(
      bouton.style?.foregroundColor?.resolve({}),
      const Color(0xFF1463CC),
    );
  });
}
