// Dictionnaire et personnages bibliques, 9 déc. 2026, maquette
// validée : modèles, mapping de migration, recherche locale,
// badge Nouveau, cache hors ligne. Les données de test sont des
// exemples, jamais le vrai contenu migré, sauf les vérifications
// de fusion qui relisent les constantes locales.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/dictionary.dart';
import 'package:connexion_prophetique/nouveau/donnees_personnages.dart';
import 'package:connexion_prophetique/nouveau/donnees_personnages_78.dart';
import 'package:connexion_prophetique/nouveau/modeles_bible.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';
import 'package:connexion_prophetique/nouveau/service_t18.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

const _motJson = {
  'id': '11111111-1111-4111-8111-111111111111',
  'mot': 'Paix',
  'langue_origine': 'Hébreu',
  'translitteration': 'Shalom',
  'ecriture_originale': 'שָׁלוֹם',
  'definition': 'Paix, plénitude.',
  'reference': 'Nombres 6:26',
  'strong': 'H7965',
  'livre': '',
  'source': 'serveur',
  'cree_le': '2026-12-09T10:00:00.000Z',
  'modifie_le': '2026-12-09T10:00:00.000Z',
};

const _personnageJson = {
  'id': '22222222-2222-4222-8222-222222222222',
  'nom': 'Noé',
  'periode': '',
  'livre_principal': 'Genèse',
  'resume': 'L’homme qui a construit l’arche.',
  'lecon': 'La grâce précède l’œuvre',
  'detail': {
    'role': 'Personnage : Genèse 5-9.',
    'significationNom': 'Noé veut dire repos.',
    'lecons': [
      {
        'titre': 'La grâce précède l’œuvre',
        'texte': 'Tout commence par ce que Dieu donne.',
        'reference': 'Genèse 6:8',
      },
    ],
    'questions': ['Que ferais-tu ?'],
    'verset': 'C’est ce que fit Noé.',
    'referenceVerset': 'Genèse 6:22',
    'priere': 'Seigneur, donne-moi la foi de Noé. Amen.',
    'volume': 1,
    'deuterocanonique': false,
  },
  'reference': 'Genèse 6 à 9',
  'ancien_testament': true,
  'femme': false,
  'source': 'serveur',
  'cree_le': '2026-12-09T10:00:00.000Z',
  'modifie_le': '2026-12-09T10:00:00.000Z',
};


http.Response _reponseJson(Object donnees, [int code = 200]) =>
    http.Response.bytes(
      utf8.encode(jsonEncode(donnees)),
      code,
      headers: {'content-type': 'application/json; charset=utf-8'},
    );

void main() {
  group('Modèles', () {
    test('MotDictionnaire : aller-retour JSON', () {
      final mot = MotDictionnaire.fromJson(_motJson);
      expect(mot.mot, 'Paix');
      expect(mot.langueOrigine, 'Hébreu');
      expect(mot.translitteration, 'Shalom');
      expect(mot.strong, 'H7965');
      expect(mot.creeLe, DateTime.utc(2026, 12, 9, 10));
      final retour = MotDictionnaire.fromJson(mot.toJson());
      expect(retour.mot, 'Paix');
      expect(retour.definition, 'Paix, plénitude.');
      expect(retour.creeLe, mot.creeLe);
    });

    test('MotDictionnaire : sans date, jamais nouveau', () {
      final mot = MotDictionnaire(
        id: 'x',
        mot: 'Paix',
        langueOrigine: 'Hébreu',
        definition: 'Paix.',
      );
      expect(mot.creeLe.millisecondsSinceEpoch, 0);
      expect(
        estEntreeNouvelle(mot.creeLe, DateTime.utc(2026, 12, 9)),
        isFalse,
      );
    });

    test('PersonnageBiblique : aller-retour JSON avec détail', () {
      final personnage = PersonnageBiblique.fromJson(_personnageJson);
      expect(personnage.nom, 'Noé');
      expect(personnage.livrePrincipal, 'Genèse');
      expect(personnage.lecon, 'La grâce précède l’œuvre');
      expect(personnage.lecons, hasLength(1));
      expect(personnage.lecons.first['titre'], 'La grâce précède l’œuvre');
      expect(personnage.questions, ['Que ferais-tu ?']);
      expect(personnage.verset, 'C’est ce que fit Noé.');
      expect(personnage.volume, 1);
      expect(personnage.deuterocanonique, isFalse);
      final retour = PersonnageBiblique.fromJson(personnage.toJson());
      expect(retour.nom, 'Noé');
      expect(retour.detail['role'], 'Personnage : Genèse 5-9.');
    });
  });

  group('Mapping de migration', () {
    test('langue depuis Strong : H hébreu, G grec', () {
      expect(langueOrigineDepuisStrong('H7965'), 'Hébreu');
      expect(langueOrigineDepuisStrong('G26'), 'Grec');
      expect(langueOrigineDepuisStrong('H1984 + H3050'), 'Hébreu');
      expect(langueOrigineDepuisStrong(''), '');
    });

    test('premier livre : premier livre cité dans la référence', () {
      expect(premierLivreReference('Genèse 6 à 9'), 'Genèse');
      expect(
        premierLivreReference('2 Samuel 11 et 12 ; 1 Rois 1 et 2'),
        '2 Samuel',
      );
      expect(premierLivreReference(''), '');
    });

    test('fusion 48 + 76 : 116 lignes, Grâce en hébreu et en grec', () {
      final lignes =
          fusionnerMotsDictionnaire(kBibleDictionary, kBibleBookWords);
      expect(lignes, hasLength(116));
      final graces = lignes.where((m) => m.mot == 'Grâce').toList();
      expect(graces, hasLength(2));
      expect(graces.map((m) => m.strong).toSet(), {'H2580', 'G5485'});
      expect(
        graces.map((m) => m.langueOrigine).toSet(),
        {'Hébreu', 'Grec'},
      );
    });

    test('fusion : Commencement garde le livre et la référence', () {
      final lignes =
          fusionnerMotsDictionnaire(kBibleDictionary, kBibleBookWords);
      final commencement = lignes.singleWhere(
        (m) => m.mot == 'Commencement' && m.strong == 'H7225',
      );
      expect(commencement.livre, 'Genèse');
      expect(commencement.reference, 'Genèse 1:1');
      expect(commencement.definition, contains('Au commencement'));
    });

    test('fusion : Paix une seule ligne, sans livre', () {
      final lignes =
          fusionnerMotsDictionnaire(kBibleDictionary, kBibleBookWords);
      final paix = lignes.where((m) => m.mot == 'Paix').toList();
      expect(paix, hasLength(1));
      expect(paix.first.strong, 'H7965');
      expect(paix.first.livre, isEmpty);
    });

    test('personnage depuis fiche : leçon égale au titre de la première leçon', () {
      final fiche =
          fichesPersonnages.firstWhere((f) => f.nom == 'Noé');
      final personnage = personnageDepuisFiche(fiche);
      expect(personnage.nom, 'Noé');
      expect(personnage.livrePrincipal, 'Genèse');
      expect(personnage.lecon, fiche.lecons.first.titre);
      expect(personnage.periode, isEmpty);
      expect(personnage.ancienTestament, isTrue);
      expect(personnage.detail['lecons'], hasLength(5));
      expect(personnage.detail['planLecture'], hasLength(7));
    });

    test('personnage depuis fiche : sans leçon, leçon vide, jamais inventée', () {
      final fiche =
          fichesPersonnages.firstWhere((f) => f.nom == 'Noé');
      final sansLecon = FichePersonnage(
        nom: fiche.nom,
        role: fiche.role,
        reference: fiche.reference,
        ancienTestament: fiche.ancienTestament,
        femme: fiche.femme,
        resume: fiche.resume,
        significationNom: fiche.significationNom,
        histoire: fiche.histoire,
        lecons: const [],
        questions: fiche.questions,
        verset: fiche.verset,
        referenceVerset: fiche.referenceVerset,
        priere: fiche.priere,
      );
      expect(personnageDepuisFiche(sansLecon).lecon, isEmpty);
    });

    test('personnage depuis fiche 78 : Bath-Schéba, leçon 1, 2 Samuel', () {
      final fiche = fichesPersonnages78
          .firstWhere((f) => f.nom == 'Bath-Schéba');
      final personnage = personnageDepuisFiche(fiche);
      expect(personnage.lecon, 'Leçon 1');
      expect(personnage.livrePrincipal, '2 Samuel');
      expect(personnage.periode, isEmpty);
      expect(personnage.femme, isTrue);
      expect(personnage.detail['planLecture'], isEmpty);
    });
  });

  group('Recherche locale', () {
    final mots = [
      MotDictionnaire(
        id: '1',
        mot: 'Paix',
        langueOrigine: 'Hébreu',
        translitteration: 'Shalom',
        definition: 'Paix, plénitude.',
        strong: 'H7965',
      ),
      MotDictionnaire(
        id: '2',
        mot: 'Grâce',
        langueOrigine: 'Grec',
        translitteration: 'Charis',
        definition: 'Faveur imméritée.',
        strong: 'G5485',
      ),
    ];
    final personnages = [
      PersonnageBiblique(id: '1', nom: 'Noé', resume: 'Arche.'),
      PersonnageBiblique(id: '2', nom: 'Ruth', resume: 'Fidélité.'),
    ];

    test('recherche sans accents, mot et translittération', () {
      expect(rechercherMotsDictionnaire(mots, 'paix'), hasLength(1));
      expect(rechercherMotsDictionnaire(mots, 'shalom'), hasLength(1));
      expect(rechercherMotsDictionnaire(mots, 'GRACE'), hasLength(1));
      expect(rechercherMotsDictionnaire(mots, 'xyz'), isEmpty);
      expect(rechercherMotsDictionnaire(mots, ''), hasLength(2));
    });

    test('recherche personnages sans accents', () {
      expect(
        rechercherPersonnagesBibliques(personnages, 'noe'),
        hasLength(1),
      );
      expect(
        rechercherPersonnagesBibliques(personnages, 'fidelite'),
        hasLength(1),
      );
      expect(rechercherPersonnagesBibliques(personnages, ''), hasLength(2));
    });
  });

  group('Badge Nouveau', () {
    test('nouveau après la synchro précédente seulement', () {
      final precedente = DateTime.utc(2026, 12, 5, 10);
      expect(
        estEntreeNouvelle(DateTime.utc(2026, 12, 9, 10), precedente),
        isTrue,
      );
      expect(
        estEntreeNouvelle(DateTime.utc(2026, 12, 1, 10), precedente),
        isFalse,
      );
      expect(
        estEntreeNouvelle(DateTime.utc(2026, 12, 5, 10), precedente),
        isFalse,
      );
      expect(
        estEntreeNouvelle(DateTime.utc(2026, 12, 9, 10), null),
        isFalse,
      );
    });
  });

  group('Cache hors ligne', () {
    test('un 200 stocke la copie locale des mots', () async {
      SharedPreferences.setMockInitialValues({});
      final api = ApiClient(
        client: MockClient((request) async {
          expect(request.url.path, '/dictionnaire');
          return _reponseJson([_motJson]);
        }),
      );
      final mots = await api.fetchDictionnaireMots();
      expect(mots, hasLength(1));
      expect(mots.first.mot, 'Paix');
      final prefs = await SharedPreferences.getInstance();
      final brut = prefs.getString('dictionnaire_mots_cache_json');
      expect(jsonDecode(brut!) as List, hasLength(1));
    });

    test('une erreur serveur renvoie la copie locale', () async {
      SharedPreferences.setMockInitialValues({
        'dictionnaire_mots_cache_json': jsonEncode([_motJson]),
        'personnages_bibliques_cache_json': jsonEncode([_personnageJson]),
      });
      final api = ApiClient(
        client: MockClient(
          (request) async => http.Response('erreur', 500),
        ),
      );
      final mots = await api.fetchDictionnaireMots();
      expect(mots, hasLength(1));
      expect(mots.first.mot, 'Paix');
      final personnages = await api.fetchPersonnagesBibliques();
      expect(personnages, hasLength(1));
      expect(personnages.first.nom, 'Noé');
    });

    test('sans serveur ni copie, l erreur remonte', () async {
      SharedPreferences.setMockInitialValues({});
      final api = ApiClient(
        client: MockClient(
          (request) async => http.Response('erreur', 500),
        ),
      );
      await expectLater(api.fetchDictionnaireMots(), throwsA(isA<ApiException>()));
      await expectLater(
        api.fetchPersonnagesBibliques(),
        throwsA(isA<ApiException>()),
      );
    });

    test('synchroniser : horodatages avancés seulement sur réponse serveur', () async {
      SharedPreferences.setMockInitialValues({});
      final api = ApiClient(
        client: MockClient((request) async {
          if (request.url.path == '/dictionnaire') {
            return _reponseJson([_motJson]);
          }
          if (request.url.path == '/personnages-bibliques') {
            return _reponseJson([_personnageJson]);
          }
          return http.Response('introuvable', 404);
        }),
      );
      final (mots, personnages) = await api.synchroniserDictionnaire();
      expect(mots, hasLength(1));
      expect(personnages, hasLength(1));
      var prefs = await SharedPreferences.getInstance();
      final premiere = prefs.getString('dictionnaire_derniere_synchro');
      expect(premiere, isNotNull);
      expect(prefs.getString('dictionnaire_synchro_precedente'), isNull);
      final (mots2, personnages2) = await api.synchroniserDictionnaire();
      expect(mots2, hasLength(1));
      expect(personnages2, hasLength(1));
      prefs = await SharedPreferences.getInstance();
      expect(
        prefs.getString('dictionnaire_synchro_precedente'),
        premiere,
      );
      expect(
        prefs.getString('dictionnaire_derniere_synchro'),
        isNot(premiere),
      );
      final precedente = await api.synchroPrecedenteDictionnaire();
      expect(precedente, isNotNull);
      expect(
        estEntreeNouvelle(
          DateTime.utc(2026, 12, 9, 10),
          precedente,
        ),
        isFalse,
      );
    });

    test('synchroniser hors ligne : horodatages inchangés, cache gardé', () async {
      SharedPreferences.setMockInitialValues({
        'dictionnaire_mots_cache_json': jsonEncode([_motJson]),
        'personnages_bibliques_cache_json': jsonEncode([_personnageJson]),
        'dictionnaire_derniere_synchro': '2026-12-08T10:00:00.000Z',
      });
      final api = ApiClient(
        client: MockClient(
          (request) async => http.Response('erreur', 500),
        ),
      );
      final (mots, personnages) = await api.synchroniserDictionnaire();
      expect(mots, hasLength(1));
      expect(personnages, hasLength(1));
      final prefs = await SharedPreferences.getInstance();
      expect(
        prefs.getString('dictionnaire_derniere_synchro'),
        '2026-12-08T10:00:00.000Z',
      );
      expect(prefs.getString('dictionnaire_synchro_precedente'), isNull);
    });

    test('service admin : charger, publier, supprimer un mot', () async {
      SharedPreferences.setMockInitialValues({});
      final appels = <String>[];
      final api = ApiClient(
        client: MockClient((request) async {
          appels.add('${request.method} ${request.url.path}');
          if (request.url.path == '/dictionnaire') {
            return _reponseJson([_motJson]);
          }
          if (request.url.path == '/personnages-bibliques') {
            return http.Response('[]', 200);
          }
          if (request.url.path == '/admin/dictionnaire') {
            return _reponseJson(_motJson, 201);
          }
          if (request.url.path.startsWith('/admin/dictionnaire/')) {
            return http.Response('{"ok":true}', 200);
          }
          return http.Response('introuvable', 404);
        }),
      );
      final service = ServiceT18Reel(client: api);
      await service.chargerDictionnaireAdmin();
      expect(service.dictionnaireMots, hasLength(1));
      expect(service.erreurDictionnaire, isFalse);
      final publie = await service.publierMotDictionnaire(
        mot: 'Paix',
        langueOrigine: 'Hébreu',
        definition: 'Paix.',
      );
      expect(publie, isTrue);
      final supprime = await service.supprimerMotDictionnaire(
        '11111111-1111-4111-8111-111111111111',
      );
      expect(supprime, isTrue);
      expect(appels, contains('POST /admin/dictionnaire'));
      expect(
        appels,
        contains('DELETE /admin/dictionnaire/11111111-1111-4111-8111-111111111111'),
      );
    });
  });

  group('Page admin', () {
    Future<void> pomper(
      WidgetTester tester, {
      required List<MotDictionnaire> mots,
      required List<PersonnageBiblique> personnages,
    }) async {
      tester.view.physicalSize = const Size(800, 3000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);
      final service = FauxServiceT18()
        ..dictionnaireMots = mots
        ..dictionnairePersonnages = personnages;
      await tester.pumpWidget(
        MaterialApp(
          home: PageDictionnaireAdmin(service: service),
        ),
      );
      await tester.pumpAndSettle();
    }

    testWidgets('formulaires et liste du contenu serveur', (tester) async {
      await pomper(
        tester,
        mots: [
          MotDictionnaire(
            id: '1',
            mot: 'Paix',
            langueOrigine: 'Hébreu',
            definition: 'Paix.',
            creeLe: DateTime.utc(2026, 12, 9),
          ),
        ],
        personnages: [
          PersonnageBiblique(
            id: '2',
            nom: 'Noé',
            resume: 'Arche.',
            livrePrincipal: 'Genèse',
            creeLe: DateTime.utc(2026, 12, 9),
          ),
        ],
      );
      expect(find.text('AJOUTER UN MOT AU DICTIONNAIRE'), findsOneWidget);
      expect(find.text('AJOUTER UN PERSONNAGE BIBLIQUE'), findsOneWidget);
      expect(find.text('CONTENU SUR LE SERVEUR'), findsOneWidget);
      expect(find.text('Paix'), findsOneWidget);
      expect(find.text('Noé'), findsOneWidget);
      expect(find.text('DICTIONNAIRE (1)'), findsOneWidget);
      expect(find.text('PERSONNAGES (1)'), findsOneWidget);
    });

    testWidgets('toucher une ligne charge le formulaire de modification',
        (tester) async {
      await pomper(
        tester,
        mots: [
          MotDictionnaire(
            id: '1',
            mot: 'Paix',
            langueOrigine: 'Hébreu',
            definition: 'Paix.',
            creeLe: DateTime.utc(2026, 12, 9),
          ),
        ],
        personnages: const [],
      );
      await tester.tap(find.text('Paix'));
      await tester.pumpAndSettle();
      expect(find.text('Enregistrer la modification'), findsOneWidget);
      expect(find.text('Annuler la modification'), findsOneWidget);
    });

    testWidgets('suppression confirmée puis message', (tester) async {
      await pomper(
        tester,
        mots: [
          MotDictionnaire(
            id: '1',
            mot: 'Paix',
            langueOrigine: 'Hébreu',
            definition: 'Paix.',
            creeLe: DateTime.utc(2026, 12, 9),
          ),
        ],
        personnages: const [],
      );
      await tester.tap(find.byIcon(Icons.delete_outlined).first);
      await tester.pumpAndSettle();
      expect(find.text('Retirer ce mot'), findsOneWidget);
      await tester.tap(find.text('Confirmer'));
      await tester.pumpAndSettle();
      expect(find.text('Mot retiré.'), findsOneWidget);
    });

    testWidgets('formulaire vide : message sans envoi', (tester) async {
      await pomper(tester, mots: const [], personnages: const []);
      expect(find.text('Aucun contenu pour le moment.'), findsOneWidget);
      await tester.tap(find.text('Enregistrer sur le serveur').first);
      await tester.pumpAndSettle();
      expect(
        find.text('Indiquez le mot et sa définition.'),
        findsOneWidget,
      );
    });
  });
}
