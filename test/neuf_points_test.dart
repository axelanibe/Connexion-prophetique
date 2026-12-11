// Tests des 9 points, 28 nov. 2026.
// Données de test seulement, jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/grille.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart'
    show ActiviteAVenir;
import 'package:connexion_prophetique/nouveau/page_inscription_camp.dart';

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  group('Grille unique, point 1', () {
    test('marges et écarts de la maquette', () {
      expect(Grille.margePage, 16);
      expect(Grille.section, 16);
      expect(Grille.tuile, 8);
      expect(Grille.titreContenu, 8);
      expect(Grille.carte, 12);
      expect(Grille.basPage, 16);
      expect(Grille.largeurMax, 720);
      // 104 depuis le 5 déc. 2026, Espace structure. Sous-titre
      // Bureau, Finances, Scolarité retiré le 5 déc. 2026,
      // règle du 24 nov. : pas d'explication, juste l'essentiel.
      expect(Grille.hauteurTuileAcces, 104);
      // Hauteur libre des cartes En chiffres, 28 nov. 2026 :
      // une hauteur fixe de 64 coupait le libellé sur deux
      // lignes, la carte prend la hauteur de son contenu.
      expect(Grille.hauteurTuileLigne, 76);
    });

    test('CSV, cellules avec virgule et guillemets', () {
      expect(csvCellule('a,b'), '"a,b"');
      expect(csvCellule('dit "oui"'), '"dit ""oui"""');
      expect(csvCellule(12), '12');
      expect(csvCellule(null), '');
      final csv = construireCsv(
        const ['Nom', 'Montant'],
        [
          ['Test Membre', 1000],
        ],
      );
      expect(csv, 'Nom,Montant\nTest Membre,1000\n');
    });
  });

  group('Département scolaire, point 4', () {
    test('séries de Côte d’Ivoire et classes', () {
      expect(seriesCoteIvoire, containsAll(['A1', 'A2', 'C', 'D', 'G2']));
      expect(classesScolaires, containsAll(['6e', 'Terminale', 'Autre']));
    });

    test('pastille À accompagner sous 10 sur 20', () {
      const accompagne = SuiviScolaire(
        id: '1',
        membreId: 'm1',
        membreNom: 'Test Membre',
        matricule: 'CP-TEST-0001',
        anneeScolaire: '2026-2027',
        moyenneAnnuelle: 8.5,
      );
      const bon = SuiviScolaire(
        id: '2',
        membreId: 'm2',
        membreNom: 'Autre Membre',
        matricule: 'CP-TEST-0002',
        anneeScolaire: '2026-2027',
        moyenneAnnuelle: 12,
      );
      expect(accompagne.aAccompagner, isTrue);
      expect(bon.aAccompagner, isFalse);
    });

    test('classe libre quand la classe est Autre', () {
      const suivi = SuiviScolaire(
        id: '1',
        membreId: 'm1',
        membreNom: 'Test Membre',
        matricule: 'CP-TEST-0001',
        classe: 'Autre',
        classeLibre: 'Classe préparatoire',
        anneeScolaire: '2026-2027',
      );
      expect(suivi.classeAffichee, 'Classe préparatoire');
    });

    test('matière, moyenne et coefficient', () {
      final matiere = MatiereScolaire.depuisJson({
        'id': 'm1',
        'matiere': 'Mathématiques',
        'moyenne': 14,
        'coefficient': 3,
      });
      expect(matiere.matiere, 'Mathématiques');
      expect(matiere.moyenne, 14);
      expect(matiere.coefficient, 3);
    });

    test('absence, date, motif et justification', () {
      final absence = AbsenceScolaire.depuisJson({
        'id': 'a1',
        'date_absence': '2026-11-27',
        'motif': 'Malade',
        'justifiee': true,
      });
      expect(absence.dateAbsence, DateTime(2026, 11, 27));
      expect(absence.motif, 'Malade');
      expect(absence.justifiee, isTrue);
    });

    test('note de devoir et interrogation, sur 20', () {
      final devoir = NoteDevoir.depuisJson({
        'id': 'n1',
        'matiere': 'Mathématiques',
        'type': 'devoir',
        'note': 14.5,
        'date_note': '2026-11-26',
        'coefficient': 2,
      });
      expect(devoir.libelleType, 'Devoir');
      expect(devoir.note, 14.5);
      final interrogation = NoteDevoir.depuisJson({
        'id': 'n2',
        'matiere': 'Français',
        'type': 'interrogation',
        'note': 12,
        'date_note': '2026-11-25',
      });
      expect(interrogation.libelleType, 'Interrogation');
      expect(interrogation.coefficient, 1);
    });
  });

  group('Inscriptions au camp, points 5 et 6', () {
    test('détail des versements par membre', () {
      final inscription = InscriptionCampAdmin.depuisJson({
        'id': 'i1',
        'nom_complet': 'Test Membre',
        'matricule': 'CP-TEST-0001',
        'participants': 2,
        'hebergement': 'dortoir',
        'repas': 'pension',
        'transport': 'car',
        'versements_valides': 3,
        'montant_paye': 150000,
        'montant_restant': 150000,
        'prochain_versement_numero': 4,
        'prochain_versement_montant': 50000,
      });
      expect(inscription.participants, 2);
      expect(inscription.hebergement, 'dortoir');
      expect(inscription.versementsValides, 3);
      expect(inscription.montantPaye, 150000);
      expect(inscription.montantRestant, 150000);
      expect(inscription.prochainVersementNumero, 4);
      expect(inscription.prochainVersementMontant, 50000);
    });
  });

  group('Formulaire d’inscription au camp, point 5', () {
    Future<void> pomper(
      WidgetTester tester, {
      int tarif = 50000,
    }) async {
      // Fenêtre haute : le ListView ne construit que ce qui
      // est visible, il faut tout voir pour toucher les boutons.
      tester.view.physicalSize = const Size(800, 2400);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: PageInscriptionCamp(
            activite: ActiviteAVenir(
              titre: 'Camp KAIROS 2027',
              evenementId: '00000000-0000-0000-0000-000000000001',
              tarifFcfa: tarif,
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    Finder champ(String libelle) => find.ancestor(
          of: find.text(libelle),
          matching: find.byType(TextFormField),
        );

    Future<void> continuer(WidgetTester tester) async {
      await tester.tap(find.text('Continuer'));
      await tester.pumpAndSettle();
    }

    testWidgets('3 étapes, dates à confirmer, total clair',
        (tester) async {
      await pomper(tester);
      expect(find.text('Étape 1 sur 3, Participant'), findsOneWidget);
      expect(find.text('Dates : À confirmer'), findsOneWidget);
      expect(find.text('Lieu : À confirmer'), findsOneWidget);
      await continuer(tester);
      expect(find.text('Étape 2 sur 3, Santé et contacts'), findsOneWidget);
      // Le contact d'urgence est obligatoire : sans lui, on reste.
      await continuer(tester);
      expect(find.text('Étape 2 sur 3, Santé et contacts'), findsOneWidget);
      expect(find.text('Champ obligatoire.'), findsWidgets);
      await tester.enterText(
        champ('Contact d’urgence, nom'),
        'Parent Test',
      );
      await tester.enterText(
        champ('Contact d’urgence, téléphone'),
        '0102030405',
      );
      await continuer(tester);
      expect(find.text('Étape 3 sur 3, Paiement et badge'), findsOneWidget);
      expect(find.text('Total à payer'), findsOneWidget);
      expect(find.text('50\u202F000 FCFA'), findsWidgets);
      // Sans consentement, l'envoi est refusé.
      await tester.tap(find.text('Confirmer l’inscription'));
      await tester.pump();
      expect(
        find.text('Cochez le consentement pour vous inscrire.'),
        findsOneWidget,
      );
    });

    testWidgets('le total suit le nombre de participants',
        (tester) async {
      await pomper(tester, tarif: 10000);
      await tester.tap(find.byType(DropdownButtonFormField<int>));
      await tester.pumpAndSettle();
      await tester.tap(find.text('3').last);
      await tester.pumpAndSettle();
      // Lot 6 : chaque personne supplémentaire est un
      // bénéficiaire offert, nom et contact obligatoires.
      await tester.enterText(
        champ('Nom du bénéficiaire').first,
        'Premier Bénéficiaire',
      );
      await tester.enterText(
        champ('Numéro ou e-mail du bénéficiaire').first,
        '0102030405',
      );
      await tester.enterText(
        champ('Nom du bénéficiaire').last,
        'Deuxième Bénéficiaire',
      );
      await tester.enterText(
        champ('Numéro ou e-mail du bénéficiaire').last,
        'deuxieme@example.com',
      );
      await continuer(tester);
      await tester.enterText(
        champ('Contact d’urgence, nom'),
        'Parent Test',
      );
      await tester.enterText(
        champ('Contact d’urgence, téléphone'),
        '0102030405',
      );
      await continuer(tester);
      expect(find.text('30\u202F000 FCFA'), findsWidgets);
    });
  });
}
