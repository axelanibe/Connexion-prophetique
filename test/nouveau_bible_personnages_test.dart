// Tests Personnages et Versets à mémoriser, 5 déc. 2026.
// Données : les 20 fiches viennent des études fournies, les
// 18 versets de la maquette validée, textes Louis Segond 1910.
// Le faux service reprend le contrat de la tranche T6.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/donnees_personnages.dart';
import 'package:connexion_prophetique/nouveau/donnees_versets_memoriser.dart';
import 'package:connexion_prophetique/nouveau/modeles_bible.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';

class _FauxServiceBible implements ServiceBible {
  List<BibleBook> get _livres => [
        for (var i = 0; i < 66; i++)
          BibleBook('Livre test ${i + 1}', [
            ['Verset de test un', 'Verset de test deux'],
          ]),
      ];

  @override
  Future<void> charger() async {}

  @override
  List<BibleBook> livres(String lang) => _livres;

  @override
  String nomLivre(String lang, int livre) => 'Livre test ${livre + 1}';

  @override
  List<String> versetsChapitre(String lang, int livre, int chapitre) =>
      _livres[livre].chapters[chapitre - 1];

  @override
  String? texteVerset(String lang, int livre, int chapitre, int verset) =>
      _livres[livre].chapters[chapitre - 1][verset - 1];

  @override
  List<BibleHit> rechercher(String lang, String requete) => [];

  @override
  Future<List<BibleVerseRef>> favoris(String lang) async => [];

  @override
  Future<bool> estFavori(String lang, BibleVerseRef ref) async => false;

  @override
  Future<void> basculerFavori(String lang, BibleVerseRef ref) async {}

  @override
  Future<bool> estSurligne(String lang, BibleVerseRef ref) async => false;

  @override
  Future<void> basculerSurlignage(String lang, BibleVerseRef ref) async {}

  @override
  Future<String?> note(String lang, BibleVerseRef ref) async => null;

  @override
  Future<void> enregistrerNote(
          String lang, BibleVerseRef ref, String note) async {}

  @override
  Future<String?> etiquette(String lang, BibleVerseRef ref) async => null;

  @override
  Future<void> enregistrerEtiquette(
          String lang, BibleVerseRef ref, String etiquette) async {}

  @override
  Future<String?> lien(String lang, BibleVerseRef ref) async => null;

  @override
  Future<void> enregistrerLien(
          String lang, BibleVerseRef ref, String lien) async {}

  @override
  Future<List<LittreEntry>> definir(String mot) async => [];

  @override
  Future<void> ecouterVerset(String lang, BibleVerseRef ref) async {}

  @override
  Future<void> ecouterChapitre(
          String lang, int livre, int chapitre) async {}

  @override
  Future<void> arreterAudio() async {}

  @override
  Future<void> partager(String texte) async {}

  @override
  Future<BibleVerseRef?> reprise(String lang) async => null;

  @override
  Future<void> enregistrerReprise(String lang, BibleVerseRef ref) async {}

  @override
  Future<Set<int>> joursLusPlan() async => {};

  @override
  Future<void> basculerJourPlan(int jour) async {}
}

Future<void> _monter(WidgetTester tester) async {
  SharedPreferences.setMockInitialValues({});
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(body: PageBibleNouvelle(service: _FauxServiceBible())),
  ));
  await tester.pumpAndSettle();
}

/// Défile la liste par glisser jusqu'à faire apparaître la cible.
/// scrollUntilVisible ne convient pas ici : le TextField contient
/// son propre Scrollable, le choix par défaut est ambigu.
Future<void> _defilerJusqua(WidgetTester tester, Finder cible,
    {bool derniereListe = false}) async {
  final liste = derniereListe
      ? find.byType(ListView).last
      : find.byType(ListView).first;
  bool visible() {
    if (cible.evaluate().isEmpty) return false;
    final y = tester.getCenter(cible.first).dy;
    final hauteur = tester.view.physicalSize.height /
        tester.view.devicePixelRatio;
    return y > 0 && y < hauteur - 20;
  }

  for (var i = 0; i < 40 && !visible(); i++) {
    await tester.drag(liste, const Offset(0, -300));
    await tester.pump();
  }
}

void main() {
  group('Données personnages', () {
    test('20 fiches, dans l\u2019ordre biblique', () {
      expect(fichesPersonnages.length, 20);
      expect(
          fichesPersonnages.map((f) => f.nom).toList(),
          [
            'Noé', 'Abraham', 'Jacob', 'Joseph', 'Moïse', 'Ruth', 'Anne',
            'Samuel', 'David', 'Salomon', 'Élie', 'Jonas', 'Daniel',
            'Esther', 'Marie', 'Jésus', 'Marie de Magdala', 'Pierre',
            'Paul', 'Jean',
          ]);
    });

    test('chaque fiche est complète, sans rubrique forcée', () {
      for (final fiche in fichesPersonnages) {
        expect(fiche.resume, isNotEmpty, reason: fiche.nom);
        expect(fiche.significationNom, isNotEmpty, reason: fiche.nom);
        expect(fiche.reperes, isNotEmpty, reason: fiche.nom);
        expect(fiche.histoire, isNotEmpty, reason: fiche.nom);
        expect(fiche.retient, isNotEmpty, reason: fiche.nom);
        expect(fiche.lecons.length, 5, reason: fiche.nom);
        expect(fiche.questions.length, 5, reason: fiche.nom);
        expect(fiche.planLecture.length, 7, reason: fiche.nom);
        expect(fiche.planLecture.map((j) => j.jour).toList(),
            [1, 2, 3, 4, 5, 6, 7],
            reason: fiche.nom);
        expect(fiche.verset, isNotEmpty, reason: fiche.nom);
        expect(fiche.referenceVerset, isNotEmpty, reason: fiche.nom);
        expect(fiche.priere, isNotEmpty, reason: fiche.nom);
        for (final bloc in [
          ...fiche.reperes,
          ...fiche.retient,
          ...fiche.lecons
        ]) {
          expect(bloc.texte, isNotEmpty, reason: fiche.nom);
        }
      }
    });

    test('Jésus : Son œuvre, les autres : Ce que le récit retient', () {
      for (final fiche in fichesPersonnages) {
        if (fiche.nom == 'Jésus') {
          expect(fiche.titreRetient, 'Son œuvre');
        } else {
          expect(fiche.titreRetient, 'Ce que le récit retient',
              reason: fiche.nom);
        }
      }
    });

    test('14 Ancien Testament, 6 Nouveau Testament, 5 femmes', () {
      expect(fichesPersonnages.where((f) => f.ancienTestament).length, 14);
      expect(fichesPersonnages.where((f) => !f.ancienTestament).length, 6);
      expect(fichesPersonnages.where((f) => f.femme).length, 5);
    });
  });

  group('Données versets à mémoriser', () {
    test('18 versets, 8 thèmes, textes Louis Segond', () {
      expect(versetsMemoriser.length, 18);
      expect(versetsMemoriser.map((v) => v.theme).toSet(),
          themesVersetsMemoriser.toSet());
      for (final verset in versetsMemoriser) {
        expect(verset.reference, isNotEmpty);
        expect(verset.texte, isNotEmpty);
      }
      expect(versetsMemoriser.first.reference, 'Psaume 23, 1');
      expect(versetsMemoriser.first.texte,
          "L'Éternel est mon berger : je ne manque de rien.");
      expect(
          versetsMemoriser
              .where((v) => v.theme == 'Amour')
              .map((v) => v.reference)
              .toList(),
          ['1 Jean 4, 19', 'Jean 13, 34']);
      expect(
          versetsMemoriser
              .where((v) => v.theme == 'Repentance')
              .map((v) => v.reference)
              .toList(),
          ['Psaume 51, 12', '1 Jean 1, 9']);
    });
  });

  group('Page Bible, Personnages', () {
    testWidgets('les deux tuiles ouvrent les deux rubriques',
        (tester) async {
      await _monter(tester);
      expect(find.text('Personnages'), findsWidgets);
      expect(find.text('Versets à mémoriser'), findsWidgets);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      expect(find.text('Noé'), findsOneWidget);
      expect(find.text('20'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Jean'));
      expect(find.text('Jean'), findsOneWidget);
    });

    testWidgets('recherche et filtre Femmes de la Bible',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Femmes de la Bible'));
      await tester.pump();
      expect(find.text('Ruth'), findsOneWidget);
      expect(find.text('Noé'), findsNothing);
      await tester.enterText(
          find.byType(TextField).first, 'esther');
      await tester.pump();
      expect(find.text('Esther'), findsOneWidget);
      expect(find.text('Ruth'), findsNothing);
      await tester.enterText(find.byType(TextField).first, '');
      await tester.pump();
      await _defilerJusqua(tester, find.text('Marie'));
      expect(find.text('Marie'), findsOneWidget);
    });

    testWidgets('la fiche s\u2019ouvre avec ses sections',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Moïse'));
      await tester.tap(find.text('Moïse').first);
      await tester.pumpAndSettle();
      expect(find.text('Repères'), findsOneWidget);
      expect(find.textContaining('tiré des eaux'), findsWidgets);
      await _defilerJusqua(tester, find.text('L\u2019histoire en détail'),
          derniereListe: true);
      expect(find.text('L\u2019histoire en détail'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Cinq leçons'),
          derniereListe: true);
      expect(find.text('Cinq leçons'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Plan de lecture, 7 jours'),
          derniereListe: true);
      expect(find.text('Plan de lecture, 7 jours'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Verset à mémoriser'),
          derniereListe: true);
      expect(find.text('Verset à mémoriser'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Prière courte'),
          derniereListe: true);
      expect(find.text('Prière courte'), findsOneWidget);
    });

    testWidgets('la fiche de Jésus porte Son œuvre, pas de chute',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Jésus'));
      await tester.tap(find.text('Jésus').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Son œuvre'),
          derniereListe: true);
      expect(find.text('Son œuvre'), findsOneWidget);
      expect(find.text('Ce que le récit retient'), findsNothing);
    });
  });

  group('Page Bible, Versets à mémoriser', () {
    testWidgets('verset du jour, progression et masquage',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      expect(find.textContaining('Verset du jour'), findsOneWidget);
      expect(find.text('0 sur 18 versets sus'), findsOneWidget);
      expect(find.text('Masquer et réciter'), findsWidgets);
      await tester.tap(find.text('Masquer et réciter').first);
      await tester.pump();
      expect(find.text('Révéler le texte'), findsWidgets);
    });

    testWidgets('premières lettres et Je le connais persistent',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Premières lettres'));
      await tester.tap(find.text('Premières lettres').first);
      await tester.pump();
      expect(find.text('Masquer l\u2019indice'), findsWidgets);
      await tester.tap(find.text('Je le connais').first);
      await tester.pumpAndSettle();
      for (var i = 0;
          i < 20 &&
              find.text('1 sur 18 versets sus').evaluate().isEmpty;
          i++) {
        await tester.drag(
            find.byType(ListView).first, const Offset(0, 300));
        await tester.pump();
      }
      expect(find.text('1 sur 18 versets sus'), findsOneWidget);
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.getStringList('nouveau_bible_versets_sus'),
          isNotEmpty);
    });

    testWidgets('filtre Amour ne garde que deux versets',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.widgetWithText(ChoiceChip, 'Amour'));
      await tester.tap(find.widgetWithText(ChoiceChip, 'Amour'));
      await tester.pump();
      expect(find.text('1 Jean 4, 19'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Jean 13, 34'));
      expect(find.text('Jean 13, 34'), findsOneWidget);
      expect(find.text('Psaume 23, 1'), findsNothing);
    });
  });
}
