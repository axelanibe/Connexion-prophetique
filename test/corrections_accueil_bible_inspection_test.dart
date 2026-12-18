// Corrections inspection smart finale, 18 déc. 2026.
// Accueil sans doublons, héros compact, tuiles égales.
// Bible, sélecteur synchronisé avec la reprise, badge
// 322 lisible, icône Mes notes présente.
// Données de test seulement, aucun contenu réel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/notes_bible.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_bible.dart';
import 'package:connexion_prophetique/nouveau/service_bible.dart';
import 'package:connexion_prophetique/nouveau/smart.dart';

class _FauxServiceBible extends Fake implements ServiceBible {
  @override
  Future<void> charger() async {}

  @override
  Future<void> arreterAudio() async {}

  @override
  List<BibleBook> livres(String lang) => [
        for (var i = 0; i < 66; i++)
          BibleBook('Livre test ${i + 1}', [
            for (var c = 0; c < 30; c++) ['Verset de test'],
          ]),
      ];

  @override
  String nomLivre(String lang, int livre) => 'Livre test ${livre + 1}';

  @override
  Future<List<BibleVerseRef>> favoris(String lang) async => const [];

  @override
  Future<BibleVerseRef?> reprise(String lang) async =>
      const BibleVerseRef(18, 24, 1, 'Verset de test');
}

class _FauxServiceNotes extends Fake implements ServiceNotesBible {
  @override
  bool get connecte => false;
}

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  testWidgets('accueil admin, aucun doublon, tuiles égales', (tester) async {
    tester.view.physicalSize = const Size(390, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageAccueil(
            nomMembre: 'Axel Test',
            heure: 9,
            campsEstAdmin: true,
            onSearch: () {},
            onComposer: () {},
            onPhoto: () {},
            onDirect: () {},
            onPublier: () {},
            onChainePriere: () {},
            onMaCarte: () {},
            onParoleVivante: () {},
            onStructure: () {},
            onVoirCamps: () {},
            onJeux: () {},
            onOuvrirBible: () {},
            repriseBible: 'Psaumes 24, verset 1',
            onReprendreBible: () {},
            bandeStories:
                const SizedBox(height: 100, child: Text('Stories test')),
            versetPriere: const VersetPriere(
              texte: 'Texte de test.',
              reference: 'Philippiens 4:6',
            ),
            activites: [
              ActiviteAVenir(
                titre: 'Camp à venir',
                dateDebut: DateTime.now().add(const Duration(days: 3)),
                dateFin: DateTime.now().add(const Duration(days: 5)),
              ),
            ],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    // Publier admin, cercle story seul, pas de pilule héros.
    expect(find.text('Publier'), findsNothing);
    expect(find.text('Actualité'), findsNothing);
    expect(find.text('Photo'), findsNothing);
    expect(find.text('En direct'), findsNothing);
    // Bible une fois, Reprendre gardé, Lire distinct.
    expect(find.text('Bible'), findsNothing);
    expect(find.text('Reprendre la Bible'), findsOneWidget);
    expect(find.text('Lire'), findsOneWidget);
    // Jeux et Camps en section seulement.
    expect(find.text('Jeux bibliques'), findsOneWidget);
    expect(find.text('Camps'), findsNothing);
    expect(find.text('Activités à venir'), findsOneWidget);
    // Maintenant et Accès rapides sans doublon.
    expect(find.text('Prière'), findsOneWidget);
    expect(find.text('Chaîne prière'), findsNothing);
    expect(find.text('Ma carte'), findsOneWidget);
    expect(find.text('Média Chrétien'), findsOneWidget);
    expect(find.text('Structure'), findsOneWidget);
    expect(find.text('Accès rapides'), findsOneWidget);
    expect(find.text('Cotisations'), findsNothing);
    expect(find.text('Aujourd’hui'), findsOneWidget);
    expect(find.text('Stories'), findsNothing);
    // Tuiles Maintenant et Accès rapides, hauteur égale.
    final tuiles = find.byType(CarteSmart).evaluate().where((e) {
      final taille = tester.getSize(find.byWidget(e.widget));
      return taille.height == 104;
    });
    expect(tuiles.length, greaterThanOrEqualTo(4));
    expect(tester.takeException(), isNull);
  });

  testWidgets('bible, sélecteur aligné sur la reprise', (tester) async {
    tester.view.physicalSize = const Size(390, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageBibleNouvelle(
            service: _FauxServiceBible(),
            serviceNotes: _FauxServiceNotes(),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.textContaining('Reprendre Livre test 19 24'), findsOneWidget);
    // Sélecteur Livre, même livre que la reprise.
    expect(find.text('Livre test 19'), findsOneWidget);
    expect(find.text('Livre test 1'), findsNothing);
    // Sélecteur Chapitre, même chapitre que la reprise.
    expect(find.text('24'), findsOneWidget);
    expect(find.text('Mes notes'), findsOneWidget);
    expect(find.byIcon(LucideIcons.stickyNote), findsOneWidget);
    // Badge 322, pilule large, jamais serré.
    expect(find.text('322'), findsOneWidget);
    final badge = tester.getSize(
      find.ancestor(of: find.text('322'), matching: find.byType(Container)),
    );
    expect(badge.width, greaterThanOrEqualTo(30));
    expect(tester.takeException(), isNull);
  });
}
