// Correctif camp, compte à rebours et affiche, 1er déc. 2026.
// Repli dates_texte, affiche entière, ajout et modification
// depuis l'accueil et l'onglet Camps. Les données ci-dessous
// sont des données de test, jamais les vraies données d'Axel.
import 'dart:async';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/activites_venir.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_chronogramme.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

/// PNG 1x1, pour que Image.network charge sans réseau.
const _png1x1 = <int>[
  0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
  0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
  0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4, 0x89, 0x00, 0x00, 0x00,
  0x0A, 0x49, 0x44, 0x41, 0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
  0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00, 0x00, 0x00, 0x00, 0x49,
  0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82,
];

class _ReponseHttpFaux extends Stream<List<int>>
    implements HttpClientResponse {
  @override
  StreamSubscription<List<int>> listen(
    void Function(List<int> event)? onData, {
    Function? onError,
    void Function()? onDone,
    bool? cancelOnError,
  }) =>
      Stream<List<int>>.value(_png1x1).listen(
        onData,
        onError: onError,
        onDone: onDone,
        cancelOnError: cancelOnError,
      );

  @override
  int get statusCode => 200;

  @override
  int get contentLength => _png1x1.length;

  @override
  HttpClientResponseCompressionState get compressionState =>
      HttpClientResponseCompressionState.notCompressed;

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _RequeteHttpFaux implements HttpClientRequest {
  @override
  Future<HttpClientResponse> close() async => _ReponseHttpFaux();

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _ClientHttpFaux implements HttpClient {
  @override
  Future<HttpClientRequest> getUrl(Uri url) async => _RequeteHttpFaux();

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

/// Image en erreur, comme l'affiche absente ou non chargée
/// signalée par Axel le 11 déc. 2026 au soir.
class _ClientHttpErreur implements HttpClient {
  @override
  Future<HttpClientRequest> getUrl(Uri url) async =>
      throw const SocketException('affiche introuvable');

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _HttpErreur extends HttpOverrides {
  @override
  HttpClient createHttpClient(SecurityContext? context) =>
      _ClientHttpErreur();
}

/// Image qui ne répond jamais, chargement en cours.
class _ReponseHttpBloquee extends Stream<List<int>>
    implements HttpClientResponse {
  @override
  StreamSubscription<List<int>> listen(
    void Function(List<int> event)? onData, {
    Function? onError,
    void Function()? onDone,
    bool? cancelOnError,
  }) =>
      StreamController<List<int>>().stream.listen(
        onData,
        onError: onError,
        onDone: onDone,
        cancelOnError: cancelOnError,
      );

  @override
  int get statusCode => 200;

  @override
  int get contentLength => -1;

  @override
  HttpClientResponseCompressionState get compressionState =>
      HttpClientResponseCompressionState.notCompressed;

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _RequeteHttpBloquee implements HttpClientRequest {
  @override
  Future<HttpClientResponse> close() async => _ReponseHttpBloquee();

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _ClientHttpBloque implements HttpClient {
  @override
  Future<HttpClientRequest> getUrl(Uri url) async =>
      _RequeteHttpBloquee();

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

class _HttpBloque extends HttpOverrides {
  @override
  HttpClient createHttpClient(SecurityContext? context) =>
      _ClientHttpBloque();
}

class _HttpFaux extends HttpOverrides {
  @override
  HttpClient createHttpClient(SecurityContext? context) => _ClientHttpFaux();
}

/// Faux service, pour la page Camps seulement, même patron
/// que le test T20 : la galerie ne touche pas le réseau.
class _FauxServiceT9 implements ServiceT9 {
  _FauxServiceT9({List<InscriptionBadge> inscriptions = const []})
      : _inscriptions = inscriptions;

  final List<InscriptionBadge> _inscriptions;

  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions =>
      List.unmodifiable(_inscriptions);

  @override
  Member? get membre => Member(
        'Membre Test',
        'CP-TEST-0000',
        '',
        DateTime(2025, 1, 1),
      );

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(
        invocation,
      );
}

Map<String, dynamic> _ligneKairos({
  String datesTexte = '22 au 28 Août 2027',
  String dateDebut = '',
  String dateFin = '',
  String type = 'camp',
}) =>
    {
      'id': 'kairos-2027',
      'nom': 'KAIROS 2027',
      'type': type,
      'date_debut': dateDebut,
      'date_fin': dateFin,
      'dates_texte': datesTexte,
      'image_id': '0ebba1d6',
      'lieu': 'Bonoua',
      'pays': "Côte d'Ivoire",
      'est_kairos': true,
    };

void main() {
  setUp(() => HttpOverrides.global = _HttpFaux());
  tearDown(() => HttpOverrides.global = null);

  group('Repli dates_texte', () {
    test('KAIROS 2027, motif strict, dates à 00h00', () {
      final activites = activitesDepuisEvenements([_ligneKairos()]);
      expect(activites, hasLength(1));
      final camp = activites.single;
      expect(camp.dateDebut, DateTime(2027, 8, 22));
      expect(camp.dateFin, DateTime(2027, 8, 28));
      expect(camp.estKairos, isTrue);
      expect(camp.datesTexte, '22 au 28 Août 2027');
      expect(camp.imageId, '0ebba1d6');
      expect(camp.imageUrl.endsWith('/fichiers/0ebba1d6'), isTrue);
      expect(camp.lieu, "Bonoua, Côte d'Ivoire");
    });

    test('mois sans accent, février et décembre', () {
      final sansAccent =
          activitesDepuisEvenements([_ligneKairos(datesTexte: '22 au 28 Aout 2027')]);
      expect(sansAccent.single.dateDebut, DateTime(2027, 8, 22));
      final fevrier = activitesDepuisEvenements(
          [_ligneKairos(datesTexte: '10 au 12 Fevrier 2027')]);
      expect(fevrier.single.dateDebut, DateTime(2027, 2, 10));
      expect(fevrier.single.dateFin, DateTime(2027, 2, 12));
      final decembre = activitesDepuisEvenements(
          [_ligneKairos(datesTexte: '1 au 5 Décembre 2027')]);
      expect(decembre.single.dateDebut, DateTime(2027, 12, 1));
      expect(decembre.single.dateFin, DateTime(2027, 12, 5));
    });

    test('texte hors motif, null, jamais approximé', () {
      for (final texte in [
        'À confirmer',
        '',
        '22-28 Août 2027',
        'Août 2027',
        '22 au 28 Aout',
        '22 au 28 Août 27',
        'du 22 au 28 Août 2027',
      ]) {
        final activites =
            activitesDepuisEvenements([_ligneKairos(datesTexte: texte)]);
        expect(activites.single.dateDebut, isNull, reason: texte);
        expect(activites.single.dateFin, isNull, reason: texte);
      }
    });

    test('jours impossibles ou fin avant début, null', () {
      for (final texte in [
        '30 au 31 Février 2027',
        '32 au 33 Août 2027',
        '28 au 22 Août 2027',
        '0 au 5 Août 2027',
      ]) {
        final activites =
            activitesDepuisEvenements([_ligneKairos(datesTexte: texte)]);
        expect(activites.single.dateDebut, isNull, reason: texte);
        expect(activites.single.dateFin, isNull, reason: texte);
      }
    });

    test('vraie date, dates_texte ignoré', () {
      final activites = activitesDepuisEvenements([
        _ligneKairos(dateDebut: '2027-09-01', dateFin: '2027-09-05'),
      ]);
      expect(activites.single.dateDebut, DateTime(2027, 9, 1));
      expect(activites.single.dateFin, DateTime(2027, 9, 5));
    });

    test('autre type exclu, tri par date de repli', () {
      final activites = activitesDepuisEvenements([
        _ligneKairos(type: 'actualite'),
        _ligneKairos(),
        {'nom': 'Sans date', 'type': 'camp'},
      ]);
      expect(activites.map((a) => a.titre), ['KAIROS 2027', 'Sans date']);
      expect(activites.last.dateDebut, isNull);
    });
  });

  group('Affiche et compte à rebours', () {
    testWidgets('KAIROS, affiche entière et compte à rebours',
        (tester) async {
      final activites = activitesDepuisEvenements([_ligneKairos()]);
      tester.view.physicalSize = const Size(390, 1200);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(
            child: ActivitesAVenir(activites: activites),
          ),
        ),
      ));
      await tester.pump();
      expect(find.byType(AfficheActivite), findsOneWidget);
      final image = tester.widget<Image>(find.byType(Image));
      expect(image.fit, BoxFit.contain);
      expect(image.height, isNotNull);
      expect(image.height, greaterThan(320));
      final cadre = tester.getSize(
          find.byKey(const ValueKey('afficheActiviteCadre')));
      // Pleine largeur utile de la carte, ratio original.
      expect(cadre.width, closeTo(364, 1));
      expect(cadre.height, closeTo(364 * 1402 / 1122, 1));
      expect(find.text('Prochaine activité dans'), findsOneWidget);
      // Lot F : dates et lieu en une seule ligne.
      expect(find.textContaining('dim. 22 août – sam. 28 août'), findsWidgets);
      expect(find.text('À confirmer'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('carte blanche, bouton S\'inscrire reprend le toucher',
        (tester) async {
      var touches = 0;
      final activites = activitesDepuisEvenements([_ligneKairos()])
          .map((a) => a.avecTap(() => touches++))
          .toList();
      tester.view.physicalSize = const Size(390, 1200);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(
            child: ActivitesAVenir(activites: activites),
          ),
        ),
      ));
      await tester.pump();
      final titre = tester.widget<Text>(find.text('KAIROS 2027').last);
      expect(titre.style?.color, PaletteNouvelle.bleuNuit);
      expect(find.text("S'inscrire à l'événement"), findsOneWidget);
      final bouton =
          tester.widget<FilledButton>(find.byType(FilledButton));
      expect(bouton.style?.backgroundColor?.resolve({}),
          PaletteNouvelle.or);
      expect(bouton.style?.foregroundColor?.resolve({}),
          PaletteNouvelle.bleuNuit);
      expect(tester.getSize(find.byType(FilledButton)).height, 52);
      await tester.tap(find.text("S'inscrire à l'événement"));
      await tester.pump();
      expect(touches, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('sans image, repli pleine largeur avec titre', (tester) async {
      tester.view.physicalSize = const Size(320, 900);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: SingleChildScrollView(
            child: ActivitesAVenir(activites: [
              ActiviteAVenir(
                titre: 'Camp sans affiche',
                dateDebut: DateTime.now().add(const Duration(days: 3)),
                lieu: 'Bonoua',
              ),
            ]),
          ),
        ),
      ));
      await tester.pump();
      expect(find.byType(AfficheActivite), findsOneWidget);
      expect(find.byKey(const ValueKey('afficheActiviteRepli')),
          findsOneWidget);
      expect(find.text('Camp sans affiche'), findsWidgets);
      expect(find.textContaining('Bonoua'), findsWidgets);
      final cadre = tester.getSize(
          find.byKey(const ValueKey('afficheActiviteCadre')));
      expect(cadre.width, closeTo(294, 1));
      expect(cadre.height, closeTo(294 * 1402 / 1122, 1));
      expect(tester.takeException(), isNull);
    });
  });

  group('Affiche pleine largeur, repli et palette camp', () {
    Future<void> pomperCarte(
      WidgetTester tester, {
      required Brightness mode,
      required String suffixe,
    }) async {
      tester.view.physicalSize = const Size(320, 1100);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      // URL unique par cas, sinon le cache image d'un test
      // précédent masque erreur et chargement.
      final activites = [
        ActiviteAVenir(
          titre: 'KAIROS 2027',
          type: 'camp',
          dateDebut: DateTime(2027, 8, 22),
          dateFin: DateTime(2027, 8, 28),
          lieu: "Bonoua, Côte d'Ivoire",
          imageUrl: 'https://exemple.invalid/kairos-$suffixe.png',
          onTap: () {},
        ),
      ];
      await tester.pumpWidget(MaterialApp(
        theme: ThemeData(brightness: mode),
        home: Scaffold(
          body: SingleChildScrollView(
            child: ActivitesAVenir(activites: activites),
          ),
        ),
      ));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 50));
    }

    for (final mode in [Brightness.light, Brightness.dark]) {
      testWidgets(
          'KAIROS 320 px, image en erreur, repli pleine largeur, $mode',
          (tester) async {
        HttpOverrides.global = _HttpErreur();
        debugNetworkImageHttpClientProvider = () => _ClientHttpErreur();
        addTearDown(() {
          HttpOverrides.global = _HttpFaux();
          debugNetworkImageHttpClientProvider = null;
        });
        await pomperCarte(tester, mode: mode, suffixe: 'erreur-$mode');
        // Deux reprises réseau, puis repli du thème.
        for (var i = 0; i < 4; i++) {
          await tester.pump(const Duration(milliseconds: 700));
          await tester.pump(const Duration(milliseconds: 50));
        }
        expect(find.byKey(const ValueKey('afficheActiviteRepli')),
            findsOneWidget);
        expect(find.text('KAIROS 2027'), findsWidgets);
        expect(find.textContaining('Bonoua'), findsWidgets);
        final cadre = tester.getSize(
            find.byKey(const ValueKey('afficheActiviteCadre')));
        expect(cadre.width, closeTo(294, 1));
        expect(cadre.height, closeTo(294 * 1402 / 1122, 1));
        // Dates et lieu en une ligne, bouton or de 52 px.
        expect(find.textContaining('dim. 22 août'), findsWidgets);
        expect(tester.getSize(find.byType(FilledButton)).height, 52);
        debugNetworkImageHttpClientProvider = null;
        expect(tester.takeException(), isNull);
      });

      testWidgets(
          'KAIROS 320 px, chargement, squelette avec titre, $mode',
          (tester) async {
        HttpOverrides.global = _HttpBloque();
        debugNetworkImageHttpClientProvider = () => _ClientHttpBloque();
        addTearDown(() {
          HttpOverrides.global = _HttpFaux();
          debugNetworkImageHttpClientProvider = null;
        });
        await pomperCarte(tester, mode: mode, suffixe: 'chargement-$mode');
        expect(
            find.byKey(const ValueKey('afficheActiviteChargement')),
            findsOneWidget);
        expect(find.text('KAIROS 2027'), findsWidgets);
        final cadre = tester.getSize(
            find.byKey(const ValueKey('afficheActiviteCadre')));
        expect(cadre.width, closeTo(294, 1));
        expect(cadre.height, closeTo(294 * 1402 / 1122, 1));
        debugNetworkImageHttpClientProvider = null;
        expect(tester.takeException(), isNull);
      });
    }

    test('palette camp, bleu nuit blanc or, 3 accents', () {
      expect(CouleursCamp.bleuNuit, const Color(0xFF0B152B));
      expect(CouleursCamp.blanc, Colors.white);
      expect(CouleursCamp.or, const Color(0xFFD4A72C));
      expect(CouleursCamp.fondClair, Colors.white);
      expect(CouleursCamp.fondSombre, const Color(0xFF0B152B));
      final anciennes = {
        Color(0xFF2A0059),
        Color(0xFF190036),
        Color(0xFF3C096C),
        Color(0xFFE8B820),
        Color(0xFFF5D042),
        Color(0xFF14002B),
        Color(0xFF1E063B),
      };
      final bordures = <Color>{};
      for (final c in categoriesCamp) {
        bordures.add(c.bordureClair);
        for (final couleur in [
          c.bordureClair,
          c.bordureSombre,
          c.pastilleFondClair,
          c.pastilleTexteClair,
          c.pastilleFondSombre,
          c.pastilleTexteSombre,
          c.fondClair,
          c.fondSombre,
        ]) {
          expect(anciennes.contains(couleur), isFalse,
              reason: c.cle);
        }
      }
      // 8 catégories, 3 accents de bordure en clair.
      expect(categoriesCamp, hasLength(8));
      expect(bordures, {
        CouleursCamp.bleuNuit,
        CouleursCamp.or,
        CouleursCamp.encreDouce,
      });
      for (final b in couleursBadgeIntervenant) {
        expect(anciennes.contains(b.couleur), isFalse, reason: b.cle);
        expect(anciennes.contains(b.avatarFond), isFalse,
            reason: b.cle);
        expect(anciennes.contains(b.avatarTexte), isFalse,
            reason: b.cle);
      }
    });
  });

  group('Crayon de modification', () {
    Future<void> pomperAccueil(
      WidgetTester tester, {
      required bool estAdmin,
      VoidCallback? onAjouterCamp,
      ValueChanged<ActiviteAVenir>? onModifierCamp,
    }) async {
      tester.view.physicalSize = const Size(390, 2400);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageAccueil(
            activites: activitesDepuisEvenements([_ligneKairos()]),
            campsEstAdmin: estAdmin,
            onAjouterCamp: onAjouterCamp,
            onModifierCamp: onModifierCamp,
            onVoirCamps: () {},
            bandeStories: const SizedBox.shrink(),
          ),
        ),
      ));
      await tester.pump();
      expect(tester.takeException(), isNull);
    }

    testWidgets('admin, ajout et crayon présents, rappels appelés',
        (tester) async {
      var ajouts = 0;
      ActiviteAVenir? modifiee;
      await pomperAccueil(
        tester,
        estAdmin: true,
        onAjouterCamp: () => ajouts++,
        onModifierCamp: (a) => modifiee = a,
      );
      expect(find.text('Voir tout'), findsOneWidget);
      await tester.tap(find.byTooltip('Ajouter un camp'));
      expect(ajouts, 1);
      expect(find.byTooltip('Modifier le camp'), findsOneWidget);
      await tester.tap(find.byTooltip('Modifier le camp'));
      expect(modifiee?.titre, 'KAIROS 2027');
      expect(tester.takeException(), isNull);
    });

    testWidgets('membre simple, accueil inchangé', (tester) async {
      await pomperAccueil(tester, estAdmin: false);
      expect(find.text('Voir tout'), findsOneWidget);
      expect(find.byTooltip('Ajouter un camp'), findsNothing);
      expect(find.byTooltip('Modifier le camp'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('onglet Camps, crayon sur le camp seulement',
        (tester) async {
      ActiviteAVenir? modifiee;
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: [
              ActiviteAVenir(
                titre: 'Camp de test',
                evenementId: 'camp-1',
                type: 'camp',
                dateDebut: DateTime.now().add(const Duration(days: 2)),
                lieu: 'Abidjan',
              ),
              ActiviteAVenir(
                titre: 'Retraite de test',
                evenementId: 'retraite-1',
                type: 'retraite',
                dateDebut: DateTime.now().subtract(const Duration(days: 1)),
                dateFin: DateTime.now().add(const Duration(days: 1)),
                lieu: 'Bonoua',
              ),
            ],
            service: _FauxServiceT9(),
            campsEstAdmin: true,
            onModifierCamp: (a) => modifiee = a,
          ),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.byTooltip('Modifier le camp'), findsOneWidget);
      await tester.tap(find.byTooltip('Modifier le camp'));
      expect(modifiee?.titre, 'Camp de test');
      expect(tester.takeException(), isNull);
    });

    testWidgets('onglet Camps, membre simple, pas de crayon',
        (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: [
              ActiviteAVenir(
                titre: 'Camp de test',
                evenementId: 'camp-1',
                type: 'camp',
                dateDebut: DateTime.now().add(const Duration(days: 2)),
              ),
            ],
            service: _FauxServiceT9(),
          ),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.byTooltip('Modifier le camp'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('fiche du camp, affiche entière', (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: activitesDepuisEvenements([_ligneKairos()]),
            service: _FauxServiceT9(),
            evenementInitialId: 'kairos-2027',
          ),
        ),
      ));
      await tester.pumpAndSettle();
      expect(find.byType(AfficheActivite), findsOneWidget);
      final image = tester.widget<Image>(find.byType(Image));
      expect(image.fit, BoxFit.contain);
      expect(tester.takeException(), isNull);
    });
  });
}
