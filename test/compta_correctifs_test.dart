// Correctifs Comptabilité, bloc 12e72a9, 28 nov. 2026.
// Points 1, 2, 3, 5, 10, 11, 12 et 15 : noms joints, date
// du taux, totaux serveur du compte, formulaires de création
// et de modification, département et activité, filtre
// d'activité du rapport événement, filtres periode.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/page_compta_budgets.dart';
import 'package:connexion_prophetique/nouveau/page_compta_nouvelle.dart';
import 'package:connexion_prophetique/nouveau/service_compta.dart';

import 'faux_compta.dart';

class _FauxApiTotaux extends ApiClient {
  @override
  Future<Map<String, dynamic>> fetchComptaCompte(String id) async => {
        'compte': {
          'id': 'c1',
          'code': 'BANQUE',
          'libelle': 'Banque principale',
          'type': 'banque',
          'devise': 'XOF',
          'solde_initial_minor': 100000,
          'solde_minor': 180000,
          'entrees_minor': 5200000,
          'sorties_minor': 2100000,
          'actif': true,
        },
        'mouvements': [
          {
            'type': 'recette',
            'statut': 'comptabilisee',
            'montant_minor': 50000,
            'devise': 'XOF',
          },
        ],
      };
}

void main() {
  test('transaction : noms joints et date du taux lus', () {
    final t = ComptaTransaction.depuisJson({
      'id': 't1',
      'reference': 'REC-2026-0001',
      'type': 'recette',
      'libelle': 'Dons',
      'montant_minor': 650000,
      'devise': 'XOF',
      'statut': 'comptabilisee',
      'taux_million': 2198,
      'montant_ref_minor': 1429,
      'date_taux': '2026-11-01',
      'departement_id': 'd1',
      'departement_nom': 'Administration générale',
      'compte_id': 'c1',
      'compte_nom': 'Banque principale',
      'date_operation': '2026-11-10',
      'conversion': {
        'taux_million': 2198,
        'devise_reference': 'CAD',
        'date_taux': '2026-11-01',
      },
    });
    expect(t.departement, 'Administration générale');
    expect(t.compte, 'Banque principale');
    expect(t.compteId, 'c1');
    expect(t.dateTaux, '2026-11-01');
    expect(t.conversion.contains('2026-11-01'), true);
  });

  test('compte : totaux serveur préférés aux mouvements', () async {
    final service = ServiceComptaReel(client: _FauxApiTotaux());
    final compte = await service.compte('c1');
    // Les mouvements ne portent que 50 000, le serveur
    // annonce 5 200 000 : ce sont les totaux complets.
    expect(compte.entreesMinor, 5200000);
    expect(compte.sortiesMinor, 2100000);
  });

  test('budget et plan : champs de modification lus', () {
    final b = ComptaBudget.depuisJson({
      'id': 'b1',
      'nom': 'Conférence',
      'prevu_minor': 2000000,
      'paye_minor': 1200000,
      'engage_minor': 450000,
      'devise': 'XOF',
      'type': 'mensuel',
      'annee': 2026,
      'mois': 11,
      'departement_id': 'd1',
      'activite': 'Camp',
    });
    expect(b.type, 'mensuel');
    expect(b.annee, 2026);
    expect(b.mois, 11);
    expect(b.activite, 'Camp');
    final p = ComptaComptePlan.depuisJson({
      'id': 'p1',
      'code': '512',
      'libelle': 'Banque',
      'type': 'actif',
      'actif': true,
    });
    expect(p.id, 'p1');
    expect(p.actif, true);
  });

  test('service : créations et suppressions enregistrées', () async {
    final faux = FauxServiceCompta();
    await faux.creerBudget({
      'nom': 'Test',
      'type': 'annuel',
      'annee': 2026,
      'montant_minor': 100000,
      'devise': 'XOF',
    });
    await faux.modifierBudget('b1', {'nom': 'Renommé'});
    await faux.creerCompte({'code': 'TEST', 'libelle': 'Test'});
    await faux.creerPlan({'code': '999', 'libelle': 'Test'});
    await faux.modifierPlan('p1', {'libelle': 'Modifié'});
    await faux.creerRole({'membre_id': 'm1', 'role': 'comptable'});
    await faux.supprimerRole('r1');
    await faux.budgets(periode: '2026-11');
    await faux.audit(periode: '2026-11');
    await faux.telechargerRapport('evenement', activite: 'Camp');
    expect(faux.budgetsCrees.length, 1);
    expect(faux.budgetsModifies.first.$1, 'b1');
    expect(faux.comptesCrees.length, 1);
    expect(faux.plansCrees.length, 1);
    expect(faux.plansModifies.first.$1, 'p1');
    expect(faux.rolesCrees.length, 1);
    expect(faux.rolesSupprimes, ['r1']);
    expect(faux.dernierePeriodeBudgets, '2026-11');
    expect(faux.dernierePeriodeAudit, '2026-11');
    expect(faux.derniereActiviteRapport, 'Camp');
  });

  testWidgets('budgets : le formulaire crée un budget', (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(MaterialApp(
      home: PageComptaBudgets(service: faux),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Conférence annuelle'), findsOneWidget);
    await tester.tap(find.byTooltip('Nouveau budget'));
    await tester.pumpAndSettle();
    expect(find.text('Nouveau budget'), findsWidgets);
    await tester.enterText(
        find.widgetWithText(TextField, 'Nom'), 'Budget test');
    await tester.enterText(
        find.widgetWithText(TextField, 'Montant'), '100000');
    await tester.tap(find.text('Créer'));
    await tester.pumpAndSettle();
    expect(faux.budgetsCrees.length, 1);
    expect(faux.budgetsCrees.first['nom'], 'Budget test');
    expect(faux.budgetsCrees.first['montant_minor'], 100000);
  });

  testWidgets('nouvelle opération : département et activité envoyés',
      (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(MaterialApp(
      home: PageComptaNouvelle(service: faux),
    ));
    await tester.pumpAndSettle();
    final champs = find.byType(TextField);
    await tester.enterText(champs.at(0), '50000');
    await tester.enterText(champs.at(1), 'Dons du culte');
    await tester.enterText(
        find.widgetWithText(TextField, 'Activité, facultatif'),
        'Camp test');
    await tester.tap(find.text('Sans département'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Événementiel').last);
    await tester.pumpAndSettle();
    await tester.drag(find.byType(ListView).first, const Offset(0, -600));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Enregistrer la recette').first);
    await tester.pumpAndSettle();
    expect(faux.recettesCreees, 1);
    expect(faux.dernierDepartementRecette, 'd1');
    expect(faux.derniereActiviteRecette, 'Camp test');
    expect(faux.dernierCompteRecette, 'c1');
  });
}
