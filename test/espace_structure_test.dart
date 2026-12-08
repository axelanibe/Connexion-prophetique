// Espace structure, maquette validée, 5 déc. 2026, base 75708df.
// Tableau de Bord, Bureau, Finances, Scolarité. Données de
// test seulement, jamais les vraies données d'Axel.
import 'dart:convert';

import 'package:archive/archive.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/matrice_import.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';

import 'faux_compta.dart';
import 'nouveau_t18_test.dart' show FauxServiceT18, FauxServiceT9;

void main() {
  /// Fenêtre de téléphone, pour que les pages longues rendent
  /// comme sur l'appareil d'Axel.
  Future<void> telephone(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  /// Fait défiler la page jusqu'au texte, puis vérifie qu'il
  /// est là. Défilement manuel : les éléments hors écran ne
  /// sont pas construits, scrollUntilVisible ne peut pas les
  /// trouver, et il exige un seul résultat.
  Future<void> voir(WidgetTester tester, String texte) async {
    // La dernière liste : dans l'écran Camp, les onglets déjà
    // visités restent dans l'arbre, la courante est la dernière.
    final liste = find.byType(ListView).last;
    await tester.drag(liste, const Offset(0, 5000));
    await tester.pumpAndSettle();
    for (var i = 0; i < 30; i++) {
      if (find.text(texte).evaluate().isNotEmpty) break;
      await tester.drag(liste, const Offset(0, -400));
      await tester.pumpAndSettle();
    }
    expect(find.text(texte), findsWidgets, reason: texte);
  }

  group('Espace structure, maquette validée, 5 déc. 2026', () {
    Future<void> pomper(
      WidgetTester tester, {
      FauxServiceT18? serviceT18,
      FauxServiceCompta? serviceCompta,
    }) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructureNouveau(
              service: FauxServiceT9(),
              serviceT18: serviceT18 ?? FauxServiceT18(),
              serviceCompta: serviceCompta ?? FauxServiceCompta(),
              onOuvrirCamps: () {},
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    Future<void> allerOnglet(WidgetTester tester, String onglet) async {
      await tester.ensureVisible(find.text(onglet).first);
      await tester.pumpAndSettle();
      await tester.tap(find.text(onglet).first);
      await tester.pumpAndSettle();
    }

    testWidgets('Tableau de Bord en première vue, solde et établissements',
        (tester) async {
      await pomper(tester);
      expect(find.text('Tableau de bord'), findsWidgets);
      expect(find.text('Solde de la structure'), findsOneWidget);
      expect(find.text('•••'), findsWidgets);
      expect(find.text('Aucune opération enregistrée.'), findsOneWidget);
      expect(find.text('Établissements'), findsOneWidget);
      expect(find.text('Groupe Scolaire Test'), findsOneWidget);
      expect(find.text('Collège Test'), findsOneWidget);
      expect(find.text('Les trois sections'), findsNothing);
      expect(find.text('À confirmer'), findsNothing);
      expect(find.text('+ Nouvel établissement'), findsOneWidget);
      expect(find.text('Quotidien'), findsNothing);
      expect(find.text('Gouvernance et réglages'), findsNothing);
      expect(find.text('Accès rapide'), findsNothing);
    });

    testWidgets('les onglets ouvrent leur section', (tester) async {
      await pomper(tester);
      await allerOnglet(tester, 'Finances');
      expect(find.text('Entrées par origine'), findsOneWidget);
      await allerOnglet(tester, 'Tableau de bord');
      await allerOnglet(tester, 'Scolarité');
      expect(find.text('Vue Parents'), findsOneWidget);
    });

    testWidgets('carte établissement : ouvre la fiche et ses activités',
        (tester) async {
      await pomper(tester);
      await tester.tap(find.text('Groupe Scolaire Test'));
      await tester.pumpAndSettle();
      expect(find.text('Enseignement du jour'), findsOneWidget);
      expect(find.text('Activités'), findsOneWidget);
      expect(
        find.text('Aucune activité pour cet établissement.'),
        findsOneWidget,
      );
      expect(
        find.text("Aucun enseignement aujourd'hui."),
        findsOneWidget,
      );
      expect(find.text('Programme à venir'), findsOneWidget);
      expect(find.text('À confirmer'), findsOneWidget);
    });

    testWidgets('Bureau : cartes, recherche, détail, retour unique',
        (tester) async {
      await pomper(tester);
      await allerOnglet(tester, 'Bureau');
      expect(find.text('LE BUREAU'), findsOneWidget);
      expect(find.text('Contacts affichés avec accord.'), findsOneWidget);
      expect(find.text('Rechercher un membre'), findsOneWidget);
      expect(find.text('Structure'), findsOneWidget);
      expect(find.text('Bureau national'), findsOneWidget);
      expect(find.text('Céleste'), findsOneWidget);
      expect(find.text('ISPAM'), findsOneWidget);
      expect(find.text('La Silhouette'), findsOneWidget);
      expect(find.text('Groupe Scolaire Test'), findsOneWidget);
      expect(find.text('2 responsables'), findsOneWidget);
      expect(find.text('1 responsable'), findsOneWidget);
      expect(find.text('0 responsable'), findsWidgets);
      expect(find.text('Bureau Exécutif'), findsNothing);
      expect(find.text('Affichage des téléphones'), findsNothing);
      expect(find.text('Pôles et Équipes'), findsNothing);
      expect(find.text('Liaison'), findsNothing);
      expect(find.text('+ Nouvel établissement'), findsOneWidget);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Rechercher un membre',
        ),
        'Awa',
      );
      await tester.pumpAndSettle();
      expect(find.text('1 responsable'), findsOneWidget);
      expect(find.text('Groupe Scolaire Test'), findsNothing);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Rechercher un membre',
        ),
        '',
      );
      await tester.pumpAndSettle();
      expect(find.text('2 responsables'), findsOneWidget);
      await tester.tap(find.text('Structure'));
      await tester.pumpAndSettle();
      expect(find.text('Bureaux'), findsOneWidget);
      expect(find.text('Ajouter'), findsOneWidget);
      expect(find.text('Importer un fichier'), findsOneWidget);
      expect(find.text('Nominations'), findsOneWidget);
      expect(find.text('Déplacer ce bureau'), findsOneWidget);
      expect(find.text('2 membres'), findsOneWidget);
      expect(find.text('Awa Test'), findsOneWidget);
      expect(find.text('Mariam Test'), findsOneWidget);
      expect(find.text('Kofi Test'), findsNothing);
      await tester.tap(find.text('Awa Test'));
      await tester.pumpAndSettle();
      expect(find.text('Fermer'), findsOneWidget);
      expect(find.text('Téléphone'), findsNothing);
      expect(find.text('Appeler'), findsNothing);
      expect(
        find.text('Moyenne du trimestre · Trimestre 2'),
        findsNothing,
      );
      await tester.tap(find.text('Fermer'));
      await tester.pumpAndSettle();
      expect(find.text('Fermer'), findsNothing);
      await tester.tap(find.text('Bureaux'));
      await tester.pumpAndSettle();
      expect(find.text('LE BUREAU'), findsOneWidget);
      expect(find.text('Structure'), findsOneWidget);
    });

    testWidgets('Bureau : fiche membre, téléphone et moyenne T2',
        (tester) async {
      final serviceT18 = FauxServiceT18()
        ..suivisScolaires = const [
          SuiviScolaire(
            id: 's1',
            membreId: 'm2',
            membreNom: 'Kofi Test',
            matricule: 'CP-KT-2602',
            anneeScolaire: '2025-2026',
            moyenneT2: 14.5,
          ),
        ];
      await pomper(tester, serviceT18: serviceT18);
      await allerOnglet(tester, 'Bureau');
      await tester.tap(find.text('Groupe Scolaire Test'));
      await tester.pumpAndSettle();
      expect(find.text('Kofi Test'), findsOneWidget);
      await tester.tap(find.text('Kofi Test'));
      await tester.pumpAndSettle();
      expect(find.text('Téléphone'), findsOneWidget);
      expect(find.text('+225 07 00 00 00'), findsOneWidget);
      expect(find.text('Appeler'), findsOneWidget);
      expect(
        find.text('Moyenne du trimestre · Trimestre 2'),
        findsOneWidget,
      );
      expect(find.text('14,50'), findsOneWidget);
    });

    testWidgets('Nouvel établissement : création puis responsable',
        (tester) async {
      await pomper(tester);
      expect(find.text('+ Nouvel établissement'), findsOneWidget);
      await tester.tap(find.text('+ Nouvel établissement'));
      await tester.pumpAndSettle();
      expect(find.text('Nouvel établissement'), findsOneWidget);
      await tester.tap(find.text('Créer'));
      await tester.pumpAndSettle();
      expect(find.text('Le nom est obligatoire.'), findsOneWidget);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.labelText == "Nom de l'établissement",
        ),
        'Nouveau Test',
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Créer'));
      await tester.pumpAndSettle();
      expect(find.text('Ajouter un responsable'), findsOneWidget);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Nom',
        ),
        'Paul Test',
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Fonction',
        ),
        'Président',
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.text('Responsable ajouté.'), findsOneWidget);
      expect(find.text('NOUVEAU TEST'), findsOneWidget);
    });

    testWidgets('Finances : KPI, ventilation, journal, nouvelle opération',
        (tester) async {
      final fauxCompta = FauxServiceCompta();
      await pomper(tester, serviceCompta: fauxCompta);
      await allerOnglet(tester, 'Finances');
      expect(find.text('Solde'), findsWidgets);
      await voir(tester, 'Entrées par origine');
      expect(find.text('Cotisation'), findsWidgets);
      expect(find.text('Offrande'), findsWidgets);
      expect(find.text('Don'), findsWidgets);
      expect(find.text('Autre'), findsWidgets);
      expect(find.text('Aucune entrée'), findsWidgets);
      await voir(tester, "Journal des opérations");
      await voir(tester, 'Aucune opération.');
      await tester.ensureVisible(find.text('+ Nouvelle opération'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('+ Nouvelle opération'));
      await tester.pumpAndSettle();
      expect(find.text('Nouvelle opération'), findsOneWidget);
      expect(find.text("Type d'opération"), findsOneWidget);
      expect(find.text('Origine suggérée'), findsOneWidget);
      expect(
        find.textContaining('Cotisation mensuelle de '),
        findsOneWidget,
      );
      await tester.tap(find.text('Offrande').first);
      await tester.pumpAndSettle();
      expect(find.text('Offrande du culte'), findsOneWidget);
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.decoration?.labelText == 'Montant (FCFA)',
        ),
        '5000',
      );
      await tester.ensureVisible(find.text("Enregistrer l'opération"));
      await tester.pumpAndSettle();
      await tester.tap(find.text("Enregistrer l'opération"));
      await tester.pumpAndSettle();
      expect(fauxCompta.recettesCreees, 1);
      expect(find.text('Recette enregistrée.'), findsOneWidget);
    });

    testWidgets(
        'Finances : le journal affiche une opération créée, recette et dépense en attente',
        (tester) async {
      final serviceT18 = FauxServiceT18()
        ..comptabilite = ComptabiliteAdmin(
          mois: '2026-12',
          totaux: {'entrees': 5000, 'depenses': 0, 'solde': 5000},
          parCategorie: const [('don', 5000)],
          lignes: const [
            {
              'date': '2026-12-05',
              'categorie': 'don',
              'libelle': 'Dons, culte du dimanche',
              'source': 'compta_recette',
              'etablissement': '',
              'montant_fcfa': 5000,
              'reference': 'REC-2026-0001',
            },
          ],
          brouillonLignes: const [
            {
              'date': '2026-12-05',
              'categorie': 'depense',
              'libelle': 'Location salle',
              'source': 'compta_depense_brouillon',
              'etablissement': '',
              'montant_fcfa': 2000,
              'reference': 'En attente',
            },
          ],
        );
      await pomper(tester, serviceT18: serviceT18);
      await allerOnglet(tester, 'Finances');
      await voir(tester, "Journal des opérations");
      expect(find.text('Dons, culte du dimanche'), findsOneWidget);
      expect(find.text('Location salle'), findsOneWidget);
      expect(find.textContaining('En attente'), findsOneWidget);
      expect(find.text('Aucune opération.'), findsNothing);
    });

    testWidgets('Scolarité : trois boutons, Vue Parents, Saisie Notes',
        (tester) async {
      await pomper(tester);
      await allerOnglet(tester, 'Scolarité');
      expect(find.text('Vue Parents'), findsOneWidget);
      expect(find.text('+ Nouvel élève'), findsOneWidget);
      expect(find.text('+ Note'), findsOneWidget);
      expect(find.text('Importer une matrice'), findsOneWidget);
      expect(find.text('Trimestre 1'), findsWidgets);
      expect(find.text('Aucun bulletin.'), findsOneWidget);
      expect(find.text('Voir le bulletin'), findsOneWidget);
      expect(
        find.text('Bulletins par trimestre, transmis aux parents.'),
        findsNothing,
      );
      expect(find.text('Matrice'), findsNothing);
      await voir(tester, 'Saisie Notes');
      expect(find.text('Aucune note.'), findsOneWidget);
      expect(
        find.text(
          'Saisie manuelle, pour les cas sans fichier. Notes saisies par classe, avec les coefficients CI.',
        ),
        findsNothing,
      );
      expect(
        find.text('Calculées avec les coefficients CI de la classe.'),
        findsNothing,
      );
      await tester.ensureVisible(find.text('Importer une matrice'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Importer une matrice'));
      await tester.pumpAndSettle();
      expect(find.text('Import'), findsOneWidget);
      expect(find.text('Libellés'), findsOneWidget);
      expect(find.text('Sélection'), findsOneWidget);
      expect(find.text('Résultat'), findsOneWidget);
      expect(find.text('Choisir un fichier'), findsOneWidget);
      expect(find.text('Ou collez la matrice'), findsOneWidget);
    });

    testWidgets('Matrice : collage, libellés, tri, cases à cocher',
        (tester) async {
      final serviceT18 = FauxServiceT18()
        ..membresAdmin = const [
          MembreAdmin(
            id: 'm1',
            matricule: 'CP-AT-2601',
            nomComplet: 'Awa Test',
            fonction: 'Membre',
            etablissementId: 'e1',
            etablissement: 'Groupe Scolaire Test',
            cotisationStatut: '',
            dernierPaiementCotisation: null,
            photo: null,
            valideJusqua: '',
            inscritLe: '',
            statutAdhesion: 'validee',
            dateNaissance: '',
            telephone: '',
            email: '',
            roleCompte: 'membre',
          ),
          MembreAdmin(
            id: 'm2',
            matricule: 'CP-KT-2602',
            nomComplet: 'Kofi Test',
            fonction: 'Membre',
            etablissementId: 'e1',
            etablissement: 'Groupe Scolaire Test',
            cotisationStatut: '',
            dernierPaiementCotisation: null,
            photo: null,
            valideJusqua: '',
            inscritLe: '',
            statutAdhesion: 'validee',
            dateNaissance: '',
            telephone: '',
            email: '',
            roleCompte: 'membre',
          ),
        ];
      await pomper(tester, serviceT18: serviceT18);
      await allerOnglet(tester, 'Scolarité');
      await voir(tester, 'Importer une matrice');
      await tester.tap(find.text('Importer une matrice'));
      await tester.pumpAndSettle();
      await tester.enterText(
        find.byWidgetPredicate(
          (w) => w is TextField && w.maxLines == 5,
        ),
        'Nom;Matricule;Note;Coefficient\n'
        'Awa Test;CP-AT-2601;14,5;2\n'
        'Kofi Test;CP-KT-2602;12;1\n'
        'Inconnu;CP-XX-9999;10;1\n',
      );
      await tester.ensureVisible(find.text('Continuer'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Continuer'));
      await tester.pumpAndSettle();
      await voir(tester, "Nom de l'élève");
      expect(find.text('Matière'), findsWidgets);
      expect(find.text('Coefficient'), findsWidgets);
      await tester.ensureVisible(find.text('Confirmer les libellés'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Confirmer les libellés'));
      await tester.pumpAndSettle();
      await voir(tester, 'Niveau');
      expect(find.text('Pas de série au collège.'), findsOneWidget);
      expect(find.text("Ce qu'on extrait"), findsOneWidget);
      expect(find.text('Les élèves de la structure'), findsOneWidget);
      await tester.ensureVisible(find.text('Trier et afficher'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Trier et afficher'));
      await tester.pumpAndSettle();
      await voir(tester, 'Résultat du tri');
      expect(find.text('0 élève coché'), findsOneWidget);
      expect(find.text('Awa Test'), findsOneWidget);
      expect(find.text('Kofi Test'), findsOneWidget);
      expect(find.text('Inconnu'), findsNothing);
      expect(find.text('Moyenne pondérée 14,50'), findsOneWidget);
      expect(find.text('Moyenne pondérée 12,00'), findsOneWidget);
      expect(find.text('1 lignes ignorées, élèves hors structure.'),
          findsOneWidget);
      await tester.ensureVisible(find.byType(CheckboxListTile).first);
      await tester.pumpAndSettle();
      await tester.tap(find.byType(CheckboxListTile).first);
      await tester.pumpAndSettle();
      expect(find.text('1 élève coché'), findsOneWidget);
      await tester.ensureVisible(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(
        find.text('1 élève enregistré. Les autres ont été ignorés.'),
        findsWidgets,
      );
      expect(find.text('Awa Test'), findsNothing);
      expect(find.text('Kofi Test'), findsOneWidget);
    });

    testWidgets('page poussée : flèche retour, et retour', (tester) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Builder(
            builder: (context) => Scaffold(
              body: Center(
                child: TextButton(
                  onPressed: () {
                    Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) => PageEspaceStructureNouveau(
                          service: FauxServiceT9(),
                          serviceT18: FauxServiceT18(),
                          serviceCompta: FauxServiceCompta(),
                          poussee: true,
                        ),
                      ),
                    );
                  },
                  child: const Text('Ouvrir'),
                ),
              ),
            ),
          ),
        ),
      );
      await tester.tap(find.text('Ouvrir'));
      await tester.pumpAndSettle();
      expect(find.byType(BackButton), findsOneWidget);
      expect(find.text('Tableau de bord'), findsWidgets);
      await tester.tap(find.byType(BackButton));
      await tester.pumpAndSettle();
      expect(find.text('Ouvrir'), findsOneWidget);
    });

    testWidgets('page en destination : pas de double barre', (tester) async {
      await pomper(tester);
      expect(find.byType(AppBar), findsNothing);
    });
  });

  group('Matrice, lecture et extraction', () {
    test('CSV : point-virgule, guillemets, lignes vides ignorées', () {
      const texte = 'Nom;Note\n"Awa; Test";"14,5"\n\nKofi Test;12\n';
      final matrice = lireMatriceCsv(texte);
      expect(matrice.entetes, ['Nom', 'Note']);
      expect(matrice.lignes, [
        ['Awa; Test', '14,5'],
        ['Kofi Test', '12'],
      ]);
    });

    test('CSV : virgule quand aucun point-virgule', () {
      final matrice = lireMatriceCsv('Nom,Note\nAwa Test,14.5\n');
      expect(matrice.entetes, ['Nom', 'Note']);
      expect(matrice.lignes, [
        ['Awa Test', '14.5'],
      ]);
    });

    test('Excel : première feuille, chaînes partagées résolues', () {
      final chaines = utf8.encode(
        '<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="3" uniqueCount="3"><si><t>Nom</t></si><si><t>Note</t></si><si><t>Awa Test</t></si></sst>',
      );
      final feuille = utf8.encode(
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'
        '<row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c></row>'
        '<row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2"><v>14.5</v></c></row>'
        '</sheetData></worksheet>',
      );
      final archive = Archive()
        ..addFile(ArchiveFile('xl/sharedStrings.xml', chaines.length, chaines))
        ..addFile(
          ArchiveFile('xl/worksheets/sheet1.xml', feuille.length, feuille),
        );
      final octets = ZipEncoder().encode(archive);
      final matrice = lireMatriceXlsx(octets);
      expect(matrice.entetes, ['Nom', 'Note']);
      expect(matrice.lignes, [
        ['Awa Test', '14.5'],
      ]);
    });

    test('libellés suggérés depuis les en-têtes réels', () {
      const entetes = ['Nom et prénoms', 'Discipline', 'Moyenne', 'Coef.'];
      expect(suggererLibelle(entetes, 'nom'), 'Nom et prénoms');
      expect(suggererLibelle(entetes, 'matiere'), 'Discipline');
      expect(suggererLibelle(entetes, 'note'), 'Moyenne');
      expect(suggererLibelle(entetes, 'coefficient'), 'Coef.');
      expect(suggererLibelle(['Autre'], 'nom'), 'Nom');
    });

    test('niveau suggéré depuis le contenu', () {
      const matrice = MatriceLue(
        entetes: ['Nom', 'Classe'],
        lignes: [
          ['Awa Test', '2nde'],
          ['Kofi Test', '2nde'],
          ['Mariam Test', '6e'],
        ],
      );
      expect(suggererNiveau(matrice), '2nde');
      expect(
        suggererNiveau(
          const MatriceLue(entetes: [
            'Nom'
          ], lignes: [
            ['Awa Test'],
          ]),
        ),
        isNull,
      );
    });

    test('extraction : matricule, regroupement, moyenne pondérée', () {
      const matrice = MatriceLue(
        entetes: ['Nom', 'Matricule', 'Matière', 'Note', 'Coefficient'],
        lignes: [
          ['Awa Test', 'CP-AT-2601', 'Français', '14', '2'],
          ['Awa Test', 'CP-AT-2601', 'Maths', '12', '3'],
          ['Kofi Test', 'CP-KT-2602', 'Français', '10', '1'],
          ['Inconnu', 'CP-XX-9999', 'Français', '18', '1'],
          ['Sans note', 'CP-KT-2602', 'Français', '', '1'],
        ],
      );
      final extraction = extraireEleves(
        matrice: matrice,
        colonneNom: 0,
        colonneNote: 3,
        colonneCoefficient: 4,
        colonneMatricule: 1,
        membres: const [
          MembreMatrice(id: 'm1', nom: 'Awa Test', matricule: 'CP-AT-2601'),
          MembreMatrice(id: 'm2', nom: 'Kofi Test', matricule: 'CP-KT-2602'),
        ],
      );
      expect(extraction.eleves.length, 2);
      expect(extraction.eleves.first.nom, 'Awa Test');
      expect(extraction.eleves.first.moyenne, closeTo(12.8, 0.001));
      expect(extraction.eleves.first.ponderee, isTrue);
      expect(extraction.eleves.last.moyenne, 10);
      expect(extraction.lignesIgnorees, 2);
    });

    test('libellé suggéré selon le type et l’origine', () {
      final maintenant = DateTime(2026, 12, 5);
      expect(
        libelleOperationSuggere(
          estEntree: true,
          origine: 'Cotisation',
          maintenant: maintenant,
        ),
        'Cotisation mensuelle de décembre',
      );
      expect(
        libelleOperationSuggere(
          estEntree: true,
          origine: 'Offrande',
          maintenant: maintenant,
        ),
        'Offrande du culte',
      );
      expect(
        libelleOperationSuggere(
          estEntree: true,
          origine: 'Don',
          maintenant: maintenant,
        ),
        'Don',
      );
      expect(
        libelleOperationSuggere(
          estEntree: false,
          origine: 'Cotisation',
          maintenant: maintenant,
        ),
        'Opération',
      );
    });

    test('année scolaire courante, septembre à août', () {
      expect(anneeScolaireCourante(DateTime(2026, 12, 5)), '2026-2027');
      expect(anneeScolaireCourante(DateTime(2027, 3, 1)), '2026-2027');
      expect(anneeScolaireCourante(DateTime(2026, 9, 1)), '2026-2027');
    });

    test('série serveur : 2nde A absente, 2nde C et Tle D gardées', () {
      expect(serieServeur('2nde A'), isNull);
      expect(serieServeur('2nde C'), 'C');
      expect(serieServeur('Tle D'), 'D');
      expect(serieServeur(null), isNull);
    });
  });

  group('En-tête unifié du lot', () {
    testWidgets('PageAdmin : bouton Assistant dans la barre', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: PageAdmin(titre: 'Test', enfant: Text('corps')),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Test'), findsOneWidget);
      expect(find.byType(BoutonAssistantEntete), findsOneWidget);
    });

    testWidgets('toucher le bouton ouvre la feuille Assistant', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        const MaterialApp(
          home: PageAdmin(titre: 'Test', enfant: Text('corps')),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.byType(BoutonAssistantEntete));
      // Le point vert pulsant tourne sans fin, pumpAndSettle
      // ne se termine donc jamais : on pompe par pas fixes,
      // comme les tests T5 de l'Assistant.
      for (var i = 0; i < 20; i++) {
        await tester.pump(const Duration(milliseconds: 100));
      }
      expect(find.text('Assistant CP'), findsWidgets);
    });
  });

  group('Écran Camp, 3 onglets', () {
    FauxServiceT18 serviceCamp() {
      return FauxServiceT18()
        ..evenements = [
          EvenementAdmin(
            id: 'e1',
            nom: 'KAIROS 2027',
            dateDebut: DateTime.now().add(const Duration(days: 30)),
            lieu: 'Bonoua',
            tarifFcfa: 15000,
            inscrits: 1,
          ),
        ]
        ..inscriptionsCamp = const [
          InscriptionCampAdmin(
            nomComplet: 'Test Membre',
            matricule: 'CP-TEST-0001',
            badgeId: 'KP2027-0001',
            versementsValides: 2,
            montantPaye: 5000,
            montantRestant: 10000,
            prochainVersementNumero: 3,
            prochainVersementMontant: 2500,
          ),
        ]
        ..suiviVersements = const SuiviVersements(
          campNom: 'KAIROS 2027',
          tarifFcfa: 15000,
          inscritsVersements: 1,
          totalPaye: 5000,
          totalRestant: 10000,
          passDebloques: 0,
          avecEnAttente: 0,
          membres: [],
        );
    }

    testWidgets('Prochain camp, Inscriptions, Badges', (tester) async {
      await telephone(tester);
      final service = serviceCamp();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCampAdmin(service: service, onOuvrirCamps: () {}),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Prochain camp'), findsOneWidget);
      expect(find.text('Inscriptions au camp'), findsOneWidget);
      expect(find.text('Badges du camp'), findsOneWidget);
      expect(find.text('KAIROS 2027'), findsOneWidget);
      expect(find.text('Édition Nationale'), findsOneWidget);
      expect(find.text('15 000 FCFA'), findsOneWidget);
      expect(find.textContaining('Bonoua, Côte d’Ivoire'), findsOneWidget);
      expect(find.text('S’inscrire'), findsOneWidget);
      expect(find.text('Offrir ce camp'), findsOneWidget);
    });

    testWidgets('onglet Inscriptions : chiffres, scanner et ligne',
        (tester) async {
      await telephone(tester);
      final service = serviceCamp();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCampAdmin(service: service, onOuvrirCamps: () {}),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Inscriptions au camp'));
      await tester.pumpAndSettle();
      await voir(tester, 'Total payé');
      expect(find.text('5 000 F'), findsOneWidget);
      expect(find.text('10 000 F'), findsOneWidget);
      expect(find.text('Pass débloqués'), findsOneWidget);
      await voir(tester, '+ Inscrire');
      await voir(tester, 'Scanner QR espèces');
      await voir(tester, 'Test Membre');
      expect(find.text('CP-TEST-0001 · KP2027-0001'), findsOneWidget);
      await voir(tester, 'Scanner QR');
      await voir(tester, 'Exporter CSV');
    });

    testWidgets('onglets en pilules, actif or', (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCampAdmin(service: serviceCamp(), onOuvrirCamps: () {}),
          ),
        ),
      );
      await tester.pumpAndSettle();
      final barre = tester.widget<TabBar>(find.byType(TabBar));
      expect(barre.dividerColor, Colors.transparent);
      expect(barre.labelColor, Colors.white);
      // Calibrage des thèmes, 2 déc. 2026 : le libellé non
      // choisi suit CouleursTheme.doux, #54626F en clair, et
      // non plus le littéral #64748B de la maquette.
      expect(barre.unselectedLabelColor, const Color(0xFF54626F));
      final indicateur = barre.indicator as BoxDecoration;
      expect(indicateur.color, const Color(0xFFB47B17));
      expect(indicateur.borderRadius, BorderRadius.circular(999));
    });

    testWidgets('onglet Badges : pass visible ou masqué', (tester) async {
      await telephone(tester);
      final service = serviceCamp();
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCampAdmin(service: service, onOuvrirCamps: () {}),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Badges du camp'));
      await tester.pumpAndSettle();
      await voir(tester, 'Test Membre');
      // Le badge et le camp sont joints dans un seul texte.
      expect(find.text('Pass KP2027-0001 · KAIROS 2027'), findsOneWidget);
      expect(find.text('En attente paiement'), findsOneWidget);
    });

    testWidgets('onglet Badges : QR Actif quand le pass est débloqué',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18()
        ..evenements = [
          EvenementAdmin(
            id: 'e1',
            nom: 'KAIROS 2027',
            dateDebut: DateTime.now().add(const Duration(days: 30)),
            lieu: 'Bonoua',
            tarifFcfa: 15000,
            inscrits: 1,
          ),
        ]
        ..inscriptionsCamp = const [
          InscriptionCampAdmin(
            nomComplet: 'Test Membre',
            matricule: 'CP-TEST-0001',
            badgeId: 'KP2027-0001',
            passVisible: true,
            versementsValides: 6,
            montantPaye: 15000,
            montantRestant: 0,
          ),
        ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageCampAdmin(service: service, onOuvrirCamps: () {}),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Badges du camp'));
      await tester.pumpAndSettle();
      await voir(tester, 'Test Membre');
      expect(find.text('Pass KP2027-0001 · KAIROS 2027'), findsOneWidget);
      expect(find.text('QR Actif'), findsOneWidget);
      expect(find.text('En attente paiement'), findsNothing);
    });
  });

  group('Actualités, Modifier et Supprimer, maquette 1er déc. 2026', () {
    FauxServiceT18 serviceActualites() {
      return FauxServiceT18()
        ..actualitesAdmin = const [
          ActualiteAdmin(
            id: 'a1',
            titre: 'Titre test',
            texte: 'Texte test',
          ),
        ];
    }

    Future<void> pomperActualites(
        WidgetTester tester, FauxServiceT18 service) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageActualitesAdmin(service: service),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('liste vide au départ, aucune actualité inventée',
        (tester) async {
      await pomperActualites(tester, FauxServiceT18());
      expect(
        find.text('Aucune actualité publiée pour le moment.'),
        findsOneWidget,
      );
      expect(find.text('Publier une actualité'), findsOneWidget);
    });

    testWidgets(
        'Modifier rouvre Publier prérempli, Enregistrer les modifications',
        (tester) async {
      await pomperActualites(tester, serviceActualites());
      await tester.tap(find.text('Modifier'));
      await tester.pumpAndSettle();
      expect(find.text('Publier une actualité'), findsOneWidget);
      expect(find.text('Publier'), findsNothing);
      expect(find.text('Brouillon'), findsNothing);
      // Le formulaire est prérempli avec l'actualité : le titre
      // vit dans le contrôleur du champ, pas dans un Text.
      expect(
        find.byWidgetPredicate(
          (w) => w is TextFormField && w.controller?.text == 'Titre test',
        ),
        findsOneWidget,
      );
      // Le bouton du bas n'est construit qu'en défilant.
      await voir(tester, 'Enregistrer les modifications');
      await tester.tap(find.text('Enregistrer les modifications'));
      await tester.pumpAndSettle();
      expect(find.text('Actualité modifiée.'), findsOneWidget);
      // Retour sur la liste, mise à jour en place.
      expect(find.text('Actualités'), findsOneWidget);
    });

    testWidgets('Supprimer, confirmation puis Actualité supprimée.',
        (tester) async {
      await pomperActualites(tester, serviceActualites());
      await tester.tap(find.widgetWithText(OutlinedButton, 'Supprimer'));
      await tester.pumpAndSettle();
      expect(find.text('Supprimer cette actualité?'), findsOneWidget);
      expect(find.widgetWithText(FilledButton, 'Supprimer'), findsOneWidget);
      await tester.tap(find.widgetWithText(FilledButton, 'Supprimer'));
      await tester.pumpAndSettle();
      expect(find.text('Actualité supprimée.'), findsOneWidget);
    });

    testWidgets('méta sans doublon de la catégorie dans le libellé format',
        (tester) async {
      await pomperActualites(tester, serviceActualites());
      expect(find.text('Titre test'), findsOneWidget);
      expect(find.textContaining('Actualité texte'), findsOneWidget);
      expect(
        find.textContaining('Actualité texte · Actualité'),
        findsNothing,
      );
    });
  });

  group('Publier, onglet Brouillons, maquette 1er déc. 2026', () {
    FauxServiceT18 serviceBrouillons() {
      return FauxServiceT18()
        ..actualitesAdmin = const [
          ActualiteAdmin(
            id: 'b1',
            titre: 'Brouillon test',
            texte: 'Texte brouillon',
            brouillon: true,
          ),
        ];
    }

    Future<void> pomperPublier(
        WidgetTester tester, FauxServiceT18 service) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PagePublierActualite(service: service),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    Future<void> ouvrirBrouillons(WidgetTester tester) async {
      await tester.tap(find.textContaining('Brouillons ('));
      await tester.pumpAndSettle();
    }

    testWidgets('onglet Brouillons, carte compacte, Reprendre et Publier',
        (tester) async {
      await pomperPublier(tester, serviceBrouillons());
      expect(find.text('Brouillons (1)'), findsOneWidget);
      await ouvrirBrouillons(tester);
      expect(find.text('Brouillon test'), findsOneWidget);
      expect(
        find.text('Supprimé automatiquement après 10 jours'),
        findsOneWidget,
      );
      expect(find.text('Reprendre'), findsOneWidget);
      expect(find.widgetWithText(OutlinedButton, 'Publier'), findsOneWidget);
      // La date « Modifié le » n'existe pas côté serveur, rien
      // d'inventé : elle n'est pas affichée.
      expect(find.textContaining('Modifié le'), findsNothing);
    });

    testWidgets('Publier un brouillon : Actualité publiée.', (tester) async {
      await pomperPublier(tester, serviceBrouillons());
      await ouvrirBrouillons(tester);
      await tester.tap(find.widgetWithText(OutlinedButton, 'Publier'));
      await tester.pumpAndSettle();
      expect(find.text('Actualité publiée.'), findsOneWidget);
    });

    testWidgets('Reprendre rouvre Publier prérempli', (tester) async {
      await pomperPublier(tester, serviceBrouillons());
      await ouvrirBrouillons(tester);
      await tester.tap(find.text('Reprendre'));
      await tester.pumpAndSettle();
      expect(find.text('Publier une actualité'), findsOneWidget);
      // Le titre vit dans le contrôleur du champ, pas dans
      // un Text : on le lit par prédicat.
      expect(
        find.byWidgetPredicate(
          (w) => w is TextFormField && w.controller?.text == 'Brouillon test',
        ),
        findsOneWidget,
      );
    });

    testWidgets('aucun brouillon : état vide', (tester) async {
      await pomperPublier(tester, FauxServiceT18());
      expect(find.text('Brouillons (0)'), findsOneWidget);
      await ouvrirBrouillons(tester);
      expect(find.text('Aucun brouillon pour le moment.'), findsOneWidget);
    });
  });

  group('Comptabilité, couleurs, maquette 1er déc. 2026', () {
    /// Charge les vraies polices : sans elles, le test mesure
    /// avec la police de repli, deux fois plus large, et
    /// l'en-tête du flux ne tient jamais, même corrigée
    /// (précédent nouveau_t17_test.dart).
    Future<void> chargerPolices(WidgetTester tester) async {
      final chargeur = FontLoader('Public Sans');
      chargeur.addFont(rootBundle.load('assets/fonts/PublicSans-400.ttf'));
      chargeur.addFont(rootBundle.load('assets/fonts/PublicSans-700.ttf'));
      await chargeur.load();
      final mono = FontLoader('JetBrains Mono');
      mono.addFont(rootBundle.load('assets/fonts/JetBrainsMono-800.ttf'));
      await mono.load();
      await tester.pump();
    }

    ThemeData themeCorps() => ThemeData(
          textTheme: const TextTheme(
            bodyMedium: TextStyle(fontFamily: 'Public Sans'),
          ),
        );

    testWidgets('pastilles Voir, Ouvrir file, Gérer, bleu nuit sur gris bleu',
        (tester) async {
      await chargerPolices(tester);
      await telephone(tester);
      final service = FauxServiceT18()
        ..comptabilite = const ComptabiliteAdmin(
          mois: '2026-12',
          totaux: {'entrees': 1000, 'depenses': 500, 'solde': 500},
          parCategorie: [],
          lignes: [],
        );
      await tester.pumpWidget(
        MaterialApp(
          theme: themeCorps(),
          home: Scaffold(
            body: PageComptabiliteAdmin(service: service),
          ),
        ),
      );
      for (var i = 0; i < 6; i++) {
        await tester.pump(const Duration(seconds: 1));
      }
      expect(find.text('Voir'), findsOneWidget);
      expect(find.text('Ouvrir file'), findsOneWidget);
      expect(find.text('Gérer'), findsOneWidget);
      // Bouton Scanner en bleu nuit #0B1F3A, 6 déc. 2026, l'or
      // devient bleu nuit sur cette page. FilledButton.icon
      // construit _FilledButtonWithIcon, le runtimeType exact
      // n'est pas FilledButton, d'où le prédicat is
      // ButtonStyleButton.
      final boutonScanner = tester.widget<ButtonStyleButton>(
        find.ancestor(
          of: find.text('Scanner un QR'),
          matching: find.byWidgetPredicate((w) => w is ButtonStyleButton),
        ),
      );
      expect(
        boutonScanner.style?.backgroundColor?.resolve({}),
        const Color(0xFF0B152B),
      );
      // Onglet actif Encaissements en bleu nuit #0B1F3A.
      final onglets = tester.widget<TabBar>(find.byType(TabBar).first);
      expect(
        (onglets.indicator as BoxDecoration?)?.color,
        const Color(0xFF0B152B),
      );
      // Flux financier en une carte à 3 colonnes, montants en
      // « F », Entrées en vert #0f766e, Dépenses en rouge
      // #b91c1c, mois en cours affiché. Plus de barres.
      expect(find.text('Flux financier'), findsOneWidget);
      expect(find.text('Entrées'), findsOneWidget);
      expect(find.text('Dépenses'), findsOneWidget);
      expect(find.text('Solde'), findsOneWidget);
      expect(find.text('1 000 F'), findsOneWidget);
      expect(find.text('500 F'), findsNWidgets(2));
      final entrees = tester.widget<Text>(find.text('1 000 F'));
      expect(entrees.style?.color, const Color(0xFF0F766E));
      final couleurs500 = tester
          .widgetList<Text>(find.text('500 F'))
          .map((t) => t.style?.color)
          .toSet();
      expect(
        couleurs500,
        // Calibrage des thèmes, 2 déc. 2026 : le montant suit
        // CouleursTheme.encre, #0B1F3A en clair, et non plus
        // le littéral #0F172A de la maquette.
        {const Color(0xFFB91C1C), const Color(0xFF0B152B)},
      );
      const mois = [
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
      ];
      final maintenant = DateTime.now();
      expect(
        find.text('${mois[maintenant.month - 1]} ${maintenant.year}'),
        findsOneWidget,
      );
      // Aucun objectif : le serveur ne répond pas en test,
      // la zone QR propose de créer l'objectif, plus de
      // carte séparée « Aucun objectif de don. », 6 déc. 2026.
      expect(find.text('Aucun objectif de don.'), findsNothing);
      expect(find.text('Créer un objectif de don'), findsOneWidget);
      expect(find.byType(LinearProgressIndicator), findsNothing);
    });

    Future<FauxServiceT18> pomperCompta(
        WidgetTester tester, FauxServiceT18 service) async {
      await chargerPolices(tester);
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          theme: themeCorps(),
          home: Scaffold(
            body: PageComptabiliteAdmin(service: service),
          ),
        ),
      );
      for (var i = 0; i < 6; i++) {
        await tester.pump(const Duration(seconds: 1));
      }
      return service;
    }

    FauxServiceT18 serviceCompta() {
      return FauxServiceT18()
        ..comptabilite = const ComptabiliteAdmin(
          mois: '2026-12',
          totaux: {'entrees': 1000, 'depenses': 500, 'solde': 500},
          parCategorie: [],
          lignes: [],
        )
        ..paiementsTous = const [
          PaiementAdmin(
            id: 'p1',
            reference: 'REF1',
            type: 'cotisation',
            montantFcfa: 1000,
            statut: 'confirme',
            moyen: 'Wave',
            nomMembre: 'Test Membre',
          ),
        ];
    }

    testWidgets('libellés des 3 onglets, maquette', (tester) async {
      await pomperCompta(tester, serviceCompta());
      expect(find.text('Encaissements'), findsOneWidget);
      expect(find.text('Trésorerie'), findsOneWidget);
      expect(find.text('États'), findsOneWidget);
    });

    testWidgets('ligne Historique, compteur dynamique, ouvre l’historique',
        (tester) async {
      await pomperCompta(tester, serviceCompta());
      expect(
        find.text('Historique complet & Export CSV (1)'),
        findsOneWidget,
      );
      expect(
        find.text('Ouvrir la recherche, filtres et reçus'),
        findsOneWidget,
      );
      await tester.tap(find.text('Historique complet & Export CSV (1)'));
      await tester.pumpAndSettle();
      expect(find.text('Rechercher une transaction…'), findsOneWidget);
      expect(find.text('Exporter la comptabilité (CSV)'), findsOneWidget);
      expect(find.text('Cotisation · 1 000 FCFA'), findsOneWidget);
    });

    testWidgets('onglet Opérations, 5 lignes maquette', (tester) async {
      await pomperCompta(tester, serviceCompta());
      await tester.tap(find.text('Trésorerie'));
      await tester.pumpAndSettle();
      expect(find.text('Nouvelle opération'), findsOneWidget);
      expect(find.text('Validations en attente'), findsOneWidget);
      expect(find.text('Trésorerie & Comptes'), findsOneWidget);
      expect(find.text('Budgets & Départements'), findsOneWidget);
      expect(find.text('Multi-devises'), findsOneWidget);
      expect(find.text('Transactions'), findsNothing);
      expect(find.text('Départements'), findsNothing);
    });

    testWidgets('onglet États, 4 lignes maquette', (tester) async {
      await pomperCompta(tester, serviceCompta());
      await tester.tap(find.text('États'));
      await tester.pumpAndSettle();
      expect(find.text('Journal comptable'), findsOneWidget);
      expect(find.text('Bilan et résultats'), findsOneWidget);
      expect(find.text('Rapports & Export CSV'), findsOneWidget);
      expect(find.text('Rôles & Audit'), findsOneWidget);
      expect(find.text('Tableau de bord'), findsNothing);
    });

    testWidgets('bouton Scanner visible sur les 3 onglets', (tester) async {
      await pomperCompta(tester, serviceCompta());
      expect(
        find.text('Scanner un QR'),
        findsOneWidget,
      );
      await tester.tap(find.text('Trésorerie'));
      await tester.pumpAndSettle();
      expect(
        find.text('Scanner un QR'),
        findsOneWidget,
      );
      await tester.tap(find.text('États'));
      await tester.pumpAndSettle();
      expect(
        find.text('Scanner un QR'),
        findsOneWidget,
      );
    });
  });

  group('Ancien Espace structure, porte de la gestion', () {
    Future<void> pomperAncien(WidgetTester tester) async {
      SharedPreferences.setMockInitialValues({});
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructure(
              service: FauxServiceT9(),
              serviceT18: FauxServiceT18(),
              onOuvrirCamps: () {},
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('grille des 6 chiffres et 4 sections', (tester) async {
      await pomperAncien(tester);
      // Les 6 chiffres du faux service T18.
      expect(find.text('Membres inscrits'), findsOneWidget);
      expect(find.text('Présences ce mois'), findsOneWidget);
      expect(find.text('Cotisations, FCFA'), findsOneWidget);
      expect(find.text('Inscriptions au camp'), findsOneWidget);
      expect(find.text('Demandes en attente'), findsOneWidget);
      expect(find.text('Établissements'), findsOneWidget);
      // Les 4 sections, maquette 5 déc. 2026.
      await voir(tester, 'Quotidien');
      await voir(tester, 'Gouvernance et réglages');
      await voir(tester, 'Demandes de prière à suivre');
      await voir(tester, 'Membres');
      await voir(tester, 'Gérer les membres');
      // 6 déc. 2026 : Gérer les membres seul dans Membres,
      // Toutes les cartes et Fiches imprimables vivent
      // dedans, les tuiles séparées sont retirées.
      expect(find.text('Toutes les cartes'), findsNothing);
      expect(find.text('Fiches imprimables'), findsNothing);
      // 6 déc. 2026 : Gérer les membres revient blanche
      // comme les autres tuiles, titre bleu nuit.
      final gerer = tester.widget<Text>(find.text('Gérer les membres').first);
      expect(gerer.style?.color, const Color(0xFF0B152B));
      // Pas la nouvelle page : ni son Tableau de bord, ni ses
      // onglets, ni son Accès rapide.
      expect(find.text('Tableau de bord'), findsNothing);
      expect(find.text('Solde de la structure'), findsNothing);
      expect(find.text('Accès rapide'), findsNothing);
      expect(find.text('Bureau'), findsNothing);
      expect(find.text('Finances'), findsNothing);
      expect(find.text('Scolarité'), findsNothing);
    });

    testWidgets('Membres sans service T14 : message, pas de page',
        (tester) async {
      await pomperAncien(tester);
      await voir(tester, 'Gérer les membres');
      await tester.tap(find.text('Gérer les membres').first);
      await tester.pumpAndSettle();
      expect(
        find.text('Gérer les membres n’est pas disponible.'),
        findsOneWidget,
      );
    });

    testWidgets('Présences et attestations, entrée unique à 3 onglets',
        (tester) async {
      await pomperAncien(tester);
      // Décision d'Axel 8 déc. 2026 : une seule entrée, plus
      // de Présences, Attestations ni Exports complets séparés.
      expect(find.text('Présences'), findsNothing);
      expect(find.text('Attestations'), findsNothing);
      expect(find.text('Exports complets'), findsNothing);
      await voir(tester, 'Présences et attestations');
      await tester.tap(find.text('Présences et attestations').first);
      await tester.pumpAndSettle();
      expect(find.text('Présences'), findsOneWidget);
      expect(find.text('Attestations'), findsOneWidget);
      expect(find.text('Exports'), findsOneWidget);
      expect(find.text('Aucune présence scannée.'), findsOneWidget);
      await tester.tap(find.text('Attestations'));
      await tester.pumpAndSettle();
      expect(find.text('Délivrer une attestation'), findsOneWidget);
      expect(find.text('Aucune attestation.'), findsOneWidget);
      await tester.tap(find.text('Exports'));
      await tester.pumpAndSettle();
      expect(find.text('Membres'), findsWidgets);
      expect(find.text('Inscriptions'), findsWidgets);
      expect(find.text('Demander'), findsNWidgets(3));
      await tester.tap(find.text('Demander').first);
      await tester.pumpAndSettle();
      expect(
        find.text('Exports complets : export demandé, à confirmer.'),
        findsOneWidget,
      );
    });

    testWidgets('en destination : pas de double barre', (tester) async {
      await pomperAncien(tester);
      expect(find.byType(AppBar), findsNothing);
    });
  });
}
