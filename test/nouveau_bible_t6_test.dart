// Tests de la tranche T6, nouvelle Bible, 26 nov. 2026.
// Les livres et versets ci-dessous sont des données de test,
// jamais le vrai texte de la Bible : 66 livres nommés
// « Livre test N », chapitre 1 du livre 1 avec deux versets
// de test, un chapitre partout ailleurs.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/nouveau/modeles_bible.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';

class _FauxServiceBible implements ServiceBible {
  _FauxServiceBible({this.avecReprise = false});
  final bool avecReprise;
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
      void Function(Duration position, Duration duree)?
          onProgression,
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
  Future<void> partager(String texte) async {
    partages.add(texte);
  }

  @override
  Future<BibleVerseRef?> reprise(String lang) async =>
      avecReprise ? const BibleVerseRef(0, 1, 1, 'Verset de test un') : null;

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

Future<void> _ouvrirBible(WidgetTester tester, {ServiceBible? service}) async {
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: PageBibleNouvelle(service: service ?? _FauxServiceBible()),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  test('T6 : structure des testaments, 39 et 27 livres', () {
    expect(indicesTestament(true).length, 39);
    expect(indicesTestament(false).length, 27);
    expect(indicesTestament(true).first, 0);
    expect(indicesTestament(true).last, 38);
    expect(indicesTestament(false).first, 39);
    expect(indicesTestament(false).last, 65);
    expect(estAncienTestament(38), isTrue);
    expect(estAncienTestament(39), isFalse);
  });

  testWidgets('T6 : accueil sans liste avant un toucher', (tester) async {
    await _ouvrirBible(tester);
    expect(find.text('Bible'), findsOneWidget);
    expect(find.text('Version Louis Segond 1910'), findsOneWidget);
    // Sélecteurs à la place des onglets Ancien et Nouveau Testament.
    expect(find.text('Ancien Testament'), findsNothing);
    expect(find.text('Nouveau Testament'), findsNothing);
    expect(find.text('Livre'), findsOneWidget);
    expect(find.text('Chapitre'), findsOneWidget);
    expect(find.text('Livre test 1'), findsOneWidget);
    expect(find.text('Livre test 2'), findsNothing);
    expect(find.text('Verset du jour'), findsNothing);
    for (final tuile in [
      'Recherche',
      'Dictionnaire',
      'Favoris',
      'Plan de lecture',
      'Réglages',
    ]) {
      expect(find.text(tuile), findsOneWidget);
    }
  });

  testWidgets('T6 : sélecteurs accueil, livre puis chapitre',
      (tester) async {
    await _ouvrirBible(tester);
    // Livre : feuille des 66 livres, choix d'un livre du
    // Nouveau Testament, l'accueil reste affiché, les tuiles
    // suivent le testament choisi.
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    expect(find.byIcon(Icons.check), findsOneWidget);
    // Défilement jusqu'au livre 40, par petits pas.
    for (var i = 0;
        i < 12 && find.text('Livre test 40').evaluate().isEmpty;
        i++) {
      await tester.drag(find.byType(ListView).last, const Offset(0, -300));
      await tester.pumpAndSettle();
    }
    await tester.tap(find.text('Livre test 40'));
    await tester.pumpAndSettle();
    expect(find.text('Bible'), findsOneWidget);
    expect(find.text('Livre test 40'), findsWidgets);
    expect(find.text('Livre test 1'), findsNothing);
    // Seul le livre choisi s'affiche, les autres du même
    // testament et les autres catégories sont masqués.
    expect(find.text('Livre test 41'), findsNothing);
    expect(find.text('Évangiles'), findsOneWidget);
    expect(find.text('Actes'), findsNothing);
    // Chapitre : choix ouvre la lecture.
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    expect(find.text('Chapitre 1'), findsOneWidget);
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('verset_1')), findsOneWidget);
  });

  testWidgets('Accueil : choix du livre reste sur place, chapitre repart à 1',
      (tester) async {
    await _ouvrirBible(tester);
    // Chapitre 2 d'abord, par le sélecteur Chapitre.
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 2'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    // Retour à l'accueil.
    await tester.tap(find.ancestor(
        of: find.byIcon(LucideIcons.chevronLeft),
        matching: find.byType(IconButton)));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1'), findsOneWidget);
    // Choisir un autre livre reste sur l'accueil.
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre test 2'));
    await tester.pumpAndSettle();
    expect(find.text('Bible'), findsOneWidget);
    expect(find.text('Livre test 2'), findsWidgets);
    // Le chapitre est reparti à 1 : la feuille Chapitre
    // coche le chapitre 1.
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    expect(find.text('Chapitre 1'), findsOneWidget);
    expect(find.byIcon(Icons.check), findsOneWidget);
  });

  testWidgets('Accueil : choix du livre ne montre que ce livre',
      (tester) async {
    await _ouvrirBible(tester);
    // Livre 2, groupe La Loi : seul ce livre s'affiche.
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre test 2'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 2'), findsWidgets);
    expect(find.text('La Loi'), findsOneWidget);
    expect(find.text('Livre test 1'), findsNothing);
    expect(find.text('Livre test 3'), findsNothing);
    expect(find.text('Livres historiques'), findsNothing);
    // Livre 6, groupe Livres historiques : la catégorie suit.
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Livre test 6'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre test 6'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 6'), findsWidgets);
    expect(find.text('Livres historiques'), findsOneWidget);
    expect(find.text('La Loi'), findsNothing);
    expect(find.text('Livre test 2'), findsNothing);
    expect(find.text('Livre test 7'), findsNothing);
  });

  testWidgets('T6 : verset sélectionné, barre d’actions', (tester) async {
    final service = _FauxServiceBible();
    await _ouvrirBible(tester, service: service);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const ValueKey('verset_1')));
    await tester.pumpAndSettle();
    for (final action in [
      'Surligner',
      // Lot 5, 11 déc. 2026 : note privée sur le compte.
      'Ajouter une note',
      'Étiquette',
      'Lien',
      'Partager',
      'Favori',
    ]) {
      expect(find.text(action), findsOneWidget);
    }
    expect(find.text('Écouter'), findsWidgets);
    await tester.tap(find.text('Surligner'));
    await tester.pumpAndSettle();
    expect(service.surlignageBascule, isTrue);
    await tester.tap(find.text('Partager'));
    await tester.pumpAndSettle();
    expect(service.partages, hasLength(1));
    expect(service.partages.first, contains('Livre test 1 1:1'));
  });

  testWidgets('T6 : recherche, dictionnaire, favoris', (tester) async {
    // Serveur simulé en erreur : la vue Dictionnaire ne doit
    // jamais appeler le vrai serveur dans ce test.
    SharedPreferences.setMockInitialValues({});
    api = ApiClient(
      client: MockClient(
        (request) async => http.Response('erreur', 500),
      ),
    );
    addTearDown(() => api = ApiClient());
    await _ouvrirBible(tester);
    await tester.tap(find.text('Recherche'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), 'test');
    // Lot 11 : recherche différée de 350 ms.
    await tester.pump(const Duration(milliseconds: 400));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1:1'), findsOneWidget);
    await tester.tap(find.byIcon(LucideIcons.chevronLeft));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Dictionnaire'));
    await tester.pumpAndSettle();
    expect(find.text('Définition de test.'), findsNothing);
    await tester.tap(find.byIcon(LucideIcons.chevronLeft));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Favoris'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1:1'), findsOneWidget);
  });

  testWidgets(
      'T6 : dictionnaire servi par le serveur, repli local hors ligne',
      (tester) async {
    // Serveur en erreur : la vue montre le repli local, 116 mots
    // fusionnés et 103 personnages, sans appeler le vrai serveur.
    SharedPreferences.setMockInitialValues({});
    api = ApiClient(
      client: MockClient(
        (request) async => http.Response('erreur', 500),
      ),
    );
    addTearDown(() => api = ApiClient());
    // Surface haute : les cartes sous la barre de synchro et les
    // trois étapes sont construites sans défilement.
    tester.view.physicalSize = const Size(800, 3000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await _ouvrirBible(tester);
    await tester.tap(find.text('Dictionnaire'));
    await tester.pumpAndSettle();
    expect(find.text('Synchroniser'), findsOneWidget);
    expect(
      find.text('Jamais synchronisé. Le repli local est affiché.'),
      findsOneWidget,
    );
    expect(find.text('Dictionnaire (116)'), findsOneWidget);
    expect(find.text('Personnages (103)'), findsOneWidget);
    expect(find.text('Comment la nouveauté arrive chez les membres'),
        findsOneWidget);
    await tester.enterText(find.byType(TextField), 'paix');
    await tester.pumpAndSettle();
    expect(find.text('Paix'), findsOneWidget);
    expect(find.text('Grâce'), findsNothing);
    await tester.enterText(find.byType(TextField), '');
    await tester.pumpAndSettle();
    await tester.tap(find.text('Personnages (103)'));
    await tester.pumpAndSettle();
    expect(find.text('Noé'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'noe');
    await tester.pumpAndSettle();
    expect(find.text('Noé'), findsOneWidget);
    expect(find.text('Ruth'), findsNothing);
    await tester.tap(find.text('Noé'));
    await tester.pumpAndSettle();
    expect(find.text('Résumé'), findsOneWidget);
    for (var i = 0;
        i < 10 && find.text('Leçon principale').evaluate().isEmpty;
        i++) {
      await tester.drag(find.byType(ListView).last, const Offset(0, -1000));
      await tester.pumpAndSettle();
    }
    expect(find.text('Leçon principale'), findsOneWidget);
  });

  testWidgets('T6 : plan de lecture 365 jours et badges', (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Plan de lecture'));
    await tester.pumpAndSettle();
    expect(find.text('Plan de lecture'), findsWidgets);
    expect(find.text('Toute la Bible en 365 jours'), findsOneWidget);
    expect(find.text('0 / 365 jours lus'), findsOneWidget);
    expect(find.text('7 jours'), findsOneWidget);
    expect(find.text('jours_7'), findsNothing);
    expect(find.text('Jour 1'), findsOneWidget);
    await tester.tap(find.text('Marquer lu').first);
    await tester.pumpAndSettle();
    expect(find.text('1 / 365 jours lus'), findsOneWidget);
  });

  testWidgets('T6 : reprise de lecture et réglages', (tester) async {
    await _ouvrirBible(tester, service: _FauxServiceBible(avecReprise: true));
    expect(find.text('Reprendre la lecture'), findsOneWidget);
    expect(find.text('Chapitre 1 sur 2 · Dernier chapitre lu'), findsOneWidget);
    expect(find.text('Continuer, chapitre 2'), findsOneWidget);
    expect(find.text('Chapitres'), findsOneWidget);
    // Deux « 1 » : pastille Favoris et valeur du sélecteur Chapitre.
    expect(find.text('1'), findsWidgets);
    await tester.tap(find.text('Continuer, chapitre 2'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    expect(find.byKey(const ValueKey('verset_1')), findsOneWidget);
    // Retour en-tête (IconButton), pas le Précédent de navigation, 6 déc. 2026.
    await tester.tap(find.ancestor(
        of: find.byIcon(LucideIcons.chevronLeft),
        matching: find.byType(IconButton)));
    await tester.pumpAndSettle();
    await tester.drag(find.byType(ListView), const Offset(0, -400));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Réglages'));
    await tester.pumpAndSettle();
    expect(find.text('Version Louis Segond 1910'), findsWidgets);
    expect(find.text('Taille du texte : 16'), findsOneWidget);
    expect(find.byType(Slider), findsOneWidget);
  });

  testWidgets('T6 : sans reprise, pas de tuile reprendre', (tester) async {
    await _ouvrirBible(tester);
    expect(find.text('Reprendre la lecture'), findsNothing);
  });

  testWidgets('T6 : tuile Chapitres du livre repris', (tester) async {
    await _ouvrirBible(tester, service: _FauxServiceBible(avecReprise: true));
    await tester.drag(find.byType(ListView), const Offset(0, -400));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitres'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1'), findsOneWidget);
    expect(find.text('2'), findsOneWidget);
  });

  testWidgets('Lecture : Précédent et Suivant avec bornes', (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1'), findsOneWidget);
    expect(find.text('Chapitre 1 sur 2'), findsOneWidget);
    // Précédent désactivé au premier chapitre : rien ne change.
    await tester.tap(find.text('Précédent'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1'), findsOneWidget);
    await tester.tap(find.text('Suivant'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    expect(find.text('Chapitre 2 sur 2'), findsOneWidget);
    // Suivant désactivé au dernier chapitre : rien ne change.
    await tester.tap(find.text('Suivant'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    await tester.tap(find.text('Précédent'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1'), findsOneWidget);
  });

  testWidgets('Lecture : un seul bouton Écouter, choix automatique de la source',
      (tester) async {
    final service = _FauxServiceBible();
    await _ouvrirBible(tester, service: service);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    // Plus de sélecteur Audio pro et Voix du téléphone.
    expect(find.text('Audio pro'), findsNothing);
    expect(find.text('Voix du téléphone'), findsNothing);
    // Par défaut, Écouter passe par l'audio pro.
    await tester.tap(find.text('Écouter'));
    await tester.pumpAndSettle();
    expect(service.appelsAudioPro, 1);
    expect(service.ecouteVoixAppelee, isFalse);
    expect(find.text('Arrêter'), findsOneWidget);
    await tester.tap(find.text('Arrêter'));
    await tester.pumpAndSettle();
    // Audio pro indisponible : la voix prend le relais seule.
    service.audioProOk = false;
    await tester.tap(find.text('Écouter'));
    await tester.pumpAndSettle();
    expect(service.appelsAudioPro, 2);
    expect(service.ecouteVoixAppelee, isTrue);
  });

  testWidgets('Lecture : enchaînement avance et garde Arrêter',
      (tester) async {
    final service = _FauxServiceBible()..terminerAudioPro = true;
    await _ouvrirBible(tester, service: service);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Écouter'));
    await tester.pumpAndSettle();
    // Chaîne : chapitre 2 ouvert, lecture toujours en cours.
    expect(find.text('Livre test 1 2'), findsOneWidget);
    expect(find.text('Chapitre 2 sur 2'), findsOneWidget);
    expect(find.text('Arrêter'), findsOneWidget);
    expect(find.text('Écouter'), findsNothing);
    expect(service.appelsAudioPro, 2);
  });

  testWidgets('Lecture : sélecteurs Livre et Chapitre visibles',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 1'), findsOneWidget);
    // Libellés des deux sélecteurs, valeurs en cours.
    expect(find.text('Livre'), findsOneWidget);
    expect(find.text('Chapitre'), findsOneWidget);
    expect(find.text('Livre test 1'), findsWidgets);
  });

  testWidgets('Lecture : sélecteur Livre, 66 livres en liste défilante',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    // Feuille : coche sur le livre en cours, 66 livres.
    expect(find.byIcon(Icons.check), findsOneWidget);
    final listeFeuille =
        tester.widgetList<ListView>(find.byType(ListView)).last;
    expect(
        (listeFeuille.childrenDelegate as SliverChildBuilderDelegate)
            .childCount,
        66);
    // Défilement jusqu'au dernier livre, par petits pas.
    for (var i = 0;
        i < 12 && find.text('Livre test 66').evaluate().isEmpty;
        i++) {
      await tester.drag(find.byType(ListView).last, const Offset(0, -300));
      await tester.pumpAndSettle();
    }
    expect(find.text('Livre test 66'), findsOneWidget);
  });

  testWidgets('Lecture : sélecteur Livre, choix repart au chapitre 1',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    // Chapitre 2 d'abord, pour vérifier le retour au chapitre 1.
    await tester.tap(find.text('Suivant'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    await tester.tap(find.text('Livre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Livre test 2'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 2 1'), findsOneWidget);
    expect(find.text('Chapitre 1 sur 1'), findsOneWidget);
  });

  testWidgets('Lecture : sélecteur Chapitre, choix met à jour le titre',
      (tester) async {
    await _ouvrirBible(tester);
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre 1'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chapitre'));
    await tester.pumpAndSettle();
    expect(find.text('Chapitre 1'), findsOneWidget);
    expect(find.text('Chapitre 2'), findsOneWidget);
    expect(find.byIcon(Icons.check), findsOneWidget);
    await tester.tap(find.text('Chapitre 2'));
    await tester.pumpAndSettle();
    expect(find.text('Livre test 1 2'), findsOneWidget);
    expect(find.text('Chapitre 2 sur 2'), findsOneWidget);
  });
}
