// Département scolaire, maquette Scolarité, 9 déc. 2026 :
// moyenne pondérée, mentions, table CI, matrice auto et
// trois onglets. Données de test seulement, jamais les
// vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/niveaux_ci.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

NoteTrimestre _note(String matiere, double note, double coef,
        {int trimestre = 1}) =>
    NoteTrimestre(
      id: 'n-$matiere',
      suiviId: 's1',
      matiere: matiere,
      trimestre: trimestre,
      note: note,
      coefficient: coef,
    );

void main() {
  group('ResumeBulletin, maquette Scolarité', () {
    test('moyenne pondérée, points et coef total', () {
      final resume = ResumeBulletin.calculer([
        _note('FR', 12, 3),
        _note('MATH', 14, 3),
        _note('ANG', 10, 2),
      ]);
      expect(resume.points, 98);
      expect(resume.coefTotal, 8);
      expect(resume.moyenne, closeTo(12.25, 0.001));
      expect(resume.mention, 'Assez Bien');
    });

    test('mentions aux seuils 10, 12, 14 et 16', () {
      expect(
        ResumeBulletin.calculer([_note('FR', 16, 1)]).mention,
        'Très Bien',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 15.99, 1)]).mention,
        'Bien',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 14, 1)]).mention,
        'Bien',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 13.99, 1)]).mention,
        'Assez Bien',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 12, 1)]).mention,
        'Assez Bien',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 11.99, 1)]).mention,
        'Passable',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 10, 1)]).mention,
        'Passable',
      );
      expect(
        ResumeBulletin.calculer([_note('FR', 9.99, 1)]).mention,
        'Insuffisant',
      );
    });

    test('vide : pas de moyenne, zéro point, zéro coef', () {
      final resume = ResumeBulletin.calculer(const []);
      expect(resume.moyenne, isNull);
      expect(resume.points, 0);
      expect(resume.coefTotal, 0);
      expect(resume.mention, isEmpty);
    });

    test('depuisJson', () {
      final note = NoteTrimestre.depuisJson({
        'id': 'n1',
        'suivi_id': 's1',
        'matiere': 'FR',
        'trimestre': 2,
        'note': 13.5,
        'coefficient': 4,
      });
      expect(note.trimestre, 2);
      expect(note.note, 13.5);
      expect(note.coefficient, 4);
    });
  });

  group('Table CI, 14 niveaux', () {
    test('14 niveaux, codes uniques, coefficients positifs', () {
      expect(niveauxCi.length, 14);
      expect(
        niveauxCi.keys,
        containsAll([
          '6ème',
          '5ème',
          '4ème',
          '3ème',
          '2nde A',
          '2nde C',
          '1ère A1',
          '1ère A2',
          '1ère C',
          '1ère D',
          'Tle A1',
          'Tle A2',
          'Tle C',
          'Tle D',
        ]),
      );
      for (final entree in niveauxCi.entries) {
        final codes = entree.value.map((m) => m.code).toList();
        expect(codes.toSet().length, codes.length);
        for (final m in entree.value) {
          expect(m.coefficient, greaterThan(0));
        }
      }
    });

    test('6ème et Tle D, portées telles quelles', () {
      final sixieme = {
        for (final m in niveauxCi['6ème']!) m.code: m.coefficient,
      };
      expect(sixieme, {
        'FR': 3,
        'MATH': 3,
        'ANG': 2,
        'HG': 2,
        'SVT': 2,
        'PC': 2,
        'EDHC': 1,
        'EPS': 1,
      });
      final tleD = {
        for (final m in niveauxCi['Tle D']!) m.code: m.coefficient,
      };
      expect(tleD, {
        'MATH': 4,
        'PC': 4,
        'SVT': 5,
        'FR': 3,
        'PHILO': 2,
        'ANG': 2,
        'HG': 2,
        'EPS': 1,
      });
    });

    test('niveauCiPour, classe et série', () {
      expect(niveauCiPour('6e', ''), '6ème');
      expect(niveauCiPour('3e', ''), '3ème');
      expect(niveauCiPour('2nde', 'A'), '2nde A');
      expect(niveauCiPour('2nde', 'C'), '2nde C');
      expect(niveauCiPour('1ère', 'A1'), '1ère A1');
      expect(niveauCiPour('1ère', 'D'), '1ère D');
      expect(niveauCiPour('Terminale', 'A2'), 'Tle A2');
      expect(niveauCiPour('Terminale', 'C'), 'Tle C');
      expect(niveauCiPour('2nde', ''), isNull);
      expect(niveauCiPour('CP1', ''), isNull);
      expect(niveauCiPour('Université', ''), isNull);
      expect(niveauCiPour('Autre', ''), isNull);
    });
  });

  group('Matrice Auto, correspondance', () {
    test('normalisation sans accents, en majuscules', () {
      expect(normaliserTexte('Koffi Yao'), 'KOFFI YAO');
      expect(normaliserTexte('Élève Àccent'), 'ELEVE ACCENT');
      expect(normaliserTexte('  Kouassi   N\'Guessan '), 'KOUASSI N\'GUESSAN');
    });

    test('délimiteur point-virgule, virgule décimale', () {
      final lignes = analyserMatrice(
        'MATRICULE;NOM ET PRENOMS;FR;MATH\n'
        'CP-1;Nom Test;14,5;12\n',
      );
      expect(lignes.length, 1);
      expect(lignes.first.matricule, 'CP-1');
      expect(lignes.first.nom, 'Nom Test');
      expect(lignes.first.notes['FR'], 14.5);
      expect(lignes.first.notes['MATH'], 12);
    });

    test('délimiteur virgule', () {
      final lignes = analyserMatrice(
        'MATRICULE,NOM ET PRENOMS,FR\n'
        'CP-1,Nom Test,12\n',
      );
      expect(lignes.length, 1);
      expect(lignes.first.notes['FR'], 12);
    });

    test('bornes 0 et 20, valeur non numérique ignorée', () {
      final lignes = analyserMatrice(
        'MATRICULE;NOM ET PRENOMS;FR;MATH;ANG\n'
        'CP-1;Nom Test;25;-3;absent\n',
      );
      expect(lignes.first.notes['FR'], 20);
      expect(lignes.first.notes['MATH'], 0);
      expect(lignes.first.notes.containsKey('ANG'), isFalse);
    });

    test('lignes sans matricule ni nom ignorées', () {
      final lignes = analyserMatrice(
        'MATRICULE;NOM ET PRENOMS;FR\n'
        ';;\n'
        'CP-1;Nom Test;12\n',
      );
      expect(lignes.length, 1);
    });

    test('sans en-tête matricule ni nom, rien', () {
      expect(analyserMatrice('FR;MATH\n12;14\n'), isEmpty);
      expect(analyserMatrice(''), isEmpty);
    });
  });

  group('Écran admin, trois onglets', () {
    Future<void> pomper(
      WidgetTester tester, {
      FauxServiceT18? service,
    }) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDepartementScolaire(
              service: service ?? FauxServiceT18(),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    /// Fait défiler la page jusqu'au texte : la ListView ne
    /// construit que les éléments visibles.
    Future<void> defilerJusqua(WidgetTester tester, String texte) async {
      final liste = find.byType(ListView).first;
      for (var i = 0; i < 20; i++) {
        if (find.text(texte).evaluate().isNotEmpty) break;
        await tester.drag(liste, const Offset(0, -400));
        await tester.pumpAndSettle();
      }
      expect(find.text(texte), findsWidgets, reason: texte);
    }

    FauxServiceT18 serviceAvecEleve() {
      final service = FauxServiceT18()
        ..suivisScolaires = const [
          SuiviScolaire(
            id: 's1',
            membreId: 'm1',
            membreNom: 'Awa Test',
            matricule: 'CP-AT-2601',
            etablissement: 'Groupe Scolaire Test',
            classe: '6e',
            anneeScolaire: '2026-2027',
          ),
        ]
        ..notesTrimestre = [
          _note('FR', 12, 3),
          _note('MATH', 14, 3),
        ];
      return service;
    }

    testWidgets('trois onglets présents', (tester) async {
      await pomper(tester);
      expect(find.text('Vue Parents'), findsOneWidget);
      expect(find.text('Saisie Notes'), findsOneWidget);
      expect(find.text('Matrice Auto'), findsOneWidget);
      expect(find.text('Importer CSV'), findsNothing);
    });

    testWidgets('Vue Parents, pastilles et indicateurs', (tester) async {
      await pomper(tester, service: serviceAvecEleve());
      expect(find.text('Awa · 6e'), findsOneWidget);
      expect(find.text('Awa Test'), findsOneWidget);
      expect(find.text('CP-AT-2601'), findsOneWidget);
      expect(find.text('Moyenne sur 20'), findsOneWidget);
      expect(find.text('Points'), findsOneWidget);
      expect(find.text('Coef Total'), findsOneWidget);
      expect(find.text('13.00'), findsOneWidget);
      expect(find.text('Assez Bien'), findsOneWidget);
      expect(find.text('Français'), findsOneWidget);
      expect(find.text('Mathématiques'), findsOneWidget);
    });

    testWidgets('Vue Parents, vide quand aucune note', (tester) async {
      final service = FauxServiceT18()
        ..suivisScolaires = const [
          SuiviScolaire(
            id: 's1',
            membreId: 'm1',
            membreNom: 'Awa Test',
            matricule: 'CP-AT-2601',
            classe: '6e',
            anneeScolaire: '2026-2027',
          ),
        ];
      await pomper(tester, service: service);
      expect(
        find.text('Aucune note publiée pour ce trimestre.'),
        findsOneWidget,
      );
    });

    testWidgets('Saisie Notes, champs et bouton Publier', (tester) async {
      final service = serviceAvecEleve();
      await pomper(tester, service: service);
      await tester.ensureVisible(find.text('Saisie Notes'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Saisie Notes'));
      await tester.pumpAndSettle();
      expect(find.text('6ème'), findsOneWidget);
      expect(find.text('+ Élève'), findsOneWidget);
      await defilerJusqua(tester, 'Publier vers Vue Parents');
      expect(find.text('Note / 20'), findsWidgets);
      expect(find.text('Appréciation'), findsOneWidget);
    });

    testWidgets('Saisie Notes, publier bascule sur Vue Parents',
        (tester) async {
      final service = serviceAvecEleve();
      await pomper(tester, service: service);
      await tester.ensureVisible(find.text('Saisie Notes'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Saisie Notes'));
      await tester.pumpAndSettle();
      await defilerJusqua(tester, 'Publier vers Vue Parents');
      await tester.ensureVisible(find.text('Publier vers Vue Parents'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Publier vers Vue Parents'));
      await tester.pumpAndSettle();
      expect(service.lotsPublies.length, 1);
      expect(service.lotsPublies.first['trimestre'], 1);
      expect(
        (service.lotsPublies.first['notes'] as List).length,
        2,
      );
      expect(find.text('Notes publiées.'), findsOneWidget);
    });

    testWidgets('Matrice Auto, zone et extraction', (tester) async {
      final service = serviceAvecEleve();
      await pomper(tester, service: service);
      await tester.ensureVisible(find.text('Matrice Auto'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Matrice Auto'));
      await tester.pumpAndSettle();
      expect(
        find.text('Extraire les élèves de notre structure'),
        findsOneWidget,
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.maxLines == 8,
        ),
        'MATRICULE;NOM ET PRENOMS;FR;MATH\n'
        'CP-AT-2601;Awa Test;14,5;12\n'
        'CP-XX-9999;Inconnu;10;10\n',
      );
      await tester.pumpAndSettle();
      await tester.tap(
        find.text('Extraire les élèves de notre structure'),
      );
      await tester.pumpAndSettle();
      await defilerJusqua(tester, 'Correspondance');
      expect(
        find.text('1 élève(s) reconnu(s) · 1 ligne(s) ignorée(s).'),
        findsOneWidget,
      );
      expect(find.text('Valider et publier (1)'), findsOneWidget);
    });
  });
}
