// Tests refonte smart accueil, 17 déc. 2026.
// Organisation Maintenant, Aujourd'hui, À terminer,
// Accès rapides, Ma carte, Activités à venir.
// Données de test seulement, aucun contenu réel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/carte_quiz.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';

const _versetTest = VersetPriere(
  texte: 'Texte de test du verset.',
  reference: 'Philippiens 4, 6',
);

const _quizTest = QuizAccueil(
  personnage: 'Personnage de test',
  indexQuestion: 1,
  nombreQuestions: 5,
  score: 0,
  question: 'Question de test ?',
  choix: ['Choix A', 'Choix B', 'Choix C'],
  numeroQuiz: 1,
  totalQuiz: 3,
);

Future<void> _pomper(
  WidgetTester tester, {
  double largeur = 390,
  bool visiteur = false,
  bool avecVerset = true,
  bool avecQuiz = true,
  bool avecEnCours = true,
  bool avecFuture = true,
  VoidCallback? onMaCarte,
  VoidCallback? onVoirCamps,
  VoidCallback? onTapEnCours,
}) async {
  tester.view.physicalSize = Size(largeur, 2400);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  final now = DateTime.now();
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: PageAccueil(
        visiteur: visiteur,
        versetPriere: avecVerset ? _versetTest : null,
        quiz: avecQuiz ? _quizTest : null,
        premiersPas: const Text('Premiers pas de test'),
        nomMembre: 'Axel Test',
        heure: 9,
        onSearch: () {},
        onComposer: () {},
        onPhoto: () {},
        onDirect: () {},
        onChainePriere: () {},
        onParoleVivante: () {},
        onStructure: () {},
        onJeux: () {},
        repriseBible: 'Exode 1, verset 8',
        onReprendreBible: () {},
        onMaCarte: onMaCarte,
        onVoirCamps: onVoirCamps,
        bandeStories: const SizedBox.shrink(),
        activites: [
          if (avecEnCours)
            ActiviteAVenir(
              titre: 'Retraite en cours',
              lieu: 'Bonoua',
              dateDebut: now.subtract(const Duration(days: 1)),
              dateFin: now.add(const Duration(days: 1)),
              onTap: onTapEnCours,
            ),
          if (avecFuture)
            ActiviteAVenir(
              titre: 'Camp à venir',
              lieu: 'Abidjan',
              dateDebut: now.add(const Duration(days: 3)),
              dateFin: now.add(const Duration(days: 5)),
            ),
        ],
      ),
    ),
  ));
  await tester.pump();
  expect(tester.takeException(), isNull);
}

double _y(WidgetTester tester, String texte) =>
    tester.getTopLeft(find.text(texte).first).dy;

void main() {
  group('Refonte smart accueil', () {
    testWidgets('ordre des sections, aucun doublon en cours', (tester) async {
      var cartes = 0;
      var touchesEnCours = 0;
      await _pomper(
        tester,
        onMaCarte: () => cartes++,
        onTapEnCours: () => touchesEnCours++,
      );
      expect(find.text('Maintenant'), findsOneWidget);
      expect(find.text('Aujourd’hui'), findsWidgets);
      expect(find.text('Accès rapides'), findsOneWidget);
      expect(find.text('Ma carte'), findsWidgets);
      expect(find.text('Activités à venir'), findsOneWidget);
      expect(
          _y(tester, 'Maintenant'), lessThan(_y(tester, 'Reprendre la Bible')));
      expect(_y(tester, 'Reprendre la Bible'),
          lessThan(_y(tester, 'Aujourd’hui')));
      // Premiers pas retirés de l'accueil désengorgé.
      expect(find.text('Premiers pas de test'), findsNothing);
      expect(find.text('Photo'), findsNothing);
      expect(find.text('En direct'), findsNothing);
      expect(find.text('Actualité'), findsNothing);
      expect(_y(tester, 'Aujourd’hui'), lessThan(_y(tester, 'Accès rapides')));
      expect(_y(tester, 'Accès rapides'),
          lessThan(_y(tester, 'Activités à venir')));
      expect(find.text('Cotisations'), findsNothing);
      expect(find.text('Bonjour, Axel'), findsOneWidget);
      // En cours une seule fois, dans Maintenant, pas au bas.
      expect(find.text('Retraite en cours'), findsOneWidget);
      expect(find.text('En cours'), findsOneWidget);
      expect(find.text('Camp à venir'), findsWidgets);
      // Fonctions existantes gardées dans Aujourd'hui.
      expect(find.text('PRIÈRE DU JOUR'), findsOneWidget);
      expect(find.text('Écouter'), findsOneWidget);
      expect(find.text('Lire'), findsOneWidget);
      expect(find.text('Jeux bibliques'), findsWidgets);
      await tester.tap(find.text('Retraite en cours'));
      await tester.pump();
      expect(touchesEnCours, 1);
      await tester.ensureVisible(find.text('Ma carte').first);
      await tester.tap(find.text('Ma carte').first);
      await tester.pump();
      expect(cartes, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('sections sans données absentes', (tester) async {
      await _pomper(
        tester,
        avecVerset: false,
        avecQuiz: false,
        avecEnCours: false,
      );
      expect(find.text('Maintenant'), findsOneWidget);
      expect(find.text('Aujourd’hui'), findsNothing);
      expect(find.text('Accès rapides'), findsOneWidget);
      expect(find.text('Activités à venir'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('visiteur, ni Ma carte ni tuiles membre', (tester) async {
      await _pomper(tester, visiteur: true, onMaCarte: () {});
      expect(find.text('Ma carte'), findsNothing);
      expect(find.text('Structure'), findsNothing);
      expect(find.text('Cotisations'), findsNothing);
      expect(find.text('Chaîne prière'), findsOneWidget);
      expect(find.text('Média Chrétien'), findsWidgets);
      expect(tester.takeException(), isNull);
    });

    testWidgets('tout en cours, aucun doublon au bas', (tester) async {
      var voirTout = 0;
      await _pomper(
        tester,
        avecFuture: false,
        onVoirCamps: () => voirTout++,
      );
      expect(find.text('Maintenant'), findsOneWidget);
      expect(find.text('Activités à venir'), findsNothing);
      expect(find.text('Voir tout'), findsNothing);
      expect(voirTout, 0);
      expect(tester.takeException(), isNull);
    });

    testWidgets('320 px, aucun débordement', (tester) async {
      await _pomper(tester, largeur: 320, onMaCarte: () {});
      expect(find.text('Maintenant'), findsOneWidget);
      expect(find.text('Ma carte'), findsWidgets);
      expect(tester.takeException(), isNull);
    });
  });
}
