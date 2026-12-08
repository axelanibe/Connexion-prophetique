// Phrases à parler, 8 déc. 2026 : une très courte phrase,
// citation « Verset N. » ou « Psaume 23. », est fusionnée
// avec sa voisine, jamais parlée seule. Sur Safari iOS, la
// fin d'une courte énonciation arrive en retard ou pas du
// tout, et la phrase suivante est ignorée : le texte est
// sauté et seule la citation se fait entendre.
import 'package:connexion_prophetique/audio.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('phrasesAParler', () {
    test('la citation Verset N est fusionnée avec le texte', () {
      final phrases = phrasesAParler(
          'Verset 1. Au commencement, Dieu créa le ciel et la terre.');
      expect(phrases.length, 2);
      expect(phrases[0].$1, 'Verset 1. Au commencement,');
      expect(phrases[1].$1, ' Dieu créa le ciel et la terre.');
    });

    test('la citation livre et chapitre est fusionnée', () {
      final phrases = phrasesAParler(
          'Psaume 23. Verset 1. Le Seigneur est mon berger.');
      expect(phrases.length, 2);
      expect(phrases[0].$1, 'Psaume 23. Verset 1.');
      expect(phrases[1].$1, ' Le Seigneur est mon berger.');
    });

    test('une courte phrase en fin est rattachée à la précédente', () {
      final phrases = phrasesAParler('Il parla longtemps. Amen.');
      expect(phrases.length, 1);
      expect(phrases[0].$1, 'Il parla longtemps. Amen.');
    });

    test('les longues phrases ne sont pas fusionnées', () {
      final phrases = phrasesAParler(
          'Dieu créa le ciel et la terre au commencement. La terre était informe et vide et les ténèbres couvraient la surface.');
      expect(phrases.length, 2);
      expect(phrases[0].$1,
          'Dieu créa le ciel et la terre au commencement.');
      expect(phrases[1].$1,
          ' La terre était informe et vide et les ténèbres couvraient la surface.');
    });

    test('texte vide, aucune phrase', () {
      expect(phrasesAParler(''), isEmpty);
    });
  });
}
