// Banque complète de quiz, session mélangée de 10 questions.
// La banque est importée telle quelle, jamais réécrite.
// Les nombres ci-dessous viennent de la banque validée.
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/models.dart';
import 'package:connexion_prophetique/nouveau/quiz_ajoutes.dart';
import 'package:connexion_prophetique/services.dart';

int _total(List<Quiz> quizzes) =>
    quizzes.fold<int>(0, (total, quiz) => total + quiz.questions.length);

List<String> _textes(Quiz session) =>
    session.questions.map((q) => q.question).toList();

void main() {
  group('Banque complète', () {
    test('92 questions en français, 24 personnages', () {
      expect(QuizService.seedQuizzesFr.length, 24);
      expect(_total(QuizService.seedQuizzesFr), 92);
    });

    test('80 questions en anglais, 21 personnages', () {
      expect(QuizService.seedQuizzesEn.length, 21);
      expect(_total(QuizService.seedQuizzesEn), 80);
    });

    test('chaque personnage a 3 ou 4 questions', () {
      for (final quizzes in [
        QuizService.seedQuizzesFr,
        QuizService.seedQuizzesEn,
      ]) {
        for (final quiz in quizzes) {
          expect(quiz.questions.length, inInclusiveRange(3, 4));
        }
      }
    });

    test('David, 4 questions en français', () {
      final david = QuizService.seedQuizzesFr.firstWhere(
        (quiz) => quiz.character == 'David',
      );
      expect(david.questions.length, 4);
      expect(
        david.questions.map((q) => q.question),
        containsAll([
          'Qui oint David comme roi ?',
          'De quel instrument David jouait-il devant Saül ?',
          'Dans quelle ville vivait la famille de David ?',
          'Avec quoi David vainquit-il Goliath ?',
        ]),
      );
    });

    test('David, 4 questions en anglais', () {
      final david = QuizService.seedQuizzesEn.firstWhere(
        (quiz) => quiz.character == 'David',
      );
      expect(david.questions.length, 4);
      expect(
        david.questions.map((q) => q.question),
        containsAll([
          'Who anointed David as king?',
          'Which instrument did David play before Saul?',
          "In which town did David's family live?",
          'With what did David defeat Goliath?',
        ]),
      );
    });

    test('chaque question a 4 choix et une référence', () {
      for (final quizzes in [
        QuizService.seedQuizzesFr,
        QuizService.seedQuizzesEn,
      ]) {
        for (final quiz in quizzes) {
          for (final question in quiz.questions) {
            expect(question.choices.length, 4);
            expect(question.correctIndex, inInclusiveRange(0, 3));
            expect(question.verseReference.isNotEmpty, isTrue);
            expect(question.explanation.isNotEmpty, isTrue);
          }
        }
      }
    });

    test('aucune question en double dans une langue', () {
      for (final quizzes in [
        QuizService.seedQuizzesFr,
        QuizService.seedQuizzesEn,
      ]) {
        final textes = quizzes
            .expand((quiz) => quiz.questions)
            .map((q) => q.question)
            .toList();
        expect(textes.toSet().length, textes.length);
      }
    });

    test('la harpe de David existe une seule fois, sans doublon', () {
      final david = QuizService.seedQuizzesFr.firstWhere(
        (quiz) => quiz.character == 'David',
      );
      final harpes = david.questions
          .where((q) => q.verseReference == '1 Samuel 16:23')
          .toList();
      expect(harpes.length, 1);
    });
  });

  group('Session mélangée', () {
    test('10 questions distinctes, mêmes toute la journée', () {
      final matin = QuizService.sessionMelangee(
        QuizService.seedQuizzesFr,
        DateTime(2026, 12, 5, 9),
      );
      final soir = QuizService.sessionMelangee(
        QuizService.seedQuizzesFr,
        DateTime(2026, 12, 5, 22),
      );
      expect(matin.questions.length, 10);
      expect(_textes(matin).toSet().length, 10);
      expect(_textes(soir), _textes(matin));
    });

    test('la session mélange les personnages', () {
      final session = QuizService.sessionMelangee(
        QuizService.seedQuizzesFr,
        DateTime(2026, 12, 5),
      );
      final personnages = session.questions
          .map((q) => q.character)
          .toSet();
      expect(personnages.length, greaterThan(1));
    });

    test('vivier plus petit que 10, tout est gardé', () {
      const petit = Quiz(
        id: 'petit',
        character: 'David',
        questions: [
          QuizQuestion(
            character: 'David',
            question: 'Question une ?',
            choices: ['A', 'B', 'C', 'D'],
            correctIndex: 0,
            verseReference: '1 Samuel 16:13',
            explanation: 'Explication une.',
          ),
          QuizQuestion(
            character: 'David',
            question: 'Question deux ?',
            choices: ['A', 'B', 'C', 'D'],
            correctIndex: 1,
            verseReference: '1 Samuel 16:23',
            explanation: 'Explication deux.',
          ),
        ],
      );
      final session = QuizService.sessionMelangee(
        [petit],
        DateTime(2026, 12, 5),
      );
      expect(session.questions.length, 2);
    });

    test('vivier vide, erreur claire', () {
      expect(
        () => QuizService.sessionMelangee([], DateTime(2026, 12, 5)),
        throwsStateError,
      );
    });

    test('une question ajoutée peut entrer dans la session', () {
      const ajoutee = QuestionQuizAjoutee(
        id: 'test-1',
        personnage: 'David',
        question: 'Qui a vaincu Goliath ?',
        choix: ['Saül', 'David', 'Salomon', 'Jonathan'],
        bonneReponse: 1,
        reference: '1 Samuel 17',
        explication: 'David, avec sa fronde.',
      );
      final session = QuizService.sessionMelangee(
        [ajoutee.versQuiz()],
        DateTime(2026, 12, 5),
      );
      expect(session.questions.length, 1);
      expect(session.questions.first.question, 'Qui a vaincu Goliath ?');
    });
  });
}
