// Tests des lots 4 et 5, 11 déc. 2026 nuit, maquettes
// validées. Lot 4 : six sujets Assistant CP écrits,
// reconnaissance FR et EN, prix connus seulement, inconnu
// honnête avec Parler à la structure et Sujets fréquents.
// Lot 5 : cours bibliques structurés, progression, leçons
// verrouillées, quiz de trois questions, deux bonnes
// réponses valident, contenu d'exemple signalé.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_assistant.dart';
import 'package:connexion_prophetique/nouveau/modeles_cours_bibliques.dart';
import 'package:connexion_prophetique/nouveau/page_cours_bibliques.dart';
import 'package:connexion_prophetique/nouveau/service_cours_bibliques.dart';

const _donneesVides = DonneesAssistant();

class _FauxServiceCours implements ServiceCoursBibliques {
  _FauxServiceCours(this.terminees);
  Set<String> terminees;
  @override
  bool get connecte => true;
  final validees = <(String, int)>[];

  @override
  Future<Set<String>> leconsTerminees() async => terminees;

  @override
  Future<List<Map<String, dynamic>>> coursPublies() async => [
        {'id': 'decouvrir-bible', 'type': 'interne', 'etat': 'publie'},
        {'id': 'priere', 'type': 'interne', 'etat': 'publie'},
        {'id': 'confiance', 'type': 'interne', 'etat': 'publie'},
      ];

  @override
  Future<void> validerLecon(String leconId, int bonnesReponses) async {
    validees.add((leconId, bonnesReponses));
    terminees = {...terminees, leconId};
  }
}

void main() {
  tearDown(() => setCurrentLang('fr'));

  group('Lot 4 : six nouveaux sujets écrits', () {
    test('douze sujets, les six nouveaux présents', () {
      expect(sujetsFrequentsAssistant.length, 12);
      final ids = sujetsFrequentsAssistant.map((s) => s.id).toList();
      expect(
        ids,
        containsAll([
          'inscription-camp',
          'offrir-camp',
          'mot-de-passe-oublie',
          'changer-etablissement',
          'recus-paiements',
          'bible-hors-ligne',
        ]),
      );
      final titres = sujetsFrequentsAssistant.map((s) => s.titre).toList();
      expect(
        titres,
        containsAll([
          'Inscription au camp',
          'Offrir un camp',
          'Mot de passe oublié',
          'Changer d’établissement',
          'Reçus et paiements',
          'Bible hors ligne',
        ]),
      );
    });

    test('reconnaissance français', () {
      expect(trouverSujetParTexte('Comment m’inscrire au camp ?')?.id,
          'inscription-camp');
      expect(trouverSujetParTexte('Je veux offrir un camp à mon frère')?.id,
          'offrir-camp');
      expect(trouverSujetParTexte('J’ai oublié mon mot de passe')?.id,
          'mot-de-passe-oublie');
      expect(trouverSujetParTexte('Comment changer d’établissement ?')?.id,
          'changer-etablissement');
      expect(trouverSujetParTexte('Où est mon reçu de paiement ?')?.id,
          'recus-paiements');
      expect(trouverSujetParTexte('La Bible hors ligne, comment faire ?')?.id,
          'bible-hors-ligne');
    });

    test('reconnaissance anglais', () {
      expect(trouverSujetParTexte('How do I register for the camp?')?.id,
          'inscription-camp');
      expect(trouverSujetParTexte('I want to gift a camp to my sister')?.id,
          'offrir-camp');
      expect(trouverSujetParTexte('I forgot my password')?.id,
          'mot-de-passe-oublie');
      expect(trouverSujetParTexte('How can I change establishment?')?.id,
          'changer-etablissement');
      expect(trouverSujetParTexte('Where is my payment receipt?')?.id,
          'recus-paiements');
      expect(trouverSujetParTexte('Can I read the Bible offline?')?.id,
          'bible-hors-ligne');
    });

    test('les anciens sujets gagnent toujours leurs questions', () {
      expect(trouverSujetParTexte('When is the camp ?')?.id, 'camp');
      expect(trouverSujetParTexte('Ou est ma carte ?')?.id, 'carte');
      expect(trouverSujetParTexte('Comment payer ma cotisation ?')?.id,
          'cotisations');
      final clarification =
          repondreQuestionLibre('Je veux payer', _donneesVides);
      expect(clarification.clarification.map((s) => s.id),
          containsAll(['carte', 'cotisations']));
    });

    test('prix connus seulement, exacts', () {
      final camp =
          repondreQuestionLibre('Combien coûte le camp ?', _donneesVides);
      expect(camp.texte, contains('15 000 FCFA'));
      expect(camp.texte, contains('six échéances de 2 500 FCFA'));

      final inscription =
          repondreQuestionLibre('Comment m’inscrire au camp ?', _donneesVides);
      expect(inscription.texte, contains('15 000 FCFA'));
      expect(inscription.action?.type, TypeActionAssistant.voirCamps);

      final carte =
          repondreQuestionLibre('Combien coûte la carte ?', _donneesVides);
      expect(carte.texte, contains('1 000 FCFA'));

      final cotisation =
          repondreQuestionLibre('Combien coûte la cotisation ?', _donneesVides);
      expect(cotisation.texte, contains('1 000 FCFA'));

      // Aucun autre montant dans les réponses écrites.
      for (final sujet in sujetsFrequentsAssistant) {
        final montants = RegExp(r'[\d ]+FCFA')
            .allMatches(sujet.reponse)
            .map((m) => m.group(0)!.trim())
            .toSet();
        expect(
          montants.difference({'1 000 FCFA', '15 000 FCFA', '2 500 FCFA'}),
          isEmpty,
          reason: sujet.id,
        );
      }
    });

    test('actions vers les écrans existants', () {
      TypeActionAssistant? actionDe(String question) =>
          repondreQuestionLibre(question, _donneesVides).action?.type;
      expect(actionDe('Je veux offrir un camp'), TypeActionAssistant.voirCamps);
      expect(actionDe('Mot de passe oublié'), TypeActionAssistant.filAide);
      expect(
          actionDe('Changer d’établissement'), TypeActionAssistant.voirProfil);
      expect(actionDe('Mes reçus et paiements'),
          TypeActionAssistant.voirPaiements);
      expect(actionDe('Bible hors ligne'), TypeActionAssistant.voirBible);
    });

    test('inconnu honnête, structure et sujets fréquents', () {
      final reponse =
          repondreQuestionLibre('Quelle est la météo demain ?', _donneesVides);
      expect(reponse.sujet, isNull);
      expect(reponse.texte, contains('Je n’ai pas de réponse écrite'));
      expect(
        reponse.toutesActions.map((a) => a.type),
        [TypeActionAssistant.filAide, TypeActionAssistant.sujetsFrequents],
      );
      expect(reponse.toutesActions.map((a) => a.libelle),
          ['Parler à la structure', 'Sujets fréquents']);
    });

    test('anglais complet, titres et réponses', () {
      setCurrentLang('en');
      final titres = sujetsFrequentsAssistant.map((s) => s.titre).toList();
      expect(
        titres,
        containsAll([
          'Camp registration',
          'Gift a camp',
          'Forgotten password',
          'Change establishment',
          'Receipts and payments',
          'Offline Bible',
        ]),
      );
      final reponse = repondreQuestionLibre(
          'How do I register for the camp?', _donneesVides);
      expect(reponse.texte, contains('15,000 FCFA'));
      expect(reponse.texte, contains('six instalments of 2,500 FCFA'));
      final inconnu =
          repondreQuestionLibre('What is the weather tomorrow?', _donneesVides);
      expect(inconnu.texte, contains('I have no written answer'));
      expect(inconnu.toutesActions.map((a) => a.libelle),
          ['Talk to the structure', 'Frequent topics']);
    });
  });

  group('Lot 5 : cours bibliques structurés', () {
    test('catalogue intègre, exemple signalé, commentaire prêt', () {
      expect(themesCoursBibliques.length, 3);
      expect(toutesLeconsCours.length, 6);
      final ids = toutesLeconsCours.map((l) => l.id).toSet();
      expect(ids.length, 6);
      for (final lecon in toutesLeconsCours) {
        expect(lecon.exempleAValider, isTrue, reason: lecon.id);
        expect(lecon.commentaireValide, isNull, reason: lecon.id);
        expect(lecon.questions.length, 3, reason: lecon.id);
        for (final question in lecon.questions) {
          expect(question.choix.length, greaterThanOrEqualTo(2));
          expect(question.bonneReponse,
              inInclusiveRange(0, question.choix.length - 1));
          expect(question.reference.livre, inInclusiveRange(0, 65));
        }
      }
    });

    test('progression thème et totale, verrouillage', () {
      final theme = themesCoursBibliques.first;
      expect(leconCoursDebloquee(theme, 0, const {}), isTrue);
      expect(leconCoursDebloquee(theme, 1, const {}), isFalse);
      expect(leconCoursDebloquee(theme, 1, {'decouvrir-1'}), isTrue);
      expect(progressionThemeCours(theme, {'decouvrir-1'}),
          (terminees: 1, total: 2));
      expect(progressionTotaleCours({'decouvrir-1', 'priere-1'}),
          (terminees: 2, total: 6));
      // Un identifiant inconnu ne compte pas.
      expect(progressionTotaleCours({'inconnue'}), (terminees: 0, total: 6));
    });

    test('quiz : deux bonnes réponses valident', () {
      final lecon = toutesLeconsCours.first;
      final bonnes = lecon.questions.map((q) => q.bonneReponse).toList();
      expect(nbBonnesReponsesCours(lecon, bonnes), 3);
      expect(quizCoursValide(3), isTrue);
      expect(quizCoursValide(2), isTrue);
      expect(quizCoursValide(1), isFalse);
      expect(nbBonnesReponsesCours(lecon, [null, null, null]), 0);
    });

    testWidgets('page cours : progression, coche, verrou', (tester) async {
      final service = _FauxServiceCours({'decouvrir-1'});
      await tester.pumpWidget(
        MaterialApp(home: PageCoursBibliques(service: service)),
      );
      await tester.pumpAndSettle();
      expect(find.text('Cours bibliques'), findsOneWidget);
      expect(
          find.textContaining('Contenu d’exemple à valider'), findsOneWidget);
      expect(find.text('1 / 6'), findsOneWidget);
      expect(find.text('Leçon terminée'), findsOneWidget);
      // La deuxième leçon du premier thème est débloquée, la
      // deuxième des autres thèmes reste verrouillée.
      final tuileDebloquee = tester
          .widget<ListTile>(find.byKey(const ValueKey('lecon-decouvrir-2')));
      expect(tuileDebloquee.onTap, isNotNull);
      await tester.scrollUntilVisible(
          find.byKey(const ValueKey('lecon-priere-2')), 200);
      final tuileVerrouillee =
          tester.widget<ListTile>(find.byKey(const ValueKey('lecon-priere-2')));
      expect(tuileVerrouillee.onTap, isNull);
    });

    testWidgets('leçon : verset, retour quiz, validation', (tester) async {
      final service = _FauxServiceCours(const {});
      final lecon = toutesLeconsCours.first;
      await tester.pumpWidget(
        MaterialApp(
          home: PageLeconCoursBiblique(
            lecon: lecon,
            service: service,
            texteVerset: (reference, langue) =>
                'Au commencement, Dieu créa les cieux et la terre.',
            etiquetteVerset: (reference, langue) => 'Genèse 1:1',
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.textContaining('Dieu créa les cieux'), findsOneWidget);
      expect(find.text('Genèse 1:1'), findsOneWidget);
      expect(find.textContaining('Commentaire validé à venir'), findsOneWidget);
      // Trois bonnes réponses, retour avec référence à chaque fois.
      for (var i = 0; i < 3; i++) {
        final choix = find.byKey(
            ValueKey('choixQuiz-${i + 1}-${lecon.questions[i].bonneReponse}'));
        await tester.scrollUntilVisible(choix, 200,
            scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).first);
        await tester.ensureVisible(choix);
        await tester.pumpAndSettle();
        await tester.tap(choix);
        await tester.pumpAndSettle();
        await tester.scrollUntilVisible(
            find.byKey(ValueKey('retourQuiz-${i + 1}')), 200,
            scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).first);
        expect(find.byKey(ValueKey('retourQuiz-${i + 1}')), findsOneWidget);
        expect(find.textContaining('Bonne réponse. Genèse 1:1'), findsWidgets);
      }
      await tester.scrollUntilVisible(
          find.byKey(const ValueKey('scoreQuizCours')), 200,
          scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).first);
      expect(find.textContaining('3 / 3'), findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('validerLeconCours')));
      await tester.pumpAndSettle();
      expect(service.validees, [('decouvrir-1', 3)]);
    });

    testWidgets('quiz raté : pas de validation, recommencer', (tester) async {
      final service = _FauxServiceCours(const {});
      final lecon = toutesLeconsCours.first;
      await tester.pumpWidget(
        MaterialApp(
          home: PageLeconCoursBiblique(
            lecon: lecon,
            service: service,
            texteVerset: (reference, langue) => 'Texte du verset.',
            etiquetteVerset: (reference, langue) => 'Genèse 1:1',
          ),
        ),
      );
      await tester.pumpAndSettle();
      for (var i = 0; i < 3; i++) {
        final mauvais = (lecon.questions[i].bonneReponse + 1) %
            lecon.questions[i].choix.length;
        final choix = find.byKey(ValueKey('choixQuiz-${i + 1}-$mauvais'));
        await tester.scrollUntilVisible(choix, 200,
            scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).first);
        await tester.ensureVisible(choix);
        await tester.pumpAndSettle();
        await tester.tap(choix);
        await tester.pumpAndSettle();
      }
      await tester.scrollUntilVisible(
          find.byKey(const ValueKey('recommencerQuizCours')), 200,
          scrollable: find.descendant(of: find.byType(ListView), matching: find.byType(Scrollable)).first);
      expect(find.byKey(const ValueKey('validerLeconCours')), findsNothing);
      expect(service.validees, isEmpty);
    });
  });
}
