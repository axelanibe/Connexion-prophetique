// Corrections tablette validées le 13 déc. 2026.
// Membre de test seulement, jamais un vrai membre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/carte_quiz.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';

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
  bool get carteEnAttente => false;

  @override
  EtatCarte get etatCarte => EtatCarte.validee;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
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
      expect(carte.width, lessThanOrEqualTo(600));
      expect(carte.width / carte.height, closeTo(1.586, 0.01));
      expect(find.text('Wallet'), findsNothing);
      expect(find.textContaining('Apple Wallet'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('Accueil deux colonnes, $taille', (tester) async {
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
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final priere = tester.getTopLeft(find.textContaining('Texte de test'));
      final acces = tester.getTopLeft(find.text('Accès rapides'));
      expect(acces.dx, greaterThan(priere.dx + 200));
      expect(tester.takeException(), isNull);
    });
  }
}
