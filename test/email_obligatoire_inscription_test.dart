// Tests de l'e-mail obligatoire à l'inscription, 7 déc. 2026 :
// sans e-mail le formulaire refuse sans rien envoyer, avec
// e-mail l'écran du code de vérification s'ouvre. Le membre de
// test est fictif, jamais un vrai membre.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/main.dart';

void main() {
  late ApiClient ancienApi;

  setUp(() {
    ancienApi = api;
    SharedPreferences.setMockInitialValues({});
  });

  tearDown(() {
    api = ancienApi;
  });

  Future<void> _remplir(WidgetTester tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: ProfilePage(initialRegister: true)),
    );
    await tester.pumpAndSettle();
    // Lot C, 11 déc. 2026 : deux parcours, Découvrir par
    // défaut. Ce test suit le parcours membre, partenaire.
    await tester.tap(find.text('Devenir membre'));
    await tester.pumpAndSettle();
    await tester.enterText(
      find.widgetWithText(TextField, 'Nom et prénom'),
      'Jean Testeur',
    );
    await tester.enterText(
      find.widgetWithText(TextField, 'Mot de passe'),
      'MotDePasse123',
    );
    // Fonction Plateforme, repliée dans le facultatif, par
    // la carte « Devenir partenaire » : aucun établissement
    // exigé, l'inscription peut partir.
    await tester.ensureVisible(find.text('Plus d’informations (facultatif)'));
    await tester.tap(find.text('Plus d’informations (facultatif)'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Devenir partenaire'));
    await tester.tap(find.text('Devenir partenaire'));
    await tester.pump();
  }

  testWidgets('inscription sans e-mail refusée, aucune requête envoyée',
      (tester) async {
    var appels = 0;
    api = ApiClient(
      client: MockClient((request) async {
        appels++;
        return http.Response('{}', 200);
      }),
    );
    await _remplir(tester);
    await tester.ensureVisible(
      find.widgetWithText(FilledButton, 'Créer mon compte'),
    );
    await tester.pumpAndSettle();
    await tester.drag(
        find.byType(SingleChildScrollView), const Offset(0, -300));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Créer mon compte'));
    await tester.pumpAndSettle();
    expect(find.text('Renseignez votre e-mail.'), findsOneWidget);
    expect(appels, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets('inscription avec e-mail ouvre l’écran du code',
      (tester) async {
    var corps = <String, dynamic>{};
    api = ApiClient(
      client: MockClient((request) async {
        corps = jsonDecode(request.body) as Map<String, dynamic>;
        return http.Response(
          jsonEncode({
            'verification_requise': true,
            'email': 'jean@test.ci',
          }),
          202,
        );
      }),
    );
    await _remplir(tester);
    await tester.enterText(
      find.widgetWithText(TextField, 'E-mail ou numéro'),
      'jean@test.ci',
    );
    await tester.pump();
    // Lettre tapée : mode e-mail, indicatif masqué.
    expect(find.widgetWithText(TextField, 'E-mail'), findsOneWidget);
    // Refonte 22 déc. 2026 : indicatif intégré au champ,
    // retiré de l'arbre en mode e-mail, plus de Visibility.
    expect(find.text('+225'), findsNothing);
    await tester.ensureVisible(
      find.widgetWithText(FilledButton, 'Créer mon compte'),
    );
    await tester.pumpAndSettle();
    await tester.drag(
        find.byType(SingleChildScrollView), const Offset(0, -300));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Créer mon compte'));
    await tester.pumpAndSettle();
    expect(corps['email'], 'jean@test.ci');
    expect(corps['parcours'], 'membre');
    expect(find.text('Vérifiez votre e-mail'), findsOneWidget);
    expect(find.text('Code de vérification'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
