import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/messagerie.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  setUp(() {
    SharedPreferences.setMockInitialValues({});
  });

  test('lecture efface badge sans recharger liste', () async {
    final service = MessagerieLectureService.pourTests();
    final conversation = ConversationMessagerie(
      id: 'c1',
      type: 'directe',
      lastMessageAt: DateTime(2026, 12, 13, 9),
      nonLus: 2,
      nonLusConnu: true,
    );
    service.recalculerNonLus([conversation]);
    expect(service.nonLusNotifier.value, 1);

    await service.marquerLu('c1', DateTime(2026, 12, 13, 9, 1));
    expect(service.nonLusNotifier.value, 0);
    expect(service.conversationNonLue(conversation), isFalse);
  });

  test('nouveau message signale badge immédiatement', () {
    final service = MessagerieLectureService.pourTests();
    expect(service.signalerNouveauMessage('c1'), isTrue);
    expect(service.nonLusNotifier.value, 1);
    expect(service.signalerNouveauMessage('c1'), isTrue);
    expect(service.nonLusNotifier.value, 1);
  });

  test('conversation ouverte aucun badge, fermeture nouveau message oui', () {
    final service = MessagerieLectureService.pourTests();
    service.ouvrirConversation('c1');
    expect(service.signalerNouveauMessage('c1'), isFalse);
    expect(service.nonLusNotifier.value, 0);
    service.fermerConversation('c1');
    expect(service.signalerNouveauMessage('c1'), isTrue);
    expect(service.nonLusNotifier.value, 1);
  });

  test('compteur serveur lu depuis JSON chaîne ou nombre', () {
    final conversation = ConversationMessagerie.fromJson({
      'id': 'c1',
      'type': 'directe',
      'non_lus': '3',
      'last_read_at': '2026-12-13T09:00:00.000Z',
      'last_message_at': '2026-12-13T09:05:00.000Z',
    });
    expect(conversation.nonLus, 3);
    expect(conversation.nonLusConnu, isTrue);
    expect(conversation.lastReadAt, isNotNull);
  });

  test('propre dernier message compteur serveur zéro aucun badge', () {
    final service = MessagerieLectureService.pourTests();
    service.recalculerNonLus([
      ConversationMessagerie(
        id: 'c1',
        type: 'directe',
        lastMessageAt: DateTime(2026, 12, 13, 10),
        nonLus: 0,
        nonLusConnu: true,
      ),
    ]);
    expect(service.nonLusNotifier.value, 0);
  });
}
