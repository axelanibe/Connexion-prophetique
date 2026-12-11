// Tests de la tranche T14, Mes paiements et correction admin,
// 26 nov. 2026. Les paiements et membres ci-dessous sont des
// données de test, jamais de vrais paiements ni de vrais membres.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/page_cotisations.dart';
import 'package:connexion_prophetique/nouveau/page_fiche_membre.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';
import 'package:connexion_prophetique/nouveau/service_t14.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

PaiementMembre _paiementTest({
  required String reference,
  required String type,
  required int montant,
  required String statut,
  String mois = '',
  String camp = '',
  int versement = 0,
}) =>
    PaiementMembre(
      id: 'p-$reference',
      reference: reference,
      type: type,
      montantFcfa: montant,
      statut: statut,
      moyen: 'Wave',
      creeLe: DateTime(2026, 11, 10),
      confirmeLe:
          statut == 'confirme' ? DateTime(2026, 11, 10) : null,
      campNom: camp,
      numeroVersement: versement,
      moisCible: mois,
      lignes: const [],
      beneficiaireNom: '',
      donateurNom: '',
      roleDon: '',
      messageDon: '',
    );

MembreAdmin _membreTest({
  required String id,
  required String nom,
  String adhesion = '',
  String etablissement = 'Bureau national',
}) =>
    MembreAdmin(
      id: id,
      matricule: 'CP-T$id-2526',
      nomComplet: nom,
      fonction: 'Membre',
      etablissementId: 'e1',
      etablissement: etablissement,
      cotisationStatut: 'confirme',
      dernierPaiementCotisation: DateTime(2026, 11, 5),
      photo: null,
      valideJusqua: '2027-10-01',
      inscritLe: '2025-10-01',
      statutAdhesion: adhesion,
      dateNaissance: '1990-05-12',
      telephone: '+225 01020304',
      email: 'membre@test.example',
      roleCompte: 'membre',
    );

class _FauxServiceT14 implements ServiceT14 {
  _FauxServiceT14({this.vide = false});
  final bool vide;

  final _paiements = <PaiementMembre>[
    _paiementTest(
        reference: 'FACT-1', type: 'carte', montant: 1000, statut: 'confirme'),
    _paiementTest(
        reference: 'COT-2',
        type: 'cotisation',
        montant: 1000,
        statut: 'en_attente',
        mois: '2026-11'),
    _paiementTest(
        reference: 'DON-3', type: 'don', montant: 5000, statut: 'refuse'),
  ];

  final _membres = <MembreAdmin>[
    _membreTest(id: 'a', nom: 'Membre Test A'),
    _membreTest(id: 'b', nom: 'Membre Test B', adhesion: 'validee'),
  ];

  var _etablissements = const [
    EtablissementChoix(id: 'e1', nom: 'Bureau national'),
    EtablissementChoix(id: 'e2', nom: 'Établissement test'),
  ];

  final corrigerAppels = <Map<String, String?>>[];
  final validerAppels = <String>[];
  final suspendreAppels = <Map<String, String>>[];

  @override
  Future<void> chargerPaiements() async {}

  @override
  List<PaiementMembre> get paiements =>
      vide ? const [] : List.unmodifiable(_paiements);

  @override
  Future<List<int>?> telechargerFacture(String reference) async =>
      [1, 2, 3];

  @override
  Future<void> chargerEtablissements() async {}

  @override
  List<EtablissementChoix> get etablissements =>
      List.unmodifiable(_etablissements);

  @override
  Future<void> chargerMembresAdmin() async {}

  @override
  bool get accesAdminMembres => true;

  @override
  List<MembreAdmin> get membresAdmin =>
      vide ? const [] : List.unmodifiable(_membres);

  @override
  Future<MembreAdmin?> chargerDetailMembre(String membreId) async {
    for (final m in _membres) {
      if (m.id == membreId) return m;
    }
    return null;
  }

  @override
  Future<bool> corrigerMembre({
    required String membreId,
    required String nomComplet,
    String? dateNaissance,
    String? etablissementId,
  }) async {
    corrigerAppels.add({
      'membreId': membreId,
      'nom': nomComplet,
      'naissance': dateNaissance,
      'etablissement': etablissementId,
    });
    return true;
  }

  @override
  Future<bool> validerAdhesion(String membreId) async {
    validerAppels.add(membreId);
    return true;
  }

  @override
  Future<bool> suspendreAdhesion(String membreId, String motif) async {
    suspendreAppels.add({'membreId': membreId, 'motif': motif});
    return true;
  }
}

Future<void> _pomper(
  WidgetTester tester,
  Widget page,
) async {
  tester.view.physicalSize = const Size(800, 2400);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
  await tester.pumpWidget(MaterialApp(home: page));
  await tester.pumpAndSettle();
}

void main() {
  group('T14, modèles', () {
    test('libellés des paiements et facture', () {
      final carte = _paiementTest(
          reference: 'FACT-1',
          type: 'carte',
          montant: 1000,
          statut: 'confirme');
      expect(carte.libelle, 'Carte de membre');
      expect(carte.libelleStatut, 'Confirmé');
      expect(carte.peutTelechargerFacture, true);
      final cotisation = _paiementTest(
          reference: 'COT-2',
          type: 'cotisation',
          montant: 1000,
          statut: 'en_attente',
          mois: '2026-11');
      expect(cotisation.libelle, 'Cotisation 2026-11');
      expect(cotisation.libelleStatut, 'En attente');
      expect(cotisation.peutTelechargerFacture, false);
      final camp = _paiementTest(
          reference: 'CAMP-4',
          type: 'camp',
          montant: 2500,
          statut: 'confirme',
          camp: 'Kairos',
          versement: 2);
      expect(camp.libelle, 'Camp Kairos');
      expect(camp.detail, 'Versement n°2');
      expect(camp.peutTelechargerFacture, true);
      final refuse = _paiementTest(
          reference: 'DON-3',
          type: 'don',
          montant: 5000,
          statut: 'refuse');
      expect(refuse.libelleStatut, 'Refusé');
      expect(refuse.peutTelechargerFacture, false);
    });

    test('libellés membre admin et règles du nom', () {
      final membre = _membreTest(id: 'a', nom: 'Membre Test A');
      expect(membre.libelleAdhesion, 'Adhésion non validée');
      expect(membre.adhesionValidee, false);
      expect(membre.libelleCotisation, 'Cotisation confirmée');
      expect(
          _membreTest(id: 'b', nom: 'Membre Test B', adhesion: 'validee')
              .libelleAdhesion,
          'Adhésion validée');
      expect(
          _membreTest(id: 'b', nom: 'Membre Test B', adhesion: 'suspendue')
              .libelleAdhesion,
          'Adhésion suspendue');
      expect(nomDeuxMots('Axel'), false);
      expect(nomDeuxMots('Axel Anibe'), true);
      expect(nomMajuscules('  axel   anibe '), 'AXEL ANIBE');
      expect(isoDepuisDate(DateTime(1990, 5, 12)), '1990-05-12');
      expect(dateIsoVersDate('1990-05-12'), DateTime(1990, 5, 12));
      expect(dateIsoVersDate(''), null);
    });
  });

  group('T14, Mes cotisations', () {
    testWidgets('historique affiché, facture seulement si confirmé',
        (tester) async {
      await _pomper(
          tester, PageCotisations(service: _FauxServiceT14()));
      expect(find.text('Mes paiements'), findsOneWidget);
      expect(find.text('Carte de membre'), findsOneWidget);
      expect(find.text('Cotisation 2026-11'), findsOneWidget);
      expect(find.text('Don'), findsOneWidget);
      expect(find.text('1 000 FCFA'), findsWidgets);
      expect(find.text('Confirmé'), findsOneWidget);
      expect(find.text('En attente'), findsOneWidget);
      expect(find.text('Refusé'), findsOneWidget);
      expect(find.text('Facture'), findsOneWidget);
    });

    testWidgets('aucun paiement, état honnête', (tester) async {
      await _pomper(tester,
          PageCotisations(service: _FauxServiceT14(vide: true)));
      expect(find.text('Aucun paiement pour le moment.'), findsOneWidget);
      expect(find.text('Facture'), findsNothing);
    });
  });

  group('T14, Espace structure, Membres', () {
    testWidgets('liste et recherche locale', (tester) async {
      await _pomper(
          tester,
          PageGererMembres(
            serviceT14: _FauxServiceT14(),
            serviceT18: FauxServiceT18(),
          ));
      expect(find.text('Membre Test A'), findsOneWidget);
      expect(find.text('Membre Test B'), findsOneWidget);
      await tester.enterText(
          find.widgetWithText(
              TextField, 'Nom ou matricule du membre…'),
          'test b');
      await tester.pumpAndSettle();
      expect(find.text('Membre Test B'), findsOneWidget);
      expect(find.text('Membre Test A'), findsNothing);
    });

    testWidgets('les trois actions vivent dans la roue radiale',
        (tester) async {
      // Trois actions dans la roue radiale, ouverte par un bouton
      // flottant bleu nuit à bordure or, en bas à droite.
      // Les pastilles de la roue sont dans l'arbre même
      // fermée, opacité 0, elles deviennent visibles à
      // l'ouverture.
      Finder boutonFlottant() => find.byWidgetPredicate(
            (w) => w is InkWell && w.child is Center,
          );
      double opaciteNoeud(String libelle) {
        final noeud = tester.widget<AnimatedOpacity>(
          find
              .ancestor(
                of: find.text(libelle),
                matching: find.byType(AnimatedOpacity),
              )
              .first,
        );
        return noeud.opacity;
      }

      await _pomper(
        tester,
        PageGererMembres(
          serviceT14: _FauxServiceT14(),
          serviceT18: FauxServiceT18(),
        ),
      );
      expect(opaciteNoeud('Toutes les cartes'), 0);
      expect(opaciteNoeud('Exporter les fiches'), 0);
      expect(find.text('Fiches imprimables'), findsNothing);
      expect(opaciteNoeud('Imprimer la liste'), 0);
      await tester.tap(boutonFlottant());
      await tester.pumpAndSettle();
      expect(opaciteNoeud('Toutes les cartes'), 1);
      expect(opaciteNoeud('Exporter les fiches'), 1);
      expect(find.text('Fiches imprimables'), findsNothing);
      expect(opaciteNoeud('Imprimer la liste'), 1);
    });

    testWidgets('roue ouverte : libellés entiers, sans chevauchement, '
        'icônes présentes', (tester) async {
      // 8 déc. 2026 au soir, capture d'Axel 22 h 12 : les libellés
      // se chevauchaient, deux cercles étaient vides, le voile
      // grisait tout l'écran.
      Finder boutonFlottant() => find.byWidgetPredicate(
            (w) => w is InkWell && w.child is Center,
          );
      await _pomper(
        tester,
        PageGererMembres(
          serviceT14: _FauxServiceT14(),
          serviceT18: FauxServiceT18(),
        ),
      );
      await tester.tap(boutonFlottant());
      await tester.pumpAndSettle();
      const libelles = [
        'Toutes les cartes',
        'Exporter les fiches',
        'Imprimer la liste',
      ];
      final rects = <Rect>[];
      for (final libelle in libelles) {
        expect(find.text(libelle), findsOneWidget);
        final rect = tester.getRect(find.text(libelle));
        expect(rect.left, greaterThanOrEqualTo(0));
        expect(rect.right, lessThanOrEqualTo(800));
        expect(rect.top, greaterThanOrEqualTo(0));
        expect(rect.bottom, lessThanOrEqualTo(2400));
        rects.add(rect);
        final noeud = find.ancestor(
          of: find.text(libelle),
          matching: find.byType(GestureDetector),
        );
        expect(
          find.descendant(of: noeud.first, matching: find.byType(Icon)),
          findsOneWidget,
        );
      }
      for (var i = 0; i < rects.length; i++) {
        for (var j = i + 1; j < rects.length; j++) {
          expect(rects[i].overlaps(rects[j]), isFalse,
              reason: '${libelles[i]} chevauche ${libelles[j]}');
        }
      }
      expect(
        find.byWidgetPredicate(
          (w) => w is Icon && w.icon == LucideIcons.rotateCw,
        ),
        findsOneWidget,
      );
      expect(
        find.byWidgetPredicate(
          (w) => w is Icon && w.icon == LucideIcons.table,
        ),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('roue ouverte sur téléphone 390 px : libellés entiers',
        (tester) async {
      // La police de test rend chaque caractère à 1 em, soit
      // environ le double de la police du téléphone : le bord
      // gauche des libellés et la largeur des listes
      // déroulantes ne sont pas vérifiables ici. La capture
      // d'Axel montre que les deux tiennent sur son téléphone.
      // Ce test vérifie à 390 px ce que la capture signalait :
      // les libellés ne se chevauchent pas et chaque nœud a
      // son icône. Le libellé entier et visible est vérifié
      // par le test à 800 px.
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(MaterialApp(
        home: PageGererMembres(
          serviceT14: _FauxServiceT14(),
          serviceT18: FauxServiceT18(),
        ),
      ));
      await tester.pumpAndSettle();
      await tester.tap(find.byWidgetPredicate(
        (w) => w is InkWell && w.child is Center,
      ));
      await tester.pumpAndSettle();
      const libelles = [
        'Toutes les cartes',
        'Exporter les fiches',
        'Imprimer la liste',
      ];
      final rects = <Rect>[];
      for (final libelle in libelles) {
        expect(find.text(libelle), findsOneWidget);
        rects.add(tester.getRect(find.text(libelle)));
        final noeud = find.ancestor(
          of: find.text(libelle),
          matching: find.byType(GestureDetector),
        );
        expect(
          find.descendant(of: noeud.first, matching: find.byType(Icon)),
          findsOneWidget,
        );
      }
      for (var i = 0; i < rects.length; i++) {
        for (var j = i + 1; j < rects.length; j++) {
          expect(rects[i].overlaps(rects[j]), isFalse,
              reason: '${libelles[i]} chevauche ${libelles[j]}');
        }
      }
      expect(
        find.byWidgetPredicate(
          (w) => w is Icon && w.icon == LucideIcons.rotateCw,
        ),
        findsOneWidget,
      );
      expect(
        find.byWidgetPredicate(
          (w) => w is Icon && w.icon == LucideIcons.table,
        ),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });
  });

  group('T14, roue déplaçable', () {
    Future<void> pomperRoue(WidgetTester tester, double largeur) async {
      tester.view.physicalSize = Size(largeur, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(MaterialApp(
        home: PageGererMembres(
          serviceT14: _FauxServiceT14(),
          serviceT18: FauxServiceT18(),
        ),
      ));
      await tester.pumpAndSettle();
    }

    testWidgets('320, 360, 390 : 3 actions, aucun chevauchement',
        (tester) async {
      for (final largeur in [320.0, 360.0, 390.0]) {
        SharedPreferences.setMockInitialValues({});
        await pomperRoue(tester, largeur);
        final centre =
            tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
        expect(centre.dx, largeur - 41);
        expect(centre.dy, 844 - 47);
        await tester.tap(find.byKey(const ValueKey('boutonRoueMembres')));
        await tester.pumpAndSettle();
        final libelles = [
          'Toutes les cartes',
          largeur < 360 ? 'Exporter fiches' : 'Exporter les fiches',
          'Imprimer la liste',
        ];
        final rects = [for (final l in libelles) tester.getRect(find.text(l))];
        for (var i = 0; i < rects.length; i++) {
          for (var j = i + 1; j < rects.length; j++) {
            expect(rects[i].overlaps(rects[j]), isFalse,
                reason: '$largeur px : ${libelles[i]} / ${libelles[j]}');
          }
        }
        expect(find.text('Fiches imprimables'), findsNothing);
        expect(tester.takeException(), isNull);
        await tester.pumpWidget(const SizedBox.shrink());
        await tester.pumpAndSettle();
      }
    });

    testWidgets('glisser déplace le bouton et persiste la position',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await pomperRoue(tester, 390);
      final avant =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      await tester.drag(
          find.byKey(const ValueKey('boutonRoueMembres')),
          const Offset(-30, -200));
      await tester.pumpAndSettle();
      final apres =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      expect(apres.dx, lessThan(avant.dx));
      expect(apres.dy, lessThan(avant.dy - 150));
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.getDouble('roue_membres_x'), isNotNull);
      expect(prefs.getDouble('roue_membres_y'), isNotNull);
      await tester.pumpWidget(const SizedBox.shrink());
      await tester.pumpAndSettle();
      await pomperRoue(tester, 390);
      final relu =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      expect(relu.dx, closeTo(apres.dx, 1));
      expect(relu.dy, closeTo(apres.dy, 1));
      expect(tester.takeException(), isNull);
    });
  });

  group('T14, fiche membre', () {
    testWidgets('détail, Corriger et Valider l’adhésion', (tester) async {
      final service = _FauxServiceT14();
      await _pomper(
          tester,
          PageFicheMembreAdmin(
              service: service, membreId: 'a', nomInitial: 'Membre Test A'));
      expect(find.text('Membre Test A'), findsOneWidget);
      expect(find.textContaining('CP-Ta-2526'), findsOneWidget);
      expect(find.text('Adhésion non validée'), findsOneWidget);
      expect(find.text('Cotisation confirmée'), findsOneWidget);
      expect(find.text('Valider l’adhésion'), findsOneWidget);
      expect(find.text('Suspendre'), findsNothing);
      expect(find.text('Corriger'), findsOneWidget);
    });

    testWidgets('adhésion validée, Suspendre seulement', (tester) async {
      await _pomper(
          tester,
          PageFicheMembreAdmin(
              service: _FauxServiceT14(),
              membreId: 'b',
              nomInitial: 'Membre Test B'));
      expect(find.text('Adhésion validée'), findsOneWidget);
      expect(find.text('Suspendre'), findsOneWidget);
      expect(find.text('Valider l’adhésion'), findsNothing);
    });

    testWidgets('Corriger refuse un seul mot, accepte deux mots',
        (tester) async {
      final service = _FauxServiceT14();
      await _pomper(
          tester,
          PageFicheMembreAdmin(
              service: service, membreId: 'a', nomInitial: 'Membre Test A'));
      await tester.tap(find.text('Corriger'));
      await tester.pumpAndSettle();
      expect(find.text('Corriger les informations'), findsOneWidget);
      await tester.enterText(
          find.byKey(const ValueKey('corriger-membre-nom')), 'Seul');
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Écris ton prénom et ton nom.'), findsOneWidget);
      expect(service.corrigerAppels, isEmpty);
      await tester.enterText(
          find.byKey(const ValueKey('corriger-membre-nom')),
          'Nouveau Nom');
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(service.corrigerAppels.length, 1);
      expect(service.corrigerAppels.first['nom'], 'NOUVEAU NOM');
      expect(service.corrigerAppels.first['naissance'], '1990-05-12');
    });

    testWidgets('Valider l’adhésion après confirmation', (tester) async {
      final service = _FauxServiceT14();
      await _pomper(
          tester,
          PageFicheMembreAdmin(
              service: service, membreId: 'a', nomInitial: 'Membre Test A'));
      await tester.tap(find.text('Valider l’adhésion'));
      await tester.pumpAndSettle();
      expect(find.text('Valider l’adhésion ?'), findsOneWidget);
      await tester.tap(find.text('Valider'));
      await tester.pumpAndSettle();
      expect(service.validerAppels, ['a']);
    });

    testWidgets('Suspendre avec motif', (tester) async {
      final service = _FauxServiceT14();
      await _pomper(
          tester,
          PageFicheMembreAdmin(
              service: service, membreId: 'b', nomInitial: 'Membre Test B'));
      await tester.tap(find.text('Suspendre'));
      await tester.pumpAndSettle();
      expect(find.text('Suspendre l’adhésion ?'), findsOneWidget);
      await tester.enterText(
          find.widgetWithText(TextField, 'Motif (obligatoire)'),
          'Motif test');
      await tester.tap(find.text('Suspendre').last);
      await tester.pumpAndSettle();
      expect(service.suspendreAppels.length, 1);
      expect(service.suspendreAppels.first['motif'], 'Motif test');
    });
  });
}
