// Désengorgement validé, 18 déc. 2026.
// Plus membre, huit entrées essentielles exactes.
// Connexion sans réseau social, groupes courts, chaque
// entrée vers un écran réel existant.
// Données de test seulement, jamais les vraies données.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/page_connexion.dart';
import 'package:connexion_prophetique/nouveau/page_decouvrir.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/roles_acces.dart';

import 'faux_connexion_salve.dart';

void main() {
  Future<void> grandEcran(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 3000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  testWidgets('Plus membre, huit entrées exactes, toutes réelles',
      (tester) async {
    await grandEcran(tester);
    final ouvertes = <DestinationNouvelle>[];
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(body: PagePlus(onNaviguer: ouvertes.add)),
    ));
    await tester.pumpAndSettle();

    const entrees = <(String, DestinationNouvelle)>[
      ('Ma carte', DestinationNouvelle.carte),
      ('Mon profil', DestinationNouvelle.profil),
      ('Cotisations', DestinationNouvelle.cotisations),
      ('Média Chrétien', DestinationNouvelle.mediaChretien),
      ('Librairie', DestinationNouvelle.librairie),
      ('Démarche', DestinationNouvelle.demarche),
      ('Aide', DestinationNouvelle.aide),
      ('Paramètres', DestinationNouvelle.parametres),
    ];
    for (final groupe in ['Mon compte', 'Contenus', 'Aide et réglages']) {
      expect(find.text(groupe), findsOneWidget, reason: groupe);
    }
    for (final (titre, _) in entrees) {
      expect(find.text(titre), findsOneWidget, reason: titre);
    }
    // Entrées retirées de la surface Plus membre.
    for (final retiree in [
      'Abonnement',
      'Mes présences',
      'Mes documents',
      'Journal personnel',
      'Jeux bibliques',
      'Chaîne de prière',
      'Don et entraide',
      'Croissance spirituelle',
      'Encadrement',
      'Méditation',
      'Notre structure',
      'Le Bureau',
      'Nos établissements',
      'Élections',
      'Mes fonctions',
      'Scan accueil',
      'Opportunité',
      'Nouveautés',
      'Hors ligne',
      'Accessibilité',
      'À propos',
    ]) {
      expect(find.text(retiree), findsNothing, reason: retiree);
    }
    for (final (titre, _) in entrees) {
      await tester.ensureVisible(find.text(titre));
      await tester.pumpAndSettle();
      await tester.tap(find.text(titre));
      await tester.pumpAndSettle();
    }
    expect(ouvertes, [for (final (_, d) in entrees) d]);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Plus visiteur, entrées publiques seulement', (tester) async {
    await grandEcran(tester);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PagePlus(onNaviguer: (_) {}, role: RoleCompte.visiteur),
      ),
    ));
    await tester.pumpAndSettle();
    for (final publique in [
      'Média Chrétien',
      'Librairie',
      'Aide',
      'Paramètres',
    ]) {
      expect(find.text(publique), findsOneWidget, reason: publique);
    }
    for (final membre in [
      'Ma carte',
      'Mon profil',
      'Cotisations',
      'Démarche'
    ]) {
      expect(find.text(membre), findsNothing, reason: membre);
    }
    expect(tester.takeException(), isNull);
  });

  testWidgets('Plus admin séparé, Statistiques gardées', (tester) async {
    await grandEcran(tester);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PagePlus(
          onNaviguer: (_) {},
          role: RoleCompte.structure,
          modeAdmin: true,
          estAdmin: true,
          onBasculeEspace: (_) {},
        ),
      ),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Espace membre'), findsOneWidget);
    expect(find.text('Statistiques'), findsOneWidget);
    expect(find.text('Aide'), findsOneWidget);
    expect(find.text('Paramètres'), findsOneWidget);
    expect(find.text('Accessibilité'), findsNothing);
    expect(find.text('À propos'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Connexion sans fil social, groupes courts, portes réelles',
      (tester) async {
    await grandEcran(tester);
    final ouvertes = <DestinationNouvelle>[];
    await tester.pumpWidget(MaterialApp(
      home: PageConnexion(
        service: FauxConnexionSalve(),
        onRetour: () {},
        onNaviguer: ouvertes.add,
      ),
    ));
    await tester.pumpAndSettle();

    expect(find.text('Connexion'), findsOneWidget);
    for (final groupe in [
      'Prière et témoignages',
      'Membres et cellules',
      'Accompagnement',
      'Structure',
    ]) {
      expect(find.text(groupe), findsOneWidget, reason: groupe);
    }
    const entrees = <(String, DestinationNouvelle)>[
      ('Chaîne de prière', DestinationNouvelle.chainePriere),
      ('Témoignages validés', DestinationNouvelle.temoignages),
      ('Cellules et établissements', DestinationNouvelle.etablissements),
      ('Encadrement', DestinationNouvelle.suivi),
      ('Croissance spirituelle', DestinationNouvelle.croissance),
      ('Mes fonctions', DestinationNouvelle.fonctions),
      ('Le Bureau', DestinationNouvelle.bureau),
    ];
    expect(find.text('Découvrir des membres'), findsOneWidget);
    for (final (titre, _) in entrees) {
      expect(find.text(titre), findsOneWidget, reason: titre);
    }
    // Réseau social retiré de la surface.
    for (final retire in [
      'Partager',
      'PARTAGER',
      'Publier',
      'EXPLORER',
      'Filtrer le fil',
      'Tous',
      'Témoignages',
      'Prières',
      'Versets',
      'Enregistrements',
      'Notifications',
      'Catégorie : ',
      'Qu’avez-vous à partager aujourd’hui ?',
    ]) {
      expect(find.text(retire), findsNothing, reason: retire);
    }
    expect(find.byType(TextField), findsNothing);

    for (final (titre, _) in entrees) {
      await tester.ensureVisible(find.text(titre));
      await tester.pumpAndSettle();
      await tester.tap(find.text(titre));
      await tester.pumpAndSettle();
    }
    expect(ouvertes, [for (final (_, d) in entrees) d]);

    // Découvrir ouvre l'écran membres existant.
    await tester.ensureVisible(find.text('Découvrir des membres'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Découvrir des membres'));
    await tester.pumpAndSettle();
    expect(find.byType(PageDecouvrir), findsOneWidget);
    expect(find.text('Sarah Kouamé'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
  testWidgets('Coquille, destination témoignages validés réelle',
      (tester) async {
    await grandEcran(tester);
    final cle = GlobalKey<NouvelleCoquilleState>();
    await tester.pumpWidget(MaterialApp(
      home: NouvelleCoquille(
        key: cle,
        membre: null,
        accueil: const Center(child: Text('Accueil réel')),
        temoignages: const Center(child: Text('Témoignages approuvés réels')),
      ),
    ));
    await tester.pumpAndSettle();
    cle.currentState!.ouvrirDestination(DestinationNouvelle.temoignages);
    await tester.pumpAndSettle();
    expect(find.text('Témoignages approuvés réels'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
