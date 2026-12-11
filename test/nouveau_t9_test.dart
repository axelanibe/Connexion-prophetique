// Tests de la tranche T9, pages nouvelles et retenues,
// 26 nov. 2026. Le membre ci-dessous est un membre de test,
// jamais un vrai membre : matricule CP-AA-2526, Bureau
// national, Membre depuis 2025. Les offres, les demandes et
// les badges sont des exemples signalés comme tels.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'faux_compta.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_encadrement.dart';
import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_abonnement.dart';
import 'package:connexion_prophetique/nouveau/page_chaine_priere.dart';
import 'package:connexion_prophetique/nouveau/page_croissance.dart';
import 'package:connexion_prophetique/nouveau/page_documents.dart';
import 'package:connexion_prophetique/nouveau/page_fonctions.dart';
import 'package:connexion_prophetique/nouveau/page_opportunite.dart';
import 'package:connexion_prophetique/nouveau/page_espace_structure_nouveau.dart';
import 'package:connexion_prophetique/nouveau/page_structure.dart';
import 'package:connexion_prophetique/nouveau/page_encadrement.dart';
import 'package:connexion_prophetique/nouveau/service_encadrement.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

Member _membreTest() => Member(
      'Axel Test',
      'CP-AA-2526',
      '',
      DateTime(2025, 3, 2),
      fonction: 'Membre',
    );

class _FauxServiceT9 implements ServiceT9 {
  var _creneaux = <CreneauPriere>[
    for (var h = 0; h < 24; h++)
      CreneauPriere(
        heure: h,
        veilleurs: h == 8
            ? const [VeilleurChaine(nom: 'Marie')]
            : const [],
      ),
  ];
  var _requetes = <RequeteChaine>[];
  var _demandes = <DemandeSuivi>[
    const DemandeSuivi(
      id: 'd1',
      texte: 'Prier pour ma famille',
      statut: 'en_cours',
      noteSuivi: 'Prise en charge par le Bureau.',
    ),
  ];
  var _fonction = 'Membre';
  var _abonnementDemande = false;
  final _joursLus = <int>{1, 2, 3, 4, 5, 6, 7};

  @override
  Future<void> chargerMembre() async {}

  @override
  Member? get membre => _membreTest();

  @override
  String get paysResidence => 'Côte d’Ivoire';

  @override
  Future<void> chargerChaine({String? jour}) async {}

  @override
  String get jourChaine => '2026-11-26';

  @override
  String get aujourdHui => '2026-11-26';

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
  bool get chaineEstAdmin => false;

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
                veilleurs: [
                  for (final v in c.veilleurs)
                    if (!v.mien) v,
                ],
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
    _creneaux = [
      for (var h = 0; h < 24; h++) CreneauPriere(heure: h),
    ];
    _requetes = [];
    return true;
  }

  @override
  Future<void> chargerSuivi() async {}

  @override
  List<DemandeSuivi> get demandes => _demandes;

  @override
  ParrainageSuivi? get monParrain =>
      const ParrainageSuivi(nom: 'Parrain Exemple', statut: 'actif');

  @override
  List<ParrainageSuivi> get filleuls => const [
        ParrainageSuivi(nom: 'Filleul Exemple', statut: 'actif'),
      ];

  @override
  Future<bool> envoyerDemande(String texte) async {
    _demandes = [
      DemandeSuivi(id: 'd2', texte: texte, statut: 'en_attente', noteSuivi: ''),
      ..._demandes,
    ];
    return true;
  }

  @override
  Future<void> chargerOpportunites() async {}

  @override
  List<OffreOpportunite> get offres => const [
        OffreOpportunite(
          id: 'o1',
          titre: 'Offre exemple',
          type: 'Emploi',
          pays: 'Côte d’Ivoire',
          organisme: 'Structure exemple',
          ville: 'Abidjan',
        ),
        OffreOpportunite(
          id: 'o2',
          titre: 'Formation exemple',
          type: 'Formation',
          pays: 'Côte d’Ivoire',
        ),
      ];

  @override
  Future<void> chargerDocuments() async {}

  @override
  List<AttestationMembre> get attestations => const [
        AttestationMembre(id: 'a1', type: 'Attestation', reference: 'ATT-1'),
      ];

  @override
  List<DocumentStructure> get documents => const [
        DocumentStructure(id: 'doc1', titre: 'Document exemple'),
      ];

  @override
  Future<List<int>?> telechargerAttestation(String id) async => [1, 2, 3];

  @override
  Future<void> chargerCroissance() async {}

  @override
  Set<int> get joursLus => _joursLus;

  @override
  int get jourPlanAujourdhui => 8;

  @override
  List<(String, int)> get chapitresAujourdHui => const [('Genèse', 8)];

  @override
  Future<void> basculerJour(int jour) async {
    _joursLus.add(jour);
  }

  @override
  Future<bool> changerFonction(String fonction) async {
    _fonction = fonction;
    return true;
  }

  String get fonctionChoisie => _fonction;

  // Correctif global, 27 nov. 2026 : une nomination active,
  // pour la page Mes fonctions.
  @override
  Future<void> chargerMesNominations() async {}

  @override
  List<NominationAdmin> get mesNominations => const [
        NominationAdmin(
          id: 'n1',
          membreId: 'm1',
          nomComplet: 'Axel Test',
          matricule: 'CP-AA-2526',
          fonctionCode: 'chantre',
          fonctionLibelle: 'Chantre',
          portee: 'etablissement',
          etablissementNom: 'ISPAM',
        ),
      ];

  @override
  Future<void> chargerAbonnement() async {}

  @override
  AbonnementEtat get abonnement => const AbonnementEtat(statut: 'Aucun');

  @override
  Future<bool> demanderAbonnement() async {
    _abonnementDemande = true;
    return true;
  }

  bool get abonnementDemande => _abonnementDemande;

  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions => [
        InscriptionBadge(
          evenementId: 'camp1',
          nom: 'Camp National Kairos',
          estKairos: true,
          passVisible: true,
          dateDebut: DateTime(2027, 8, 22),
          dateFin: DateTime(2027, 8, 28),
          lieu: 'Bonoua',
          tarifFcfa: 15000,
        ),
      ];

  @override
  Future<void> chargerStructure() async {}

  @override
  List<MembreBureau> get bureau => const [
        MembreBureau(nom: 'Président Exemple', fonction: 'Président'),
        MembreBureau(nom: 'Secrétaire Exemple', fonction: 'Secrétaire'),
      ];

  @override
  List<EnfantLie> get enfants => const [
        EnfantLie(
          id: 'e1',
          nom: 'Enfant Exemple',
          matricule: 'CP-EE-2526',
          statut: 'valide',
        ),
      ];

  @override
  List<EnfantLie> get liens => const [];

  @override
  Future<List<EnfantLie>> chercherEnfant(String saisie) async => const [];

  @override
  Future<bool> demanderLien(String enfantMembreId) async => true;

  @override
  Future<bool> retirerLien(String lienId) async => true;

  @override
  Future<void> chargerEspaceStructure() async {}

  @override
  bool get accesAdmin => true;

  @override
  List<DemandeSuivi> get demandesBureau => const [
        DemandeSuivi(
          id: 'db1',
          texte: 'Demande exemple',
          statut: 'en_attente',
          noteSuivi: '',
        ),
      ];

  @override
  List<EnfantLie> get liensEnAttente => const [];
}

/// Faux service d'encadrement, sans responsable, sans jeune
/// et sans accès structure : seuls les onglets Jeune et
/// Prières s'affichent.
class _FauxServiceEncadrement implements ServiceEncadrement {
  @override
  Future<void> chargerEncadrement() async {}

  @override
  ResponsableEncadrement? get monResponsable => null;

  @override
  List<JeuneEncadre> get mesJeunes => const [];

  @override
  bool get demandeEnCours => false;

  @override
  Future<bool> demanderResponsable() async => true;

  @override
  Future<void> chargerAdmin() async {}

  @override
  bool get accesAdmin => false;

  @override
  List<MembreEncadrement> get membres => const [];

  @override
  Future<bool> affecterResponsable(
          String jeuneId, String responsableId) async =>
      true;

  @override
  Future<bool> noterContact(String affectationId, String note) async => true;

  @override
  Future<List<CandidatResponsable>> chercherResponsable(
          String saisie) async =>
      const [];
}

void main() {
  test('libellé de créneau et statut de demande', () {
    expect(libelleCreneau(8), '08 h – 09 h');
    expect(libelleStatutDemande('en_cours'), 'En cours');
    expect(libelleStatutDemande(''), 'À confirmer');
  });

  test('abonnement actif', () {
    final actif = AbonnementEtat(
      statut: 'Actif',
      dateFin: DateTime.now().add(const Duration(days: 30)),
    );
    expect(actif.estActif, isTrue);
    expect(AbonnementEtat.montantAnnuel, 100000);
  });

  testWidgets('chaîne de prière 24 h, cadran, inscription et mur', (tester) async {
    tester.view.physicalSize = const Size(390, 3000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageChainePriere(service: service))),
    );
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('1 / 24'), findsOneWidget);
    expect(find.text('heures couvertes'), findsOneWidget);
    expect(find.text('Les 8 veilles'), findsOneWidget);
    expect(find.text('À confirmer'), findsOneWidget);
    await tester.tap(find.text('08h'));
    await tester.pump();
    expect(find.text('8h à 9h'), findsOneWidget);
    expect(find.text('Marie'), findsOneWidget);
    await tester.tap(find.text("Je m'inscris à cette heure"));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(service.mesHeures, contains(8));
    await tester.tap(find.text('Requêtes'));
    await tester.pump();
    expect(find.text('Aucune requête publiée pour le moment.'), findsOneWidget);
    await tester.enterText(
      find.byType(TextField),
      'Prier pour ma famille',
    );
    await tester.tap(find.text('Publier sur le mur'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(find.text('Prier pour ma famille'), findsOneWidget);
    expect(find.text('Axel Test'), findsWidgets);
    await tester.tap(find.text('Ma carte'));
    await tester.pump();
    expect(find.text('Axel Test'), findsWidgets);
    expect(find.text('CP-AA-2526'), findsOneWidget);
    expect(find.text('08 h – 09 h, Veille de Aube Prophétique'), findsOneWidget);
    expect(find.text('Administration'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('suivi, demandes, parrain et envoi', (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: PageEncadrement(
      service: service,
      encadrement: _FauxServiceEncadrement(),
      onContacter: (_, __) async {},
    ))));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Prières'));
    await tester.pumpAndSettle();
    expect(find.text('Filiation spirituelle'), findsOneWidget);
    expect(find.text('Mon parrain'), findsOneWidget);
    expect(find.text('Mes filleuls'), findsOneWidget);
    expect(find.text('1 membre suivi'), findsOneWidget);
    expect(find.text('Prier pour ma famille'), findsOneWidget);
    expect(find.text('En cours'), findsOneWidget);
    expect(find.text("Reçue par l'intercession"), findsOneWidget);
    expect(find.text('Parrain Exemple'), findsOneWidget);
    expect(find.text('Nouvelle demande de prière'), findsOneWidget);
    expect(find.text('MES DEMANDES DE PRIÈRE'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'Nouvelle demande exemple');
    await tester.tap(find.text('Envoyer'));
    await tester.pumpAndSettle();
    expect(find.text('Nouvelle demande exemple'), findsOneWidget);
  });

  testWidgets('suivi, en anglais, filiation et demandes traduites',
      (tester) async {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    final service = _FauxServiceT9();
    await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: PageEncadrement(
      service: service,
      encadrement: _FauxServiceEncadrement(),
      onContacter: (_, __) async {},
    ))));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Prayers'));
    await tester.pumpAndSettle();
    expect(find.text('Spiritual filiation'), findsOneWidget);
    expect(find.text('My mentor'), findsOneWidget);
    expect(find.text('My mentees'), findsOneWidget);
    expect(find.text('1 member followed'), findsOneWidget);
    expect(find.text('New prayer request'), findsOneWidget);
    expect(find.text('MY PRAYER REQUESTS'), findsOneWidget);
    expect(find.text('Received by the intercession'), findsOneWidget);
  });

  testWidgets('opportunité, filtres pays et type', (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageOpportunite(service: service))),
    );
    await tester.pumpAndSettle();
    expect(find.text('Offre exemple'), findsOneWidget);
    expect(find.text('Mon pays (Côte d’Ivoire)'), findsOneWidget);
    expect(find.text('Formation exemple'), findsOneWidget);
  });

  testWidgets('documents, carte, attestation et document', (tester) async {
    final service = _FauxServiceT9();
    var carteVue = false;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageDocuments(
            service: service,
            onVoirCarte: () => carteVue = true,
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    // 8 déc. 2026 : les trois sections vivent dans trois
    // onglets, Carte, Attestations, Documents, comme Camp.
    // Seul l'onglet actif est construit, on navigue.
    expect(find.text('Carte de membre'), findsOneWidget);
    await tester.tap(find.text('Carte de membre'));
    expect(carteVue, isTrue);
    await tester.tap(find.text('Attestations'));
    await tester.pumpAndSettle();
    expect(find.text('Attestation'), findsOneWidget);
    await tester.tap(find.text('Documents'));
    await tester.pumpAndSettle();
    expect(find.text('Document exemple'), findsOneWidget);
  });

  testWidgets('croissance, progression et badges', (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageCroissance(service: service))),
    );
    await tester.pumpAndSettle();
    expect(find.textContaining('7 jours lus sur 365'), findsOneWidget);
    expect(find.text('Genèse 8'), findsOneWidget);
    expect(find.text('7 jours'), findsOneWidget);
    await tester.tap(find.text('Marquer lu'));
    await tester.pumpAndSettle();
    expect(service.joursLus.contains(8), isTrue);
  });

/// Bible de test pour la liste des 365 jours, 10 déc. 2026 :
/// même modèle que chatbox_intelligent_test, la vraie Bible
/// de 8 Mo ne se charge pas dans un test d'écran, son futur
/// reste bloqué dans la zone fictive. 66 livres de 3 chapitres,
/// soit 198 chapitres : les jours 1 à 198 ont un chapitre.
String _bibleTestJson() {
  const noms = [
    'Genèse', 'Exode', 'Lévitique', 'Nombres', 'Deutéronome',
    'Josué', 'Juges', 'Ruth', '1 Samuel', '2 Samuel',
    '1 Rois', '2 Rois', '1 Chroniques', '2 Chroniques', 'Esdras',
    'Néhémie', 'Esther', 'Job', 'Psaumes', 'Proverbes',
    'Ecclésiaste', 'Cantique des cantiques', 'Ésaïe', 'Jérémie', 'Lamentations',
    'Ézéchiel', 'Daniel', 'Osée', 'Joël', 'Amos',
    'Abdias', 'Jonas', 'Michée', 'Nahum', 'Habacuc',
    'Sophonie', 'Aggée', 'Zacharie', 'Malachie', 'Matthieu',
    'Marc', 'Luc', 'Jean', 'Actes', 'Romains',
    '1 Corinthiens', '2 Corinthiens', 'Galates', 'Éphésiens', 'Philippiens',
    'Colossiens', '1 Thessaloniciens', '2 Thessaloniciens', '1 Timothée', '2 Timothée',
    'Tite', 'Philémon', 'Hébreux', 'Jacques', '1 Pierre',
    '2 Pierre', '1 Jean', '2 Jean', '3 Jean', 'Jude',
    'Apocalypse',
  ];
  final books = <Map<String, dynamic>>[];
  for (var i = 0; i < 66; i++) {
    final chapters = List.generate(
      3,
      (c) => List.generate(1, (v) => 'Parole de ${noms[i]} ${c + 1}:${v + 1}.'),
    );
    books.add({'name': noms[i], 'chapters': chapters});
  }
  return jsonEncode({'fr': {'books': books}, 'en': {'books': books}});
}

Future<void> _installerBibleTest() async {
  TestWidgetsFlutterBinding.ensureInitialized();
  BibleService.instance.resetForTest();
  rootBundle.evict('assets/bible.json');
  TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      .setMockMessageHandler('flutter/assets', (ByteData? message) async {
    if (message == null) return null;
    final cle = utf8.decode(message.buffer.asUint8List());
    if (cle == 'assets/bible.json') {
      return ByteData.sublistView(utf8.encode(_bibleTestJson()));
    }
    final reel = File('build/unit_test_assets/$cle');
    if (reel.existsSync()) {
      return ByteData.sublistView(reel.readAsBytesSync());
    }
    return null;
  });
  await BibleService.instance.load();
}

  testWidgets('croissance, but du plan et liste des 365 jours',
      (tester) async {
    await _installerBibleTest();
    final service = _FauxServiceT9();
    (int, int)? chapitreOuvert;
    await tester.pumpWidget(
      MaterialApp(
          home: Scaffold(
              body: PageCroissance(
        service: service,
        onOuvrirChapitre: (livre, chapitre) =>
            chapitreOuvert = (livre, chapitre),
      ))),
    );
    await tester.pumpAndSettle();
    expect(
        find.text('Toute la Bible en 1 an, quelques chapitres par jour.'),
        findsOneWidget);
    expect(find.text('Voir les 365 jours'), findsOneWidget);
    await tester.tap(find.text('Voir les 365 jours'));
    await tester.pumpAndSettle();
    expect(find.text('Parcours Bible 1 an'), findsOneWidget);
    expect(find.text("Jour 8 · Aujourd'hui"), findsOneWidget);
    await tester.tap(find.text("Jour 8 · Aujourd'hui"));
    await tester.pumpAndSettle();
    expect(chapitreOuvert, isNotNull);
    expect(find.text('Voir les 365 jours'), findsOneWidget);
  });

  testWidgets('fonctions, responsabilités affectées', (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageFonctions(service: service))),
    );
    await tester.pumpAndSettle();
    expect(find.text('Membre'), findsWidgets);
    expect(find.text('Mes responsabilités'), findsOneWidget);
    expect(find.text('Chantre'), findsOneWidget);
    expect(find.text('ISPAM'), findsOneWidget);
  });

  testWidgets('abonnement, demande à 100 000 FCFA', (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageAbonnement(service: service))),
    );
    await tester.pumpAndSettle();
    expect(find.text('Abonnement Plateforme'), findsOneWidget);
    expect(find.text('100 000 FCFA par an, pour les établissements'),
        findsOneWidget);
    await tester.tap(find.text('S’abonner : 100 000 FCFA par an'));
    await tester.pumpAndSettle();
    expect(service.abonnementDemande, isTrue);
  });

  test('badge kairos, date de fin et tarif lus du serveur', () {
    final inscription = InscriptionBadge.depuisJson({
      'evenement_id': 'camp1',
      'nom': 'Camp National Kairos',
      'date_debut': '2027-08-22T00:00:00.000Z',
      'date_fin': '2027-08-28T00:00:00.000Z',
      'lieu': 'Bonoua',
      'tarif_fcfa': 15000,
      'est_kairos': true,
      'pass_visible': true,
    });
    expect(inscription.dateDebut, DateTime.utc(2027, 8, 22));
    expect(inscription.dateFin, DateTime.utc(2027, 8, 28));
    expect(inscription.lieu, 'Bonoua');
    expect(inscription.tarifFcfa, 15000);
  });

  testWidgets('structure, bureau et liaison parents et enfants',
      (tester) async {
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(home: Scaffold(body: PageStructure(service: service))),
    );
    await tester.pumpAndSettle();
    expect(find.text('Président Exemple'), findsOneWidget);
    await tester.tap(find.text('Liaison'));
    await tester.pumpAndSettle();
    expect(find.text('Enfant Exemple'), findsOneWidget);
    // Point 11, salve 28 nov. 2026 : le titre de section suit
    // l'onglet, Liaison, onglet et titre confondus.
    expect(find.text('Liaison'), findsWidgets);
    await tester.tap(find.text('Le Bureau'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Voir tout le Bureau'));
    await tester.pumpAndSettle();
    expect(find.text('Le Bureau'), findsWidgets);
    expect(find.text('Secrétaire Exemple'), findsOneWidget);
  });

  testWidgets('espace structure, Tableau de Bord en première vue',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    final service = _FauxServiceT9();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageEspaceStructureNouveau(
            service: service,
            serviceCompta: FauxServiceCompta(),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    // Maquette validée, 5 déc. 2026 : le Tableau de Bord
    // remplace les demandes à suivre, qui ne sont plus ici.
    expect(find.text('Tableau de Bord'), findsWidgets);
    expect(find.text('Solde de la structure'), findsOneWidget);
    expect(find.text('Demandes de prière à suivre'), findsNothing);
    expect(find.text('Demande exemple'), findsNothing);
  });

  testWidgets('structure en sombre : cartes et titres lisibles',
      (tester) async {
    // Photos du 5 déc. 2026 : cartes blanches au texte clair
    // invisible, titres bleu nuit invisibles sur fond sombre,
    // lien Voir tout le Bureau invisible. En sombre, aucune
    // carte blanche, aucun texte bleu nuit en dur.
    void verifierSombre() {
      expect(find.byType(Card), findsWidgets);
      for (final carte in tester.widgetList<Card>(find.byType(Card))) {
        expect(carte.color, PaletteNouvelle.carteSombre);
      }
      for (final texte in tester.widgetList<Text>(find.byType(Text))) {
        expect(texte.style?.color, isNot(PaletteNouvelle.bleuNuit));
      }
    }

    await tester.pumpWidget(
      MaterialApp(
        home: Theme(
          data: buildThemeSombre(),
          child: Scaffold(
            body: PageStructure(
              service: _FauxServiceT9(),
              serviceT18: FauxServiceT18(),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    verifierSombre();
    // TextButton.icon construit _TextButtonWithIcon, sous-classe
    // privée : byType(TextButton) ne le voit pas, prédicat is.
    final bouton = tester.widget<TextButton>(
      find.ancestor(
        of: find.text('Voir tout le Bureau'),
        matching: find.byWidgetPredicate((w) => w is TextButton),
      ),
    );
    expect(
      bouton.style?.foregroundColor?.resolve({}),
      PaletteNouvelle.or,
    );
    await tester.tap(find.text('Établissements').first);
    await tester.pumpAndSettle();
    verifierSombre();
    await tester.tap(find.text('Liaison').first);
    await tester.pumpAndSettle();
    verifierSombre();
  });
}
