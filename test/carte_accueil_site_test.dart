// Tests de la carte de membre d'exemple sur l'accueil,
// 9 déc. 2026, décision d'Axel : page d'accueil du site,
// carte d'exemple sans nom réel, ancienne carte bleue et
// rouge. Les données ci-dessous sont des données d'exemple,
// jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/page_accueil.dart';

Future<void> _pomper(
  WidgetTester tester, {
  VoidCallback? onVoirMaCarte,
}) async {
  // Fenêtre haute, 2400 px : la ListView ne construit que les
  // enfants visibles, la hauteur fait construire toute la page
  // d'un coup pour les vérifications. La largeur reste 390 px,
  // les débordements horizontaux sont donc toujours détectés.
  tester.view.physicalSize = const Size(390, 2400);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: PageAccueil(
        versetPriere: null,
        quiz: null,
        activites: const [],
        onVoirMaCarte: onVoirMaCarte,
        bandeStories: const SizedBox.shrink(),
      ),
    ),
  ));
  await tester.pump();
  expect(tester.takeException(), isNull);
}

void main() {
  group('Carte de membre d\'exemple sur l\'accueil', () {
    testWidgets('section présente, à 390 px, sans débordement',
        (tester) async {
      await _pomper(tester);
      expect(find.text('Ma carte de membre'), findsOneWidget);
      expect(
          find.text(
              'Présentez le QR code à l\'entrée des cultes, camps et retraites pour valider votre présence.'),
          findsOneWidget);
      expect(find.text('Exemple'), findsOneWidget);
      expect(find.text('CP-2026-000'), findsOneWidget);
      expect(find.text('Prénom Nom'), findsOneWidget);
      expect(find.text('Membre'), findsWidgets);
      expect(find.text("Nom de l'établissement"), findsOneWidget);
      expect(find.text('10/2027'), findsWidgets);
      expect(find.text('Cotisation à jour'), findsOneWidget);
      expect(find.text('Validité de la carte'), findsOneWidget);
      expect(find.text('1 an'), findsWidgets);
      expect(find.text('Il reste 12 mois de validité.'), findsOneWidget);
      // Aucun nom réel, aucun matricule réel.
      expect(find.text('CP-AA-2526'), findsNothing);
      expect(find.textContaining('Axel'), findsNothing);
      expect(find.text('CP-2026-926'), findsNothing);
      // Sans rappel, le bouton est masqué.
      expect(find.text('Voir ma carte'), findsNothing);
    });

    testWidgets('Voir ma carte appelle le rappel', (tester) async {
      var appels = 0;
      await _pomper(tester, onVoirMaCarte: () => appels++);
      expect(find.text('Voir ma carte'), findsOneWidget);
      await tester.tap(find.text('Voir ma carte'));
      await tester.pump();
      expect(appels, 1);
    });
  });
}
