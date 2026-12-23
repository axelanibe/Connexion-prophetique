// Corrections inspection smart finale, 18 déc. 2026.
// Connexion moderne e-System, structure, aucun doublon.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/connexion_google.dart';
import 'package:connexion_prophetique/main.dart' show ProfilePage, buildTheme;
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

void main() {
  setUp(() {
    reglageTheme.mode.value = ThemeMode.light;
    SharedPreferences.setMockInitialValues({});
  });
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  testWidgets('connexion 390 moderne, structure, un Se connecter',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: ProfilePage(
            initialRegister: false, maintenant: DateTime(2026, 12, 18, 9)),
      ),
    );
    await tester.pumpAndSettle();
    expect(
        find.byWidgetPredicate((w) =>
            w is Image &&
            w.image is AssetImage &&
            (w.image as AssetImage).assetName == 'assets/logo.png'),
        findsOneWidget);
    expect(find.text('Bonjour'), findsOneWidget);
    expect(find.text('Bon retour'), findsNothing);
    expect(find.text('Former pour mieux servir'), findsOneWidget);
    expect(find.textContaining('vie de la structure'), findsOneWidget);
    expect(find.textContaining('communauté'), findsNothing);
    expect(find.text('Se connecter'), findsOneWidget);
    expect(find.text('Continuer'), findsOneWidget);
    expect(find.byType(BoutonConnexionGoogle), findsOneWidget);
    expect(find.text('Conditions'), findsOneWidget);
    expect(find.text('Confidentialité'), findsOneWidget);
    await expectLater(
      find.byType(ProfilePage),
      matchesGoldenFile('goldens/corrections_connexion_390.png'),
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('connexion desktop centrée sans fond noir', (tester) async {
    tester.view.physicalSize = const Size(1440, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: ProfilePage(
            initialRegister: false, maintenant: DateTime(2026, 12, 18, 9)),
      ),
    );
    await tester.pumpAndSettle();
    await expectLater(
      find.byType(ProfilePage),
      matchesGoldenFile('goldens/corrections_connexion_desktop.png'),
    );
    expect(tester.takeException(), isNull);
  });
}
