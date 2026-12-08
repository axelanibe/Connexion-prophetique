// Tests Personnages et Versets à mémoriser, 5 déc. 2026.
// Données : les 20 fiches viennent des études fournies, les
// versets à mémoriser sont testés dans versets_sujets_test.dart.
// Le faux service reprend le contrat de la tranche T6.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/donnees_personnages.dart';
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
  Future<bool> ecouterVerset(String lang, BibleVerseRef ref) async => true;

  @override
  Future<bool> ecouterChapitre(
          String lang, int livre, int chapitre,
          {void Function(int verset)? onVersetLu, int depuisVerset = 1}) async => true;

  @override
  Future<bool> ecouterChapitreAudio(String lang, int livre, int chapitre,
          {void Function()? onTermine,
          void Function(Duration position, Duration duree)?
              onProgression,
          void Function(Duration position, Duration tampon, Duration duree)?
              onTampon,
          void Function()? onTamponEpuise,
          int? totalVersets}) async =>
      false;

  @override
  Future<bool> ecouterTextes(String lang, List<String> textes,
      {void Function(int verset)? onVersetLu}) async => true;

  @override
  Future<bool> chapitreTelecharge(
          String lang, int livre, int chapitre) async =>
      false;

  @override
  Future<bool> telechargerChapitre(
          String lang, int livre, int chapitre) async =>
      false;

  @override
  Future<void> supprimerChapitreTelecharge(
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
    {bool derniereListe = false, int tours = 40}) async {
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

  for (var i = 0; i < tours && !visible(); i++) {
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


  group('Page Bible, Personnages', () {
    testWidgets('les deux tuiles ouvrent les deux rubriques',
        (tester) async {
      await _monter(tester);
      expect(find.text('Personnages'), findsWidgets);
      expect(find.text('Versets à mémoriser'), findsWidgets);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      expect(find.text('Noé'), findsOneWidget);
      expect(find.text('98'), findsOneWidget);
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

    testWidgets('les volumes 1 à 5 s\u2019affichent avec leurs plages',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      expect(find.text('Volume 1'), findsOneWidget);
      expect(find.text('Noé à Jean'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Volume 2'));
      expect(find.text('Volume 2'), findsOneWidget);
      expect(find.text('Bath-Schéba à Éhud et Shamgar'), findsOneWidget);
      await _defilerJusqua(tester, find.text('Volume 5'), tours: 120);
      expect(find.text('Volume 5'), findsOneWidget);
      expect(find.text('Jotham à Amazia et Achaz'), findsOneWidget);
    });

    testWidgets('la fiche Bath-Schéba a 3 leçons et pas de plan',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      await tester.enterText(
          find.byType(TextField).first, 'bath-scheba');
      await tester.pump();
      await tester.tap(find.text('Bath-Schéba').first);
      await tester.pumpAndSettle();
      expect(find.text('Son nom'), findsOneWidget);
      await _defilerJusqua(tester, find.text('3 leçons'),
          derniereListe: true);
      expect(find.text('3 leçons'), findsOneWidget);
      expect(find.text('Plan de lecture, 7 jours'), findsNothing);
      expect(find.text('Ce que le récit retient'), findsNothing);
    });

    testWidgets('la fiche Tobit est marquée deutérocanonique',
        (tester) async {
      await _monter(tester);
      await tester.tap(find.text('Personnages').first);
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextField).first, 'tobit');
      await tester.pump();
      expect(find.text('Livre deutérocanonique'), findsOneWidget);
      await tester.tap(find.text('Tobit et Tobie').first);
      await tester.pumpAndSettle();
      expect(find.text('Livre deutérocanonique'), findsWidgets);
      await _defilerJusqua(tester, find.text('Verset à mémoriser'),
          derniereListe: true);
      expect(find.text('Verset hors des 66 livres.'), findsOneWidget);
      expect(find.text('Tobie 13:6'), findsOneWidget);
    });
  });

}
