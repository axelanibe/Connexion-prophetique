// Tests du lot « maquette appliquée », 29 nov. 2026 :
// accueil admin, bouton Retirer, 24 heures de la chaîne,
// menu Supprimer pour la structure, liste des annonces
// audio. Les membres, les activités et les annonces
// ci-dessous sont des exemples de test, jamais de vraies
// données.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/carte_publication.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/modeles_connexion.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_activites_admin.dart';
import 'package:connexion_prophetique/nouveau/page_annonces_audio_admin.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';
import 'package:connexion_prophetique/nouveau/service_t18.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';
import 'package:connexion_prophetique/nouveau/tiroir.dart';

class _FauxServiceT9 implements ServiceT9 {
  /// Membre du profil, pour la salutation de l'accueil.
  /// Le getter vient du champ. chargerMembre le renseigne,
  /// comme le vrai service : la salutation n'apparaît qu'une
  /// fois le profil chargé.
  Member? membre;

  @override
  Future<void> chargerMembre() async {
    chargerMembreAppele = true;
    membre = Member(
      'ANIBE ADJA MAURICE AXEL',
      'CP-AA-2526',
      '',
      DateTime(2025, 3, 2),
      fonction: 'PCA',
      anneeAdhesion: 2025,
    );
  }

  /// Vrai quand chargerMembre a été appelé : prouve que
  /// l'écran charge le profil au lieu de le supposer connu.
  var chargerMembreAppele = false;

  final _creneaux = <CreneauPriere>[
    for (var h = 0; h < 24; h++)
      CreneauPriere(heure: h, prenom: h == 8 ? 'Marie' : ''),
  ];

  @override
  dynamic noSuchMethod(Invocation invocation) {
    final nom = invocation.memberName
        .toString()
        .replaceAll('Symbol("', '')
        .replaceAll('")', '');
    if (nom == 'accesAdmin') return true;
    if (nom == 'demandesBureau') return const <DemandeSuivi>[];
    if (nom == 'chargerEspaceStructure') return Future<void>.value();
    if (nom == 'chargerChaine') return Future<void>.value();
    if (nom == 'creneaux') return _creneaux;
    if (nom == 'monCreneau') return null;
    if (nom == 'chainePasse') return false;
    return super.noSuchMethod(invocation);
  }
}

class _FauxServiceT18 implements ServiceT18 {
  @override
  List<ChiffreAdmin> chiffres = const [
    ChiffreAdmin(libelle: 'Membres inscrits', valeur: '128'),
    ChiffreAdmin(libelle: 'Présences ce mois', valeur: '54'),
    ChiffreAdmin(libelle: 'Cotisations FCFA', valeur: '96 000'),
    ChiffreAdmin(libelle: 'Inscriptions au camp', valeur: '37'),
    ChiffreAdmin(libelle: 'Demandes en attente', valeur: '3'),
    ChiffreAdmin(libelle: 'Établissements', valeur: '—'),
  ];

  @override
  Future<void> chargerTableauDeBord() async {}

  @override
  List<EvenementAdmin> evenements = const [
    EvenementAdmin(
      id: 'e1',
      nom: 'KAIROS 2027',
      type: 'camp',
      lieu: 'Bonoua',
      pays: 'Côte d’Ivoire',
    ),
  ];

  /// Après un retrait, le rechargement ne voit plus l'activité,
  /// comme côté serveur où publie false la sort de la liste.
  var retire = false;

  @override
  Future<void> chargerEvenements() async {
    if (retire) evenements = const [];
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  group('maquette appliquée', () {
    testWidgets('accueil réorganisé : salutation, 5 chiffres, sections, sans Structure',
        (tester) async {
      // Fenêtre haute : toutes les entrées tiennent à l'écran,
      // sans quoi celles du bas ne sont pas construites.
      tester.view.physicalSize = const Size(800, 5000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      final serviceT9 = _FauxServiceT9();
      serviceT9.membre = Member(
        'ANIBE ADJA MAURICE AXEL',
        'CP-AA-2526',
        '',
        DateTime(2025, 3, 2),
        fonction: 'PCA',
        anneeAdhesion: 2025,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageAccueilAdmin(
              service: serviceT9,
              serviceT18: _FauxServiceT18(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Salutation : prénom usuel, établissement et fonction.
      expect(find.text('Bonjour, Axel'), findsOneWidget);
      expect(find.text('Bureau national · PCA'), findsOneWidget);
      // Les 5 chiffres, avec leurs vraies valeurs de test.
      expect(find.text('Membres inscrits'), findsOneWidget);
      expect(find.text('128'), findsOneWidget);
      expect(find.text('Présences ce mois'), findsOneWidget);
      expect(find.text('Cotisations FCFA'), findsOneWidget);
      expect(find.text('Inscriptions au camp'), findsOneWidget);
      expect(find.text('Demandes en attente'), findsOneWidget);
      expect(find.text('Établissements'), findsNothing);
      // Les 3 actions rapides, avec leur titre.
      expect(find.text('Actions rapides'), findsOneWidget);
      expect(find.text('Gérer les membres'), findsOneWidget);
      expect(find.text('Publier une actualité'), findsOneWidget);
      expect(find.text('Scanner QR · Encaisser espèces'), findsOneWidget);
      // Les sections réorganisées.
      expect(find.text('Au quotidien'), findsOneWidget);
      expect(find.text('Comptabilité'), findsOneWidget);
      expect(find.text('Annonces audio'), findsOneWidget);
      expect(find.text('Gouvernance'), findsOneWidget);
      expect(find.text('Journal d’audit'), findsOneWidget);
      expect(find.text('Exports complets'), findsOneWidget);
      expect(find.text('Mes démarches'), findsOneWidget);
      expect(find.text('Attestations'), findsOneWidget);
      // La partie Structure n'est plus sur l'accueil.
      expect(find.text('Nos établissements'), findsNothing);
      expect(find.text('Département scolaire'), findsNothing);
      expect(find.text('Tremplin professionnel'), findsNothing);
      expect(find.text('Liens parent-enfant'), findsNothing);
      // Pied de page.
      expect(find.text('Version 1.0.2'), findsOneWidget);
      // Paramètres hors de l'espace administrateur, 29 nov. 2026 :
      // sa place est dans le tiroir, pas dans Gouvernance, et
      // « Réglages des notifications » faisait double emploi
      // avec l'onglet Notifications des Paramètres.
      expect(find.text('Paramètres'), findsNothing);
      expect(find.text('Réglages des notifications'), findsNothing);
      // Jamais les demandes de prière sur l'accueil admin :
      // les sujets restent privés, par e-mail seulement.
      expect(find.text('Demandes de prière à suivre'), findsNothing);
    });

    testWidgets('accueil admin : la salutation apparaît une fois le profil chargé',
        (tester) async {
      // Salutation absente en production, 29 nov. 2026 : le
      // profil n'était jamais chargé sur l'accueil admin, donc
      // s.membre restait null. Le faux charge le membre dans
      // chargerMembre, comme le vrai service : sans l'appel,
      // la salutation resterait absente et ce test échouerait.
      tester.view.physicalSize = const Size(800, 5000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      final serviceT9 = _FauxServiceT9();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageAccueilAdmin(
              service: serviceT9,
              serviceT18: _FauxServiceT18(),
            ),
          ),
        ),
      );
      // Une fois le profil chargé, la salutation s'affiche.
      await tester.pumpAndSettle();
      expect(serviceT9.chargerMembreAppele, isTrue);
      expect(find.text('Bonjour, Axel'), findsOneWidget);
      expect(find.text('Bureau national · PCA'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('espace structure : la partie Structure y reste',
        (tester) async {
      // Fenêtre haute : toutes les entrées tiennent à l'écran,
      // sans quoi celles du bas ne sont pas construites.
      tester.view.physicalSize = const Size(800, 5000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      final serviceT9 = _FauxServiceT9();
      serviceT9.membre = Member(
        'ANIBE ADJA MAURICE AXEL',
        'CP-AA-2526',
        '',
        DateTime(2025, 3, 2),
        fonction: 'PCA',
        anneeAdhesion: 2025,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructure(
              service: serviceT9,
              serviceT18: _FauxServiceT18(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Les 6 chiffres, tuile Établissements comprise : le
      // libellé apparaît deux fois, tuile et titre de section.
      expect(find.text('Membres inscrits'), findsOneWidget);
      expect(find.text('Présences ce mois'), findsOneWidget);
      expect(find.text('Cotisations FCFA'), findsOneWidget);
      expect(find.text('Inscriptions au camp'), findsOneWidget);
      expect(find.text('Demandes en attente'), findsOneWidget);
      expect(find.text('Établissements'), findsNWidgets(2));
      // La section Établissements et ses 4 lignes.
      expect(find.text('Quotidien'), findsOneWidget);
      expect(find.text('Nos établissements'), findsOneWidget);
      expect(find.text('Département scolaire'), findsOneWidget);
      expect(find.text('Tremplin professionnel'), findsOneWidget);
      expect(find.text('Liens parent-enfant'), findsOneWidget);
      expect(find.text('Gouvernance et réglages'), findsOneWidget);
      // Ni salutation, ni pied de page dans l'Espace structure,
      // même avec un profil chargé.
      expect(find.text('Bonjour, Axel'), findsNothing);
      expect(find.text('Version 1.0.2'), findsNothing);
    });

    testWidgets('paramètres : une seule entrée, dans le tiroir',
        (tester) async {
      // La place habituelle des Paramètres, 29 nov. 2026 : le
      // tiroir, accessible à chaque membre, jamais réservé aux
      // administrateurs. Exactement une entrée, qui ouvre la
      // page à 3 onglets.
      DestinationNouvelle? navigue;
      final membre = Member('Axel Test', 'CP-AA-2526', '',
          DateTime(2025, 3, 2),
          anneeAdhesion: 2025);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          drawer: TiroirNouveau(
            membre: membre,
            onNaviguer: (d) => navigue = d,
          ),
          body: const Text('corps'),
        ),
      ));
      await tester.pump();
      tester.state<ScaffoldState>(find.byType(Scaffold)).openDrawer();
      await tester.pumpAndSettle();
      expect(find.text('Paramètres'), findsOneWidget);
      expect(find.text('Réglages des notifications'), findsNothing);
      await tester.tap(find.text('Paramètres'));
      await tester.pumpAndSettle();
      expect(navigue, DestinationNouvelle.parametres);
    });

    testWidgets('activités admin : Retirer dépublie sans effacer',
        (tester) async {
      final service = _FauxServiceT18();
      final demandes = <http.Request>[];
      final sauvegarde = api;
      addTearDown(() => api = sauvegarde);
      api = ApiClient(
        client: MockClient((http.Request requete) async {
          demandes.add(requete);
          if (requete.method == 'PUT') service.retire = true;
          return http.Response(
            jsonEncode({'id': 'e1', 'nom': 'KAIROS 2027', 'publie': false}),
            200,
          );
        }),
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageActivitesAdmin(service: service),
          ),
        ),
      );
      await tester.pump();
      await tester.pump();
      expect(find.text('KAIROS 2027'), findsOneWidget);
      // Retirer est un bouton en texte visible, pas une icône
      // seule (maquette, point 6) : le dialogue a aussi un
      // bouton Retirer, le dernier des deux.
      await tester.tap(find.text('Retirer').first);
      await tester.pumpAndSettle();
      expect(find.text('Retirer « KAIROS 2027 » ?'), findsOneWidget);
      await tester.tap(find.text('Retirer').last);
      await tester.pumpAndSettle();
      final puts = demandes.where((r) => r.method == 'PUT').toList();
      expect(puts, hasLength(1));
      expect(puts.first.url.path, endsWith('/admin/evenements/e1'));
      expect(jsonDecode(puts.first.body)['publie'], isFalse);
      expect(find.text('KAIROS 2027'), findsNothing);
    });

    testWidgets('chaîne de prière : les 24 heures en tuiles', (tester) async {
      // Fenêtre haute : les 24 tuiles tiennent à l'écran, sans
      // quoi celles du bas ne sont pas construites.
      tester.view.physicalSize = const Size(800, 5000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageChainePriere(service: _FauxServiceT9()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Compteur sur 24, un créneau pris dans le faux, 8 h.
      expect(find.text('1 temps couverts sur 24'), findsOneWidget);
      // Les 3 temps nommés gardent leur nom, les autres heures
      // n'ont que leur plage, première et dernière comprises.
      expect(find.text('Prière du matin, 05 h – 06 h'), findsOneWidget);
      expect(find.text('00 h – 01 h'), findsOneWidget);
      expect(find.text('23 h – 00 h'), findsOneWidget);
      expect(find.text('08 h – 09 h'), findsOneWidget);
    });

    testWidgets('publication : Supprimer pour la structure, sans Modifier',
        (tester) async {
      var supprime = false;
      final publication = PublicationConnexion(
        id: 'p1',
        auteurNom: 'Marie Test',
        texte: 'Publication de test.',
        estAuteur: false,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: CartePublicationConnexion(
              publication: publication,
              onSignaler: () {},
              onSupprimer: () => supprime = true,
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byType(PopupMenuButton<String>));
      await tester.pumpAndSettle();
      expect(find.text('Signaler'), findsOneWidget);
      expect(find.text('Supprimer'), findsOneWidget);
      expect(find.text('Modifier'), findsNothing);
      await tester.tap(find.text('Supprimer'));
      await tester.pumpAndSettle();
      expect(supprime, isTrue);
    });

    testWidgets('publication : sans rappel, pas de Supprimer', (tester) async {
      final publication = PublicationConnexion(
        id: 'p1',
        auteurNom: 'Marie Test',
        texte: 'Publication de test.',
        estAuteur: false,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: CartePublicationConnexion(publication: publication),
          ),
        ),
      );
      await tester.pumpAndSettle();
      // Sans aucune action (ni signaler, ni supprimer, ni
      // modifier), la carte n'affiche plus de menu du tout.
      expect(find.byType(PopupMenuButton<String>), findsNothing);
      expect(find.text('Signaler'), findsNothing);
      expect(find.text('Supprimer'), findsNothing);
      expect(find.text('Modifier'), findsNothing);
    });

    testWidgets('annonces audio : liste, Retirer, Reprogrammer',
        (tester) async {
      var annonces = <Map<String, dynamic>>[
        {
          'id': 'a1',
          'titre': 'Annonce test 1',
          'publiee_le': '2026-11-28',
          'programmee_le': null,
          'actif': true,
        },
        {
          'id': 'a2',
          'titre': 'Annonce test 2',
          'publiee_le': '2026-11-27',
          'programmee_le': '2027-01-15',
          'actif': true,
        },
      ];
      final demandes = <http.Request>[];
      final client = ApiClient(
        client: MockClient((http.Request requete) async {
          demandes.add(requete);
          if (requete.method == 'GET') {
            return http.Response(jsonEncode(annonces), 200);
          }
          if (requete.method == 'DELETE') {
            annonces = annonces.where((a) => a['id'] != 'a1').toList();
          }
          return http.Response('{}', 200);
        }),
      );
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageAnnoncesAudioAdmin(client: client),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Annonce test 1'), findsOneWidget);
      expect(find.text('Annonce test 2'), findsOneWidget);
      expect(find.text('Programmée le 15/1/2027'), findsOneWidget);
      // Boutons en texte visible, pas des icônes seules
      // (maquette, point 6).
      expect(find.text('Reprogrammer'), findsNWidgets(2));
      expect(find.text('Retirer'), findsNWidgets(2));
      // Retirer la première, confirmation, liste rechargée.
      await tester.tap(find.text('Retirer').first);
      await tester.pumpAndSettle();
      expect(find.text('Retirer « Annonce test 1 » ?'), findsOneWidget);
      await tester.tap(find.text('Retirer').last);
      await tester.pumpAndSettle();
      expect(
        demandes.where((r) => r.method == 'DELETE').single.url.path,
        endsWith('/admin/annonces-audio/a1'),
      );
      expect(find.text('Annonce test 1'), findsNothing);
      expect(find.text('Annonce test 2'), findsOneWidget);
      // Reprogrammer ouvre le sélecteur de date.
      await tester.tap(find.text('Reprogrammer').first);
      await tester.pumpAndSettle();
      expect(find.byType(DatePickerDialog), findsOneWidget);
    });

    test('annonces audio : reprogrammer envoie programmee_le', () async {
      final demandes = <http.Request>[];
      final client = ApiClient(
        client: MockClient((http.Request requete) async {
          demandes.add(requete);
          return http.Response('{}', 200);
        }),
      );
      await client.updateAnnonceAudio(
        'a1',
        programmeeLe: DateTime(2027, 1, 15),
      );
      expect(demandes, hasLength(1));
      expect(demandes.first.method, 'PUT');
      expect(
        jsonDecode(demandes.first.body)['programmee_le'],
        contains('2027-01-15'),
      );
    });
  });
}
