// Nouvel écran Paramètres, maquette Espace structure,
// 1er déc. 2026, consigne « mot pour mot » : onglets or,
// cartes de thème et aperçu CP, segment Petit, Normal,
// Grand, langue en lignes, 4 interrupteurs de notification,
// sécurité avec sauvegarde branchée, appareils et zone
// sensible avec vider le cache. Rien d'autre : ni sons,
// ni journal, ni Autorisations, ni suppression de compte.
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  // Coffre simulé, comme dans session_reinstallation_116 :
  // sans lui, la lecture de la clé de sauvegarde ne répond
  // jamais en test et la ligne Sauvegarde reste bloquée.
  const canalCoffre = MethodChannel(
    'plugins.it_nomads.com/flutter_secure_storage',
  );
  final coffre = <String, String>{};

  setUp(() {
    // Préférences simulées : sans elles, getInstance ne répond
    // jamais en test et la lecture de la clé de sauvegarde, qui
    // passe par les préférences en migration, reste bloquée.
    SharedPreferences.setMockInitialValues({});
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(canalCoffre, (MethodCall appel) async {
      final args = appel.arguments as Map?;
      switch (appel.method) {
        case 'read':
          return coffre[args?['key'] as String?];
        case 'write':
          coffre[args?['key'] as String] = args?['value'] as String;
          return null;
        case 'delete':
          coffre.remove(args?['key'] as String);
          return null;
        case 'containsKey':
          return coffre.containsKey(args?['key'] as String?);
        default:
          return null;
      }
    });
  });

  tearDown(() {
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMethodCallHandler(canalCoffre, null);
    coffre.clear();
  });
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
    // Lot 9 : prière, camps, cotisation et heures calmes
    // ont leur interrupteur, 8 au total.
    expect(find.text('Chaîne de prière'), findsOneWidget);
    expect(find.text('Camps et retraites'), findsOneWidget);
    expect(find.text('Rappel de cotisation'), findsOneWidget);
    expect(find.byType(Switch), findsNWidgets(8));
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
    // Sans sauvegarde sur cet appareil, l'état réel, pas le
    // texte fixe de la maquette.
    expect(find.text('Aucune sauvegarde'), findsOneWidget);
    expect(find.text('À configurer'), findsOneWidget);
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
    expect(interrupteurs, findsNWidgets(8));
    for (var i = 0; i < 6; i++) {
      expect(tester.widget<Switch>(interrupteurs.at(i)).value, isTrue);
    }
    // Heures calmes et nouvelle demande, coupées par défaut.
    expect(tester.widget<Switch>(interrupteurs.at(6)).value, isFalse);
    expect(tester.widget<Switch>(interrupteurs.at(7)).value, isFalse);
  });

  testWidgets('paramètres maquette : la sauvegarde se déclenche depuis la ligne',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Sécurité'));
    await tester.pumpAndSettle();
    // La ligne Sauvegarde déclenche une action, elle n'ouvre
    // pas de page : sans mot de passe, elle demande d'en
    // définir un. Annuler referme le dialogue, la ligne
    // retrouve son état. runAsync : la lecture du coffre
    // passe par un canal de plateforme, elle ne se termine
    // pas dans la zone fausse horloge de testWidgets.
    await tester.tap(find.text('Sauvegarde des données'));
    await tester.runAsync(() async {
      await Future.delayed(const Duration(milliseconds: 500));
    });
    await tester.pump();
    expect(find.text('Mot de passe de sauvegarde'), findsWidgets);
    await tester.tap(find.text('Annuler'));
    await tester.pumpAndSettle();
    expect(find.text('Mot de passe de sauvegarde'), findsNothing);
    expect(find.text('Aucune sauvegarde'), findsOneWidget);
    expect(find.text('Sauvegarder maintenant'), findsNothing);
    expect(find.text('Exporter le journal'), findsNothing);
    // La ligne Appareils reste fixe, sans action.
    await tester.tap(find.text('Appareils connectés'));
    await tester.pumpAndSettle();
    expect(find.text('Déconnecter tous les appareils'), findsNothing);
  });
}
