// Corrections tablette validées le 13 déc. 2026.
// Membre de test seulement, jamais un vrai membre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/carte_quiz.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';
import 'package:connexion_prophetique/stories.dart';

class _FauxService implements ServiceProfil {
  final _membre = Member(
    'Jean Test',
    'CP-JT-0001',
    'Abidjan',
    DateTime(2024, 1, 10),
    fonction: 'Trésorier',
    statutAdhesion: 'validee',
  );

  @override
  Future<void> charger() async {}

  @override
  Member? get membre => _membre;

  @override
  bool get cartePhysiquePayee => false;

  @override
  bool get paiementCartePhysiqueEnAttente => false;

  @override
  DemandeCartePhysique? get demandeCartePhysique => null;

  @override
  Future<bool> demanderCartePhysique() async => true;

  @override
  EtatCarte get etatCarte => EtatCarte.active;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FauxClientStories extends ApiClient {
  @override
  Future<List<Map<String, dynamic>>> fetchStories() async => [];
}

void main() {
  for (final taille in [const Size(800, 1280), const Size(1280, 800)]) {
    testWidgets('Ma carte bornée sans Wallet, $taille', (tester) async {
      tester.view.physicalSize = taille;
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageCarteNouvelle(service: _FauxService())),
        ),
      );
      await tester.pumpAndSettle();
      final carte = tester.getSize(find.byType(CartePremium));
      expect(carte.width, lessThanOrEqualTo(680));
      expect(carte.width, greaterThan(600));
      expect(carte.width / carte.height, closeTo(1.586, 0.01));
      expect(find.text('Wallet'), findsNothing);
      expect(find.textContaining('Apple Wallet'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('Accueil colonne unique large, $taille', (tester) async {
      tester.view.physicalSize = taille;
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(
            body: PageAccueil(
              versetPriere: VersetPriere(
                texte: 'Texte de test.',
                reference: 'Philippiens 4:13',
              ),
              quiz: QuizAccueil(
                personnage: 'Test',
                indexQuestion: 1,
                nombreQuestions: 5,
                score: 0,
                question: 'Question ?',
                choix: ['A', 'B'],
                numeroQuiz: 1,
                totalQuiz: 1,
              ),
              bandeStories: SizedBox(height: 10),
              premiersPas: Text('Premiers pas test'),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final premiers = tester.getTopLeft(find.text('Premiers pas test'));
      final priere = tester.getTopLeft(find.textContaining('Texte de test'));
      await tester.drag(find.byType(ListView), const Offset(0, -350));
      await tester.pumpAndSettle();
      final quiz = tester.getTopLeft(find.text('Quiz Bible'));
      await tester.drag(find.byType(ListView), const Offset(0, -350));
      await tester.pumpAndSettle();
      final acces = tester.getTopLeft(find.text('Accès rapides'));
      expect(priere.dy, greaterThan(premiers.dy));
      expect(quiz.dy, greaterThan(0));
      expect(acces.dy, greaterThan(0));
      expect((acces.dx - premiers.dx).abs(), lessThan(24));
      expect(premiers.dx, lessThanOrEqualTo(110));
      final structure = tester.getTopLeft(find.text('Structure'));
      final media = tester.getTopLeft(find.text('Média Chrétien'));
      expect((media.dy - structure.dy).abs(), lessThan(12));
      expect(media.dx, greaterThan(structure.dx + 100));
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('Story tablette icône seule, téléphone libellés gardés',
      (tester) async {
    tester.view.physicalSize = const Size(800, 1280);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: StoriesStrip(client: _FauxClientStories(), peutPublier: true),
      ),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Publier'), findsNothing);
    expect(find.text('Story /'), findsNothing);
    expect(find.text('Témoignage'), findsNothing);
    expect(find.bySemanticsLabel('Publier une story ou un témoignage'),
        findsOneWidget);
    tester.view.physicalSize = const Size(390, 844);
    await tester.pumpAndSettle();
    expect(find.text('Publier'), findsOneWidget);
    expect(find.text('Témoignage'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
