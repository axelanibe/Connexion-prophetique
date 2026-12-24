// Navigation corrigée 23 déc. 2026, maquette validée Axel.
// Structure Retour, retouche rafraîchit, admin sortie membre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/main.dart' show buildTheme;
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

final _membre = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

class _Compteur extends StatefulWidget {
  const _Compteur(this.libelle);
  final String libelle;
  @override
  State<_Compteur> createState() => _CompteurState();
}

class _CompteurState extends State<_Compteur> {
  static int creations = 0;
  @override
  void initState() {
    super.initState();
    creations++;
  }

  @override
  Widget build(BuildContext context) =>
      Center(child: Text('${widget.libelle} $creations'));
}

void main() {
  setUp(() => reglageTheme.mode.value = ThemeMode.light);
  tearDown(() => reglageTheme.mode.value = ThemeMode.system);

  Future<GlobalKey<NouvelleCoquilleState>> monter(
    WidgetTester tester,
  ) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    final cle = GlobalKey<NouvelleCoquilleState>();
    await tester.pumpWidget(
      MaterialApp(
        theme: buildTheme(),
        home: NouvelleCoquille(
          key: cle,
          membre: _membre,
          roleCompte: 'admin_general',
          accueil: const _Compteur('Accueil membre'),
          bible: const Center(child: Text('Bible réelle')),
          camps: const Center(child: Text('Camps réels')),
          connexion: const Center(child: Text('Connexion réelle')),
          espaceStructure: const Center(child: Text('Tableau admin')),
          structure: const Center(child: Text('Structure réelle')),
          scanAccueil: const Center(child: Text('Scan réel')),
          messagerie: const Center(child: Text('Messagerie réelle')),
        ),
      ),
    );
    await tester.pumpAndSettle();
    return cle;
  }

  Finder pilule(String libelle) => find.descendant(
        of: find.byKey(const ValueKey('piluleVerre')),
        matching: find.text(libelle),
      );

  testWidgets('retouche zone active rafraîchit, logo départ',
      (tester) async {
    _CompteurState.creations = 0;
    await monter(tester);
    expect(find.text('Accueil membre 1'), findsOneWidget);
    await tester.tap(pilule('Accueil'));
    await tester.pumpAndSettle();
    expect(find.text('Accueil membre 2'), findsOneWidget);
    expect(find.text('Zone rafraîchie'), findsOneWidget);
    await tester.pump(const Duration(seconds: 1));
    await tester.tap(find.bySemanticsLabel('CONNEXION PROPHÉTIQUE').first);
    await tester.pumpAndSettle();
    expect(find.text('Accueil membre 3'), findsOneWidget);
  });

  testWidgets('Structure Retour écrit vers départ', (tester) async {
    final cle = await monter(tester);
    cle.currentState!.ouvrirDestination(DestinationNouvelle.structure);
    await tester.pumpAndSettle();
    expect(find.text('Structure réelle'), findsOneWidget);
    expect(find.text('Retour'), findsOneWidget);
    await tester.tap(find.text('Retour'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Accueil membre'), findsOneWidget);
  });

  testWidgets('admin Retour toutes surfaces, sortie membre',
      (tester) async {
    final cle = await monter(tester);
    cle.currentState!.basculerEspace(true);
    await tester.pumpAndSettle();
    expect(find.text('Tableau admin'), findsOneWidget);
    expect(find.text('Retour'), findsOneWidget);
    // Chaque onglet admin garde Retour visible.
    for (final libelle in ['Membres', 'Finances', 'Scan', 'Plus', 'Tableau']) {
      await tester.tap(pilule(libelle));
      await tester.pumpAndSettle();
      expect(find.text('Retour'), findsOneWidget, reason: libelle);
    }
    // Détail admin, Retour zone et Retour accueil membre.
    cle.currentState!.ouvrirDestination(DestinationNouvelle.messagerie);
    await tester.pumpAndSettle();
    expect(find.text('Messagerie réelle'), findsOneWidget);
    expect(find.text('Retour'), findsOneWidget);
    expect(find.text('Retour accueil membre'), findsOneWidget);
    await tester.tap(find.text('Retour accueil membre'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Accueil membre'), findsOneWidget);
    expect(find.text('Espace admin'), findsNothing);
  });
}
