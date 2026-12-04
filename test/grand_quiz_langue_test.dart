// Grand Quiz bilingue, déc. 2026 : le générateur suit la langue courante,
// faits et modèles en français (Louis Segond) ou en anglais (King James).
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/bible_quiz_generator.dart';

void main() {
  tearDown(() => setCurrentLang('fr'));

  group('Grand Quiz, français', () {
    test('les 400 combinaisons sont valides', () {
      setCurrentLang('fr');
      final questions = <String>{};
      for (var seed = 0; seed < 400; seed++) {
        final q = BibleQuizGenerator.generateBySeed(seed);
        expect(q.options.length, 4, reason: 'seed $seed');
        expect(q.correctIndex, inInclusiveRange(0, 3), reason: 'seed $seed');
        expect(q.options[q.correctIndex], q.correctAnswer, reason: 'seed $seed');
        expect(q.options.toSet().length, 4, reason: 'seed $seed');
        expect(q.reference, matches(RegExp(r'^.+ \d+:\d+$')),
            reason: 'seed $seed');
        expect(q.theme, isNotEmpty);
        expect(q.difficulty, isNotEmpty);
        questions.add(q.question);
      }
      expect(questions.length, 394);
    });

    test('les listes sont en français', () {
      setCurrentLang('fr');
      expect(BibleQuizGenerator.themes.first, 'Tous');
      expect(BibleQuizGenerator.themes, contains('Pentateuque'));
      expect(BibleQuizGenerator.difficulties.first, 'Toutes');
      expect(BibleQuizGenerator.difficulties, contains('Facile'));
    });

    test('citation Louis Segond pour Adam, modèle 2', () {
      setCurrentLang('fr');
      final q = BibleQuizGenerator.generateBySeed(100);
      expect(q.question, contains('os de mes os'));
      expect(q.correctAnswer, 'Adam');
      expect(q.reference, 'Genèse 2:23');
    });

    test('le filtre Tous retourne un lot varié', () {
      setCurrentLang('fr');
      final lot = BibleQuizGenerator.generateBatch(
          count: 20, themeFilter: 'Tous');
      expect(lot.length, 20);
      expect(lot.map((q) => q.theme).toSet().length, greaterThan(1));
    });
  });

  group('Grand Quiz, anglais', () {
    test('les 400 combinaisons sont valides', () {
      setCurrentLang('en');
      final questions = <String>{};
      for (var seed = 0; seed < 400; seed++) {
        final q = BibleQuizGenerator.generateBySeed(seed);
        expect(q.options.length, 4, reason: 'seed $seed');
        expect(q.correctIndex, inInclusiveRange(0, 3), reason: 'seed $seed');
        expect(q.options[q.correctIndex], q.correctAnswer, reason: 'seed $seed');
        expect(q.options.toSet().length, 4, reason: 'seed $seed');
        expect(q.reference, matches(RegExp(r'^.+ \d+:\d+$')),
            reason: 'seed $seed');
        expect(q.theme, isNotEmpty);
        expect(q.difficulty, isNotEmpty);
        questions.add(q.question);
      }
      expect(questions.length, 394);
    });

    test('les listes sont en anglais', () {
      setCurrentLang('en');
      expect(BibleQuizGenerator.themes.first, 'All');
      expect(BibleQuizGenerator.themes, contains('Pentateuch'));
      expect(BibleQuizGenerator.difficulties.first, 'All');
      expect(BibleQuizGenerator.difficulties, contains('Easy'));
    });

    test('citation King James pour Adam, modèle 2', () {
      setCurrentLang('en');
      final q = BibleQuizGenerator.generateBySeed(100);
      expect(q.question, contains('This is now bone of my bones'));
      expect(q.correctAnswer, 'Adam');
      expect(q.reference, 'Genesis 2:23');
    });

    test('Jérémie et Amos, paroles de Dieu en King James', () {
      setCurrentLang('en');
      final jeremie = BibleQuizGenerator.generateBySeed(128);
      expect(jeremie.question,
          contains('For I know the thoughts that I think toward you'));
      expect(jeremie.correctAnswer, 'Jeremiah');
      expect(jeremie.reference, 'Jeremiah 29:11');
      final amos = BibleQuizGenerator.generateBySeed(132);
      expect(amos.question,
          contains('But let judgment run down as waters'));
      expect(amos.correctAnswer, 'Amos');
      expect(amos.reference, 'Amos 5:24');
    });

    test('les 6 faits sans parole directe retombent sur le modèle 0', () {
      setCurrentLang('en');
      // Lazare (fait 37), modèle 2 -> repli modèle 0 (rôle).
      final lazare = BibleQuizGenerator.generateBySeed(37 + 2 * 50);
      expect(lazare.question, startsWith('Who is known in the Bible as'));
      expect(lazare.correctAnswer, 'Lazarus');
      // Apollos (fait 49), modèle 2 -> repli modèle 0.
      final apollos = BibleQuizGenerator.generateBySeed(49 + 2 * 50);
      expect(apollos.question, startsWith('Who is known in the Bible as'));
      expect(apollos.correctAnswer, 'Apollos');
    });

    test('le filtre All et le filtre Pentateuch fonctionnent', () {
      setCurrentLang('en');
      final lot = BibleQuizGenerator.generateBatch(
          count: 20, themeFilter: 'All');
      expect(lot.length, 20);
      expect(lot.map((q) => q.theme).toSet().length, greaterThan(1));
      final pentateuque = BibleQuizGenerator.generateBatch(
          count: 10, themeFilter: 'Pentateuch');
      expect(pentateuque.length, 10);
      expect(pentateuque.every((q) => q.theme == 'Pentateuch'), isTrue);
      final faciles = BibleQuizGenerator.generateBatch(
          count: 10, difficultyFilter: 'Easy');
      expect(faciles.length, 10);
      expect(faciles.every((q) => q.difficulty == 'Easy'), isTrue);
    });

    test('aucune question anglaise ne contient de français', () {
      setCurrentLang('en');
      for (var seed = 0; seed < 400; seed++) {
        final q = BibleQuizGenerator.generateBySeed(seed);
        expect(q.question, isNot(contains('Qui est connu')));
        expect(q.question, isNot(contains('Quel personnage')));
        expect(q.question, isNot(contains('À qui attribue')));
        expect(q.question, isNot(contains('Dans quel livre')));
        expect(q.question, isNot(contains('Complétez')));
        expect(q.theme, isNot(contains('Pentateuque')));
        expect(q.difficulty, isNot(contains('Facile')));
      }
    });
  });

  group('Grand Quiz, interface', () {
    test('les chaînes de l’écran sont traduites', () {
      setCurrentLang('en');
      expect(tr('Quiz Biblique'), 'Bible Quiz');
      expect(tr('Paramètres du Quiz'), 'Quiz settings');
      expect(tr('Thème biblique'), 'Bible theme');
      expect(tr('Difficulté'), 'Difficulty');
      expect(tr('Nombre de questions'), 'Number of questions');
      expect(tr('Lancer une nouvelle partie'), 'Start a new game');
      expect(tr('Filtres'), 'Filters');
      expect(tr('Aucune question disponible pour ce filtre.'),
          'No questions available for this filter.');
      expect(tr('Réinitialiser les filtres'), 'Reset filters');
      expect(tr('Score :'), 'Score:');
      expect(tr('Votre score :'), 'Your score:');
      expect(tr('Question suivante'), 'Next question');
      expect(tr('Voir les résultats'), 'See results');
      expect(tr('Partie terminée !'), 'Game over!');
      expect(tr('Rejouer avec de nouvelles questions'),
          'Play again with new questions');
    });
  });
}
