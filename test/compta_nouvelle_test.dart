// Tests du formulaire nouvelle opération, 28 nov. 2026.
// Données de test seulement.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_compta.dart';
import 'package:connexion_prophetique/nouveau/page_compta_nouvelle.dart';

import 'faux_compta.dart';

void main() {
  test('validerMontantSaisi refuse vide, texte et zéro', () {
    expect(validerMontantSaisi(''), isNotNull);
    expect(validerMontantSaisi(null), isNotNull);
    expect(validerMontantSaisi('abc'), isNotNull);
    expect(validerMontantSaisi('0'), isNotNull);
    expect(validerMontantSaisi('-5'), isNotNull);
    expect(validerMontantSaisi('120 000'), isNull);
    expect(validerMontantSaisi('500,50'), isNull);
  });

  test('validerLibelle refuse vide et trop court', () {
    expect(validerLibelle(''), isNotNull);
    expect(validerLibelle('ab'), isNotNull);
    expect(validerLibelle('Location salle'), isNull);
  });

  test('dépense sans justificatif refusée, recette sans justificatif acceptée', () {
    expect(validerJustificatifDepense(false), isNotNull);
    expect(validerJustificatifDepense(true), isNull);
  });

  test('ECO est prêt mais inactif', () {
    expect(deviseEcoInactive, isTrue);
    expect(devisesCompta.contains('ECO'), isFalse);
    expect(devisesCompta.first, 'XOF');
  });

  testWidgets('une dépense sans justificatif est refusée',
      (tester) async {
    final faux = FauxServiceCompta();
    tester.view.physicalSize = const Size(800, 2000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaNouvelle(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Dépense'));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextFormField).at(0), '120000');
    await tester.enterText(find.byType(TextFormField).at(1), 'Location salle');
    await tester.tap(find.text('Envoyer en validation'));
    await tester.pump();
    expect(find.text('Le justificatif est obligatoire pour une dépense.'),
        findsOneWidget);
    expect(faux.depensesCreees, 0);
  });

  testWidgets('le formulaire montre les deux onglets et ECO bientôt',
      (tester) async {
    final faux = FauxServiceCompta();
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaNouvelle(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Recette'), findsOneWidget);
    expect(find.text('Dépense'), findsOneWidget);
    await tester.tap(find.byType(DropdownButtonFormField<String>).first);
    await tester.pumpAndSettle();
    expect(find.text('ECO, bientôt'), findsOneWidget);
  });

  testWidgets('une recette part avec son compte présélectionné',
      (tester) async {
    final faux = FauxServiceCompta();
    tester.view.physicalSize = const Size(800, 2000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: PageComptaNouvelle(service: faux),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('Banque principale'), findsOneWidget);
    await tester.enterText(find.byType(TextFormField).at(0), '650000');
    await tester.enterText(find.byType(TextFormField).at(1), 'Dons du culte');
    await tester.tap(find.text('Enregistrer la recette'));
    await tester.pumpAndSettle();
    expect(faux.recettesCreees, 1);
    expect(faux.dernierCompteRecette, 'c1');
  });
}
