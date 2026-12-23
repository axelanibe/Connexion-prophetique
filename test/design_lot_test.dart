// Tests du lot design, base 12e72a9, 28 nov. 2026.
// Palette, icônes exactes, anneau de prière, état vide,
// mode sombre, carte du verset. Aucune donnée réelle, le
// membre de test est fictif, comme dans les autres tests.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart' show Member;
import 'package:connexion_prophetique/design_config.dart';
import 'package:connexion_prophetique/nouveau/anneau_priere.dart';
import 'package:connexion_prophetique/nouveau/cadran_priere.dart';
import 'package:connexion_prophetique/nouveau/etat_vide.dart';
import 'package:connexion_prophetique/nouveau/icones_exactes.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_carte_verset.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/page_opportunite.dart';
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';
import 'package:connexion_prophetique/nouveau/tiroir.dart';

class _FauxServiceT9 implements ServiceT9 {
  var _creneaux = <CreneauPriere>[
    for (var h = 0; h < 24; h++)
      CreneauPriere(
        heure: h,
        veilleurs: h == 8
            ? const [VeilleurChaine(nom: 'Marie')]
            : h == 5
                ? const [VeilleurChaine(nom: 'Moi', mien: true)]
                : const [],
      ),
  ];
  var _offres = <OffreOpportunite>[];
  var _heuresEngagees = <int>[];

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<void> chargerChaine({String? jour}) async {}

  @override
  List<CreneauPriere> get creneaux => _creneaux;

  @override
  List<VeilleChaine> get veilles => veillesChaine;

  @override
  bool get veillesAConfirmer => true;

  @override
  int get couverts => _creneaux.where((c) => !c.estLibre).length;

  @override
  int get totalCreneaux => 24;

  @override
  List<int> get mesHeures => mesHeuresChaine(_creneaux);

  @override
  bool get chainePasse => false;

  @override
  bool get chaineEstAdmin => false;

  @override
  Future<bool> engagerCreneau(int heure) async {
    _heuresEngagees.add(heure);
    _creneaux = [
      for (final c in _creneaux)
        c.heure == heure
            ? CreneauPriere(
                heure: heure,
                veilleurs: [
                  ...c.veilleurs,
                  const VeilleurChaine(nom: 'Moi', mien: true),
                ],
              )
            : c,
    ];
    return true;
  }

  @override
  Future<bool> libererCreneau(int heure) async => true;

  @override
  Future<void> chargerRequetes() async {}

  @override
  List<RequeteChaine> get requetes => const [];

  @override
  Future<bool> publierRequete(String sujet, int heure) async => true;

  @override
  Future<bool> supprimerRequete(String id) async => true;

  @override
  Future<bool> reinitialiserChaine() async => true;

  @override
  Future<void> chargerMembre() async {}

  @override
  String get paysResidence => 'Côte d’Ivoire';

  @override
  Future<void> chargerOpportunites() async {}

  @override
  List<OffreOpportunite> get offres => _offres;
}

List<CreneauPriere> _creneauxTest() => [
      for (var h = 0; h < 24; h++)
        CreneauPriere(
          heure: h,
          veilleurs: h == 8
              ? const [VeilleurChaine(nom: 'Marie')]
              : h == 5
                  ? const [VeilleurChaine(nom: 'Moi', mien: true)]
                  : const [],
        ),
    ];

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    reglageTheme.mode.value = ThemeMode.light;
  });

  tearDown(() {
    reglageTheme.mode.value = ThemeMode.light;
  });

  test('palette : défauts refonte smart, fonds propres gardés', () {
    final defauts = DesignConfig.defaults();
    // Palette bleu doux blanc du 22 déc. 2026.
    expect(defauts.encre, const Color(0xFF17324D));
    expect(defauts.bleu, const Color(0xFF2673C4));
    expect(defauts.bleuFonce, const Color(0xFF1E5FA6));
    expect(defauts.surface, const Color(0xFFF7FAFF));
    expect(PaletteNouvelle.bleu, const Color(0xFF2673C4));
    expect(PaletteNouvelle.gris, const Color(0xFF5C7186));
    expect(PaletteNouvelle.bordure, const Color(0xFFD9E6F5));
    expect(PaletteNouvelle.papier, const Color(0xFFFFFFFF));
    // Carte membre et affiches, fonds propres inchangés.
    expect(PaletteNouvelle.carteBleuNuit, const Color(0xFF0B152B));
    expect(PaletteNouvelle.carteOr, const Color(0xFFD4A72C));
    expect(PaletteNouvelle.carteOrFonce, const Color(0xFF8A6A12));
  });

  test('ancienne config générale migrée refonte smart', () {
    final migree = DesignConfig.fromJson({
      'bleuNuit': '#0B152B',
      'or': '#D4A72C',
      'orFonce': '#8A6A12',
      'fond': '#FFFFFF',
    });
    expect(migree.encre, PaletteNouvelle.encre);
    expect(migree.bleu, PaletteNouvelle.bleu);
    expect(migree.bleuFonce, PaletteNouvelle.bleuFonce);
    expect(migree.surface, PaletteNouvelle.surface);
    expect(DesignConfig.fromJson({'fond': '#F5F6FA'}).fond,
        PaletteNouvelle.surface);
    final intermediaire = DesignConfig.fromJson({
      'bleuNuit': '#14233C',
      'or': '#0B5ED7',
      'orFonce': '#084FAE',
      'fond': '#F2F7FF',
    });
    expect(intermediaire.encre, PaletteNouvelle.encre);
    expect(intermediaire.bleu, PaletteNouvelle.bleu);
    expect(intermediaire.bleuFonce, PaletteNouvelle.bleuFonce);
    expect(intermediaire.surface, PaletteNouvelle.surface);
    expect(designConfigDefaults['fond'], '#F7FAFF');
    expect(PaletteNouvelle.fondSombre, const Color(0xFF102A44));
  });

  test('icônes exactes : les chemins de la maquette, au trait près', () {
    expect(
      svgLoupeHorloge,
      contains('<circle cx="11" cy="11" r="7"/>'),
    );
    expect(svgLoupeHorloge, contains('<path d="m21 21-4.3-4.3"/>'));
    expect(svgLoupeHorloge, contains('<path d="M11 8v3l2 2"/>'));
    expect(
      svgMarquePagePlein,
      contains('<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>'),
    );
    // Main de prière retirée le 6 déc. 2026 : elle ne
    // convenait pas, retour à la chaîne par défaut,
    // décision d'Axel. Aucune assertion sur son tracé.
  });

  testWidgets('pastille Plus : la loupe suit le bleu du thème', (tester) async {
    // Sans couleur, l'icône sur mesure prend l'or d'icône
    // du thème, comme les Lucide du menu Plus et du tiroir.
    // La couleur bronze fixe ne suivait pas le thème sombre :
    // elle restait sombre quand les autres passaient à l'or
    // vif, pastille non conforme, 5 déc. 2026. La main de
    // prière est retirée le 6 déc. 2026, retour à la chaîne
    // par défaut, décision d'Axel, plus d'assertion sur elle.
    Future<ColorFilter?> filtre(Widget icone, Brightness luminosite) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData(brightness: luminosite),
          home: Scaffold(
            body: Center(
              // Clé par luminosité : sans elle, la même
              // instance const est réutilisée d'une pompe à
              // l'autre et le build ne repart pas, la couleur
              // de la première pompe reste affichée.
              child: KeyedSubtree(
                key: ValueKey(luminosite),
                child: icone,
              ),
            ),
          ),
        ),
      );
      await tester.pump();
      // pumpAndSettle : le MaterialApp anime le changement
      // de thème (AnimatedTheme), une seule pompe laisse
      // l'ancien thème, la couleur lue serait celle de la
      // pompe précédente.
      await tester.pumpAndSettle();
      return tester.widget<SvgPicture>(find.byType(SvgPicture)).colorFilter;
    }

    const bleu = ColorFilter.mode(Color(0xFF2673C4), BlendMode.srcIn);
    const bleuSombre = ColorFilter.mode(Color(0xFF9CC8F2), BlendMode.srcIn);
    expect(
      await filtre(const IconeLoupeHorloge(taille: 18), Brightness.dark),
      bleuSombre,
    );
    expect(
      await filtre(const IconeLoupeHorloge(taille: 18), Brightness.light),
      bleu,
    );
  });

  testWidgets('chaîne de prière : le tiroir montre la chaîne par défaut',
      (tester) async {
    // 6 déc. 2026 : la main de prière ne convenait pas,
    // retour à la chaîne par défaut, décision d'Axel. Le
    // tiroir montre LucideIcons.link pour Chaîne de prière,
    // en or d'icône du thème comme les autres entrées.
    final membre = Member('Axel Test', 'CP-AA-2526', '', DateTime(2025, 3, 2),
        anneeAdhesion: 2025);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          drawer: TiroirNouveau(membre: membre, onNaviguer: (_) {}),
          body: const Text('corps'),
        ),
      ),
    );
    tester.state<ScaffoldState>(find.byType(Scaffold)).openDrawer();
    await tester.pumpAndSettle();
    expect(find.byIcon(LucideIcons.link), findsOneWidget);
    expect(find.text('Chaîne de prière'), findsOneWidget);
  });

  testWidgets('pastille Plus : le tiroir a la pastille du menu Plus',
      (tester) async {
    // La pastille du tiroir est celle du menu Plus, pastille
    // du thème, sombre en sombre. La pastille fixe claire
    // restait claire en sombre quand celle du Plus passait
    // au sombre, 5 déc. 2026. On compte les pastilles
    // sombres : 12 entrées au tiroir, 10 au menu Plus.
    // Plus est plus haut que la fenêtre de test depuis les
    // 3 sections du 8 déc. 2026, on grandit la fenêtre
    // pour que les 10 pastilles soient construites.
    Future<int> nombrePastillesSombres(Widget page) async {
      final estTiroir = page is TiroirNouveau;
      if (!estTiroir) {
        tester.view.physicalSize = const Size(800, 6000);
        tester.view.devicePixelRatio = 1.0;
        addTearDown(tester.view.resetPhysicalSize);
      }
      await tester.pumpWidget(
        MaterialApp(
          theme: ThemeData(brightness: Brightness.dark),
          home: Scaffold(
            drawer: estTiroir ? page : null,
            body: estTiroir ? const Text('corps') : page,
          ),
        ),
      );
      await tester.pump();
      if (estTiroir) {
        tester.state<ScaffoldState>(find.byType(Scaffold)).openDrawer();
        await tester.pumpAndSettle();
      }
      return tester.widgetList<Container>(find.byType(Container)).where((c) {
        final d = c.decoration;
        return d is BoxDecoration && d.color == const Color(0xFF1E4568);
      }).length;
    }

    final membre = Member('Axel Test', 'CP-AA-2526', '', DateTime(2025, 3, 2),
        anneeAdhesion: 2025);
    expect(
      await nombrePastillesSombres(
        TiroirNouveau(membre: membre, onNaviguer: (_) {}),
      ),
      12,
    );
    // Plus désengorgé 18 déc. 2026, huit entrées.
    // Média porte son icône MC, sans pastille sombre.
    expect(
      await nombrePastillesSombres(PagePlus(onNaviguer: (_) {})),
      7,
    );
  });

  test('anneau : heures couvertes et position vers heure', () {
    expect(heuresCouvertesAnneau(_creneauxTest()), 2);
    const taille = Size(238, 238);
    expect(heureDepuisPosition(const Offset(119, 22), taille), 0);
    expect(heureDepuisPosition(const Offset(216, 119), taille), 6);
    expect(heureDepuisPosition(const Offset(119, 216), taille), 12);
    expect(heureDepuisPosition(const Offset(22, 119), taille), 18);
    expect(heureDepuisPosition(const Offset(119, 119), taille), isNull);
    expect(heureDepuisPosition(const Offset(0, 0), taille), isNull);
  });

  testWidgets('anneau : il montre les heures couvertes et prend un créneau',
      (tester) async {
    var choisi;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: AnneauPriere(
            creneaux: _creneauxTest(),
            onChoisir: (heure) => choisi = heure,
          ),
        ),
      ),
    );
    expect(find.text('2 h'), findsOneWidget);
    expect(find.text('couvertes sur 24 h'), findsOneWidget);
    expect(find.text('Ton créneau'), findsOneWidget);
    final centre = tester.getCenter(find.byType(AnneauPriere));
    await tester.tapAt(centre + const Offset(0, -111));
    expect(choisi, 0);
  });

  testWidgets('chaîne : toucher une heure libre puis la prendre',
      (tester) async {
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageChainePriere(service: service)),
      ),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('2 / 24'), findsOneWidget);
    final centre = tester.getCenter(find.byType(CadranPriere));
    await tester.tapAt(centre + const Offset(0, -111));
    await tester.pump();
    expect(find.text("Je m'inscris à cette heure"), findsOneWidget);
    await tester.tap(find.text("Je m'inscris à cette heure"));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(service.mesHeures, contains(0));
    expect(tester.takeException(), isNull);
  });

  testWidgets('opportunité : aucune offre, état vide avec la loupe',
      (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageOpportunite(service: service)),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byType(EtatVide), findsOneWidget);
    expect(find.byType(IconeLoupeHorloge), findsWidgets);
    expect(
      find.textContaining('Aucune offre publiée pour le moment'),
      findsOneWidget,
    );
  });

  testWidgets('état vide : icône, ligne et action', (tester) async {
    var appele = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: EtatVide(
            icone: const Icon(Icons.mail),
            texte: 'Aucun sujet de prière envoyé.',
            actionLabel: 'Écrire un sujet de prière',
            onAction: () => appele = true,
          ),
        ),
      ),
    );
    expect(find.text('Aucun sujet de prière envoyé.'), findsOneWidget);
    await tester.tap(find.text('Écrire un sujet de prière'));
    expect(appele, isTrue);
  });

  test('mode sombre : thème sombre complet, valeurs de la maquette', () {
    final sombre = buildThemeSombre();
    expect(sombre.brightness, Brightness.dark);
    // Palette bleu doux blanc du 22 déc. 2026, sombre aligné.
    expect(sombre.scaffoldBackgroundColor, const Color(0xFF102A44));
    expect(sombre.cardTheme.color, const Color(0xFF173A5E));
    expect(sombre.colorScheme.onSurface, const Color(0xFFF2F7FD));
    expect(sombre.colorScheme.secondary, const Color(0xFF5B9BD5));
  });

  test('mode sombre : réglage persisté, clair par défaut', () {
    // Premier lancement clair, décision 18 déc. 2026.
    expect(ReglageTheme.depuisTexte(null), ThemeMode.light);
    expect(ReglageTheme.depuisTexte('inconnu'), ThemeMode.light);
    expect(ReglageTheme.depuisTexte('sombre'), ThemeMode.dark);
    expect(ReglageTheme.depuisTexte('clair'), ThemeMode.light);
    expect(ReglageTheme.versTexte(ThemeMode.dark), 'sombre');
    expect(ReglageTheme.versTexte(ThemeMode.system), 'systeme');
  });

  testWidgets('paramètres : la bascule du thème agit tout de suite',
      (tester) async {
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    expect(find.text('THÈME'), findsOneWidget);
    expect(find.text('Automatique'), findsOneWidget);
    expect(find.text('Sombre'), findsOneWidget);
    await tester.tap(find.text('Sombre'));
    await tester.pump();
    expect(reglageTheme.mode.value, ThemeMode.dark);
  });

  testWidgets('carte du verset : verset en Cinzel, référence en or, partage',
      (tester) async {
    const verset = VersetPriere(
      texte: 'Ta parole est une lampe à mes pieds.',
      reference: 'Psaume 119, 105',
    );
    await tester.pumpWidget(
      const MaterialApp(home: PageCarteVerset(verset: verset)),
    );
    expect(find.textContaining('Ta parole est une lampe'), findsOneWidget);
    expect(find.text('PSAUME 119, 105'), findsOneWidget);
    expect(find.text('Partager'), findsOneWidget);
    expect(find.text('CONNEXION PROPHÉTIQUE'), findsOneWidget);
    expect(find.text('Retour'), findsOneWidget);
  });

  testWidgets('accueil : le lien ouvre la carte du verset', (tester) async {
    const verset = VersetPriere(
      texte: 'Ta parole est une lampe à mes pieds.',
      reference: 'Psaume 119, 105',
    );
    var ouvert = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageAccueil(
            versetPriere: verset,
            onVoirCarte: () => ouvert = true,
            bandeStories: const SizedBox.shrink(),
          ),
        ),
      ),
    );
    expect(find.text('Voir la carte du verset'), findsOneWidget);
    await tester.tap(find.text('Voir la carte du verset'));
    expect(ouvert, isTrue);
  });
}
