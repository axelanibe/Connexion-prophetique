// Tests de la carte officielle de membre ISO ID-1,
// 9 déc. 2026. Le membre ci-dessous est un membre de
// test, jamais un vrai membre : Jean Test, matricule
// CP-JT-0001. La carte montre le nom entier et le
// matricule entier, jamais tronqués, les champs absents
// en points, le QR du recto encode l'adresse de
// vérification, le toucher retourne la carte, recto puis
// verso. Le verso porte six cellules, Création,
// Expiration, Durée, Accès, Groupe sanguin et Membre
// depuis, la ligne Accès tient sur une seule ligne.
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:qr_flutter/qr_flutter.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/modeles_profil.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/service_profil.dart';

Member _membreTest({
  String nom = 'Jean Test',
  String matricule = 'CP-JT-0001',
  String etab = 'Abidjan',
  String fonction = 'Trésorier',
  String telephone = '+225 07 11 22 33',
  String groupeSanguin = '',
}) =>
    Member(
      nom,
      matricule,
      etab,
      DateTime(2024, 1, 10),
      fonction: fonction,
      telephone: telephone,
      anneeAdhesion: 2024,
      statutAdhesion: 'validee',
      groupeSanguin: groupeSanguin,
    );

class _FauxServiceCarte implements ServiceProfil {
  _FauxServiceCarte({Member? membre}) : _membre = membre ?? _membreTest();
  final Member _membre;

  @override
  bool get cartePayee => true;

  @override
  Future<void> charger() async {}

  @override
  bool get aEchoue => false;

  @override
  Member? get membre => _membre;

  @override
  String get groupeSanguin => _membre.groupeSanguin;

  @override
  String get email => '';

  @override
  String get ville => '';

  @override
  String get pays => 'Côte d’Ivoire';

  @override
  List<String> get etablissements => const ['Abidjan'];

  @override
  bool get carteEnAttente => false;

  @override
  EtatCarte get etatCarte => etatCarteDepuis(
        cartePayee: cartePayee,
        statutAdhesion: _membre.statutAdhesion,
      );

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
  Widget carte,
) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(body: carte),
  ));
  await tester.pump();
  await tester.pump();
}

void main() {
  test('adresse de vérification : matricule dans l’adresse', () {
    expect(
      adresseVerificationCarte('CP-JT-0001'),
      'https://connexionprophetique.com/verify/CP-JT-0001',
    );
  });

  test('fonction affichée : Aucun devient Membre, vide devient points', () {
    final sansFonction = _membreTest(fonction: '');
    expect(fonctionCarte(sansFonction), '...');
    final aucun = _membreTest(fonction: 'Aucun');
    expect(fonctionCarte(aucun), 'Membre');
    final pca = _membreTest(fonction: 'PCA');
    expect(fonctionCarte(pca), 'PCA');
  });

  testWidgets('recto : nom long entier et matricule entier, sans coupure',
      (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(membre: _membreTest(nom: 'Jean Emmanuel Koffi Test')),
    );
    expect(find.text('Jean Emmanuel Koffi Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(find.text('Connexion Prophétique'), findsOneWidget);
    expect(find.text('Carte officielle de membre'), findsOneWidget);
    expect(find.text('Cotisation à jour'), findsOneWidget);
    expect(find.text('1. NOM COMPLET'), findsOneWidget);
    expect(find.text('2. N° MEMBRE'), findsOneWidget);
    expect(find.text('3. FONCTION'), findsOneWidget);
    expect(find.text('4. ÉTABLISSEMENT'), findsOneWidget);
    expect(find.text('Trésorier'), findsOneWidget);
    expect(find.text('Abidjan'), findsOneWidget);
    expect(find.text('ÉMIS :'), findsOneWidget);
    expect(find.text('01/2024'), findsOneWidget);
    expect(find.text('EXP. :'), findsOneWidget);
    expect(find.text('01/2025'), findsOneWidget);
    expect(find.text('Touchez pour le verso ↻'), findsOneWidget);
    // QR de vérification au recto, pas au verso.
    expect(find.byType(QrImageView), findsOneWidget);
    expect(
      tester.getSemantics(find.byType(QrImageView)).label,
      contains('https://connexionprophetique.com/verify/CP-JT-0001'),
    );
  });

  testWidgets(
      'recto : matricule en police par défaut, or, gras 800, sans espacement',
      (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(membre: _membreTest()),
    );
    final texte = tester.widget<Text>(find.text('CP-JT-0001'));
    // Décision du 9 déc. 2026, taille de la maquette ISO ID-1 :
    // police par défaut, sans famille explicite, or, gras 800,
    // 15 à l'échelle 1, sans espacement.
    expect(texte.style?.fontFamily, isNull);
    expect(texte.style?.color, PaletteNouvelle.or);
    // Tablette 13 déc. 2026 : échelle proportionnelle,
    // 15 à l'échelle 1, plus grand sur carte bornée 600.
    expect(texte.style?.fontSize, greaterThan(15));
    expect(texte.style?.fontWeight, FontWeight.w800);
    expect(texte.style?.letterSpacing, isNull);
  });

  testWidgets('recto : pastille de cotisation selon l’état', (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(
        membre: _membreTest(),
        etat: EtatCarte.verrouillee,
      ),
    );
    expect(find.text('Non payée'), findsOneWidget);
    await _pomperCarte(
      tester,
      CartePremium(
        membre: _membreTest(),
        etat: EtatCarte.enAttente,
      ),
    );
    expect(find.text('En attente'), findsOneWidget);
  });

  testWidgets('recto : champs absents en points', (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(
        membre: _membreTest(
          etab: '',
          fonction: '',
        ),
      ),
    );
    expect(find.text('Jean Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(find.text('...'), findsNWidgets(2));
  });

  testWidgets('verso : six cellules, groupe sanguin en points',
      (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(membre: _membreTest(), verso: true),
    );
    expect(find.byKey(const ValueKey('versoCarte')), findsOneWidget);
    expect(find.text('Détails de validité & cotisation'), findsOneWidget);
    expect(find.text('CRÉATION'), findsOneWidget);
    expect(find.text('01/2024'), findsOneWidget);
    expect(find.text('EXPIRATION'), findsOneWidget);
    expect(find.text('01/2025'), findsOneWidget);
    expect(find.text('DURÉE'), findsOneWidget);
    expect(find.text('12 mois'), findsNWidgets(2));
    expect(find.text('ACCÈS'), findsOneWidget);
    expect(find.text('Cultes, camps & retraites'), findsOneWidget);
    expect(find.text('GROUPE SANGUIN'), findsOneWidget);
    expect(find.text('...'), findsNWidgets(1));
    expect(find.text('MEMBRE DEPUIS'), findsOneWidget);
    expect(find.text('2024'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    // Lot B : le nom reste au verso, une ligne, le QR au recto.
    expect(find.text('Jean Test'), findsOneWidget);
    expect(find.byType(QrImageView), findsOneWidget);
  });

  testWidgets('verso : groupe sanguin renseigné', (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(
        membre: _membreTest(groupeSanguin: 'O+'),
        verso: true,
      ),
    );
    expect(find.text('GROUPE SANGUIN'), findsOneWidget);
    expect(find.text('O+'), findsOneWidget);
    expect(find.text('...'), findsNothing);
  });

  testWidgets('recto étroit : 320 px de large, sans débordement',
      (tester) async {
    await _pomperCarte(
      tester,
      Center(
        child: SizedBox(
          width: 320,
          child: CartePremium(
            membre: _membreTest(nom: 'Jean Emmanuel Koffi Test'),
          ),
        ),
      ),
    );
    expect(find.text('Jean Emmanuel Koffi Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('verso étroit : 320 px de large, sans débordement',
      (tester) async {
    await _pomperCarte(
      tester,
      Center(
        child: SizedBox(
          width: 320,
          child: CartePremium(membre: _membreTest(), verso: true),
        ),
      ),
    );
    expect(find.text('Cultes, camps & retraites'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('page : toucher puis clavier retournent la carte',
      (tester) async {
    await _pomperCarte(
      tester,
      PageCarteNouvelle(service: _FauxServiceCarte()),
    );
    expect(find.text('Jean Test'), findsOneWidget);
    await tester.tapAt(
        tester.getTopLeft(find.byType(CartePremium)) + const Offset(30, 30));
    await tester.pumpAndSettle();
    // Verso : nom et matricule restent affichés, une ligne.
    expect(find.byKey(const ValueKey('versoCarte')), findsOneWidget);
    expect(find.text('Jean Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(find.text('GROUPE SANGUIN'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('rectoCarte')), findsOneWidget);
    expect(find.text('Jean Test'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('versoCarte')), findsOneWidget);
  });
}
