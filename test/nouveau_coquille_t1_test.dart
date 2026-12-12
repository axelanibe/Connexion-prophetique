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

Future<void> _ouvrirTiroir(WidgetTester tester) async {
  await tester.tap(find.byIcon(LucideIcons.menu));
  await tester.pumpAndSettle();
}

void main() {
  group('T1, nouvelle coquille', () {
    testWidgets('en-tête allégé : CP seul à 390 px, nom dès 430 px',
        (tester) async {
      await _pomper(tester);
      // Lot D, 12 déc. 2026 : en mobile le nom long laisse
      // la place aux actions et à Ouvrir l'app.
      expect(find.text('CONNEXION PROPHÉTIQUE'), findsNothing);
      expect(find.text('CP'), findsOneWidget);
      expect(
        tester.getSize(find.byKey(const ValueKey('avatarEntete'))),
        const Size(48, 48),
      );
      expect(tester.takeException(), isNull);
      tester.view.physicalSize = const Size(430, 844);
      await tester.pumpAndSettle();
      expect(find.text('CONNEXION PROPHÉTIQUE'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('barre du bas : 5 onglets, navigation entre eux', (tester) async {
      await _pomper(tester);
      // Maquette du 11 déc. 2026 : Accueil, Bible, Camps au
      // centre, Connexion, Plus. Librairie n'est plus dans
      // la barre, elle vit dans Plus.
      for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus']) {
        expect(find.text(label), findsWidgets);
      }
      expect(find.text('Librairie'), findsNothing);
      final centres = [
        for (final label in ['Accueil', 'Bible', 'Camps', 'Connexion', 'Plus'])
          tester.getCenter(find.text(label).last).dx,
      ];
      for (var i = 1; i < centres.length; i++) {
        expect(centres[i], greaterThan(centres[i - 1]));
      }
      await tester.tap(find.byKey(const ValueKey('iconeCampsBarreBas')));
      await tester.pumpAndSettle();
      expect(find.text('Camps'), findsNWidgets(2));
      await tester.tap(find.byIcon(LucideIcons.bookOpen));
      await tester.pumpAndSettle();
      expect(find.text('Bible'), findsNWidgets(2));
      await tester.tap(find.byIcon(LucideIcons.ellipsis));
      await tester.pumpAndSettle();
      expect(find.text('Croissance spirituelle'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.home));
      await tester.pumpAndSettle();
      expect(find.text('Accueil'), findsNWidgets(2));
      expect(tester.takeException(), isNull);
    });

    testWidgets('badge messagerie : vrai nombre, masqué à 0', (tester) async {
      final nonLus = ValueNotifier<int>(2);
      await _pomper(tester, nonLus: nonLus);
      expect(find.text('2'), findsOneWidget);
      nonLus.value = 0;
      await tester.pump();
      expect(find.text('2'), findsNothing);
      nonLus.value = 5;
      await tester.pump();
      expect(find.text('5'), findsOneWidget);
    });

    testWidgets('tiroir : carte membre, groupes, recherche filtre', (tester) async {
      await _pomper(tester);
      await _ouvrirTiroir(tester);
      expect(find.text('Test Membre'), findsOneWidget);
      expect(find.text('CP-TEST-0000'), findsOneWidget);
      expect(find.text('Membre depuis 2025'), findsOneWidget);
      // 9 déc. 2026, décision d'Axel : « Ma carte » est deux
      // fois dans le tiroir, la carte en haut et l'entrée à
      // la place de « Mon profil », qui n'y est plus.
      expect(find.text('Ma carte'), findsNWidgets(2));
      expect(find.text('Mon profil'), findsNothing);
      expect(find.text('Mon espace'), findsOneWidget);
      expect(find.text('Au quotidien'), findsOneWidget);
      await tester.enterText(find.byType(TextField), 'journal');
      await tester.pumpAndSettle();
      expect(find.text('Journal personnel'), findsOneWidget);
      expect(find.text('Méditation'), findsNothing);
      expect(find.text('Mon espace'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('page Plus : 10 entrées en 3 sections, Librairie comprise', (tester) async {
      await _pomper(tester);
      // Plus est plus haut que 844 px depuis les 3 sections
      // du 8 déc. 2026, on grandit la fenêtre pour que les
      // 10 entrées soient construites et ordonnées.
      tester.view.physicalSize = const Size(390, 1400);
      await tester.tap(find.byIcon(LucideIcons.ellipsis));
      await tester.pumpAndSettle();
      const ordre = [
        'Croissance spirituelle',
        'Librairie',
        'Jeux bibliques',
        'Mes fonctions',
        'Mes présences',
        'Mes documents',
        'Espace structure',
        'Abonnement',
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
      await tester.scrollUntilVisible(
        find.byIcon(LucideIcons.settings),
        100,
        scrollable: find
            .descendant(
              of: find.byType(Drawer),
              matching: find.byType(Scrollable),
            )
            .first,
      );
      await tester.tap(find.byIcon(LucideIcons.settings));
      await tester.pumpAndSettle();
      // La sécurité est dans l'onglet Sécurité : trois onglets,
      // Apparence, Notifications, Sécurité.
      await tester.tap(find.text('Sécurité'));
      await tester.pumpAndSettle();
    }

    // Maquette Paramètres, 1er déc. 2026 : la sécurité est en
    // lignes fixes, sans suppression de compte.
    testWidgets('Paramètres : sécurité, maquette, sans suppression',
        (tester) async {
      await _pomper(tester);
      await _ouvrirTiroir(tester);
      await ouvrirParametres(tester);
      await tester.pumpAndSettle();
      expect(find.text('Sauvegarde des données'), findsOneWidget);
      expect(find.text('Appareils connectés'), findsOneWidget);
      expect(find.text('Zone sensible'), findsOneWidget);
      expect(find.text('Vider le cache local'), findsOneWidget);
      expect(find.text('Supprimer son compte'), findsNothing);
    });

    testWidgets('cloche et photo ouvrent Notifications et Mon profil', (tester) async {
      await _pomper(tester);
      await tester.tap(find.byIcon(LucideIcons.bell));
      await tester.pumpAndSettle();
      expect(find.text('Notifications'), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.chevronLeft));
      await tester.pumpAndSettle();
      await tester.tap(find.byKey(const ValueKey('avatarEntete')));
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
      expect(find.byIcon(LucideIcons.menu), findsOneWidget);
      await tester.tap(find.byIcon(LucideIcons.chevronLeft));
      await tester.pumpAndSettle();
      expect(retours, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('tiroir : entrée Ma carte ouvre la carte', (tester) async {
      await _pomper(tester);
      await _ouvrirTiroir(tester);
      await tester.tap(find.byIcon(LucideIcons.idCard));
      await tester.pumpAndSettle();
      expect(find.text('Ma carte'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('barre du bas, 9 déc. 2026 : inactives #64748B en clair',
        (tester) async {
      reglageTheme.mode.value = ThemeMode.light;
      addTearDown(() => reglageTheme.mode.value = ThemeMode.system);
      await _pomper(tester);
      final barreClaire = tester
          .widget<BottomNavigationBar>(find.byType(BottomNavigationBar));
      expect(barreClaire.unselectedItemColor, const Color(0xFF64748B));
      expect(barreClaire.selectedItemColor, PaletteNouvelle.bleuNuit);
      expect(barreClaire.backgroundColor, Colors.white);
      // Pastille or sous l'onglet actif, en clair aussi.
      expect(
        find.descendant(
          of: find.byType(BottomNavigationBar),
          matching: find.byWidgetPredicate((w) =>
              w is Container &&
              w.decoration is BoxDecoration &&
              (w.decoration as BoxDecoration).shape == BoxShape.circle &&
              (w.decoration as BoxDecoration).color ==
                  PaletteNouvelle.or),
        ),
        findsOneWidget,
      );
      reglageTheme.mode.value = ThemeMode.dark;
      await tester.pumpAndSettle();
      final barreSombre = tester
          .widget<BottomNavigationBar>(find.byType(BottomNavigationBar));
      expect(barreSombre.selectedItemColor, PaletteNouvelle.or);
      expect(barreSombre.unselectedItemColor, PaletteNouvelle.douxSombre);
      // Fond bleu nuit en sombre, maquette du 11 déc. 2026.
      expect(barreSombre.backgroundColor, PaletteNouvelle.bleuNuit);
      expect(tester.takeException(), isNull);
    });
  });
}
