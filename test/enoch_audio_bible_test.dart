// Hénoch et audio de la Bible, 6 déc. 2026.
// Adresses WordProject, données d'Hénoch extraites du PDF fourni
// par Axel, et écrans : tuile Hénoch, 5 livres, grille des
// chapitres, lecture avec Écouter et Télécharger.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/audio_bible.dart';
import 'package:connexion_prophetique/nouveau/donnees_enoch.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';

class _FauxServiceBible implements ServiceBible {
  List<BibleBook> get _livres => [
        for (var i = 0; i < 66; i++)
          BibleBook(
            'Livre test ${i + 1}',
            i == 0
                ? [
                    ['Verset de test un', 'Verset de test deux'],
                    ['Verset de test trois'],
                  ]
                : [
                    ['Verset de test'],
                  ],
          ),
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
  List<BibleHit> rechercher(String lang, String requete) => const [];

  @override
  Future<List<BibleVerseRef>> favoris(String lang) async => const [];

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
  Future<List<LittreEntry>> definir(String mot) async => const [];

  @override
  Future<void> ecouterVerset(String lang, BibleVerseRef ref) async {}

  @override
  Future<void> ecouterChapitre(String lang, int livre, int chapitre) async {}

  @override
  Future<bool> ecouterChapitreAudio(String lang, int livre, int chapitre,
          {void Function()? onTermine}) async =>
      false;

  @override
  Future<void> ecouterTextes(String lang, List<String> textes) async {}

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
  Future<Set<int>> joursLusPlan() async => <int>{};

  @override
  Future<void> basculerJourPlan(int jour) async {}
}

Future<void> _ouvrirBible(WidgetTester tester) async {
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: PageBibleNouvelle(service: _FauxServiceBible()),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  test('Audio : adresses WordProject, français 7 et anglais 1', () {
    expect(wordProjectAudioUrl('fr', 0, 1),
        'https://www.wordproaudio.net/bibles/app/audio/7/1/1.mp3');
    expect(wordProjectAudioUrl('en', 0, 1),
        'https://www.wordproaudio.net/bibles/app/audio/1/1/1.mp3');
    expect(wordProjectAudioUrl('fr', 65, 22),
        'https://www.wordproaudio.net/bibles/app/audio/7/66/22.mp3');
    expect(wordProjectAudioUrl('fr', 66, 1), isNull);
    expect(wordProjectAudioUrl('fr', 0, 0), isNull);
    expect(wordProjectAudioUrl('de', 0, 1), isNull);
  });

  test('Audio : identifiant de chapitre téléchargé', () {
    expect(idChapitreAudio('fr', 0, 1), 'bible_fr_0_1');
    expect(idChapitreAudio('en', 65, 22), 'bible_en_65_22');
  });

  test('Hénoch : 5 livres, 25 chapitres, 995 versets', () {
    expect(livresEnoch.length, 5);
    expect(
        livresEnoch.map((l) => l.chapitres.length).toList(), [7, 3, 4, 5, 6]);
    var total = 0;
    for (final livre in livresEnoch) {
      for (final chapitre in livre.chapitres) {
        total += chapitre.versets.length;
        expect(chapitre.versets, isNotEmpty);
        for (final verset in chapitre.versets) {
          expect(verset.trim(), isNotEmpty);
        }
      }
    }
    expect(total, 995);
  });

  test('Hénoch : titres des livres et premier verset exact', () {
    expect(livresEnoch.map((l) => l.titre).toList(), [
      'The Watchers',
      'The Parables',
      'The Book of Noah',
      'The Kingdom of Heaven',
      'Epistle of Enoch',
    ]);
    expect(livresEnoch[0].chapitres[0].titre,
        'The Words of the Blessing of Enoch');
    expect(livresEnoch[0].chapitres[0].versets[0],
        'The words of the blessing of Enoch, wherewith he blessed the elect and righteous, who will be living in the days of tribulation, when all the wicked and godless are to be removed.');
    expect(livresEnoch[3].chapitres[1].titre, 'The Luminaries');
  });

  testWidgets('Hénoch : tuile sur l\u2019accueil, hors des 66 livres',
      (tester) async {
    await _ouvrirBible(tester);
    expect(find.text('Hénoch'), findsOneWidget);
    // Titre de la section et pastille de la tuile.
    expect(find.text('Hors des 66 livres'), findsNWidgets(2));
    expect(find.text('5 livres, 25 chapitres'), findsOneWidget);
  });

  testWidgets('Hénoch : 5 livres puis chapitres puis lecture',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Hénoch'));
    await tester.pumpAndSettle();
    expect(find.text('1, The Watchers'), findsOneWidget);
    expect(find.text('5, Epistle of Enoch'), findsOneWidget);
    await tester.tap(find.text('1, The Watchers'));
    await tester.pumpAndSettle();
    expect(find.text('7'), findsOneWidget);
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('The Watchers 1'), findsOneWidget);
    expect(find.text('Écouter'), findsOneWidget);
    expect(find.textContaining('Lecture par la voix du téléphone.'),
        findsOneWidget);
    expect(find.text('Télécharger'), findsNothing);
    expect(
        find.textContaining('The words of the blessing of Enoch',
            findRichText: true),
        findsOneWidget);
  });

  testWidgets('Audio : bouton Télécharger dans la lecture des 66 livres',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Ancien Testament'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre test 1'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1'), findsOneWidget);
    expect(find.text('Écouter'), findsOneWidget);
    expect(find.text('Télécharger'), findsOneWidget);
  });
}
