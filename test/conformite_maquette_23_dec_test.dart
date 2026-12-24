// Conformité maquette 23 déc. 2026, base a895bd6.
// En-tête logo complet, pilule six, accueil ordre exact,
// tuiles Prière Ma carte Don Jeux, Plus icônes Lucide.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';

final _membre = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

void main() {
  testWidgets('en-tête logo complet, pilule six, Assistant toucher',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    var assistant = 0;
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: NouvelleCoquille(
        membre: _membre,
        onAssistant: () => assistant++,
        accueil: const Center(child: Text('Accueil réel')),
      ),
    ));
    await tester.pumpAndSettle();
    final logo = tester.widget<Image>(find.byType(Image).first);
    expect((logo.image as AssetImage).assetName, 'assets/logo.png');
    expect(logo.width, 146);
    expect(find.text('CONNEXION PROPHÉTIQUE'), findsNothing);
    expect(find.byIcon(LucideIcons.messageCircleMore), findsOneWidget);
    expect(find.byIcon(LucideIcons.bell), findsOneWidget);
    for (final label in [
      'Accueil',
      'Bible',
      'Camps',
      'Connexion',
      'Plus',
      'Assistant'
    ]) {
      expect(
        find.descendant(
          of: find.byKey(const ValueKey('piluleVerre')),
          matching: find.text(label),
        ),
        findsOneWidget,
        reason: label,
      );
    }
    await tester.tap(find.descendant(
      of: find.byKey(const ValueKey('piluleVerre')),
      matching: find.text('Assistant'),
    ));
    await tester.pump();
    expect(assistant, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('accueil ordre maquette, quatre tuiles, titres masqués',
      (tester) async {
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: Scaffold(
        body: PageAccueil(
          nomMembre: 'Axel Test',
          heure: 20,
          onSearch: () {},
          bandeStories: const SizedBox(height: 78, child: Text('Stories')),
          versetPriere: const VersetPriere(
            texte: 'Texte de test.',
            reference: 'Philippiens 4:6',
          ),
          onChainePriere: () {},
          onMaCarte: () {},
          onDon: () {},
          onJeux: () {},
          repriseBible: 'Exode 1, verset 8',
          onReprendreBible: () {},
          activites: [
            ActiviteAVenir(
              titre: 'KAIROS 2027',
              lieu: 'BONOUA',
              datesTexte: '22 au 28 août 2027',
              onTap: () {},
            ),
          ],
        ),
      ),
    ));
    await tester.pumpAndSettle();
    double y(String texte) => tester.getTopLeft(find.text(texte).first).dy;
    expect(y('Stories'), lessThan(y('PRIÈRE DU JOUR')));
    expect(y('PRIÈRE DU JOUR'), lessThan(y('Prière')));
    expect(y('Prière'), lessThan(y('Reprendre la Bible')));
    expect(y('Reprendre la Bible'), lessThan(y('KAIROS 2027')));
    for (final titre in [
      'Maintenant',
      'Aujourd’hui',
      'Accès rapides',
      'Activités à venir'
    ]) {
      expect(find.text(titre), findsNothing, reason: titre);
    }
    for (final tuile in ['Prière', 'Ma carte', 'Don', 'Jeux']) {
      expect(find.text(tuile), findsOneWidget, reason: tuile);
    }
    expect(find.byIcon(LucideIcons.heartPulse), findsOneWidget);
    expect(find.byIcon(LucideIcons.idCard), findsOneWidget);
    expect(find.byIcon(LucideIcons.handHeart), findsOneWidget);
    expect(find.byIcon(LucideIcons.gamepad2), findsOneWidget);
    expect(find.text('Voir le camp'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Plus maquette, titre, groupes, icônes uniformes',
      (tester) async {
    tester.view.physicalSize = const Size(390, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      theme: buildTheme(),
      home: Scaffold(body: PagePlus(onNaviguer: (_) {}, membre: _membre)),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Plus'), findsOneWidget);
    expect(find.text('Test Membre, CP-TEST-0000'), findsOneWidget);
    expect(find.text('Vie spirituelle'), findsOneWidget);
    expect(find.text('Contenus'), findsNothing);
    expect(find.byIcon(LucideIcons.camera), findsOneWidget);
    expect(find.byIcon(LucideIcons.wallet), findsOneWidget);
    expect(find.byIcon(LucideIcons.bookMarked), findsOneWidget);
    expect(find.byIcon(LucideIcons.slidersHorizontal), findsOneWidget);
    expect(PaletteNouvelle.bleu, const Color(0xFF0B2A5E));
    expect(PaletteNouvelle.rouge, const Color(0xFFD81E36));
    expect(PaletteNouvelle.orLogo, const Color(0xFFE8A317));
    expect(tester.takeException(), isNull);
  });
}
