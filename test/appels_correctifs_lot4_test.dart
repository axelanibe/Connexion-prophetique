// Correctifs d'appels, lot 4, 5 déc. 2026 : jeton FCM jamais
// enregistré (couvert par l'appel de registerIfMember depuis la
// racine, sans Firebase en test), sondage fragile, caméra web
// auto-activée au démarrage, tonalité par l'écouteur, spot du
// camp comme tonalité d'attente. Écrans avec faux service WebRTC
// et fausse signalisation, canal natif moqué : aucun micro,
// aucune caméra, aucun serveur réel.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_webrtc/flutter_webrtc.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/appels.dart';
import 'package:connexion_prophetique/appels_screens.dart';
import 'package:connexion_prophetique/appels_webrtc.dart';
import 'package:connexion_prophetique/appels_ws.dart';
import 'package:connexion_prophetique/nouveau/relais_appels.dart';
import 'package:connexion_prophetique/sonnerie_appel.dart';

Map<String, dynamic> _appelJson({
  String id = 'a1',
  String statut = 'sonne',
  String appelantId = 'autre',
  String appeleId = 'moi',
  String type = 'audio',
}) =>
    {
      'id': id,
      'conversation_id': 'c1',
      'appelant_id': appelantId,
      'appele_id': appeleId,
      'appelant_nom': 'Jean',
      'appele_nom': 'Moi',
      'type': type,
      'statut': statut,
      'cree_le': DateTime.now().toIso8601String(),
    };

/// Faux client API : ne touche jamais au réseau.
class _FauxApi extends ApiClient {
  _FauxApi({Map<String, dynamic>? appel})
      : _appel = appel ?? _appelJson();

  final Map<String, dynamic> _appel;
  final List<String> signauxEnvoyes = [];

  @override
  String? get membreId => 'moi';

  @override
  Future<Map<String, dynamic>> fetchAppel(String appelId) async =>
      Map<String, dynamic>.from(_appel);

  @override
  Future<Map<String, dynamic>> fetchConfigIce() async => {
        'ice_servers': [
          {
            'urls': ['stun:stun.l.google.com:19302'],
          },
        ],
      };

  @override
  Future<List<Map<String, dynamic>>> fetchSignauxAppel(
    String appelId,
  ) async =>
      [];

  @override
  Future<Map<String, dynamic>> envoyerSignalAppel(
    String appelId, {
    required String type,
    Map<String, dynamic> contenu = const {},
  }) async {
    signauxEnvoyes.add(type);
    return {'id': 'signal-${signauxEnvoyes.length}'};
  }
}

/// Faux service WebRTC : enregistre l'ordre des bascules, le
/// micro, la préparation et chaque ouverture de caméra.
class _FauxService implements ServiceAppelWebRtc {
  _FauxService(this.ordre);

  final List<String> ordre;
  bool prepareAppelee = false;
  bool? microOuvertVideo;
  bool? preparerVideo;
  bool pisteVideoAjoutee = false;
  bool videoAjoutee = false;
  bool cameraActive = true;
  bool hautParleur = false;
  bool libere = false;
  bool _ecranPartage = false;

  final RTCVideoRenderer _renduLocal = RTCVideoRenderer();
  final RTCVideoRenderer _renduDistant = RTCVideoRenderer();

  @override
  RTCVideoRenderer get renduLocal => _renduLocal;

  @override
  RTCVideoRenderer get renduDistant => _renduDistant;

  @override
  MediaStream? get fluxLocal => null;

  @override
  MediaStream? get fluxDistant => null;

  @override
  void quandCandidat(void Function(Map<String, dynamic>) rappel) {}

  @override
  void quandFluxDistant(void Function() rappel) {}

  @override
  void quandConnexionPerdue(void Function() rappel) {}

  @override
  Future<void> ouvrirMicro({required bool video}) async {
    microOuvertVideo = video;
  }

  @override
  Future<void> preparer({
    required bool video,
    required Map<String, dynamic> configIce,
  }) async {
    preparerVideo = video;
    prepareAppelee = true;
  }

  @override
  Future<Map<String, dynamic>> creerOffre() async =>
      {'sdp': 'offre-sdp', 'type': 'offer'};

  @override
  Future<Map<String, dynamic>> creerReponse(
    Map<String, dynamic> offre,
  ) async =>
      {'sdp': 'reponse-sdp', 'type': 'answer'};

  @override
  Future<void> appliquerReponse(Map<String, dynamic> reponse) async {}

  @override
  Future<void> ajouterCandidat(Map<String, dynamic> candidat) async {}

  @override
  Future<void> setMuet(bool muet) async {}

  @override
  Future<void> setHautParleur(bool actif) async {
    hautParleur = actif;
    ordre.add('hp:$actif');
  }

  @override
  Future<void> setCameraActive(bool active) async {
    cameraActive = active;
  }

  @override
  Future<void> basculerCamera() async {}

  @override
  Future<bool> ajouterPisteVideo() async {
    pisteVideoAjoutee = true;
    return true;
  }

  @override
  Future<Map<String, dynamic>?> ajouterVideo() async {
    videoAjoutee = true;
    pisteVideoAjoutee = true;
    return {'sdp': 'offre-video-sdp', 'type': 'offer'};
  }

  @override
  bool get ecranPartage => _ecranPartage;

  @override
  void quandPartageTermine(void Function() rappel) {}

  @override
  Future<bool> partagerEcran() async {
    _ecranPartage = true;
    return true;
  }

  @override
  Future<void> arreterPartageEcran() async {
    _ecranPartage = false;
  }

  @override
  Future<Map<String, dynamic>> statistiquesAppel() async => const {};

  @override
  Future<void> liberer() async {
    libere = true;
  }
}

/// Fausse signalisation : les signaux sont injectés par le test.
class _FausseSignalisation extends ClientSignalisationAppels {
  final StreamController<SignalAppel> _signaux =
      StreamController<SignalAppel>.broadcast();

  @override
  Stream<SignalAppel> get signaux => _signaux.stream;

  @override
  Future<void> connecter(String url, {String? jeton}) async {}

  void emettre(SignalAppel signal) => _signaux.add(signal);
}

/// Faux lecteur de sonnerie : enregistre l'ordre des lectures.
class _FauxLecteur implements LecteurSonnerieAppel {
  _FauxLecteur(this.ordre);

  final List<String> ordre;
  int arrets = 0;

  @override
  Future<void> jouerEnBoucle(String asset) async {
    ordre.add('ton:$asset');
  }

  @override
  Future<void> arreter() async {
    arrets++;
  }

  @override
  Future<void> liberer() async {}
}

void main() {
  const canalPermissions =
      MethodChannel('flutter.baseflow.com/permissions/methods');

  setUp(() {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(canalPermissions,
            (MethodCall call) async {
      if (call.method == 'requestPermissions') {
        final args = (call.arguments as List).cast<int>();
        return {for (final v in args) v: 1};
      }
      return null;
    });
  });

  tearDown(() {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(canalPermissions, null);
  });

  Future<void> _pomper(
    WidgetTester tester, {
    required _FauxApi fauxApi,
    required _FauxService fauxService,
    required _FausseSignalisation fausseSignalisation,
    required _FauxLecteur fauxLecteur,
    required bool suisAppelant,
    String type = 'audio',
  }) async {
    await tester.pumpWidget(
      MaterialApp(
        home: EcranAppelEnCours(
          appelId: 'a1',
          typeAppel: type,
          autreNom: 'Jean',
          suisAppelant: suisAppelant,
          apiClient: fauxApi,
          serviceAppel: fauxService,
          signalisation: fausseSignalisation,
          lecteurSonnerie: fauxLecteur,
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    await tester.pump();
  }

  group('Tonalité d’attente : le spot du camp', () {
    test('l’asset est le spot voix off du camp, pas la tonalité 440 Hz',
        () {
      expect(
        assetTonaliteAppel,
        'assets/audio/annonce-camp-national-2027-voix-off.mp3',
      );
    });

    testWidgets('appelant : le haut-parleur est posé avant la tonalité',
        (tester) async {
      final ordre = <String>[];
      final fauxApi = _FauxApi(
        appel: _appelJson(appelantId: 'moi', appeleId: 'autre'),
      );
      final fauxService = _FauxService(ordre);
      final fausseSignalisation = _FausseSignalisation();
      await _pomper(
        tester,
        fauxApi: fauxApi,
        fauxService: fauxService,
        fausseSignalisation: fausseSignalisation,
        fauxLecteur: _FauxLecteur(ordre),
        suisAppelant: true,
      );
      expect(fauxService.prepareAppelee, isTrue);
      // La tonalité sort par le haut-parleur : la route est
      // posée avant le premier son, pas en même temps.
      expect(ordre, isNotEmpty);
      expect(ordre.first, 'hp:true');
      expect(ordre, contains('ton:$assetTonaliteAppel'));
      expect(
        ordre.indexOf('ton:$assetTonaliteAppel'),
        greaterThan(ordre.indexOf('hp:true')),
      );
    });
  });

  group('Sondage des appels entrants', () {
    test('10 secondes, moins que la sonnerie de 30 secondes', () {
      expect(delaiSondageAppelsEntrants, const Duration(seconds: 10));
      expect(delaiSondageAppelsEntrants, lessThan(dureeSonnerieAppel));
    });
  });

  group('Caméra : jamais au démarrage, seulement au décrochage', () {
    testWidgets('appelant vidéo : micro seul, caméra à l’acceptation',
        (tester) async {
      final ordre = <String>[];
      final fauxApi = _FauxApi(
        appel: _appelJson(appelantId: 'moi', appeleId: 'autre', type: 'video'),
      );
      final fauxService = _FauxService(ordre);
      final fausseSignalisation = _FausseSignalisation();
      await _pomper(
        tester,
        fauxApi: fauxApi,
        fauxService: fauxService,
        fausseSignalisation: fausseSignalisation,
        fauxLecteur: _FauxLecteur(ordre),
        suisAppelant: true,
        type: 'video',
      );
      expect(fauxService.prepareAppelee, isTrue);
      // Pendant la sonnerie, la caméra ne s'ouvre pas.
      expect(fauxService.microOuvertVideo, isFalse);
      expect(fauxService.preparerVideo, isFalse);
      expect(fauxService.pisteVideoAjoutee, isFalse);
      // Acceptation : la caméra s'ouvre, puis l'offre part.
      fausseSignalisation.emettre(
        SignalAppel(
          id: 's1',
          appelId: 'a1',
          emetteurId: 'autre',
          type: 'accepte',
          contenu: const {},
          creeLe: DateTime.now(),
        ),
      );
      await tester.pump();
      await tester.pump();
      await tester.pump();
      expect(fauxService.pisteVideoAjoutee, isTrue);
      expect(fauxApi.signauxEnvoyes, contains('offre'));
    });

    testWidgets('appelée vidéo : micro seul, caméra à la réponse',
        (tester) async {
      final ordre = <String>[];
      final fauxApi = _FauxApi(
        appel: _appelJson(type: 'video'),
      );
      final fauxService = _FauxService(ordre);
      final fausseSignalisation = _FausseSignalisation();
      await _pomper(
        tester,
        fauxApi: fauxApi,
        fauxService: fauxService,
        fausseSignalisation: fausseSignalisation,
        fauxLecteur: _FauxLecteur(ordre),
        suisAppelant: false,
        type: 'video',
      );
      expect(fauxService.prepareAppelee, isTrue);
      expect(fauxService.microOuvertVideo, isFalse);
      expect(fauxService.preparerVideo, isFalse);
      expect(fauxService.pisteVideoAjoutee, isFalse);
      fausseSignalisation.emettre(
        SignalAppel(
          id: 's1',
          appelId: 'a1',
          emetteurId: 'autre',
          type: 'offre',
          contenu: {'sdp': 'offre-sdp', 'type': 'offer'},
          creeLe: DateTime.now(),
        ),
      );
      await tester.pump();
      await tester.pump();
      await tester.pump();
      expect(fauxService.pisteVideoAjoutee, isTrue);
      expect(fauxApi.signauxEnvoyes, contains('reponse'));
      expect(find.text('Appel en cours… 00:00'), findsOneWidget);
    });

    testWidgets(
        'appelée vidéo : caméra coupée pendant la sonnerie, '
        'la réponse part sans vidéo', (tester) async {
      final ordre = <String>[];
      final fauxApi = _FauxApi(
        appel: _appelJson(type: 'video'),
      );
      final fauxService = _FauxService(ordre);
      final fausseSignalisation = _FausseSignalisation();
      await _pomper(
        tester,
        fauxApi: fauxApi,
        fauxService: fauxService,
        fausseSignalisation: fausseSignalisation,
        fauxLecteur: _FauxLecteur(ordre),
        suisAppelant: false,
        type: 'video',
      );
      expect(fauxService.prepareAppelee, isTrue);
      // Choix de l'utilisatrice pendant la sonnerie : couper
      // la caméra avant de décrocher.
      await tester.tap(find.byIcon(Icons.videocam));
      await tester.pump();
      expect(fauxService.cameraActive, isFalse);
      fausseSignalisation.emettre(
        SignalAppel(
          id: 's1',
          appelId: 'a1',
          emetteurId: 'autre',
          type: 'offre',
          contenu: {'sdp': 'offre-sdp', 'type': 'offer'},
          creeLe: DateTime.now(),
        ),
      );
      await tester.pump();
      await tester.pump();
      await tester.pump();
      expect(fauxService.pisteVideoAjoutee, isFalse);
      expect(fauxApi.signauxEnvoyes, contains('reponse'));
      expect(find.text('Appel en cours… 00:00'), findsOneWidget);
      // Rallumer après le décrochage ouvre la caméra et
      // renégocie, comme la bascule vers la vidéo.
      await tester.tap(find.byIcon(Icons.videocam_off));
      await tester.pump();
      await tester.pump();
      expect(fauxService.pisteVideoAjoutee, isTrue);
      expect(fauxService.cameraActive, isTrue);
      expect(fauxApi.signauxEnvoyes, contains('offre'));
    });
  });
}
