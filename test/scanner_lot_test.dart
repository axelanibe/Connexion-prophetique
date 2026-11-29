// Tests du lot scanner QR, 29 nov. 2026, base 372b058.
// Données de test seulement, jamais les vraies données d'Axel.
// Le test de la Comptabilité pompe la page : son chargement
// appelle deux lectures sans jeton qui répondent 401 aussitôt.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_activites_admin.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_etablissements.dart';
import 'package:connexion_prophetique/nouveau/page_scanner_presence.dart';
import 'package:connexion_prophetique/nouveau/service_assistant.dart';
import 'package:connexion_prophetique/nouveau/service_t18.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

class _FauxScanner extends FauxServiceT18 {
  FicheCampEspeces? fiche;
  Map<String, dynamic>? reponseCamp;
  Map<String, dynamic>? reponseCarte;
  String? dernierCodeCamp;
  bool? dernierTotalCamp;

  @override
  Future<FicheCampEspeces?> resoudreCampEspeces(
    String code, {
    String? evenementId,
  }) async =>
      fiche;

  @override
  Future<Map<String, dynamic>?> encaisserCampEspeces({
    required String code,
    String? evenementId,
    required bool total,
  }) async {
    dernierCodeCamp = code;
    dernierTotalCamp = total;
    return reponseCamp;
  }

  @override
  Future<Map<String, dynamic>?> encaisserCarteEspeces(
    String matricule,
  ) async =>
      reponseCarte;
}

class _FauxServiceAssistant implements ServiceAssistant {
  @override
  Future<void> envoyerSujetPriere(String sujet) async {}
}

const _ficheTest = FicheCampEspeces(
  nomComplet: 'Test Membre',
  matricule: 'CP-TEST-0001',
  badgeId: 'KP2027-0001',
  evenementId: 'evt-1',
  campNom: 'KAIROS 2027',
  versementsValides: 2,
  montantPaye: 5000,
  montantRestant: 10000,
  prochainVersementNumero: 3,
  prochainVersementMontant: 2500,
);

Future<void> _pomperAssistant(
  WidgetTester tester, {
  bool estAdmin = false,
}) async {
  await tester.pumpWidget(
    MaterialApp(
      home: Scaffold(
        body: FeuilleAssistant(
          service: _FauxServiceAssistant(),
          prenomMembre: 'Test',
          delaiReponse: Duration.zero,
          estAdmin: estAdmin,
        ),
      ),
    ),
  );
  for (var i = 0; i < 20; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

void main() {
  /// Fenêtre de téléphone, pour que les pages longues rendent
  /// comme sur l'appareil d'Axel.
  Future<void> telephone(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  testWidgets('scanner camp : fiche, reste en premier, reçu',
      (tester) async {
    final service = _FauxScanner()
      ..fiche = _ficheTest
      ..reponseCamp = {
        'reference': 'CAMP-TEST-1',
        'montant_fcfa': 10000,
        'statut': 'en_attente',
      };
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageScannerPresence(
            service: service,
            mode: ModeScanner.camp,
            evenementId: 'evt-1',
            matriculeInitial: 'CP-TEST-0001',
            solderReste: true,
            avecCamera: false,
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(find.text('Test Membre'), findsOneWidget);
    expect(find.textContaining('Reste à payer : 10 000 FCFA'),
        findsOneWidget);
    expect(find.text('Scanner camp'), findsOneWidget);
    // Le reste passe en premier depuis « Encaisser ».
    final reste = tester.getRect(find.textContaining('Encaisser le reste'));
    final versement =
        tester.getRect(find.textContaining('Encaisser le versement'));
    expect(reste.top < versement.top, isTrue);
    await tester.tap(find.textContaining('Encaisser le reste'));
    await tester.pump();
    await tester.pump();
    expect(service.dernierTotalCamp, isTrue);
    expect(find.textContaining('Versement enregistré'), findsWidgets);
    expect(find.text('Télécharger le reçu'), findsOneWidget);
  });

  testWidgets('scanner carte : encaissement 1 000 FCFA, reçu',
      (tester) async {
    final service = _FauxScanner()
      ..reponseCarte = {
        'reference': 'CARTE-TEST-1',
        'montant_fcfa': 1000,
        'statut': 'en_attente',
        'nom_complet': 'Test Membre',
      };
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageScannerPresence(
            service: service,
            mode: ModeScanner.carte,
            avecCamera: false,
          ),
        ),
      ),
    );
    await tester.pump();
    expect(find.text('Scanner carte'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'CP-TEST-0001');
    await tester.tap(find.text('Encaisser la carte · 1 000 FCFA'));
    await tester.pump();
    expect(find.textContaining('Carte enregistrée pour Test Membre'),
        findsWidgets);
    expect(find.text('Télécharger le reçu'), findsOneWidget);
  });

  testWidgets('scanner tous : choix du mode, camp puis recherche',
      (tester) async {
    final service = _FauxScanner()..fiche = _ficheTest;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageScannerPresence(
            service: service,
            avecCamera: false,
          ),
        ),
      ),
    );
    await tester.pump();
    expect(find.text('Cotisation espèces · 1 000 FCFA'), findsOneWidget);
    await tester.tap(find.text('Camp'));
    await tester.pump();
    expect(find.text('Rechercher l’inscrit'), findsOneWidget);
    expect(find.text('Scanner camp'), findsOneWidget);
  });

  testWidgets('comptabilité : gros bouton, tout valider, refuser',
      (tester) async {
    final service = FauxServiceT18()
      ..paiementsEnAttente = const [
        PaiementAdmin(
          id: 'p1',
          reference: 'CAMP-1',
          type: 'camp',
          montantFcfa: 2500,
          statut: 'en_attente',
          moyen: 'especes',
          nomMembre: 'Test Membre',
          matricule: 'CP-TEST-0001',
        ),
      ];
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageComptabiliteAdmin(service: service),
        ),
      ),
    );
    for (var i = 0; i < 6; i++) {
      await tester.pump(const Duration(seconds: 1));
    }
    expect(find.text('Scanner un QR · Paiement espèces'), findsOneWidget);
    expect(find.text('Tout valider (1)'), findsOneWidget);
    await tester.fling(
      find.byType(ListView).first,
      const Offset(0, -400),
      1000,
      warnIfMissed: false,
    );
    await tester.pump();
    expect(find.text('Refuser'), findsOneWidget);
    expect(find.text('Valider'), findsOneWidget);
  });

  testWidgets('assistant : raccourcis seulement pour un admin',
      (tester) async {
    await _pomperAssistant(tester, estAdmin: true);
    expect(find.text('Voir à valider'), findsOneWidget);
    expect(find.text('Scanner QR espèces'), findsOneWidget);
    await _pomperAssistant(tester, estAdmin: false);
    expect(find.text('Voir à valider'), findsNothing);
    expect(find.text('Scanner QR espèces'), findsNothing);
  });

  testWidgets('établissements : recherche et filtre Mon étab.',
      (tester) async {
    await telephone(tester);
    final service = FauxServiceT18();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(body: PageEtablissements(service: service)),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(find.text('Groupe Scolaire Test'), findsOneWidget);
    expect(find.text('Collège Test'), findsOneWidget);
    await tester.enterText(
      find.byType(TextField),
      'collège',
    );
    await tester.pump();
    expect(find.text('Groupe Scolaire Test'), findsNothing);
    expect(find.text('Collège Test'), findsOneWidget);
    await tester.enterText(find.byType(TextField), '');
    await tester.pump();
    await tester.tap(find.text('Mon étab.'));
    await tester.pump();
    expect(find.text('Groupe Scolaire Test'), findsOneWidget);
    expect(find.text('Collège Test'), findsNothing);
  });

  testWidgets('activités admin : liste, modifier, formulaire',
      (tester) async {
    final service = FauxServiceT18()
      ..evenements = const [
        EvenementAdmin(
          id: 'e1',
          nom: 'KAIROS 2027',
          type: 'camp',
          lieu: 'Bonoua',
          pays: 'Côte d’Ivoire',
        ),
      ];
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageActivitesAdmin(service: service),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(find.text('KAIROS 2027'), findsOneWidget);
    expect(find.text('Créer une activité'), findsOneWidget);
    await tester.tap(find.byTooltip('Modifier'));
    await tester.pump();
    await tester.pump();
    expect(find.text('Modifier'), findsWidgets);
    expect(find.text('Nom *'), findsOneWidget);
    expect(find.text('Dates (texte libre)'), findsOneWidget);
    expect(find.text('Ajouter une image'), findsOneWidget);
    await tester.fling(
      find.byType(ListView).first,
      const Offset(0, -400),
      1000,
      warnIfMissed: false,
    );
    await tester.pump();
    expect(find.text('Enregistrer'), findsOneWidget);
  });

  testWidgets('activités admin : création, nom obligatoire',
      (tester) async {
    final service = FauxServiceT18()..evenements = const [];
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageActivitesAdmin(service: service),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    await tester.tap(find.text('Créer une activité'));
    await tester.pump();
    await tester.pump();
    expect(find.text('Créer une activité'), findsWidgets);
    expect(find.text('Début : choisir'), findsOneWidget);
    expect(find.text('Fin : choisir'), findsOneWidget);
    await tester.fling(
      find.byType(ListView).first,
      const Offset(0, -400),
      1000,
      warnIfMissed: false,
    );
    await tester.pump();
    await tester.tap(find.text('Enregistrer'));
    await tester.pump();
    expect(find.text('Indiquez le nom de l’activité.'), findsOneWidget);
  });
}
