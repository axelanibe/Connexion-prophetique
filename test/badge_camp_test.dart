// Badge de camp, maquette validée le 6 déc. 2026 : badge
// dans l'onglet Camps, recto et verso, retournement et
// téléchargement, après le paiement complet. Le membre
// ci-dessous est un membre de test, jamais un vrai membre :
// matricule CP-TEST-0000. Le camp est un camp de test.
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qr_flutter/qr_flutter.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/badge_camp.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart'
    show ActiviteAVenir;
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

/// Faux service, pour la page Camps seulement : les
/// inscriptions sont fixées, la galerie ne touche pas le
/// réseau. Les autres membres de ServiceT9 ne sont jamais
/// appelés par cette page.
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

Member _membreTest() => Member(
      'Membre Test',
      'CP-TEST-0000',
      '',
      DateTime(2025, 1, 1),
    );

final _inscriptionKairos = InscriptionBadge(
  evenementId: 'camp-1',
  nom: 'Camp National Kairos',
  estKairos: true,
  passVisible: true,
  dateDebut: DateTime(2027, 8, 22),
  dateFin: DateTime(2027, 8, 28),
  lieu: 'Bonoua',
  tarifFcfa: 15000,
);

List<ActiviteAVenir> _activitesTest() => [
      ActiviteAVenir(
        titre: 'Camp National Kairos',
        evenementId: 'camp-1',
        type: 'camp',
        dateDebut: DateTime(2027, 8, 22),
        dateFin: DateTime(2027, 8, 28),
        lieu: 'Bonoua',
        tarifFcfa: 15000,
        inscrits: 12,
        nombrePlaces: 100,
      ),
    ];

Future<void> _pomperBadge(
  WidgetTester tester, {
  InscriptionBadge? inscription,
  Member? membre,
}) async {
  tester.view.physicalSize = const Size(390, 1200);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: SingleChildScrollView(
        child: BadgeCamp(
          inscription: inscription ?? _inscriptionKairos,
          membre: membre ?? _membreTest(),
        ),
      ),
    ),
  ));
  await tester.pumpAndSettle();
}

void main() {
  group('Badge de camp, maquette', () {
    test('matricule tiré d’un QR, adresse ou matricule', () {
      expect(
        matriculeDepuisQr(
            'https://connexionprophetique.com/verify/CP-AA-2526'),
        'CP-AA-2526',
      );
      expect(matriculeDepuisQr('CP-AA-2526'), 'CP-AA-2526');
      expect(
        matriculeDepuisQr('PASS:CP-AA-2526:camp-1'),
        'PASS:CP-AA-2526:camp-1',
      );
      expect(matriculeDepuisQr('KAIROS-1234'), 'KAIROS-1234');
      expect(matriculeDepuisQr(''), '');
    });

    test('plage de dates du camp, en toutes lettres', () {
      expect(plageDatesBadge(_inscriptionKairos), '22 au 28 août 2027');
      final seul = InscriptionBadge(
        evenementId: 'camp-1',
        nom: 'Camp',
        dateDebut: DateTime(2027, 8, 22),
      );
      expect(plageDatesBadge(seul), '22 août 2027');
      const aucune = InscriptionBadge(evenementId: 'camp-1', nom: 'Camp');
      expect(plageDatesBadge(aucune), '');
    });

    testWidgets('recto : nom, matricule, camp, dates, lieu, initiales',
        (tester) async {
      await _pomperBadge(tester);
      expect(find.text('Membre Test'), findsOneWidget);
      expect(find.text('CP-TEST-0000'), findsOneWidget);
      expect(find.text('CAMP NATIONAL KAIROS'), findsOneWidget);
      expect(find.text('22 au 28 août 2027 · Bonoua'), findsOneWidget);
      // Sans photo, les initiales du membre, pas une image vide.
      expect(find.text('MT'), findsOneWidget);
      // Ni contact, ni groupe sanguin sur le badge.
      expect(find.textContaining('Urgence'), findsNothing);
      expect(find.textContaining('Groupe sanguin'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('verso : QR de vérification et visa', (tester) async {
      await _pomperBadge(tester);
      await tester.tap(find.text('Voir le verso'));
      await tester.pumpAndSettle();
      expect(find.text('Pass d’accès au camp'.toUpperCase()), findsOneWidget);
      expect(
        find.text('https://connexionprophetique.com/verify/CP-TEST-0000'),
        findsOneWidget,
      );
      final qr = tester.widget<QrImageView>(find.byType(QrImageView));
      expect(
        qr.semanticsLabel,
        'https://connexionprophetique.com/verify/CP-TEST-0000',
      );
      expect(find.text('VISA DIRECTION'), findsOneWidget);
      expect(find.text('Voir le recto'), findsOneWidget);
      await tester.tap(find.text('Voir le recto'));
      await tester.pumpAndSettle();
      expect(find.text('Membre Test'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('export PNG : recto et verso, octets PNG non vides',
        (tester) async {
      Uint8List? png;
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: Builder(
            builder: (context) => FilledButton(
              onPressed: () async {
                png = await exporterBadgeCampPng(
                  context,
                  inscription: _inscriptionKairos,
                  membre: _membreTest(),
                );
              },
              child: const Text('Exporter'),
            ),
          ),
        ),
      ));
      await tester.tap(find.text('Exporter'));
      await tester.pump(const Duration(milliseconds: 500));
      await tester.pumpAndSettle();
      // toByteData est une opération native : la zone
      // asynchrone réelle laisse le temps de la terminer.
      await tester.runAsync(() async {
        await Future<void>.delayed(const Duration(milliseconds: 500));
      });
      await tester.pumpAndSettle();
      expect(png, isNotNull);
      expect(png!.length, greaterThan(1000));
      expect(png!.sublist(0, 4), [0x89, 0x50, 0x4E, 0x47]);
      expect(tester.takeException(), isNull);
    });
  });

  group('Badge de camp, onglet Camps', () {
    testWidgets('paiement complet : badge affiché dans le détail',
        (tester) async {
      // Fenêtre haute : le détail porte les onglets Détail et
      // Programme depuis le lot 6, le badge est plus bas.
      tester.view.physicalSize = const Size(390, 1400);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: _activitesTest(),
            service: _FauxServiceT9(
                inscriptions: [_inscriptionKairos]),
          ),
        ),
      ));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Camp National Kairos').first);
      await tester.pumpAndSettle();
      expect(find.text('Mon badge'), findsOneWidget);
      expect(find.text('Membre Test'), findsOneWidget);
      expect(find.text('CP-TEST-0000'), findsOneWidget);
      expect(find.text('Télécharger'), findsOneWidget);
      expect(find.text('S’inscrire'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('paiement incomplet : pas de badge, versement proposé',
        (tester) async {
      tester.view.physicalSize = const Size(390, 1400);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      final incomplete = InscriptionBadge(
        evenementId: 'camp-1',
        nom: 'Camp National Kairos',
        estKairos: true,
        passVisible: false,
        dateDebut: DateTime(2027, 8, 22),
        dateFin: DateTime(2027, 8, 28),
        lieu: 'Bonoua',
        tarifFcfa: 15000,
        montantPaye: 2500,
        versementEnAttenteReference: 'REF-TEST-1',
        versementEnAttenteMontant: 2500,
        versementEnAttenteNumero: 2,
      );
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: _activitesTest(),
            service:
                _FauxServiceT9(inscriptions: [incomplete]),
          ),
        ),
      ));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Camp National Kairos').first);
      await tester.pumpAndSettle();
      expect(find.text('Mon badge'), findsNothing);
      expect(
        find.text('Badge disponible après la validation complète du paiement.'),
        findsOneWidget,
      );
      expect(find.textContaining('Payer le versement n°2'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });
}
