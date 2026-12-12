// Tests lots A et B, 11 déc. 2026. Média Chrétien intégré,
// rubriques, partage Facebook, qualité Économie. Carte,
// nom premier une ligne recto verso, matricule copiable,
// présenter plein écran, PNG et PDF, expiration.
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:image/image.dart' as img;
import 'package:qr_flutter/qr_flutter.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/icone_media.dart';
import 'package:connexion_prophetique/nouveau/modeles_media.dart';
import 'package:connexion_prophetique/nouveau/modeles_t15.dart';
import 'package:connexion_prophetique/nouveau/page_carte.dart';
import 'package:connexion_prophetique/nouveau/page_media_chretien.dart';
import 'package:connexion_prophetique/nouveau/service_media.dart';

class _FauxServiceMedia implements ServiceMediaChretien {
  @override
  Future<void> charger() async {}
  @override
  bool get aEchoue => false;
  @override
  bool get estStructure => true;
  @override
  bool get estAdminGeneral => true;
  @override
  String get lienFacebook => lienFacebookMediaDefaut;
  @override
  String get lienYoutube => lienYoutubeMediaDefaut;
  @override
  List<ContenuMedia> fluxEnseignements(
    FiltreEnseignements filtre,
    String recherche,
  ) =>
      [
        for (final c in contenus(RubriqueMedia.actualites))
          if (contenuMediaVisible(c, filtre, recherche)) c,
      ];
  @override
  ContenuMedia? get aLaUne => null;
  @override
  List<ContenuMedia> get derniersEnseignements => const [];
  @override
  EtatDirectMedia? get etatDirect => null;
  @override
  List<MessageDirectMedia> get messagesDirect => const [];
  @override
  List<MessageDirectMedia> get messagesDirectModeration => const [];
  @override
  RepriseMedia? get reprise => null;
  @override
  Future<void> enregistrerReprise(ContenuMedia contenu) async {}
  @override
  Future<void> envoyerMessageDirect(String texte) async {}
  @override
  Future<void> modererMessageDirect(String id, bool masque) async {}
  @override
  Future<void> definirLiensDirect({
    required String youtube,
    required String facebook,
  }) async {}
  @override
  List<ContenuMedia> contenus(RubriqueMedia rubrique) => switch (rubrique) {
        RubriqueMedia.actualites => const [
            ContenuMedia(
              id: 'a1',
              rubrique: RubriqueMedia.actualites,
              titre: 'Actualité de test',
              texte: 'Texte de test.',
              source: 'actualites',
            ),
          ],
        _ => const [],
      };
  @override
  List<ContenuMedia> get moderationTemoignages => const [];
  @override
  List<ContenuMedia> get calendrier => const [
        ContenuMedia(
          id: 'c1',
          rubrique: RubriqueMedia.enseignements,
          titre: 'Enseignement programmé de test',
          statut: 'en_moderation',
          source: 'enseignements',
        ),
      ];
  @override
  QualiteLectureMedia get qualite => QualiteLectureMedia.economie;
  @override
  Future<void> definirQualite(QualiteLectureMedia qualite) async {}
  @override
  Future<void> publier({
    required RubriqueMedia rubrique,
    required String titre,
    String texte = '',
    required StatutPublicationMedia statut,
    DateTime? programmeeLe,
  }) async {}
  @override
  Future<void> modererCalendrier(ContenuMedia element, bool approuver) async {}
  @override
  Future<void> modererTemoignage(ContenuMedia element, bool approuver) async {}
  @override
  Future<void> definirLienFacebook(String lien) async {}
}

Member _membre({String nom = 'Jean Emmanuel Koffi Test'}) => Member(
      nom,
      'CP-JT-0001',
      'Abidjan',
      DateTime(2026, 1, 10),
      fonction: 'Membre',
      statutAdhesion: 'validee',
    );

void main() {
  test('rubriques Média : Parole Vivante phare, liste fermée', () {
    expect(RubriqueMedia.values.map((r) => r.code), [
      'parole_vivante',
      'enseignements',
      'actualites',
      'temoignages',
      'directs',
    ]);
    expect(RubriqueMedia.depuisCode('inconnue'), RubriqueMedia.paroleVivante);
  });

  test('partage Facebook et qualité Économie par défaut', () {
    expect(
      adressePartageFacebook('https://exemple.test/contenu'),
      contains('facebook.com/sharer/sharer.php?u='),
    );
    expect(QualiteLectureMedia.depuisCode(null), QualiteLectureMedia.economie);
    expect(QualiteLectureMedia.depuisCode('standard'),
        QualiteLectureMedia.standard);
  });

  test('contenus depuis les routes existantes, sans invention', () {
    final enseignement = contenuMediaDepuisEnseignement({
      'id': 'e1',
      'titre': 'Titre',
      'rubrique': 'enseignements',
      'statut_publication': 'publie',
    });
    expect(enseignement.rubrique, RubriqueMedia.enseignements);
    final direct = contenuMediaDepuisDirect({
      'id': 'd1',
      'titre': 'Direct de test',
      'url_direct': '',
      'url_replay': 'https://exemple.test/replay',
      'statut': 'terminé',
    });
    expect(direct.lien, 'https://exemple.test/replay');
  });

  testWidgets('page Média : icône MC, tutelle, trois entrées, membre',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: PageMediaChretien(
        service: _FauxServiceMedia(),
        rubriqueInitiale: RubriqueMedia.actualites,
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.byType(IconeMediaChretien), findsOneWidget);
    expect(find.text('Média Chrétien'), findsOneWidget);
    expect(
      find.text('Département sous tutelle de CONNEXION PROPHÉTIQUE'),
      findsOneWidget,
    );
    // Trois entrées seulement. Actualités arrive en filtre
    // dans Enseignements, plus en rubrique séparée.
    expect(find.text('Parole Vivante ★'), findsOneWidget);
    expect(find.text('Directs'), findsOneWidget);
    expect(find.text('Actualité de test'), findsOneWidget);
    expect(find.text('Qualité de lecture'), findsOneWidget);
    expect(find.text('Économie'), findsOneWidget);
    // Publication et calendrier côté structure seulement.
    expect(find.text('Publication de la structure'), findsNothing);
    expect(find.text('Calendrier éditorial'), findsNothing);
  });

  testWidgets('carte : nom premier, une ligne, recto et verso 320 px',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: Center(
          child: SizedBox(
            width: 320,
            child: CartePremium(membre: _membre()),
          ),
        ),
      ),
    ));
    await tester.pump();
    expect(find.text('1. NOM COMPLET'), findsOneWidget);
    expect(find.text('2. N° MEMBRE'), findsOneWidget);
    final nom = tester.widget<Text>(find.text('Jean Emmanuel Koffi Test'));
    expect(nom.maxLines, 1);
    expect(nom.overflow, isNull);
    expect(tester.takeException(), isNull);

    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: Center(
          child: SizedBox(
            width: 320,
            child: CartePremium(membre: _membre(), verso: true),
          ),
        ),
      ),
    ));
    await tester.pump();
    expect(find.text('Jean Emmanuel Koffi Test'), findsOneWidget);
    expect(find.text('CP-JT-0001'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('matricule copiable sans retourner la carte', (tester) async {
    var copies = 0;
    var retours = 0;
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: CartePremium(
          membre: _membre(),
          onTap: () => retours++,
          onCopierMatricule: () => copies++,
        ),
      ),
    ));
    await tester.pump();
    await tester.tap(find.text('CP-JT-0001'));
    await tester.pump();
    expect(copies, 1);
    expect(retours, 0);
  });

  testWidgets('présenter ma carte : QR plein écran, hors ligne',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: PagePresentationCarte(
        membre: _membre(),
        etat: EtatCarte.validee,
      ),
    ));
    await tester.pump();
    expect(find.text('Présenter ma carte'), findsOneWidget);
    expect(find.text('Jean Emmanuel Koffi Test'), findsOneWidget);
    expect(find.byType(QrImageView), findsOneWidget);
    expect(find.textContaining('Vérification hors ligne'), findsOneWidget);
  });

  test('expiration : rappel à 60 jours, PDF depuis PNG', () {
    final membre = _membre();
    expect(
      joursAvantExpirationCarte(membre, maintenant: DateTime(2026, 12, 11)),
      30,
    );
    expect(
      rappelExpirationCarte(membre, maintenant: DateTime(2026, 12, 11)),
      isTrue,
    );
    expect(
      rappelExpirationCarte(membre, maintenant: DateTime(2026, 6, 1)),
      isFalse,
    );
    final image = img.Image(width: 20, height: 10);
    img.fill(image, color: img.ColorRgb8(11, 21, 43));
    final png = Uint8List.fromList(img.encodePng(image));
    final pdf = pdfDepuisPngCarte(png);
    expect(pdf, isNotNull);
    expect(String.fromCharCodes(pdf!.take(8)), '%PDF-1.4');
  });

  test('traductions EN des lots A et B', () {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    expect(tr('Média Chrétien'), 'Christian Media');
    expect(tr('Présenter ma carte'), 'Present my card');
    expect(tr('Économie'), 'Economy');
    expect(tr('Calendrier éditorial'), 'Editorial calendar');
  });
}
