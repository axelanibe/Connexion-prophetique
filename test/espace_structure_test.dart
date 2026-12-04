// Espace structure, maquette 1er déc. 2026, base 6b2be60.
// Design : titres de section bleu nuit, casse normale,
// icônes or #B47B17 sur pastilles gris bleu #EEF2F9, cartes
// blanches, titres bleu nuit, sous-titres gris, chevrons
// argent. Accès rapide 3 tuiles sur une ligne, Membres,
// Publier, Scanner, sans chevron. Lignes Gouvernance sur
// leurs anciens accès, les autres sans écran en
// « écran à confirmer ». Écran Camp en 3 onglets.
// Données de test seulement, jamais les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/icones_exactes.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';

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

  group('Espace structure, maquette 1er déc. 2026', () {
    Future<void> pomper(WidgetTester tester) async {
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

    testWidgets('titres de section bleu nuit, casse normale',
        (tester) async {
      await pomper(tester);
      await voir(tester, 'Tableau de Bord');
      await voir(tester, 'Accès rapide');
      await voir(tester, 'Quotidien');
      await voir(tester, 'Gouvernance et réglages');
      await voir(tester, 'Demandes de prière à suivre');
      expect(find.text('EN CHIFFRES'), findsNothing);
      expect(find.text('En chiffres'), findsNothing);
      expect(find.text('QUOTIDIEN'), findsNothing);
      expect(find.text('GOUVERNANCE ET RÉGLAGES'), findsNothing);
    });

    testWidgets('mesures maquette : pastilles 36, chiffres JetBrains Mono',
        (tester) async {
      await pomper(tester);
      final titre = tester.widget<Text>(find.text('Tableau de Bord'));
      expect(titre.style?.fontWeight, FontWeight.w800);
      await voir(tester, 'Comptabilité');
      final icone =
          tester.widget<Icon>(find.byIcon(Icons.newspaper_outlined));
      expect(icone.size, 18);
      expect(icone.color, const Color(0xFFB47B17));
      final valeurs = find.byWidgetPredicate(
        (w) => w is Text && w.style?.fontFamily == 'JetBrains Mono',
      );
      expect(valeurs, findsWidgets);
      final valeur = tester.widget<Text>(valeurs.first);
      expect(valeur.style?.fontSize, 21.6);
      expect(valeur.style?.fontWeight, FontWeight.w800);
      // Calibrage des thèmes, 2 déc. 2026 : le chiffre suit
      // CouleursTheme.encre, #0B1F3A en clair, et non plus
      // le littéral #0F172A de la maquette.
      expect(valeur.style?.color, const Color(0xFF0B1F3A));
    });

    testWidgets('3 accès rapides sur une ligne, Membres, Publier, Scanner',
        (tester) async {
      await pomper(tester);
      // Les trois tuiles sont sur la même ligne, même hauteur.
      final hautMembres = tester.getCenter(find.text('Membres')).dy;
      final hautPublier = tester.getCenter(find.text('Publier')).dy;
      final hautScanner = tester.getCenter(find.text('Scanner')).dy;
      expect(hautMembres, hautPublier);
      expect(hautPublier, hautScanner);
      expect(find.text('Gérer les membres'), findsNothing);
      expect(find.text('Publier une actualité'), findsNothing);
      expect(find.text('Scanner un QR'), findsNothing);
      expect(find.text('QR'), findsNothing);
      expect(find.text('Fiches, statuts et cartes de membre'), findsNothing);
      expect(find.text('Texte, audio, vidéo ou événement'), findsNothing);
      expect(find.text('Scanner QR · Encaisser espèces'), findsNothing);
      expect(find.text('Validation immédiate au comptant'), findsNothing);
    });

    testWidgets('Établissements hors Gouvernance, Réglages des notifications absent',
        (tester) async {
      await pomper(tester);
      expect(find.text('Nos établissements'), findsNothing);
      await voir(tester, 'Encaissements, validations QR, trésorerie & journal');
      await voir(tester, 'Modifier ou supprimer une publication');
      await voir(tester, 'Inscriptions et badges du camp');
      final liste = find.byType(ListView).first;
      for (var i = 0; i < 30; i++) {
        await tester.drag(liste, const Offset(0, -400));
        await tester.pumpAndSettle();
      }
      expect(find.text('Réglages des notifications'), findsNothing);
      expect(find.text('Paramètres'), findsNothing);
    });

    testWidgets('lignes Gouvernance : anciens accès rétablis',
        (tester) async {
      Future<void> toucherLigne(String titre, String message) async {
        await voir(tester, titre);
        await tester.ensureVisible(find.text(titre));
        await tester.pumpAndSettle();
        await tester.tap(find.text(titre));
        await tester.pumpAndSettle();
        expect(find.text(message), findsOneWidget);
        // La SnackBar dure 4 s : la laisser partir avant la
        // ligne suivante, sinon elle recouvre la ligne.
        await tester.pump(const Duration(seconds: 5));
        await tester.pumpAndSettle();
      }

      Future<void> ouvrirLigne(String titre) async {
        await voir(tester, titre);
        await tester.ensureVisible(find.text(titre));
        await tester.pumpAndSettle();
        await tester.tap(find.text(titre));
        await tester.pumpAndSettle();
        // Le titre de la page ouverte, dans sa barre.
        expect(
          find.descendant(
            of: find.byType(AppBar),
            matching: find.text(titre),
          ),
          findsOneWidget,
        );
        expect(find.text('$titre, écran à confirmer.'), findsNothing);
        // Retour par le chevron de la barre, pas de bouton
        // retour standard dans PageAdmin.
        await tester.tap(find.descendant(
          of: find.byType(AppBar),
          matching: find.byIcon(Icons.chevron_left),
        ));
        await tester.pumpAndSettle();
      }

      await pomper(tester);
      await toucherLigne('Présences', 'Présences, écran à confirmer.');
      await toucherLigne('Attestations', 'Attestations, écran à confirmer.');
      await ouvrirLigne('Administrateurs');
      await ouvrirLigne('Nominations');
      await ouvrirLigne('Liens parent-enfant');
      await ouvrirLigne('Département scolaire');
      await ouvrirLigne('Tremplin professionnel');
    });

    testWidgets('Exports complets : bandeau de la maquette',
        (tester) async {
      await pomper(tester);
      await voir(tester, 'Exports complets');
      await tester.ensureVisible(find.text('Exports complets'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Exports complets'));
      await tester.pumpAndSettle();
      expect(
        find.text('Exports complets : export demandé, à confirmer.'),
        findsOneWidget,
      );
    });

    testWidgets('icônes sur mesure Comptabilité argent et Liens parent-enfant',
        (tester) async {
      await pomper(tester);
      await voir(tester, 'Comptabilité');
      expect(find.byType(IconeComptabiliteArgent), findsOneWidget);
      await voir(tester, 'Liens parent-enfant');
      expect(find.byType(IconeLienParentEnfant), findsOneWidget);
    });

    testWidgets('barre poussée : bouton Assistant dans l’en-tête',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageEspaceStructure(
              service: FauxServiceT9(),
              serviceT18: FauxServiceT18(),
              onOuvrirCamps: () {},
              poussee: true,
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.byType(BoutonAssistantEntete), findsOneWidget);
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

    testWidgets('toucher le bouton ouvre la feuille Assistant',
        (tester) async {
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

    testWidgets('Modifier rouvre Publier prérempli, Enregistrer les modifications',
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

    testWidgets('Publier un brouillon : Actualité publiée.',
        (tester) async {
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

    testWidgets('pastilles Voir, Ouvrir file, Gérer, or sur gris bleu',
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
      // Bouton Scanner en or #B47B17, même or que l'onglet actif.
      // FilledButton.icon construit _FilledButtonWithIcon, le
      // runtimeType exact n'est pas FilledButton, d'où le
      // prédicat is ButtonStyleButton.
      final boutonScanner = tester.widget<ButtonStyleButton>(
        find.ancestor(
          of: find.text('Scanner un QR · Paiement espèces'),
          matching: find.byWidgetPredicate((w) => w is ButtonStyleButton),
        ),
      );
      expect(
        boutonScanner.style?.backgroundColor?.resolve({}),
        const Color(0xFFB47B17),
      );
      // Onglet actif Encaissements en or #B47B17, pas bleu nuit.
      final onglets = tester.widget<TabBar>(find.byType(TabBar).first);
      expect(
        (onglets.indicator as BoxDecoration?)?.color,
        const Color(0xFFB47B17),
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
        {const Color(0xFFB91C1C), const Color(0xFF0B1F3A)},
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
      // la carte propose de créer l'objectif.
      expect(find.text('Aucun objectif de don.'), findsOneWidget);
      expect(find.text('Créer'), findsOneWidget);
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
      expect(find.text('Encaissements & Dons'), findsOneWidget);
      expect(find.text('Opérations & Trésorerie'), findsOneWidget);
      expect(find.text('États & Journal'), findsOneWidget);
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
      await tester.tap(find.text('Opérations & Trésorerie'));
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
      await tester.tap(find.text('États & Journal'));
      await tester.pumpAndSettle();
      expect(find.text('Journal comptable'), findsOneWidget);
      expect(find.text('Bilan et résultats'), findsOneWidget);
      expect(find.text('Rapports & Export CSV'), findsOneWidget);
      expect(find.text('Rôles & Audit'), findsOneWidget);
      expect(find.text('Tableau de bord'), findsNothing);
    });

    testWidgets('bouton Scanner visible sur les 3 onglets',
        (tester) async {
      await pomperCompta(tester, serviceCompta());
      expect(
        find.text('Scanner un QR · Paiement espèces'),
        findsOneWidget,
      );
      await tester.tap(find.text('Opérations & Trésorerie'));
      await tester.pumpAndSettle();
      expect(
        find.text('Scanner un QR · Paiement espèces'),
        findsOneWidget,
      );
      await tester.tap(find.text('États & Journal'));
      await tester.pumpAndSettle();
      expect(
        find.text('Scanner un QR · Paiement espèces'),
        findsOneWidget,
      );
    });
  });
}
