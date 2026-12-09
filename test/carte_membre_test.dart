// Tests de la carte officielle de membre, 6 déc. 2026.
// Le membre ci-dessous est un membre de test, jamais un
// vrai membre : Jean Test, matricule CP-JT-0001. La carte
// montre le nom entier et le matricule entier, jamais
// tronqués, les champs absents en points, le QR du verso
// encode l'adresse de vérification, le toucher retourne
// la carte, recto puis verso.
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
  bool sansNaissance = false,
}) =>
    Member(
      nom,
      matricule,
      etab,
      DateTime(2024, 1, 10),
      fonction: fonction,
      telephone: telephone,
      dateNaissance:
          sansNaissance ? null : DateTime(1988, 3, 15),
      anneeAdhesion: 2024,
      statutAdhesion: 'validee',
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
    // Titre deux tons, RichText : CONNEXION bleu nuit,
    // PROPHÉTIQUE or, une seule ligne.
    expect(
        find.textContaining('CONNEXION PROPHÉTIQUE', findRichText: true),
        findsOneWidget);
    expect(find.text('CARTE OFFICIELLE DE MEMBRE'), findsOneWidget);
    expect(find.text('NOM & PRÉNOMS'), findsOneWidget);
    expect(find.text('NAISSANCE'), findsOneWidget);
    expect(find.text('FONCTION'), findsOneWidget);
    expect(find.text('STRUCTURE'), findsOneWidget);
    expect(find.text('MATRICULE'), findsOneWidget);
    expect(find.text('15/3/1988'), findsOneWidget);
    expect(find.text('Trésorier'), findsOneWidget);
    expect(find.text('Abidjan'), findsOneWidget);
  });

  testWidgets(
      'recto : matricule en police de l’ancienne carte, or, 22, gras 800',
      (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(membre: _membreTest()),
    );
    final texte = tester.widget<Text>(find.text('CP-JT-0001'));
    // Ancienne carte, modèle web du 27 oct. 2026 : police
    // par défaut, sans famille explicite, or, 22, gras 800.
    expect(texte.style?.fontFamily, isNull);
    expect(texte.style?.color, PaletteNouvelle.or);
    expect(texte.style?.fontSize, 22);
    expect(texte.style?.fontWeight, FontWeight.w800);
    expect(texte.style?.letterSpacing, isNull);
  });

  testWidgets('recto : champs absents en points', (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(
        membre: _membreTest(
          etab: '',
          fonction: '',
          sansNaissance: true,
        ),
      ),
    );
    expect(find.text('Jean Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(find.text('...'), findsNWidgets(3));
  });

  testWidgets('verso : QR de vérification, contact, groupe sanguin en points',
      (tester) async {
    await _pomperCarte(
      tester,
      CartePremium(membre: _membreTest(), verso: true),
    );
    expect(find.byKey(const ValueKey('versoCarte')), findsOneWidget);
    expect(find.text('Vérification'), findsOneWidget);
    expect(find.text('MATRICULE'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(find.text('NOM'), findsOneWidget);
    expect(find.text('Jean Test'), findsOneWidget);
    expect(find.text('CONTACT'), findsOneWidget);
    expect(find.text('+225 07 11 22 33'), findsOneWidget);
    expect(find.text('GROUPE SANGUIN'), findsOneWidget);
    expect(find.text('...'), findsNWidgets(1));
    expect(find.text('MEMBRE DEPUIS'), findsOneWidget);
    expect(find.text('2024'), findsOneWidget);
    expect(find.text('Scannez le code pour vérifier la carte.'),
        findsOneWidget);
    expect(find.byType(QrImageView), findsOneWidget);
    expect(
      tester.getSemantics(find.byType(QrImageView)).label,
      contains('https://connexionprophetique.com/verify/CP-JT-0001'),
    );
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
  });

  testWidgets('page : toucher puis clavier retournent la carte',
      (tester) async {
    await _pomperCarte(
      tester,
      PageCarteNouvelle(service: _FauxServiceCarte()),
    );
    expect(find.text('Jean Test'), findsOneWidget);
    await tester.tap(find.byType(CartePremium));
    await tester.pumpAndSettle();
    // Verso, maquette : le nom s'y affiche aussi, dans le
    // panneau Matricule, Nom, Contact, Groupe sanguin.
    expect(find.byKey(const ValueKey('versoCarte')), findsOneWidget);
    expect(find.text('Jean Test'), findsOneWidget);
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
