// Tests du règlement intérieur du camp Kaïros, 7 déc. 2026.
// Le texte du règlement est celui du document officiel
// d'Axel, jamais inventé. La date affichée est la date du
// jour, mise à jour automatiquement. Les données de camp
// ci-dessous sont des données de test, jamais les vraies
// données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_reglement_camp.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

/// Faux service, pour la page Camps seulement, même patron
/// que la tranche T20 : les inscriptions sont fixées, les
/// autres membres de ServiceT9 ne sont jamais appelés par
/// cette page.
class _FauxServiceT9 implements ServiceT9 {
  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions => const [];

  @override
  Member? get membre => Member(
        'Membre Test',
        'CP-TEST-0000',
        '',
        DateTime(2025, 1, 1),
      );

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(
        invocation,
      );
}

Future<void> _pomperReglement(WidgetTester tester) async {
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(const MaterialApp(
    home: PageReglementCamp(),
  ));
  await tester.pumpAndSettle();
}

Future<void> _pomperCamps(WidgetTester tester) async {
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: PageCamps(
        activites: const [],
        service: _FauxServiceT9(),
      ),
    ),
  ));
  await tester.pumpAndSettle();
}

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('date automatique : jour, mois en français et année', () {
    expect(dateReglementCamp(DateTime(2026, 12, 7)), '7 décembre 2026');
    expect(dateReglementCamp(DateTime(2027, 8, 22)), '22 août 2027');
    expect(dateReglementCamp(DateTime(2026, 1, 1)), '1 janvier 2026');
  });

  test('date automatique : la date du jour, pas une date figée', () {
    final maintenant = DateTime.now();
    expect(
      dateReglementCamp(),
      '${maintenant.day} '
      '${const [
        'janvier',
        'février',
        'mars',
        'avril',
        'mai',
        'juin',
        'juillet',
        'août',
        'septembre',
        'octobre',
        'novembre',
        'décembre',
      ][maintenant.month - 1]} ${maintenant.year}',
    );
  });

  testWidgets('page : en-tête, sommaire et date du jour',
      (tester) async {
    await _pomperReglement(tester);
    expect(find.text('Règlement intérieur'), findsOneWidget);
    expect(find.text('CAMP KAÏROS'), findsOneWidget);
    expect(find.text('CONNEXION PROPHÉTIQUE'), findsOneWidget);
    expect(find.text('Sommaire'), findsOneWidget);
    expect(find.text('Fait à Abidjan, le ${dateReglementCamp()}'),
        findsOneWidget);
    expect(find.text('I. Les dispositions générales'), findsNWidgets(2));
    expect(find.text('II. Les dispositions disciplinaires'),
        findsNWidgets(2));
    expect(find.text('III. Les dispositions finales'), findsNWidgets(2));
    expect(tester.takeException(), isNull);
  });

  testWidgets('section I ouverte par défaut, texte exact du document',
      (tester) async {
    await _pomperReglement(tester);
    expect(
      find.textContaining('Le téléphone de chaque campeur est confisqué'),
      findsOneWidget,
    );
    expect(
      find.textContaining('Mini-jupe et culotte'),
      findsOneWidget,
    );
    expect(
      find.textContaining('Un tri des vêtements sera effectué'),
      findsOneWidget,
    );
  });

  testWidgets('sommaire : toucher la section II l’ouvre et y défile',
      (tester) async {
    await _pomperReglement(tester);
    expect(find.text('Un conseil de discipline'), findsNothing);
    await tester.tap(
      find.text('II. Les dispositions disciplinaires').first,
    );
    await tester.pumpAndSettle();
    expect(find.text('Un conseil de discipline'), findsOneWidget);
    expect(find.text('Un jeûne sec avec un programme bien défini'),
        findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('sommaire : toucher la section III montre les dispositions '
      'finales', (tester) async {
    await _pomperReglement(tester);
    await tester.tap(
      find.text('III. Les dispositions finales').first,
    );
    await tester.pumpAndSettle();
    expect(
      find.textContaining(
        'Le règlement intérieur devra être lu obligatoirement',
      ),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('marquer comme lu : bascule et mémorisation locale',
      (tester) async {
    await _pomperReglement(tester);
    await tester.ensureVisible(find.text('Marquer comme lu'));
    await tester.pumpAndSettle();
    expect(find.text('Marquer comme lu'), findsOneWidget);
    expect(find.text('Règlement lu'), findsNothing);
    await tester.tap(find.text('Marquer comme lu'));
    await tester.pumpAndSettle();
    expect(find.text('Règlement lu'), findsOneWidget);
    final prefs = await SharedPreferences.getInstance();
    expect(prefs.getBool('reglement_camp_lu'), isTrue);
    await tester.tap(find.text('Règlement lu'));
    await tester.pumpAndSettle();
    expect(find.text('Marquer comme lu'), findsOneWidget);
    expect(prefs.getBool('reglement_camp_lu'), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('entrée Camps : la carte ouvre la page du règlement',
      (tester) async {
    await _pomperCamps(tester);
    expect(find.text('Règlement intérieur du camp'), findsOneWidget);
    expect(find.text('À lire avant le camp.'), findsOneWidget);
    await tester.tap(find.text('Règlement intérieur du camp'));
    await tester.pumpAndSettle();
    expect(find.text('CAMP KAÏROS'), findsOneWidget);
    expect(find.text('Sommaire'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
