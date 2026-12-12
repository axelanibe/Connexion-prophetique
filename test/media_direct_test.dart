// Tests Média restructuré, direct automatique et icône MC,
// 11 déc. 2026. Trois entrées membre, filtres et recherche
// dans Enseignements, accueil rangé, état du direct honnête,
// Facebook intégré ou ouvrir jamais les deux, icône SVG
// lisible 24, 32 et 48 px en clair et en sombre.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/nouveau/icone_media.dart';
import 'package:connexion_prophetique/nouveau/lecteur_direct.dart';
import 'package:connexion_prophetique/nouveau/modeles_media.dart';
import 'package:connexion_prophetique/nouveau/page_media_chretien.dart';
import 'package:connexion_prophetique/nouveau/service_media.dart';

ContenuMedia _contenu(
  String id,
  RubriqueMedia rubrique,
  String titre, {
  String source = 'enseignements',
  DateTime? date,
}) {
  return ContenuMedia(
    id: id,
    rubrique: rubrique,
    titre: titre,
    texte: 'Texte de $titre.',
    lien: 'https://exemple.test/$id',
    date: date ?? DateTime(2026, 12, 10),
    source: source,
  );
}

class _FauxService implements ServiceMediaChretien {
  _FauxService({this.etat});

  final EtatDirectMedia? etat;
  final envoyes = <String>[];

  final _flux = [
    _contenu('e1', RubriqueMedia.enseignements, 'Enseignement foi'),
    _contenu('a1', RubriqueMedia.actualites, 'Actualité camp',
        source: 'actualites'),
    _contenu('t1', RubriqueMedia.temoignages, 'Témoignage guérison',
        source: 'temoignages'),
    _contenu('r1', RubriqueMedia.enseignements, 'Culte rediffusé',
        source: 'directs'),
  ];

  @override
  Future<void> charger() async {}
  @override
  bool get aEchoue => false;
  @override
  bool get estStructure => false;
  @override
  bool get estAdminGeneral => false;
  @override
  String get lienFacebook => lienFacebookMediaDefaut;
  @override
  String get lienYoutube => lienYoutubeMediaDefaut;
  @override
  List<ContenuMedia> contenus(RubriqueMedia rubrique) =>
      _flux.where((c) => c.rubrique == rubrique).toList();
  @override
  List<ContenuMedia> fluxEnseignements(
    FiltreEnseignements filtre,
    String recherche,
  ) =>
      [
        for (final c in _flux)
          if (contenuMediaVisible(c, filtre, recherche)) c,
      ];
  @override
  ContenuMedia? get aLaUne => _flux.first;
  @override
  List<ContenuMedia> get derniersEnseignements => _flux.take(3).toList();
  @override
  EtatDirectMedia? get etatDirect => etat;
  @override
  List<MessageDirectMedia> get messagesDirect => const [
        MessageDirectMedia(id: 'm1', auteur: 'Marie', texte: 'Amen'),
        MessageDirectMedia(id: 'm2', auteur: '', texte: '', masque: true),
      ];
  @override
  List<MessageDirectMedia> get messagesDirectModeration => messagesDirect;
  @override
  RepriseMedia? get reprise => const RepriseMedia(
        titre: 'Enseignement foi',
        lien: 'https://exemple.test/e1',
      );
  @override
  Future<void> enregistrerReprise(ContenuMedia contenu) async {}
  @override
  Future<void> envoyerMessageDirect(String texte) async =>
      envoyes.add(texte);
  @override
  Future<void> modererMessageDirect(String id, bool masque) async {}
  @override
  Future<void> definirLiensDirect({
    required String youtube,
    required String facebook,
  }) async {}
  @override
  List<ContenuMedia> get moderationTemoignages => const [];
  @override
  List<ContenuMedia> get calendrier => const [];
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

EtatDirectMedia _etat({bool youtubeDirect = false, bool facebookDirect = false}) {
  return EtatDirectMedia(
    youtube: SourceDirectMedia(
      etat: youtubeDirect ? 'en_direct' : 'hors_direct',
      titre: youtubeDirect ? 'Culte en direct' : '',
      urlDirect:
          youtubeDirect ? 'https://www.youtube.com/watch?v=abc12345678' : '',
      urlIntegration: youtubeDirect
          ? 'https://www.youtube.com/embed/abc12345678?rel=0'
          : '',
      urlChaine: lienYoutubeMediaDefaut,
      videoId: youtubeDirect ? 'abc12345678' : '',
      source: 'page_publique',
    ),
    facebook: SourceDirectMedia(
      etat: facebookDirect ? 'en_direct' : 'inconnu',
      titre: facebookDirect ? 'Direct Facebook' : '',
      urlDirect: facebookDirect
          ? 'https://www.facebook.com/CILE2022/videos/123/'
          : '',
      urlIntegration: facebookDirect
          ? 'https://www.facebook.com/plugins/video.php?href=x'
          : '',
      urlChaine: lienFacebookMediaDefaut,
      source: facebookDirect ? 'cultes_direct' : 'aucune',
    ),
    prochain: _contenu('p1', RubriqueMedia.directs, 'Culte de dimanche',
        source: 'directs', date: DateTime(2026, 12, 13)),
  );
}

void main() {
  test('modèles direct : lecture serveur, inconnu honnête', () {
    final etat = etatDirectMediaDepuisServeur({
      'youtube': {
        'etat': 'en_direct',
        'video_id': 'abc12345678',
        'url_direct': 'https://www.youtube.com/watch?v=abc12345678',
        'url_integration': 'https://www.youtube.com/embed/abc12345678?rel=0',
        'url_chaine': lienYoutubeMediaDefaut,
        'source': 'page_publique',
      },
      'facebook': {'etat': 'inconnu', 'url_page': lienFacebookMediaDefaut},
      'prochain': {
        'id': 'p1',
        'titre': 'Culte',
        'date': '2026-12-13',
        'statut': 'à venir',
      },
      'rediffusions': [
        {
          'id': 'r1',
          'titre': 'Culte passé',
          'date': '2026-12-06',
          'url_replay': 'https://www.youtube.com/watch?v=abc12345678',
          'statut': 'terminé',
        },
      ],
    });
    expect(etat.enDirect, isTrue);
    expect(etat.facebook.inconnu, isTrue);
    expect(etat.prochain?.titre, 'Culte');
    expect(etat.rediffusions.single.rubrique, RubriqueMedia.enseignements);
    expect(etat.rediffusions.single.source, 'directs');
    expect(integrationDirectAutorisee(etat.youtube.urlIntegration), isTrue);
    expect(integrationDirectAutorisee('https://exemple.test/embed'), isFalse);
  });

  test('filtres Enseignements et recherche', () {
    final service = _FauxService();
    expect(
      service
          .fluxEnseignements(FiltreEnseignements.actualites, '')
          .map((c) => c.id),
      ['a1'],
    );
    expect(
      service
          .fluxEnseignements(FiltreEnseignements.temoignages, '')
          .map((c) => c.id),
      ['t1'],
    );
    expect(
      service.fluxEnseignements(FiltreEnseignements.tous, 'foi').map((c) => c.id),
      ['e1'],
    );
    // La rediffusion rangée dans Enseignements passe le
    // filtre Enseignements.
    expect(
      service
          .fluxEnseignements(FiltreEnseignements.enseignements, '')
          .map((c) => c.id),
      contains('r1'),
    );
  });

  testWidgets('accueil média rangé, trois entrées, aucune publication',
      (tester) async {
    tester.view.physicalSize = const Size(800, 1800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(MaterialApp(
      home: PageMediaChretien(service: _FauxService(etat: _etat())),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Parole Vivante ★'), findsOneWidget);
    expect(find.text('Enseignements'), findsWidgets);
    expect(find.text('Directs'), findsOneWidget);
    expect(find.text('À la une'), findsOneWidget);
    expect(find.text("Continuer l'écoute"), findsOneWidget);
    expect(find.text('Derniers enseignements'), findsOneWidget);
    expect(find.text('Prochain direct'), findsOneWidget);
    expect(find.text('Publication de la structure'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('directs hors direct : Facebook inconnu, ouvrir seulement',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: PageMediaChretien(
        service: _FauxService(etat: _etat()),
        rubriqueInitiale: RubriqueMedia.directs,
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Pas de direct en ce moment.'), findsOneWidget);
    expect(find.text('État du direct inconnu pour le moment.'), findsOneWidget);
    expect(find.text('Ouvrir Facebook'), findsOneWidget);
    expect(find.text('Regarder ici'), findsNothing);
    await tester.scrollUntilVisible(
      find.text('Chat du direct'),
      200,
      scrollable: find.byType(Scrollable).last,
    );
    await tester.scrollUntilVisible(
      find.textContaining('Amen', findRichText: true),
      200,
      scrollable: find.byType(Scrollable).last,
    );
    expect(find.textContaining('Amen', findRichText: true), findsOneWidget);
    expect(find.text('Message masqué par la structure.'), findsOneWidget);
  });

  testWidgets('direct YouTube : lecteur intégré au toucher, Facebook ouvrir',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: PageMediaChretien(
        service: _FauxService(etat: _etat(youtubeDirect: true)),
        rubriqueInitiale: RubriqueMedia.directs,
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Culte en direct'), findsOneWidget);
    expect(find.text('Regarder ici'), findsOneWidget);
    // Facebook sans vidéo réelle, ouvrir seulement, jamais
    // intégré en plus.
    expect(find.text('Ouvrir Facebook'), findsOneWidget);
  });

  testWidgets('direct Facebook intégré : pas de bouton ouvrir Facebook',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: PageMediaChretien(
        service: _FauxService(etat: _etat(facebookDirect: true)),
        rubriqueInitiale: RubriqueMedia.directs,
      ),
    ));
    await tester.pump();
    await tester.pump();
    expect(find.text('Direct Facebook'), findsOneWidget);
    expect(find.text('Regarder ici'), findsOneWidget);
    expect(find.text('Ouvrir Facebook'), findsNothing);
  });

  testWidgets('icône MC dessinée 24, 32, 48 px, clair et sombre',
      (tester) async {
    for (final sombre in [false, true]) {
      await tester.pumpWidget(MaterialApp(
        theme: ThemeData(
          brightness: sombre ? Brightness.dark : Brightness.light,
        ),
        home: const Scaffold(
          body: Row(
            children: [
              IconeMediaChretien(taille: 24),
              IconeMediaChretien(taille: 32),
              IconeMediaChretien(taille: 48),
            ],
          ),
        ),
      ));
      await tester.pump();
      expect(find.byType(IconeMediaChretien), findsNWidgets(3));
      expect(
          find.descendant(
              of: find.byType(IconeMediaChretien),
              matching: find.byType(CustomPaint)),
          findsNWidgets(3));
      final tailles = tester
          .widgetList<IconeMediaChretien>(
              find.byType(IconeMediaChretien))
          .map((s) => s.taille)
          .toList();
      expect(tailles, [24, 32, 48]);
      expect(tester.takeException(), isNull);
    }
  });

  test('traductions EN du direct et de l’accueil média', () {
    setCurrentLang('en');
    addTearDown(() => setCurrentLang('fr'));
    expect(tr('En direct maintenant'), 'Live now');
    expect(tr('Prochain direct'), 'Next live stream');
    expect(tr('Ouvrir Facebook'), 'Open Facebook');
    expect(tr("Continuer l'écoute"), 'Continue listening');
    expect(tr('Rediffusions'), 'Replays');
    expect(tr('Média'), 'Media');
  });
}
