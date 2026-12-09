// Tests de la page « Créer une story », 17 nov. 2026 : modes,
// texte rendu en image, publication par un client simulé,
// sans serveur ni réseau. La galerie de l'appareil a été
// retirée le 3 déc. 2026, correctif Play Console : le choix
// se fait par le sélecteur système, sans accès large.
import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/creation_story.dart';
import 'package:connexion_prophetique/littre.dart';
import 'package:connexion_prophetique/magnetophone.dart';
import 'package:connexion_prophetique/nouveau/page_meditation.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';
import 'package:connexion_prophetique/stories.dart';

class _ClientPublieFaux extends ApiClient {
  List<int>? derniersOctets;
  String? dernierNom;
  String? dernierType;
  String? dernierContentType;
  String? dernierVersetTexte;
  String? dernierVersetReference;
  bool? dernierVersetIntegre;
  int appels = 0;

  @override
  Future<List<Map<String, dynamic>>> fetchStories() async => [];

  @override
  Future<Map<String, dynamic>> publierStory({
    required List<int> bytes,
    required String filename,
    required String type,
    String? contentType,
    String? etablissementId,
    String? versetTexte,
    String? versetReference,
    bool? versetIntegre,
  }) async {
    appels++;
    derniersOctets = bytes;
    dernierNom = filename;
    dernierType = type;
    dernierContentType = contentType;
    dernierVersetTexte = versetTexte;
    dernierVersetReference = versetReference;
    dernierVersetIntegre = versetIntegre;
    return {'ok': true};
  }
}

/// Client qui échoue avec le message du serveur, comme quand les
/// stories sont désactivées faute de clés R2 côté serveur (503).
class _ClientErreurServeur extends ApiClient {
  _ClientErreurServeur(this.message);

  final String message;

  @override
  Future<Map<String, dynamic>> publierStory({
    required List<int> bytes,
    required String filename,
    required String type,
    String? contentType,
    String? etablissementId,
    String? versetTexte,
    String? versetReference,
    bool? versetIntegre,
  }) async {
    throw ApiException(message);
  }
}

class _EnregistreurFaux implements EnregistreurAudio {
  @override
  Stream<double> get niveaux => const Stream<double>.empty();

  @override
  Future<bool> demarrer() async => true;

  @override
  Future<void> mettreEnPause() async {}

  @override
  Future<void> reprendre() async {}

  @override
  Future<SonEnregistre?> arreter() async => SonEnregistre(
        octets: Uint8List.fromList([0x1A, 0x45, 0xDF, 0xA3]),
        mime: 'audio/webm',
        dureeMs: 5000,
      );

  @override
  Future<void> annuler() async {}

  @override
  Future<void> liberer() async {}
}

/// Enregistreur qui échoue au démarrage, micro refusé ou
/// encodeur refusé : la page doit afficher un message clair.
class _EnregistreurEchec implements EnregistreurAudio {
  @override
  Stream<double> get niveaux => const Stream<double>.empty();

  @override
  Future<bool> demarrer() async => false;

  @override
  Future<void> mettreEnPause() async {}

  @override
  Future<void> reprendre() async {}

  @override
  Future<SonEnregistre?> arreter() async => null;

  @override
  Future<void> annuler() async {}

  @override
  Future<void> liberer() async {}
}

/// Bible de test, même modèle que chatbox_intelligent_test :
/// assets/bible.json vient du JSON ci-dessous, le reste des
/// actifs vient du dossier de test, pour ne pas casser les
/// polices des tests d'écran. Trois livres, avec le vrai texte
/// Louis Segond et King James pour Jean 3:16 et Psaume 23:1.
String _bibleTestJson() {
  final livresFr = [
    {
      'name': 'Genèse',
      'chapters': [
        [
          'Au commencement, Dieu créa le ciel et la terre.',
          'Et la terre était informe et vide.',
        ],
      ],
    },
    {
      'name': 'Jean',
      'chapters': [
        ['Verset de test Jean 1:1.'],
        ['Verset de test Jean 2:1.'],
        [
          for (var v = 1; v <= 15; v++) 'Verset de test Jean 3:$v.',
          'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
        ],
      ],
    },
    {
      'name': 'Psaumes',
      'chapters': [
        for (var c = 1; c <= 22; c++) ['Verset de test Psaumes $c:1.'],
        ['L’Éternel est mon berger: je ne manquerai de rien.'],
      ],
    },
  ];
  final livresEn = [
    {
      'name': 'Genesis',
      'chapters': [
        [
          'In the beginning God created the heaven and the earth.',
          'And the earth was without form, and void.',
        ],
      ],
    },
    {
      'name': 'John',
      'chapters': [
        ['Test verse John 1:1.'],
        ['Test verse John 2:1.'],
        [
          for (var v = 1; v <= 15; v++) 'Test verse John 3:$v.',
          'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
        ],
      ],
    },
    {
      'name': 'Psalms',
      'chapters': [
        for (var c = 1; c <= 22; c++) ['Test verse Psalms $c:1.'],
        ['The LORD is my shepherd; I shall not want.'],
      ],
    },
  ];
  return jsonEncode({
    'fr': {'books': livresFr},
    'en': {'books': livresEn},
  });
}

/// Bible de test, même modèle que chatbox_intelligent_test.
/// rootBundle met en cache le futur de loadString par clé : un
/// futur terminé dans la zone fictive d'un test ne se réveille
/// pas dans celle du test suivant, donc le deuxième test qui
/// charge la même Bible se bloque pour toujours sans jamais
/// rappeler le gestionnaire. On vide ce cache pour recharger
/// à neuf dans ce test.
Future<void> _installerBibleTest() async {
  TestWidgetsFlutterBinding.ensureInitialized();
  BibleService.instance.resetForTest();
  rootBundle.evict('assets/bible.json');
  TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      .setMockMessageHandler('flutter/assets', (ByteData? message) async {
    if (message == null) return null;
    final cle = utf8.decode(message.buffer.asUint8List());
    if (cle == 'assets/bible.json') {
      return ByteData.sublistView(utf8.encode(_bibleTestJson()));
    }
    final reel = File('build/unit_test_assets/$cle');
    if (reel.existsSync()) {
      return ByteData.sublistView(reel.readAsBytesSync());
    }
    return null;
  });
  await BibleService.instance.load();
}

/// Pompe par pas fixes : le minuteur de 400 ms du remplissage
/// automatique et le chargement de la Bible se font par
/// microtâches, pumpAndSettle n'est pas nécessaire.
Future<void> _pomper(WidgetTester tester) async {
  for (var i = 0; i < 20; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

void main() {
  group('compresserPhotoStory', () {
    test('réduit une grande photo à 1280 px', () async {
      final grande = img.Image(width: 2000, height: 1500);
      img.fill(grande, color: img.ColorRgb8(11, 31, 58));
      final octets = Uint8List.fromList(img.encodeJpg(grande, quality: 95));
      final compressee = await compresserPhotoStory(octets);
      final decodee = img.decodeImage(compressee)!;
      expect(decodee.width, 1280);
    });

    test('laisse une petite photo telle quelle en largeur', () async {
      final petite = img.Image(width: 800, height: 600);
      img.fill(petite, color: img.ColorRgb8(212, 167, 44));
      final octets = Uint8List.fromList(img.encodeJpg(petite, quality: 95));
      final compressee = await compresserPhotoStory(octets);
      final decodee = img.decodeImage(compressee)!;
      expect(decodee.width, 800);
    });
  });

  group('marquerAudioM4a, piège 415', () {
    Uint8List mp4(String marque) {
      final octets = Uint8List(32);
      octets.setRange(4, 8, 'ftyp'.codeUnits);
      octets.setRange(8, 12, marque.codeUnits);
      return octets;
    }

    test('marque mp42 de Chrome devient M4A', () {
      final corriges = marquerAudioM4a(mp4('mp42'));
      expect(String.fromCharCodes(corriges.sublist(8, 12)), 'M4A ');
    });

    test('marque isom devient M4A', () {
      final corriges = marquerAudioM4a(mp4('isom'));
      expect(String.fromCharCodes(corriges.sublist(8, 12)), 'M4A ');
    });

    test('marque M4A déjà bonne, octets inchangés', () {
      final entree = mp4('M4A ');
      expect(marquerAudioM4a(entree), entree);
    });

    test('webm jamais touché, jamais étiqueté MP4', () {
      final webm = Uint8List.fromList([0x1A, 0x45, 0xDF, 0xA3, 1, 2, 3]);
      expect(marquerAudioM4a(webm), webm);
      expect(mimeDepuisOctets(webm), 'audio/webm');
    });
  });

  group('recadrerPhotoStory', () {
    test('recadre une photo paysage en carré, centré', () {
      final large = img.Image(width: 2000, height: 1500);
      img.fill(large, color: img.ColorRgb8(11, 31, 58));
      final octets = Uint8List.fromList(img.encodeJpg(large, quality: 95));
      final recadree = recadrerPhotoStory(octets, 1);
      final decodee = img.decodeImage(recadree)!;
      expect(decodee.width, 1500);
      expect(decodee.height, 1500);
    });

    test('garde le format d’origine quand le ratio convient', () {
      final carree = img.Image(width: 800, height: 800);
      img.fill(carree, color: img.ColorRgb8(212, 167, 44));
      final octets = Uint8List.fromList(img.encodeJpg(carree, quality: 95));
      final recadree = recadrerPhotoStory(octets, 1);
      final decodee = img.decodeImage(recadree)!;
      expect(decodee.width, 800);
      expect(decodee.height, 800);
    });
  });

  group('recadrage par pincement, maquette story', () {
    test('sans pincement, toute la photo est visible : pas de zone', () {
      final zone = calculerZoneRecadrageStory(
        tailleBoite: const Size(400, 400),
        tailleImage: const Size(400, 400),
        transformation: Matrix4.identity(),
      );
      expect(zone, isNull);
    });

    test('zoom 2 centré : la zone est le quart central', () {
      final transformation = Matrix4.identity()
        ..translate(200.0, 200.0)
        ..scale(2.0)
        ..translate(-200.0, -200.0);
      final zone = calculerZoneRecadrageStory(
        tailleBoite: const Size(400, 400),
        tailleImage: const Size(400, 400),
        transformation: transformation,
      );
      expect(zone, isNotNull);
      expect(zone!.left, closeTo(100, 0.5));
      expect(zone.top, closeTo(100, 0.5));
      expect(zone.width, closeTo(200, 0.5));
      expect(zone.height, closeTo(200, 0.5));
    });

    test('recadrerPhotoStoryZone découpe la zone en pixels', () {
      final photo = img.Image(width: 100, height: 50);
      img.fill(photo, color: img.ColorRgb8(11, 31, 58));
      final octets = Uint8List.fromList(img.encodeJpg(photo, quality: 95));
      final recadree = recadrerPhotoStoryZone(
        octets,
        const Rect.fromLTWH(10, 10, 20, 20),
      );
      final decodee = img.decodeImage(recadree)!;
      expect(decodee.width, 20);
      expect(decodee.height, 20);
    });
  });

  group('CreationStoryPage, modes', () {
    testWidgets('affiche les quatre segments', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Créer une story'), findsOneWidget);
      expect(find.text('Texte'), findsOneWidget);
      expect(find.text('Photo/Vidéo'), findsOneWidget);
      expect(find.text('Audio'), findsOneWidget);
      expect(find.text('Verset'), findsOneWidget);
      expect(find.text('Photo ou vidéo'), findsNothing);
      // Correctif Play Console, 3 déc. 2026 : plus de grille
      // de galerie, le bouton du sélecteur système est le seul
      // choix, sur téléphone comme sur le web.
      expect(find.byType(GridView), findsNothing);
      expect(find.text('Choisir dans la galerie'), findsOneWidget);
      expect(find.text('Autorise l’accès aux photos pour afficher ta galerie.'), findsNothing);
    });

    testWidgets('sur le web, bouton Choisir dans la galerie, sans grille', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: true,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Choisir dans la galerie'), findsOneWidget);
      expect(find.byType(GridView), findsNothing);
    });

    testWidgets('texte : publie une image PNG comme story photo', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Texte'));
      await tester.pumpAndSettle();
      expect(find.text('Écris ta story'), findsWidgets);
      await tester.enterText(find.byType(TextField), 'Shalom à tous');
      await tester.pumpAndSettle();
      // La capture RepaintBoundary (toImage) exige la zone
      // asynchrone réelle dans les tests, sinon pumpAndSettle
      // n'aboutit jamais.
      await tester.runAsync(() async {
        await tester.tap(find.text('Publier'));
        await Future<void>.delayed(const Duration(seconds: 2));
      });
      await tester.pumpAndSettle();
      expect(client.appels, 1);
      expect(client.dernierType, 'photo');
      expect(client.dernierNom, 'story-texte.png');
      expect(client.dernierVersetIntegre, isNot(true));
      expect(client.derniersOctets!.sublist(0, 4), [0x89, 0x50, 0x4E, 0x47]);
    });

    testWidgets('texte : Publier désactivé sans texte', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Texte'));
      await tester.pumpAndSettle();
      final bouton = tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Publier'));
      expect(bouton.onPressed, isNull);
      expect(client.appels, 0);
    });

    testWidgets('téléphone : bouton Choisir dans la galerie, sans grille', (tester) async {
      // Correctif Play Console, 3 déc. 2026 : sur téléphone,
      // le bouton du sélecteur système est le seul choix, la
      // grille et la demande d’accès ont disparu. Le choix
      // lui-même passe par le sélecteur système, non testable
      // ici, on vérifie la présence du bouton et l’absence
      // de grille et de message d’autorisation.
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Choisir dans la galerie'), findsOneWidget);
      expect(find.byType(GridView), findsNothing);
      expect(find.text('Autorise l’accès aux photos pour afficher ta galerie.'), findsNothing);
      expect(find.byIcon(Icons.photo_outlined), findsOneWidget);
      expect(client.appels, 0);
    });

    testWidgets('audio : enregistrement puis Publier envoie un son', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
            enregistreur: _EnregistreurFaux(),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Audio'));
      await tester.pumpAndSettle();
      expect(find.text('Enregistrer un audio'), findsOneWidget);
      await tester.tap(find.text('Enregistrer un audio'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Arrêter'), findsOneWidget);
      await tester.tap(find.textContaining('Arrêter'));
      await tester.pumpAndSettle();
      expect(find.text('Retirer l’audio'), findsOneWidget);
      await tester.tap(find.text('Publier'));
      await tester.pumpAndSettle();
      expect(client.appels, 1);
      expect(client.dernierType, 'audio');
      expect(client.dernierNom, 'story-audio.webm');
      expect(client.dernierContentType, 'audio/webm');
      expect(client.derniersOctets, [0x1A, 0x45, 0xDF, 0xA3]);
    });

    testWidgets('audio : échec d’enregistrement, message clair affiché', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
            enregistreur: _EnregistreurEchec(),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Audio'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Enregistrer un audio'));
      await tester.pumpAndSettle();
      expect(find.text('Microphone indisponible. Autorise le micro puis réessaie.'), findsOneWidget);
      expect(find.textContaining('Arrêter'), findsNothing);
      expect(client.appels, 0);
    });

    testWidgets('verset : texte et référence envoyés à la publication', (tester) async {
      await _installerBibleTest();
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Texte'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('+ Verset'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextField, 'Référence'), 'Psaume 23, 1');
      await _pomper(tester);
      final champVerset = tester.widget<TextField>(
        find.widgetWithText(TextField, 'Texte du verset'),
      );
      expect(champVerset.controller?.text,
          'L’Éternel est mon berger: je ne manquerai de rien.');
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Verset : Psaumes 23:1'), findsOneWidget);
      await tester.enterText(find.byType(TextField).first, 'Shalom à tous');
      await tester.pumpAndSettle();
      await tester.runAsync(() async {
        await tester.tap(find.text('Publier'));
        await Future<void>.delayed(const Duration(seconds: 2));
      });
      await tester.pumpAndSettle();
      expect(client.appels, 1);
      expect(client.dernierVersetTexte, 'L’Éternel est mon berger: je ne manquerai de rien.');
      expect(client.dernierVersetReference, 'Psaumes 23:1');
    });

    testWidgets('segment Verset : publie une image PNG du verset', (tester) async {
      await _installerBibleTest();
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Verset'));
      await tester.pumpAndSettle();
      expect(find.text('Ajouter un verset'), findsOneWidget);
      await tester.tap(find.text('Ajouter un verset'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextField, 'Référence'), 'Psaume 23, 1');
      await _pomper(tester);
      final champVerset = tester.widget<TextField>(
        find.widgetWithText(TextField, 'Texte du verset'),
      );
      expect(champVerset.controller?.text,
          'L’Éternel est mon berger: je ne manquerai de rien.');
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Psaumes 23:1'), findsOneWidget);
      await tester.runAsync(() async {
        await tester.tap(find.text('Publier'));
        await Future<void>.delayed(const Duration(seconds: 2));
      });
      await tester.pumpAndSettle();
      expect(client.appels, 1);
      expect(client.dernierType, 'photo');
      expect(client.dernierNom, 'story-verset.png');
      expect(client.dernierVersetTexte, 'L’Éternel est mon berger: je ne manquerai de rien.');
      expect(client.dernierVersetReference, 'Psaumes 23:1');
      expect(client.dernierVersetIntegre, true);
    });

    testWidgets('erreur serveur : le vrai message du serveur s’affiche', (tester) async {
      // Étape 2 : quand le serveur répond que les stories sont
      // désactivées, la page montre son message, pas le générique.
      // Mode texte : la publication passe par la capture de
      // l’aperçu, comme pour le test « publie une image PNG ».
      final client = _ClientErreurServeur('Les stories sont désactivées pour le moment.');
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Texte'));
      await tester.pumpAndSettle();
      await tester.enterText(find.byType(TextField), 'Shalom à tous');
      await tester.pumpAndSettle();
      await tester.runAsync(() async {
        await tester.tap(find.text('Publier'));
        await Future<void>.delayed(const Duration(seconds: 2));
      });
      await tester.pumpAndSettle();
      expect(find.text('Les stories sont désactivées pour le moment.'), findsOneWidget);
      expect(find.text('Impossible de publier la story.'), findsNothing);
    });
  });

  group('Menu Publier, 21 nov. 2026', () {
    testWidgets('toucher Publier ouvre Story et Témoignage, Témoignage ouvre le compositeur', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: StoriesStrip(client: _ClientPublieFaux(), peutPublier: true)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Publier'));
      await tester.pumpAndSettle();
      expect(find.descendant(of: find.byType(ListTile), matching: find.text('Story')), findsOneWidget);
      expect(find.descendant(of: find.byType(ListTile), matching: find.text('Témoignage')), findsOneWidget);
      await tester.tap(find.descendant(of: find.byType(ListTile), matching: find.text('Témoignage')));
      await tester.pumpAndSettle();
      expect(find.text('Publier un témoignage'), findsOneWidget);
    });

    testWidgets('toucher Publier puis Story ouvre la création de story comme avant', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: StoriesStrip(client: _ClientPublieFaux(), peutPublier: true)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Publier'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Story'));
      // La galerie a été retirée le 3 déc. 2026 : la page ne
      // charge plus rien, pumpAndSettle aboutit.
      await tester.pumpAndSettle();
      expect(find.text('Créer une story'), findsOneWidget);
    });
  });

  group('resoudreVersetStory, verset automatique, révision 2', () {
    test('Jean 3:16 remplit le texte Louis Segond 1910', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Jean 3:16');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(
        res.texte,
        'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
      );
      expect(res.reference, 'Jean 3:16');
    });

    test('John 3:16 remplit le texte King James en anglais', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('John 3:16', langue: 'en');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(
        res.texte,
        'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life.',
      );
      expect(res.reference, 'John 3:16');
    });

    test('Psaume 23, 1 remplit Psaume 23:1', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Psaume 23, 1');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(res.texte, 'L’Éternel est mon berger: je ne manquerai de rien.');
      expect(res.reference, 'Psaumes 23:1');
    });

    test('Psaume 23v1 remplit Psaumes 23:1 comme avec deux-points', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Psaume 23v1');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(res.texte, 'L’Éternel est mon berger: je ne manquerai de rien.');
      expect(res.reference, 'Psaumes 23:1');
    });

    test('Jean 3v16 remplit Jean 3:16 comme avec deux-points', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Jean 3v16');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(
        res.texte,
        'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
      );
      expect(res.reference, 'Jean 3:16');
    });

    test('Psaumes 23V1, V majuscule, remplit Psaumes 23:1', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Psaumes 23V1');
      expect(res.etat, EtatReferenceVerset.trouve);
      expect(res.texte, 'L’Éternel est mon berger: je ne manquerai de rien.');
      expect(res.reference, 'Psaumes 23:1');
    });

    test('chapitre seul, sans verset : incomplet, pas de remplissage', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Psaume 23');
      expect(res.etat, EtatReferenceVerset.incomplet);
      expect(res.texte, isNull);
    });

    test('verset hors limites : introuvable', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('Jean 3:99');
      expect(res.etat, EtatReferenceVerset.introuvable);
      expect(res.texte, isNull);
    });

    test('livre inconnu : introuvable', () async {
      await _installerBibleTest();
      final res = await resoudreVersetStory('XYZ 3:16');
      expect(res.etat, EtatReferenceVerset.introuvable);
      expect(res.texte, isNull);
    });

    test('sans chiffre : vide, la saisie est encore en cours', () async {
      expect((await resoudreVersetStory('Psaume')).etat,
          EtatReferenceVerset.vide);
      expect((await resoudreVersetStory('')).etat,
          EtatReferenceVerset.vide);
    });
  });

  group('contrasteWCAG et harmonies, révision 2', () {
    test('blanc sur bleu nuit : 18,2', () {
      expect(
        contrasteWCAG(Colors.white, const Color(0xFF0B152B)),
        closeTo(18.2, 0.3),
      );
    });

    test('même couleur : 1, symétrique', () {
      const nuit = Color(0xFF0B152B);
      expect(contrasteWCAG(nuit, nuit), 1);
      expect(
        contrasteWCAG(Colors.white, nuit),
        contrasteWCAG(nuit, Colors.white),
      );
    });

    test('texte lisible : blanc sur fond sombre, bleu nuit sur fond clair', () {
      expect(
        texteLisibleSur(const Color(0xFF0B152B)),
        Colors.white,
      );
      expect(
        texteLisibleSur(const Color(0xFFD4A72C)),
        const Color(0xFF0B152B),
      );
      expect(texteLisibleSur(Colors.white), const Color(0xFF0B152B));
    });

    test('six pastilles CP, quatre polices dont Manuscrit', () {
      expect(fondsStoryTexte.length, 6);
      expect(
        fondsStoryTexte.map((f) => f.nom),
        ['Bleu nuit', 'Or', 'Bordeaux', 'Forêt', 'Océan', 'Prune'],
      );
      expect(policesStoryTexte.length, 4);
      expect(policesStoryTexte.last.nom, 'Manuscrit');
      expect(policesStoryTexte.last.style, FontStyle.italic);
    });

    test('les quatre harmonies sont lisibles, contrastes vérifiés', () {
      for (final harmonie in harmoniesStory) {
        final contraste = contrasteWCAG(
          texteLisibleSur(harmonie.fond),
          harmonie.fond,
        );
        expect(contraste, greaterThanOrEqualTo(4.5));
      }
      final contrastes = {
        for (final h in harmoniesStory)
          h.nom: contrasteWCAG(texteLisibleSur(h.fond), h.fond),
      };
      expect(contrastes['Nuit'], closeTo(18.2, 0.3));
      expect(contrastes['Aube'], closeTo(10.3, 0.5));
      expect(contrastes['Forêt'], closeTo(9.7, 0.5));
      expect(contrastes['Océan'], closeTo(16.5, 0.3));
    });
  });

  group('CreationStoryPage, verset automatique, révision 2', () {
    Future<void> ouvrirFeuilleVerset(WidgetTester tester) async {
      await _installerBibleTest();
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(client: client, surWeb: false),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Verset'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Ajouter un verset'));
      await tester.pumpAndSettle();
    }

    Future<void> attendreRemplissage(WidgetTester tester) async {
      await _pomper(tester);
    }

    testWidgets('référence Jean 3:16 remplit le texte tout seul', (tester) async {
      await ouvrirFeuilleVerset(tester);
      await tester.enterText(
          find.widgetWithText(TextField, 'Référence'), 'Jean 3:16');
      await attendreRemplissage(tester);
      final champ = tester.widget<TextField>(
        find.widgetWithText(TextField, 'Texte du verset'),
      );
      expect(
        champ.controller?.text,
        'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu’il ait la vie éternelle.',
      );
      expect(champ.readOnly, isTrue);
    });

    testWidgets('référence introuvable : état clair, champ vide', (tester) async {
      await ouvrirFeuilleVerset(tester);
      await tester.enterText(
          find.widgetWithText(TextField, 'Référence'), 'Jean 3:99');
      await attendreRemplissage(tester);
      expect(find.text('Référence introuvable dans la Bible'), findsOneWidget);
      final champ = tester.widget<TextField>(
        find.widgetWithText(TextField, 'Texte du verset'),
      );
      expect(champ.controller?.text, '');
    });

    testWidgets('chapitre seul : pas de remplissage, pas d’erreur', (tester) async {
      await ouvrirFeuilleVerset(tester);
      await tester.enterText(
          find.widgetWithText(TextField, 'Référence'), 'Psaume 23');
      await attendreRemplissage(tester);
      expect(find.text('Référence introuvable dans la Bible'), findsNothing);
      final champ = tester.widget<TextField>(
        find.widgetWithText(TextField, 'Texte du verset'),
      );
      expect(champ.controller?.text, '');
      expect(champ.readOnly, isFalse);
    });

    testWidgets('plus de bouton + Référence ni Modifier le verset', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(client: client, surWeb: false),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('+ Référence'), findsNothing);
      expect(find.text('Modifier le verset'), findsNothing);
      expect(find.text('+ Verset'), findsOneWidget);
    });

    testWidgets('deux boutons discrets Aa et pastille, un seul panneau à la fois', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(client: client, surWeb: false),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Aa'), findsOneWidget);
      expect(find.text('Manuscrit'), findsNothing);
      expect(find.text('Harmonies'), findsNothing);
      await tester.tap(find.text('Aa'));
      await tester.pumpAndSettle();
      expect(find.text('Manuscrit'), findsOneWidget);
      expect(find.text('Harmonies'), findsNothing);
      await tester.tap(find.text('Aa'));
      await tester.pumpAndSettle();
      expect(find.text('Manuscrit'), findsNothing);
    });

    testWidgets('panneau couleur : harmonie et pastille de lisibilité en direct', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(client: client, surWeb: false),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Texte'));
      await tester.pumpAndSettle();
      expect(find.text('Harmonies'), findsNothing);
      expect(find.textContaining('Contraste'), findsNothing);
      await tester.tap(find.byTooltip('Couleur'));
      await tester.pumpAndSettle();
      expect(find.text('Harmonies'), findsOneWidget);
      expect(find.text('Couleur exacte'), findsOneWidget);
      expect(find.textContaining('Contraste 18,2'), findsOneWidget);
      await tester.tap(find.text('Aube'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Contraste 10,3'), findsOneWidget);
      await tester.tap(find.text('Océan').last);
      await tester.pumpAndSettle();
      expect(find.textContaining('Contraste 16,4'), findsOneWidget);
      await tester.tap(find.byTooltip('Couleur'));
      await tester.pumpAndSettle();
      expect(find.text('Harmonies'), findsNothing);
    });

    testWidgets('verset prérempli : démarre en mode Verset', (tester) async {
      final client = _ClientPublieFaux();
      await tester.pumpWidget(
        MaterialApp(
          home: CreationStoryPage(
            client: client,
            surWeb: false,
            versetTexteInitial: 'L’Éternel est mon berger: je ne manquerai de rien.',
            versetReferenceInitial: 'Psaumes 23:1',
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Ajouter un verset'), findsNothing);
      expect(find.textContaining('L’Éternel est mon berger'), findsOneWidget);
      expect(find.text('Psaumes 23:1'), findsOneWidget);
    });
  });

  group('PageMeditation, révision 2', () {
    late _FauxServiceBibleMeditation service;
    late List<String> partages;
    int noterOnglet = -1;
    String? storyTexte;
    String? storyReference;

    setUp(() {
      service = _FauxServiceBibleMeditation();
      partages = service.partages;
      noterOnglet = -1;
      storyTexte = null;
      storyReference = null;
    });

    Future<void> pomper(WidgetTester tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageMeditation(
              serviceBible: service,
              onNoter: ({required onglet, prefill}) {
                noterOnglet = onglet;
              },
              onPartagerEnStory: ({
                required versetTexte,
                required versetReference,
              }) {
                storyTexte = versetTexte;
                storyReference = versetReference;
              },
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('trois boutons Écouter, Partager, Noter, sans doublons', (tester) async {
      await pomper(tester);
      expect(find.text('Écouter'), findsOneWidget);
      expect(find.text('Partager'), findsOneWidget);
      expect(find.text('Noter'), findsOneWidget);
      expect(find.text('Préparer un message'), findsNothing);
      expect(find.text('Noter une révélation'), findsNothing);
      expect(find.text('Plan de lecture'), findsNothing);
      expect(find.text('Ouvrir mon journal'), findsNothing);
      expect(find.text('Partager en story'), findsNothing);
    });

    testWidgets('Partager ouvre la feuille de choix, deux options', (tester) async {
      await pomper(tester);
      await tester.tap(find.text('Partager'));
      await tester.pumpAndSettle();
      expect(find.text('Partager en story'), findsOneWidget);
      expect(find.text('Partager'), findsNWidgets(2));
    });

    testWidgets('Partager en story appelle le rappel avec le verset du jour', (tester) async {
      await pomper(tester);
      await tester.tap(find.text('Partager'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Partager en story'));
      await tester.pumpAndSettle();
      expect(storyTexte, 'Verset de test.');
      expect(storyReference, contains(':'));
      expect(partages, isEmpty);
    });

    testWidgets('Partager système partage le texte de la méditation', (tester) async {
      await pomper(tester);
      await tester.tap(find.text('Partager'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Partager').last);
      await tester.pumpAndSettle();
      expect(partages.length, 1);
      expect(partages.single, contains('Verset de test.'));
    });

    testWidgets('Noter ouvre le journal, onglet révélation', (tester) async {
      await pomper(tester);
      await tester.tap(find.text('Noter'));
      await tester.pumpAndSettle();
      expect(noterOnglet, 2);
    });
  });
}

/// Faux service Bible pour la page méditation, révision 2 :
/// un verset fixe, sans bornes à respecter, le partage est
/// enregistré au lieu d'ouvrir le partage système.
class _FauxServiceBibleMeditation implements ServiceBible {
  final partages = <String>[];

  List<BibleBook> get _livres => [
        for (var i = 0; i < 66; i++)
          BibleBook('Livre test ${i + 1}', [
            ['Verset de test.'],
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
      ['Verset de test.'];

  @override
  String? texteVerset(String lang, int livre, int chapitre, int verset) =>
      'Verset de test.';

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
  Future<bool> ecouterChapitre(String lang, int livre, int chapitre,
      {void Function(int verset)? onVersetLu, int depuisVerset = 1}) async => true;

  // Audio Hénoch, ajoutés par le lot audio, 6 déc. 2026 :
  // faux sans audio, le faux ne lit rien.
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
  Future<bool> chapitreTelecharge(String lang, int livre, int chapitre) async =>
      false;

  @override
  Future<bool> telechargerChapitre(String lang, int livre, int chapitre) async =>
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
  Future<Set<int>> joursLusPlan() async => {};

  @override
  Future<void> basculerJourPlan(int jour) async {}
}
