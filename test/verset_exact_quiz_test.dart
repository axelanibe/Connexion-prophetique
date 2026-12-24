// Verset exact après chaque réponse de quiz, 11 déc. 2026.
// Texte Louis Segond 1910 lu dans la Bible embarquée réelle,
// réponse verrouillée, aucune avance automatique, bouton
// Suivant, référence introuvable signalée sans texte inventé.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/models.dart';
import 'package:connexion_prophetique/nouveau/lecteur_quiz.dart';
import 'package:connexion_prophetique/nouveau/verset_exact_quiz.dart';

Quiz _quiz() => const Quiz(
      id: 'test',
      character: 'Adam et Ève',
      questions: [
        QuizQuestion(
          character: 'Adam et Ève',
          question: 'Dans quel jardin Dieu plaça-t-il Adam ?',
          choices: ['Le jardin d’Éden', 'Le jardin de Gethsémané'],
          correctIndex: 0,
          verseReference: 'Genèse 2:8',
          explanation: 'Dieu planta un jardin en Éden.',
        ),
        QuizQuestion(
          character: 'Adam et Ève',
          question: 'Question deux ?',
          choices: ['Oui', 'Non'],
          correctIndex: 0,
          verseReference: 'Genèse 2:22',
          explanation: 'Explication deux.',
        ),
      ],
    );

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('parser : FR, EN, sans accents, plage, livre numéroté', () {
    const fr = ['Genèse', 'Exode', 'Psaumes'];
    const en = ['Genesis', 'Exodus', 'Psalms'];
    expect(parserReferenceQuiz('Genèse 2:8', fr), (0, 2, 8));
    expect(parserReferenceQuiz('Genese 2:8-10', fr), (0, 2, 8));
    expect(parserReferenceQuiz('Psaume 23:1', fr), (2, 23, 1));
    expect(parserReferenceQuiz('Genesis 2:8', en), (0, 2, 8));
    expect(parserReferenceQuiz('Psalm 23:1', en), (2, 23, 1));
    expect(parserReferenceQuiz('Livre inconnu 1:1', fr), isNull);
    expect(parserReferenceQuiz('Genèse', fr), isNull);
  });

  testWidgets(
      'réponse : verset exact Genèse 2:8 depuis la Bible réelle, '
      'verrouillée, sans avance auto, Suivant avance', (tester) async {
    BibleService.instance.resetForTest();
    await tester.runAsync(() => BibleService.instance.load());
    expect(BibleService.instance.loaded, isTrue);
    final texteExact = BibleService.instance.verseText('fr', 0, 2, 8)!;
    expect(texteExact, contains('planta un jardin en Éden'));

    tester.view.physicalSize = const Size(800, 1600); tester.view.devicePixelRatio = 1; addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: LecteurQuiz(quiz: _quiz(), titre: 'Quiz'),
    ));
    await tester.pump();

    // Aucun retour arrière pendant la question.
    final popScope = tester.widget<PopScope>(find.byType(PopScope));
    expect(popScope.canPop, isFalse);
    expect(find.text('Abandonner'), findsOneWidget);

    await tester.tap(find.textContaining('Le jardin d’Éden'));
    await tester.pump();
    await tester.tap(find.text('Valider'));
    await tester.pump(const Duration(milliseconds: 800));
    await tester.pump();

    expect(find.text('Genèse 2:8'), findsOneWidget);
    expect(find.textContaining('planta un jardin en Éden'), findsWidgets);
    expect(find.text('Dieu planta un jardin en Éden.'), findsOneWidget);
    expect(find.byKey(const ValueKey('suivantQuiz')), findsOneWidget);

    // Réponse non modifiable : toucher l'autre choix ne change rien.
    await tester.tap(find.textContaining('Gethsémané'));
    await tester.pump();
    expect(find.text('Bonne réponse.'), findsOneWidget);

    // Plus d'avance automatique après 1,2 s.
    await tester.pump(const Duration(seconds: 3));
    expect(find.textContaining('Question 1'), findsOneWidget);

    await tester.ensureVisible(find.byKey(const ValueKey('suivantQuiz')));
    await tester.tap(find.byKey(const ValueKey('suivantQuiz')));
    await tester.pump();
    expect(find.textContaining('Question 2'), findsOneWidget);
    expect(find.byKey(const ValueKey('versetExactQuiz')), findsNothing);
  });

  testWidgets('référence introuvable : signalée, aucun texte inventé',
      (tester) async {
    await tester.pumpWidget(const MaterialApp(
      home: Scaffold(
        body: VersetExactQuiz(
          reference: 'Livre inconnu 1:1',
          explication: 'Explication gardée.',
          fournisseur: _introuvable,
        ),
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Livre inconnu 1:1'), findsOneWidget);
    expect(find.text('Verset exact introuvable dans la Bible embarquée.'),
        findsOneWidget);
    expect(find.text('Explication gardée.'), findsOneWidget);
  });

  testWidgets('fournisseur injecté : étiquette et texte affichés',
      (tester) async {
    await tester.pumpWidget(const MaterialApp(
      home: Scaffold(
        body: VersetExactQuiz(
          reference: 'Genesis 2:8',
          langue: 'en',
          fournisseur: _faux,
        ),
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Genesis 2:8'), findsOneWidget);
    expect(find.textContaining('planted a garden'), findsOneWidget);
  });
}

Future<VersetResoluQuiz?> _introuvable(String reference, String langue) async =>
    null;

Future<VersetResoluQuiz?> _faux(String reference, String langue) async =>
    const VersetResoluQuiz(
      etiquette: 'Genesis 2:8',
      texte: 'And the LORD God planted a garden eastward in Eden.',
    );
