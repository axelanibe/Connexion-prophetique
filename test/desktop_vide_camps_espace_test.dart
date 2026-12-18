// Desktop vide corrigé, 18 déc. 2026 : Camps et Espace
// structure à partir de 900 px, téléphone inchangé.
// Données de test seulement, jamais les vraies données.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

import 'faux_compta.dart';
import 'nouveau_t18_test.dart' show FauxServiceT18, FauxServiceT9;

/// Faux service T9 minimal pour la page Camps.
class _FauxT9Camps implements ServiceT9 {
  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions => const [];

  @override
  Member? get membre => Member(
        'Membre Test',
        'CP-TEST-0000',
        '',
        DateTime(2025, 1, 1),
      );

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

List<ActiviteAVenir> _activites() {
  final maintenant = DateTime.now();
  ActiviteAVenir activite(
    String titre,
    String id,
    String type,
    int jours,
  ) =>
      ActiviteAVenir(
        titre: titre,
        evenementId: id,
        type: type,
        description: 'Description de test de $titre.',
        tarifFcfa: 15000,
        inscrits: 12,
        nombrePlaces: 50,
        dateDebut: maintenant.add(Duration(days: jours, hours: 3)),
        dateFin: maintenant.add(Duration(days: jours + 3)),
        lieu: 'Abidjan',
      );
  return [
    activite('Camp proche', 'camp-1', 'camp', 2),
    activite('Camp lointain un', 'camp-2', 'camp', 10),
    activite('Camp lointain deux', 'camp-3', 'camp', 20),
    activite('Retraite de test', 'retraite-1', 'retraite', 30),
  ];
}

void main() {
  Future<void> taille(WidgetTester tester, Size size) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  Future<void> pomperCamps(
    WidgetTester tester,
    Size size, {
    List<ActiviteAVenir>? activites,
  }) async {
    await taille(tester, size);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: activites ?? _activites(),
            service: _FauxT9Camps(),
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(tester.takeException(), isNull);
  }

  Future<void> pomperEspace(WidgetTester tester, Size size) async {
    SharedPreferences.setMockInitialValues({});
    await taille(tester, size);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageEspaceStructureNouveau(
            service: FauxServiceT9(),
            serviceT18: FauxServiceT18(),
            serviceCompta: FauxServiceCompta(),
            onOuvrirCamps: () {},
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  }

  group('Camps desktop, 900 px et plus', () {
    testWidgets('héros affiche et compte à rebours, grille deux colonnes',
        (tester) async {
      await pomperCamps(tester, const Size(1280, 1200));

      expect(find.byKey(const ValueKey('campDesktopHero')), findsOneWidget);
      expect(find.byKey(const ValueKey('compteAReboursCamp')), findsOneWidget);
      expect(find.text('Prochaine activité dans'), findsOneWidget);

      final affiche =
          tester.getRect(find.byKey(const ValueKey('afficheActiviteCadre')));
      expect(affiche.width, 320);
      expect(affiche.height, lessThanOrEqualTo(420));
      final rebours =
          tester.getRect(find.byKey(const ValueKey('compteAReboursCamp')));
      expect(rebours.left, greaterThan(affiche.right));

      // Règlement à droite du titre, pas une rangée vide.
      expect(tester.getTopLeft(find.text('Règlement intérieur du camp')).dx,
          greaterThan(700));

      // Les deux autres camps côte à côte, demi-largeur.
      final un = tester.getTopLeft(find.text('Camp lointain un'));
      final deux = tester.getTopLeft(find.text('Camp lointain deux'));
      expect((un.dy - deux.dy).abs(), lessThan(2));
      expect(deux.dx - un.dx, greaterThan(400));
      final carte = find.ancestor(
        of: find.text('Camp lointain un'),
        matching: find.byType(InkWell),
      );
      expect(tester.getSize(carte.first).width, lessThan(640));

      // Aucune activité en double, quatre inscriptions.
      expect(find.text('S’inscrire'), findsNWidgets(4));
      await tester.pumpWidget(const SizedBox.shrink());
    });

    testWidgets('un seul camp remplit le héros, sans doublon', (tester) async {
      await pomperCamps(
        tester,
        const Size(900, 900),
        activites: [_activites().first],
      );
      expect(find.byKey(const ValueKey('campDesktopHero')), findsOneWidget);
      expect(find.byKey(const ValueKey('compteAReboursCamp')), findsOneWidget);
      expect(find.text('S’inscrire'), findsOneWidget);
      final affiche =
          tester.getRect(find.byKey(const ValueKey('afficheActiviteCadre')));
      expect(affiche.height, lessThanOrEqualTo(420));
      await tester.pumpWidget(const SizedBox.shrink());
    });

    testWidgets('détail desktop, affiche et informations côte à côte',
        (tester) async {
      await pomperCamps(
        tester,
        const Size(1280, 1000),
        activites: [_activites().first],
      );
      await tester.tap(find.byKey(const ValueKey('campDesktopHero')));
      await tester.pump();
      await tester.pump();

      expect(find.text('Retour aux camps'), findsOneWidget);
      final affiche =
          tester.getRect(find.byKey(const ValueKey('afficheActiviteCadre')));
      expect(affiche.width, 320);
      expect(tester.getTopLeft(find.text('Programme')).dx,
          greaterThan(affiche.right));
      // Actions en deux colonnes, offrir à droite.
      expect(tester.getTopLeft(find.text('S’inscrire')).dx, lessThan(200));
      expect(
          tester.getTopLeft(find.text('Offrir ce camp')).dx, greaterThan(600));
      expect(tester.takeException(), isNull);
    });

    testWidgets('téléphone inchangé, ni héros ni compte à rebours',
        (tester) async {
      await pomperCamps(tester, const Size(390, 1600));
      expect(find.byKey(const ValueKey('campDesktopHero')), findsNothing);
      expect(find.byKey(const ValueKey('compteAReboursCamp')), findsNothing);
      expect(find.byKey(const ValueKey('afficheActiviteCadre')), findsNothing);
      final proche = tester.getTopLeft(find.text('Camp proche'));
      final lointain = tester.getTopLeft(find.text('Camp lointain un'));
      expect(lointain.dy, greaterThan(proche.dy + 50));
      final carte = find.ancestor(
        of: find.text('Camp proche'),
        matching: find.byType(InkWell),
      );
      expect(tester.getSize(carte.first).width, greaterThan(340));
    });
  });

  group('Espace structure desktop, 900 px et plus', () {
    testWidgets('solde étalé, établissements en grille, onglets étalés',
        (tester) async {
      await pomperEspace(tester, const Size(1280, 1100));

      final solde =
          tester.getRect(find.byKey(const ValueKey('carteSoldeAdmin')));
      expect(solde.width, greaterThan(1100));
      final entrees = find.descendant(
        of: find.byKey(const ValueKey('carteSoldeAdmin')),
        matching: find.text('Entrées'),
      );
      expect(entrees, findsOneWidget);
      expect(tester.getTopLeft(entrees).dx, greaterThan(400));
      final depenses = find.descendant(
        of: find.byKey(const ValueKey('carteSoldeAdmin')),
        matching: find.text('Dépenses'),
      );
      expect(tester.getTopLeft(depenses).dx, greaterThan(800));

      final groupe = tester.getTopLeft(find.text('Groupe Scolaire Test'));
      final college = tester.getTopLeft(find.text('Collège Test'));
      expect((groupe.dy - college.dy).abs(), lessThan(2));
      expect(college.dx - groupe.dx, greaterThan(400));

      expect(tester.getTopLeft(find.text('PUBLIER')).dx, greaterThan(900));
    });

    testWidgets('finances, origines et journal côte à côte', (tester) async {
      await pomperEspace(tester, const Size(1280, 1100));
      await tester.tap(find.text('Finances').first);
      await tester.pumpAndSettle();

      expect(tester.getTopLeft(find.text('Entrées par origine')).dx,
          lessThan(200));
      expect(tester.getTopLeft(find.text('Journal des opérations')).dx,
          greaterThan(600));
      // KPI repris dans la carte du solde, pas en doublon.
      expect(find.text('Entrées'), findsOneWidget);
      expect(tester.getTopLeft(find.text('Entrées')).dx, greaterThan(400));
      expect(find.text('+ Nouvelle opération'), findsOneWidget);
    });

    testWidgets('bureau en grille, recherche à droite', (tester) async {
      await pomperEspace(tester, const Size(1280, 1100));
      await tester.tap(find.text('Bureau').first);
      await tester.pumpAndSettle();

      final structure = tester.getTopLeft(find.text('Structure').first);
      final national = tester.getTopLeft(find.text('Bureau national'));
      expect((structure.dy - national.dy).abs(), lessThan(2));
      expect(national.dx - structure.dx, greaterThan(400));
      expect(
          tester.getTopLeft(find.byType(TextField).first).dx, greaterThan(700));
    });

    testWidgets('scolarité, deux cartes côte à côte', (tester) async {
      await pomperEspace(tester, const Size(1280, 1100));
      await tester.tap(find.text('Scolarité').first);
      await tester.pumpAndSettle();

      final parents = tester.getTopLeft(find.text('Vue Parents'));
      final notes = tester.getTopLeft(find.text('Saisie Notes'));
      expect((parents.dy - notes.dy).abs(), lessThan(2));
      expect(notes.dx - parents.dx, greaterThan(400));
    });

    testWidgets('seuil exact 900, grille et chiffres sans débordement',
        (tester) async {
      await pomperEspace(tester, const Size(900, 1100));
      expect(
        find.descendant(
          of: find.byKey(const ValueKey('carteSoldeAdmin')),
          matching: find.text('Entrées'),
        ),
        findsOneWidget,
      );
      final groupe = tester.getTopLeft(find.text('Groupe Scolaire Test'));
      final college = tester.getTopLeft(find.text('Collège Test'));
      expect((groupe.dy - college.dy).abs(), lessThan(2));
      expect(college.dx, greaterThan(groupe.dx + 300));
    });

    testWidgets('téléphone inchangé, solde seul et cartes empilées',
        (tester) async {
      await pomperEspace(tester, const Size(390, 1100));

      final solde =
          tester.getRect(find.byKey(const ValueKey('carteSoldeAdmin')));
      expect(solde.width, lessThan(380));
      expect(
        find.descendant(
          of: find.byKey(const ValueKey('carteSoldeAdmin')),
          matching: find.text('Entrées'),
        ),
        findsNothing,
      );
      final groupe = tester.getTopLeft(find.text('Groupe Scolaire Test'));
      final college = tester.getTopLeft(find.text('Collège Test'));
      expect(college.dy, greaterThan(groupe.dy + 50));
    });
  });
}
