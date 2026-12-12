// Tests des lots 8 et 9, 11 déc. 2026 nuit, maquettes
// validées. États UX, annulation de suppression, premiers
// pas, paiements, demandes, préférences et heures calmes.
// Données de test seulement, aucun réseau.
import 'dart:async';

import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart' show ApiException;
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/notif_settings.dart';
import 'package:connexion_prophetique/nouveau/etat_vide.dart';
import 'package:connexion_prophetique/nouveau/etats_ux.dart';
import 'package:connexion_prophetique/nouveau/modeles_t14.dart';
import 'package:connexion_prophetique/nouveau/page_cotisations.dart';
import 'package:connexion_prophetique/nouveau/premiers_pas.dart';
import 'package:connexion_prophetique/nouveau/service_t14.dart';
import 'package:connexion_prophetique/nouveau/veille_reseau.dart';

Widget _app(Widget enfant, {double largeur = 320, double echelle = 1}) {
  // Surface réelle du test, 320 px de large.
  return MaterialApp(
    home: MediaQuery(
      data: MediaQueryData(
        size: Size(largeur, 640),
        textScaler: TextScaler.linear(echelle),
      ),
      child: Scaffold(body: enfant),
    ),
  );
}

PaiementMembre _paiement(String statut, {String type = 'cotisation'}) {
  final maintenant = DateTime.now();
  return PaiementMembre(
    id: 'p1',
    reference: 'REF-1',
    type: type,
    montantFcfa: 1000,
    statut: statut,
    moyen: 'Wave',
    creeLe: maintenant,
    confirmeLe: statut == 'confirme' ? maintenant : null,
    campNom: '',
    numeroVersement: 0,
    moisCible:
        '${maintenant.year}-${maintenant.month.toString().padLeft(2, '0')}',
    lignes: const [],
    beneficiaireNom: '',
    donateurNom: '',
    roleDon: '',
    messageDon: '',
  );
}

class _FauxT14 extends Fake implements ServiceT14 {
  _FauxT14(this._paiements);
  final List<PaiementMembre> _paiements;
  @override
  Future<void> chargerPaiements() async {}
  @override
  List<PaiementMembre> get paiements => _paiements;
  @override
  Future<List<int>?> telechargerFacture(String reference) async => [1];
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  setUp(() => setCurrentLang('fr'));

  group('lot 8, messages humains', () {
    test('aucun code technique, cause et action', () {
      final cas = <Object, String>{
        ApiException('HTTP 500 stack', status: 500): 'serveur',
        ApiException('unauthorized', status: 401): 'session',
        ApiException('not found', status: 404): 'n’existe plus',
        ApiException('too many', status: 429): 'Attendez',
        Exception('SocketException failed host lookup'): 'connexion',
        Exception('TimeoutException'): 'lente',
      };
      for (final entree in cas.entries) {
        final message = messageErreurHumain(entree.key);
        expect(message, contains(entree.value));
        expect(message, isNot(contains('500')));
        expect(message.toLowerCase(), isNot(contains('socket')));
        expect(message.toLowerCase(), isNot(contains('http')));
      }
    });

    test('anglais, même mapping', () {
      setCurrentLang('en');
      expect(
        messageErreurHumain(ApiException('x', status: 503)),
        contains('server'),
      );
      expect(
        messageErreurHumain(Exception('SocketException')),
        contains('connection'),
      );
    });
  });

  group('lot 8, composants', () {
    testWidgets('squelette libellé, erreur Réessayer 48 px à 320 px',
        (tester) async {
      tester.view.physicalSize = const Size(320, 640);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);
      var reessais = 0;
      await tester.pumpWidget(_app(
        SingleChildScrollView(
            child: Column(children: [
          const EtatChargement(lignes: 2),
          EtatErreur(
            message:
                'Pas de connexion au serveur. Vérifiez votre réseau, puis réessayez.',
            onReessayer: () => reessais++,
          ),
        ])),
        echelle: 1.6,
      ));
      expect(find.bySemanticsLabel('Chargement en cours'), findsOneWidget);
      expect(find.text('Réessayer'), findsOneWidget);
      final bouton = tester.getSize(
          find.byWidgetPredicate((w) => w is FilledButton));
      expect(bouton.height, greaterThanOrEqualTo(48));
      await tester.tap(find.text('Réessayer'));
      expect(reessais, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('état vide avec action 48 px à 320 px', (tester) async {
      var actions = 0;
      await tester.pumpWidget(_app(
        EtatVide(
          icone: const Icon(Icons.star_outline),
          texte: 'Aucun verset favori pour l’instant.',
          actionLabel: 'Lire la Bible',
          onAction: () => actions++,
        ),
        echelle: 1.6,
      ));
      expect(tester.getSize(find.byType(FilledButton)).height,
          greaterThanOrEqualTo(48));
      await tester.tap(find.text('Lire la Bible'));
      expect(actions, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('bandeau hors ligne seulement sans réseau', (tester) async {
      final flux = StreamController<List<ConnectivityResult>>();
      final veille = VeilleReseau(flux: flux.stream);
      veille.demarrer();
      await tester.pumpWidget(_app(BandeauHorsLigne(veille: veille)));
      flux.add([ConnectivityResult.none]);
      await tester.pump();
      await tester.pump();
      expect(find.textContaining('Hors ligne'), findsOneWidget);
      unawaited(flux.close());
    });
  });

  group('lot 8, annuler suppression', () {
    testWidgets('annuler dans les 5 secondes garde la donnée', (tester) async {
      var supprime = false;
      final differee = SuppressionDifferee();
      await tester.pumpWidget(_app(Builder(
        builder: (context) => FilledButton(
          onPressed: () {
            differee.programmer(() async => supprime = true);
            montrerAnnulationSuppression(
              context,
              message: 'Note supprimée.',
              onAnnuler: differee.annuler,
            );
          },
          child: const Text('Supprimer'),
        ),
      )));
      await tester.tap(find.text('Supprimer'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 400));
      expect(find.text('Annuler'), findsOneWidget);
      await tester.tap(find.text('Annuler'));
      await tester.pump(const Duration(seconds: 6));
      expect(supprime, isFalse);
    });

    testWidgets('sans annulation, suppression après 5 secondes',
        (tester) async {
      var supprime = false;
      final differee = SuppressionDifferee();
      differee.programmer(() async => supprime = true);
      await tester.pump(const Duration(seconds: 4));
      expect(supprime, isFalse);
      await tester.pump(const Duration(seconds: 2));
      expect(supprime, isTrue);
    });
  });

  group('lot 9, premiers pas', () {
    List<EtapePremiersPas> etapes({int faites = 1}) => [
          EtapePremiersPas(
            cle: 'profil',
            titre: 'Compléter mon profil',
            fait: faites > 0,
            onOuvrir: () {},
          ),
          EtapePremiersPas(
            cle: 'etablissement',
            titre: 'Choisir mon établissement',
            fait: faites > 1,
            onOuvrir: () {},
          ),
          EtapePremiersPas(
            cle: 'chaine',
            titre: 'Prendre un créneau de prière',
            fait: faites > 2,
            onOuvrir: () {},
          ),
          EtapePremiersPas(
            cle: 'camp',
            titre: 'M’inscrire à un camp',
            fait: faites > 3,
            onOuvrir: () {},
          ),
        ];

    testWidgets('progression, masquer par compte', (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(_app(CartePremiersPas(
        etapes: etapes(),
        compteId: 'compte-a',
        visiteVue: true,
      )));
      await tester.pumpAndSettle();
      expect(find.text('Premiers pas'), findsOneWidget);
      expect(find.text('1 / 4'), findsOneWidget);
      await tester.tap(find.byTooltip('Masquer les premiers pas'));
      await tester.pumpAndSettle();
      expect(find.text('Premiers pas'), findsNothing);
      expect(await premiersPasMasques('compte-a'), isTrue);
      expect(await premiersPasMasques('compte-b'), isFalse);
    });

    testWidgets('terminée ou visite non vue, invisible', (tester) async {
      SharedPreferences.setMockInitialValues({});
      await tester.pumpWidget(_app(CartePremiersPas(
        etapes: etapes(faites: 4),
        compteId: 'compte-a',
        visiteVue: true,
      )));
      await tester.pumpAndSettle();
      expect(find.text('Premiers pas'), findsNothing);
      await tester.pumpWidget(_app(CartePremiersPas(
        etapes: etapes(),
        compteId: 'compte-a',
        visiteVue: false,
      )));
      await tester.pumpAndSettle();
      expect(find.text('Premiers pas'), findsNothing);
    });
  });

  group('lot 9, paiements', () {
    testWidgets('rappel doux sans blocage, échec expliqué et reprise',
        (tester) async {
      var reprises = 0;
      await tester.pumpWidget(_app(PageCotisations(
        service: _FauxT14([_paiement('refuse')]),
        onReprendreCotisation: () => reprises++,
      )));
      await tester.pumpAndSettle();
      expect(find.textContaining('rien n’est bloqué'), findsOneWidget);
      expect(find.textContaining('Aucun montant n’a été encaissé'),
          findsOneWidget);
      await tester.tap(find.text('Recommencer le paiement'));
      expect(reprises, 1);
    });

    testWidgets('confirmé ce mois, reçu immédiat, pas de rappel',
        (tester) async {
      await tester.pumpWidget(_app(PageCotisations(
        service: _FauxT14([_paiement('confirme')]),
      )));
      await tester.pumpAndSettle();
      expect(find.textContaining('reçu est disponible'), findsOneWidget);
      expect(find.text('Reçu'), findsOneWidget);
      expect(find.textContaining('rien n’est bloqué'), findsNothing);
    });
  });

  group('lot 9, préférences', () {
    test('types prière, camp, actualités, cotisations présents', () {
      expect(
        NotifSettings.types,
        containsAll([
          'chaine_priere',
          'nouveau_camp',
          'nouvelle_actualite',
          'cotisation_rappel',
        ]),
      );
    });

    test('heures calmes, plage de nuit et bornes', () {
      expect(heureDansPlageCalme(23, 22, 7), isTrue);
      expect(heureDansPlageCalme(3, 22, 7), isTrue);
      expect(heureDansPlageCalme(7, 22, 7), isFalse);
      expect(heureDansPlageCalme(12, 22, 7), isFalse);
      expect(heureDansPlageCalme(12, 12, 12), isFalse);
      final reglages = NotifSettings()
        ..heuresCalmesActives = true
        ..heuresCalmesDebut = 22
        ..heuresCalmesFin = 7;
      expect(reglages.dansHeuresCalmes(DateTime(2026, 12, 11, 23)), isTrue);
      expect(reglages.dansHeuresCalmes(DateTime(2026, 12, 11, 10)), isFalse);
      expect(reglages.heuresCalmesPayload()['heures_calmes_debut'], 22);
    });
  });
}
