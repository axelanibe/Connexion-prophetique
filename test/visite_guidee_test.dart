import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/visite_guidee.dart';

void main() {
  test('visite guidee : bienvenue puis 6 etapes, dans l ordre de la maquette', () {
    final etapes = etapesVisiteGuidee();
    expect(etapes.length, 7);
    expect(
      etapes.map((e) => e.titre).toList(),
      [
        'Bienvenue',
        'Accueil',
        'Bible',
        'Chaîne de prière',
        'Camps',
        'Carte de membre',
        'Assistant CP',
      ],
    );
    for (final e in etapes) {
      expect(e.titre.isNotEmpty, isTrue);
      expect(e.texte.isNotEmpty, isTrue);
    }
  });

  test('visite guidee : drapeau local, une seule fois', () async {
    SharedPreferences.setMockInitialValues({});
    expect(await visiteGuideeDejaVue(), isFalse);
    await marquerVisiteGuideeVue();
    expect(await visiteGuideeDejaVue(), isTrue);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getBool(kVisiteGuideeFlag), isTrue);
  });

  testWidgets('visite guidee : etape 1 sur 7, passer sur chaque ecran, suite rendue', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.pumpWidget(
      const MaterialApp(
        home: VisiteGuideePage(
          suite: Scaffold(body: Center(child: Text('Suite normale'))),
        ),
      ),
    );
    expect(find.text('Étape 1 sur 7'), findsOneWidget);
    expect(find.text('Bienvenue'), findsOneWidget);
    expect(find.text('Passer la visite'), findsOneWidget);
    expect(find.text('Ne plus afficher'), findsOneWidget);
    expect(find.text('Commencer'), findsOneWidget);

    await tester.tap(find.text('Commencer'));
    await tester.pumpAndSettle();
    expect(find.text('Étape 2 sur 7'), findsOneWidget);
    expect(find.text('Accueil'), findsOneWidget);
    expect(find.text('Passer la visite'), findsOneWidget);
    expect(find.text('Ne plus afficher'), findsNothing);

    await tester.tap(find.text('Passer la visite'));
    await tester.pumpAndSettle();
    expect(find.text('Suite normale'), findsOneWidget);
    expect(await visiteGuideeDejaVue(), isTrue);
  });

  testWidgets('visite guidee : ne plus afficher termine et marque le drapeau', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.pumpWidget(
      const MaterialApp(
        home: VisiteGuideePage(
          suite: Scaffold(body: Center(child: Text('Suite normale'))),
        ),
      ),
    );
    await tester.tap(find.text('Ne plus afficher'));
    await tester.pumpAndSettle();
    expect(find.text('Suite normale'), findsOneWidget);
    expect(await visiteGuideeDejaVue(), isTrue);
  });

  testWidgets('visite guidee : dernier ecran, terminer rend la suite', (tester) async {
    SharedPreferences.setMockInitialValues({});
    await tester.pumpWidget(
      const MaterialApp(
        home: VisiteGuideePage(
          suite: Scaffold(body: Center(child: Text('Suite normale'))),
        ),
      ),
    );
    // Bienvenue, puis Suivant jusqu'au dernier écran.
    await tester.tap(find.text('Commencer'));
    await tester.pumpAndSettle();
    for (var i = 0; i < 5; i++) {
      await tester.tap(find.text('Suivant'));
      await tester.pumpAndSettle();
    }
    expect(find.text('Étape 7 sur 7'), findsOneWidget);
    expect(find.text('Assistant CP'), findsOneWidget);
    expect(find.text('Passer la visite'), findsOneWidget);
    await tester.tap(find.text('Terminer'));
    await tester.pumpAndSettle();
    expect(find.text('Suite normale'), findsOneWidget);
    expect(await visiteGuideeDejaVue(), isTrue);
  });
}
