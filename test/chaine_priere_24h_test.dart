// Tests de la chaîne de prière 24 h, d'après la maquette
// validée par Axel, 6 déc. 2026 : modèles multi-veilleurs,
// veilles, export WhatsApp, cadran tactile, page à trois
// onglets, vue administrateur. Le membre de test est fictif,
// jamais un vrai membre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:share_plus_platform_interface/share_plus_platform_interface.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/cadran_priere.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

List<CreneauPriere> _chaineExemple() => [
      for (var h = 0; h < 24; h++)
        CreneauPriere(
          heure: h,
          veilleurs: h == 8
              ? const [
                  VeilleurChaine(nom: 'KOFFI Marie'),
                  VeilleurChaine(nom: 'ANIBE Axel', mien: true),
                ]
              : h == 21
                  ? const [VeilleurChaine(nom: 'DIALLO Awa')]
                  : const [],
        ),
    ];

class _FauxServiceChaine implements ServiceT9 {
  var _creneaux = _chaineExemple();
  var _requetes = <RequeteChaine>[];
  var _admin = false;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);

  @override
  Future<void> chargerMembre() async {}

  @override
  Member? get membre => Member(
        'Axel Test',
        'CP-AA-2526',
        '',
        DateTime(2025, 3, 2),
        fonction: 'Membre',
      );

  @override
  String get paysResidence => 'Côte d’Ivoire';

  @override
  Future<void> chargerChaine({String? jour}) async {}

  @override
  String get jourChaine => '2026-12-06';

  @override
  String get aujourdHui => '2026-12-06';

  @override
  List<CreneauPriere> get creneaux => _creneaux;

  @override
  List<VeilleChaine> get veilles => veillesChaine;

  @override
  bool get veillesAConfirmer => true;

  @override
  int get couverts => heuresCouvertesChaine(_creneaux);

  @override
  int get totalCreneaux => 24;

  @override
  List<int> get mesHeures => mesHeuresChaine(_creneaux);

  @override
  bool get chainePasse => false;

  @override
  bool get chaineEstAdmin => _admin;

  @override
  Future<bool> engagerCreneau(int heure) async {
    _creneaux = [
      for (final c in _creneaux)
        c.heure == heure
            ? CreneauPriere(
                heure: heure,
                veilleurs: [
                  ...c.veilleurs,
                  const VeilleurChaine(nom: 'Axel Test', mien: true),
                ],
              )
            : c,
    ];
    return true;
  }

  @override
  Future<bool> libererCreneau(int heure) async {
    _creneaux = [
      for (final c in _creneaux)
        c.heure == heure
            ? CreneauPriere(
                heure: heure,
                veilleurs: [for (final v in c.veilleurs) if (!v.mien) v],
              )
            : c,
    ];
    return true;
  }

  @override
  Future<void> chargerRequetes() async {}

  @override
  List<RequeteChaine> get requetes => _requetes;

  @override
  Future<bool> publierRequete(String sujet, int heure) async {
    _requetes = [
      RequeteChaine(
        id: 'r1',
        nom: 'Axel Test',
        sujet: sujet,
        heure: heure,
        mienne: true,
      ),
      ..._requetes,
    ];
    return true;
  }

  @override
  Future<bool> supprimerRequete(String id) async {
    _requetes = [for (final r in _requetes) if (r.id != id) r];
    return true;
  }

  @override
  Future<bool> reinitialiserChaine() async {
    _creneaux = [for (var h = 0; h < 24; h++) CreneauPriere(heure: h)];
    _requetes = [];
    return true;
  }
}

/// Partage simulé qui enregistre le texte reçu, pour vérifier
/// que le bouton passe par la feuille de partage du téléphone.
class _PartageEnregistre extends SharePlatform {
  String? texte;

  @override
  Future<ShareResult> share(ShareParams params) async {
    texte = params.text;
    return const ShareResult('', ShareResultStatus.success);
  }
}

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('modèles : plusieurs veilleurs par heure, noms complets', () {
    final chaine = _chaineExemple();
    expect(chaine.length, 24);
    expect(chaine[8].veilleurs.map((v) => v.nom).toList(),
        ['KOFFI Marie', 'ANIBE Axel']);
    expect(chaine[8].estMien, isTrue);
    expect(chaine[21].estMien, isFalse);
    expect(chaine[9].estLibre, isTrue);
    expect(heuresCouvertesChaine(chaine), 2);
    expect(mesHeuresChaine(chaine), [8]);
  });

  test('modèles : lecture JSON du serveur', () {
    final creneau = CreneauPriere.depuisJson({
      'heure': 8,
      'veilleurs': [
        {'nom': 'KOFFI Marie', 'mien': false},
        {'nom': 'ANIBE Axel', 'mien': true},
      ],
    });
    expect(creneau.heure, 8);
    expect(creneau.nombreVeilleurs, 2);
    expect(creneau.estMien, isTrue);
    final requete = RequeteChaine.depuisJson({
      'id': 'r1',
      'nom': 'KOFFI Marie',
      'sujet': 'Prier pour ma famille',
      'heure': 8,
      'cree_le': '2026-12-06T10:00:00Z',
      'mienne': false,
    });
    expect(requete.nom, 'KOFFI Marie');
    expect(requete.sujet, 'Prier pour ma famille');
    expect(requete.heure, 8);
  });

  test('veilles : 8 veilles de 3 heures, à confirmer', () {
    expect(veillesChaine.length, 8);
    expect(veillesChaineAConfirmer, isTrue);
    expect(veillesChaine.map((v) => v.debut).toList(),
        [0, 3, 6, 9, 12, 15, 18, 21]);
    expect(veilleChaineDeHeure(0).nom, 'Minuit');
    expect(veilleChaineDeHeure(8).nom, 'Aube Prophétique');
    expect(veilleChaineDeHeure(23).nom, 'Nuit');
    expect(libelleCreneauCourt(8), '8h à 9h');
    expect(libelleCreneauCourt(23), '23h à 0h');
  });

  test('export WhatsApp : vide, puis veilles et veilleurs', () {
    expect(
      texteExportWhatsAppChaine([
        for (var h = 0; h < 24; h++) CreneauPriere(heure: h),
      ]),
      'CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE\n'
      'Couverture, 0 heures sur 24, soit 0 pour cent.\n'
      '\n'
      'Aucune inscription pour le moment. Choisissez votre heure et rejoignez la chaîne.\n'
      '\n'
      'Rejoindre la chaîne : https://connexionprophetique.com',
    );
    expect(
      texteExportWhatsAppChaine(_chaineExemple()),
      'CHAÎNE DE PRIÈRE 24H, CONNEXION PROPHÉTIQUE\n'
      'Couverture, 2 heures sur 24, soit 8 pour cent.\n'
      '\n'
      'Veille de Aube Prophétique (06h à 09h)\n'
      '  08h à 09h, KOFFI Marie, ANIBE Axel\n'
      'Veille de Nuit (21h à 00h)\n'
      '  21h à 22h, DIALLO Awa\n'
      '\n'
      'Rejoindre la chaîne : https://connexionprophetique.com',
    );
    expect(
      texteExportWhatsAppChaine(_chaineExemple()),
      contains('https://connexionprophetique.com'),
    );
  });

  test('cadran : heures couvertes et position vers heure', () {
    expect(heuresCouvertesCadran(_chaineExemple()), 2);
    const taille = Size(320, 320);
    expect(heureDepuisPositionCadran(const Offset(160, 30), taille), 0);
    expect(heureDepuisPositionCadran(const Offset(290, 160), taille), 6);
    expect(heureDepuisPositionCadran(const Offset(160, 290), taille), 12);
    expect(heureDepuisPositionCadran(const Offset(30, 160), taille), 18);
    expect(heureDepuisPositionCadran(const Offset(160, 160), taille), isNull);
    expect(heureDepuisPositionCadran(const Offset(0, 0), taille), isNull);
  });

  testWidgets('cadran : toucher en haut choisit 0 h', (tester) async {
    var choisi;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: CadranPriere(
            creneaux: _chaineExemple(),
            maintenant: DateTime(2026, 12, 6, 10, 30),
            onChoisir: (heure) => choisi = heure,
          ),
        ),
      ),
    );
    final centre = tester.getCenter(find.byType(CadranPriere));
    await tester.tapAt(centre + const Offset(0, -130));
    expect(choisi, 0);
    expect(tester.takeException(), isNull);
  });

  testWidgets('page : mur vide, dépôt, cadran dédié et soutien',
      (tester) async {
    final service = _FauxServiceChaine();
    final heureRequete = DateTime.now().hour;
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageChainePriere(service: service))),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('2 / 24'), findsOneWidget);
    await tester.tap(find.text('Requêtes'));
    await tester.pump();
    expect(find.text('Aucune requête publiée pour le moment.'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'Prier pour mon fils');
    await tester.tap(find.text('Publier sur le mur'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Prier pour mon fils'), findsOneWidget);
    await tester.ensureVisible(find.text('Voir le cadran dédié'));
    await tester.pump();
    await tester.tap(find.text('Voir le cadran dédié'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Je soutiens en prière'), findsOneWidget);
    await tester.tap(find.text('Je soutiens en prière'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(service.mesHeures, contains(heureRequete));
    expect(tester.takeException(), isNull);
  });

  testWidgets('page : partage, feuille système et lien', (tester) async {
    final service = _FauxServiceChaine();
    final partagePrecedent = SharePlatform.instance;
    final fauxPartage = _PartageEnregistre();
    SharePlatform.instance = fauxPartage;
    try {
      await tester.pumpWidget(
        MaterialApp(home: Scaffold(body: PageChainePriere(service: service))),
      );
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 100));
      expect(find.text('Partager le programme'), findsOneWidget);
      expect(find.text('Partager le programme sur WhatsApp'), findsNothing);
      await tester.ensureVisible(find.text('Partager le programme'));
      await tester.pump();
      await tester.tap(find.text('Partager le programme'));
      await tester.pump();
      expect(
        fauxPartage.texte,
        contains('https://connexionprophetique.com'),
      );
      expect(tester.takeException(), isNull);
    } finally {
      SharePlatform.instance = partagePrecedent;
    }
  });

  testWidgets('page : carte du membre, mes heures, pas de vue admin',
      (tester) async {
    final service = _FauxServiceChaine();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageChainePriere(service: service))),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    await tester.tap(find.text('Ma carte'));
    await tester.pump();
    expect(find.text('Axel Test'), findsWidgets);
    expect(find.text('CP-AA-2526'), findsOneWidget);
    expect(find.text('08 h – 09 h, Veille de Aube Prophétique'), findsOneWidget);
    expect(find.text('Administration'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('page : vue administrateur et réinitialisation',
      (tester) async {
    final service = _FauxServiceChaine().._admin = true;
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageChainePriere(service: service))),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    await tester.tap(find.text('Ma carte'));
    await tester.pump();
    expect(find.text('Administration'), findsOneWidget);
    expect(find.text('Réinitialiser la chaîne'), findsNothing);
    await tester.ensureVisible(find.text('Afficher la vue administrateur'));
    await tester.pump();
    await tester.tap(find.text('Afficher la vue administrateur'));
    await tester.pump();
    expect(find.text('Réinitialiser la chaîne'), findsOneWidget);
    await tester.ensureVisible(find.text('Réinitialiser la chaîne'));
    await tester.pump();
    await tester.tap(find.text('Réinitialiser la chaîne'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Confirmer la réinitialisation'), findsOneWidget);
    await tester.tap(find.text('Oui, tout effacer'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(service.couverts, 0);
    expect(service.requetes, isEmpty);
    expect(find.text('La chaîne a été réinitialisée.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
