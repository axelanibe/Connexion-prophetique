// Tests de la tranche T2, nouvel Accueil, 26 nov. 2026.
// Les données ci-dessous sont des données de test, jamais
// les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/carte_quiz.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';

// Données de test seulement.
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

final _membreTest = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

List<ActiviteAVenir> _activitesTest() {
  final now = DateTime.now();
  return [
    ActiviteAVenir(
      titre: 'Camp de test',
      dateDebut: now.add(const Duration(days: 2, hours: 3)),
      dateFin: now.add(const Duration(days: 5)),
      lieu: 'Abidjan',
    ),
    ActiviteAVenir(
      titre: 'Retraite en cours',
      dateDebut: now.subtract(const Duration(days: 1)),
      dateFin: now.add(const Duration(days: 1)),
      lieu: 'Bonoua',
    ),
    const ActiviteAVenir(titre: 'Activité à confirmer'),
    ActiviteAVenir(
      titre: 'Activité passée',
      dateDebut: now.subtract(const Duration(days: 5)),
      dateFin: now.subtract(const Duration(days: 4)),
    ),
  ];
}

Future<void> _pomper(
  WidgetTester tester, {
  VersetPriere? verset = _versetTest,
  QuizAccueil? quiz = _quizTest,
  List<ActiviteAVenir>? activites,
  ValueChanged<int>? onRepondre,
  VoidCallback? onQuestionSuivante,
  bool quizJourFait = false,
  VoidCallback? onSearch,
  VoidCallback? onPublier,
  VoidCallback? onStructure,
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
        versetPriere: verset,
        quiz: quiz,
        activites: activites ?? _activitesTest(),
        onRepondre: onRepondre,
        onQuestionSuivante: onQuestionSuivante,
        quizJourFait: quizJourFait,
        onSearch: onSearch,
        onPublier: onPublier ?? () {},
        onStructure: onStructure,
        bandeStories: const SizedBox.shrink(),
      ),
    ),
  ));
  await tester.pump();
  expect(tester.takeException(), isNull);
}

void main() {
  group('T2, nouvel Accueil', () {
    testWidgets('toutes les sections présentes, à 390 px, sans débordement',
        (tester) async {
      await _pomper(tester);
      expect(find.text('Quoi de neuf ?'), findsOneWidget);
      expect(find.text('En direct'), findsOneWidget);
      expect(find.text('Photo'), findsWidgets);
      expect(find.text('Prière'), findsWidgets);
      expect(find.text('PRIÈRE DU JOUR'), findsWidgets);
      expect(find.text('Texte de test du verset.'), findsOneWidget);
      expect(find.text('Philippiens 4, 6'), findsOneWidget);
      expect(find.text('Écouter'), findsOneWidget);
      expect(find.text('Partager'), findsOneWidget);
      expect(find.text('Bible'), findsWidgets);
      expect(find.text('Amen'), findsOneWidget);
      expect(find.text('Quiz Bible'), findsOneWidget);
      expect(find.text('Commencer'), findsOneWidget);
      // Carte d'appel, session mélangée : le badge montre
      // le nombre de questions, 5 ici, plus de numéro de quiz.
      expect(find.text('5 questions'), findsOneWidget);
      expect(find.text('Accès rapides'), findsOneWidget);
      for (final tuile in [
        'Structure',
        'Chaîne de prière',
        'Cotisations',
        'Média Chrétien',
      ]) {
        expect(find.text(tuile), findsOneWidget);
      }
      // Sous-titre retiré le 5 déc. 2026, règle du 24 nov. :
      // pas d'explication, juste l'essentiel.
      expect(
        find.textContaining('Bureau, Finances, Scolarité'),
        findsNothing,
      );
      // T20 : aucune tuile Librairie sur l'accueil, la Librairie
      // vit dans la barre du bas.
      expect(find.text('Librairie'), findsNothing);
      expect(find.text('Activités à venir'), findsOneWidget);
      expect(find.text('Camp de test'), findsWidgets);
      expect(find.text('Retraite en cours'), findsOneWidget);
      // Refonte smart : l'en cours compact fait entrer la
      // carte entière dans la fenêtre, titre et affiche de
      // repli portent le même texte, comme Camp de test.
      expect(find.text('Activité à confirmer'), findsWidgets);
      expect(find.text('Prochaine activité dans'), findsOneWidget);
      expect(find.text('En cours'), findsOneWidget);
      expect(find.text('À confirmer'), findsWidgets);
      expect(find.text('Activité passée'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('carte d’exemple retirée de l’accueil, 9 déc. 2026',
        (tester) async {
      await _pomper(tester);
      // Décision d'Axel : la vraie carte vit dans le tiroir,
      // entrée Ma carte, la section d'exemple est supprimée.
      expect(find.text('Ma carte de membre'), findsNothing);
      expect(find.text('CP-2026-000'), findsNothing);
      expect(find.text('Voir ma carte'), findsNothing);
      expect(find.text('Exemple'), findsNothing);
      expect(
        find.text(
            'Présentez le QR code à l\'entrée des cultes, camps et retraites pour valider votre présence.'),
        findsNothing,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets(
        'quiz : Commencer montre la question, répondre appelle le rappel',
        (tester) async {
      var reponses = <int>[];
      await _pomper(tester, onRepondre: (i) => reponses.add(i));
      expect(find.text('Question de test ?'), findsNothing);
      await tester.tap(find.text('Commencer'));
      await tester.pump();
      expect(find.text('Question de test ?'), findsOneWidget);
      expect(find.text('Choix A'), findsOneWidget);
      await tester.tap(find.text('Choix B'));
      await tester.pump();
      expect(reponses, [1]);
      expect(tester.takeException(), isNull);
    });

    testWidgets('quiz : après la réponse, Question suivante apparaît',
        (tester) async {
      var suivants = 0;
      await _pomper(
        tester,
        quiz: const QuizAccueil(
          personnage: 'Personnage de test',
          indexQuestion: 1,
          nombreQuestions: 5,
          score: 0,
          question: 'Question de test ?',
          choix: ['Choix A', 'Choix B', 'Choix C'],
          numeroQuiz: 1,
          totalQuiz: 3,
          reponseChoisie: 1,
          bonneReponse: 1,
        ),
        onQuestionSuivante: () => suivants++,
      );
      expect(find.text('Question suivante'), findsOneWidget);
      await tester.ensureVisible(find.text('Question suivante'));
      await tester.tap(find.text('Question suivante'));
      await tester.pump();
      expect(suivants, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('quiz terminé : score et Rejouer demain, sans rejouer',
        (tester) async {
      await _pomper(
        tester,
        quiz: const QuizAccueil(
          personnage: 'Personnage de test',
          indexQuestion: 5,
          nombreQuestions: 5,
          score: 4,
          question: 'Question de test ?',
          choix: ['Choix A', 'Choix B', 'Choix C'],
          numeroQuiz: 1,
          totalQuiz: 3,
          termine: true,
          scoreFinal: 4,
          totalFinal: 5,
        ),
      );
      expect(find.text('Score : 4 / 5'), findsOneWidget);
      expect(find.text('Rejouer demain'), findsOneWidget);
      expect(find.text('Recommencer'), findsNothing);
      final bouton = tester.widget<FilledButton>(
        find.widgetWithText(FilledButton, 'Rejouer demain'),
      );
      expect(bouton.onPressed, isNull);
      expect(tester.takeException(), isNull);
    });

    testWidgets('sections masquées sans données', (tester) async {
      await _pomper(tester, verset: null, quiz: null, activites: const []);
      expect(find.text('Quoi de neuf ?'), findsOneWidget);
      expect(find.text('En direct'), findsOneWidget);
      expect(find.text('Photo'), findsWidgets);
      expect(find.text('Prière'), findsWidgets);
      expect(find.text('PRIÈRE DU JOUR'), findsNothing);
      expect(find.text('Quiz Bible'), findsNothing);
      expect(find.text('Activités à venir'), findsNothing);
      // La tuile Structure est un seul paragraphe, titre et
      // sous-titre : textContaining, pas find.text.
      expect(find.textContaining('Structure'), findsOneWidget);
      expect(find.text('Librairie'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('composer Facebook : pilule et Photo ouvrent Publier',
        (tester) async {
      await _pomper(tester);
      expect(find.text('Quoi de neuf ?'), findsOneWidget);
      var publies = 0;
      await _pomper(tester, onPublier: () => publies++);
      await tester.tap(find.text('Quoi de neuf ?'));
      await tester.pump();
      expect(publies, 1);
      await tester.tap(find.text('Photo').first);
      await tester.pump();
      expect(publies, 2);
      expect(tester.takeException(), isNull);
    });

    testWidgets('compte à rebours : avance chaque seconde', (tester) async {
      await _pomper(tester);
      final avant = tester
          .widget<Text>(find.byKey(const ValueKey('compteAReboursValeur')))
          .data;
      await tester.pump(const Duration(seconds: 2));
      final apres = tester
          .widget<Text>(find.byKey(const ValueKey('compteAReboursValeur')))
          .data;
      expect(avant, isNotNull);
      expect(apres, isNot(avant));
      expect(tester.takeException(), isNull);
    });

    testWidgets('rappels : composer et tuiles', (tester) async {
      var publies = 0;
      var structures = 0;
      await _pomper(
        tester,
        onPublier: () => publies++,
        onStructure: () => structures++,
      );
      await tester.tap(find.text('Quoi de neuf ?'));
      await tester.pump();
      await tester.ensureVisible(find.textContaining('Structure'));
      await tester.tap(find.textContaining('Structure'));
      await tester.pump();
      expect(publies, 1);
      expect(structures, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('coquille : onglet Accueil montre la page fournie',
        (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: NouvelleCoquille(
          membre: _membreTest,
          accueil: const Text('Accueil de test'),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Accueil de test'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.bookOpen));
      await tester.pumpAndSettle();
      expect(find.text('Accueil de test'), findsNothing);
      expect(find.text('Bible'), findsWidgets);
      await tester.tap(find.byIcon(LucideIcons.home));
      await tester.pumpAndSettle();
      expect(find.text('Accueil de test'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });
}
