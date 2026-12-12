import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/page_cours_bibliques.dart';
import 'package:connexion_prophetique/nouveau/page_jeux_bibliques.dart';
import 'package:connexion_prophetique/nouveau/page_mes_presences.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/roles_acces.dart';
import 'package:connexion_prophetique/nouveau/panneau_validation_cours.dart';
import 'package:connexion_prophetique/nouveau/service_cours_bibliques.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qr_flutter/qr_flutter.dart';
import 'package:shared_preferences/shared_preferences.dart';

class _ApiLot extends ApiClient {
  
  @override
  String? get membreId => 'moi';
  Map<String, dynamic>? duelCree;
  @override
  Future<List<Map<String, dynamic>>> chercherMembresParNomOuMatricule(
    String q,
  ) async => [
    {
      'id': 'autre',
      'nom_complet': 'Membre Test',
      'matricule': 'CP-MT-1',
      'etablissement': 'Cellule Test',
    },
  ];
  @override
  Future<Map<String, dynamic>> jeuxCreerDuel({
    String? adversaireId,
    required String langue,
  }) async {
    duelCree = {'adversaireId': adversaireId, 'langue': langue};
    return {'id': 'd1', 'code': 'ABC123'};
  }

  @override
  Future<List<Map<String, dynamic>>> jeuxDuels() async => [
    {
      'id': 'd2',
      'code': 'XYZ789',
      'statut': 'invite',
      'adversaire_id': 'moi',
      'challenger_nom': 'Membre Test',
      'expire_le': '2026-12-14T00:00:00Z',
    },
  ];
  @override
  Future<List<Map<String, dynamic>>> jeuxDefisCellule() async => [];
  @override
  Future<List<Map<String, dynamic>>> jeuxAidesCelluleEnAttente() async => [];
  @override
  Future<Map<String, dynamic>> jeuxClassement(String portee) async => {};
  @override
  Future<Map<String, dynamic>> jeuxProgression() async => {};
  @override
  Future<List<Map<String, dynamic>>> fetchValidationCours() async => [
    {
      'id': 'thirdmill-dieu',
      'titre': 'Nous croyons en Dieu',
      'type': 'externe',
      'source': 'Thirdmill',
      'format': 'Vidéo',
      'langue': 'fr',
      'droit': 'Téléchargement autorisé',
      'doctrine': 'Réformée',
      'etat': 'relecture',
      'points': [true, true, true, true, true, false],
      'remarques': '',
      'lien': 'https://nexus.thirdmill.org/fr/explore',
    },
  ];
}

class _ServiceCoursLot implements ServiceCoursBibliques {
  @override
  bool get connecte => true;
  @override
  Future<Set<String>> leconsTerminees() async => {};
  @override
  Future<void> validerLecon(String leconId, int bonnes) async {}
  @override
  Future<List<Map<String, dynamic>>> coursPublies() async => [
    {
      'id': 'thirdmill-dieu',
      'type': 'externe',
      'etat': 'publie',
      'titre': 'Nous croyons en Dieu',
      'source': 'Thirdmill',
      'format': 'Vidéo',
      'droit': 'Téléchargement autorisé',
      'doctrine': 'Réformée',
      'lien': 'https://nexus.thirdmill.org/fr/explore',
    },
  ];
}

Widget _app(Widget child, {Brightness b = Brightness.light}) => MaterialApp(
  theme: ThemeData(brightness: b),
  home: Scaffold(body: child),
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    langueNotifier.value = 'fr';
  });

  testWidgets('QR carte encastré noir blanc marge fine tuile remplie',
      (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    for (final luminosite in Brightness.values) {
      await tester.pumpWidget(
        _app(
          const Center(
            child: QrCarteSigne(matricule: 'CP-AA-2526', taille: 60),
          ),
          b: luminosite,
        ),
      );
      final tuile = tester.widget<DecoratedBox>(
        find.descendant(
          of: find.byKey(const ValueKey('qrCarteNoirBlanc')),
          matching: find.byType(DecoratedBox),
        ),
      );
      final decoration = tuile.decoration as BoxDecoration;
      expect(decoration.color, Colors.white);
      expect(
        (decoration.borderRadius! as BorderRadius).topLeft.x,
        closeTo(7.2, 0.001),
      );
      expect(decoration.boxShadow, isNull);
      final bordure = decoration.border! as Border;
      expect(bordure.top.width, 0.75);
      expect(bordure.top.color.a, closeTo(0.55, 0.01));
      final qr = tester.widget<QrImageView>(find.byType(QrImageView));
      expect(qr.size, closeTo(55.2, 0.001));
      expect(qr.padding, EdgeInsets.zero);
      final modules = qr.size! - qr.padding.horizontal;
      expect(modules / 60, greaterThanOrEqualTo(0.88));
      expect(qr.backgroundColor, Colors.white);
      expect(qr.eyeStyle.color, Colors.black);
      expect(qr.dataModuleStyle.color, Colors.black);
      expect(qr.gapless, isTrue);
      expect(tester.getSize(find.byKey(const ValueKey('qrCarteNoirBlanc'))),
          const Size(60, 60));
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('scan Présences rôle accueil seulement, Plus sans scan', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    var scan = 0;
    await tester.pumpWidget(
      _app(
        PageMesPresences(
          role: RoleCompte.accueil,
          onScanner: () => scan++,
        ),
        b: Brightness.dark,
      ),
    );
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.byKey(const ValueKey('scannerCartePresences')), findsOneWidget);
    expect(find.text('Scanner une carte'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('scannerCartePresences')));
    expect(scan, 1);
    expect(tester.takeException(), isNull);

    await tester.pumpWidget(
      _app(
        PageMesPresences(
          role: RoleCompte.membre,
          onScanner: () {},
        ),
      ),
    );
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.byKey(const ValueKey('scannerCartePresences')), findsNothing);

    await tester.pumpWidget(
      _app(
        PagePlus(role: RoleCompte.accueil, onNaviguer: (_) {}),
      ),
    );
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Scan accueil'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('duel recherche membre invitation et accepter refuser', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(390, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final ancien = api; api = _ApiLot(); addTearDown(() => api = ancien);
    final apiLot = api as _ApiLot;
    await tester.pumpWidget(_app(const PageJeuxBibliques()));
    await tester.pumpAndSettle();
    expect(find.text('Défier un membre'), findsOneWidget);
    expect(find.text('Code de secours'), findsOneWidget);
    expect(find.text('Accepter'), findsOneWidget);
    expect(find.text('Refuser'), findsOneWidget);
    await tester.tap(find.text('Défier un membre'));
    await tester.pumpAndSettle();
    await tester.enterText(
      find.byKey(const ValueKey('rechercheMembreDuel')),
      'Membre',
    );
    await tester.testTextInput.receiveAction(TextInputAction.search);
    await tester.pumpAndSettle();
    expect(find.text('Membre Test'), findsWidgets);
    await tester.tap(find.text('Défier').last);
    await tester.pumpAndSettle();
    expect(apiLot.duelCree?['adversaireId'], 'autre');
    expect(find.textContaining('Invitation envoyée'), findsOneWidget);
  });

  testWidgets('validation cours valider bloqué avant six points', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final ancien = api; api = _ApiLot(); addTearDown(() => api = ancien);
    await tester.pumpWidget(
      _app(const SingleChildScrollView(child: PanneauValidationCours()), b: Brightness.dark),
    );
    await tester.pumpAndSettle();
    expect(find.text('Nous croyons en Dieu'), findsOneWidget);
    expect(find.textContaining('Thirdmill'), findsWidgets);
    final bouton = tester.widget<FilledButton>(
      find.byKey(const ValueKey('validerCours-thirdmill-dieu')),
    );
    expect(bouton.onPressed, isNull);
    expect(find.textContaining('Valider reste bloqué'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('cours membre publiés seulement et externe affiché', (
    tester,
  ) async {
    tester.view.physicalSize = const Size(320, 1000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      _app(PageCoursBibliques(service: _ServiceCoursLot())),
    );
    await tester.pumpAndSettle();
    expect(find.text('Découvrir la Bible'), findsNothing);
    expect(find.text('Cours externes'), findsOneWidget);
    expect(find.text('Nous croyons en Dieu'), findsOneWidget);
    expect(find.textContaining('Réformée'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
