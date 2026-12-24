// Tests accueil désengorgé, 18 déc. 2026.
// Salutation horaire, mots valorisants, retraits,
// stories compactes en haut, partage story WhatsApp,
// premiers pas première connexion seulement.
// Données de test seulement, aucun contenu réel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_carte_verset.dart';
import 'package:connexion_prophetique/nouveau/partage_verset.dart';
import 'package:connexion_prophetique/nouveau/premiers_pas.dart';

const _verset = VersetPriere(
  texte: 'Texte de test du verset.',
  reference: 'Philippiens 4, 6',
);

Future<void> _pomper(
  WidgetTester tester, {
  int heure = 9,
  bool mouvementReduit = false,
  VoidCallback? onDon,
  VoidCallback? onPartagerStory,
  VoidCallback? onPartager,
}) async {
  tester.view.physicalSize = const Size(390, 2400);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(MaterialApp(
    home: MediaQuery(
      data: MediaQueryData(disableAnimations: mouvementReduit),
      child: Scaffold(
        body: PageAccueil(
          nomMembre: 'Axel Test',
          heure: heure,
          versetPriere: _verset,
          onSearch: () {},
          onComposer: () {},
          onPhoto: () {},
          onDirect: () {},
          onPublier: () {},
          premiersPas: const Text('Premiers pas de test'),
          onChainePriere: () {},
          onMaCarte: () {},
          onDon: onDon,
          onJeux: () {},
          onOuvrirBible: () {},
          repriseBible: 'Exode 1, verset 8',
          onReprendreBible: () {},
          onPartager: onPartager,
          onPartagerStory: onPartagerStory,
          bandeStories: const SizedBox(height: 96, child: Text('Stories test')),
        ),
      ),
    ),
  ));
  await tester.pump();
  expect(tester.takeException(), isNull);
}

String _mot(WidgetTester tester) =>
    tester.widgetList<Text>(find.byKey(const ValueKey('motValorisant'))).last.data!;

void main() {
  group('salutation et mots', () {
    test('salutation selon le moment', () {
      expect(salutationAccueil(5), 'Bonjour');
      expect(salutationAccueil(11), 'Bonjour');
      expect(salutationAccueil(12), 'Bon après-midi');
      expect(salutationAccueil(17), 'Bon après-midi');
      expect(salutationAccueil(18), 'Bonsoir');
      expect(salutationAccueil(22), 'Bonsoir');
      expect(salutationAccueil(23), 'Bonne nuit');
      expect(salutationAccueil(4), 'Bonne nuit');
    });

    test('douze mots valorisants uniques', () {
      expect(motsValorisantsAccueil.length, 12);
      expect(motsValorisantsAccueil.toSet().length, 12);
      expect(motsValorisantsAccueil, contains('Tu es un don de Dieu'));
      expect(motsValorisantsAccueil, contains('Tu es aimé de Dieu'));
      expect(motsValorisantsAccueil, contains('Dieu a un plan pour ta vie'));
    });

    testWidgets('matin, salutation et mot, retraits', (tester) async {
      var dons = 0;
      await _pomper(tester, onDon: () => dons++);
      expect(find.text('Bonjour, Axel'), findsOneWidget);
      expect(find.textContaining('Shalom'), findsNothing);
      expect(find.text('Former pour mieux servir'), findsNothing);
      expect(motsValorisantsAccueil, contains(_mot(tester)));
      // Retraits validés, même callbacks fournis.
      expect(find.text('Photo'), findsNothing);
      expect(find.text('Actualité'), findsNothing);
      expect(find.text('En direct'), findsNothing);
      expect(find.text('Premiers pas de test'), findsNothing);
      // Essentiel gardé.
      expect(find.text('Publier'), findsNothing);
      expect(find.text('Rechercher un verset, un membre, un événement'),
          findsOneWidget);
      expect(find.text('Prière'), findsWidgets);
      expect(find.text('Ma carte'), findsOneWidget);
      expect(find.text('Jeux'), findsOneWidget);
      expect(find.text('Reprendre la Bible'), findsOneWidget);
      expect(find.text('PRIÈRE DU JOUR'), findsOneWidget);
      // Stories sous recherche, avant Prière du jour.
      final yRecherche = tester
          .getTopLeft(
              find.text('Rechercher un verset, un membre, un événement'))
          .dy;
      final yStories = tester.getTopLeft(find.text('Stories test')).dy;
      final yPriere = tester.getTopLeft(find.text('PRIÈRE DU JOUR')).dy;
      expect(yStories, greaterThan(yRecherche));
      expect(yStories, lessThan(yPriere));
      expect(find.text('Maintenant'), findsNothing);
      // Raccourci Don réel.
      await tester.tap(find.text('Don'));
      await tester.pump();
      expect(dons, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('soir et nuit, salutations', (tester) async {
      await _pomper(tester, heure: 20);
      expect(find.text('Bonsoir, Axel'), findsOneWidget);
      await _pomper(tester, heure: 1);
      expect(find.text('Bonne nuit, Axel'), findsOneWidget);
      await _pomper(tester, heure: 15);
      expect(find.text('Bon après-midi, Axel'), findsOneWidget);
    });

    testWidgets('toucher avance, rotation douce', (tester) async {
      await _pomper(tester);
      final avant = _mot(tester);
      await tester.tap(find.byKey(const ValueKey('motValorisant')).first);
      await tester.pump(const Duration(milliseconds: 500));
      final apresToucher = _mot(tester);
      expect(apresToucher, isNot(avant));
      await tester.pump(const Duration(seconds: 8));
      await tester.pump(const Duration(milliseconds: 500));
      expect(_mot(tester), isNot(apresToucher));
      expect(tester.takeException(), isNull);
    });

    testWidgets('mouvement réduit, pas de rotation auto', (tester) async {
      await _pomper(tester, mouvementReduit: true);
      final avant = _mot(tester);
      await tester.pump(const Duration(seconds: 20));
      expect(_mot(tester), avant);
      await tester.tap(find.byKey(const ValueKey('motValorisant')).first);
      await tester.pump();
      expect(_mot(tester), isNot(avant));
      expect(tester.takeException(), isNull);
    });
  });

  group('partage verset du jour', () {
    test('WhatsApp, texte exact encodé', () {
      expect(texteWhatsAppVerset(_verset),
          'Texte de test du verset.\nPhilippiens 4, 6');
      final uri = uriWhatsAppVerset(_verset);
      expect(uri.host, 'wa.me');
      expect(Uri.decodeComponent(uri.queryParameters['text']!),
          texteWhatsAppVerset(_verset));
    });

    testWidgets('choix story, WhatsApp, partage existant', (tester) async {
      var stories = 0;
      await _pomper(tester,
          onPartagerStory: () => stories++, onPartager: () {});
      await tester.ensureVisible(find.text('Partager'));
      await tester.tap(find.text('Partager'));
      await tester.pumpAndSettle();
      expect(find.text('Partager en story'), findsOneWidget);
      expect(find.text('Partager sur WhatsApp'), findsOneWidget);
      await tester.tap(find.text('Partager en story'));
      await tester.pumpAndSettle();
      expect(stories, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('carte verset, story et WhatsApp', (tester) async {
      var stories = 0;
      await tester.pumpWidget(MaterialApp(
        home: PageCarteVerset(
          verset: _verset,
          onPartagerStory: () => stories++,
        ),
      ));
      await tester.pump();
      expect(find.text('Partager en story'), findsOneWidget);
      expect(find.text('Partager sur WhatsApp'), findsOneWidget);
      await tester.tap(find.text('Partager en story'));
      await tester.pump();
      expect(stories, 1);
      expect(tester.takeException(), isNull);
    });
  });

  group('premiers pas, première connexion seulement', () {
    test('éligibilité, nouveau membre seulement', () {
      final now = DateTime(2026, 12, 18, 10);
      expect(premiersPasEligible(DateTime(2026, 12, 18, 9), maintenant: now),
          isTrue);
      expect(premiersPasEligible(DateTime(2026, 12, 11, 10), maintenant: now),
          isTrue);
      expect(
          premiersPasEligible(DateTime(2026, 12, 1), maintenant: now), isFalse);
      expect(
          premiersPasEligible(DateTime(2025, 1, 1), maintenant: now), isFalse);
      expect(premiersPasEligible(null, maintenant: now), isFalse);
    });

    test('vus une fois, par compte', () async {
      SharedPreferences.setMockInitialValues({});
      expect(await premiersPasDejaVus('compte-a'), isFalse);
      await marquerPremiersPasVus('compte-a');
      expect(await premiersPasDejaVus('compte-a'), isTrue);
      expect(await premiersPasDejaVus('compte-b'), isFalse);
    });
  });
}
