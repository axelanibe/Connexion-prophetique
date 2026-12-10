// Lot 7 du diagnostic complet, 10 déc. 2026 : cassures de mise
// en page à 320 px de large, et à 360 px quand le rapport le
// signale. Ce test verrouille les corrections sur les widgets
// pompables seuls : cadran de prière adaptatif, légende de
// l'anneau en Wrap, cartes de thème sur deux colonnes sous
// 360 px, valeurs des cartes chiffres réduites sans débordement.
// Les autres écrans sont vérifiés par le build web et par
// l'analyse, leurs widgets demandent des services.
// Aucune donnée réelle.
import 'package:connexion_prophetique/nouveau/anneau_priere.dart';
import 'package:connexion_prophetique/nouveau/cadran_priere.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> _pomper(
  WidgetTester tester,
  Widget enfant,
  double largeur,
) async {
  tester.view.physicalSize = Size(largeur, 800);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(body: enfant),
    ),
  );
  await tester.pump();
  expect(tester.takeException(), isNull);
}

void main() {
  group('Cassures à 320 px, lot 7 du diagnostic', () {
    testWidgets('cadran de prière tient à 320 px et à 360 px',
        (tester) async {
      for (final largeur in [320.0, 360.0]) {
        // Même empilement que la page : liste avec marge 16 et
        // carte avec marge intérieure 16.
        await _pomper(
          tester,
          Padding(
            padding: const EdgeInsets.all(16),
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: CadranPriere(
                creneaux: const [],
                maintenant: DateTime(2026, 12, 10, 10, 30),
              ),
            ),
          ),
          largeur,
        );
        final taille = tester.getSize(find.byType(CadranPriere));
        expect(taille.width, lessThanOrEqualTo(320));
        expect(taille.width, largeur - 64);
        expect(taille.height, taille.width);
      }
    });

    test('heure du cadran depuis la position, taille réduite', () {
      // Haut du cadran, 0 h, et droite, 6 h, sur 256 de côté.
      expect(
        heureDepuisPositionCadran(
          const Offset(128, 20),
          const Size(256, 256),
        ),
        0,
      );
      expect(
        heureDepuisPositionCadran(
          const Offset(236, 128),
          const Size(256, 256),
        ),
        6,
      );
      // Centre, hors des créneaux, aucune heure choisie.
      expect(
        heureDepuisPositionCadran(
          const Offset(128, 128),
          const Size(256, 256),
        ),
        isNull,
      );
    });

    testWidgets('anneau de prière, légende sans débordement à 320 px',
        (tester) async {
      await _pomper(
        tester,
        Padding(
          padding: const EdgeInsets.all(16),
          child: AnneauPriere(
            creneaux: const [
              CreneauPriere(heure: 2),
              CreneauPriere(heure: 3),
            ],
            onChoisir: (_) {},
          ),
        ),
        320,
      );
      expect(find.text('Ton créneau'), findsOneWidget);
      expect(find.text('Couvert'), findsOneWidget);
      expect(find.text('Libre'), findsOneWidget);
    });

    testWidgets('réglage du thème, 3 cartes sans débordement à 320 px',
        (tester) async {
      await _pomper(
        tester,
        const Padding(
          padding: EdgeInsets.all(16),
          child: SectionTheme(),
        ),
        320,
      );
      expect(find.text('Clair'), findsOneWidget);
      expect(find.text('Sombre'), findsOneWidget);
      expect(find.text('Automatique'), findsOneWidget);
    });

    testWidgets('cartes chiffres, valeurs longues sans débordement à 320 px',
        (tester) async {
      await _pomper(
        tester,
        Padding(
          padding: const EdgeInsets.all(16),
          child: GrilleChiffresAdmin(
            chiffres: const [
              ChiffreAdmin(libelle: 'Membres', valeur: '1234567'),
              ChiffreAdmin(libelle: 'Cotisations', valeur: '9876543'),
            ],
            onOuvrir: (_) {},
          ),
        ),
        320,
      );
      expect(find.text('1234567'), findsOneWidget);
      expect(find.text('9876543'), findsOneWidget);
    });
  });
}
