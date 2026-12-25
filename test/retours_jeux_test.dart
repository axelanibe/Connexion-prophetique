// Retours jeux, 24 déc. 2026. Retour écrit fixe, Accueil,
// confirmation abandon, chronomètre en pause pendant dialogue.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/models.dart';
import 'package:connexion_prophetique/nouveau/lecteur_quiz.dart';
import 'package:connexion_prophetique/nouveau/page_jeux_bibliques.dart';

Quiz _quiz() => const Quiz(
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
      ],
    );

Widget _app(Widget page) => MaterialApp(
      home: Scaffold(
        body: Builder(
          builder: (context) => Center(
            child: FilledButton(
              onPressed: () => Navigator.of(context).push(
                MaterialPageRoute(builder: (_) => page),
              ),
              child: const Text('Ouvrir'),
            ),
          ),
        ),
      ),
    );

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    setCurrentLang('fr');
  });

  testWidgets('quiz, Retour Accueil visibles, pause dialogue, reprise',
      (tester) async {
    await tester.pumpWidget(_app(LecteurQuiz(quiz: _quiz(), titre: 'Quiz')));
    await tester.tap(find.text('Ouvrir'));
    await tester.pumpAndSettle();
    expect(find.text('Retour'), findsOneWidget);
    expect(find.text('Accueil'), findsOneWidget);
    expect(find.text('30 s'), findsOneWidget);
    await tester.pump(const Duration(seconds: 2));
    expect(find.text('28 s'), findsOneWidget);
    await tester.tap(find.text('Retour'));
    await tester.pumpAndSettle();
    expect(find.text('Abandonner le quiz ?'), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
    await tester.tap(find.text('Annuler'));
    await tester.pumpAndSettle();
    // Pause pendant dialogue, reprise après Annuler.
    expect(find.text('28 s'), findsOneWidget);
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('27 s'), findsOneWidget);
    // Accueil demande confirmation puis sort à la racine.
    await tester.tap(find.text('Accueil'));
    await tester.pumpAndSettle();
    expect(find.text('Abandonner le quiz ?'), findsOneWidget);
    await tester.tap(find.text('Abandonner').last);
    await tester.pumpAndSettle();
    expect(find.text('Ouvrir'), findsOneWidget);
  });

  testWidgets('personnages et versets, Retour écrit visible',
      (tester) async {
    await tester.pumpWidget(const MaterialApp(
      home: Scaffold(body: PageJeuxBibliques()),
    ));
    await tester.pump();
    await tester.ensureVisible(find.text('Personnages')); await tester.pumpAndSettle();
    await tester.tap(find.text('Personnages'));
    await tester.pumpAndSettle();
    expect(find.text('Retour'), findsOneWidget);
    expect(find.text('Accueil'), findsOneWidget);
    await tester.tap(find.text('Retour'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Versets à mémoriser')); await tester.pumpAndSettle();
    await tester.tap(find.text('Versets à mémoriser'));
    await tester.pumpAndSettle();
    expect(find.text('Retour'), findsOneWidget);
    expect(find.text('Accueil'), findsOneWidget);
    await tester.tap(find.text('Accueil'));
    await tester.pumpAndSettle();
    expect(find.text('Personnages'), findsOneWidget);
  });

  testWidgets('capture quiz retours 390', (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: LecteurQuiz(quiz: _quiz(), titre: 'Personnages'),
    ));
    await tester.pump();
    await expectLater(
      find.byType(LecteurQuiz),
      matchesGoldenFile('goldens/retours_jeux_quiz_390.png'),
    );
  });
}
