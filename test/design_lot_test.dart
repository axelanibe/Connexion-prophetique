// Tests du lot design, base 12e72a9, 28 nov. 2026.
// Palette, icônes exactes, anneau de prière, état vide,
// mode sombre, carte du verset. Aucune donnée réelle, le
// membre de test est fictif, comme dans les autres tests.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/design_config.dart';
import 'package:connexion_prophetique/nouveau/anneau_priere.dart';
import 'package:connexion_prophetique/nouveau/etat_vide.dart';
import 'package:connexion_prophetique/nouveau/icones_exactes.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_carte_verset.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/page_opportunite.dart';
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';

class _FauxServiceT9 implements ServiceT9 {
  var _creneaux = <CreneauPriere>[
    for (var h = 0; h < 24; h++)
      CreneauPriere(heure: h, prenom: h == 8 ? 'Marie' : ''),
  ];
  CreneauPriere? _monCreneau;
  var _offres = <OffreOpportunite>[];
  var _heuresEngagees = <int>[];

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<void> chargerChaine({String? jour}) async {}

  @override
  List<CreneauPriere> get creneaux => _creneaux;

  @override
  int get couverts => _creneaux.where((c) => !c.estLibre).length;

  @override
  int get totalCreneaux => 24;

  @override
  CreneauPriere? get monCreneau => _monCreneau;

  @override
  bool get chainePasse => false;

  @override
  Future<bool> engagerCreneau(int heure, {bool deplacer = false}) async {
    _heuresEngagees.add(heure);
    _creneaux = [
      for (final c in _creneaux)
        c.heure == heure
            ? CreneauPriere(heure: heure, prenom: 'Moi', estMien: true)
            : c,
    ];
    _monCreneau = CreneauPriere(heure: heure, prenom: 'Moi', estMien: true);
    return true;
  }

  @override
  Future<bool> libererCreneau() async => true;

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
          prenom: h == 8
              ? 'Marie'
              : h == 5
                  ? 'Moi'
                  : '',
          estMien: h == 5,
        ),
    ];

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
    reglageTheme.mode.value = ThemeMode.system;
  });

  tearDown(() {
    reglageTheme.mode.value = ThemeMode.system;
  });

  test('palette : les défauts sont la palette de la maquette', () {
    final defauts = DesignConfig.defaults();
    expect(defauts.bleuNuit, const Color(0xFF0B1F3A));
    expect(defauts.or, const Color(0xFFD4A72C));
    expect(defauts.orFonce, const Color(0xFF8A6A12));
    expect(defauts.fond, const Color(0xFFF5F6FA));
    expect(PaletteNouvelle.bleuNuit, const Color(0xFF0B1F3A));
    expect(PaletteNouvelle.or, const Color(0xFFD4A72C));
    expect(PaletteNouvelle.orFonce, const Color(0xFF8A6A12));
    expect(PaletteNouvelle.papier, const Color(0xFFF5F6FA));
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
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageChainePriere(service: service)),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('1 h'), findsOneWidget);
    final centre = tester.getCenter(find.byType(AnneauPriere));
    await tester.tapAt(centre + const Offset(0, -111));
    await tester.pump();
    expect(find.text('Prendre ce créneau'), findsOneWidget);
    await tester.tap(find.text('Prendre ce créneau'));
    await tester.pumpAndSettle();
    expect(service.monCreneau?.heure, 0);
    // Maquette appliquée, 29 nov. 2026 : l'heure 0 h a sa
    // tuile, dont le sous-titre est aussi « Mon temps », le
    // bandeau seul porte la plage complète.
    expect(find.text('Mon temps : 00 h – 01 h'), findsOneWidget);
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
    expect(sombre.scaffoldBackgroundColor, const Color(0xFF0A141F));
    expect(sombre.cardTheme.color, const Color(0xFF122335));
    expect(sombre.colorScheme.onSurface, const Color(0xFFEDF1F5));
    expect(sombre.colorScheme.secondary, const Color(0xFFD4A72C));
  });

  test('mode sombre : réglage persisté, système par défaut', () {
    expect(reglageTheme.mode.value, ThemeMode.system);
    expect(ReglageTheme.depuisTexte(null), ThemeMode.system);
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
    expect(find.text('Thème'), findsOneWidget);
    expect(find.text('Système'), findsOneWidget);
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
    expect(find.text('← Prière du jour'), findsOneWidget);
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
