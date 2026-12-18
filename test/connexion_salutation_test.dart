// Connexion, 18 déc. 2026 : salutation selon l'heure
// locale, mots valorisants en rotation douce, toucher
// avance, mouvement réduit respecté, aucun doublon,
// Google blanc, liens entiers cibles 44. Aucun réseau.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/identifiant_connexion.dart';
import 'package:connexion_prophetique/main.dart' show ProfilePage, buildTheme;
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

void main() {
  setUp(() {
    reglageTheme.mode.value = ThemeMode.light;
    SharedPreferences.setMockInitialValues({});
  });
  tearDown(() {
    reglageTheme.mode.value = ThemeMode.system;
    setCurrentLang('fr');
  });

  test('salutation selon le moment de la journée', () {
    DateTime a(int h) => DateTime(2026, 12, 18, h);
    expect(salutationConnexion(a(0)), 'Bonne nuit');
    expect(salutationConnexion(a(4)), 'Bonne nuit');
    expect(salutationConnexion(a(5)), 'Bonjour');
    expect(salutationConnexion(a(11)), 'Bonjour');
    expect(salutationConnexion(a(12)), 'Bon après-midi');
    expect(salutationConnexion(a(17)), 'Bon après-midi');
    expect(salutationConnexion(a(18)), 'Bonsoir');
    expect(salutationConnexion(a(22)), 'Bonsoir');
    expect(salutationConnexion(a(23)), 'Bonne nuit');
  });

  test('douze phrases valorisantes distinctes', () {
    expect(kPhrasesValorisantesConnexion, hasLength(12));
    expect(kPhrasesValorisantesConnexion.toSet(), hasLength(12));
    expect(kPhrasesValorisantesConnexion.first, 'Tu es un don de Dieu.');
    expect(kPhrasesValorisantesConnexion[1], 'Tu es aimé de Dieu.');
  });

  Future<void> monter(WidgetTester tester,
      {bool mouvementReduit = false}) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      builder: mouvementReduit
          ? (context, child) => MediaQuery(
                data: MediaQuery.of(context).copyWith(disableAnimations: true),
                child: child!,
              )
          : null,
      home: ProfilePage(
          initialRegister: false, maintenant: DateTime(2026, 12, 18, 9)),
    ));
    await tester.pumpAndSettle();
  }

  testWidgets('matin, phrase, toucher avance, aucun doublon', (tester) async {
    await monter(tester);
    expect(find.text('Bonjour'), findsOneWidget);
    expect(find.text('Bon retour'), findsNothing);
    expect(find.text('Former pour mieux servir'), findsOneWidget);
    expect(find.textContaining('communauté'), findsNothing);
    expect(find.text('Dieu te voit et te connaît.'), findsOneWidget);
    // Un seul sélecteur, un seul bouton principal.
    expect(find.text('Se connecter'), findsOneWidget);
    expect(find.text('Créer un compte'), findsOneWidget);
    expect(find.byType(FilledButton), findsOneWidget);
    expect(find.text('Continuer'), findsOneWidget);
    // Un seul champ identifiant, indicatif intégré.
    expect(find.byType(ChampIdentifiantConnexion), findsOneWidget);
    expect(find.text('+225'), findsOneWidget);
    // Google blanc, G lisible.
    final google = tester
        .widget<OutlinedButton>(find.byKey(const ValueKey('boutonGoogle')));
    expect(google.style?.backgroundColor?.resolve({}), Colors.white);
    expect(find.text('G'), findsOneWidget);
    // Liens entiers, cibles 44 minimum.
    for (final libelle in ['Conditions', 'Confidentialité']) {
      final taille = tester.getSize(find.ancestor(
          of: find.text(libelle), matching: find.byType(TextButton)));
      expect(taille.height, greaterThanOrEqualTo(44));
      expect(taille.width, greaterThanOrEqualTo(44));
    }
    // Toucher avance la phrase.
    await tester.tap(find.byKey(const ValueKey('phraseValorisante')));
    await tester.pumpAndSettle();
    expect(find.text('Dieu est avec toi.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('rotation douce automatique après six secondes', (tester) async {
    await monter(tester);
    await tester.pump(const Duration(seconds: 6));
    await tester.pump(const Duration(milliseconds: 600));
    expect(find.text('Dieu est avec toi.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('mouvement réduit, pas de rotation, toucher net', (tester) async {
    await monter(tester, mouvementReduit: true);
    await tester.pump(const Duration(seconds: 13));
    expect(find.text('Dieu te voit et te connaît.'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('phraseValorisante')));
    await tester.pump();
    expect(find.text('Dieu est avec toi.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('anglais, salutation et phrase traduites', (tester) async {
    setCurrentLang('en');
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: ProfilePage(
          initialRegister: false, maintenant: DateTime(2026, 12, 18, 20)),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Good evening'), findsOneWidget);
    expect(find.text('God sees you and knows you.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
