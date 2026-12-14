// Tests garde iOS paiements, modèle Apple, 14 déc. 2026.
// iOS natif seulement : aucun prix, aucun bouton de
// paiement, accès du compte reconnu, rien de bloqué.
// Web Safari et Android gardent les paiements.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/garde_ios_paiements.dart';
import 'package:connexion_prophetique/nouveau/modeles_assistant.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_abonnement.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart'
    show ActiviteAVenir;
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_cotisations.dart';
import 'package:connexion_prophetique/nouveau/page_don_entraide.dart';
import 'package:connexion_prophetique/nouveau/page_inscription_camp.dart';
import 'package:connexion_prophetique/nouveau/page_librairie.dart';
import 'package:connexion_prophetique/nouveau/paiement_carte.dart';
import 'package:connexion_prophetique/nouveau/service_librairie.dart';
import 'package:connexion_prophetique/nouveau/service_t14.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

class _FauxLibrairie implements ServiceLibrairie {
  final _livres = <Book>[
    Book(
        id: 1,
        serverId: 'srv-1',
        title: 'Livre reconnu',
        author: 'Auteur test',
        price: 1000,
        format: 'PDF',
        categorie: 'Prière'),
    Book(
        id: 2,
        serverId: 'srv-2',
        title: 'Livre payant',
        author: 'Auteur test',
        price: 2000,
        format: 'PDF',
        categorie: 'Prière'),
  ];
  @override
  Future<void> charger() async {}
  @override
  bool get aEchoue => false;
  @override
  List<Book> get livres => _livres;
  @override
  bool estAchete(Book livre) => livre.serverId == 'srv-1';
  @override
  bool get estAdminGeneral => true;
  @override
  List<Book> get panier => const [];
  @override
  bool dansPanier(Book livre) => false;
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FauxT14 implements ServiceT14 {
  @override
  Future<void> chargerPaiements() async {}
  @override
  List<PaiementMembre> get paiements => [
        PaiementMembre(
          id: 'p1',
          reference: 'REF-1',
          type: 'cotisation',
          montantFcfa: 1000,
          statut: 'confirme',
          moyen: 'Wave',
          creeLe: DateTime(2026, 11, 1),
          confirmeLe: DateTime(2026, 11, 1),
          campNom: '',
          numeroVersement: 0,
          moisCible: '',
          lignes: const [],
          beneficiaireNom: '',
          donateurNom: '',
          roleDon: '',
          messageDon: '',
        ),
      ];
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

class _FauxT9 implements ServiceT9 {
  @override
  Future<void> chargerGalerie() async {}
  @override
  Future<void> chargerAbonnement() async {}
  @override
  List<InscriptionBadge> get inscriptions => const [];
  @override
  Member? get membre => null;
  @override
  AbonnementEtat get abonnement => AbonnementEtat.aucun();
  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

ActiviteAVenir _camp({int tarif = 15000}) => ActiviteAVenir(
      titre: 'Camp de test',
      evenementId: 'evt-1',
      type: 'camp',
      tarifFcfa: tarif,
      dateDebut: DateTime(2027, 8, 22),
      dateFin: DateTime(2027, 8, 28),
      lieu: 'Bonoua',
    );

Future<void> _pomper(WidgetTester tester, Widget corps) async {
  await tester.pumpWidget(MaterialApp(home: Scaffold(body: corps)));
  await tester.pump();
  await tester.pump(const Duration(milliseconds: 50));
}

void main() {
  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  /// Plateforme simulée, remise en place avant la fin du
  /// test, le cadre refuse une variable de débogage restante.
  Future<void> surPlateforme(
    TargetPlatform plateforme,
    Future<void> Function() corps,
  ) async {
    debugDefaultTargetPlatformOverride = plateforme;
    try {
      await corps();
    } finally {
      debugDefaultTargetPlatformOverride = null;
    }
  }

  group('Helper plateforme', () {
    test('iOS natif seulement, web Safari et Android libres', () async {
      await surPlateforme(TargetPlatform.iOS, () async {
      expect(paiementsMasquesIos(estWeb: false, plateforme: TargetPlatform.iOS),
          isTrue);
      expect(paiementsMasquesIos(estWeb: true, plateforme: TargetPlatform.iOS),
          isFalse);
      expect(
          paiementsMasquesIos(
              estWeb: false, plateforme: TargetPlatform.android),
          isFalse);
      expect(
          paiementsMasquesIos(estWeb: false, plateforme: TargetPlatform.macOS),
          isFalse);
      expect(gardeIosPaiementsActive, isTrue);
      });
    });
  });

  testWidgets('Librairie iOS : prix et Acheter masqués, Lire gardé',
      (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(tester, PageLibrairieNouvelle(service: _FauxLibrairie()));
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.text('Acheter'), findsNothing);
    expect(find.byKey(const ValueKey('boutonPanier')), findsNothing);
    expect(find.byKey(const ValueKey('boutonAjouter')), findsNothing);
    expect(find.text('Mes livres'), findsOneWidget);
    expect(find.textContaining('Lire'), findsWidgets);
    expect(find.byKey(const ValueKey('rappelAccesCompteIos')), findsOneWidget);
  }));

  testWidgets('Cotisations iOS : rappel doux, aucun bouton, aucun montant',
      (tester) => surPlateforme(TargetPlatform.iOS, () async {
    var repris = false;
    await _pomper(
      tester,
      PageCotisations(
        service: _FauxT14(),
        onReprendreCotisation: () => repris = true,
      ),
    );
    expect(find.text('Payer ma cotisation'), findsNothing);
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.textContaining('Rien n’est bloqué'), findsWidgets);
    expect(find.text('Reçu'), findsOneWidget);
    expect(repris, isFalse);
  }));

  testWidgets('Don iOS : aucun formulaire de don ou de cotisation',
      (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(tester, const PageDonEntraide());
    expect(find.text('Faire un don ou cotiser'), findsNothing);
    expect(find.textContaining('Montant'), findsNothing);
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.byKey(const ValueKey('rappelAccesCompteIos')), findsOneWidget);
  }));

  testWidgets('Camp payant iOS : tarif et inscription masqués', (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(tester, PageCamps(activites: [_camp()], service: _FauxT9()));
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.textContaining('Tarif'), findsNothing);
    expect(find.text('S’inscrire'), findsNothing);
    expect(find.textContaining('Rien n’est bloqué'), findsOneWidget);
  }));

  testWidgets('Camp gratuit iOS : inscription gardée', (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(
        tester, PageCamps(activites: [_camp(tarif: 0)], service: _FauxT9()));
    expect(find.text('S’inscrire'), findsOneWidget);
  }));

  testWidgets('Inscription camp payant iOS : formulaire fermé', (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(tester, PageInscriptionCamp(activite: _camp()));
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.textContaining('Confirmer'), findsNothing);
    expect(find.byKey(const ValueKey('rappelAccesCompteIos')), findsOneWidget);
    expect(find.text('Retour au camp'), findsOneWidget);
  }));

  testWidgets('Abonnement iOS : prix et bouton masqués', (tester) => surPlateforme(TargetPlatform.iOS, () async {
    await _pomper(tester, PageAbonnement(service: _FauxT9()));
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.textContaining('S’abonner'), findsNothing);
    expect(find.byKey(const ValueKey('rappelAccesCompteIos')), findsOneWidget);
  }));

  testWidgets('Feuille de paiement iOS : ne s’ouvre pas', (tester) => surPlateforme(TargetPlatform.iOS, () async {
    String? resultat = 'intact';
    await _pomper(
      tester,
      Builder(
        builder: (context) => FilledButton(
          onPressed: () async {
            resultat = await choisirMoyenPaiementFeuille(
              context,
              nomMembre: 'Test',
              titreProduit: 'Carte',
              sousTitre: 'Test',
              montantFcfa: 1000,
            );
          },
          child: const Text('Ouvrir'),
        ),
      ),
    );
    await tester.tap(find.text('Ouvrir'));
    await tester.pump();
    expect(resultat, isNull);
    expect(find.textContaining('Confirmer le paiement'), findsNothing);
    expect(await ouvrirUrlPaiement('https://example.com'), isFalse);
  }));

  test('Assistant iOS : réponses sans prix, sans action de paiement',
      () async {
    await surPlateforme(TargetPlatform.iOS, () async {
    for (final sujet in sujetsFrequentsAssistant) {
      expect(sujet.reponse.contains('FCFA'), isFalse, reason: sujet.id);
      expect(sujet.reponse.contains('Wave'), isFalse, reason: sujet.id);
    }
    final cotisation = reponseSujet(
      sujetsFrequentsAssistant.firstWhere((s) => s.id == 'cotisations'),
      const DonneesAssistant(cotisationChargee: true),
    );
    expect(cotisation.texte.contains('FCFA'), isFalse);
    expect(cotisation.action, isNull);
    final carte = reponseSujet(
      sujetsFrequentsAssistant.firstWhere((s) => s.id == 'carte'),
      const DonneesAssistant(etatCarte: EtatCarteAssistant.aPayer),
    );
    expect(carte.texte.contains('FCFA'), isFalse);
    expect(carte.action, isNull);
    });
  });

  testWidgets('Android : librairie et camp gardent prix et boutons',
      (tester) => surPlateforme(TargetPlatform.android, () async {
    await _pomper(tester, PageLibrairieNouvelle(service: _FauxLibrairie()));
    expect(find.text('Acheter'), findsOneWidget);
    expect(find.textContaining('FCFA'), findsWidgets);
    await _pomper(tester, PageCamps(activites: [_camp()], service: _FauxT9()));
    expect(find.text('S’inscrire'), findsOneWidget);
    expect(find.textContaining('FCFA'), findsWidgets);
  }));
}
