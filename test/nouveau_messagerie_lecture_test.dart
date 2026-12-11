// Tests des reçus de lecture, niveau 1, 10 déc. 2026 : une
// coche grise quand le message est arrivé au serveur, deux
// coches bleues quand tous les autres participants ont lu.
// Les données ci-dessous sont des données de test, jamais
// les vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/messagerie.dart';
import 'package:connexion_prophetique/nouveau/modeles_messagerie.dart';
import 'package:connexion_prophetique/nouveau/page_conversation_messagerie.dart';

/// Les minuteurs de la page (rechargement toutes les 15 secondes,
/// sondage des appels) tournent sans fin, pumpAndSettle ne se
/// termine donc jamais : on pompe par pas fixes.
Future<void> _pomper(WidgetTester tester) async {
  for (var i = 0; i < 20; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  SharedPreferences.setMockInitialValues({});

  group('messageLuParTous', () {
    final creeLe = DateTime(2026, 12, 10, 10, 0);

    test('directe : lu quand l’autre a lu après le message', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {'moi': DateTime(2026, 12, 10, 9, 0), 'autre': DateTime(2026, 12, 10, 10, 5)},
          monMembreId: 'moi',
        ),
        isTrue,
      );
    });

    test('directe : non lu quand l’autre a lu avant le message', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {'moi': DateTime(2026, 12, 10, 9, 0), 'autre': DateTime(2026, 12, 10, 9, 55)},
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });

    test('directe : non lu quand l’autre n’a jamais lu', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {'moi': DateTime(2026, 12, 10, 9, 0), 'autre': null},
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });

    test('groupe : lu quand tous les autres ont lu', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {
            'moi': DateTime(2026, 12, 10, 9, 0),
            'a': DateTime(2026, 12, 10, 10, 5),
            'b': DateTime(2026, 12, 10, 10, 0),
          },
          monMembreId: 'moi',
        ),
        isTrue,
      );
    });

    test('groupe : non lu quand un seul autre n’a pas lu', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {
            'moi': DateTime(2026, 12, 10, 9, 0),
            'a': DateTime(2026, 12, 10, 10, 5),
            'b': null,
          },
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });

    test('sans autre participant : non lu', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {'moi': DateTime(2026, 12, 10, 10, 5)},
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });

    test('sans date de création : non lu', () {
      expect(
        messageLuParTous(
          creeLe: null,
          lectures: {'autre': DateTime(2026, 12, 10, 10, 5)},
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });

    test('la lecture de l’expéditeur ne compte pas', () {
      expect(
        messageLuParTous(
          creeLe: creeLe,
          lectures: {'moi': DateTime(2026, 12, 10, 10, 5)},
          monMembreId: 'moi',
        ),
        isFalse,
      );
    });
  });

  group('ParticipantConversation', () {
    test('fromJson lit l’identifiant et la dernière lecture', () {
      final participant = ParticipantConversation.fromJson({
        'member_id': 'membre-a',
        'last_read_at': '2026-12-10T10:05:00.000Z',
      });
      expect(participant.memberId, 'membre-a');
      expect(participant.lastReadAt, DateTime.parse('2026-12-10T10:05:00.000Z'));
    });

    test('fromJson accepte une dernière lecture nulle', () {
      final participant = ParticipantConversation.fromJson({
        'member_id': 'membre-b',
        'last_read_at': null,
      });
      expect(participant.memberId, 'membre-b');
      expect(participant.lastReadAt, isNull);
    });
  });

  group('Page de conversation', () {
    testWidgets('mon message lu montre deux coches bleues', (tester) async {
      final service = _FauxServiceLecture(
        lectures: {'autre': DateTime(2026, 12, 10, 10, 5)},
      );
      await _ouvrir(tester, service);
      expect(find.byIcon(Icons.done_all), findsOneWidget);
      expect(find.byIcon(Icons.done), findsNothing);
      expect(service.lus, ['c-a']);
    });

    testWidgets('mon message non lu montre une coche grise', (tester) async {
      final service = _FauxServiceLecture(
        lectures: {'autre': null},
      );
      await _ouvrir(tester, service);
      expect(find.byIcon(Icons.done), findsOneWidget);
      expect(find.byIcon(Icons.done_all), findsNothing);
    });

    testWidgets('le message de l’autre ne montre aucune coche',
        (tester) async {
      final service = _FauxServiceLecture(
        lectures: {'autre': DateTime(2026, 12, 10, 10, 5)},
      );
      await _ouvrir(tester, service);
      // Une seule coche double, sur mon message seulement.
      expect(find.byIcon(Icons.done_all), findsOneWidget);
      expect(find.byIcon(Icons.done), findsNothing);
      expect(find.text('Bonjour, test.'), findsOneWidget);
    });

    testWidgets('mon message supprimé ne montre aucune coche',
        (tester) async {
      final service = _FauxServiceLecture(
        lectures: {'autre': DateTime(2026, 12, 10, 10, 5)},
        supprime: true,
      );
      await _ouvrir(tester, service);
      expect(find.byIcon(Icons.done_all), findsNothing);
      expect(find.byIcon(Icons.done), findsNothing);
      // Le serveur masque le contenu supprimé avant de l'envoyer,
      // le client affiche ce qu'il reçoit : ici le contenu brut
      // du faux service, sans coche.
      expect(find.text('À supprimer, test.'), findsOneWidget);
    });
  });
}

Future<void> _ouvrir(
  WidgetTester tester,
  _FauxServiceLecture service,
) async {
  await tester.pumpWidget(
    MaterialApp(
      home: PageConversationMessagerie(
        service: service,
        conversation: const ConversationMessagerie(
          id: 'c-a',
          type: 'directe',
          title: 'Test Directe A',
        ),
        titre: 'Test Directe A',
        monMembreId: 'moi',
      ),
    ),
  );
  await _pomper(tester);
}

class _FauxServiceLecture implements ServiceMessagerie {
  _FauxServiceLecture({required this.lectures, this.supprime = false});

  final Map<String, DateTime?> lectures;
  final bool supprime;
  final lus = <String>[];
  final lecturesDemandees = <String>[];

  MessageMessagerie _msg({
    required String id,
    required String senderId,
    required String content,
  }) =>
      MessageMessagerie(
        id: id,
        conversationId: 'c-a',
        senderId: senderId,
        content: content,
        createdAt: DateTime(2026, 12, 10, 10, 0),
        deletedAt:
            supprime && senderId == 'moi' ? DateTime(2026, 12, 10, 10, 1) : null,
      );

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
      String conversationId) async {
    if (supprime) {
      return [
        _msg(id: 'm1', senderId: 'moi', content: 'À supprimer, test.'),
      ];
    }
    return [
      _msg(id: 'm1', senderId: 'autre', content: 'Bonjour, test.'),
      _msg(id: 'm2', senderId: 'moi', content: 'Bien reçu, test.'),
    ];
  }

  @override
  Future<MessageMessagerie> envoyerMessage(
      String conversationId, String texte) async {
    final message = _msg(id: 'm-envoye', senderId: 'moi', content: texte);
    return message;
  }

  @override
  Future<MessageMessagerie> envoyerMessageVocal(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
    required int dureeSecondes,
  }) async {
    throw UnimplementedError();
  }

  @override
  Future<MessageMessagerie> envoyerMessageFichier(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
  }) async {
    throw UnimplementedError();
  }

  @override
  Future<void> marquerLue(String conversationId) async {
    lus.add(conversationId);
  }

  @override
  Future<Map<String, DateTime?>> chargerLectures(
      String conversationId) async {
    lecturesDemandees.add(conversationId);
    return Map.of(lectures);
  }

  @override
  Future<List<MembreMessagerie>> rechercherMembres(String q) async =>
      const [];

  @override
  Future<ConversationMessagerie> creerConversationDirecte(
          String membreId) async =>
      const ConversationMessagerie(id: 'c-a', type: 'directe');

  @override
  Future<Map<String, dynamic>> appeler(String conversationId,
          {required String type}) async =>
      {'id': 'appel-test', 'type': type};

  @override
  Future<Map<String, dynamic>?> appelActif(String conversationId) async =>
      null;

  @override
  Future<void> signaler(
      {required String cibleType,
      required String cibleId,
      required String motif}) async {}
}
