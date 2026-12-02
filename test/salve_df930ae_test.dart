// Tests de la salve 28 nov. 2026, base df930ae : élections
// membres, journal à 5 onglets, notifications regroupées
// avec réessai. Les groupes « recherche messagerie » et
// « pastille des appels manqués » sont retirés le 1er déc.
// 2026, phase 5 du lot « tout conforme » : la maquette de la
// Messagerie n'a ni bouton Nouvelle discussion, ni onglet
// Appels, ni pastille des manqués, donc la recherche de
// membres et l'historique d'appels ne sont plus joignables
// depuis cet écran.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_election_membre.dart';
import 'package:connexion_prophetique/nouveau/page_journal.dart';
import 'package:connexion_prophetique/nouveau/page_notifications_connexion.dart';

import 'faux_connexion_salve.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

void main() {
  group('Salve : élections membres', () {
    ElectionMembre _election({bool aVote = false}) => ElectionMembre(
          id: 'e1',
          titre: 'Élection du Bureau',
          poste: 'Président',
          // Dates relatives à aujourd'hui, 29 nov. 2026 : des
          // dates fixes expiraient le lendemain de l'écriture
          // du test, et les boutons Voter disparaissaient.
          dateDebut: DateTime.now().subtract(const Duration(days: 1)),
          dateFin: DateTime.now().add(const Duration(days: 1)),
          candidats: const [
            CandidatMembre(id: 'c1', nom: 'Awa Diallo', voix: 3),
            CandidatMembre(id: 'c2', nom: 'Jean Aka', voix: 1),
          ],
          totalVoix: 4,
          aVote: aVote,
          monCandidatId: aVote ? 'c1' : null,
        );

    testWidgets('scores en direct et boutons Voter', (tester) async {
      final service = FauxServiceT18()..electionActuelle = _election();
      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PageElectionMembre(service: service))),
      );
      await tester.pumpAndSettle();
      expect(find.text('Élection du Bureau'), findsOneWidget);
      expect(find.text('Scores en direct'), findsOneWidget);
      expect(find.text('Awa Diallo'), findsOneWidget);
      expect(find.text('3 voix'), findsOneWidget);
      expect(find.text('1 voix'), findsOneWidget);
      expect(find.textContaining('4 voix'), findsOneWidget);
      expect(find.text('Voter'), findsNWidgets(2));
    });

    testWidgets('voter confirme puis enregistre', (tester) async {
      final service = FauxServiceT18()..electionActuelle = _election();
      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PageElectionMembre(service: service))),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Voter').first);
      await tester.pumpAndSettle();
      expect(find.text('Voter pour Awa Diallo'), findsOneWidget);
      await tester.tap(find.descendant(
        of: find.byType(AlertDialog),
        matching: find.text('Voter'),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Vote enregistré.'), findsOneWidget);
    });

    testWidgets('déjà voté : ton vote est affiché, plus de bouton',
        (tester) async {
      final service = FauxServiceT18()..electionActuelle = _election(aVote: true);
      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PageElectionMembre(service: service))),
      );
      await tester.pumpAndSettle();
      expect(find.text('Ton vote : Awa Diallo.'), findsOneWidget);
      expect(find.text('Voter'), findsNothing);
    });

    testWidgets('hors période : aucune élection en cours', (tester) async {
      final service = FauxServiceT18()..electionActuelle = null;
      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PageElectionMembre(service: service))),
      );
      await tester.pumpAndSettle();
      expect(find.text('Aucune élection en cours.'), findsOneWidget);
    });
  });

  group('Salve : journal', () {
    testWidgets('5 onglets, bilan privé, recherche', (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(
        const MaterialApp(home: Scaffold(body: PageJournal())),
      );
      await tester.pumpAndSettle();
      // Les onglets sont des ChoiceChip dans une ListView : ils ne
      // sont construits qu'une fois visibles, on défile jusqu'à eux.
      // Les libellés existent aussi dans le bilan, d'où findsWidgets.
      await tester.drag(
        find.byType(ListView).first,
        const Offset(0, -600),
      );
      await tester.pumpAndSettle();
      for (final onglet in [
        'Rêves',
        'Projets',
        'Orientations',
        'Messages',
        'Notes libres',
      ]) {
        expect(find.text(onglet), findsWidgets);
      }
      expect(find.text('Bilan privé'), findsOneWidget);
      expect(
          find.byWidgetPredicate((w) =>
              w is TextField &&
              w.decoration?.hintText ==
                  'Rechercher par mot, date, catégorie…'),
          findsOneWidget);
    });
  });

  group('Salve : notifications', () {
    testWidgets('regroupement par date, pastille non lu', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: PageNotificationsConnexion(service: FauxConnexionSalve()),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Aujourd’hui'), findsOneWidget);
      expect(find.text('Hier'), findsOneWidget);
      // Le nom est rendu en Text.rich, pas en Text simple.
      expect(find.textContaining('Awa Diallo'), findsOneWidget);
      expect(find.text('Tout marquer lu'), findsOneWidget);
    });

    testWidgets('échec de chargement : bouton Réessayer', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: PageNotificationsConnexion(
              service: FauxConnexionSalve(enErreur: true)),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Réessayer'), findsOneWidget);
    });
  });
}
