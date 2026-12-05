// Suppression d'une compétition en brouillon, fiche détail.
// Données de test seulement, jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/nouveau/page_detail_competition.dart';

class _FauxApiSuppression extends ApiClient {
  String roleSimule = 'admin_general';
  Map<String, dynamic> competition = {};
  final suppressions = <String>[];

  @override
  String? get role => roleSimule;

  @override
  Future<Map<String, dynamic>> fetchCompetition(
    String competitionId,
  ) async =>
      Map<String, dynamic>.from(competition);

  @override
  Future<List<Map<String, dynamic>>> fetchCompetitionDelegations() async =>
      [];

  @override
  Future<List<Map<String, dynamic>>> fetchInscriptionsCompetition(
    String competitionId,
  ) async =>
      [];

  @override
  Future<List<Map<String, dynamic>>> fetchQuestionsQuizAdministration(
    String competitionId,
  ) async =>
      [];

  @override
  Future<List<Map<String, dynamic>>> fetchTentativesQuizAdministration(
    String competitionId,
  ) async =>
      [];

  @override
  Future<Map<String, dynamic>> fetchQuestionsQuiz(
    String competitionId,
  ) async =>
      {'questions': []};

  @override
  Future<List<Map<String, dynamic>>> fetchMesTentativesQuiz(
    String competitionId,
  ) async =>
      [];

  @override
  Future<Map<String, dynamic>> supprimerCompetition(
    String competitionId,
  ) async {
    suppressions.add(competitionId);
    return {'id': competitionId, 'supprimee': true};
  }
}

Map<String, dynamic> _competitionBrouillon() => {
      'id': '22222222-2222-4222-8222-222222222222',
      'titre': 'Quiz test',
      'discipline': 'quiz_biblique',
      'statut': 'brouillon',
      'statut_homologation': 'non_soumise',
    };

Future<void> _ouvrir(
  WidgetTester tester,
  _FauxApiSuppression faux,
  Map<String, dynamic> competition,
) async {
  faux.competition = competition;
  api = faux;
  addTearDown(() => api = ApiClient());
  tester.view.physicalSize = const Size(390, 844);
  tester.view.devicePixelRatio = 1.0;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
  await tester.pumpWidget(MaterialApp(
    home: Builder(
      builder: (context) => Scaffold(
        body: Center(
          child: TextButton(
            onPressed: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) =>
                    PageDetailCompetition(competition: competition),
              ),
            ),
            child: const Text('Ouvrir'),
          ),
        ),
      ),
    ),
  ));
  await tester.tap(find.text('Ouvrir'));
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('Suppression : bouton visible pour un admin sur un brouillon',
      (tester) async {
    final faux = _FauxApiSuppression()..roleSimule = 'admin_general';
    await _ouvrir(tester, faux, _competitionBrouillon());

    expect(find.text('Supprimer la compétition'), findsOneWidget);
    expect(find.text('Supprimer'), findsOneWidget);
  });

  testWidgets('Suppression : bouton caché pour une compétition ouverte',
      (tester) async {
    final faux = _FauxApiSuppression()..roleSimule = 'admin_general';
    await _ouvrir(tester, faux, {
      ..._competitionBrouillon(),
      'statut': 'ouverte',
    });

    expect(find.text('Supprimer la compétition'), findsNothing);
  });

  testWidgets('Suppression : bouton caché pour un membre sans gestion',
      (tester) async {
    final faux = _FauxApiSuppression()..roleSimule = 'membre';
    await _ouvrir(tester, faux, _competitionBrouillon());

    expect(find.text('Supprimer la compétition'), findsNothing);
  });

  testWidgets('Suppression : confirmation puis retour à la liste',
      (tester) async {
    final faux = _FauxApiSuppression()..roleSimule = 'admin_general';
    final competition = _competitionBrouillon();
    await _ouvrir(tester, faux, competition);

    await tester.tap(find.text('Supprimer'));
    await tester.pumpAndSettle();
    expect(find.text('Supprimer cette compétition ?'), findsOneWidget);

    await tester.tap(find.descendant(
      of: find.byType(AlertDialog),
      matching: find.text('Supprimer'),
    ));
    await tester.pumpAndSettle();

    expect(faux.suppressions, [competition['id']]);
    expect(find.text('Ouvrir'), findsOneWidget);
    expect(find.text('Supprimer la compétition'), findsNothing);
  });
}
