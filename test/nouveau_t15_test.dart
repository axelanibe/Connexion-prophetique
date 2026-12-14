// Tests modèle Apple, carte, 14 déc. 2026.
// Carte numérique et QR gratuits, actifs immédiatement,
// sans masque. Carte physique optionnelle, retrait au
// siège, statuts En attente, Prête, Retirée. Paiement
// physique visible sur Android et site web seulement.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qr_flutter/qr_flutter.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/modeles_profil.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';
import 'package:connexion_prophetique/nouveau/tiroir.dart';

class _FauxServiceCarte implements ServiceProfil {
  _FauxServiceCarte({
    this.demandeCartePhysique,
    this.cartePhysiquePayee = false,
  }) : _membre = Member(
          'Axel Test',
          'CP-AA-2526',
          'Abidjan',
          DateTime(2026, 1, 10),
          anneeAdhesion: 2026,
          statutAdhesion: 'en_attente',
        );

  final Member _membre;
  var demandes = 0;

  @override
  Future<void> charger() async {}

  @override
  bool get aEchoue => false;

  @override
  Member? get membre => _membre;

  @override
  String get email => '';

  @override
  String get ville => '';

  @override
  String get groupeSanguin => '';

  @override
  String get pays => 'Côte d’Ivoire';

  @override
  List<String> get etablissements => const ['Abidjan'];

  @override
  final bool cartePhysiquePayee;

  @override
  final bool paiementCartePhysiqueEnAttente = false;

  @override
  DemandeCartePhysique? demandeCartePhysique;

  @override
  EtatCarte get etatCarte => etatCarteDepuis();

  @override
  Future<bool> demanderCartePhysique() async {
    demandes++;
    demandeCartePhysique = const DemandeCartePhysique(
      id: 'demande-test',
      statut: StatutCartePhysique.enAttente,
    );
    return true;
  }

  @override
  Future<EnregistrementProfil> enregistrer(ModifsProfil modifs) async =>
      const EnregistrementProfil(reussi: false, gardeLocalSeulement: false);

  @override
  Future<bool> changerPhoto(PhotoChoisie photo) async => false;

  @override
  Future<bool> demanderChangementEmail(String email) async => false;

  @override
  Future<bool> confirmerChangementEmail(String email, String code) async =>
      false;
}

Future<void> _pomperCarte(
  WidgetTester tester,
  _FauxServiceCarte service, {
  required bool paiementVisible,
  Future<String?> Function()? onPayer,
}) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(
      body: PageCarteNouvelle(
        service: service,
        paiementPhysiqueVisible: paiementVisible,
        onPayerCartePhysique: onPayer,
      ),
    ),
  ));
  await tester.pump();
  await tester.pump();
}

void main() {
  test('carte numérique toujours active', () {
    expect(etatCarteDepuis(), EtatCarte.active);
  });

  test('paiement physique Android et web seulement', () {
    expect(
      paiementCartePhysiqueVisible(
        surWeb: false,
        plateforme: TargetPlatform.android,
      ),
      isTrue,
    );
    expect(
      paiementCartePhysiqueVisible(
        surWeb: true,
        plateforme: TargetPlatform.iOS,
      ),
      isTrue,
    );
    expect(
      paiementCartePhysiqueVisible(
        surWeb: false,
        plateforme: TargetPlatform.iOS,
      ),
      isFalse,
    );
  });

  testWidgets('Android sans paiement, numérique active et physique payante',
      (tester) async {
    var paiements = 0;
    await _pomperCarte(
      tester,
      _FauxServiceCarte(),
      paiementVisible: true,
      onPayer: () async {
        paiements++;
        return null;
      },
    );
    expect(find.text('Carte numérique active'), findsNWidgets(2));
    expect(find.text('Carte numérique gratuite et active'), findsOneWidget);
    expect(find.byType(QrImageView), findsOneWidget);
    expect(find.text('Non payée'), findsNothing);
    expect(find.text('Carte verrouillée'), findsNothing);
    await tester.ensureVisible(find.byKey(const ValueKey('blocCartePhysique')));
    await tester.pumpAndSettle();
    expect(find.text('Carte physique'), findsOneWidget);
    expect(find.textContaining('1 000 FCFA'), findsWidgets);
    expect(find.text('Demander ma carte physique'), findsOneWidget);
    expect(find.text('Payer la carte physique • 1 000 FCFA'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('payerCartePhysique')));
    await tester.pumpAndSettle();
    expect(paiements, 1);
  });

  testWidgets('iOS sans prix ni paiement, demande de retrait possible',
      (tester) async {
    final service = _FauxServiceCarte();
    await _pomperCarte(tester, service, paiementVisible: false);
    expect(find.text('Carte numérique active'), findsNWidgets(2));
    expect(find.byType(QrImageView), findsOneWidget);
    await tester.ensureVisible(find.byKey(const ValueKey('blocCartePhysique')));
    await tester.pumpAndSettle();
    expect(find.textContaining('1 000'), findsNothing);
    expect(find.textContaining('Payer'), findsNothing);
    expect(find.text('Demander le retrait au siège'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('demanderCartePhysique')));
    await tester.pumpAndSettle();
    expect(service.demandes, 1);
    expect(find.text('En attente'), findsOneWidget);
  });

  testWidgets('statut physique Prête', (tester) async {
    await _pomperCarte(
      tester,
      _FauxServiceCarte(
        demandeCartePhysique: const DemandeCartePhysique(
          statut: StatutCartePhysique.prete,
          paiementStatut: 'confirme',
        ),
        cartePhysiquePayee: true,
      ),
      paiementVisible: false,
    );
    await tester.ensureVisible(find.byKey(const ValueKey('blocCartePhysique')));
    await tester.pumpAndSettle();
    expect(find.text('Prête'), findsOneWidget);
    expect(
      find.text('Votre carte physique est prête à retirer au siège.'),
      findsOneWidget,
    );

  });

  testWidgets('statut physique Retirée', (tester) async {
    await _pomperCarte(
      tester,
      _FauxServiceCarte(
        demandeCartePhysique: const DemandeCartePhysique(
          statut: StatutCartePhysique.retiree,
          paiementStatut: 'confirme',
        ),
      ),
      paiementVisible: false,
    );
    await tester.ensureVisible(find.byKey(const ValueKey('blocCartePhysique')));
    await tester.pumpAndSettle();
    expect(find.text('Retirée'), findsOneWidget);
    expect(find.text('Demander le retrait au siège'), findsOneWidget);
  });

  testWidgets('tiroir sans masque, QR visible', (tester) async {
    DestinationNouvelle? navigue;
    final membre = Member(
      'Axel Test',
      'CP-AA-2526',
      'Abidjan',
      DateTime(2026, 1, 10),
      anneeAdhesion: 2026,
    );
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        drawer: TiroirNouveau(
          membre: membre,
          onNaviguer: (d) => navigue = d,
          etatCarte: EtatCarte.active,
        ),
        body: const Text('corps'),
      ),
    ));
    await tester.pump();
    tester.state<ScaffoldState>(find.byType(Scaffold)).openDrawer();
    await tester.pumpAndSettle();
    expect(find.byType(QrImageView), findsOneWidget);
    expect(find.text('Ma carte'), findsWidgets);
    expect(find.text('Carte verrouillée'), findsNothing);
    expect(find.text('En attente de validation'), findsNothing);
    await tester.tap(find.text('Axel Test'));
    await tester.pumpAndSettle();
    expect(navigue, DestinationNouvelle.carte);
  });
}
