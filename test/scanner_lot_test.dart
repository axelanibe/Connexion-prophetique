// Tests du lot scanner QR, 29 nov. 2026, repris sur b8f783a.
// Hors portée ici, non repris : raccourci Scanner dans
// l'Assistant, et écran Activités admin.
// Données de test seulement, jamais les vraies données d'Axel.
// Le test de la Comptabilité pompe la page : son chargement
// appelle deux lectures sans jeton qui répondent 401 aussitôt.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_t18.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/page_etablissements.dart';
import 'package:connexion_prophetique/nouveau/page_scanner_presence.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

class _FauxScanner extends FauxServiceT18 {
  FicheCampEspeces? fiche;
  Map<String, dynamic>? reponseCamp;
  Map<String, dynamic>? reponseCarte;
  String? dernierCodeCamp;
  bool? dernierTotalCamp;
  String? dernierCodeResolu;
  String? dernierMatriculeCarte;

  @override
  Future<FicheCampEspeces?> resoudreCampEspeces(
    String code, {
    String? evenementId,
  }) async {
    dernierCodeResolu = code;
    return fiche;
  }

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
  ) async {
    dernierMatriculeCarte = matricule;
    return reponseCarte;
  }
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
    await telephone(tester);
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
    // Fiche camp, maquette 1er déc. 2026 : 4 lignes clé-valeur,
    // montants en « F ».
    expect(find.text('Inscrit'), findsOneWidget);
    expect(find.text('Badge'), findsOneWidget);
    expect(find.text('Payé'), findsOneWidget);
    expect(find.text('Reste à payer'), findsOneWidget);
    expect(find.text('5 000 F'), findsOneWidget);
    expect(find.text('10 000 F'), findsOneWidget);
    expect(find.text('Scanner QR'), findsOneWidget);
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
    expect(
      find.text('Reçu de caisse disponible après validation.'),
      findsOneWidget,
    );
    // Le reçu est en bas de la liste, il faut défiler.
    final liste = find.byType(ListView).first;
    for (var i = 0; i < 10; i++) {
      if (find.text('Télécharger le reçu').evaluate().isNotEmpty) break;
      await tester.drag(liste, const Offset(0, -300));
      await tester.pump();
    }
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
    await telephone(tester);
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
    expect(find.text('Scanner QR'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'CP-TEST-0001');
    await tester.tap(find.text('Encaisser la carte physique · 1 000 FCFA'));
    await tester.pump();
    expect(
      find.text('Carte physique enregistrée, 1 000 FCFA, en attente de validation.'),
      findsOneWidget,
    );
    expect(find.text('Télécharger le reçu'), findsOneWidget);
  });

  testWidgets('scanner tous : choix du mode, camp puis recherche',
      (tester) async {
    final service = _FauxScanner()..fiche = _ficheTest;
    await telephone(tester);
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
    expect(find.text('Scanner QR'), findsOneWidget);
    expect(find.text('Cotisation espèces · 1 000 FCFA'), findsOneWidget);
    // Viseur sans caméra : le texte fixe de la maquette.
    expect(
      find.text('Scanne un QR ou saisis un matricule.'),
      findsOneWidget,
    );
    expect(find.text('Pass ou matricule'), findsOneWidget);
    await tester.tap(find.text('Camp'));
    await tester.pump();
    expect(find.text('Rechercher l’inscrit'), findsOneWidget);
  });

  testWidgets('scanner cotisation : carte inscrit, bandeau reçu de caisse',
      (tester) async {
    final service = _FauxScanner();
    await telephone(tester);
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
    expect(find.text('Scanner QR'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'CP-TEST-0001');
    await tester.pump();
    // Carte de l'inscrit : le matricule saisi, le serveur ne
    // renvoie pas le nom pour une cotisation espèces. Le champ
    // de saisie montre le même texte, deux occurrences.
    expect(find.text('CP-TEST-0001'), findsWidgets);
    await tester.tap(find.text('Cotisation espèces · 1 000 FCFA'));
    await tester.pump();
    expect(
      find.text(
        'Reçu de caisse : cotisation espèces enregistrée, 1 000 FCFA.',
      ),
      findsOneWidget,
    );
  });

  testWidgets('scanner camp : pass saisi à la main, inconnu refusé',
      (tester) async {
    final service = _FauxScanner()..fiche = null;
    await telephone(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageScannerPresence(
            service: service,
            mode: ModeScanner.camp,
            evenementId: 'evt-1',
            avecCamera: false,
          ),
        ),
      ),
    );
    await tester.pump();
    // La saisie manuelle part au serveur, comme un scan : le
    // faux enregistre le code reçu, le serveur répond null.
    await tester.enterText(find.byType(TextField), 'KP2027-9999');
    await tester.tap(find.text('Rechercher l’inscrit'));
    await tester.pump();
    expect(service.dernierCodeResolu, 'KP2027-9999');
    expect(find.text('Pass introuvable.'), findsOneWidget);
    expect(find.text('Test Membre'), findsNothing);
  });

  testWidgets('scanner carte : matricule saisi à la main, inconnu refusé',
      (tester) async {
    final service = _FauxScanner()..reponseCarte = null;
    await telephone(tester);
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
    await tester.enterText(find.byType(TextField), 'CP-INCONNU-0000');
    await tester.tap(find.text('Encaisser la carte physique · 1 000 FCFA'));
    await tester.pump();
    expect(service.dernierMatriculeCarte, 'CP-INCONNU-0000');
    expect(find.text('Impossible pour le moment.'), findsOneWidget);
    expect(find.textContaining('Carte enregistrée'), findsNothing);
  });

  testWidgets('scanner : caméra refusée, message en français, saisie gardée',
      (tester) async {
    final service = _FauxScanner();
    await telephone(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageScannerPresence(
            service: service,
            mode: ModeScanner.carte,
            avecCamera: true,
          ),
        ),
      ),
    );
    // pumpAndSettle ne se termine jamais, le viseur anime en
    // boucle. La demande d'autorisation échoue en test, le délai
    // de 3 secondes la tranche : on avance l'horloge de 4 s.
    await tester.pump(const Duration(seconds: 4));
    await tester.pump();
    await tester.pump();
    // Hors web, l'autorisation est demandée à l'ouverture ; en
    // test elle échoue, la carte en français s'affiche, sans
    // texte anglais, et la saisie manuelle reste là.
    expect(
      find.textContaining('L’accès à la caméra est refusé'),
      findsWidgets,
    );
    expect(find.text('An unexpected error occurred'), findsNothing);
    expect(find.text('Réessayer'), findsOneWidget);
    expect(find.text('Réglages'), findsOneWidget);
    expect(find.byType(TextField), findsOneWidget);
  });

  testWidgets('inscriptions camp : scanner QR, ligne compacte',
      (tester) async {
    final service = FauxServiceT18()
      ..evenements = const [
        EvenementAdmin(
          id: 'e1',
          nom: 'KAIROS 2027',
          lieu: 'Bonoua',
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
      ];
    await telephone(tester);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: PageInscriptionsCamp(service: service),
        ),
      ),
    );
    await tester.pump();
    await tester.pump();
    expect(find.text('Inscriptions au camp'), findsOneWidget);
    // Maquette 1er déc. 2026 : le bouton Scanner QR espèces en
    // tête des inscriptions, et « Scanner QR » par ligne, sans
    // Encaisser, Modifier ni Retirer sur la ligne.
    final liste = find.byType(ListView).first;
    for (var i = 0; i < 10; i++) {
      if (find.text('Scanner QR espèces').evaluate().isNotEmpty) break;
      await tester.drag(liste, const Offset(0, -300));
      await tester.pump();
    }
    expect(find.text('Scanner QR espèces'), findsOneWidget);
    expect(find.text('Scanner QR'), findsOneWidget);
    expect(find.text('CP-TEST-0001 · KP2027-0001'), findsOneWidget);
    expect(find.text('Encaisser'), findsNothing);
    expect(find.text('Modifier'), findsNothing);
    expect(find.text('Retirer'), findsNothing);
    expect(find.byTooltip('Encaisser'), findsNothing);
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
    expect(find.text('Scanner un QR'), findsOneWidget);
    // Maquette 1er déc. 2026 : « Tout valider », « Refuser » et
    // « Valider » vivent dans la file de validation, ouverte
    // par la carte « À valider ».
    await tester.tap(find.text('À valider'));
    await tester.pumpAndSettle();
    expect(find.text('Tout valider (1)'), findsOneWidget);
    expect(find.text('Refuser'), findsOneWidget);
    expect(find.text('Valider'), findsOneWidget);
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
    await tester.tap(find.byType(FilterChip));
    await tester.pump();
    expect(find.text('Groupe Scolaire Test'), findsOneWidget);
    expect(find.text('Collège Test'), findsNothing);
  });

}
