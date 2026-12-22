// Tests Versets à mémoriser par sujet, modèle Bible Promise, 5 déc. 2026.
// Données : 106 sujets, 324 versets, 9 sections, textes exacts Louis
// Segond 1910 et King James, vérifiés contre assets/bible.json.
// Premières lettres retiré partout, comme Trois temps pour apprendre.
// Le faux service reprend le contrat de la tranche T6.
import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/donnees_versets_sujets.dart';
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
  group('Données versets par sujet', () {
    test('106 sujets, 324 versets, 9 sections, chaque sujet une seule fois',
        () {
      expect(sujetsVersets.length, 106);
      expect(tousVersetsMemoriser.length, 324);
      expect(sectionsVersets.length, 9);
      expect(
          sectionsVersets.map((s) => s.sujets.length).toList(),
          [4, 9, 10, 9, 17, 17, 19, 11, 10]);
      final dansSections = [
        for (final section in sectionsVersets) ...section.sujets,
      ];
      expect(dansSections.length, 106);
      expect(dansSections.toSet().length, 106);
      expect(dansSections.toSet(), sujetsVersets.toSet());
      expect(tousVersetsMemoriser.toSet().length, 324);
      expect(
          tousVersetsMemoriser.map((v) => v.reference).toSet().length, 324);
    });

    test('chaque sujet a 3 versets, sauf Foi, Paix, Prière, Repentance',
        () {
      for (final sujet in sujetsVersets) {
        final attendu = sujet.nomFr == 'Prière'
            ? 6
            : ['Foi', 'Paix', 'Repentance'].contains(sujet.nomFr)
                ? 4
                : 3;
        expect(sujet.versets.length, attendu, reason: sujet.nomFr);
      }
    });

    test('chaque texte est le texte exact de assets/bible.json', () {
      final bible = jsonDecode(
              File('assets/bible.json').readAsStringSync())
          as Map<String, dynamic>;
      final livresFr = bible['fr']['books'] as List;
      final livresEn = bible['en']['books'] as List;

      String livreJson(String affiche) {
        if (affiche == 'Psaume') return 'Psaumes';
        if (affiche == 'Psalm') return 'Psalms';
        return affiche;
      }

      Map<String, dynamic>? trouverLivre(List livres, String nom) {
        for (final livre in livres) {
          if ((livre as Map)['name'] == nom) {
            return livre as Map<String, dynamic>;
          }
        }
        return null;
      }

      String texteAttendu(List livres, String reference) {
        final parties = RegExp(r'^(.+) (\d+):(\d+)(?:-(\d+))?$')
            .firstMatch(reference);
        expect(parties, isNotNull, reason: reference);
        final livre = trouverLivre(livres, livreJson(parties!.group(1)!));
        expect(livre, isNotNull, reason: reference);
        final chapitres = livre!['chapters'] as List;
        final versets = chapitres[int.parse(parties.group(2)!) - 1] as List;
        final debut = int.parse(parties.group(3)!);
        final fin = parties.group(4) == null
            ? null
            : int.parse(parties.group(4)!);
        if (fin == null) return versets[debut - 1] as String;
        return versets.sublist(debut - 1, fin).join(' ');
      }

      for (final sujet in sujetsVersets) {
        for (final verset in sujet.versets) {
          expect(verset.reference, isNotEmpty);
          expect(verset.texte, isNotEmpty);
          expect(verset.referenceEn, isNotEmpty);
          expect(verset.texteEn, isNotEmpty);
          expect(texteAttendu(livresFr, verset.reference), verset.texte,
              reason: verset.reference);
          expect(texteAttendu(livresEn, verset.referenceEn), verset.texteEn,
              reason: verset.referenceEn);
        }
      }
    });

    test('chaque verset a un index global unique sur 324', () {
      for (final sujet in sujetsVersets) {
        for (final verset in sujet.versets) {
          expect(tousVersetsMemoriser.indexOf(verset), greaterThanOrEqualTo(0),
              reason: verset.reference);
        }
      }
    });
  });

  group('Code, sans Premières lettres ni Trois temps', () {
    test('page_bible.dart ne contient plus les aides retirées', () {
      final source =
          File('lib/nouveau/page_bible.dart').readAsStringSync();
      expect(source, isNot(contains('Premières lettres')));
      expect(source, isNot(contains('Trois temps pour apprendre')));
      expect(source, isNot(contains('themesVersetsMemoriser')));
      expect(source, contains('Masquer et réciter'));
      expect(source, contains('Je le connais'));
    });

    test('les données ne contiennent pas les textes retirés', () {
      final source = File('lib/nouveau/donnees_versets_sujets.dart')
          .readAsStringSync();
      expect(source, isNot(contains('Premières lettres')));
      expect(source, isNot(contains('Trois temps pour apprendre')));
      expect(
          File('lib/nouveau/donnees_versets_memoriser.dart').existsSync(),
          isFalse);
    });
  });

  group('Page Bible, Versets à mémoriser', () {
    testWidgets('verset du jour, progression sur 324 et masquage',
        (tester) async {
      await _monter(tester);
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      expect(find.textContaining('Verset du jour'), findsOneWidget);
      expect(find.text('0 sur 324 versets sus'), findsOneWidget);
      expect(
          find.text('106 sujets · 324 versets, de Genèse à Apocalypse'),
          findsOneWidget);
      expect(find.text('Masquer et réciter'), findsWidgets);
      await tester.tap(find.text('Masquer et réciter').first);
      await tester.pump();
      expect(find.text('Révéler le texte'), findsWidgets);
    });

    testWidgets('sujets en 9 sections, ordre alphabétique dans la section',
        (tester) async {
      await _monter(tester);
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(
          tester, find.text('Dieu, la création et la chute'));
      expect(find.text('Dieu, la création et la chute'), findsOneWidget);
      expect(find.text('Genèse'), findsOneWidget);
      final ordre = ['Anges', 'Chute', 'Création', 'Nature de Dieu'];
      var precedent = -1.0;
      for (final nom in ordre) {
        final y = tester.getTopLeft(find.text(nom).first).dy;
        expect(y, greaterThan(precedent), reason: nom);
        precedent = y;
      }
      await _defilerJusqua(
          tester, find.text('Combat, jugement et nouvelle création'),
          derniereListe: true);
      expect(find.text('Combat, jugement et nouvelle création'),
          findsOneWidget);
      expect(find.text('Apocalypse'), findsOneWidget);
    });

    testWidgets('toucher un sujet ouvre ses versets, sans Premières lettres',
        (tester) async {
      await _monter(tester);
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Amour'));
      await tester.tap(find.text('Amour').first);
      await tester.pumpAndSettle();
      expect(find.text('1 Jean 4:19'), findsOneWidget);
      expect(find.text('Jean 13:34'), findsOneWidget);
      expect(find.text('1 Corinthiens 13:4'), findsOneWidget);
      expect(find.text('Premières lettres'), findsNothing);
      expect(find.text('Masquer et réciter'), findsWidgets);
      expect(find.text('Je le connais'), findsWidgets);
    });

    testWidgets('Je le connais persiste en local sur 324',
        (tester) async {
      await _monter(tester);
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Amour'));
      await tester.tap(find.text('Amour').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Je le connais').first);
      await tester.pumpAndSettle();
      expect(find.text('Marquer à revoir'), findsWidgets);
      await tester.tap(find.byType(IconButton).first);
      await tester.pumpAndSettle();
      expect(find.text('1 sur 324 versets sus'), findsOneWidget);
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.getStringList('nouveau_bible_versets_sus'), isNotEmpty);
    });

    testWidgets('recherche par référence ne garde que le sujet',
        (tester) async {
      await _monter(tester);
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.enterText(
          find.byType(TextField).first, 'psaume 23:1');
      await tester.pumpAndSettle();
      tester.testTextInput.closeConnection();
      await tester.pumpAndSettle();
      await tester.ensureVisible(
          find.text('Confiance', skipOffstage: false));
      await tester.pumpAndSettle();
      expect(find.text('Confiance'), findsOneWidget);
      expect(find.text('Amour'), findsNothing);
      expect(find.text('Dieu, la création et la chute'), findsNothing);
    });

    testWidgets('en anglais, King James et ordre alphabétique anglais',
        (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await _monter(tester);
      await tester.ensureVisible(find.text('Verses to memorize').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Verses to memorize').first);
      await tester.pumpAndSettle();
      expect(find.textContaining('Verse of the day'), findsOneWidget);
      expect(find.text('0 of 324 verses known'), findsOneWidget);
      await _defilerJusqua(tester, find.text('God, creation and the fall'));
      final ordre = ['Angels', 'Creation', 'Nature of God', 'The Fall'];
      var precedent = -1.0;
      for (final nom in ordre) {
        final y = tester.getTopLeft(find.text(nom).first).dy;
        expect(y, greaterThan(precedent), reason: nom);
        precedent = y;
      }
      await _defilerJusqua(tester, find.text('Faith'));
      await tester.tap(find.text('Faith').first);
      await tester.pumpAndSettle();
      expect(find.textContaining('For God so loved the world'),
          findsOneWidget);
    });

    testWidgets('mode noir, Je le connais lisible sur la carte sombre',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(MaterialApp(
        theme: ThemeData.dark(),
        home: Scaffold(body: PageBibleNouvelle(service: _FauxServiceBible())),
      ));
      await tester.pumpAndSettle();
      await tester.ensureVisible(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Versets à mémoriser').first);
      await tester.pumpAndSettle();
      await _defilerJusqua(tester, find.text('Amour'));
      await tester.tap(find.text('Amour').first);
      await tester.pumpAndSettle();
      final bouton = tester.widget<OutlinedButton>(find
          .widgetWithText(OutlinedButton, 'Je le connais')
          .first);
      final avant =
          bouton.style!.foregroundColor!.resolve(<WidgetState>{})!;
      expect(avant.computeLuminance(), greaterThan(0.5));
      final bord = bouton.style!.side!.resolve(<WidgetState>{})!;
      expect(bord.color, const Color(0xFF24384E));
    });
  });
}
