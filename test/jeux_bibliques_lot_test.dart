// Tests lot Jeux bibliques, 11 déc. 2026.
// Règles pures et gardes de la page, Plus, football retiré.
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_jeux.dart';

void main() {
  group('Mode Paliers', () {
    test('temps 30, 45 puis 60 secondes', () {
      expect(tempsLimitePalier(1), 30);
      expect(tempsLimitePalier(5), 30);
      expect(tempsLimitePalier(6), 45);
      expect(tempsLimitePalier(10), 45);
      expect(tempsLimitePalier(11), 60);
      expect(tempsLimitePalier(15), 60);
    });

    test('paliers de sécurité 5 et 10', () {
      expect(niveauGardePalier(3), 3);
      expect(niveauGardePalier(7), 5);
      expect(niveauGardePalier(12), 10);
      expect(pointsConnaissancePalier(10), 100);
    });
  });

  group('Duel et défi de cellule', () {
    test('gagnant au score puis au temps, égalité sinon', () {
      expect(
          gagnantDuel(score1: 8, tempsMs1: 9000, score2: 7, tempsMs2: 1000),
          1);
      expect(
          gagnantDuel(score1: 8, tempsMs1: 9000, score2: 8, tempsMs2: 1000),
          2);
      expect(
          gagnantDuel(score1: 8, tempsMs1: 1000, score2: 8, tempsMs2: 1000),
          0);
    });

    test('moyenne défi, minimum 5 participants', () {
      expect(moyenneDefiCellule([8, 8, 8, 8]), isNull);
      expect(moyenneDefiCellule([10, 5, 5, 5, 5]), 6);
    });

    test('invitation 48 heures et heures calmes', () {
      final creee = DateTime(2026, 12, 11, 10);
      expect(invitationDuelValable(creee, DateTime(2026, 12, 13, 9)), isTrue);
      expect(
          invitationDuelValable(creee, DateTime(2026, 12, 13, 11)), isFalse);
      expect(heuresCalmesJeux(DateTime(2026, 12, 11, 23)), isTrue);
      expect(heuresCalmesJeux(DateTime(2026, 12, 11, 6)), isTrue);
      expect(heuresCalmesJeux(DateTime(2026, 12, 11, 12)), isFalse);
    });

    test('aide cellule anonyme en pourcentages', () {
      expect(pourcentagesAideCellule([1, 1, 1, 0]), {1: 75, 0: 25});
      expect(pourcentagesAideCellule(const []), isEmpty);
    });

    test('série de jours et badges', () {
      final jours = [
        DateTime(2026, 12, 9),
        DateTime(2026, 12, 10),
        DateTime(2026, 12, 11),
      ];
      expect(serieJoursJeux(jours, DateTime(2026, 12, 11, 20)), 3);
      expect(serieJoursJeux(jours, DateTime(2026, 12, 14)), 0);
      expect(badgePourPoints(0), 'Débutant');
      expect(niveauMembreJeux(250), 3);
    });
  });

  group('Gardes page et Plus', () {
    String lire(String chemin) => File(chemin).readAsStringSync();

    test('Plus dit Jeux bibliques, sans football', () {
      final plus = lire('lib/nouveau/page_plus.dart');
      expect(plus, contains('Jeux bibliques'));
      expect(plus, isNot(contains('compétitions sportives')));
      final page = lire('lib/nouveau/page_jeux_bibliques.dart');
      expect(page.toLowerCase(), isNot(contains('football')));
      expect(page, contains('VersetExactQuiz'));
      expect(page, contains('PopScope'));
      expect(page, contains('height: 52'));
    });

    test('racine ouvre la nouvelle page', () {
      final racine = lire('lib/nouveau/racine.dart');
      expect(racine, contains('PageJeuxBibliques('));
    });
  });
}
