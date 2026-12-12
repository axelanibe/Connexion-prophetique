// Tests du lot 5, notes personnelles sur les versets,
// 11 déc. 2026. Données de test seulement, jamais le vrai
// texte de la Bible. Le service des notes est simulé en
// mémoire, aucun appel serveur.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/notes_bible.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';

class _FauxServiceNotes implements ServiceNotesBible {
  _FauxServiceNotes({this.connecte = true, List<NoteBible>? notes})
      : notes = [...?notes];
  @override
  final bool connecte;
  final List<NoteBible> notes;
  int _seq = 100;

  @override
  Future<List<NoteBible>> mesNotes() async => List.of(notes);

  @override
  Future<NoteBible> enregistrer({
    required int livre,
    required int chapitre,
    required int verset,
    required String langue,
    required String texte,
  }) async {
    final i = notes.indexWhere((n) =>
        n.livre == livre &&
        n.chapitre == chapitre &&
        n.verset == verset &&
        n.langue == langue);
    final note = NoteBible(
      id: i >= 0 ? notes[i].id : 'note-${_seq++}',
      livre: livre,
      chapitre: chapitre,
      verset: verset,
      langue: langue,
      texte: texte,
      modifieLe: DateTime.now(),
    );
    if (i >= 0) {
      notes[i] = note;
    } else {
      notes.add(note);
    }
    return note;
  }

  @override
  Future<NoteBible> modifier(String id, String texte) async {
    final i = notes.indexWhere((n) => n.id == id);
    final ancienne = notes[i];
    final note = NoteBible(
      id: id,
      livre: ancienne.livre,
      chapitre: ancienne.chapitre,
      verset: ancienne.verset,
      langue: ancienne.langue,
      texte: texte,
      modifieLe: DateTime.now(),
    );
    notes[i] = note;
    return note;
  }

  @override
  Future<void> supprimer(String id) async {
    notes.removeWhere((n) => n.id == id);
  }
}

class _FauxServiceBible implements ServiceBible {
  final partages = <String>[];
  final joursMarques = <int>{};
  bool favoriBascule = false;
  bool surlignageBascule = false;
  String? noteEnregistree;
  // Lecture audio, 6 déc. 2026 : suivi de l'enchaînement.
  bool audioProOk = true;
  bool terminerAudioPro = false;
  int appelsAudioPro = 0;
  bool ecouteVoixAppelee = false;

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
  List<BibleHit> rechercher(String lang, String requete) {
    if (requete.trim().isEmpty) return [];
    return [
      const BibleHit(0, 1, 1, 'Verset de test un'),
    ];
  }

  @override
  Future<List<BibleVerseRef>> favoris(String lang) async => [
        const BibleVerseRef(0, 1, 1, 'Verset de test un'),
      ];

  @override
  Future<bool> estFavori(String lang, BibleVerseRef ref) async => false;

  @override
  Future<void> basculerFavori(String lang, BibleVerseRef ref) async {
    favoriBascule = true;
  }

  @override
  Future<bool> estSurligne(String lang, BibleVerseRef ref) async => false;

  @override
  Future<void> basculerSurlignage(String lang, BibleVerseRef ref) async {
    surlignageBascule = true;
  }

  @override
  Future<String?> note(String lang, BibleVerseRef ref) async => null;

  @override
  Future<void> enregistrerNote(
      String lang, BibleVerseRef ref, String note) async {
    noteEnregistree = note;
  }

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
  Future<List<LittreEntry>> definir(String mot) async => [
        const LittreEntry(
          word: 'TEST',
          nature: 's. m.',
          definitions: ['Définition de test.'],
        ),
      ];

  @override
  Future<bool> ecouterVerset(String lang, BibleVerseRef ref) async => true;

  @override
  Future<bool> ecouterChapitre(String lang, int livre, int chapitre,
      {void Function(int verset)? onVersetLu, int depuisVerset = 1}) async {
    ecouteVoixAppelee = true;
    return true;
  }

  @override
  Future<bool> ecouterChapitreAudio(String lang, int livre, int chapitre,
      {void Function()? onTermine,
      void Function(Duration position, Duration duree)? onProgression,
      void Function(Duration position, Duration tampon, Duration duree)?
          onTampon,
      void Function()? onTamponEpuise,
      int? totalVersets}) async {
    appelsAudioPro++;
    if (terminerAudioPro && appelsAudioPro == 1) onTermine?.call();
    return audioProOk;
  }

  @override
  Future<bool> ecouterTextes(String lang, List<String> textes,
          {void Function(int verset)? onVersetLu}) async =>
      true;

  @override
  Future<bool> chapitreTelecharge(String lang, int livre, int chapitre) async =>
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
  Future<void> partager(String texte) async {
    partages.add(texte);
  }

  @override
  Future<BibleVerseRef?> reprise(String lang) async => null;

  @override
  Future<void> enregistrerReprise(String lang, BibleVerseRef ref) async {}

  @override
  Future<Set<int>> joursLusPlan() async => joursMarques;

  @override
  Future<void> basculerJourPlan(int jour) async {
    if (joursMarques.contains(jour)) {
      joursMarques.remove(jour);
    } else {
      joursMarques.add(jour);
    }
  }
}

Future<void> _ouvrirBible(
  WidgetTester tester, {
  required _FauxServiceNotes notes,
  bool sombre = false,
  int? livreInitial,
  int? chapitreInitial,
}) async {
  SharedPreferences.setMockInitialValues({});
  tester.view.physicalSize = const Size(900, 1800);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    MaterialApp(
      theme: sombre ? ThemeData.dark() : ThemeData.light(),
      home: Scaffold(
        body: PageBibleNouvelle(
          service: _FauxServiceBible(),
          serviceNotes: notes,
          livreInitial: livreInitial,
          chapitreInitial: chapitreInitial,
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

const _noteTest = NoteBible(
  id: 'note-1',
  livre: 0,
  chapitre: 1,
  verset: 2,
  langue: 'fr',
  texte: 'Réflexion privée sur ce verset',
);

void main() {
  group('modèle et recherche', () {
    test('depuisJson : valide seulement, bornes strictes', () {
      final note = NoteBible.depuisJson({
        'id': 'abc',
        'livre': 42,
        'chapitre': 3,
        'verset': 16,
        'langue': 'en',
        'texte': 'My note',
        'cree_le': '2026-12-11T20:00:00.000Z',
        'modifie_le': '2026-12-11T20:05:00.000Z',
      });
      expect(note, isNotNull);
      expect(note!.cleVerset, 'en:42:3:16');
      expect(
          NoteBible.depuisJson({
            'id': 'abc',
            'livre': 66,
            'chapitre': 1,
            'verset': 1,
            'langue': 'fr',
            'texte': 'x',
          }),
          isNull);
      expect(
          NoteBible.depuisJson({
            'id': 'abc',
            'livre': 0,
            'chapitre': 1,
            'verset': 1,
            'langue': 'es',
            'texte': 'x',
          }),
          isNull);
      expect(
          NoteBible.depuisJson({
            'id': 'abc',
            'livre': 0,
            'chapitre': 1,
            'verset': 1,
            'langue': 'fr',
            'texte': '   ',
          }),
          isNull);
    });

    test('filtrerNotesBible : texte et référence, sans accents', () {
      const notes = [
        _noteTest,
        NoteBible(
          id: 'note-2',
          livre: 42,
          chapitre: 3,
          verset: 16,
          langue: 'fr',
          texte: 'Dieu aime le monde',
        ),
      ];
      String nom(NoteBible n) => n.livre == 42 ? 'Jean' : 'Genèse';
      expect(filtrerNotesBible(notes, '', nom), hasLength(2));
      expect(filtrerNotesBible(notes, 'reflexion', nom).single.id, 'note-1');
      expect(filtrerNotesBible(notes, 'genese 1:2', nom).single.id, 'note-1');
      expect(filtrerNotesBible(notes, 'Jean 3:16', nom).single.id, 'note-2');
      expect(filtrerNotesBible(notes, 'introuvable', nom), isEmpty);
    });
  });

  testWidgets('ajouter une note : feuille, verset cité, repère doré',
      (tester) async {
    final notes = _FauxServiceNotes();
    await _ouvrirBible(tester,
        notes: notes, livreInitial: 0, chapitreInitial: 1);
    expect(find.byKey(const ValueKey('repere_note_1')), findsNothing);
    await tester.tap(find.byKey(const ValueKey('verset_1')));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Ajouter une note'));
    await tester.tap(find.text('Ajouter une note'));
    await tester.pumpAndSettle();
    // Verset cité exact selon la langue, mention privée.
    expect(find.text('Verset de test un'), findsWidgets);
    expect(find.textContaining('Livre test 1 1:1 ·'), findsOneWidget);
    expect(find.textContaining('Version Louis Segond 1910'), findsOneWidget);
    expect(find.textContaining('Vos notes sont privées'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'Ma première note');
    await tester.tap(find.text('Enregistrer'));
    await tester.pumpAndSettle();
    expect(notes.notes.single.texte, 'Ma première note');
    expect(notes.notes.single.langue, 'fr');
    expect(find.byKey(const ValueKey('repere_note_1')), findsOneWidget);
    expect(find.text('Ma note'), findsOneWidget);
  });

  testWidgets('Mes notes : recherche, toucher rouvre le verset',
      (tester) async {
    final notes = _FauxServiceNotes(notes: [
      _noteTest,
      const NoteBible(
        id: 'note-2',
        livre: 0,
        chapitre: 1,
        verset: 1,
        langue: 'fr',
        texte: 'Autre réflexion',
      ),
    ]);
    await _ouvrirBible(tester, notes: notes);
    await tester.ensureVisible(find.text('Mes notes'));
    await tester.tap(find.text('Mes notes'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Vos notes sont privées'), findsOneWidget);
    expect(find.text('Réflexion privée sur ce verset'), findsOneWidget);
    expect(find.text('Autre réflexion'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'privée');
    await tester.pumpAndSettle();
    expect(find.text('Réflexion privée sur ce verset'), findsOneWidget);
    expect(find.text('Autre réflexion'), findsNothing);
    await tester.tap(find.text('Réflexion privée sur ce verset'));
    await tester.pumpAndSettle();
    // Lecture rouverte sur le chapitre, verset 2 sélectionné.
    expect(find.byKey(const ValueKey('repere_note_2')), findsOneWidget);
    expect(find.text('Ma note'), findsOneWidget);
  });

  testWidgets('Mes notes : supprimer annulable 5 secondes, lot 8', (tester) async {
    final notes = _FauxServiceNotes(notes: [_noteTest]);
    await _ouvrirBible(tester, notes: notes);
    await tester.ensureVisible(find.text('Mes notes'));
    await tester.tap(find.text('Mes notes'));
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(LucideIcons.trash2));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.text('Note supprimée.'), findsOneWidget);
    await tester.tap(find.text('Annuler'));
    await tester.pumpAndSettle();
    expect(notes.notes, hasLength(1));
    await tester.tap(find.byIcon(LucideIcons.trash2));
    await tester.pump();
    await tester.pump(const Duration(seconds: 6));
    await tester.pumpAndSettle();
    expect(notes.notes, isEmpty);
    expect(find.textContaining('Aucune note pour l’instant'), findsOneWidget);
  });

  testWidgets('modifier depuis Mes notes : feuille préremplie', (tester) async {
    final notes = _FauxServiceNotes(notes: [_noteTest]);
    await _ouvrirBible(tester, notes: notes);
    await tester.ensureVisible(find.text('Mes notes'));
    await tester.tap(find.text('Mes notes'));
    await tester.pumpAndSettle();
    await tester.tap(find.byIcon(LucideIcons.pencil));
    await tester.pumpAndSettle();
    expect(find.text('Ma note'), findsOneWidget);
    expect(find.text('Verset de test deux'), findsWidgets);
    await tester.enterText(find.byType(TextField).last, 'Note modifiée');
    await tester.tap(find.text('Enregistrer'));
    await tester.pumpAndSettle();
    expect(notes.notes.single.texte, 'Note modifiée');
    expect(find.text('Note modifiée'), findsOneWidget);
  });

  testWidgets('hors connexion : message clair, aucune note locale',
      (tester) async {
    final notes = _FauxServiceNotes(connecte: false);
    await _ouvrirBible(tester, notes: notes);
    await tester.ensureVisible(find.text('Mes notes'));
    await tester.tap(find.text('Mes notes'));
    await tester.pumpAndSettle();
    expect(
        find.textContaining('Connectez-vous pour retrouver'), findsOneWidget);
  });

  testWidgets('mode sombre : Mes notes lisible', (tester) async {
    final notes = _FauxServiceNotes(notes: [_noteTest]);
    await _ouvrirBible(tester, notes: notes, sombre: true);
    await tester.ensureVisible(find.text('Mes notes'));
    await tester.tap(find.text('Mes notes'));
    await tester.pumpAndSettle();
    expect(find.text('Réflexion privée sur ce verset'), findsOneWidget);
    expect(find.textContaining('Vos notes sont privées'), findsOneWidget);
  });
}
