// Lot « tout conforme », écrans 5 et 6, 1er déc. 2026 :
// Démarche administrative, Don et entraide, Mon journal
// personnel, maquette b8f783a. Les pages Démarche et Don
// appellent le serveur au chargement : les tests n'attendent
// pas la réponse, ils vérifient la structure affichée et la
// feuille de choix, l'échec réseau restant un état géré.
import 'dart:convert';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/meditation_journal.dart';
import 'package:connexion_prophetique/nouveau/page_demarche.dart';
import 'package:connexion_prophetique/nouveau/page_don_entraide.dart';
import 'package:connexion_prophetique/nouveau/page_journal.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  group('Magasin du journal : Notes libres', () {
    test('la catégorie libres existe, avec Titre et Note', () {
      expect(kJournalCategories, contains('libres'));
      expect(kJournalCategoryLabels['libres'], 'Notes libres');
      expect(kJournalSearchFields['libres'], ['titre', 'note']);
    });

    test('export et import reprennent les notes libres', () {
      final magasin = SpiritualJournalStore();
      magasin.data['libres']!.add({
        'id': 'l1',
        'titre': 'Note de test',
        'note': 'Un texte libre.',
        'date': '2026-12-01',
      });
      final brut = magasin.exportJson();
      expect(jsonDecode(brut)['libres'], hasLength(1));
      final autre = SpiritualJournalStore();
      expect(autre.importJson(brut), 1);
      expect(autre.data['libres']!.first['titre'], 'Note de test');
      expect(autre.search('texte libre', category: 'libres'), hasLength(1));
      expect(autre.total, 1);
    });
  });

  group('Journal : maquette', () {
    testWidgets('titre, rattachement, recherche, liens Exporter et Importer',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageJournal())),
      );
      await tester.pumpAndSettle();
      expect(find.text('Mon journal personnel'), findsOneWidget);
      expect(find.textContaining('Votre journal spirituel'), findsNothing);
      expect(find.text('Mon journal • Rêves'), findsOneWidget);
      expect(find.text('+ Nouvelle note'), findsOneWidget);
      expect(find.text('Exporter'), findsOneWidget);
      expect(find.text('Importer'), findsOneWidget);
      expect(find.textContaining('Sauvegarde :'), findsNothing);
      expect(find.byType(OutlinedButton), findsNothing);
    });

    testWidgets('la feuille Nouvelle note crée une note libre',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageJournal())),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('+ Nouvelle note'));
      await tester.pumpAndSettle();
      expect(find.text('Nouvelle note'), findsOneWidget);
      // Une seule manœuvre : plus de « Créer et ouvrir »,
      // ni de « Aucune rubrique choisie », seul « Fermer » reste.
      expect(find.text('Aucune rubrique choisie'), findsNothing);
      expect(find.text('Créer et ouvrir'), findsNothing);
      expect(find.text('Fermer'), findsOneWidget);
      await tester.tap(
        find.descendant(
          of: find.byType(ListTile),
          matching: find.text('Notes libres'),
        ),
      );
      await tester.pumpAndSettle();
      // La note est créée aussitôt et son formulaire s'ouvre.
      expect(find.text('Nouveau : Notes libres'), findsOneWidget);
      expect(find.text('← Retour à la liste'), findsOneWidget);
      expect(find.text('Mon journal • Notes libres'), findsOneWidget);
      await tester.enterText(
        find.byType(TextFormField).first,
        'Ma note libre',
      );
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Ma note libre'), findsOneWidget);
      expect(find.text('Aucune entrée pour le moment.'), findsNothing);
    });

    testWidgets('en anglais, le journal affiche ses libellés traduits',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageJournal())),
      );
      await tester.pumpAndSettle();
      expect(find.text('My personal journal'), findsOneWidget);
      expect(find.text('Private summary'), findsOneWidget);
      expect(find.text('+ New note'), findsOneWidget);
      expect(find.text('Mon journal personnel'), findsNothing);
    });

    testWidgets('en anglais, la démarche affiche ses libellés traduits',
        (tester) async {
      setCurrentLang('en');
      addTearDown(() => setCurrentLang('fr'));
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageDemarches())),
      );
      await tester.pump(const Duration(seconds: 1));
      await tester.pump();
      expect(find.text('Administrative step'), findsOneWidget);
      expect(find.text('New request'), findsOneWidget);
      expect(find.text('Requests received'), findsOneWidget);
    });
  });

  group('Journal : tuile de bilan', () {
    testWidgets('la tuile de bilan et l’onglet changent de rubrique',
        (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageJournal())),
      );
      await tester.pumpAndSettle();
      await tester.tap(
        find.byWidgetPredicate(
          (w) =>
              w is ChoiceChip &&
              (w.label as Text).data == 'Messages',
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Mon journal • Messages'), findsOneWidget);
    });
  });

  group('Démarche : maquette', () {
    testWidgets('3 onglets, Envoyer désactivé sans type, feuille des types',
        (tester) async {
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageDemarches())),
      );
      await tester.pump(const Duration(seconds: 3));
      await tester.pump();
      expect(find.text('Démarche administrative'), findsOneWidget);
      expect(find.text('Nouvelle demande'), findsOneWidget);
      expect(find.text('Mes demandes'), findsOneWidget);
      expect(find.text('Demandes reçues'), findsOneWidget);
      expect(find.text('Aucun type choisi'), findsOneWidget);
      expect(find.text('En attente du type'), findsOneWidget);
      expect(find.text('Envoyer la demande'), findsOneWidget);
      expect(
        tester
            .widget<FilledButton>(
              find.ancestor(
                of: find.text('Envoyer la demande'),
                matching: find.byType(FilledButton),
              ),
            )
            .onPressed,
        isNull,
      );
      expect(find.text('Commencer une démarche'), findsNothing);
      expect(find.text('Objet'), findsNothing);
      await tester.tap(find.text('Choisir ▾'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Choisir une démarche'), findsOneWidget);
      expect(find.text('Autre demande'), findsOneWidget);
      expect(
        find.text('Demande particulière à la structure'),
        findsOneWidget,
      );
      await tester.tap(find.text('Attestation de membre'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Changer ▾'), findsOneWidget);
      expect(find.text('0 / 2 jointes'), findsOneWidget);
      expect(find.text('Carte de membre à jour'), findsOneWidget);
      expect(find.text('Justificatif de cotisation'), findsOneWidget);
      expect(
        tester
            .widget<FilledButton>(
              find.ancestor(
                of: find.text('Envoyer la demande'),
                matching: find.byType(FilledButton),
              ),
            )
            .onPressed,
        isNotNull,
      );
    });

    testWidgets('Mes demandes affiche la demande, sa date et son statut',
        (tester) async {
      final faux = _FauxApiDemarches();
      api = faux;
      addTearDown(() => api = ApiClient());
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageDemarches())),
      );
      await tester.pump(const Duration(seconds: 1));
      await tester.pump();
      await tester.tap(find.text('Mes demandes'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Attestation de membre'), findsOneWidget);
      expect(find.text('Soumise le 24/11/2026'), findsOneWidget);
      expect(find.text('Validée'), findsOneWidget);
    });

    testWidgets(
        'Demandes reçues : nom, établissement, Valider envoie terminée',
        (tester) async {
      final faux = _FauxApiDemarches();
      api = faux;
      addTearDown(() => api = ApiClient());
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageDemarches())),
      );
      await tester.pump(const Duration(seconds: 1));
      await tester.pump();
      await tester.tap(find.text('Demandes reçues'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('BOKA MARIE CLAIRE'), findsOneWidget);
      expect(
        find.text("Certificat d'établissement · Céleste"),
        findsOneWidget,
      );
      expect(find.text('Valider'), findsOneWidget);
      await tester.tap(find.text('Valider'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(faux.statutEnvoye, 'terminée');
    });
  });

  group('Don et entraide : maquette', () {
    testWidgets('2 onglets, collectes vides, carte don, demande d’aide',
        (tester) async {
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageDonEntraide())),
      );
      await tester.pump(const Duration(seconds: 3));
      await tester.pump();
      expect(find.text('Don et entraide'), findsOneWidget);
      expect(find.text('Contribuer & Entraide'), findsOneWidget);
      expect(find.text('Mes dons & Demandes'), findsOneWidget);
      expect(find.text('Collectes d’entraide en cours'), findsOneWidget);
      // Sans session, le chargement échoue et la zone montre la
      // carte d'erreur ; avec une session et aucune collecte, elle
      // montre l'état vide. Les deux sont des états prévus.
      expect(
        find.text('Aucune collecte d’entraide en cours.').evaluate().isNotEmpty ||
            find.text('Chargement impossible.').evaluate().isNotEmpty,
        isTrue,
      );
      expect(find.text('Faire un don ou cotiser'), findsOneWidget);
      expect(find.text('Continuer'), findsOneWidget);
      expect(find.text('Cotisation : 1 000 F'), findsOneWidget);
      expect(find.text('Continuer vers le paiement'), findsNothing);
      await tester.tap(find.text('Mes dons & Demandes'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Demander une aide'), findsOneWidget);
      expect(
        find.text('Envoi privé à la structure. Rien de public.'),
        findsOneWidget,
      );
      expect(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText ==
                  'Description courte de votre besoin...',
        ),
        findsOneWidget,
      );
      expect(find.text('Envoyer ma demande'), findsOneWidget);
      expect(find.text('Mes dons'), findsOneWidget);
      expect(find.text('Mes demandes d’aide'), findsOneWidget);
    });
  });
}

/// Fausse API pour la page Démarche : une demande à soi,
/// terminée, et une demande reçue d'un membre, reçue.
class _FauxApiDemarches extends ApiClient {
  var statutEnvoye = '';

  @override
  String? get role => 'admin_general';

  @override
  Future<List<Map<String, dynamic>>>
      fetchMesDemandesAdministratives() async => [
            {
              'id': 'd1',
              'type': 'attestation_membre',
              'libelle': 'Attestation de membre',
              'statut': 'terminée',
              'reponse': '',
              'pieces': [],
              'cree_le': '2026-11-24T10:00:00.000Z',
            },
          ];

  @override
  Future<List<Map<String, dynamic>>>
      fetchDemandesAdministrativesAdmin() async => [
            {
              'id': 'd2',
              'type': 'certificat_etablissement',
              'libelle': "Certificat d'établissement",
              'objet': "Certificat d'établissement",
              'statut': 'reçue',
              'demandeur_nom': 'BOKA MARIE CLAIRE',
              'etablissement': 'Céleste',
            },
          ];

  @override
  Future<Map<String, dynamic>> modifierStatutDemandeAdministrative(
    String id,
    String statut, {
    String? reponse,
  }) async {
    statutEnvoye = statut;
    return {};
  }
}
