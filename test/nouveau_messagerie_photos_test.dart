// Tests des photos des membres en échange, 5 déc. 2026.
// La liste ne renvoie jamais la photo, elle se va chercher en
// un seul appel en lot, GET /messagerie/membres-photos, même
// règle que le mur, mise en cache côté service.
// Les données ci-dessous sont des données de test, jamais
// les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/messagerie.dart';
import 'package:connexion_prophetique/nouveau/avatar_membre.dart';
import 'package:connexion_prophetique/nouveau/modeles_messagerie.dart';
import 'package:connexion_prophetique/nouveau/page_conversation_messagerie.dart';
import 'package:connexion_prophetique/nouveau/page_messagerie.dart';
import 'package:connexion_prophetique/nouveau/service_messagerie.dart';

/// Photo de test, PNG 1x1 transparent, en data URL.
const _photoTest =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const _idAutre = '11111111-2222-3333-4444-555555555555';
const _idAutreB = 'aaaaaaaa-bbbb-cccc-dddd-eeeeeeeeeeee';

Map<String, dynamic> _convBrute(
        {required String id,
        String type = 'directe',
        String? autreId,
        String? autreNom}) =>
    {
      'id': id,
      'type': type,
      'title': null,
      'created_at': '2026-12-05T10:00:00.000Z',
      'last_message_at': '2026-12-05T10:00:00.000Z',
      'replies_disabled': false,
      'autre': autreId == null && autreNom == null
          ? null
          : {
              'id': autreId,
              'nom': autreNom,
              'matricule': 'CP-XX-0001',
              'photo': null,
            },
    };

// ── Modèles ───────────────────────────────────────────────────
void main() {
  test('Conversation : fromJson lit autre.id et autre.photo', () {
    final conv = ConversationMessagerie.fromJson(_convBrute(
      id: 'c1',
      autreId: _idAutre,
      autreNom: 'MARIE DUPONT',
    ));
    expect(conv.autreId, _idAutre);
    expect(conv.autreNom, 'MARIE DUPONT');
    expect(conv.autrePhoto, isNull);
    final avecPhoto = conv.copyWith(autrePhoto: _photoTest);
    expect(avecPhoto.autreId, _idAutre);
    expect(avecPhoto.autrePhoto, _photoTest);
  });

  test('Conversation : autre absent, autreId nul', () {
    final conv = ConversationMessagerie.fromJson(_convBrute(id: 'c2'));
    expect(conv.autreId, isNull);
    expect(conv.autreNom, isNull);
  });

  test('MembreMessagerie : fromJson lit la photo, withPhoto la pose', () {
    final membre = MembreMessagerie.fromJson({
      'id': _idAutre,
      'nom_complet': 'MARIE DUPONT',
      'matricule': 'CP-MD-2527',
      'etablissement': 'ISPAM',
      'photo': _photoTest,
    });
    expect(membre.photo, _photoTest);
    final sansPhoto = MembreMessagerie.fromJson({
      'id': _idAutreB,
      'nom_complet': 'JEAN DURAND',
      'matricule': 'CP-JD-2527',
      'etablissement': 'ISPAM',
    });
    expect(sansPhoto.photo, isNull);
    expect(sansPhoto.withPhoto(_photoTest).photo, _photoTest);
  });

  test('DemandeAide : fromJson lit demandeur_id', () {
    final demande = DemandeAide.fromJson({
      'id': 'c3',
      'motif': 'probleme',
      'statut': 'ouvert',
      'title': 'Aide : Problème',
      'demandeur_id': _idAutre,
      'demandeur_nom': 'MARIE DUPONT',
      'demandeur_matricule': 'CP-MD-2527',
    });
    expect(demande.demandeurId, _idAutre);
    expect(demande.demandeurNom, 'MARIE DUPONT');
  });

  test('AvatarPhoto : photo quand présente, initiales sinon', () {
    expect(photoDataUrlProvider(_photoTest), isNotNull);
    expect(photoDataUrlProvider(null), isNull);
    expect(photoDataUrlProvider(''), isNull);
    expect(initialesDe('MARIE DUPONT'), 'MD');
  });

  group('Service : photos en lot', () {
    late _FauxApi api;

    setUpAll(() {
      SharedPreferences.setMockInitialValues({});
    });

    setUp(() {
      api = _FauxApi();
    });

    test('chargerConversations enrichit autrePhoto en un seul appel', () async {
      final service = ServiceMessagerieApi(api);
      final conversations = await service.chargerConversations();
      expect(conversations.length, 3);
      final directe = conversations.firstWhere((c) => c.id == 'c1');
      expect(directe.autrePhoto, _photoTest);
      final sansId = conversations.firstWhere((c) => c.id == 'c2');
      expect(sansId.autrePhoto, isNull);
      final groupe = conversations.firstWhere((c) => c.id == 'c3');
      expect(groupe.autrePhoto, isNull);
      expect(api.appelsPhotos.length, 1);
      expect(api.appelsPhotos.single, [_idAutre]);
    });

    test('chargerConversations ne rappelle pas les photos en cache', () async {
      final service = ServiceMessagerieApi(api);
      await service.chargerConversations();
      await service.chargerConversations();
      expect(api.appelsPhotos.length, 1);
    });

    test('chargerConversations sans photo quand le lot échoue', () async {
      api.echouerPhotos = true;
      final service = ServiceMessagerieApi(api);
      final conversations = await service.chargerConversations();
      expect(conversations.length, 3);
      expect(
          conversations.firstWhere((c) => c.id == 'c1').autrePhoto, isNull);
    });

    test('rechercherMembres pose la photo de chaque membre', () async {
      final service = ServiceMessagerieApi(api);
      final membres = await service.rechercherMembres('MARIE');
      expect(membres.length, 2);
      expect(membres[0].photo, _photoTest);
      expect(membres[1].photo, isNull);
      expect(api.appelsPhotos.length, 1);
      expect(api.appelsPhotos.single, [_idAutre, _idAutreB]);
    });
  });

  group('Écrans : photo affichée', () {
    testWidgets('Liste : photo de la directe, initiales sinon',
        (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          home: PageMessagerie(service: _FauxServicePhotos()),
        ),
      );
      await tester.pumpAndSettle();
      expect(
        find.byWidgetPredicate((w) =>
            w is CircleAvatar && w.backgroundImage is MemoryImage),
        findsOneWidget,
      );
      expect(find.text('JD'), findsOneWidget);
    });

    testWidgets('Détail : en-tête avec la photo de l’autre membre',
        (tester) async {
      final conversation = ConversationMessagerie(
        id: 'c1',
        type: 'directe',
        autreId: _idAutre,
        autreNom: 'MARIE DUPONT',
        autreMatricule: 'CP-MD-2527',
        autrePhoto: _photoTest,
      );
      await tester.pumpWidget(
        MaterialApp(
          home: PageConversationMessagerie(
            service: _FauxServiceDetail(),
            conversation: conversation,
            titre: 'MARIE DUPONT',
            monMembreId: 'moi',
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(
        find.byWidgetPredicate((w) =>
            w is CircleAvatar && w.backgroundImage is MemoryImage),
        findsOneWidget,
      );
    });
  });
}

class _FauxApi extends ApiClient {
  final appelsPhotos = <List<String>>[];
  bool echouerPhotos = false;

  @override
  Future<Map<String, dynamic>> fetchMoi() async => {'id': 'moi-id'};

  @override
  Future<List<Map<String, dynamic>>> fetchConversationsMessagerie() async => [
        _convBrute(id: 'c1', autreId: _idAutre, autreNom: 'MARIE DUPONT'),
        _convBrute(id: 'c2', autreNom: 'JEAN DURAND'),
        _convBrute(id: 'c3', type: 'groupe_etablissement'),
      ];

  @override
  Future<List<Map<String, dynamic>>> fetchMessagesConversation(
    String conversationId, {
    int limit = 100,
  }) async =>
      const [];

  @override
  Future<Map<String, dynamic>> fetchPhotosMembresMessagerie(
      List<String> ids) async {
    appelsPhotos.add(List.of(ids));
    if (echouerPhotos) throw Exception('hors ligne');
    return {
      'photos': [
        {'membre_id': _idAutre, 'photo': _photoTest},
        {'membre_id': _idAutreB, 'photo': null},
      ],
    };
  }

  @override
  Future<List<Map<String, dynamic>>> fetchMembresMessagerie(
          {String? q}) async =>
      [
        {
          'id': _idAutre,
          'nom_complet': 'MARIE DUPONT',
          'matricule': 'CP-MD-2527',
          'etablissement': 'ISPAM',
        },
        {
          'id': _idAutreB,
          'nom_complet': 'JEAN DURAND',
          'matricule': 'CP-JD-2527',
          'etablissement': 'ISPAM',
        },
      ];
}

class _FauxServicePhotos implements ServiceMessagerie {
  @override
  Future<String?> monMembreId() async => 'moi';

  @override
  Future<List<ConversationMessagerie>> chargerConversations() async => [
        const ConversationMessagerie(
          id: 'c1',
          type: 'directe',
          autreId: _idAutre,
          autreNom: 'MARIE DUPONT',
          autreMatricule: 'CP-MD-2527',
          autrePhoto: _photoTest,
          dernierMessage: 'Bonjour, test.',
        ),
        const ConversationMessagerie(
          id: 'c2',
          type: 'directe',
          autreNom: 'JEAN DURAND',
          autreMatricule: 'CP-JD-2527',
          dernierMessage: 'Bien reçu, test.',
        ),
      ];

  @override
  Future<Map<String, bool>> chargerPresence(
          List<ConversationMessagerie> conversations) async =>
      {};

  @override
  Future<List<AppelMessagerie>> chargerAppels() async => const [];

  @override
  Future<List<MessageMessagerie>> chargerMessages(
          String conversationId) async =>
      const [];

  @override
  Future<MessageMessagerie> envoyerMessage(
          String conversationId, String texte) async =>
      throw UnimplementedError();

  @override
  Future<MessageMessagerie> envoyerMessageVocal(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
    required int dureeSecondes,
  }) async =>
      throw UnimplementedError();

  @override
  Future<MessageMessagerie> envoyerMessageFichier(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
  }) async =>
      throw UnimplementedError();

  @override
  Future<void> marquerLue(String conversationId) async {}

  @override
  Future<Map<String, DateTime?>> chargerLectures(
          String conversationId) async =>
      {};

  @override
  Future<List<MembreMessagerie>> rechercherMembres(String q) async =>
      const [];

  @override
  Future<ConversationMessagerie> creerConversationDirecte(
          String membreId) async =>
      throw UnimplementedError();

  @override
  Future<Map<String, dynamic>> appeler(String conversationId,
          {required String type}) async =>
      throw UnimplementedError();

  @override
  Future<Map<String, dynamic>?> appelActif(String conversationId) async =>
      null;

  @override
  Future<void> signaler(
          {required String cibleType,
          required String cibleId,
          required String motif}) async {}
}

class _FauxServiceDetail implements ServiceMessagerie {
  @override
  Future<String?> monMembreId() async => 'moi';

  @override
  Future<List<ConversationMessagerie>> chargerConversations() async =>
      const [];

  @override
  Future<Map<String, bool>> chargerPresence(
          List<ConversationMessagerie> conversations) async =>
      {};

  @override
  Future<List<AppelMessagerie>> chargerAppels() async => const [];

  @override
  Future<List<MessageMessagerie>> chargerMessages(
          String conversationId) async =>
      const [];

  @override
  Future<MessageMessagerie> envoyerMessage(
          String conversationId, String texte) async =>
      throw UnimplementedError();

  @override
  Future<MessageMessagerie> envoyerMessageVocal(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
    required int dureeSecondes,
  }) async =>
      throw UnimplementedError();

  @override
  Future<MessageMessagerie> envoyerMessageFichier(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
  }) async =>
      throw UnimplementedError();

  @override
  Future<void> marquerLue(String conversationId) async {}

  @override
  Future<Map<String, DateTime?>> chargerLectures(
          String conversationId) async =>
      {};

  @override
  Future<List<MembreMessagerie>> rechercherMembres(String q) async =>
      const [];

  @override
  Future<ConversationMessagerie> creerConversationDirecte(
          String membreId) async =>
      throw UnimplementedError();

  @override
  Future<Map<String, dynamic>> appeler(String conversationId,
          {required String type}) async =>
      throw UnimplementedError();

  @override
  Future<Map<String, dynamic>?> appelActif(String conversationId) async =>
      null;

  @override
  Future<void> signaler(
          {required String cibleType,
          required String cibleId,
          required String motif}) async {}
}
