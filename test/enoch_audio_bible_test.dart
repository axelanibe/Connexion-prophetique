// Hénoch et audio de la Bible, 6 déc. 2026.
// Adresses WordProject, données d'Hénoch extraites du PDF fourni
// par Axel, et écrans : tuile Hénoch, 5 livres, grille des
// chapitres, lecture avec Écouter et Télécharger.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/audio_bible.dart';
import 'package:connexion_prophetique/nouveau/donnees_enoch.dart';
import 'package:connexion_prophetique/nouveau/donnees_enoch_fr.dart';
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
  Future<bool> ecouterVerset(String lang, BibleVerseRef ref) async => true;

  @override
  Future<bool> ecouterChapitre(String lang, int livre, int chapitre,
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
  Future<Set<int>> joursLusPlan() async => <int>{};

  @override
  Future<void> basculerJourPlan(int jour) async {}
}

Future<void> _ouvrirBible(WidgetTester tester, {String lang = 'fr'}) async {
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: PageBibleNouvelle(service: _FauxServiceBible(), lang: lang),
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

  test('Audio : verset estimé depuis la progression', () {
    expect(versetEstimeAudio(Duration.zero, const Duration(seconds: 60), 10),
        1);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 30), const Duration(seconds: 60), 10),
        6);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 59), const Duration(seconds: 60), 10),
        10);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 60), const Duration(seconds: 60), 10),
        10);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 120), const Duration(seconds: 60), 10),
        10);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 10), Duration.zero, 10),
        0);
    expect(
        versetEstimeAudio(
            const Duration(seconds: 10), const Duration(seconds: 60), 0),
        0);
  });

  test('Audio : durée estimée depuis le nombre de versets', () {
    expect(dureeEstimeeAudio(0), Duration.zero);
    expect(dureeEstimeeAudio(6), const Duration(seconds: 48));
    expect(dureeEstimeeAudio(31), const Duration(seconds: 248));
    expect(kSecondesParVersetAudioPro, 8);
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

  test('Hénoch français : 105 chapitres, 1022 versets, 6 parties', () {
    expect(chapitresEnochFr.length, 105);
    expect(partiesEnochFr.length, 6);
    expect(
        partiesEnochFr.map((p) => [p.debut, p.fin]).toList(),
        [
          [1, 5],
          [6, 36],
          [37, 71],
          [72, 82],
          [83, 90],
          [91, 105],
        ]);
    var total = 0;
    for (final chapitre in chapitresEnochFr) {
      total += chapitre.versets.length;
      expect(chapitre.titre, isNotEmpty);
      expect(chapitre.versets, isNotEmpty);
      for (final verset in chapitre.versets) {
        expect(verset.trim(), isNotEmpty);
      }
    }
    expect(total, 1022);
  });

  test('Hénoch français : versets repères et cas particuliers', () {
    expect(chapitresEnochFr[0].titre, 'Prédiction du jugement dernier');
    expect(chapitresEnochFr[0].versets[0],
        startsWith('Parole de bénédiction'));
    expect(chapitresEnochFr[24].versets[0], startsWith('Et il me dit'));
    expect(chapitresEnochFr[43].titre,
        'Les étoiles qui se transforment en éclairs');
    expect(chapitresEnochFr[43].versets[0],
        startsWith('Je vis encore'));
    // Ch 74, verset 14 scindé en deux, recollé en un seul.
    expect(chapitresEnochFr[73].versets[13],
        contains('[Car à sa sortie (= au total des jours de cinq ans)'));
    // Ch 90 : 41 versets, ch 91 : 13 versets, v11 entre crochets.
    expect(chapitresEnochFr[89].versets.length, 41);
    expect(chapitresEnochFr[90].versets.length, 13);
    expect(chapitresEnochFr[90].versets[10],
        startsWith('[Alors, les racines'));
    // Ch 103, sans équivalent anglais.
    expect(chapitresEnochFr[102].versets[0],
        startsWith('Mais maintenant, je vous jure'));
  });

  test('Hénoch : correspondance français et anglais', () {
    expect(enochEnVersFr.length, 25);
    expect(enochEnVersFr[0], 1);
    expect(enochEnVersFr[10], 0);
    expect(enochEnVersFr[23], 0);
    expect(enochEnVersFr[24], 104);
    expect(enochFrVersEn.length, 105);
    expect(enochFrVersEn[0], 0);
    expect(enochFrVersEn[100], 22);
    expect(enochFrVersEn[101], 22);
    expect(enochFrVersEn[102], -1);
    expect(enochFrVersEn[103], 24);
    expect(enochFrVersEn[104], 24);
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
    expect(find.text('105 chapitres'), findsOneWidget);
  });

  testWidgets('Hénoch français : 6 parties puis chapitres puis lecture',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Hénoch'));
    await tester.pumpAndSettle();
    expect(find.text('1, Introduction'), findsOneWidget);
    expect(find.text('6, Livre de l\u2019exhortation et de la malédiction'),
        findsOneWidget);
    await tester.tap(find.text('1, Introduction'));
    await tester.pumpAndSettle();
    expect(find.text('5'), findsOneWidget);
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('Hénoch 1'), findsOneWidget);
    expect(find.text('Écouter'), findsOneWidget);
    expect(find.text('Lire en anglais'), findsOneWidget);
    expect(find.text('Télécharger'), findsNothing);
    expect(
        find.textContaining('Parole de bénédiction',
            findRichText: true),
        findsOneWidget);
  });

  testWidgets('Hénoch anglais : 5 livres puis chapitres puis lecture',
      (tester) async {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    await _ouvrirBible(tester, lang: 'en');
    expect(find.text('Enoch'), findsOneWidget);
    expect(find.text('5 books, 25 chapters'), findsOneWidget);
    await tester.tap(find.text('Enoch'));
    await tester.pumpAndSettle();
    expect(find.text('1, The Watchers'), findsOneWidget);
    expect(find.text('5, Epistle of Enoch'), findsOneWidget);
    expect(find.text('No English translation'), findsOneWidget);
    await tester.tap(find.text('1, The Watchers'));
    await tester.pumpAndSettle();
    expect(find.text('7'), findsOneWidget);
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('The Watchers 1'), findsOneWidget);
    expect(find.text('Read in French'), findsOneWidget);
    expect(find.text('Download'), findsNothing);
    expect(
        find.textContaining('The words of the blessing of Enoch',
            findRichText: true),
        findsOneWidget);
  });

  testWidgets('Hénoch : bascule français vers anglais au chapitre 1',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Hénoch'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('1, Introduction'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('Hénoch 1'), findsOneWidget);
    await tester.tap(find.text('Lire en anglais'));
    await tester.pumpAndSettle();
    expect(find.text('The Watchers 1'), findsOneWidget);
    expect(find.text('Lire en français'), findsOneWidget);
  });

  testWidgets('Hénoch : bascule anglais vers français au chapitre 1',
      (tester) async {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    await _ouvrirBible(tester, lang: 'en');
    await tester.tap(find.text('Enoch'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('1, The Watchers'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('1'));
    await tester.pumpAndSettle();
    expect(find.text('The Watchers 1'), findsOneWidget);
    await tester.tap(find.text('Read in French'));
    await tester.pumpAndSettle();
    expect(find.text('Enoch 1'), findsOneWidget);
    expect(find.text('Read in English'), findsOneWidget);
  });

  testWidgets('Hénoch : chapitre 103 sans équivalent anglais',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Hénoch'));
    await tester.pumpAndSettle();
    await tester.tap(find.text(
        '6, Livre de l\u2019exhortation et de la malédiction'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('103'));
    await tester.pumpAndSettle();
    expect(find.text('Hénoch 103'), findsOneWidget);
    await tester.tap(find.text('Lire en anglais'));
    await tester.pump();
    expect(find.text('Sans équivalent en anglais.'), findsOneWidget);
  });

  testWidgets('Hénoch français : chapitres sans traduction en bas de liste',
      (tester) async {
    tester.view.physicalSize = const Size(800, 1400);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await _ouvrirBible(tester);
    await tester.tap(find.text('Hénoch'));
    await tester.pumpAndSettle();
    expect(find.text('Sans traduction française'), findsNWidgets(2));
    expect(find.text('Birth of Noah'), findsOneWidget);
    expect(find.text('Wisdom of Enoch'), findsOneWidget);
    await tester.tap(find.text('Birth of Noah'));
    await tester.pumpAndSettle();
    expect(find.text('The Book of Noah 1'), findsOneWidget);
    expect(find.text('Lire en français'), findsOneWidget);
    await tester.tap(find.text('Lire en français'));
    await tester.pump();
    expect(find.text('Sans équivalent en français.'), findsOneWidget);
  });

  testWidgets('Hénoch : chapitre français sans équivalent anglais',
      (tester) async {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    tester.view.physicalSize = const Size(800, 1400);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await _ouvrirBible(tester, lang: 'en');
    await tester.tap(find.text('Enoch'));
    await tester.pumpAndSettle();
    expect(find.text('No English translation'), findsOneWidget);
    await tester.tap(
        find.textContaining('Nouvelles objections des pécheurs'));
    await tester.pumpAndSettle();
    expect(find.text('Enoch 103'), findsOneWidget);
    await tester.tap(find.text('Read in English'));
    await tester.pump();
    expect(find.text('No English equivalent.'), findsOneWidget);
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
