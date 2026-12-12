// Tests lots E et F, 11 déc. 2026. Cellule de prière :
// modèle, horaires, cache visiteur sans cotisation.
// Structure : palette alignée. Quiz : bouton or et bleu
// nuit en sombre, 52 px, gras. Affiche camp : fond blanc
// pur en clair sans voile, bleu nuit en sombre, dates et
// lieu en une ligne.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/activites_venir.dart';
import 'package:connexion_prophetique/nouveau/carte_qr_accueil.dart';
import 'package:connexion_prophetique/nouveau/carte_quiz.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart'
    show ActiviteAVenir;
import 'package:connexion_prophetique/nouveau/page_cellules.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';

Widget _hote(Widget enfant, {Brightness mode = Brightness.light}) {
  return MaterialApp(
    theme: ThemeData(brightness: mode),
    home: Scaffold(body: SingleChildScrollView(child: enfant)),
  );
}

const _quiz = QuizAccueil(
  personnage: 'Quiz du jour',
  indexQuestion: 1,
  nombreQuestions: 3,
  score: 0,
  question: 'Question de test ?',
  choix: ['A', 'B'],
  numeroQuiz: 1,
  totalQuiz: 1,
);

void main() {
  test('modèle cellule, lieu horaires statut code', () {
    final e = EtablissementAdmin.depuisJson({
      'id': 'a',
      'nom': 'Cellule A',
      'lieu': 'Bingerville',
      'adresse': 'Rue des Jardins',
      'contact': '0700000000',
      'statut': 'actif',
      'code_cellule': 'CP-CELL-ABC234',
      'jours_heures_priere': [
        {'jour': 1, 'heure': '18:30'},
        {'jour': 9, 'heure': '18:30'},
      ],
    });
    expect(e.lieuAdresse, 'Bingerville, Rue des Jardins');
    expect(e.codeCellule, 'CP-CELL-ABC234');
    expect(e.joursHeuresPriere, [(jour: 1, heure: '18:30')]);
    expect(e.avecCompteurs(activites: 2).lieu, 'Bingerville');
    final ancien = EtablissementAdmin.depuisJson({'id': 'b', 'nom': 'Ancien'});
    expect(ancien.statut, 'actif');
    expect(ancien.lieuAdresse, isEmpty);
  });

  test('horaires de prière, saisie française et anglaise', () {
    expect(analyserJoursHeuresPriere('lundi 18:30, mercredi 19:00'), [
      {'jour': 1, 'heure': '18:30'},
      {'jour': 3, 'heure': '19:00'},
    ]);
    expect(analyserJoursHeuresPriere('Friday 7:05'), [
      {'jour': 5, 'heure': '07:05'},
    ]);
    expect(analyserJoursHeuresPriere(''), const []);
    expect(analyserJoursHeuresPriere('lundi soir'), isNull);
    expect(analyserJoursHeuresPriere('lundi 25:00'), isNull);
    setCurrentLang('fr');
    expect(
      formaterJoursHeuresPriere([(jour: 1, heure: '18:30')]),
      'Lundi 18:30',
    );
    setCurrentLang('en');
    expect(
      formaterJoursHeuresPriere([(jour: 1, heure: '18:30')]),
      'Monday 18:30',
    );
    expect(tr('Ma cellule de prière'), 'My prayer cell');
    expect(tr('Demander un transfert'), 'Request a transfer');
    setCurrentLang('fr');
  });

  test('cache visiteur, cotisation masquée, cellule gardée', () {
    final visiteur = MembreCacheAccueil.fromJson({
      'matricule': 'CP-AA-0001',
      'nom': 'MEMBRE B',
      'etablissement': 'Cellule B',
      'etablissement_id': 'b',
      'valide_jusqua': '2027-12-11',
      'cotisation_a_jour': null,
    });
    expect(visiteur.cotisationAJour, isNull);
    expect(visiteur.etablissementId, 'b');
    final sien = MembreCacheAccueil.fromJson({
      'matricule': 'CP-AA-0001',
      'nom': 'MEMBRE B',
      'etablissement': 'Cellule B',
      'etablissement_id': 'b',
      'valide_jusqua': '2027-12-11',
      'cotisation_a_jour': false,
    });
    expect(sien.cotisationAJour, isFalse);
  });

  test('palette Espace structure alignée sur l’application', () {
    expect(PaletteEspaceStructure.bleuNuit, PaletteNouvelle.bleuNuit);
    expect(PaletteEspaceStructure.or, PaletteNouvelle.or);
    expect(PaletteEspaceStructure.fond, Colors.white);
    expect(PaletteEspaceStructure.bronze, PaletteNouvelle.orFonce);
  });

  testWidgets('bouton quiz sombre, or, bleu nuit, gras, 52 px', (tester) async {
    await tester.pumpWidget(
      _hote(const CarteQuizAccueil(quiz: _quiz), mode: Brightness.dark),
    );
    final bouton = tester.widget<FilledButton>(find.byType(FilledButton));
    final style = bouton.style!;
    expect(style.backgroundColor!.resolve({}), PaletteNouvelle.or);
    expect(style.foregroundColor!.resolve({}), PaletteNouvelle.bleuNuit);
    expect(style.textStyle!.resolve({})!.fontWeight, FontWeight.w800);
    expect(tester.getSize(find.byType(FilledButton)).height, 52);
  });

  testWidgets('bouton quiz clair, bleu nuit, blanc, 52 px', (tester) async {
    await tester.pumpWidget(_hote(const CarteQuizAccueil(quiz: _quiz)));
    final bouton = tester.widget<FilledButton>(find.byType(FilledButton));
    final style = bouton.style!;
    expect(style.backgroundColor!.resolve({}), PaletteNouvelle.bleuNuit);
    expect(style.foregroundColor!.resolve({}), Colors.white);
    expect(tester.getSize(find.byType(FilledButton)).height, 52);
  });

  testWidgets('affiche camp claire en clair, sans voile', (tester) async {
    await tester.pumpWidget(
      _hote(const AfficheActivite(imageUrl: 'https://exemple.invalid/a.png')),
    );
    final fond = tester.widget<ColoredBox>(
      find.descendant(
        of: find.byType(AfficheActivite),
        matching: find.byType(ColoredBox),
      ),
    );
    expect(fond.color, Colors.white);
    expect(find.byType(ColorFiltered), findsNothing);
    expect(find.byType(Opacity), findsNothing);
  });

  testWidgets('affiche camp sombre gardée en sombre', (tester) async {
    await tester.pumpWidget(
      _hote(
        const AfficheActivite(imageUrl: 'https://exemple.invalid/a.png'),
        mode: Brightness.dark,
      ),
    );
    final fond = tester.widget<ColoredBox>(
      find.descendant(
        of: find.byType(AfficheActivite),
        matching: find.byType(ColoredBox),
      ),
    );
    expect(fond.color, PaletteNouvelle.bleuNuit);
  });

  testWidgets('dates et lieu du camp en une ligne à 320 px', (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      _hote(
        ActivitesAVenir(
          activites: [
            ActiviteAVenir(
              titre: 'Camp de test',
              type: 'camp',
              dateDebut: DateTime(2027, 8, 22),
              dateFin: DateTime(2027, 8, 28),
              lieu: 'Bingerville, Côte d’Ivoire',
            ),
          ],
        ),
      ),
    );
    // Dates et lieu dans le repli d'affiche et dans la carte,
    // la ligne de la carte est la dernière, une ligne.
    final ligne = find.textContaining('Bingerville');
    expect(ligne, findsWidgets);
    final texte = tester.widget<Text>(ligne.last);
    expect(texte.maxLines, 1);
    expect(texte.overflow, TextOverflow.ellipsis);
    expect(tester.takeException(), isNull);
  });
}
