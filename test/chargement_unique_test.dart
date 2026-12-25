// Chargement unique, 24 déc. 2026. Fond blanc pur, colombe
// seule animée, progression étapes réelles, aucun spinner.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/chargement_unique.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';

void main() {
  testWidgets('écran unique, blanc pur, colombe, progression réelle',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(const MaterialApp(
      home: EcranChargementUnique(
        message: 'Chargement…',
        etape: 2,
        total: 3,
      ),
    ));
    await tester.runAsync(() async {
      await precacheImage(
          const AssetImage('assets/cp_monogram.png'),
          tester.element(find.byType(MaterialApp)));
    });
    await tester.pump(const Duration(milliseconds: 450));
    expect(find.byKey(const ValueKey('chargementUnique')), findsOneWidget);
    expect(find.text('Chargement…'), findsOneWidget);
    expect(find.byType(CircularProgressIndicator), findsNothing);
    final scaffold = tester.widget<Scaffold>(
        find.byKey(const ValueKey('chargementUnique')));
    expect(scaffold.backgroundColor, PaletteNouvelle.blanc);
    final barre = tester.widget<LinearProgressIndicator>(
        find.byType(LinearProgressIndicator));
    expect(barre.value, closeTo(2 / 3, 0.01));
    await expectLater(
      find.byKey(const ValueKey('chargementUnique')),
      matchesGoldenFile('goldens/chargement_unique_390.png'),
    );
    // Dernière étape seulement, 100 pour cent.
    await tester.pumpWidget(const MaterialApp(
      home: EcranChargementUnique(
        message: 'Ouverture en cours…',
        etape: 3,
        total: 3,
      ),
    ));
    await tester.pump(const Duration(milliseconds: 350));
    final barreFin = tester.widget<LinearProgressIndicator>(
        find.byType(LinearProgressIndicator));
    expect(barreFin.value, 1);
  });
}
