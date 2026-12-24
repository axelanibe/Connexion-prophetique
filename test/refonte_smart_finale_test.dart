// Refonte smart finale, 17 déc. 2026.
// Membre et admin séparés, pilule verre, Retour écrit,
// accueil identité propre, aide cherchable, accessibilité.
// Données de test seulement, aucun contenu réel.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_aide_contact.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/smart_pages.dart';

final _membre = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

void _reseauSimule() {
  TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      .setMockStreamHandler(
    const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
    MockStreamHandler.inline(onListen: (_, __) {}),
  );
}

NouvelleCoquille _coquille({String role = 'membre'}) {
  return NouvelleCoquille(
    membre: _membre,
    roleCompte: role,
    nonLus: ValueNotifier<int>(2),
    notificationsNonLues: ValueNotifier<int>(1),
    onRecherche: () {},
    onAssistant: () {},
    accueil: const Center(child: Text('Accueil membre réel')),
    bible: const Center(child: Text('Bible réelle')),
    camps: const Center(child: Text('Camps réels')),
    connexion: const Center(child: Text('Connexion réelle')),
    espaceStructure: const Center(child: Text('Tableau admin réel')),
    structure: const Center(child: Text('Membres Bureau réels')),
    scanAccueil: const Center(child: Text('Scan réel')),
    statistiques: const Center(child: Text('Statistiques réelles')),
  );
}

void main() {
  setUp(() {
    reglageTheme.mode.value = ThemeMode.light;
    SharedPreferences.setMockInitialValues({});
    _reseauSimule();
  });
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  testWidgets('coquille membre 390, titre entier, pilule, assistant',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester
        .pumpWidget(MaterialApp(theme: buildTheme(), home: _coquille()));
    await tester.pumpAndSettle();
    expect(find.text('CONNEXION PROPHÉTIQUE'), findsNothing);
    expect(find.bySemanticsLabel('CONNEXION PROPHÉTIQUE'), findsWidgets);
    expect(find.byIcon(LucideIcons.menu), findsNothing);
    expect(find.textContaining('Ouvrir l’application'), findsNothing);
    expect(find.byKey(const ValueKey('piluleVerre')), findsOneWidget);
    for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus', 'Assistant']) {
      expect(
        find.descendant(
          of: find.byKey(const ValueKey('piluleVerre')),
          matching: find.text(label),
        ),
        findsOneWidget,
        reason: label,
      );
    }
    expect(find.byTooltip('Assistant'), findsNothing);
    expect(find.byIcon(LucideIcons.layoutGrid), findsOneWidget);
    expect(find.byKey(const ValueKey('badgeMessagerie')), findsOneWidget);
    expect(find.byKey(const ValueKey('badgeNotifications')), findsOneWidget);
    expect(find.byType(FloatingActionButton), findsNothing);
    await expectLater(
      find.byType(NouvelleCoquille),
      matchesGoldenFile('goldens/refonte_smart_finale_coquille_390.png'),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('admin séparé, porte unique Plus, bascule et retour',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(theme: buildTheme(), home: _coquille(role: 'admin_general')),
    );
    await tester.pumpAndSettle();
    expect(find.text('Accueil membre réel'), findsOneWidget);
    expect(find.text('Tableau admin réel'), findsNothing);
    await tester.tap(find.text('Plus'));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('porteEspace')), findsOneWidget);
    expect(find.text('Espace admin'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('porteEspace')));
    await tester.pumpAndSettle();
    expect(find.text('Tableau admin réel'), findsOneWidget);
    for (final label in ['Tableau', 'Membres', 'Finances', 'Scan', 'Plus', 'Assistant']) {
      expect(
        find.descendant(
          of: find.byKey(const ValueKey('piluleVerre')),
          matching: find.text(label),
        ),
        findsOneWidget,
        reason: label,
      );
    }
    await tester.tap(find.text('Plus'));
    await tester.pumpAndSettle();
    expect(find.text('Espace membre'), findsOneWidget);
    expect(find.text('Statistiques'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('porteEspace')));
    await tester.pumpAndSettle();
    expect(find.text('Accueil membre réel'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('membre ordinaire sans porte admin, Plus huit entrées',
      (tester) async {
    tester.view.physicalSize = const Size(390, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    DestinationNouvelle? ouverte;
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: Scaffold(
            body: PagePlus(onNaviguer: (d) => ouverte = d, membre: _membre)),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('porteEspace')), findsNothing);
    expect(find.text('Espace structure'), findsNothing);
    expect(find.text('Le Bureau'), findsNothing);
    await tester.tap(find.text('Ma carte'));
    expect(ouverte, DestinationNouvelle.carte);
    expect(tester.takeException(), isNull);
  });

  testWidgets('destination Retour écrit sans flèche', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    final cle = GlobalKey<NouvelleCoquilleState>();
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: NouvelleCoquille(
          key: cle,
          membre: _membre,
          accueil: const Center(child: Text('Accueil membre réel')),
          structure: const Center(child: Text('Membres Bureau réels')),
        ),
      ),
    );
    await tester.pumpAndSettle();
    cle.currentState!.ouvrirDestination(DestinationNouvelle.bureau);
    await tester.pumpAndSettle();
    expect(find.text('Membres Bureau réels'), findsOneWidget);
    expect(find.text('Retour'), findsOneWidget);
    expect(find.byIcon(LucideIcons.arrowLeft), findsNothing);
    expect(find.byIcon(Icons.arrow_back), findsNothing);
    await tester.tap(find.text('Retour'));
    await tester.pumpAndSettle();
    expect(find.text('Accueil membre réel'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('accueil smart 390, héros, reprise, jeux, sans cotisation',
      (tester) async {
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    var composer = 0;
    var partager = 0;
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: Scaffold(
          body: PageAccueil(
            nomMembre: 'Axel Test',
            heure: 9,
            onSearch: () {},
            onComposer: () => composer++,
            onDirect: () {},
            onPhoto: () {},
            onChainePriere: () {},
            onMaCarte: () {},
            onOuvrirBible: () {},
            onJeux: () {},
            repriseBible: 'Exode 1, verset 8',
            onReprendreBible: () {},
            onPartager: () => partager++,
            bandeStories: const SizedBox(height: 140, child: Text('Stories')),
            versetPriere: const VersetPriere(
              texte: 'Texte de test.',
              reference: 'Philippiens 4:6',
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Bonjour, Axel'), findsOneWidget);
    // Devise retirée de l'accueil, gardée ailleurs.
    expect(find.text('Former pour mieux servir'), findsNothing);
    expect(find.text('Photo'), findsNothing);
    expect(find.text('En direct'), findsNothing);
    expect(find.text('Quoi de neuf, Axel ?'), findsNothing);
    expect(find.text('Rechercher un verset, un membre, un événement'),
        findsOneWidget);
    expect(find.text('Maintenant'), findsNothing);
    expect(find.text('Prière'), findsOneWidget);
    expect(find.text('Jeux'), findsOneWidget);
    expect(find.text('Reprendre la Bible'), findsOneWidget);
    expect(find.text('Exode 1, verset 8'), findsOneWidget);
    expect(find.text('Cotisations'), findsNothing);
    expect(find.text('Amen'), findsOneWidget);
    expect(find.text('Publier'), findsNothing);
    expect(composer, 0);
    await tester.scrollUntilVisible(find.text('Partager'), 300,
        scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('Partager'));
    await tester.pumpAndSettle();
    // Choix de partage, story, WhatsApp, partage existant.
    expect(find.text('Partager sur WhatsApp'), findsOneWidget);
    await tester.tap(find.text('Partager').last);
    await tester.pump();
    expect(partager, 1);
    tester.view.physicalSize = const Size(390, 844);
    await tester.pumpAndSettle();
    await expectLater(
      find.byType(PageAccueil),
      matchesGoldenFile('goldens/refonte_smart_finale_accueil_390.png'),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('plus membre capture 390', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: Scaffold(
          body: PagePlus(
            onNaviguer: (_) {},
            membre: _membre,
            onRecherche: () {},
            onAssistant: () {},
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Plus'), findsOneWidget);
    expect(find.text('Mon profil'), findsOneWidget);
    await expectLater(
      find.byType(PagePlus),
      matchesGoldenFile('goldens/refonte_smart_finale_plus_390.png'),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('aide cherchable, accessibilité, nouveautés, hors ligne',
      (tester) async {
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageAideContact())),
    );
    await tester.pumpAndSettle();
    expect(find.text('Rechercher dans l’aide'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'cotisation');
    await tester.pumpAndSettle();
    expect(find.text('Comment payer ma cotisation ?'), findsOneWidget);

    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageAccessibilite())),
    );
    await tester.pumpAndSettle();
    expect(find.text('Contraste renforcé'), findsOneWidget);
    expect(find.text('Grandes touches'), findsOneWidget);
    expect(find.text('Grand'), findsOneWidget);

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageNouveautes(onNaviguer: (_) {})),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Nouveautés'), findsWidgets);
    expect(find.text('Refonte smart, identité propre, fonctions gardées'),
        findsOneWidget);

    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageHorsLigne(onNaviguer: (_) {})),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Hors ligne'), findsWidgets);
    expect(find.text('Bible hors ligne'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('desktop 1440, contenu centré, pilule centrée', (tester) async {
    tester.view.physicalSize = const Size(1440, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester
        .pumpWidget(MaterialApp(theme: buildTheme(), home: _coquille()));
    await tester.pumpAndSettle();
    final pilule = tester.getRect(find.byKey(const ValueKey('piluleVerre')));
    expect(pilule.width, lessThanOrEqualTo(720));
    expect((pilule.center.dx - 720).abs(), lessThan(2));
    await expectLater(
      find.byType(NouvelleCoquille),
      matchesGoldenFile('goldens/refonte_smart_finale_coquille_desktop.png'),
    );
    expect(tester.takeException(), isNull);
  });
}
