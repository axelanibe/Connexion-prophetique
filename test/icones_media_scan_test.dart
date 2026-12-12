// Icônes Média et Scan dessinées dans le code, 12 déc. 2026.
// Aucun asset, aucune police, visibles clair et sombre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/icone_media.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/roles_acces.dart';

void main() {
  testWidgets('MC et Scan visibles, clair sombre, 320 px',
      (tester) async {
    tester.view.physicalSize = const Size(320, 640);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    for (final sombre in [false, true]) {
      await tester.pumpWidget(MaterialApp(
        theme: ThemeData(
          brightness: sombre ? Brightness.dark : Brightness.light,
        ),
        home: const Scaffold(
          body: Row(children: [
            IconeMediaChretien(taille: 24),
            IconeMediaChretien(taille: 32),
            IconeMediaChretien(taille: 48),
            IconeScanAccueil(taille: 20),
          ]),
        ),
      ));
      await tester.pump();
      expect(find.byType(IconeMediaChretien), findsNWidgets(3));
      expect(find.byType(IconeScanAccueil), findsOneWidget);
      expect(
          find.descendant(
              of: find.byType(Row),
              matching: find.byType(CustomPaint)),
          findsNWidgets(4));
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('Plus, Scan accueil porte son icône dessinée',
      (tester) async {
    tester.view.physicalSize = const Size(320, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PagePlus(
          onNaviguer: (_) {},
          role: RoleCompte.structure,
        ),
      ),
    ));
    await tester.pump();
    await tester.scrollUntilVisible(
        find.text('Scan accueil'), 200);
    await tester.pump();
    expect(find.text('Scan accueil'), findsOneWidget);
    expect(find.byType(IconeScanAccueil), findsOneWidget);
    expect(find.byType(IconeMediaChretien), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
