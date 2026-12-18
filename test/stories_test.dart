// Tests des stories de 24 heures, 17 nov. 2026 : modèle,
// visibilité de la bande et rendu de la bande avec un client
// simulé, sans serveur ni réseau.
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/magnetophone.dart';
import 'package:connexion_prophetique/stories.dart';

/// Client simulé pour la visionneuse : prières et réponse
/// audio, sans serveur ni réseau.
class _ClientVisionneuseFaux extends ApiClient {
  int appelsPrier = 0;
  int appelsReponse = 0;
  int compteur = 24;
  bool aiJePrie = false;
  List<int>? derniersOctetsReponse;
  String? dernierNomReponse;

  @override
  Future<Map<String, dynamic>> prieresStory(String id) async =>
      {'compteur': compteur, 'ai_je_prie': aiJePrie};

  @override
  Future<Map<String, dynamic>> prierStory(String id) async {
    appelsPrier++;
    compteur++;
    aiJePrie = true;
    return {'compteur': compteur, 'ai_je_prie': true};
  }

  @override
  Future<Map<String, dynamic>> repondreAudioStory({
    required String id,
    required List<int> bytes,
    required String filename,
  }) async {
    appelsReponse++;
    derniersOctetsReponse = bytes;
    dernierNomReponse = filename;
    return {'ok': true};
  }
}

/// Enregistreur simulé pour la réponse audio : un son webm
/// de 5 s, comme celui de la création de story.
class _EnregistreurReponseFaux implements EnregistreurAudio {
  @override
  Stream<double> get niveaux => const Stream<double>.empty();

  @override
  Future<bool> demarrer() async => true;

  @override
  Future<void> mettreEnPause() async {}

  @override
  Future<void> reprendre() async {}

  @override
  Future<SonEnregistre?> arreter() async => SonEnregistre(
        octets: Uint8List.fromList([0x1A, 0x45, 0xDF, 0xA3]),
        mime: 'audio/webm',
        dureeMs: 5000,
      );

  @override
  Future<void> annuler() async {}

  @override
  Future<void> liberer() async {}
}

void main() {
  group('Story, modèle', () {
    test('fromJson complet, prénom de l’auteur', () {
      final story = Story.fromJson({
        'id': '11111111-1111-1111-1111-111111111111',
        'type': 'video',
        'url': 'https://exemple/abc?sig=1',
        'auteur_nom': 'ANIBE AXEL',
        'etablissement_nom': 'Céleste',
        'cree_le': '2026-11-17T12:00:00.000Z',
        'expire_le': '2027-11-18T12:00:00.000Z',
      });
      expect(story.id, '11111111-1111-1111-1111-111111111111');
      expect(story.estVideo, true);
      expect(story.prenomAuteur, 'ANIBE');
      expect(story.etablissementNom, 'Céleste');
      expect(story.expiree, false);
    });

    test('fromJson minimal, valeurs par défaut', () {
      final story = Story.fromJson({'id': 'x', 'url': 'https://exemple/x'});
      expect(story.type, 'photo');
      expect(story.estVideo, false);
      expect(story.prenomAuteur, '');
      expect(story.expiree, false);
    });

    test('expirée quand la limite est dépassée', () {
      final story = Story.fromJson({
        'id': 'x',
        'url': 'https://exemple/x',
        'expire_le':
            DateTime.now().subtract(const Duration(hours: 1)).toIso8601String(),
      });
      expect(story.expiree, true);
    });

    test('fromJson avec verset, texte et référence', () {
      final story = Story.fromJson({
        'id': 'x',
        'url': 'https://exemple/x',
        'verset_texte': 'L’Éternel est mon berger, je ne manque de rien.',
        'verset_reference': 'Psaume 23, 1',
      });
      expect(story.aVerset, true);
      expect(
          story.versetTexte, 'L’Éternel est mon berger, je ne manque de rien.');
      expect(story.versetReference, 'Psaume 23, 1');
    });

    test('fromJson sans verset, aVerset faux', () {
      final story = Story.fromJson({'id': 'x', 'url': 'https://exemple/x'});
      expect(story.aVerset, false);
      expect(story.versetIntegre, false);
    });

    test('fromJson verset intégré, story Verset', () {
      final story = Story.fromJson({
        'id': 'x',
        'url': 'https://exemple/x',
        'verset_texte': 'L’Éternel est mon berger, je ne manque de rien.',
        'verset_reference': 'Psaumes 23:1',
        'verset_integre': true,
      });
      expect(story.aVerset, true);
      expect(story.versetIntegre, true);
    });
  });

  group('Prières, lecture des réponses serveur', () {
    test('compteur et ai_je_prie', () {
      expect(compteurPrieresDepuis({'compteur': 24, 'ai_je_prie': false}), 24);
      expect(aiJePrieDepuis({'compteur': 24, 'ai_je_prie': true}), true);
      expect(aiJePrieDepuis({'compteur': 24, 'ai_je_prie': false}), false);
    });

    test('réponse vide, compteur null et jamais prié', () {
      expect(compteurPrieresDepuis({}), isNull);
      expect(aiJePrieDepuis({}), false);
    });
  });

  group('Réponse audio, plafond de 30 s', () {
    test('30 s exactement, valable', () {
      final son = SonEnregistre(
        octets: Uint8List.fromList([1, 2]),
        mime: 'audio/mp4',
        dureeMs: 30000,
      );
      expect(reponseAudioStoryValide(son), isTrue);
      expect(dureeMaxReponseAudioStory.inSeconds, 30);
    });

    test('plus de 30 s, refusée', () {
      final son = SonEnregistre(
        octets: Uint8List.fromList([1, 2]),
        mime: 'audio/mp4',
        dureeMs: 30001,
      );
      expect(reponseAudioStoryValide(son), isFalse);
    });

    test('son vide, refusé', () {
      final son = SonEnregistre(
        octets: Uint8List(0),
        mime: 'audio/mp4',
        dureeMs: 1000,
      );
      expect(reponseAudioStoryValide(son), isFalse);
    });
  });

  group('Stories, visibilité de la bande', () {
    test('cachée sans story et sans droit de publication', () {
      expect(storiesBandeVisible(peutPublier: false, stories: []), false);
    });

    test('visible avec des stories, même sans publication', () {
      final stories = [Story(id: 'x', type: 'photo', url: 'https://exemple/x')];
      expect(storiesBandeVisible(peutPublier: false, stories: stories), true);
    });

    test('visible pour la structure, même sans story', () {
      expect(storiesBandeVisible(peutPublier: true, stories: []), true);
    });
  });

  group('Regroupement par auteur, réécriture 22 nov. 2026', () {
    test('deux stories du même auteur, un seul groupe', () {
      final stories = [
        Story(
            id: 'a',
            type: 'photo',
            url: 'https://exemple/a',
            auteurNom: 'ANIBE AXEL'),
        Story(
            id: 'b',
            type: 'video',
            url: 'https://exemple/b',
            auteurNom: 'ANIBE AXEL'),
      ];
      final groupes = grouperStoriesParAuteur(stories);
      expect(groupes.length, 1);
      expect(groupes.first.length, 2);
      expect(groupes.first.first.id, 'a');
    });

    test('deux auteurs, deux groupes, dans l’ordre de la plus récente', () {
      final stories = [
        Story(
            id: 'a',
            type: 'photo',
            url: 'https://exemple/a',
            auteurNom: 'ANIBE AXEL'),
        Story(
            id: 'b',
            type: 'photo',
            url: 'https://exemple/b',
            auteurNom: 'MEL EMMANUEL'),
        Story(
            id: 'c',
            type: 'photo',
            url: 'https://exemple/c',
            auteurNom: 'ANIBE AXEL'),
      ];
      final groupes = grouperStoriesParAuteur(stories);
      expect(groupes.length, 2);
      expect(groupes.first.first.auteurNom, 'ANIBE AXEL');
      expect(groupes.last.first.auteurNom, 'MEL EMMANUEL');
    });

    test('auteur sans nom, chaque story garde son cercle', () {
      final stories = [
        Story(id: 'a', type: 'photo', url: 'https://exemple/a'),
        Story(id: 'b', type: 'photo', url: 'https://exemple/b'),
      ];
      expect(grouperStoriesParAuteur(stories).length, 2);
    });
  });

  group('fetchStories, jamais d’erreur, réécriture 22 nov. 2026', () {
    test('serveur en erreur, liste vide sans lever', () async {
      final client = ApiClient(
        client: MockClient((request) async => http.Response('Erreur', 500)),
      );
      final stories = await client.fetchStories();
      expect(stories, isEmpty);
    });

    test('réseau en échec, liste vide sans lever', () async {
      final client = ApiClient(
        client: MockClient(
            (request) async => throw http.ClientException('hors ligne')),
      );
      final stories = await client.fetchStories();
      expect(stories, isEmpty);
    });

    test('adresse de lecture par l’API, jamais R2 direct, carte 153', () async {
      const id = '11111111-1111-1111-1111-111111111111';
      final client = ApiClient(
        client: MockClient((request) async => http.Response(
              jsonEncode({
                'stories': [
                  {
                    'id': id,
                    'type': 'photo',
                    'url':
                        'https://connexion-prophetique.onrender.com/stories/$id/media',
                    'auteur_nom': 'ANIBE AXEL',
                    'etablissement_nom': 'Céleste',
                    'expire_le': DateTime.now()
                        .add(const Duration(hours: 2))
                        .toIso8601String(),
                  },
                ],
                'r2': true
              }),
              200,
            )),
      );
      final stories = await client.fetchStories();
      expect(stories.length, 1);
      final url = stories.first['url'] as String;
      expect(
          url, 'https://connexion-prophetique.onrender.com/stories/$id/media');
      expect(url.contains('r2.cloudflarestorage.com'), isFalse);
    });
  });

  group('StoriesStrip, rendu avec client simulé', () {
    ApiClient clientAvec(List<dynamic> stories, {int statut = 200}) {
      return ApiClient(
        client: MockClient((request) async {
          if (request.url.path == '/stories') {
            return http.Response(
                jsonEncode({'stories': stories, 'r2': true}), statut);
          }
          return http.Response('Introuvable', 404);
        }),
      );
    }

    final deuxStories = [
      {
        'id': 'a',
        'type': 'video',
        'url': 'https://exemple/a?sig=1',
        'auteur_nom': 'ANIBE AXEL',
        'etablissement_nom': 'Céleste',
        'expire_le':
            DateTime.now().add(const Duration(hours: 2)).toIso8601String(),
      },
      {
        'id': 'b',
        'type': 'video',
        'url': 'https://exemple/b?sig=1',
        'auteur_nom': 'MEL EMMANUEL',
        'etablissement_nom': '',
        'expire_le':
            DateTime.now().add(const Duration(hours: 2)).toIso8601String(),
      },
    ];

    testWidgets(
        'deux stories, deux cercles avec les prénoms, sans bouton publier',
        (tester) async {
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(
                client: clientAvec(deuxStories), peutPublier: false)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('ANIBE'), findsOneWidget);
      expect(find.text('MEL'), findsOneWidget);
      expect(find.text('Publier'), findsNothing);
      expect(find.byIcon(Icons.play_arrow), findsNWidgets(2));
    });

    testWidgets('structure sans story, bouton publier visible', (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(client: clientAvec([]), peutPublier: true)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Créer une story'), findsOneWidget);
      expect(find.byIcon(LucideIcons.camera), findsOneWidget);
    });

    testWidgets('carte Créer une story Facebook', (tester) async {
      tester.view.physicalSize = const Size(390, 844);
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(client: clientAvec([]), peutPublier: true)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Créer une story'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('membre sans story, bande cachée', (tester) async {
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(client: clientAvec([]), peutPublier: false)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Publier'), findsNothing);
      expect(find.byIcon(Icons.play_arrow), findsNothing);
    });

    testWidgets('serveur en erreur, bande cachée sans planter', (tester) async {
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(
                client: clientAvec([], statut: 500), peutPublier: false)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('Publier'), findsNothing);
    });

    testWidgets(
        'une ligne mal formée, les autres stories s’affichent quand même',
        (tester) async {
      final melange = [
        {
          'id': 'a',
          'type': 'video',
          'url': 'https://exemple/a?sig=1',
          'auteur_nom': 'ANIBE AXEL',
          'etablissement_nom': 'Céleste',
          'expire_le':
              DateTime.now().add(const Duration(hours: 2)).toIso8601String(),
        },
        'ligne mal formée, pas un objet',
      ];
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body:
                StoriesStrip(client: clientAvec(melange), peutPublier: false)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('ANIBE'), findsOneWidget);
      expect(find.byIcon(Icons.play_arrow), findsOneWidget);
    });

    testWidgets('deux stories du même auteur, un seul cercle ANIBE',
        (tester) async {
      final deuxMemeAuteur = [
        {
          'id': 'a',
          'type': 'photo',
          'url': 'https://exemple/a?sig=1',
          'auteur_nom': 'ANIBE AXEL',
          'etablissement_nom': 'Céleste',
          'expire_le':
              DateTime.now().add(const Duration(hours: 2)).toIso8601String(),
        },
        {
          'id': 'b',
          'type': 'video',
          'url': 'https://exemple/b?sig=1',
          'auteur_nom': 'ANIBE AXEL',
          'etablissement_nom': 'Céleste',
          'expire_le':
              DateTime.now().add(const Duration(hours: 2)).toIso8601String(),
        },
      ];
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
            body: StoriesStrip(
                client: clientAvec(deuxMemeAuteur), peutPublier: false)),
      ));
      await tester.pumpAndSettle();
      expect(find.text('ANIBE'), findsOneWidget);
    });
  });

  group('StoryViewerPage, innovations 28 nov. 2026', () {
    setUp(() {
      SharedPreferences.setMockInitialValues({});
    });

    List<Story> deuxStories() => [
          Story(
            id: 'a',
            type: 'photo',
            url: 'https://exemple/a',
            auteurNom: 'ANIBE AXEL',
            versetTexte: 'L’Éternel est mon berger, je ne manque de rien.',
            versetReference: 'Psaume 23, 1',
          ),
          Story(
            id: 'b',
            type: 'photo',
            url: 'https://exemple/b',
            auteurNom: 'MEL EMMANUEL',
          ),
        ];

    Future<void> ouvrirVisionneuse(
        WidgetTester tester, _ClientVisionneuseFaux client) async {
      await tester.pumpWidget(MaterialApp(
        home: StoryViewerPage(
          stories: deuxStories(),
          index: 0,
          client: client,
          enregistreurReponse: _EnregistreurReponseFaux(),
        ),
      ));
      // La lecture du compteur est asynchrone, sans attendre
      // les 5 s de la photo, sinon le lecteur avance tout seul.
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 200));
    }

    testWidgets('verset affiché, Écouter, Prier avec compteur, Répondre',
        (tester) async {
      final client = _ClientVisionneuseFaux();
      await ouvrirVisionneuse(tester, client);
      expect(find.text('« L’Éternel est mon berger, je ne manque de rien. »'),
          findsOneWidget);
      expect(find.text('PSAUME 23, 1'), findsOneWidget);
      expect(find.text('Écouter le verset'), findsOneWidget);
      expect(find.text('Prier avec l’auteur · 24'), findsOneWidget);
      expect(find.text('Répondre en audio'), findsOneWidget);
      expect(find.text('ANIBE'), findsOneWidget);
    });

    testWidgets('story Verset : texte dans l’image, pas de doublon en dessous',
        (tester) async {
      final client = _ClientVisionneuseFaux();
      await tester.pumpWidget(MaterialApp(
        home: StoryViewerPage(
          stories: [
            Story(
              id: 'v',
              type: 'photo',
              url: 'https://exemple/v',
              auteurNom: 'ANIBE AXEL',
              versetTexte: 'L’Éternel est mon berger, je ne manque de rien.',
              versetReference: 'Psaumes 23:1',
              versetIntegre: true,
            ),
          ],
          index: 0,
          client: client,
          enregistreurReponse: _EnregistreurReponseFaux(),
        ),
      ));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 200));
      // Le texte et la référence sont dans l'image, pas
      // de deuxième affichage en dessous.
      expect(find.text('« L’Éternel est mon berger, je ne manque de rien. »'),
          findsNothing);
      expect(find.text('PSAUMES 23:1'), findsNothing);
      // Les boutons restent, Écouter joue la référence
      // stockée.
      expect(find.text('Écouter le verset'), findsOneWidget);
      expect(find.text('Prier avec l’auteur · 24'), findsOneWidget);
      expect(find.text('Répondre en audio'), findsOneWidget);
    });

    testWidgets('prier une seule fois par membre et par story', (tester) async {
      final client = _ClientVisionneuseFaux();
      await ouvrirVisionneuse(tester, client);
      await tester.tap(find.text('Prier avec l’auteur · 24'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 200));
      expect(client.appelsPrier, 1);
      expect(find.text('Tu as prié · 25'), findsOneWidget);
      // Deuxième appui, le bouton est éteint, aucun appel.
      await tester.tap(find.text('Tu as prié · 25'));
      await tester.pump();
      expect(client.appelsPrier, 1);
      // Le serveur dit que le membre n’a jamais prié, l’état
      // local garde quand même la prière.
      client.aiJePrie = false;
      await ouvrirVisionneuse(tester, client);
      expect(find.text('Tu as prié · 25'), findsOneWidget);
      expect(client.appelsPrier, 1);
    });

    testWidgets('réponse audio : enregistrement puis envoi, 5 s',
        (tester) async {
      final client = _ClientVisionneuseFaux();
      await ouvrirVisionneuse(tester, client);
      await tester.tap(find.text('Répondre en audio'));
      await tester.pumpAndSettle();
      expect(
          find.text('30 s au plus. Seul l’auteur l’entendra.'), findsOneWidget);
      await tester.tap(find.text('Enregistrer'));
      await tester.pumpAndSettle();
      expect(find.textContaining('Arrêter'), findsOneWidget);
      await tester.tap(find.text('Arrêter'));
      await tester.pumpAndSettle();
      expect(find.text('Retirer l’audio'), findsOneWidget);
      await tester.tap(find.text('Envoyer'));
      // La feuille se ferme, puis la confirmation s'affiche.
      // Pas de pumpAndSettle : il ferait défiler les 4 s de
      // la confirmation et elle aurait déjà disparu.
      await tester.pump(const Duration(milliseconds: 800));
      await tester.pump();
      expect(client.appelsReponse, 1);
      expect(client.dernierNomReponse, 'reponse-audio.webm');
      expect(client.derniersOctetsReponse, [0x1A, 0x45, 0xDF, 0xA3]);
      expect(find.text('Réponse envoyée à l’auteur.'), findsOneWidget);
    });
  });
}
