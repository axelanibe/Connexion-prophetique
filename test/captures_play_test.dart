// Captures Play Store conformes application actuelle,
// 25 déc. 2026, base main 86f92ad. Vrai logo précaché,
// vraies polices, membre fictif CP-0000, aucune
// information personnelle. Téléphone, tablette 7 pouces,
// tablette 10 pouces. Accueil, Bible, Jeux, Plus,
// Chargement, Carte.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/models.dart';
import 'package:connexion_prophetique/notes_bible.dart';
import 'package:connexion_prophetique/nouveau/chargement_unique.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/lecteur_quiz.dart';
import 'package:connexion_prophetique/nouveau/modeles_profil.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';

Future<void> _polices() async {
  final familles = <String, List<String>>{
    'Plus Jakarta Sans': [
      'assets/fonts/PlusJakartaSans-400.ttf',
      'assets/fonts/PlusJakartaSans-500.ttf',
      'assets/fonts/PlusJakartaSans-600.ttf',
      'assets/fonts/PlusJakartaSans-700.ttf',
      'assets/fonts/PlusJakartaSans-800.ttf',
    ],
    'Public Sans': [
      'assets/fonts/PublicSans-400.ttf',
      'assets/fonts/PublicSans-500.ttf',
      'assets/fonts/PublicSans-600.ttf',
      'assets/fonts/PublicSans-700.ttf',
      'assets/fonts/PublicSans-800.ttf',
    ],
    'Lora': [
      'assets/fonts/Lora-400.ttf',
      'assets/fonts/Lora-500.ttf',
      'assets/fonts/Lora-600.ttf',
      'assets/fonts/Lora-700.ttf',
    ],
    'Outfit': [
      'assets/fonts/Outfit-400.ttf',
      'assets/fonts/Outfit-500.ttf',
      'assets/fonts/Outfit-600.ttf',
      'assets/fonts/Outfit-700.ttf',
      'assets/fonts/Outfit-800.ttf',
    ],
    'Cinzel': [
      'assets/fonts/Cinzel-500.ttf',
      'assets/fonts/Cinzel-600.ttf',
      'assets/fonts/Cinzel-700.ttf',
      'assets/fonts/Cinzel-800.ttf',
    ],
    'JetBrains Mono': ['assets/fonts/JetBrainsMono-800.ttf'],
    'MaterialIcons': ['fonts/MaterialIcons-Regular.otf'],
    'packages/lucide_icons_flutter/Lucide': [
      'packages/lucide_icons_flutter/assets/lucide.ttf',
    ],
  };
  for (final e in familles.entries) {
    final loader = FontLoader(e.key);
    for (final chemin in e.value) {
      loader.addFont(rootBundle.load(chemin));
    }
    await loader.load();
  }
}

/// Thème réel, police par défaut Public Sans pour les
/// textes sans famille explicite. Sur appareil, Roboto
/// système joue ce rôle, absent du harnais de test, où
/// il rendait des rectangles pleins, bouton Continuer.
ThemeData _theme() {
  final base = buildTheme();
  const bouton = TextStyle(
    fontFamily: 'Public Sans',
    color: Colors.white,
    fontWeight: FontWeight.w700,
  );
  return base.copyWith(
    textTheme: base.textTheme.apply(fontFamily: 'Public Sans'),
    filledButtonTheme: FilledButtonThemeData(
      style: base.filledButtonTheme.style?.copyWith(
        textStyle: const WidgetStatePropertyAll(bouton),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        textStyle: const TextStyle(
          fontFamily: 'Public Sans',
          fontWeight: FontWeight.w800,
        ),
      ),
    ),
    elevatedButtonTheme: ElevatedButtonThemeData(
      style: base.elevatedButtonTheme.style?.copyWith(
        textStyle: const WidgetStatePropertyAll(bouton),
      ),
    ),
  );
}

Member _membre() => Member(
      'Membre',
      'CP-0000',
      'Bureau national',
      DateTime(2026, 1, 1),
      fonction: 'Membre',
      anneeAdhesion: 2026,
      statutAdhesion: 'validee',
      validUntilOverride: DateTime(2027, 12, 31),
    );

class _FauxServiceCarte implements ServiceProfil {
  @override
  bool get cartePhysiquePayee => false;
  @override
  Future<void> charger() async {}
  @override
  bool get aEchoue => false;
  @override
  Member? get membre => _membre();
  @override
  String get groupeSanguin => '';
  @override
  String get email => '';
  @override
  String get ville => '';
  @override
  String get pays => 'Côte d’Ivoire';
  @override
  List<String> get etablissements => const ['Bureau national'];
  @override
  bool get paiementCartePhysiqueEnAttente => false;
  @override
  DemandeCartePhysique? get demandeCartePhysique => null;
  @override
  Future<bool> demanderCartePhysique() async => true;
  @override
  EtatCarte get etatCarte => etatCarteDepuis();
  @override
  Future<EnregistrementProfil> enregistrer(ModifsProfil modifs) async =>
      const EnregistrementProfil(reussi: false, gardeLocalSeulement: false);
  @override
  Future<bool> changerPhoto(PhotoChoisie photo) async => false;
  @override
  Future<bool> demanderChangementEmail(String email) async => false;
  @override
  Future<bool> confirmerChangementEmail(String email, String code) async =>
      false;
}

Widget _accueil() => PageAccueil(
      nomMembre: 'Membre',
      heure: 9,
      onSearch: () {},
      onComposer: () {},
      onDirect: () {},
      onPhoto: () {},
      onChainePriere: () {},
      onMaCarte: () {},
      onOuvrirBible: () {},
      onJeux: () {},
      onVoirCamps: () {},
      activites: [
        ActiviteAVenir(
          titre: 'Camp KAIROS 2027',
          type: 'camp',
          dateDebut: DateTime(2027, 8, 22),
          dateFin: DateTime(2027, 8, 28),
          lieu: 'Bonoua',
          datesTexte: '22 au 28 août 2027',
          estKairos: true,
          onTap: () {},
        ),
      ],
      onEcouter: () {},
      repriseBible: 'Genèse 1, verset 1',
      onReprendreBible: () {},
      onPartager: () {},
      versetPriere: const VersetPriere(
        texte: 'Je puis tout par celui qui me fortifie.',
        reference: 'Philippiens 4:13',
      ),
    );

Quiz _quiz() => const Quiz(
      id: 'play',
      character: 'Moïse',
      questions: [
        QuizQuestion(
          character: 'Moïse',
          question: 'Qui a reçu les tables de la loi ?',
          choices: ['Moïse', 'Aaron', 'Josué', 'David'],
          correctIndex: 0,
          verseReference: 'Exode 31:18',
          explanation: '',
        ),
        QuizQuestion(
          character: 'Moïse',
          question: 'Combien de plaies ont frappé l’Égypte ?',
          choices: ['Sept', 'Dix', 'Douze', 'Quarante'],
          correctIndex: 1,
          verseReference: 'Exode 7:14',
          explanation: '',
        ),
      ],
    );

/// Bible de capture, Genèse 1 Louis Segond 1910 exact,
/// aucun chargement réseau ni asset lourd.
class _FauxServiceBible extends Fake implements ServiceBible {
  static const _genese1 = <String>[
    'Au commencement, Dieu créa les cieux et la terre.',
    'La terre était informe et vide: il y avait des ténèbres à la surface de l’abîme, et l’esprit de Dieu se mouvait au-dessus des eaux.',
    'Dieu dit: Que la lumière soit! Et la lumière fut.',
    'Dieu vit que la lumière était bonne; et Dieu sépara la lumière d’avec les ténèbres.',
    'Dieu appela la lumière jour, et il appela les ténèbres nuit. Ainsi, il y eut un soir, et il y eut un matin: ce fut le premier jour.',
    'Dieu dit: Qu’il y ait une étendue entre les eaux, et qu’elle sépare les eaux d’avec les eaux.',
    'Et Dieu fit l’étendue, et il sépara les eaux qui sont au-dessous de l’étendue d’avec les eaux qui sont au-dessus de l’étendue. Et cela fut ainsi.',
    'Dieu appela l’étendue ciel. Ainsi, il y eut un soir, et il y eut un matin: ce fut le second jour.',
    'Dieu dit: Que les eaux qui sont au-dessous du ciel se rassemblent en un seul lieu, et que le sec paraisse. Et cela fut ainsi.',
    'Dieu appela le sec terre, et il appela l’amas des eaux mers. Dieu vit que cela était bon.',
    'Puis Dieu dit: Que la terre produise de la verdure, de l’herbe portant de la semence, des arbres fruitiers donnant du fruit selon leur espèce et ayant en eux leur semence sur la terre. Et cela fut ainsi.',
    'La terre produisit de la verdure, de l’herbe portant de la semence selon son espèce, et des arbres donnant du fruit et ayant en eux leur semence selon leur espèce. Dieu vit que cela était bon.',
  ];

  @override
  Future<void> charger() async {}
  @override
  Future<void> arreterAudio() async {}
  @override
  List<BibleBook> livres(String lang) => [
        BibleBook('Genèse', [
          _genese1,
          for (var c = 1; c < 50; c++) const [''],
        ]),
        for (var i = 1; i < 66; i++)
          BibleBook('Livre ${i + 1}', const [
            [''],
          ]),
      ];
  @override
  String nomLivre(String lang, int livre) =>
      livre == 0 ? 'Genèse' : 'Livre ${livre + 1}';
  @override
  List<String> versetsChapitre(String lang, int livre, int chapitre) =>
      livre == 0 && chapitre == 1 ? _genese1 : const [''];
  @override
  String? texteVerset(String lang, int livre, int chapitre, int verset) =>
      versetsChapitre(lang, livre, chapitre)[verset - 1];
  @override
  Future<List<BibleVerseRef>> favoris(String lang) async => const [];
  @override
  Future<BibleVerseRef?> reprise(String lang) async => null;
  @override
  Future<bool> chapitreTelecharge(String lang, int livre, int chapitre) async =>
      false;
}

class _FauxServiceNotes extends Fake implements ServiceNotesBible {
  @override
  bool get connecte => false;
  @override
  Future<List<NoteBible>> mesNotes() async => const [];
}


void main() {
  setUpAll(_polices);
  setUp(() {
    reglageTheme.mode.value = ThemeMode.light;
    setCurrentLang('fr');
    SharedPreferences.setMockInitialValues({});
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockStreamHandler(
      const EventChannel('dev.fluttercommunity.plus/connectivity_status'),
      MockStreamHandler.inline(onListen: (_, __) {}),
    );
  });
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  const formats = <String, Size>{
    'telephone': Size(390, 845),
    'tablette7': Size(600, 960),
    'tablette10': Size(800, 1280),
  };

  void taille(WidgetTester tester, Size logique) {
    tester.view.physicalSize = logique * 2;
    tester.view.devicePixelRatio = 2;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  Future<void> precacher(WidgetTester tester) async {
    await tester.runAsync(() async {
      final contexte = tester.element(find.byType(MaterialApp));
      await precacheImage(const AssetImage('assets/logo.png'), contexte);
      await precacheImage(
          const AssetImage('assets/cp_monogram.png'), contexte);
    });
    await tester.pump(const Duration(milliseconds: 300));
  }

  Future<void> capturer(
    WidgetTester tester,
    String format,
    Size logique,
    String nom,
    Widget page, {
    Future<void> Function()? apres,
    Finder? cible,
  }) async {
    taille(tester, logique);
    await tester.pumpWidget(MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: _theme(),
      builder: (context, enfant) => DefaultTextStyle(
        style: const TextStyle(fontFamily: 'Public Sans'),
        child: enfant!,
      ),
      home: page,
    ));
    await precacher(tester);
    if (apres != null) await apres();
    await tester.pump(const Duration(milliseconds: 900));
    await expectLater(
      cible ?? find.byType(MaterialApp),
      matchesGoldenFile('goldens/play_${format}_$nom.png'),
    );
  }

  NouvelleCoquille coquille({GlobalKey<NouvelleCoquilleState>? cle}) =>
      NouvelleCoquille(
        key: cle,
        membre: _membre(),
        accueil: _accueil(),
        bible: PageBibleNouvelle(
          service: _FauxServiceBible(),
          serviceNotes: _FauxServiceNotes(),
          livreInitial: 0,
          chapitreInitial: 1,
        ),
        carte: PageCarteNouvelle(
          service: _FauxServiceCarte(),
          paiementPhysiqueVisible: true,
        ),
      );

  for (final format in formats.entries) {
    testWidgets('capture Play ${format.key} accueil', (tester) async {
      await capturer(tester, format.key, format.value, '01_accueil',
          coquille(),
          cible: find.byType(NouvelleCoquille));
      expect(find.text('Bonjour, Membre'), findsOneWidget);
    });

    testWidgets('capture Play ${format.key} bible', (tester) async {
      final cle = GlobalKey<NouvelleCoquilleState>();
      await capturer(
        tester,
        format.key,
        format.value,
        '02_bible',
        coquille(cle: cle),
        cible: find.byType(NouvelleCoquille),
        apres: () async {
          cle.currentState!.allerOnglet(1);
          await tester.pump(const Duration(milliseconds: 600));
        },
      );
      expect(find.textContaining('Genèse'), findsWidgets);
    });

    testWidgets('capture Play ${format.key} jeux', (tester) async {
      await capturer(
        tester,
        format.key,
        format.value,
        '03_jeux',
        Scaffold(body: LecteurQuiz(quiz: _quiz(), titre: 'Quiz')),
        cible: find.byType(LecteurQuiz),
      );
      expect(find.text('Qui a reçu les tables de la loi ?'), findsOneWidget);
      expect(find.text('Retour'), findsOneWidget);
    });

    testWidgets('capture Play ${format.key} plus', (tester) async {
      final cle = GlobalKey<NouvelleCoquilleState>();
      await capturer(
        tester,
        format.key,
        format.value,
        '04_plus',
        coquille(cle: cle),
        cible: find.byType(NouvelleCoquille),
        apres: () async {
          cle.currentState!.ouvrirDestination(DestinationNouvelle.plus);
          await tester.pump(const Duration(milliseconds: 600));
        },
      );
      expect(find.text('Ma carte'), findsOneWidget);
    });

    testWidgets('capture Play ${format.key} chargement', (tester) async {
      await capturer(
        tester,
        format.key,
        format.value,
        '05_chargement',
        const EcranChargementUnique(
          message: 'Préparation',
          etape: 2,
          total: 3,
        ),
        cible: find.byType(EcranChargementUnique),
      );
      expect(find.text('Préparation'), findsOneWidget);
    });

    testWidgets('capture Play ${format.key} carte', (tester) async {
      final cle = GlobalKey<NouvelleCoquilleState>();
      await capturer(
        tester,
        format.key,
        format.value,
        '06_carte',
        coquille(cle: cle),
        cible: find.byType(NouvelleCoquille),
        apres: () async {
          cle.currentState!.ouvrirDestination(DestinationNouvelle.carte);
          await tester.pump(const Duration(milliseconds: 600));
        },
      );
      expect(find.text('CP-0000'), findsWidgets);
    });
  }
}
