// Tests du journal comptable, 28 nov. 2026.
// Données de test seulement.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/page_compta_journal.dart';

import 'faux_compta.dart';

void main() {
  test('une écriture équilibrée passe RG06', () {
    const ecriture = ComptaEcriture(
      id: 'e1',
      reference: 'JE-2026-000142',
      lignes: [
        ComptaLigneEcriture(
            compteCode: '512', compteNom: 'Banque', debitMinor: 650000),
        ComptaLigneEcriture(
            compteCode: '754',
            compteNom: 'Dons reçus',
            creditMinor: 650000),
      ],
    );
    expect(ecriture.totalDebit, 650000);
    expect(ecriture.totalCredit, 650000);
    expect(ecriture.equilibree, isTrue);
  });

  test('une écriture déséquilibrée échoue RG06', () {
    const ecriture = ComptaEcriture(
      id: 'e2',
      reference: 'JE-2026-000143',
      lignes: [
        ComptaLigneEcriture(
            compteCode: '512', compteNom: 'Banque', debitMinor: 100000),
        ComptaLigneEcriture(
            compteCode: '754',
            compteNom: 'Dons reçus',
            creditMinor: 90000),
      ],
    );
    expect(ecriture.totalDebit, 100000);
    expect(ecriture.totalCredit, 90000);
    expect(ecriture.equilibree, isFalse);
  });

  test('une écriture sans ligne n’est pas équilibrée', () {
    const ecriture = ComptaEcriture(id: 'e3', reference: 'JE-2026-000144');
    expect(ecriture.equilibree, isFalse);
  });

  test('alerte budget aux seuils 70, 90 et 100', () {
    expect(alerteBudget(50), isNull);
    expect(alerteBudget(70), 'Alerte 70 %');
    expect(alerteBudget(90), 'Alerte 90 %');
    expect(alerteBudget(100), 'Budget dépassé');
    const budget = ComptaBudget(
      id: 'b1',
      nom: 'Communication',
      prevuMinor: 500000,
      payeMinor: 440000,
      engageMinor: 20000,
      devise: 'XOF',
    );
    expect(budget.consommePct, 92);
    expect(budget.disponibleMinor, 40000);
    expect(budget.alerte, 'Alerte 90 %');
  });

  testWidgets('le journal affiche le contrôle d’équilibre',
      (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaJournal(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('JE-2026-000142 · Dons'), findsOneWidget);
    expect(find.text('JE-2026-000143 · Écriture de test déséquilibrée'),
        findsOneWidget);
    expect(find.text('Déséquilibrée'), findsOneWidget);
    expect(
        find.text(
            'Total débit 650 000 XOF · Total crédit 650 000 XOF'),
        findsOneWidget);
  });
}
