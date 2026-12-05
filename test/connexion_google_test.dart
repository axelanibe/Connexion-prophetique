// Connexion Google, 5 déc. 2026 : interprétation de la
// réponse serveur et bouton, sans réseau ni compte Google.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/connexion_google.dart';

void main() {
  group('interpreterReponseGoogle', () {
    test('jetons reçus : connecté', () {
      expect(
        interpreterReponseGoogle({'access': 'a', 'refresh': 'r'}),
        IssueConnexionGoogle.connecte,
      );
    });

    test('second pas 2FA : sans jeton', () {
      expect(
        interpreterReponseGoogle({
          'double_authentification_requise': true,
          'identifiant': 'membre@test.ci',
        }),
        IssueConnexionGoogle.doubleAuthentification,
      );
    });

    test('mot de passe temporaire : changement forcé', () {
      expect(
        interpreterReponseGoogle({'mot_de_passe_temporaire': true}),
        IssueConnexionGoogle.motDePasseTemporaire,
      );
    });

    test('suppression demandée : annulation seulement', () {
      expect(
        interpreterReponseGoogle({'suppression_demandee': true}),
        IssueConnexionGoogle.suppressionDemandee,
      );
    });

    test('membre créé par Google : connecté', () {
      expect(
        interpreterReponseGoogle({
          'membre': {'matricule': 'CP-AA-2526'},
          'access': 'a',
        }),
        IssueConnexionGoogle.connecte,
      );
    });
  });

  group('BoutonConnexionGoogle', () {
    testWidgets('affiche le libellé et appelle onPressed', (tester) async {
      var appele = false;
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: BoutonConnexionGoogle(
              enCours: false,
              onPressed: () => appele = true,
            ),
          ),
        ),
      );
      expect(find.byKey(const ValueKey('boutonGoogle')), findsOneWidget);
      expect(find.text('Se connecter avec Google'), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('boutonGoogle')));
      expect(appele, isTrue);
    });

    testWidgets('grisé pendant le chargement', (tester) async {
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: BoutonConnexionGoogle(enCours: true),
          ),
        ),
      );
      final bouton =
          tester.widget<OutlinedButton>(find.byKey(const ValueKey('boutonGoogle')));
      expect(bouton.onPressed, isNull);
      expect(find.text('En cours…'), findsOneWidget);
    });
  });
}
