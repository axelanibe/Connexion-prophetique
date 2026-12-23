// Refonte connexion et inscription, 22 déc. 2026 : bleu
// doux blanc, force du mot de passe à l'inscription,
// erreurs sous les champs sans doublon, erreur globale
// serveur gardée, fonctions existantes intactes.
// Aucun réseau réel, membre fictif seulement.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/main.dart'
    show ForceMotDePasse, ProfilePage, buildTheme, forceMotDePasse;
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

void main() {
  late ApiClient ancienApi;

  setUp(() {
    ancienApi = api;
    reglageTheme.mode.value = ThemeMode.light;
    SharedPreferences.setMockInitialValues({});
  });

  tearDown(() {
    api = ancienApi;
    reglageTheme.mode.value = ThemeMode.system;
    setCurrentLang('fr');
  });

  test('force du mot de passe, fonction pure', () {
    // Sous 8 caractères, faible, même varié : la règle
    // des 8 minimum reste celle qui bloque.
    expect(forceMotDePasse(''), ForceMotDePasse.faible);
    expect(forceMotDePasse('abc'), ForceMotDePasse.faible);
    expect(forceMotDePasse('Ab1!'), ForceMotDePasse.faible);
    // Une seule famille sous 12 caractères, faible.
    expect(forceMotDePasse('abcdefgh'), ForceMotDePasse.faible);
    expect(forceMotDePasse('12345678'), ForceMotDePasse.faible);
    // Deux familles, ou longueur sans variété, moyen.
    expect(forceMotDePasse('Abcdefgh'), ForceMotDePasse.moyen);
    expect(forceMotDePasse('abcdefg1'), ForceMotDePasse.moyen);
    expect(forceMotDePasse('abcdefgh1234'), ForceMotDePasse.moyen);
    // Quatre familles dès 8, trois familles dès 12, fort.
    expect(forceMotDePasse('Abcdefg1!'), ForceMotDePasse.fort);
    expect(forceMotDePasse('Abcdefgh1234'), ForceMotDePasse.fort);
    expect(forceMotDePasse('MotDePasse123!'), ForceMotDePasse.fort);
  });

  test('libellés de force traduits en anglais', () {
    setCurrentLang('en');
    expect(tr('Mot de passe faible'), 'Weak password');
    expect(tr('Mot de passe moyen'), 'Medium password');
    expect(tr('Mot de passe fort'), 'Strong password');
  });

  Future<void> monter(WidgetTester tester, {required bool inscription}) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: ProfilePage(
          initialRegister: inscription, maintenant: DateTime(2026, 12, 22, 9)),
    ));
    await tester.pumpAndSettle();
  }

  Future<void> toucherBoutonPrincipal(WidgetTester tester) async {
    final bouton = find.byType(FilledButton);
    await tester.ensureVisible(bouton);
    await tester.pumpAndSettle();
    await tester.tap(bouton);
    await tester.pumpAndSettle();
  }

  testWidgets('inscription, barre de force suit la saisie à 390 px',
      (tester) async {
    await monter(tester, inscription: true);
    // Fonctions gardées : Google premier, segment, visiteur
    // et membre, aide 8 caractères, aucun texte coupé.
    expect(find.byKey(const ValueKey('boutonGoogle')), findsOneWidget);
    expect(find.text('Créer un compte'), findsOneWidget);
    expect(find.text('Se connecter'), findsOneWidget);
    expect(find.text('Découvrir en visiteur'), findsOneWidget);
    expect(find.text('Devenir membre'), findsOneWidget);
    expect(find.text('8 caractères minimum.'), findsOneWidget);
    expect(find.byKey(const ValueKey('forceMotDePasse')), findsNothing);
    // Cibles tactiles, segment et bouton principal.
    expect(tester.getSize(find.byType(SegmentedButton<bool>)).height,
        greaterThanOrEqualTo(44));
    expect(tester.getSize(find.byType(FilledButton)).height,
        greaterThanOrEqualTo(44));

    final champMotDePasse = find.widgetWithText(TextField, 'Mot de passe');
    await tester.ensureVisible(champMotDePasse);
    await tester.enterText(champMotDePasse, 'abc');
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('forceMotDePasse')), findsOneWidget);
    expect(find.text('Mot de passe faible'), findsOneWidget);

    await tester.enterText(champMotDePasse, 'Abcdefgh');
    await tester.pumpAndSettle();
    expect(find.text('Mot de passe moyen'), findsOneWidget);
    expect(find.text('Mot de passe faible'), findsNothing);

    await tester.enterText(champMotDePasse, 'Abcdefg1!');
    await tester.pumpAndSettle();
    expect(find.text('Mot de passe fort'), findsOneWidget);
    expect(find.text('Mot de passe moyen'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('inscription invalide, erreurs sous les champs, aucun envoi',
      (tester) async {
    var appels = 0;
    api = ApiClient(
      client: MockClient((request) async {
        appels++;
        return http.Response('{}', 200);
      }),
    );
    await monter(tester, inscription: true);
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'abc');
    await tester.pumpAndSettle();
    await toucherBoutonPrincipal(tester);
    // Identifiant vide et mot de passe trop court, chacun
    // une seule fois, sous son champ, sans doublon global.
    expect(find.text('Renseignez votre e-mail.'), findsOneWidget);
    expect(find.text('Choisissez au moins 8 caractères.'), findsOneWidget);
    expect(appels, 0);
    // Corriger le mot de passe efface son erreur en direct.
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'Abcdefg1!');
    await tester.pumpAndSettle();
    expect(find.text('Choisissez au moins 8 caractères.'), findsNothing);
    expect(find.text('Renseignez votre e-mail.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('inscription par numéro, e-mail exigé sous le champ unique',
      (tester) async {
    var appels = 0;
    api = ApiClient(
      client: MockClient((request) async {
        appels++;
        return http.Response('{}', 200);
      }),
    );
    await monter(tester, inscription: true);
    await tester.enterText(
        find.widgetWithText(TextField, 'E-mail ou numéro'), '0749369433');
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'Abcdefg1!');
    await tester.pumpAndSettle();
    await toucherBoutonPrincipal(tester);
    // Message une seule fois : l'aide téléphone se masque
    // quand l'erreur sous le champ dit la même chose.
    expect(
        find.text(
            'L’inscription demande un e-mail. Le code de vérification y est envoyé, un numéro seul ne suffit pas.'),
        findsOneWidget);
    expect(appels, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets('connexion, e-mail invalide et mot de passe vide sous champs',
      (tester) async {
    var appels = 0;
    api = ApiClient(
      client: MockClient((request) async {
        appels++;
        return http.Response('{}', 200);
      }),
    );
    await monter(tester, inscription: false);
    // Pas de barre de force en connexion.
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'abc');
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('forceMotDePasse')), findsNothing);
    await tester.enterText(find.widgetWithText(TextField, 'Mot de passe'), '');
    // E-mail incomplet dans le champ unique.
    await tester.enterText(
        find.widgetWithText(TextField, 'E-mail ou numéro'), 'abc');
    await tester.pumpAndSettle();
    await toucherBoutonPrincipal(tester);
    expect(find.text('Vérifiez votre e-mail. Il semble incomplet.'),
        findsOneWidget);
    expect(find.text('Entrez votre mot de passe.'), findsOneWidget);
    expect(appels, 0);
    // Corriger l'e-mail efface son erreur en direct.
    await tester.enterText(find.widgetWithText(TextField, 'E-mail'), 'a@b.ci');
    await tester.pumpAndSettle();
    expect(
        find.text('Vérifiez votre e-mail. Il semble incomplet.'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('connexion, erreur serveur gardée en globale unique',
      (tester) async {
    api = ApiClient(
      client: MockClient((request) async {
        return http.Response(
            jsonEncode({'erreur': 'Identifiants incorrects.'}), 401);
      }),
    );
    await monter(tester, inscription: false);
    await tester.enterText(
        find.widgetWithText(TextField, 'E-mail ou numéro'), 'a@b.ci');
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'MotDePasse123');
    await tester.pumpAndSettle();
    await toucherBoutonPrincipal(tester);
    expect(find.text('Identifiants incorrects.'), findsOneWidget);
    expect(
        find.text('Vérifiez votre e-mail. Il semble incomplet.'), findsNothing);
    expect(find.text('Entrez votre mot de passe.'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('anglais, force et segment traduits à 390 px', (tester) async {
    setCurrentLang('en');
    await monter(tester, inscription: true);
    expect(find.text('Create an account'), findsOneWidget);
    expect(find.text('Log in'), findsOneWidget);
    final champMotDePasse = find.widgetWithText(TextField, 'Password');
    await tester.ensureVisible(champMotDePasse);
    await tester.enterText(champMotDePasse, 'Abcdefg1!');
    await tester.pumpAndSettle();
    expect(find.text('Strong password'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
