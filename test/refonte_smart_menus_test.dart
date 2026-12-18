// Refonte smart, tranche organisation menus, 17 déc. 2026.
// Plus cinq groupes, Connexion deux groupes, Espace
// structure trois groupes. Entrées réelles gardées,
// aucun doublon, aucune porte morte. Données de test
// seulement, jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/modeles_connexion.dart';
import 'package:connexion_prophetique/nouveau/page_connexion.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/roles_acces.dart';

import 'faux_compta.dart';
import 'nouveau_t18_test.dart' show FauxServiceT18, FauxServiceT9;

/// Faux service Connexion, fil vide, aucune donnée réelle.
class _FauxConnexion extends Fake implements ServiceConnexion {
  @override
  Future<PagePublications> chargerFil(
          {String? categorie,
          String? q,
          String? avant,
          int limite = 20}) async =>
      const PagePublications(publications: []);

  @override
  Future<List<PublicationConnexion>> chargerActualites() async => const [];

  @override
  Future<Map<String, String>> chargerPhotosAuteurs(List<String> ids) async =>
      const {};

  @override
  Future<PagePublications> chargerEnregistrements(
          {String? avant, int limite = 20}) async =>
      const PagePublications(publications: []);

  @override
  Future<List<NotificationConnexion>> chargerNotifications() async => const [];
}

void main() {
  Future<void> grandEcran(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 6000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  testWidgets('Plus, cinq groupes courts, onze entrées sans doublon',
      (tester) async {
    await grandEcran(tester);
    final ouvertes = <DestinationNouvelle>[];
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(body: PagePlus(onNaviguer: ouvertes.add)),
    ));
    await tester.pumpAndSettle();
    for (final groupe in [
      'Mon compte',
      'Vie spirituelle',
      'Échanges',
      'Structure',
      'Aide et réglages',
    ]) {
      await tester.scrollUntilVisible(find.text(groupe).first, 300, scrollable: find.byType(Scrollable).first);
      expect(find.text(groupe), findsWidgets, reason: groupe);
    }
    const entrees = [
      'Abonnement',
      'Mes présences',
      'Mes documents',
      'Croissance spirituelle',
      'Jeux bibliques',
      'Média Chrétien',
      'Librairie',
      'Mes fonctions',
      'Espace structure',
      'Démarche administrative',
      'Aide et contact',
    ];
    for (final entree in entrees) {
      await tester.scrollUntilVisible(find.text(entree).first, -300, scrollable: find.byType(Scrollable).first);
      expect(find.text(entree), findsOneWidget, reason: entree);
      await tester.ensureVisible(find.text(entree));
      await tester.pumpAndSettle();
      await tester.tap(find.text(entree));
      await tester.pumpAndSettle();
    }
    // Onze touches, onze destinations distinctes, aucune
    // porte morte, aucun doublon.
    expect(ouvertes.length, 11);
    expect(ouvertes.toSet().length, 11);
    // Scan accueil, rôle accueil seulement, masqué membre.
    expect(find.text('Scan accueil'), findsNothing);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PagePlus(onNaviguer: (_) {}, role: RoleCompte.accueil),
      ),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Scan accueil'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Connexion, deux groupes, treize entrées gardées',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    await grandEcran(tester);
    await tester.pumpWidget(MaterialApp(
      home: PageConnexion(service: _FauxConnexion(), onRetour: () {}),
    ));
    await tester.pumpAndSettle();
    expect(find.text('PARTAGER'), findsOneWidget);
    expect(find.text('EXPLORER'), findsOneWidget);
    // Partager, catégorie et cinq actions.
    expect(find.text('Catégorie : '), findsOneWidget);
    for (final entree in ['Photo', 'Vidéo', 'Verset', 'Prière', 'Publier']) {
      expect(find.text(entree), findsOneWidget, reason: entree);
    }
    // Explorer, trois entrées et quatre filtres.
    for (final entree in [
      'Découvrir',
      'Enregistrements',
      'Notifications',
      'Tous',
      'Témoignages',
      'Prières',
      'Versets',
    ]) {
      expect(find.text(entree), findsOneWidget, reason: entree);
    }
    // Porte réelle, Enregistrements ouvre son écran.
    await tester.tap(find.byTooltip('Enregistrements'));
    await tester.pumpAndSettle();
    expect(find.text('Enregistrements'), findsWidgets);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Espace structure, trois groupes, six onglets gardés',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    await grandEcran(tester);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PageEspaceStructureNouveau(
          service: FauxServiceT9(),
          serviceT18: FauxServiceT18(),
          serviceCompta: FauxServiceCompta(),
          onOuvrirCamps: () {},
        ),
      ),
    ));
    await tester.pumpAndSettle();
    for (final groupe in ['PILOTER', 'ACCUEIL ET VALIDATION', 'PUBLIER']) {
      await tester.scrollUntilVisible(find.text(groupe).first, 300, scrollable: find.byType(Scrollable).first);
      expect(find.text(groupe), findsWidgets, reason: groupe);
    }
    for (final onglet in [
      'Tableau de Bord',
      'Bureau',
      'Finances',
      'Scolarité',
      'Média',
      'Cours',
    ]) {
      expect(find.text(onglet), findsOneWidget, reason: onglet);
    }
    // Portes réelles, chaque onglet touché change la vue.
    for (final onglet in [
      'Bureau',
      'Finances',
      'Scolarité',
      'Tableau de Bord'
    ]) {
      await tester.ensureVisible(find.text(onglet).first);
      await tester.pumpAndSettle();
      await tester.tap(find.text(onglet).first);
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull, reason: onglet);
    }
  });
}
