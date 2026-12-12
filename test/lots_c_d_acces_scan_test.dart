// Tests lots C et D, 11 déc. 2026 : isolation visiteur,
// destinations par rôle, signature Ed25519 du QR de carte
// vérifiée hors ligne, fausse carte rejetée, cache d'accueil,
// doublon du jour, file locale et page Plus filtrée.
import 'dart:convert';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/carte_qr_accueil.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/ed25519_verif.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/page_scan_accueil.dart';
import 'package:connexion_prophetique/nouveau/roles_acces.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

// Vecteur produit par le serveur Node, src/carte_qr_signe.js,
// secret de test. La vérification Dart doit l'accepter, la
// même signature sert des deux côtés.
const _clePublique = 'CGvSf1cQFxeAZz0Lc48DpmWu7K31dVY0Ez3u0nRDI-M';
const _qrSigne =
    'CP1.eyJtIjoiQ1AtQUEtMjUyNiIsIm4iOiJBTklCRSBBWEVMIiwiZSI6IklTUEFNIiwidiI6IjIwMjctMTItMTEifQ.DTGSTpQis-RT4BuXm1pFDp8vIPacp66wnHLn7nLLEX2I5YlWdKJt5YEBjLrlCA98aJeHLTMNeye39itcobYSAw';

CacheAccueil _cache({Set<String> revoques = const {}}) => CacheAccueil(
      clePublique: _clePublique,
      genereLe: '2026-12-11T20:00:00Z',
      membres: const [
        MembreCacheAccueil(
          matricule: 'CP-AA-2526',
          nom: 'ANIBE AXEL',
          etablissement: 'ISPAM',
          valideJusqua: '2027-12-11',
          cotisationAJour: false,
        ),
      ],
      revoques: revoques,
      evenements: const [
        EvenementAccueil(
          id: '00000000-0000-4000-8000-000000000002',
          nom: 'Culte du dimanche',
          type: 'culte',
          lieu: 'ISPAM',
        ),
      ],
    );

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  group('Lot C, rôles et destinations', () {
    test('visiteur public seulement, jamais les espaces membre', () {
      const role = RoleCompte.visiteur;
      for (final d in [
        DestinationNouvelle.accueil,
        DestinationNouvelle.bible,
        DestinationNouvelle.mediaChretien,
        DestinationNouvelle.paroleVivante,
        DestinationNouvelle.camps,
        DestinationNouvelle.chainePriere,
        DestinationNouvelle.librairie,
      ]) {
        expect(destinationAutorisee(role, d), isTrue, reason: '$d');
      }
      for (final d in [
        DestinationNouvelle.cotisations,
        DestinationNouvelle.carte,
        DestinationNouvelle.elections,
        DestinationNouvelle.suivi,
        DestinationNouvelle.documents,
        DestinationNouvelle.espaceStructure,
        DestinationNouvelle.messagerie,
        DestinationNouvelle.connexion,
        DestinationNouvelle.profil,
        DestinationNouvelle.abonnement,
        DestinationNouvelle.scanAccueil,
      ]) {
        expect(destinationAutorisee(role, d), isFalse, reason: '$d');
      }
    });

    test('membre sans scan, accueil avec scan, onglets visiteur', () {
      expect(
          destinationAutorisee(
              RoleCompte.membre, DestinationNouvelle.scanAccueil),
          isFalse);
      expect(
          destinationAutorisee(
              RoleCompte.accueil, DestinationNouvelle.scanAccueil),
          isTrue);
      expect(
          destinationAutorisee(
              RoleCompte.structure, DestinationNouvelle.scanAccueil),
          isTrue);
      expect(ongletsPourRole(RoleCompte.visiteur),
          isNot(contains(DestinationNouvelle.connexion)));
      expect(ongletsPourRole(RoleCompte.membre),
          contains(DestinationNouvelle.connexion));
      expect(RoleCompte.depuis('visiteur'), RoleCompte.visiteur);
      expect(RoleCompte.depuis('admin_general'), RoleCompte.structure);
      expect(RoleCompte.depuis(null), RoleCompte.inconnu);
    });
  });

  group('Lot D, signature Ed25519 hors ligne', () {
    test('vecteur RFC 8032 accepté, message retouché rejeté', () {
      List<int> hex(String s) => [
            for (var i = 0; i < s.length; i += 2)
              int.parse(s.substring(i, i + 2), radix: 16),
          ];
      final cle = hex(
          'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a');
      final signature = hex(
          'e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e065224901555fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b');
      expect(
        verifierSignatureEd25519(
            clePublique: cle, message: const [], signature: signature),
        isTrue,
      );
      expect(
        verifierSignatureEd25519(
            clePublique: cle, message: const [1], signature: signature),
        isFalse,
      );
    });

    test('QR signé par Node accepté, charge lue', () {
      final resultat = verifierScanCarte(_qrSigne, _cache(),
          maintenant: DateTime(2026, 12, 11, 19));
      expect(resultat.accepte, isTrue);
      expect(resultat.charge!.matricule, 'CP-AA-2526');
      expect(resultat.charge!.nom, 'ANIBE AXEL');
      expect(resultat.membreCache!.cotisationAJour, isFalse);
    });

    test('fausse carte rejetée, matricule retouché', () {
      final parties = _qrSigne.split('.');
      final fausseCharge = base64Url.encode(utf8.encode(jsonEncode({
        'm': 'CP-ZZ-9999',
        'n': 'ANIBE AXEL',
        'e': 'ISPAM',
        'v': '2099-01-01',
      })));
      final resultat = verifierScanCarte(
          '${parties[0]}.$fausseCharge.${parties[2]}', _cache(),
          maintenant: DateTime(2026, 12, 11));
      expect(resultat.accepte, isFalse);
      expect(resultat.refus, RefusScan.signatureInvalide);
    });

    test('ancien QR adresse, expirée, révoquée, sans cache', () {
      final maintenant = DateTime(2026, 12, 11);
      expect(
        verifierScanCarte(
                'https://connexionprophetique.com/verify/CP-AA-2526', _cache(),
                maintenant: maintenant)
            .refus,
        RefusScan.formatInconnu,
      );
      expect(
        verifierScanCarte(_qrSigne, _cache(), maintenant: DateTime(2028, 1, 1))
            .refus,
        RefusScan.carteExpiree,
      );
      expect(
        verifierScanCarte(_qrSigne, _cache(revoques: {'CP-AA-2526'}),
                maintenant: maintenant)
            .refus,
        RefusScan.carteRevoquee,
      );
      expect(
        verifierScanCarte(_qrSigne, null, maintenant: maintenant).refus,
        RefusScan.cacheAbsent,
      );
    });

    test('doublon du jour, même événement seulement', () {
      final file = [
        PresenceAccueilLocale(
          idLocal: nouvelIdLocal(),
          matricule: 'CP-AA-2526',
          nom: 'ANIBE AXEL',
          evenementId: 'evt-1',
          evenementNom: 'Culte',
          lieu: 'ISPAM',
          appareil: 'android',
          agent: 'CP-AG-0001',
          scanneLe: DateTime(2026, 12, 11, 9),
        ),
      ];
      expect(
          presenceDejaScannee(
              file, 'CP-AA-2526', 'evt-1', DateTime(2026, 12, 11, 18)),
          isTrue);
      expect(
          presenceDejaScannee(
              file, 'CP-AA-2526', 'evt-2', DateTime(2026, 12, 11, 18)),
          isFalse);
      expect(
          presenceDejaScannee(
              file, 'CP-AA-2526', 'evt-1', DateTime(2026, 12, 12, 9)),
          isFalse);
    });
  });

  group('Lot C et D, écrans', () {
    testWidgets('Plus visiteur sans cotisation, accueil avec scan',
        (tester) async {
      setCurrentLang('fr');
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PagePlus(onNaviguer: (_) {}, role: RoleCompte.visiteur),
        ),
      ));
      expect(find.text('Média Chrétien'), findsOneWidget);
      expect(find.text('Librairie'), findsOneWidget);
      expect(find.text('Abonnement'), findsNothing);
      expect(find.text('Mes documents'), findsNothing);
      expect(find.text('Espace structure'), findsNothing);
      expect(find.text('Scan accueil'), findsNothing);

      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PagePlus(onNaviguer: (_) {}, role: RoleCompte.accueil),
        ),
      ));
      await tester.scrollUntilVisible(find.text('Scan accueil'), 200);
      expect(find.text('Scan accueil'), findsOneWidget);
    });

    testWidgets('scan manuel, événement avant scan, file comptée',
        (tester) async {
      setCurrentLang('fr');
      SharedPreferences.setMockInitialValues({});
      final stockage = StockageAccueil();
      await stockage.enregistrerCache({
        'cle_publique': _clePublique,
        'genere_le': '2026-12-11T20:00:00Z',
        'membres': [
          {
            'matricule': 'CP-AA-2526',
            'nom_complet': 'ANIBE AXEL',
            'etablissement': 'ISPAM',
            'photo': null,
            'valide_jusqua': '2027-12-11',
            'cotisation_a_jour': false,
          },
        ],
        'revoques': <String>[],
        'evenements': [
          {
            'id': '00000000-0000-4000-8000-000000000002',
            'nom': 'Culte du dimanche',
            'type': 'culte',
            'lieu': 'ISPAM',
          },
        ],
      });
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageScanAccueil(
            agent: 'CP-AG-0001',
            avecCamera: false,
            stockage: stockage,
            chargerCacheDistant: () async => throw Exception('hors ligne'),
            synchroniserDistant: (presences) async =>
                throw Exception('hors ligne'),
          ),
        ),
      ));
      await tester.pumpAndSettle();

      // Sans événement choisi, le scan est refusé doucement.
      await tester.enterText(find.byType(TextField).last, _qrSigne);
      await tester.tap(find.text('Vérifier'));
      await tester.pumpAndSettle();
      expect(
          find.text('Choisissez l’événement avant de scanner.'), findsWidgets);

      await tester.tap(find.byType(DropdownButtonFormField<EvenementAccueil>));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Culte du dimanche').last);
      await tester.pumpAndSettle();
      await tester.tap(find.text('Vérifier'));
      await tester.pumpAndSettle();

      expect(find.text('ANIBE AXEL'), findsOneWidget);
      expect(find.textContaining('CP-AA-2526'), findsWidgets);
      expect(
          find.text(
              'Cotisation du mois en attente. Bienvenue quand même, pensez à la régler.'),
          findsOneWidget);
      expect(find.textContaining('Présences en attente : 1'), findsOneWidget);
      final file = await stockage.lireFile();
      expect(file.length, 1);
      expect(file.first.agent, 'CP-AG-0001');
      expect(file.first.lieu, 'ISPAM');
    });
  });
}
