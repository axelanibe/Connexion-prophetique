// Tests des validations, 28 nov. 2026.
// Données de test seulement.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/page_compta_validations.dart';

import 'faux_compta.dart';

void main() {
  test('les étapes du workflow vont de 1 à 5', () {
    expect(etapeValidation('en_attente'), 2);
    expect(etapeValidation('validee_1'), 3);
    expect(etapeValidation('a_payer'), 4);
    expect(etapeValidation('validee'), 5);
    expect(etapeValidation('comptabilisee'), 5);
  });

  test('le motif de rejet est obligatoire', () {
    expect(validerMotifRejet(''), isNotNull);
    expect(validerMotifRejet('  '), isNotNull);
    expect(validerMotifRejet(null), isNotNull);
    expect(validerMotifRejet('Preuve illisible'), isNull);
  });

  test('libellés des deux étapes d’attente', () {
    expect(libelleStatutCompta('en_attente'),
        'En attente du comptable');
    expect(libelleStatutCompta('validee_1'),
        "En attente de l'administrateur général");
  });

  testWidgets('les deux onglets de validation s’affichent',
      (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaValidations(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('En attente du comptable'), findsOneWidget);
    expect(
        find.text('En attente de l’administrateur général'), findsOneWidget);
    expect(find.text('Valider, étape 1'), findsOneWidget);
    expect(find.text('DEP-2026-0089 · Location salle, conférence'),
        findsOneWidget);
    await tester.tap(find.text('En attente de l’administrateur général'));
    await tester.pumpAndSettle();
    expect(find.text('Valider, étape 2'), findsOneWidget);
    expect(find.text('DEP-2026-0090 · Impression, formation'),
        findsOneWidget);
  });

  testWidgets('valider appelle le service avec la bonne étape',
      (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaValidations(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Valider, étape 1'));
    await tester.pumpAndSettle();
    expect(faux.appelsValider, [('t1', 1)]);
  });
}
