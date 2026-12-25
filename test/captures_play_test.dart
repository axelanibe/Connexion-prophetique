// Captures Play Store actuelles, 24 déc. 2026.
// Vraies polices, vrai logo, aucune information personnelle.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/chargement_unique.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

Future<void> _polices() async {
  final familles = <String, List<String>>{
    'Plus Jakarta Sans': [
      'assets/fonts/PlusJakartaSans-400.ttf',
      'assets/fonts/PlusJakartaSans-600.ttf',
      'assets/fonts/PlusJakartaSans-700.ttf',
      'assets/fonts/PlusJakartaSans-800.ttf',
    ],
    'Public Sans': [
      'assets/fonts/PublicSans-400.ttf',
      'assets/fonts/PublicSans-600.ttf',
      'assets/fonts/PublicSans-700.ttf',
      'assets/fonts/PublicSans-800.ttf',
    ],
    'Lora': [
      'assets/fonts/Lora-400.ttf',
      'assets/fonts/Lora-600.ttf',
      'assets/fonts/Lora-700.ttf',
    ],
    'Outfit': [
      'assets/fonts/Outfit-400.ttf',
      'assets/fonts/Outfit-600.ttf',
      'assets/fonts/Outfit-700.ttf',
      'assets/fonts/Outfit-800.ttf',
    ],
    'Cinzel': ['assets/fonts/Cinzel-700.ttf'],
    'Roboto': ['assets/fonts/PublicSans-400.ttf','assets/fonts/PublicSans-700.ttf'],
    'packages/lucide_icons_flutter/Lucide': [
      'packages/lucide_icons_flutter/assets/lucide.ttf',
    ],
  };
  for (final e in familles.entries) {
    final loader = FontLoader(e.key);
    for (final chemin in e.value) {
      loader.addFont(rootBundle.load(chemin));
    }
    await loader.load();
  }
}

void main() {
  setUpAll(_polices);
  setUp(() {
    reglageTheme.mode.value = ThemeMode.light;
    SharedPreferences.setMockInitialValues({});
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockStreamHandler(
      const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
      MockStreamHandler.inline(onListen: (_, __) {}),
    );
  });
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  void taille(WidgetTester tester) {
    tester.view.physicalSize = const Size(1080, 2338);
    tester.view.devicePixelRatio = 1080 / 390;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  testWidgets('capture Play accueil', (tester) async {
    taille(tester);
    final membre =
        Member('Membre', 'CP-0000', 'Bureau national', DateTime(2025, 1, 1));
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: NouvelleCoquille(
          membre: membre,
          accueil: PageAccueil(
            nomMembre: 'Membre',
            heure: 9,
            onSearch: () {},
            onComposer: () {},
            onDirect: () {},
            onPhoto: () {},
            onChainePriere: () {},
            onMaCarte: () {},
            onOuvrirBible: () {},
            onJeux: () {},
            repriseBible: 'Genèse 1, verset 1',
            onReprendreBible: () {},
            onPartager: () {},
            versetPriere: const VersetPriere(
              texte: 'Je puis tout par celui qui me fortifie.',
              reference: 'Philippiens 4:13',
            ),
          ),
        ),
      ),
    );
    await tester.pump(const Duration(milliseconds: 800));
    await expectLater(find.byType(NouvelleCoquille),
        matchesGoldenFile('goldens/play_01_accueil.png'));
  });

  testWidgets('capture Play plus', (tester) async {
    taille(tester);
    final membre =
        Member('Membre', 'CP-0000', 'Bureau national', DateTime(2025, 1, 1));
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: Scaffold(body: PagePlus(onNaviguer: (_) {}, membre: membre)),
      ),
    );
    await tester.pump(const Duration(milliseconds: 800));
    await expectLater(
        find.byType(PagePlus), matchesGoldenFile('goldens/play_02_plus.png'));
  });

  testWidgets('capture Play chargement', (tester) async {
    taille(tester);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: const EcranChargementUnique(
          message: 'Préparation',
          etape: 2,
          total: 3,
        ),
      ),
    );
    await tester.pump(const Duration(milliseconds: 800));
    await expectLater(find.byType(EcranChargementUnique),
        matchesGoldenFile('goldens/play_03_chargement.png'));
  });
}
