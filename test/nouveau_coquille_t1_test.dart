// Tests de la tranche T1, nouvelle coquille, 26 nov. 2026.
// Les données de membre ci-dessous sont des données de test,
// jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

// Données de test seulement.
final _membreTest = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

Future<void> _pomper(
  WidgetTester tester, {
  ValueNotifier<int>? nonLus,
  VoidCallback? onSupprimer,
}) async {
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(MaterialApp(
    home: NouvelleCoquille(
      membre: _membreTest,
      nonLus: nonLus,
      onSupprimerCompte: onSupprimer,
    ),
  ));
  await tester.pumpAndSettle();
  expect(tester.takeException(), isNull);
}

Future<void> _ouvrirPlus(WidgetTester tester) async {
  await tester.tap(find.byIcon(LucideIcons.ellipsis));
  await tester.pumpAndSettle();
}

void main() {
  group('T1, nouvelle coquille', () {
    testWidgets('en-tête Facebook : titre entier, aucun hamburger avatar',
        (tester) async {
      await _pomper(tester);
      expect(find.text('connexion prophétique'), findsOneWidget);
      expect(find.text('CONNEXION PROPHÉTIQUE'), findsNothing);
      expect(find.text('CP'), findsNothing);
      expect(find.byIcon(LucideIcons.menu), findsNothing);
      expect(find.byKey(const ValueKey('avatarEntete')), findsNothing);
      expect(tester.takeException(), isNull);
      tester.view.physicalSize = const Size(430, 844);
      await tester.pumpAndSettle();
      expect(find.text('connexion prophétique'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('barre du bas : 5 onglets, navigation entre eux',
        (tester) async {
      await _pomper(tester);
      // Maquette du 11 déc. 2026 : Accueil, Bible, Camps au
      // centre, Connexion, Plus. Librairie n'est plus dans
      // la barre, elle vit dans Plus.
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(
            find.descendant(
                of: find.byKey(const ValueKey('barreBasseUnique')),
                matching: find.bySemanticsLabel(label)),
            findsOneWidget,
            reason: label);
      }
      expect(find.text('Librairie'), findsNothing);
      final centres = [
        for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus'])
          tester
              .getCenter(find.descendant(
                  of: find.byKey(const ValueKey('barreBasseUnique')),
                  matching: find.bySemanticsLabel(label)))
              .dx,
      ];
      for (var i = 1; i < centres.length; i++) {
        expect(centres[i], greaterThan(centres[i - 1]));
      }
      await tester.tap(find.byKey(const ValueKey('iconeCampsBarreBas')));
      await tester.pumpAndSettle();
      expect(find.text('Camps'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.bookOpen));
      await tester.pumpAndSettle();
      expect(find.text('Bible'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.ellipsis));
      await tester.pumpAndSettle();
      expect(find.text('Menu'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.home));
      await tester.pumpAndSettle();
      expect(find.text('Accueil'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('badge messagerie : vrai nombre, masqué à 0', (tester) async {
      final nonLus = ValueNotifier<int>(2);
      await _pomper(tester, nonLus: nonLus);
      expect(find.text('2'), findsNWidgets(2));
      nonLus.value = 0;
      await tester.pump();
      expect(find.text('2'), findsNothing);
      nonLus.value = 5;
      await tester.pump();
      expect(find.text('5'), findsNWidgets(2));
    });

    testWidgets('menu Plus : profil, matricule, groupes', (tester) async {
      await _pomper(tester);
      tester.view.physicalSize = const Size(390, 6000);
      await tester.pumpAndSettle();
      await _ouvrirPlus(tester);
      expect(find.text('Menu'), findsOneWidget);
      expect(find.text('Test Membre'), findsOneWidget);
      expect(find.text('Voir mon profil · CP-TEST-0000'), findsOneWidget);
      for (final groupe in [
        'Mon compte',
        'Vie spirituelle',
        'Échanges',
        'Structure',
        'Aide et réglages',
      ]) {
        expect(find.text(groupe), groupe == 'Structure' ? findsWidgets : findsOneWidget, reason: groupe);
      }
      expect(find.text('Ma carte'), findsOneWidget);
      expect(find.text('Mon profil'), findsOneWidget);
      expect(find.text('Journal personnel'), findsOneWidget);
      expect(find.text('Méditation'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('page Plus : 11 entrées en 5 sections, Librairie comprise',
        (tester) async {
      await _pomper(tester);
      // Plus est plus haut que 844 px depuis les 3 sections
      // du 8 déc. 2026, on grandit la fenêtre pour que les
      // 10 entrées soient construites et ordonnées.
      tester.view.physicalSize = const Size(390, 6000);
      await tester.tap(find.byIcon(LucideIcons.ellipsis));
      await tester.pumpAndSettle();
      const ordre = [
        'Abonnement',
        'Mes présences',
        'Mes documents',
        'Média Chrétien',
        'Jeux bibliques',
        'Croissance spirituelle',
        'Espace structure',
        'Librairie',
        'Mes fonctions',
        'Démarche administrative',
        'Aide et contact',
      ];
      final hauts = <double>[];
      for (final titre in ordre) {
        expect(find.text(titre), findsOneWidget);
        hauts.add(tester.getTopLeft(find.text(titre)).dy);
      }
      for (var i = 1; i < hauts.length; i++) {
        expect(hauts[i], greaterThan(hauts[i - 1]));
      }
      // Une seule Librairie, dans Plus : elle ouvre sa page,
      // ici la page neutre, la coquille de test n'a pas la
      // vraie page Librairie.
      expect(find.text('Librairie'), findsOneWidget);
      await tester.tap(find.text('Librairie'));
      await tester.pumpAndSettle();
      expect(find.text('Librairie'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    // Le tiroir défile, Paramètres est sous la ligne de
    // flottaison à 844 px : défiler avant de toucher.
    Future<void> ouvrirParametres(WidgetTester tester) async {
      tester.view.physicalSize = const Size(390, 6000);
      await _ouvrirPlus(tester);
      await tester.ensureVisible(find.text('Paramètres'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Paramètres'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Sécurité'));
      await tester.pumpAndSettle();
    }

    // Maquette Paramètres, 1er déc. 2026 : la sécurité est en
    // lignes fixes, sans suppression de compte.
    testWidgets('Paramètres : sécurité, maquette, sans suppression',
        (tester) async {
      await _pomper(tester);
      await ouvrirParametres(tester);
      await tester.pumpAndSettle();
      expect(find.text('Sauvegarde des données'), findsOneWidget);
      expect(find.text('Appareils connectés'), findsOneWidget);
      expect(find.text('Zone sensible'), findsOneWidget);
      expect(find.text('Vider le cache local'), findsOneWidget);
      expect(find.text('Supprimer son compte'), findsNothing);
    });

    testWidgets('cloche et profil Plus ouvrent Notifications et Mon profil',
        (tester) async {
      await _pomper(tester);
      await tester.tap(find.byIcon(LucideIcons.bell));
      await tester.pumpAndSettle();
      expect(find.text('Notifications'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.chevronLeft));
      await tester.pumpAndSettle();
      await _ouvrirPlus(tester);
      await tester.tap(find.text('Test Membre'));
      await tester.pumpAndSettle();
      expect(find.text('Mon profil'), findsOneWidget);
    });

    // 9 déc. 2026, décision d'Axel : l'entrée « Ma carte »
    // du tiroir ouvre la carte de membre. Ici la coquille
    // n'a pas de page carte, la page neutre porte son titre.
    testWidgets('Discussions : un seul retour, celui de la page',
        (tester) async {
      var retours = 0;
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: NouvelleCoquille(
          membre: _membreTest,
          messagerie: Scaffold(
            body: Row(children: [
              IconButton(
                tooltip: 'Retour',
                icon: const Icon(LucideIcons.chevronLeft),
                onPressed: () => retours++,
              ),
              const Text('Discussions'),
            ]),
          ),
        ),
      ));
      await tester.pumpAndSettle();
      await tester.tap(find.byTooltip('Messagerie'));
      await tester.pumpAndSettle();
      expect(find.text('Discussions'), findsOneWidget);
      expect(find.byIcon(LucideIcons.chevronLeft), findsOneWidget);
      expect(find.byIcon(LucideIcons.menu), findsNothing);
      await tester.tap(find.byIcon(LucideIcons.chevronLeft));
      await tester.pumpAndSettle();
      expect(retours, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('menu Plus : entrée Ma carte ouvre la carte', (tester) async {
      await _pomper(tester);
      await _ouvrirPlus(tester);
      await tester.tap(find.byIcon(LucideIcons.idCard));
      await tester.pumpAndSettle();
      expect(find.text('Ma carte'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('barre Facebook : blanc, trait bleu, icônes seulement',
        (tester) async {
      reglageTheme.mode.value = ThemeMode.light;
      addTearDown(() => reglageTheme.mode.value = ThemeMode.system);
      await _pomper(tester);
      final barre = find.byKey(const ValueKey('barreBasseUnique'));
      expect(barre, findsOneWidget);
      expect(tester.getSize(barre).height, 52);
      final barreWidget = tester.widget<Container>(barre);
      expect((barreWidget.decoration as BoxDecoration).color,
          PaletteNouvelle.blanc);
      expect(
        find.descendant(
          of: barre,
          matching: find.byWidgetPredicate((w) =>
              w is Container &&
              w.constraints?.maxHeight == 3 &&
              w.decoration is BoxDecoration &&
              (w.decoration as BoxDecoration).color == PaletteNouvelle.bleu),
        ),
        findsOneWidget,
      );
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(
          find.descendant(of: barre, matching: find.text(label)),
          findsNothing,
          reason: label,
        );
      }
      reglageTheme.mode.value = ThemeMode.dark;
      await tester.pumpAndSettle();
      expect(find.byKey(const ValueKey('barreBasseUnique')), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });
}
