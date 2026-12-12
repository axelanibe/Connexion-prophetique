// Lots 1 à 3, 11 déc. 2026 au soir, maquettes validées.
// Programme camp repère En direct, contrôle admin fond
// serveur, retouche roue Gérer les membres. Données de
// test seulement.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/design_config.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_chronogramme.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';
import 'package:connexion_prophetique/nouveau/service_t14.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

EntreeChronogramme _entree(
  String id,
  String debut,
  String fin,
  String titre,
  String type, {
  String jour = '2026-07-12',
}) =>
    EntreeChronogramme(
      id: id,
      jour: jour,
      heureDebut: debut,
      heureFin: fin,
      titre: titre,
      type: type,
    );

class _FauxServiceT14 extends Fake implements ServiceT14 {
  @override
  Future<void> chargerMembresAdmin() async {}
  @override
  Future<void> chargerEtablissements() async {}
  @override
  bool get accesAdminMembres => true;
  @override
  List<MembreAdmin> get membresAdmin => const [];
  @override
  List<EtablissementChoix> get etablissements => const [];
}

void main() {
  tearDown(() => setCurrentLang('fr'));

  group('Lot 1, repère camp Abidjan', () {
    final entrees = [
      _entree('r', '05:00', '05:30', 'Réveil matinal', 'Prière'),
      _entree('e', '08:00', '10:30', 'Enseignement 1', 'Enseignement'),
      _entree('d', '16:00', '17:00', 'Départ', 'Activité'),
    ];

    test('heure camp ancrée Africa/Abidjan, UTC+0', () {
      // 13 h UTC, 9 h à Toronto en été, 13 h à Abidjan.
      final instant = DateTime.utc(2026, 7, 12, 13);
      final camp = heureCampAbidjan(instant);
      expect(camp.hour, 13);
      expect(camp.day, 12);
      final repere = repereCamp(entrees, instant);
      expect(repere.enDirect, isNull);
      expect(repere.prochain?.id, 'd');
    });

    test('en direct début inclus, fin exclue, prochain annoncé', () {
      final debut = repereCamp(entrees, DateTime.utc(2026, 7, 12, 5));
      expect(debut.enDirect?.id, 'r');
      expect(debut.prochain?.id, 'e');
      final fin = repereCamp(entrees, DateTime.utc(2026, 7, 12, 5, 30));
      expect(fin.enDirect, isNull);
      expect(fin.prochain?.id, 'e');
      final dernier = repereCamp(entrees, DateTime.utc(2026, 7, 12, 16, 30));
      expect(dernier.enDirect?.id, 'd');
      expect(dernier.prochain, isNull);
    });

    test('créneaux invalides ignorés', () {
      final repere = repereCamp(
        [
          _entree('x', '10:00', '09:00', 'Inversé', 'Prière'),
          _entree('y', '08:00', '09:00', 'Faux jour', 'Prière',
              jour: '2026-02-31'),
        ],
        DateTime.utc(2026, 7, 12, 8, 30),
      );
      expect(repere.enDirect, isNull);
      expect(repere.prochain, isNull);
    });

    test('Réveil matinal et Départ en Quotidien', () {
      expect(categorieDeEntree(entrees[0]).cle, 'daily');
      expect(categorieDeEntree(entrees[0]).libelle, 'Quotidien');
      expect(categorieDeEntree(entrees[2]).cle, 'daily');
      expect(categorieDeType('Réveil matinal').cle, 'daily');
      expect(categorieDeType('Départ').cle, 'daily');
      expect(categorieDeEntree(entrees[1]).cle, 'teaching');
    });

    test('fond clair programme blanc pur', () {
      expect(CouleursCamp.fondClair, const Color(0xFFFFFFFF));
    });

    testWidgets('bandeau En direct, prochain, vues Jour et Semaine',
        (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: entrees,
              instantRepere: DateTime.utc(2026, 7, 12, 5, 15),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('repereCamp')), findsOneWidget);
      expect(find.text('En direct'), findsWidgets);
      expect(find.textContaining('RÉVEIL MATINAL'), findsWidgets);
      expect(
        find.textContaining('Prochain créneau : ENSEIGNEMENT 1'),
        findsOneWidget,
      );
      expect(find.text('Jour'), findsOneWidget);
      expect(find.text('Semaine'), findsOneWidget);
      expect(find.text('Quotidien'), findsWidgets);
      final fond = tester.widget<ColoredBox>(
        find
            .ancestor(
              of: find.byKey(const ValueKey('repereCamp')),
              matching: find.byType(ColoredBox),
            )
            .first,
      );
      expect(fond.color, const Color(0xFFFFFFFF));
      await tester.tap(find.text('Semaine'));
      await tester.pumpAndSettle();
      expect(find.text('SAMEDI'), findsOneWidget);
      expect(find.text('En direct'), findsWidgets);
      expect(tester.takeException(), isNull);
    });

    testWidgets('repère en anglais', (tester) async {
      setCurrentLang('en');
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: TableauChronogramme(
              entrees: entrees,
              instantRepere: DateTime.utc(2026, 7, 12, 5, 15),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Live'), findsWidgets);
      expect(find.textContaining('Next slot : ENSEIGNEMENT 1'), findsOneWidget);
      expect(find.text('Day'), findsOneWidget);
      expect(find.text('Week'), findsOneWidget);
    });
  });

  group('Lot 2, fond blanc serveur', () {
    final avant = <String, dynamic>{
      'bleuNuit': '#0B1F3A',
      'or': '#D4A72C',
      'orFonce': '#8A6A12',
      'fond': '#F5F6FA',
      'titreVieSpirituelle': 'Ma vie spirituelle',
      'titreExplorer': 'Explorer',
      'titreDecouvrir': 'Découvrir',
      'titreRendezVous': 'Prochains rendez-vous',
      'titreActualites': 'Actualités de la structure',
      'ordreSections': [
        'accueil',
        'bible',
        'librairie',
        'structure',
        'temoignages',
        'plus',
      ],
    };

    test('corps une seule clé fond', () {
      expect(fondBlancDesignPayload, {'fond': '#FFFFFF'});
      expect(fondBlancDesignPayload.length, 1);
    });

    test('vérification complète', () {
      final apres = {...avant, 'fond': '#FFFFFF'};
      final v = verifierFondBlancDesign(avant, apres);
      expect(v.ok, isTrue);
      expect(v.fondLu, '#FFFFFF');
      expect(v.clesModifiees, isEmpty);
      expect(v.ordreTemoignagesSansCarte, isTrue);
    });

    test('autre clé modifiée ou carte détectées', () {
      final apres = {
        ...avant,
        'fond': '#FFFFFF',
        'or': '#000000',
        'ordreSections': [
          'accueil',
          'bible',
          'librairie',
          'structure',
          'carte',
          'plus',
        ],
      };
      final v = verifierFondBlancDesign(avant, apres);
      expect(v.ok, isFalse);
      expect(v.clesModifiees, containsAll(['or', 'ordreSections']));
      expect(v.ordreTemoignagesSansCarte, isFalse);
    });

    test('API : lecture, PUT fond seul, relecture', () async {
      final requetes = <http.Request>[];
      var lectures = 0;
      final client = ApiClient(
        client: MockClient((requete) async {
          requetes.add(requete);
          if (requete.method == 'GET') {
            lectures++;
            final corps = lectures == 1 ? avant : {...avant, 'fond': '#FFFFFF'};
            return http.Response(jsonEncode(corps), 200);
          }
          return http.Response(
            jsonEncode({...avant, 'fond': '#FFFFFF'}),
            200,
          );
        }),
      );
      final resultat = await client.appliquerFondBlancDesignServeur();
      expect(requetes.map((r) => r.method), ['GET', 'PUT', 'GET']);
      expect(requetes[1].url.path, '/admin/design');
      expect(jsonDecode(requetes[1].body), {'fond': '#FFFFFF'});
      expect(
        verifierFondBlancDesign(resultat.avant, resultat.apres).ok,
        isTrue,
      );
    });

    testWidgets('confirmation avant, vérification affichée après',
        (tester) async {
      tester.view.physicalSize = const Size(360, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      var appels = 0;
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: CarteFondBlancAdmin(
              appliquer: () async {
                appels++;
                return (
                  avant: avant,
                  apres: {...avant, 'fond': '#FFFFFF'},
                );
              },
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(const ValueKey('boutonFondBlancAdmin')));
      await tester.pumpAndSettle();
      expect(find.text('Confirmer'), findsOneWidget);
      await tester.tap(find.text('Annuler'));
      await tester.pumpAndSettle();
      expect(appels, 0);
      await tester.tap(find.byKey(const ValueKey('boutonFondBlancAdmin')));
      await tester.pumpAndSettle();
      await tester.tap(
        find.byKey(const ValueKey('confirmerFondBlancAdmin')),
      );
      await tester.pumpAndSettle();
      expect(appels, 1);
      expect(
        find.byKey(const ValueKey('verificationFondBlanc')),
        findsOneWidget,
      );
      expect(find.textContaining('Fond serveur vérifié'), findsOneWidget);
      expect(find.textContaining('temoignages'), findsWidgets);
      expect(find.textContaining('carte'), findsWidgets);
      expect(tester.takeException(), isNull);
    });
  });

  group('Lot 3, roue Gérer les membres', () {
    Future<void> pomper(WidgetTester tester, double largeur) async {
      tester.view.physicalSize = Size(largeur, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: PageGererMembres(
            serviceT14: _FauxServiceT14(),
            serviceT18: FauxServiceT18(),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('320, 360, 390 : 3 nœuds à l’écran, sans chevauchement',
        (tester) async {
      for (final largeur in [320.0, 360.0, 390.0]) {
        SharedPreferences.setMockInitialValues({});
        await pomper(tester, largeur);
        // Aucun point vert au repos.
        expect(
          find.byWidgetPredicate(
            (w) =>
                w is Container &&
                w.decoration is BoxDecoration &&
                (w.decoration as BoxDecoration).color ==
                    const Color(0xFF10B981),
          ),
          findsNothing,
        );
        await tester.tap(find.byKey(const ValueKey('boutonRoueMembres')));
        await tester.pumpAndSettle();
        // Libellé du premier appui.
        expect(
          find.byKey(const ValueKey('libelleTournerRoue')),
          findsOneWidget,
        );
        expect(find.text('Tourner la roue'), findsOneWidget);
        final rects = <Rect>[];
        for (final nom in ['cartes', 'csv', 'liste']) {
          final rect = tester.getRect(find.byKey(ValueKey('noeudRoue-$nom')));
          expect(rect.left, greaterThanOrEqualTo(0),
              reason: '$largeur px, $nom à gauche');
          expect(rect.right, lessThanOrEqualTo(largeur),
              reason: '$largeur px, $nom à droite');
          expect(rect.top, greaterThanOrEqualTo(0));
          expect(rect.bottom, lessThanOrEqualTo(844));
          rects.add(rect);
        }
        for (var i = 0; i < rects.length; i++) {
          for (var j = i + 1; j < rects.length; j++) {
            expect(rects[i].overlaps(rects[j]), isFalse,
                reason: '$largeur px, nœuds $i et $j');
          }
        }
        // Titres et sous-titres sans soulignement.
        for (final libelle in [
          'Toutes les cartes',
          'Aperçu visuel',
          'Imprimer la liste',
          'Tableau PDF',
        ]) {
          final texte = tester.widget<Text>(find.text(libelle));
          expect(texte.style?.decoration, TextDecoration.none, reason: libelle);
        }
        expect(tester.takeException(), isNull);
        await tester.pumpWidget(const SizedBox.shrink());
        await tester.pumpAndSettle();
      }
    });

    testWidgets('rotation retire le libellé, haptique, appui long reset',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      final haptiques = <String>[];
      tester.binding.defaultBinaryMessenger.setMockMethodCallHandler(
        SystemChannels.platform,
        (appel) async {
          if (appel.method == 'HapticFeedback.vibrate') {
            haptiques.add('${appel.arguments}');
          }
          return null;
        },
      );
      addTearDown(
        () => tester.binding.defaultBinaryMessenger
            .setMockMethodCallHandler(SystemChannels.platform, null),
      );
      await pomper(tester, 390);
      final defaut =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      expect(defaut, const Offset(390 - 41, 844 - 47));
      await tester.tap(find.byKey(const ValueKey('boutonRoueMembres')));
      await tester.pumpAndSettle();
      expect(find.text('Tourner la roue'), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('boutonRotationRoue')));
      await tester.pumpAndSettle();
      expect(find.text('Tourner la roue'), findsNothing);
      expect(haptiques.length, greaterThanOrEqualTo(2));
      final prefs = await SharedPreferences.getInstance();
      expect(prefs.getBool('roue_membres_libelle_tourner_vu'), isTrue);
      // Fermer, déplacer, appui long, retour bas droite.
      await tester.tap(find.byKey(const ValueKey('boutonRoueMembres')));
      await tester.pumpAndSettle();
      await tester.drag(
        find.byKey(const ValueKey('boutonRoueMembres')),
        const Offset(-30, -200),
      );
      await tester.pumpAndSettle();
      final deplace =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      expect(deplace.dy, lessThan(defaut.dy - 100));
      expect(prefs.getDouble('roue_membres_x'), isNotNull);
      await tester.longPress(
        find.byKey(const ValueKey('boutonRoueMembres')),
      );
      await tester.pumpAndSettle();
      final revenu =
          tester.getCenter(find.byKey(const ValueKey('boutonRoueMembres')));
      expect(revenu.dx, closeTo(defaut.dx, 1));
      expect(revenu.dy, closeTo(defaut.dy, 1));
      expect(prefs.getDouble('roue_membres_x'), isNull);
      expect(prefs.getDouble('roue_membres_y'), isNull);
      expect(tester.takeException(), isNull);
    });
  });
}
