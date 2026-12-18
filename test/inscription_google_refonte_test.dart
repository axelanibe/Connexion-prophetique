// Refonte inscription et Google, maquette validée du
// 12 déc. 2026, puis lot C comptes : Bienvenue, Google
// premier, champ unique d'identification, +225 d'abord,
// +1 en choix, erreurs humaines, clair et sombre à
// 320 px. Aucun réseau réel.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/connexion_google.dart';
import 'package:connexion_prophetique/identifiant_connexion.dart';
import 'package:connexion_prophetique/main.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

void main() {
  late ApiClient ancienApi;

  setUp(() {
    ancienApi = api;
    SharedPreferences.setMockInitialValues({});
  });
  tearDown(() => api = ancienApi);

  Future<void> monter(WidgetTester tester,
      {bool register = false, bool sombre = false}) async {
    tester.view.physicalSize = const Size(320, 700);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    reglageTheme.mode.value = sombre ? ThemeMode.dark : ThemeMode.light;
    addTearDown(() => reglageTheme.mode.value = ThemeMode.system);
    await tester.pumpWidget(MaterialApp(
      home: ProfilePage(
          initialRegister: register, maintenant: DateTime(2026, 12, 18, 9)),
    ));
    await tester.pumpAndSettle();
  }

  test('serverClientId web public de la structure', () {
    expect(kGoogleServerClientId,
        '699524469293-mvch5r5s9vbqda7uqgtsgedpijeirag7.apps.googleusercontent.com');
  });

  test('erreurs humaines, aucun jargon de jeton', () {
    expect(
      messageErreurHumaineAuth('Jeton Google émis pour une autre application.'),
      'Google n’a pas pu confirmer votre compte. Réessayez, ou continuez par e-mail.',
    );
    expect(messageErreurHumaineAuth('Jeton expiré.'),
        'Votre session a expiré. Connectez-vous de nouveau.');
    expect(messageErreurHumaineAuth('Mot de passe incorrect.'),
        'Mot de passe incorrect.');
    expect(messageErreurHumaineAuth(''), contains('réessayez'));
  });

  for (final sombre in [false, true]) {
    testWidgets('Bienvenue 320 px, ${sombre ? 'sombre' : 'clair'}',
        (tester) async {
      await monter(tester, sombre: sombre);
      expect(find.text('Bonjour'), findsOneWidget);
      expect(find.text('Bon retour'), findsNothing);
      expect(find.text('Mon profil'), findsNothing);
      expect(find.text('Continuer avec Google'), findsOneWidget);
      expect(find.text('ou'), findsOneWidget);
      // Google avant le champ unique.
      expect(
        tester.getTopLeft(find.byKey(const ValueKey('boutonGoogle'))).dy,
        lessThan(tester
            .getTopLeft(find.widgetWithText(TextField, 'E-mail ou numéro'))
            .dy),
      );
      // Un seul champ d'identification, indicatif +225
      // d'abord, aucun champ téléphone séparé.
      expect(
          find.widgetWithText(TextField, 'E-mail ou numéro'), findsOneWidget);
      expect(find.widgetWithText(TextField, 'Téléphone'), findsNothing);
      expect(find.text('+225'), findsOneWidget);
      // Rester connecté court, oublié présent, pas de règle 8.
      expect(find.text('Rester connecté'), findsOneWidget);
      expect(find.byType(SwitchListTile), findsOneWidget);
      expect(find.text('Mot de passe oublié ?'), findsOneWidget);
      expect(find.text('8 caractères minimum.'), findsNothing);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('inscription, visiteur et membre, règle 8 ici seulement',
      (tester) async {
    await monter(tester, register: true);
    expect(find.text('Découvrir en visiteur'), findsWidgets);
    expect(find.text('Devenir membre'), findsOneWidget);
    expect(find.text('8 caractères minimum.'), findsOneWidget);
    expect(find.text('+225'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('mot de passe affichable', (tester) async {
    await monter(tester);
    final champ = find.widgetWithText(TextField, 'Mot de passe');
    expect(tester.widget<TextField>(champ).obscureText, isTrue);
    await tester.ensureVisible(find.byTooltip('Afficher le mot de passe'));
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Afficher le mot de passe'));
    await tester.pump();
    expect(tester.widget<TextField>(champ).obscureText, isFalse);
  });

  testWidgets('confidentialité courte, détail en panneau', (tester) async {
    await monter(tester);
    await tester.ensureVisible(find.text('Vos données restent privées.'));
    expect(find.text('Conditions'), findsOneWidget);
    await tester.tap(find.text('Confidentialité'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Google partage seulement'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('connexion par téléphone seul, +225 ajouté', (tester) async {
    var corps = <String, dynamic>{};
    api = ApiClient(
      client: MockClient((request) async {
        corps = jsonDecode(request.body) as Map<String, dynamic>;
        return http.Response(
            jsonEncode({'double_authentification_requise': true}), 200);
      }),
    );
    await monter(tester);
    await tester.enterText(
        find.widgetWithText(TextField, 'E-mail ou numéro'), '0749369433');
    await tester.pump();
    // Chiffre tapé : mode numéro, indicatif +225 gardé.
    expect(find.widgetWithText(TextField, 'Numéro'), findsOneWidget);
    expect(find.text('+225'), findsOneWidget);
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'court');
    await tester.ensureVisible(find.widgetWithText(FilledButton, 'Continuer'));
    await tester.tap(find.widgetWithText(FilledButton, 'Continuer'));
    await tester.pumpAndSettle();
    // Mot de passe court accepté en connexion, numéro normalisé.
    expect(corps['identifiant'], '+2250749369433');
    expect(tester.takeException(), isNull);
  });
}
