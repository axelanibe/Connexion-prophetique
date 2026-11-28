// Tests du tableau de bord comptable, 28 nov. 2026.
// Données de test seulement, jamais de vrais montants.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/page_compta_tableau_bord.dart';

import 'faux_compta.dart';

void main() {
  test('formaterMontant met des espaces et la devise', () {
    expect(formaterMontant(650000, 'XOF'), '650 000 XOF');
    expect(formaterMontant(50000, 'CAD'), '500,00 CAD');
    expect(formaterMontant(-1200, 'XOF'), '-1 200 XOF');
    expect(formaterMontant(0, 'XOF'), '0 XOF');
  });

  test('montantMineur arrondit à l’unité mineure', () {
    expect(montantMineur(500.0, 'CAD'), 50000);
    expect(montantMineur(1000.0, 'XOF'), 1000);
    expect(montantMineur(12.345, 'CAD'), 1235);
  });

  test('texteConversion montre origine, converti, taux et date', () {
    final texte = texteConversion(
      origineMinor: 100000,
      origineDevise: 'XOF',
      convertiMinor: 22000,
      deviseReference: 'CAD',
      taux: '1 CAD = 455 XOF',
      dateTaux: '2026-11-22',
    );
    expect(texte, contains('100 000 XOF'));
    expect(texte, contains('220,00 CAD'));
    expect(texte, contains('1 CAD = 455 XOF'));
    expect(texte, contains('2026-11-22'));
  });

  test('tableau de bord lu depuis le JSON du contrat', () {
    final bord = ComptaTableauBord.depuisJson({
      'recettes_minor': 4850000,
      'depenses_payees_minor': 3120000,
      'engagees_minor': 480000,
      'devise_affichage': 'XOF',
      'budget_consomme_pct': 68,
      'en_attente': 3,
      'alertes': [
        {'type': 'budget', 'message': 'Budget Communication à 88 %'},
      ],
      'tresorerie': [
        {
          'compte_id': 'c1',
          'libelle': 'Banque principale',
          'devise': 'XOF',
          'solde_minor': 4900000,
        },
      ],
      'dernieres_operations': [],
    });
    expect(bord.recettesMinor, 4850000);
    expect(bord.depensesPayeesMinor, 3120000);
    expect(bord.engageesMinor, 480000);
    expect(bord.devise, 'XOF');
    expect(bord.enAttente, 3);
    expect(bord.alertes, ['Budget Communication à 88 %']);
    expect(bord.tresorerieParCompte.length, 1);
    expect(bord.tresorerieParCompte.first.nom, 'Banque principale');
    expect(bord.tresorerieParCompte.first.soldeMinor, 4900000);
  });

  test('transaction lue depuis le JSON du serveur', () {
    final t = ComptaTransaction.depuisJson({
      'id': 't1',
      'reference': 'DEP-2026-0089',
      'type': 'depense',
      'libelle': 'Location salle, conférence',
      'montant_minor': 450000,
      'devise': 'XOF',
      'taux_million': 2198,
      'montant_ref_minor': 99000,
      'statut': 'validee_1',
      'categorie': 'Location',
      'departement_id': 'd1',
      'compte_id': 'c1',
      'justificatif_fichier_id': 'f1',
    });
    expect(t.statut, 'validee_1');
    expect(etapeValidation(t.statut), 3);
    expect(t.montantConvertiMinor, 99000);
    expect(t.deviseReference, 'CAD');
    expect(t.conversion, contains('450 000 XOF'));
    expect(t.conversion, contains('990,00 CAD'));
    expect(t.justificatifNom, 'Justificatif joint');
  });

  testWidgets('le tableau de bord affiche les KPIs du mois',
      (tester) async {
    final faux = FauxServiceCompta();
    tester.view.physicalSize = const Size(800, 2000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaTableauBord(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Recettes du mois'), findsOneWidget);
    expect(find.text('4 850 000 XOF'), findsOneWidget);
    expect(find.text('Dépenses payées'), findsOneWidget);
    expect(find.text('3 120 000 XOF'), findsOneWidget);
    expect(find.text('3 validations en attente'), findsOneWidget);
    expect(find.text('Budget Communication à 88 %'), findsOneWidget);
  });
}
