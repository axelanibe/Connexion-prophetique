// Tests lot D, 12 déc. 2026. UI accueil, Présences, Plus,
// assistant en pastille ronde, en-tête allégé, cotisation
// mensuelle, bouton Présenter ma carte non coupé.
// Camp et Média déjà en ligne, aucun doublon ajouté ici.
// Données de test seulement, jamais les vraies données.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/modeles_profil.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/page_mes_presences.dart';
import 'package:connexion_prophetique/nouveau/page_plus.dart';
import 'package:connexion_prophetique/nouveau/redirection_app.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';

Member _membre() => Member(
      'Jean Test',
      'CP-JT-0001',
      'Abidjan',
      DateTime(2024, 1, 10),
      fonction: 'Membre',
      anneeAdhesion: 2024,
      statutAdhesion: 'validee',
    );

class _FauxServiceCarte implements ServiceProfil {
  @override
  bool get cartePhysiquePayee => true;
  @override
  Future<void> charger() async {}
  @override
  bool get aEchoue => false;
  @override
  Member? get membre => _membre();
  @override
  String get groupeSanguin => '';
  @override
  String get email => '';
  @override
  String get ville => '';
  @override
  String get pays => 'Côte d’Ivoire';
  @override
  List<String> get etablissements => const ['Abidjan'];
  @override
  bool get paiementCartePhysiqueEnAttente => false;
  @override
  DemandeCartePhysique? get demandeCartePhysique => null;
  @override
  Future<bool> demanderCartePhysique() async => true;
  @override
  EtatCarte get etatCarte => EtatCarte.active;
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

void main() {
  tearDown(() => setCurrentLang('fr'));

  testWidgets('assistant pastille ronde 320 px, clair et sombre',
      (tester) async {
    tester.view.physicalSize = const Size(320, 640);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    for (final sombre in [false, true]) {
      await tester.pumpWidget(MaterialApp(
        theme: sombre ? buildThemeSombre() : ThemeData.light(),
        home: Scaffold(
          body: const SizedBox.shrink(),
          floatingActionButton: BoutonFlottantAssistant(onPressed: () {}),
        ),
      ));
      await tester.pump();
      expect(
        tester.getSize(find.byKey(const ValueKey('fabAssistant'))),
        const Size(52, 52),
      );
      expect(find.text('CP assistant'), findsNothing);
      expect(find.byTooltip('Assistant CP'), findsOneWidget);
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('carte 320 px : Présenter ma carte pleine largeur',
      (tester) async {
    tester.view.physicalSize = const Size(320, 1200);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: PageCarteNouvelle(service: _FauxServiceCarte()),
      ),
    ));
    await tester.pump();
    await tester.pump();
    final bouton = find.byKey(const ValueKey('boutonPresenterCarte'));
    expect(bouton, findsOneWidget);
    // Page avec marges 20 px : pleine largeur utile 280 px.
    expect(tester.getSize(bouton).width, 280);
    expect(tester.getSize(bouton).height, greaterThanOrEqualTo(48));
    final libelle = tester.widget<Text>(find.text('Présenter ma carte'));
    expect(libelle.overflow, isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Plus 320 px anglais : cotisation mensuelle traduite',
      (tester) async {
    setCurrentLang('en');
    tester.view.physicalSize = const Size(320, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(body: PagePlus(onNaviguer: (_) {})),
    ));
    await tester.pump();
    expect(
      find.text('Monthly contribution and subscription'),
      findsOneWidget,
    );
    expect(find.textContaining('annuel'), findsNothing);
    expect(
      find.text('Attendance history for meetings'),
      findsOneWidget,
    );
    expect(tester.takeException(), isNull);
  });

  test('présences : méthodes traduites en anglais', () {
    setCurrentLang('en');
    const saisie = PresenceMembre(
      activiteId: 'a1',
      statut: 'present',
      methode: 'manuel',
    );
    const confirmation = PresenceMembre(
      activiteId: 'a2',
      statut: 'present',
      methode: 'confirmation',
    );
    expect(saisie.libelleMethode, 'Manual entry');
    expect(confirmation.libelleMethode, 'Confirmation');
    expect(tr('Cotisation mensuelle'), 'Monthly subscription');
  });

  testWidgets('Ouvrir l’app : bouton en-tête 48 px, action gardée',
      (tester) async {
    var ouvert = false;
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        appBar: AppBar(
          actions: [
            BoutonOuvrirAppEntete(onOuvrir: () => ouvert = true),
          ],
        ),
      ),
    ));
    await tester.pump();
    final bouton = find.byKey(const ValueKey('boutonOuvrirAppEntete'));
    expect(bouton, findsOneWidget);
    expect(tester.getSize(bouton).height, 48);
    await tester.tap(bouton);
    expect(ouvert, isTrue);
    expect(tester.takeException(), isNull);
  });
}
