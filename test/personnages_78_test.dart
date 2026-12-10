// Tests des 83 fiches personnages, volumes 2 à 5, 5 déc. 2026.
// Données extraites du fichier d'Axel par
// tools/extraire_figures_78.py, jamais recopiées à la main.
// Les textes des versets viennent de assets/bible.json,
// Louis Segond 1910, sauf les deux fiches deutérocanoniques.
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/donnees_personnages.dart';
import 'package:connexion_prophetique/nouveau/donnees_personnages_78.dart';

const _noms78 = [
  'Bath-Schéba', 'André', 'Matthieu',
  'Barthélemy et Philippe (l\'apôtre)', 'Jacques (le mineur) et Jude',
  'Adonija', 'Rahab', 'Jonathan', 'Goliath', 'Mardochée et Haman',
  'Cyrus et Darius', 'Simon le magicien, Félix, Festus et Agrippa',
  'Lazare de Béthanie', 'Barabbas', 'Ananias de Damas',
  'Épaphras et Épaphrodite', 'Phébé', 'Athalie et Beltschatsar',
  'Jephthé', 'Éhud et Shamgar', 'Achan', 'Hérodiade',
  'Simon de Cyrène', 'Cléopas', 'Léa et Rachel', 'Juda',
  'Tamar (belle-fille de Juda)', 'Nabuchodonosor',
  'Jacques (frère du Seigneur)', 'Éraste et Gallion', 'Othniel',
  'Barak et Jaël', 'Phinées',
  'Josué (le souverain sacrificateur) et Zorobabel',
  'Shadrac, Méshac et Abed-Nego', 'Éléazar (fils d\'Aaron)',
  'Agar et Ismaël', 'Jéthro', 'Bésaleel et Oholiab', 'Joab',
  'Sédécias', 'Vasthi', 'Baruch', 'Ébed-Mélec', 'Huldah et Schaphan',
  'Urie le prophète', 'Tobit et Tobie', 'Judith', 'Éli', 'Sanchérib',
  'Jojakim', 'Gaïus et Aristarque', 'Démétrius (à Éphèse) et Trophime',
  'Éliakim (fils de Hilkija) et Shéba', 'Jojachin', 'Asa',
  'Crispus et Sosthène', 'Abija (roi de Juda)',
  'Joram (roi d\'Israël et roi de Juda)', 'Eutyche', 'Jotham',
  'Joachaz et Amon', 'Zacharie (fils de Jehoïada)', 'Schebna',
  'Stéphanas et Fortunat', 'Pharaon (de l\'Exode)', 'Obed-Édom',
  'Miphiboscheth', 'Benaja', 'Élihu', 'Sadoq (Tsadok)',
  'Nadab et Abihu', 'Koré', 'Ozias (Uzias)', 'Abdias et Nahum',
  'Jacques (fils de Zébédée)', 'Ithamar', 'Amazia et Achaz',
  'Élisée', 'Jérémie', 'Gédéon', 'Élisabeth', 'Étienne',
];

void main() {
  group('Données personnages, volumes 2 à 5', () {
    test('83 fiches, dans l\u2019ordre du fichier d\u2019Axel', () {
      expect(fichesPersonnages78.length, 83);
      expect(fichesPersonnages78.map((f) => f.nom).toList(), _noms78);
    });

    test('volumes 20, 20, 20 et 23', () {
      for (var i = 0; i < 83; i++) {
        final attendu = i < 20 ? 2 : i < 40 ? 3 : i < 60 ? 4 : 5;
        expect(fichesPersonnages78[i].volume, attendu,
            reason: fichesPersonnages78[i].nom);
      }
      expect(fichesPersonnages78.where((f) => f.volume == 2).length, 20);
      expect(fichesPersonnages78.where((f) => f.volume == 3).length, 20);
      expect(fichesPersonnages78.where((f) => f.volume == 4).length, 20);
      expect(fichesPersonnages78.where((f) => f.volume == 5).length, 23);
    });

    test('23 Nouveau Testament, 60 Ancien Testament, 9 femmes', () {
      expect(fichesPersonnages78.where((f) => !f.ancienTestament).length,
          23);
      expect(fichesPersonnages78.where((f) => f.ancienTestament).length,
          60);
      expect(fichesPersonnages78.where((f) => f.femme).length, 9);
    });

    test('chaque fiche a sa structure, 3 leçons, 2 questions', () {
      for (final fiche in fichesPersonnages78) {
        expect(fiche.resume, isNotEmpty, reason: fiche.nom);
        expect(fiche.significationNom, isNotEmpty, reason: fiche.nom);
        expect(fiche.reference, isNotEmpty, reason: fiche.nom);
        expect(fiche.role, startsWith('Personnage : '),
            reason: fiche.nom);
        expect(fiche.histoire.length, inInclusiveRange(1, 3),
            reason: fiche.nom);
        for (final etape in fiche.histoire) {
          expect(etape.titre, isNotEmpty, reason: fiche.nom);
          expect(etape.texte, isNotEmpty, reason: fiche.nom);
        }
        expect(fiche.lecons.length, 3, reason: fiche.nom);
        for (final lecon in fiche.lecons) {
          expect(lecon.titre, startsWith('Leçon '), reason: fiche.nom);
          expect(lecon.texte, isNotEmpty, reason: fiche.nom);
        }
        expect(fiche.questions.length, 2, reason: fiche.nom);
        for (final question in fiche.questions) {
          expect(question, isNotEmpty, reason: fiche.nom);
        }
        expect(fiche.referenceVerset, isNotEmpty, reason: fiche.nom);
        expect(fiche.priere, isNotEmpty, reason: fiche.nom);
        // Pas de plan de lecture ni de repères forcés.
        expect(fiche.planLecture, isEmpty, reason: fiche.nom);
        expect(fiche.reperes, isEmpty, reason: fiche.nom);
        expect(fiche.retient, isEmpty, reason: fiche.nom);
      }
    });

    test('verset en texte sauf les deux deutérocanoniques', () {
      for (final fiche in fichesPersonnages78) {
        if (fiche.deuterocanonique) {
          expect(fiche.verset, isEmpty, reason: fiche.nom);
        } else {
          expect(fiche.verset, isNotEmpty, reason: fiche.nom);
        }
      }
      final deutero = fichesPersonnages78
          .where((f) => f.deuterocanonique)
          .map((f) => f.nom)
          .toList();
      expect(deutero, ['Tobit et Tobie', 'Judith']);
      final tobit = fichesPersonnages78
          .firstWhere((f) => f.nom == 'Tobit et Tobie');
      expect(tobit.referenceVerset, 'Tobie 13:6');
      expect(tobit.reference, 'Livre de Tobie');
      final judith =
          fichesPersonnages78.firstWhere((f) => f.nom == 'Judith');
      expect(judith.referenceVerset, 'Judith 9:11');
      // La leçon 3 de Tobit n'a pas de référence dans le
      // fichier d'Axel : rien n'est inventé pour la remplir.
      expect(tobit.lecons[2].reference, isEmpty);
    });

    test('103 fiches au total, sans doublon', () {
      final toutes = [...fichesPersonnages, ...fichesPersonnages78];
      expect(toutes.length, 103);
      final noms = toutes.map((f) => f.nom).toList();
      expect(noms.toSet().length, 103);
      expect(fichesPersonnages.every((f) => f.volume == 1), isTrue);
    });
  });
}
