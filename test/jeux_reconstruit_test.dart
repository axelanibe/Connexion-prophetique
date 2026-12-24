// Jeux et Compétitions reconstruit, 6 déc. 2026.
// Règles du match, thèmes et suggestions, lecteur de quiz,
// accueil Jeux. Aucun appel réseau, SharedPreferences en mémoire.
import 'dart:math' show Random;

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/models.dart';
import 'package:connexion_prophetique/nouveau/lecteur_quiz.dart';
import 'package:connexion_prophetique/nouveau/page_competitions.dart';
import 'package:connexion_prophetique/nouveau/regles_match.dart';
import 'package:connexion_prophetique/nouveau/themes_jeux.dart';

Quiz _quizTest() => const Quiz(
      id: 'test',
      character: 'Moïse',
      questions: [
        QuizQuestion(
          character: 'Moïse',
          question: 'Qui a reçu les tables de la loi ?',
          choices: ['Moïse', 'Aaron', 'Josué', 'David'],
          correctIndex: 0,
          verseReference: 'Exode 31:18',
          explanation: '',
        ),
        QuizQuestion(
          character: 'David',
          question: 'Qui a vaincu Goliath ?',
          choices: ['Saül', 'David', 'Jonathan', 'Samuel'],
          correctIndex: 1,
          verseReference: '1 Samuel 17:50',
          explanation: '',
        ),
      ],
    );

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    setCurrentLang('fr');
  });

  group('Règles du match', () {
    test('sans faute, le niveau final est le nombre de bonnes réponses',
        () {
      expect(niveauFinalMatch(bonnesReponses: 6, echoue: false), 6);
      expect(niveauFinalMatch(bonnesReponses: 10, echoue: false), 10);
      expect(niveauFinalMatch(bonnesReponses: 0, echoue: false), 0);
    });

    test('après une faute, le niveau final est le dernier palier sûr',
        () {
      expect(niveauFinalMatch(bonnesReponses: 5, echoue: true), 3);
      expect(niveauFinalMatch(bonnesReponses: 8, echoue: true), 7);
      expect(niveauFinalMatch(bonnesReponses: 2, echoue: true), 0);
      expect(niveauFinalMatch(bonnesReponses: 0, echoue: true), 0);
    });

    test('le gagnant monte le plus haut, puis le meilleur score', () {
      expect(
        gagnantMatch(
          niveauDefiant: 7,
          scoreDefiant: 7,
          niveauDefie: 5,
          scoreDefie: 5,
        ),
        'defiant',
      );
      expect(
        gagnantMatch(
          niveauDefiant: 5,
          scoreDefiant: 5,
          niveauDefie: 7,
          scoreDefie: 7,
        ),
        'defie',
      );
      expect(
        gagnantMatch(
          niveauDefiant: 7,
          scoreDefiant: 8,
          niveauDefie: 7,
          scoreDefie: 7,
        ),
        'defiant',
      );
      expect(
        gagnantMatch(
          niveauDefiant: 7,
          scoreDefiant: 7,
          niveauDefie: 7,
          scoreDefie: 7,
        ),
        null,
      );
    });

    test('50:50 retire deux mauvaises réponses, jamais la bonne', () {
      final indices = indicesCinquanteCinquante(2, 4, Random(1));
      expect(indices.length, 2);
      expect(indices.contains(2), false);
      expect(indices.toSet().length, 2);
      for (final i in indices) {
        expect(i >= 0 && i < 4, true);
      }
      final sansAleatoire = indicesCinquanteCinquante(0, 4);
      expect(sansAleatoire, [1, 2]);
    });
  });

  group('Thèmes', () {
    test('livre depuis une référence, avec chiffre initial', () {
      expect(livreDepuisReference('Genèse 2:8'), 'Genèse');
      expect(livreDepuisReference('1 Thessaloniciens 5:18'),
          '1 Thessaloniciens');
      expect(livreDepuisReference('sans référence'), null);
      expect(livreDepuisReference(''), null);
    });

    test('normalisation sans accent ni casse', () {
      expect(normaliserTheme('Moïse'), normaliserTheme('moise'));
      expect(normaliserTheme('Ésaü'), 'esau');
    });

    test('camp en cours, le plus tôt commencé en premier', () {
      final maintenant = DateTime(2027, 8, 24);
      final passe = ContexteCamp(
        evenementId: '1',
        titre: 'Camp passé',
        description: '',
        type: 'camp',
        dateDebut: DateTime(2027, 8, 1),
        dateFin: DateTime(2027, 8, 10),
      );
      final enCours = ContexteCamp(
        evenementId: '2',
        titre: 'Camp en cours',
        description: '',
        type: 'camp',
        dateDebut: DateTime(2027, 8, 22),
        dateFin: DateTime(2027, 8, 28),
      );
      final enCoursPlusTot = ContexteCamp(
        evenementId: '3',
        titre: 'Retraite en cours',
        description: '',
        type: 'retraite',
        dateDebut: DateTime(2027, 8, 20),
        dateFin: DateTime(2027, 8, 26),
      );
      expect(campEnCours([passe], maintenant), null);
      expect(campEnCours([passe, enCours], maintenant), enCours);
      expect(
        campEnCours([enCours, enCoursPlusTot], maintenant),
        enCoursPlusTot,
      );
      expect(
        campEnCours([
          ContexteCamp(
            evenementId: '4',
            titre: 'Sans dates',
            description: '',
            type: 'camp',
          ),
        ], maintenant),
        null,
      );
    });

    test('quiz par personnage, par livre et par sujet', () {
      final service = ServiceThemesJeux();
      final moise = service.quizPersonnage('Moïse', 'fr');
      expect(moise, isNotNull);
      expect(moise!.character, 'Moïse');
      expect(moise.questions.length, greaterThanOrEqualTo(3));
      expect(service.quizPersonnage('Inconnu', 'fr'), null);

      final genese = service.quizLivre('Genèse', 'fr');
      expect(genese, isNotNull);
      expect(genese!.questions.length, lessThanOrEqualTo(10));
      for (final question in genese.questions) {
        expect(
          livreDepuisReference(question.verseReference),
          'Genèse',
        );
      }
      expect(service.quizLivre('Livre inexistant', 'fr'), null);

      final sujet = service.quizSujet('Amitié', 'fr');
      expect(sujet, isNotNull);
      expect(sujet!.character, 'Proverbes');
      expect(sujet.questions.isNotEmpty, true);
      for (final question in sujet.questions) {
        expect(
          livreDepuisReference(question.verseReference),
          'Proverbes',
        );
      }
      expect(service.quizSujet('Sujet inexistant', 'fr'), null);
    });

    test('questionnaire pour un texte de thème, personnage puis sujet',
        () {
      final service = ServiceThemesJeux();
      final moise = service.quizPourTexteTheme('Camp sur Moïse', 'fr');
      expect(moise, isNotNull);
      expect(moise!.titre, 'Moïse');
      expect(moise.quiz, isNotNull);

      final sujet = service.quizPourTexteTheme('Amitié', 'fr');
      expect(sujet, isNotNull);
      expect(sujet!.titre, 'Amitié');
      expect(sujet.quiz, isNotNull);

      expect(service.quizPourTexteTheme('zzz sans thème', 'fr'), null);
      expect(service.quizPourTexteTheme('', 'fr'), null);
    });

    test('historique des quiz joués et thèmes les plus joués', () async {
      final service = ServiceThemesJeux();
      await service.enregistrerQuizJoue('Moïse');
      await service.enregistrerQuizJoue('David');
      await service.enregistrerQuizJoue('Moïse');
      final plusJoues = await service.themesLesPlusJoues();
      expect(plusJoues.first, 'Moïse');
      expect(plusJoues.length, 2);
    });

    test('suggestions sans activité : Quiz du jour seulement', () async {
      final service = ServiceThemesJeux();
      final suggestions = await service.suggestions(quizJour: _quizTest());
      expect(suggestions.length, 1);
      expect(suggestions.first.titre, 'Quiz du jour');
      expect(suggestions.first.quiz, _quizTest());
    });

    test('suggestions : camp en premier, puis questionnaires du camp',
        () async {
      final service = ServiceThemesJeux();
      final camp = ContexteCamp(
        evenementId: 'camp-1',
        titre: 'Camp sur Moïse',
        description: '',
        type: 'camp',
        dateDebut: DateTime.now().subtract(const Duration(days: 1)),
        dateFin: DateTime.now().add(const Duration(days: 2)),
      );
      final questionnaire = SuggestionJeux(
        titre: 'David',
        raison: '',
        quiz: service.quizPersonnage('David', 'fr'),
      );
      final suggestions = await service.suggestions(
        camp: camp,
        questionnairesCamp: [questionnaire],
        quizJour: _quizTest(),
      );
      expect(suggestions.isNotEmpty, true);
      expect(suggestions.first.titre, 'Moïse');
      expect(suggestions.first.raison, contains('Camp sur Moïse'));
      expect(suggestions.any((s) => s.titre == 'David'), true);
      expect(suggestions.length, lessThanOrEqualTo(3));
    });
  });

  group('Lecteur de quiz', () {
    testWidgets('deux bonnes réponses donnent 2 sur 2, Excellent',
        (tester) async {
      tester.view.physicalSize = const Size(800, 1600); tester.view.devicePixelRatio = 1; addTearDown(tester.view.reset);
      var termine = (0, 0, 0);
      await tester.pumpWidget(MaterialApp(
        home: LecteurQuiz(
          quiz: _quizTest(),
          titre: 'Quiz du jour',
          boutonFin: 'Rejouer demain',
          onFin: () {},
          onTermine: (score, total, niveau) {
            termine = (score, total, niveau);
          },
        ),
      ));
      expect(find.text('Question 1 sur 2'), findsOneWidget);
      await tester.tap(find.text('Moïse'));
      await tester.pump();
      await tester.tap(find.text('Valider'));
      await tester.pump(const Duration(milliseconds: 800));
      expect(find.text('Bonne réponse.'), findsOneWidget);
      await tester.pump(const Duration(milliseconds: 1300));
      expect(find.text('Question 1 sur 2'), findsOneWidget);
      await tester.ensureVisible(find.text('Suivant'));
      await tester.pump();
      await tester.tap(find.text('Suivant'));
      await tester.pump();
      expect(find.text('Question 2 sur 2'), findsOneWidget);
      await tester.tap(find.text('David'));
      await tester.pump();
      await tester.ensureVisible(find.text('Valider'));
      await tester.pump();
      await tester.tap(find.text('Valider'));
      await tester.pump(const Duration(milliseconds: 800));
      await tester.ensureVisible(find.text('Voir le résultat'));
      await tester.pump();
      await tester.tap(find.text('Voir le résultat'));
      await tester.pump();
      expect(find.text('2 / 2'), findsOneWidget);
      expect(find.text('Excellent !'), findsOneWidget);
      expect(find.text('Rejouer demain'), findsOneWidget);
      expect(termine, (2, 2, 2));
    });

    testWidgets('50:50 masque deux mauvaises réponses, Passer avance',
        (tester) async {
      await tester.pumpWidget(MaterialApp(
        home: LecteurQuiz(
          quiz: _quizTest(),
          titre: 'Match',
          estMatch: true,
        ),
      ));
      await tester.tap(find.text('50:50'));
      await tester.pump();
      final visibles = ['Moïse', 'Aaron', 'Josué', 'David']
          .where((c) => find.text(c).evaluate().isNotEmpty)
          .length;
      expect(visibles, 2);
      expect(find.text('Moïse'), findsOneWidget);
      await tester.tap(find.text('Public'));
      await tester.pump();
      expect(find.text('Question 2 sur 2'), findsOneWidget);
      await tester.tap(find.text('Indice'));
      await tester.pump();
      expect(find.text('1 Samuel 17:50'), findsOneWidget);
    });

    testWidgets('une mauvaise réponse en match termine au palier',
        (tester) async {
      tester.view.physicalSize = const Size(800, 1600); tester.view.devicePixelRatio = 1; addTearDown(tester.view.reset);
      var niveauFinal = -1;
      await tester.pumpWidget(MaterialApp(
        home: LecteurQuiz(
          quiz: _quizTest(),
          titre: 'Match',
          estMatch: true,
          onTermine: (score, total, niveau) => niveauFinal = niveau,
        ),
      ));
      await tester.tap(find.text('Aaron'));
      await tester.pump();
      await tester.tap(find.text('Valider'));
      await tester.pump(const Duration(milliseconds: 800));
      expect(find.text('La bonne réponse est en vert.'), findsOneWidget);
      await tester.ensureVisible(find.text('Voir le résultat'));
      await tester.pump();
      await tester.tap(find.text('Voir le résultat'));
      await tester.pump();
      expect(find.text('0 / 2'), findsOneWidget);
      expect(niveauFinal, 0);
    });
  });

  group('Accueil Jeux', () {
    testWidgets('trois cartes, aucun Grand Quiz', (tester) async {
      tester.view.physicalSize = const Size(800, 1600);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCompetitions(
            quizJour: _quizTest(),
            quizJourFait: false,
          ),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Jeux'), findsOneWidget);
      expect(find.text('10 questions, une fois par jour.'), findsOneWidget);
      expect(
        find.text('Quiz biblique contre les autres membres.'),
        findsOneWidget,
      );
      expect(find.text('Défie un membre, 10 niveaux.'), findsOneWidget);
      expect(find.text('Grand Quiz'), findsNothing);
      expect(
        find.text('Créer une compétition se fait dans l’Espace structure.'),
        findsOneWidget,
      );
      expect(find.text('Suggéré pour toi'), findsOneWidget);
      // Le Quiz du jour est la carte principale et la suggestion
      // de repli sans activité, donc deux fois.
      expect(find.text('Quiz du jour'), findsNWidgets(2));
    });

    testWidgets('quiz déjà joué : Reviens demain, sans Commencer',
        (tester) async {
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCompetitions(
            quizJour: _quizTest(),
            quizJourFait: true,
          ),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Reviens demain'), findsOneWidget);
      expect(find.text('Commencer'), findsNothing);
    });
  });
}
