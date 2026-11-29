// Zones grises des pages poussées nues, maquette 29 nov. 2026.
// Cause : PageParametres et PageDemarches étaient poussées sans
// Scaffold, donc sans Material ; ListTile construit un Ink qui
// appelle Material.of(context) et lève en production, la page
// devient un rectangle gris (RenderErrorBox). Correctif : les
// deux pages se donnent un Scaffold avec barre et retour quand
// elles sont poussées (poussee: true).
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/notif_settings.dart';
import 'package:connexion_prophetique/nouveau/page_demarche.dart';
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

Future<void> _pousser(WidgetTester tester, Widget page) async {
  await tester.pumpWidget(
    MaterialApp(
      home: Builder(
        builder: (context) => Scaffold(
          body: Center(
            child: TextButton(
              onPressed: () => Navigator.of(context).push(
                MaterialPageRoute(builder: (_) => page),
              ),
              child: const Text('ouvrir'),
            ),
          ),
        ),
      ),
    ),
  );
  await tester.tap(find.text('ouvrir'));
  await tester.pump();
  await tester.pump(const Duration(milliseconds: 300));
}

void main() {
  setUp(() async {
    SharedPreferences.setMockInitialValues({});
    reglageTheme.mode.value = ThemeMode.system;
    await notifSettings.load();
  });

  testWidgets(
      'paramètres poussés : onglet Apparence complet, sans zone grise',
      (tester) async {
    await _pousser(tester, const PageParametres(poussee: true));
    expect(find.byType(BackButton), findsOneWidget);
    expect(find.text('Thème'), findsOneWidget);
    expect(find.text('Système'), findsOneWidget);
    expect(find.text('Clair'), findsOneWidget);
    expect(find.text('Sombre'), findsOneWidget);
    expect(find.text('Taille du texte'), findsOneWidget);
    expect(find.text('Langue'), findsOneWidget);
    expect(find.byType(ErrorWidget), findsNothing);
  });

  testWidgets(
      'paramètres poussés : 3 accordéons, Tout basculer, Écouter sur la sonnerie',
      (tester) async {
    await _pousser(tester, const PageParametres(poussee: true));
    await tester.tap(find.text('Notifications'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.text('Finances et Cotisations (3)'), findsOneWidget);
    expect(find.text('Vie communautaire et Événements (4)'), findsOneWidget);
    expect(find.text('Scolarité et Messages (8)'), findsOneWidget);
    expect(find.text('Tout basculer'), findsNWidgets(3));
    // Écouter est dans la rangée de la sonnerie, pas des messages.
    final rangeeEcouter = find.ancestor(
      of: find.text('Écouter'),
      matching: find.byType(Row),
    );
    expect(
      find.descendant(
        of: rangeeEcouter,
        matching: find.text('Sonnerie d’appel'),
      ),
      findsOneWidget,
    );
    // Ouvrir le premier accordéon : ses 3 interrupteurs apparaissent.
    await tester.tap(find.text('Finances et Cotisations (3)'));
    await tester.pump();
    expect(find.text('Paiement validé'), findsOneWidget);
    expect(find.text('Paiement refusé'), findsOneWidget);
    expect(find.text('Rappel de cotisation'), findsOneWidget);
    expect(find.byType(ErrorWidget), findsNothing);
  });

  testWidgets(
      'paramètres poussés : Sécurité, libellé de suppression conforme',
      (tester) async {
    await _pousser(tester, const PageParametres(poussee: true));
    await tester.tap(find.text('Sécurité'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.text('Supprimer son compte'), findsOneWidget);
    expect(find.text('Désactivation 30 jours, annulable'), findsOneWidget);
    expect(find.text('Action définitive'), findsNothing);
    expect(find.byType(ErrorWidget), findsNothing);
  });

  testWidgets(
      'démarche poussée : onglets, demande urgente visible, sans zone grise',
      (tester) async {
    // Fenêtre haute : le formulaire tient entier dans la liste.
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await _pousser(tester, const PageDemarches(poussee: true));
    expect(find.byType(BackButton), findsOneWidget);
    expect(find.text('Nouvelle demande'), findsOneWidget);
    expect(find.text('Mes demandes'), findsOneWidget);
    expect(find.text('Demande urgente'), findsOneWidget);
    expect(find.text('Joindre une pièce (0/3)'), findsOneWidget);
    expect(find.text('Commencer une démarche'), findsOneWidget);
    await tester.tap(find.text('Mes demandes'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 400));
    expect(
      find.text(
        'Vos demandes sont privées : vous seul et la structure les voyez.',
      ),
      findsOneWidget,
    );
    expect(find.byType(ErrorWidget), findsNothing);
  });
}
