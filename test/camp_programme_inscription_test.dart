// Tests du lot 6, camp programme et inscription,
// 11 déc. 2026. Données de test seulement.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/app_models.dart' show Member;
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart'
    show ActiviteAVenir;
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_inscription_camp.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

class _FauxServiceT9 implements ServiceT9 {
  _FauxServiceT9({List<InscriptionBadge> inscriptions = const []})
      : _inscriptions = inscriptions;

  final List<InscriptionBadge> _inscriptions;

  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions => List.unmodifiable(_inscriptions);

  @override
  Member? get membre => Member(
        'Membre Test',
        'CP-TEST-0000',
        '',
        DateTime(2025, 1, 1),
      );

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

ActiviteAVenir _camp() => ActiviteAVenir(
      titre: 'Camp de test',
      evenementId: '00000000-0000-0000-0000-000000000001',
      type: 'camp',
      description: 'Description du camp de test.',
      tarifFcfa: 15000,
      dateDebut: DateTime(2027, 8, 22),
      dateFin: DateTime(2027, 8, 28),
      lieu: 'Bonoua',
    );

ActiviteAVenir _retraite() => ActiviteAVenir(
      titre: 'Retraite de test',
      evenementId: '00000000-0000-0000-0000-000000000002',
      type: 'retraite',
      tarifFcfa: 15000,
      dateDebut: DateTime(2027, 9, 3),
      dateFin: DateTime(2027, 9, 5),
      lieu: 'Abidjan',
    );

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  tearDown(() async {
    await api.saveToken('', persist: false);
  });

  group('Montants du lot 6', () {
    test('15 000 pour soi, 6 fois 2 500', () {
      expect(totalInscriptionCamp(15000, 1), 15000);
      for (var numero = 1; numero <= 6; numero++) {
        expect(montantEcheanceInscriptionCamp(15000, numero), 2500);
      }
    });

    test('3 personnes, total 45 000, 6 échéances de 7 500', () {
      final total = totalInscriptionCamp(15000, 3);
      expect(total, 45000);
      for (var numero = 1; numero <= 6; numero++) {
        expect(montantEcheanceInscriptionCamp(total, numero), 7500);
      }
    });
  });

  group('Carte, détail et programme', () {
    Future<void> pomperCamps(
      WidgetTester tester, {
      List<ActiviteAVenir>? activites,
      List<InscriptionBadge> inscriptions = const [],
      Future<Map<String, dynamic>> Function(String)? chargerProgramme,
      Future<Map<String, dynamic>> Function(String)? chargerPlan,
      Size taille = const Size(390, 1200),
    }) async {
      tester.view.physicalSize = taille;
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCamps(
              activites: activites ?? [_camp()],
              service: _FauxServiceT9(inscriptions: inscriptions),
              chargerProgramme: chargerProgramme,
              chargerPlan: chargerPlan,
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('la carte ouvre le détail, dates, lieu, tarif, onglets',
        (tester) async {
      await pomperCamps(tester);
      expect(find.text('Tarif : 15\u202F000 FCFA'), findsOneWidget);
      await tester.tap(find.text('Camp de test'));
      await tester.pumpAndSettle();
      expect(find.text('Détail'), findsOneWidget);
      expect(find.text('Programme'), findsOneWidget);
      expect(find.textContaining('22 août 2027'), findsWidgets);
      expect(find.textContaining('28 août 2027'), findsWidgets);
      expect(find.textContaining('Bonoua'), findsWidgets);
      expect(find.text('Tarif : 15\u202F000 FCFA'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('onglet Programme, tableau par jour du serveur',
        (tester) async {
      await pomperCamps(
        tester,
        taille: const Size(1200, 1600),
        chargerProgramme: (_) async => {
          'entrees': [
            {
              'id': 'e1',
              'jour': '2027-08-22',
              'heure_debut': '08:00',
              'heure_fin': '10:30',
              'titre': 'Enseignement 1',
              'lieu': '',
              'type': 'Enseignement',
              'intervenant_ids': <String>[],
            },
          ],
          'intervenants': <dynamic>[],
        },
      );
      await tester.tap(find.text('Camp de test'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Programme'));
      await tester.pumpAndSettle();
      expect(find.text('ENSEIGNEMENT 1'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('programme refusé par le serveur, aucun tableau',
        (tester) async {
      await pomperCamps(
        tester,
        chargerProgramme: (_) async => throw ApiException(
          'Le programme est visible par les campeurs inscrits et leurs parents.',
          status: 403,
        ),
      );
      await tester.tap(find.text('Camp de test'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Programme'));
      await tester.pumpAndSettle();
      expect(
        find.text(
            'Le programme est visible par les campeurs inscrits et leurs parents.'),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('S’inscrire sur la carte ouvre directement le formulaire',
        (tester) async {
      await api.saveToken('jeton-test', persist: false);
      await pomperCamps(tester);
      await tester.tap(find.text('S’inscrire'));
      await tester.pumpAndSettle();
      expect(find.text('Étape 1 sur 3, Participant'), findsOneWidget);
      expect(find.text('Nombre de personnes'), findsOneWidget);
      // Pas d'intermédiaire détail : aucun onglet Programme.
      expect(find.text('Programme'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('retraite, même chemin direct vers le formulaire',
        (tester) async {
      await api.saveToken('jeton-test', persist: false);
      await pomperCamps(tester, activites: [_retraite()]);
      expect(find.text('Retraite de test'), findsOneWidget);
      await tester.tap(find.text('S’inscrire'));
      await tester.pumpAndSettle();
      expect(find.text('Étape 1 sur 3, Participant'), findsOneWidget);
      expect(find.text('Nombre de personnes'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('plan affiché, échéance, aucun paiement en une fois',
        (tester) async {
      final inscription = InscriptionBadge(
        evenementId: _camp().evenementId,
        nom: 'Camp de test',
        passVisible: false,
        tarifFcfa: 15000,
        montantPaye: 0,
      );
      await pomperCamps(
        tester,
        inscriptions: [inscription],
        chargerPlan: (_) async => {
          'plan': {
            'id': 'plan-test',
            'evenement_id': _camp().evenementId,
            'nombre_personnes': 3,
            'total_fcfa': 45000,
            'paye_confirme_fcfa': 0,
            'reste_fcfa': 45000,
            'nb_echeances': 6,
            'prochaine_echeance': 1,
            'montant_prochaine_echeance': 7500,
            'echeances': [7500, 7500, 7500, 7500, 7500, 7500],
            'lignes': [
              {
                'id': 'l1',
                'nom': 'Membre Test',
                'est_soi': true,
                'attache': true,
                'montant_du': 15000,
                'paye_confirme': 0,
                'reste': 15000,
              },
              {
                'id': 'l2',
                'nom': 'BENEFICIAIRE TEST',
                'est_soi': false,
                'attache': false,
                'montant_du': 15000,
                'paye_confirme': 0,
                'reste': 15000,
              },
            ],
            'paiements_en_attente': <dynamic>[],
          },
        },
      );
      await tester.tap(find.text('Camp de test'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Plan pour 3 personnes'), findsOneWidget);
      expect(find.textContaining('Total du plan : 45\u202F000 FCFA'),
          findsOneWidget);
      expect(find.textContaining('Confirmé : 0 FCFA'), findsOneWidget);
      expect(find.textContaining('Reste à valider : 45\u202F000 FCFA'),
          findsOneWidget);
      expect(find.textContaining('don en attente de compte'), findsOneWidget);
      expect(
        find.textContaining('Payer l’échéance n°1 sur 6 : 7\u202F500 FCFA'),
        findsOneWidget,
      );
      expect(find.textContaining('Payer la totalité'), findsNothing);
      expect(find.text('Payer le versement suivant'), findsNothing);
      expect(tester.takeException(), isNull);
    });
  });

  group('Formulaire plusieurs personnes', () {
    testWidgets('3 personnes, 2 bénéficiaires, total et échéance recalculés',
        (tester) async {
      tester.view.physicalSize = const Size(800, 2600);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(home: PageInscriptionCamp(activite: _camp())),
      );
      await tester.pumpAndSettle();
      // Défaut 1 personne, aucun bénéficiaire.
      expect(find.text('Bénéficiaire 1'), findsNothing);
      expect(find.textContaining('Total estimé : 15\u202F000 FCFA'),
          findsOneWidget);

      await tester.tap(find.byType(DropdownButtonFormField<int>));
      await tester.pumpAndSettle();
      await tester.tap(find.text('3').last);
      await tester.pumpAndSettle();
      expect(find.text('Bénéficiaire 1'), findsOneWidget);
      expect(find.text('Bénéficiaire 2'), findsOneWidget);
      expect(find.textContaining('Total estimé : 45\u202F000 FCFA'),
          findsOneWidget);
      expect(find.textContaining('6 échéances de 7\u202F500 FCFA'),
          findsOneWidget);

      Finder champ(String libelle) => find.ancestor(
            of: find.text(libelle),
            matching: find.byType(TextFormField),
          );
      await tester.enterText(
          champ('Nom du bénéficiaire').first, 'Premier Bénéficiaire');
      await tester.enterText(
          champ('Numéro ou e-mail du bénéficiaire').first, '0102030405');
      await tester.enterText(
          champ('Nom du bénéficiaire').last, 'Deuxième Bénéficiaire');
      await tester.enterText(champ('Numéro ou e-mail du bénéficiaire').last,
          'deuxieme@example.com');

      await tester.tap(find.text('Continuer'));
      await tester.pumpAndSettle();
      expect(find.text('Étape 2 sur 3, Santé et contacts'), findsOneWidget);
      await tester.enterText(champ('Contact d’urgence, nom'), 'Parent Test');
      await tester.enterText(
          champ('Contact d’urgence, téléphone'), '0102030405');
      await tester.tap(find.text('Continuer'));
      await tester.pumpAndSettle();
      expect(find.text('Étape 3 sur 3, Paiement et badge'), findsOneWidget);
      expect(find.text('Nombre de personnes'), findsOneWidget);
      expect(find.text('Premier Bénéficiaire'), findsOneWidget);
      expect(find.text('Deuxième Bénéficiaire'), findsOneWidget);
      expect(find.text('Total à payer'), findsOneWidget);
      expect(find.text('45\u202F000 FCFA'), findsWidgets);
      expect(find.text('7\u202F500 FCFA'), findsWidgets);
      expect(
        find.textContaining('sans paiement en une fois'),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('bénéficiaires en double refusés avant l’étape suivante',
        (tester) async {
      tester.view.physicalSize = const Size(800, 2600);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: PageInscriptionCamp(
            activite: _camp(),
            nombrePersonnesInitial: 3,
          ),
        ),
      );
      await tester.pumpAndSettle();
      Finder champ(String libelle) => find.ancestor(
            of: find.text(libelle),
            matching: find.byType(TextFormField),
          );
      await tester.enterText(
          champ('Nom du bénéficiaire').first, 'Premier Bénéficiaire');
      await tester.enterText(
          champ('Numéro ou e-mail du bénéficiaire').first, 'meme@example.com');
      await tester.enterText(
          champ('Nom du bénéficiaire').last, 'Deuxième Bénéficiaire');
      await tester.enterText(
          champ('Numéro ou e-mail du bénéficiaire').last, 'MEME@example.com');
      await tester.tap(find.text('Continuer'));
      await tester.pumpAndSettle();
      expect(find.text('Étape 1 sur 3, Participant'), findsOneWidget);
      expect(
        find.text('Chaque bénéficiaire doit être une personne distincte.'),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });
  });
}
