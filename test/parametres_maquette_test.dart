// Nouvel écran Paramètres, maquette Espace structure,
// 1er déc. 2026, consigne « mot pour mot » : onglets or,
// cartes de thème et aperçu CP, segment Petit, Normal,
// Grand, langue en lignes, 4 interrupteurs de notification,
// sécurité en lignes fixes, zone sensible avec vider le
// cache. Rien d'autre : ni sons, ni Drive, ni journal,
// ni Autorisations, ni suppression de compte.
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('paramètres maquette : apparence, thème et aperçu CP',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    expect(find.text('Apparence'), findsOneWidget);
    expect(find.text('Notifications'), findsOneWidget);
    expect(find.text('Sécurité'), findsOneWidget);
    expect(find.text('THÈME'), findsOneWidget);
    expect(find.text('Clair'), findsOneWidget);
    expect(find.text('Sombre'), findsOneWidget);
    expect(find.text('Système'), findsNothing);
    expect(find.text('Automatique'), findsOneWidget);
    expect(find.text('Camp KAIROS 2027'), findsOneWidget);
    expect(
      find.text('Inscriptions ouvertes, places limitées.'),
      findsOneWidget,
    );
    expect(find.text('Publier'), findsOneWidget);
    expect(find.text('TAILLE DU TEXTE'), findsOneWidget);
    expect(find.text('Petit'), findsOneWidget);
    expect(find.text('Normal'), findsOneWidget);
    expect(find.text('Grand'), findsOneWidget);
    expect(find.text('Très grand'), findsNothing);
    expect(find.text('LANGUE'), findsOneWidget);
    expect(find.text('Français'), findsOneWidget);
    expect(find.text('Côte d’Ivoire'), findsOneWidget);
    expect(find.text('English'), findsOneWidget);
  });

  testWidgets('paramètres maquette : notifications en interrupteurs',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Notifications'));
    await tester.pumpAndSettle();
    expect(find.text('VIE SPIRITUELLE & PROGRAMMES'), findsOneWidget);
    expect(find.text('Annonces et actualités'), findsOneWidget);
    expect(find.text("Rappels d'événements et veillées"), findsOneWidget);
    expect(find.text('TRÉSORERIE & COTISATIONS'), findsOneWidget);
    expect(find.text('Paiement validé ou refusé'), findsOneWidget);
    expect(find.text('ADMINISTRATION & DÉMARCHES'), findsOneWidget);
    expect(find.text('Nouvelle demande reçue'), findsOneWidget);
    expect(find.byType(Switch), findsNWidgets(4));
    expect(find.text('Son des notifications'), findsNothing);
    expect(find.text('Vibration'), findsNothing);
    expect(find.text('Tout basculer'), findsNothing);
    expect(find.text('Finances et Cotisations (3)'), findsNothing);
  });

  testWidgets('paramètres maquette : sécurité et zone sensible',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Sécurité'));
    await tester.pumpAndSettle();
    expect(find.text('Sauvegarde des données'), findsOneWidget);
    expect(find.text("Dernière sauvegarde aujourd'hui"), findsOneWidget);
    expect(find.text('Active'), findsOneWidget);
    expect(find.text('Appareils connectés'), findsOneWidget);
    expect(find.text('iPhone · Connexion active'), findsOneWidget);
    expect(find.text('1 actif'), findsOneWidget);
    // Membre, pas administrateur : la ligne 2FA est absente.
    expect(find.text('Double authentification (2FA)'), findsNothing);
    expect(find.text('Zone sensible'), findsOneWidget);
    await tester.ensureVisible(find.text('Vider le cache local'));
    await tester.pumpAndSettle();
    expect(find.text('Vider le cache local'), findsOneWidget);
    expect(find.text('Supprimer son compte'), findsNothing);
    expect(find.text('AUTORISATIONS'), findsNothing);
    expect(find.text('Sauvegarder maintenant'), findsNothing);
    expect(find.text('Exporter le journal'), findsNothing);
    expect(find.text('Importer le journal'), findsNothing);
    expect(find.text('Déconnecter tous les appareils'), findsNothing);
  });

  testWidgets(
      'paramètres maquette : thème Automatique sélectionné pour un utilisateur neuf',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    final automatique = find.ancestor(
      of: find.text('Automatique'),
      matching: find.byType(InkWell),
    );
    expect(
      find.descendant(of: automatique, matching: find.byIcon(Icons.check)),
      findsOneWidget,
    );
    final clair = find.ancestor(
      of: find.text('Clair'),
      matching: find.byType(InkWell),
    );
    expect(
      find.descendant(of: clair, matching: find.byIcon(Icons.check)),
      findsNothing,
    );
  });

  testWidgets(
      'paramètres maquette : paiement allumé pour un utilisateur neuf',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Notifications'));
    await tester.pumpAndSettle();
    final interrupteurs = find.byType(Switch);
    expect(interrupteurs, findsNWidgets(4));
    expect(tester.widget<Switch>(interrupteurs.at(0)).value, isTrue);
    expect(tester.widget<Switch>(interrupteurs.at(1)).value, isTrue);
    expect(tester.widget<Switch>(interrupteurs.at(2)).value, isTrue);
    expect(tester.widget<Switch>(interrupteurs.at(3)).value, isFalse);
  });

  testWidgets('paramètres maquette : les lignes de sécurité sont fixes',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Sécurité'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Sauvegarde des données'));
    await tester.pumpAndSettle();
    expect(find.text('Sauvegarder maintenant'), findsNothing);
    expect(find.text('Exporter le journal'), findsNothing);
    await tester.tap(find.text('Appareils connectés'));
    await tester.pumpAndSettle();
    expect(find.text('Déconnecter tous les appareils'), findsNothing);
  });
}
