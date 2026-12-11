// Tests du chatbox Assistant, fil aide, 2 déc. 2026.
// Les données ci-dessous sont des données de test, jamais
// les vraies données d'Axel.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/messagerie.dart';
import 'package:connexion_prophetique/nouveau/modeles_assistant.dart';
import 'package:connexion_prophetique/nouveau/modeles_messagerie.dart';
import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_camps.dart';
import 'package:connexion_prophetique/nouveau/page_conversation_messagerie.dart';
import 'package:connexion_prophetique/nouveau/service_assistant.dart';
import 'package:connexion_prophetique/nouveau/service_t9.dart';

/// Le point vert pulsant et l'indicateur de frappe tournent
/// sans fin, pumpAndSettle ne se termine donc jamais : on
/// pompe par pas fixes.
Future<void> _pomper(WidgetTester tester) async {
  for (var i = 0; i < 20; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

class _FauxApi extends ApiClient {
  List<Map<String, dynamic>> fils = [];
  final creations = <Map<String, String>>[];

  @override
  Future<List<Map<String, dynamic>>> fetchMesFilsAide() async => fils;

  @override
  Future<Map<String, dynamic>> creerDemandeAide(
      {required String motif, required String message}) async {
    creations.add({'motif': motif, 'message': message});
    return {
      'id': 'fil-cree',
      'motif': motif,
      'statut': 'ouvert',
      'title': 'Aide : Problème',
    };
  }
}

Map<String, dynamic> _filBrut(String id, String statut) => {
      'id': id,
      'motif': 'probleme',
      'statut': statut,
      'title': 'Aide : Problème',
      'created_at': '2026-12-01T10:00:00.000Z',
      'last_message_at': '2026-12-01T10:00:00.000Z',
    };

class _FauxServiceAssistant implements ServiceAssistant {
  @override
  Future<void> envoyerSujetPriere(String sujet) async {}

  @override
  Future<ConversationMessagerie> ouvrirFilAide(
          String messageInitial) async =>
      const ConversationMessagerie(
        id: 'fil-test',
        type: 'aide',
        title: 'Aide : Problème',
        aideStatut: 'ouvert',
        aideMotif: 'probleme',
      );
}

/// Le fil aide ne s'ouvre pas, pour le repli d'erreur.
class _ServiceAssistantEnEchec implements ServiceAssistant {
  @override
  Future<void> envoyerSujetPriere(String sujet) async {}

  @override
  Future<ConversationMessagerie> ouvrirFilAide(
      String messageInitial) async {
    throw Exception('hors ligne');
  }
}

class _FauxServiceMessagerie implements ServiceMessagerie {
  var lecturesMessages = 0;
  final envoyes = <String>[];
  final lus = <String>[];
  List<MessageMessagerie> messages = [];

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
    lecturesMessages++;
    return List.of(messages);
  }

  @override
  Future<MessageMessagerie> envoyerMessage(
      String conversationId, String texte) async {
    envoyes.add(texte);
    final message = MessageMessagerie(
      id: 'm-envoye',
      conversationId: conversationId,
      senderId: 'moi',
      content: texte,
      createdAt: DateTime(2026, 12, 2, 10, 0),
    );
    messages = [...messages, message];
    return message;
  }

  @override
  Future<MessageMessagerie> envoyerMessageVocal(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
    required int dureeSecondes,
  }) async {
    final message = MessageMessagerie(
      id: 'm-vocal',
      conversationId: conversationId,
      senderId: 'moi',
      content: 'Message vocal',
      type: 'audio',
      createdAt: DateTime(2026, 12, 2, 10, 0),
      dureeSecondes: dureeSecondes,
    );
    messages = [...messages, message];
    return message;
  }

  @override
  Future<MessageMessagerie> envoyerMessageFichier(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
  }) async {
    final message = MessageMessagerie(
      id: 'm-fichier',
      conversationId: conversationId,
      senderId: 'moi',
      content: nomFichier,
      type: 'file',
      createdAt: DateTime(2026, 12, 2, 10, 0),
      tailleOctets: octets.length,
    );
    messages = [...messages, message];
    return message;
  }

  @override
  Future<void> marquerLue(String conversationId) async {
    lus.add(conversationId);
  }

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

const _filAide = ConversationMessagerie(
  id: 'fil-aide',
  type: 'aide',
  title: 'Aide : Problème',
  aideStatut: 'ouvert',
  aideMotif: 'probleme',
);

const _filAideResolu = ConversationMessagerie(
  id: 'fil-aide-resolu',
  type: 'aide',
  title: 'Aide : Problème',
  aideStatut: 'resolu',
  aideMotif: 'probleme',
);

const _directe = ConversationMessagerie(
  id: 'c-a',
  type: 'directe',
  title: 'Test Directe A',
  autreNom: 'Test Directe A',
  autreMatricule: 'CP-TA-0001',
);

Future<void> _ouvrirConversation(
  WidgetTester tester, {
  required ServiceMessagerie service,
  required ConversationMessagerie conversation,
  String? role,
  bool depuisChatbox = false,
}) async {
  await tester.pumpWidget(
    MaterialApp(
      home: PageConversationMessagerie(
        service: service,
        conversation: conversation,
        titre: conversation.title ?? 'Discussion',
        monMembreId: 'moi',
        role: role,
        depuisChatbox: depuisChatbox,
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  test('Chatbox : MessageAssistant toJson et fromJson, aller-retour', () {
    final message = MessageAssistant(
      texte: 'Bonjour',
      estUtilisateur: true,
      creeLe: DateTime.utc(2026, 12, 2, 8, 0),
    );
    final relu = MessageAssistant.fromJson(message.toJson());
    expect(relu?.texte, 'Bonjour');
    expect(relu?.estUtilisateur, isTrue);
    expect(relu?.creeLe, DateTime.utc(2026, 12, 2, 8, 0));
  });

  test('Chatbox : fromJson nul sur entrée incomplète ou date illisible',
      () {
    expect(MessageAssistant.fromJson({'texte': 'x'}), isNull);
    expect(
      MessageAssistant.fromJson({
        'texte': 'x',
        'estUtilisateur': true,
        'creeLe': 'pas une date',
      }),
      isNull,
    );
  });

  test('Chatbox : historique, cap à 50 derniers', () {
    final messages = List.generate(
      55,
      (i) => MessageAssistant(
        texte: 'message $i',
        estUtilisateur: i.isEven,
        creeLe: DateTime.utc(2026, 12, 2, 8, i),
      ),
    );
    final relus = decoderHistoriqueAssistant(
      encoderHistoriqueAssistant(messages),
    );
    expect(relus, hasLength(50));
    expect(relus.first.texte, 'message 5');
    expect(relus.last.texte, 'message 54');
  });

  test('Chatbox : historique, JSON corrompu repart vide', () {
    expect(decoderHistoriqueAssistant('ceci n’est pas du json {'), isEmpty);
    expect(decoderHistoriqueAssistant('{"texte": "pas une liste"}'), isEmpty);
    expect(decoderHistoriqueAssistant(''), isEmpty);
  });

  test('Chatbox : historique, entrées non persistantes exclues', () {
    final messages = [
      MessageAssistant(
        texte: 'Prière secrète',
        estUtilisateur: true,
        creeLe: DateTime.utc(2026, 12, 2, 8, 0),
        persistant: false,
      ),
      MessageAssistant(
        texte: 'Ton sujet de prière a été transmis à la structure, en privé.',
        estUtilisateur: false,
        creeLe: DateTime(2026, 12, 2, 8, 0, 1),
      ),
    ];
    final brut = encoderHistoriqueAssistant(messages);
    expect(brut, isNot(contains('Prière secrète')));
    expect(brut, contains('Ton sujet de prière a été transmis'));
    expect(decoderHistoriqueAssistant(brut), hasLength(1));
  });

  test('Chatbox : clé historique suffixée par le membre', () {
    expect(cleHistoriqueAssistant('moi'), 'assistant_historique_json_moi');
    expect(cleHistoriqueAssistant(null), 'assistant_historique_json');
    expect(cleHistoriqueAssistant('  '), 'assistant_historique_json');
  });

  test('Chatbox : filAideOuvert choisit ouvert, sinon en cours', () {
    final fils = [
      DemandeAide.fromJson(_filBrut('f1', 'resolu')),
      DemandeAide.fromJson(_filBrut('f2', 'en_cours')),
      DemandeAide.fromJson(_filBrut('f3', 'ouvert')),
    ];
    expect(filAideOuvert(fils)?.id, 'f2');
    expect(filAideOuvert([fils.first]), isNull);
    expect(filAideOuvert([]), isNull);
  });

  test('Chatbox : ouvrirFilAide rouvre le fil ouvert sans créer',
      () async {
    final api = _FauxApi()..fils = [_filBrut('f1', 'ouvert')];
    final conversation =
        await ServiceAssistantApi(api).ouvrirFilAide('Parler à la structure');
    expect(conversation.id, 'f1');
    expect(conversation.type, 'aide');
    expect(api.creations, isEmpty);
  });

  test('Chatbox : ouvrirFilAide rouvre le fil en cours sans créer',
      () async {
    final api = _FauxApi()..fils = [_filBrut('f1', 'en_cours')];
    final conversation =
        await ServiceAssistantApi(api).ouvrirFilAide('Parler à la structure');
    expect(conversation.id, 'f1');
    expect(api.creations, isEmpty);
  });

  test('Chatbox : ouvrirFilAide crée quand aucun fil ouvert', () async {
    final api = _FauxApi()..fils = [];
    final conversation =
        await ServiceAssistantApi(api).ouvrirFilAide('Parler à la structure');
    expect(conversation.id, 'fil-cree');
    expect(api.creations, [
      {'motif': 'probleme', 'message': 'Parler à la structure'},
    ]);
  });

  test('Chatbox : ouvrirFilAide crée quand le seul fil est résolu',
      () async {
    final api = _FauxApi()..fils = [_filBrut('f1', 'resolu')];
    final conversation =
        await ServiceAssistantApi(api).ouvrirFilAide('Parler à la structure');
    expect(conversation.id, 'fil-cree');
    expect(api.creations, hasLength(1));
  });

  testWidgets('Chatbox : réponses rapides pour admin_general',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
      role: 'admin_general',
    );
    for (final reponse in reponsesRapidesStructure) {
      expect(find.text(reponse), findsOneWidget);
    }
    expect(reponsesRapidesStructure.length, 6);
    await tester.tap(find.byKey(const ValueKey('reponseRapide-0')));
    await tester.pump();
    final champ = find.byType(TextField);
    expect(tester.widget<TextField>(champ).controller?.text,
        'Merci, c’est noté');
    expect(service.envoyes, isEmpty);
    await tester.tap(find.byKey(const ValueKey('boutonEnvoyerMessage')));
    await tester.pumpAndSettle();
    expect(service.envoyes, ['Merci, c’est noté']);
  });

  testWidgets('Chatbox : réponses rapides membre, fil aide non résolu',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
      role: 'membre',
    );
    for (final reponse in reponsesRapidesMembre) {
      expect(find.text(reponse), findsOneWidget);
    }
    expect(reponsesRapidesMembre.length, 3);
    // La liste de la structure ne sort pas côté membre.
    expect(find.text('Merci, c’est noté'), findsNothing);
    expect(find.text('Je transmets au Bureau'), findsNothing);
    expect(find.text('Je reviens vers vous'), findsNothing);
    expect(find.text('Merci pour votre patience'), findsNothing);
  });

  testWidgets('Chatbox : réponses rapides membre, insertion sans envoi',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
      role: 'membre',
    );
    await tester.tap(find.byKey(const ValueKey('reponseRapide-0')));
    await tester.pump();
    final champ = find.byType(TextField);
    expect(tester.widget<TextField>(champ).controller?.text, 'Merci');
    expect(service.envoyes, isEmpty);
    await tester.tap(find.byKey(const ValueKey('boutonEnvoyerMessage')));
    await tester.pumpAndSettle();
    expect(service.envoyes, ['Merci']);
  });

  testWidgets('Chatbox : pas de réponses rapides membre côté structure',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
      role: 'admin_general',
    );
    expect(find.text('Merci'), findsNothing);
    expect(find.text('J’ai une autre question'), findsNothing);
    for (final reponse in reponsesRapidesStructure) {
      expect(find.text(reponse), findsOneWidget);
    }
  });

  testWidgets('Chatbox : pas de réponses rapides membre, fil résolu',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAideResolu,
      role: 'membre',
    );
    expect(find.byKey(const ValueKey('reponseRapide-0')), findsNothing);
  });

  testWidgets('Chatbox : pas de réponses rapides membre hors fil aide',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _directe,
      role: 'membre',
    );
    expect(find.byKey(const ValueKey('reponseRapide-0')), findsNothing);
  });

  testWidgets('Chatbox : réponses rapides membre sans rôle, fil aide',
      (tester) async {
    // Sans rôle, pas un répondant de la structure : la liste
    // membre s'affiche, selon la condition de la fonctionnalité 3.
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
    );
    for (final reponse in reponsesRapidesMembre) {
      expect(find.text(reponse), findsOneWidget);
    }
  });

  testWidgets('Chatbox : rechargement toutes les 15 secondes',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _directe,
    );
    expect(service.lecturesMessages, 1);
    expect(service.lus, ['c-a']);
    await tester.pump(const Duration(seconds: 15));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(service.lecturesMessages, 2);
    expect(service.lus, ['c-a']);
  });

  testWidgets('Chatbox : fil aide depuis le chatbox, mention, sans vocal',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _filAide,
      role: 'membre',
      depuisChatbox: true,
    );
    expect(
      find.text(
        'Échanges modérés par la structure, pas de chiffrement de bout en bout en version 1',
      ),
      findsOneWidget,
    );
    expect(find.byKey(const ValueKey('boutonMicroVocal')), findsNothing);
    expect(find.byKey(const ValueKey('boutonPieceJointe')), findsOneWidget);
  });

  testWidgets('Chatbox : Messagerie directe, micro présent, mention courte',
      (tester) async {
    final service = _FauxServiceMessagerie();
    await _ouvrirConversation(
      tester,
      service: service,
      conversation: _directe,
      role: 'membre',
    );
    expect(
      find.text('Échanges modérés par la structure'),
      findsOneWidget,
    );
    expect(find.byKey(const ValueKey('boutonMicroVocal')), findsOneWidget);
    expect(find.byKey(const ValueKey('boutonPieceJointe')), findsOneWidget);
  });

  testWidgets('Chatbox : sujet structure pousse le fil aide',
      (tester) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    final service = _FauxServiceMessagerie();
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: FeuilleAssistant(
            service: _FauxServiceAssistant(),
            serviceMessagerie: service,
            monMembreId: 'moi',
            role: 'membre',
            delaiReponse: Duration.zero,
          ),
        ),
      ),
    );
    await _pomper(tester);
    await tester.tap(find.byKey(const ValueKey('sujet-structure')));
    await _pomper(tester);
    expect(find.text('Aide de la structure'), findsOneWidget);
    expect(
      find.text(
        'Échanges modérés par la structure, pas de chiffrement de bout en bout en version 1',
      ),
      findsOneWidget,
    );
    expect(find.byKey(const ValueKey('boutonMicroVocal')), findsNothing);
    expect(find.byKey(const ValueKey('boutonPieceJointe')), findsOneWidget);
  });

  Future<void> _ouvrirFeuille(
    WidgetTester tester, {
    ServiceAssistant? service,
    bool cotisationChargee = false,
    bool cotisationPayee = false,
    bool cotisationEnAttente = false,
    List<ActiviteAVenir> activites = const [],
    VoidCallback? onPayerCotisation,
    ValueChanged<ActiviteAVenir>? onVoirActivite,
  }) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: FeuilleAssistant(
            service: service ?? _FauxServiceAssistant(),
            serviceMessagerie: _FauxServiceMessagerie(),
            monMembreId: 'moi',
            role: 'membre',
            delaiReponse: Duration.zero,
            cotisationChargee: cotisationChargee,
            cotisationPayee: cotisationPayee,
            cotisationEnAttente: cotisationEnAttente,
            activites: activites,
            onPayerCotisation: onPayerCotisation,
            onVoirActivite: onVoirActivite,
          ),
        ),
      ),
    );
    await _pomper(tester);
  }

  Future<String?> _historiqueStocke() async =>
      (await SharedPreferences.getInstance())
          .getString('assistant_historique_json_moi');

  testWidgets('Chatbox : clavier ouvert, champ visible au-dessus',
      (tester) async {
    await _ouvrirFeuille(tester);
    tester.view.viewInsets = const FakeViewPadding(bottom: 300);
    addTearDown(tester.view.resetViewInsets);
    await _pomper(tester);
    // Hauteur 1 000, clavier 300 : sans correctif le bas du
    // champ serait vers 950, caché sous le clavier.
    final basChamp = tester.getBottomLeft(find.byType(TextField)).dy;
    expect(basChamp, lessThan(700));
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : fil aide en échec, ancien texte absent',
      (tester) async {
    await _ouvrirFeuille(tester, service: _ServiceAssistantEnEchec());
    await tester.tap(find.byKey(const ValueKey('sujet-structure')));
    await _pomper(tester);
    expect(find.textContaining('en haut de la liste'), findsNothing);
    expect(
      find.textContaining('pas pu ouvrir la discussion'),
      findsOneWidget,
    );
    expect(find.text('Aide de la structure'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : rappel cotisation à régler, bouton appelle le paiement',
      (tester) async {
    var paiements = 0;
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      onPayerCotisation: () => paiements++,
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsOneWidget);
    expect(find.textContaining('Cotisation de'), findsOneWidget);
    expect(find.textContaining('1 000 FCFA'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('reglerCotisationRappel')));
    await tester.pump();
    expect(paiements, 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : rappel cotisation en attente, sans bouton',
      (tester) async {
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      cotisationEnAttente: true,
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsOneWidget);
    expect(find.textContaining('En attente'), findsOneWidget);
    expect(
      find.byKey(const ValueKey('reglerCotisationRappel')),
      findsNothing,
    );
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : cotisation payée, silence', (tester) async {
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      cotisationPayee: true,
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : cotisation inconnue, silence', (tester) async {
    await _ouvrirFeuille(tester);
    expect(find.byKey(const ValueKey('bulleRappel')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : rappel activités, dates et lieu, sans tarif',
      (tester) async {
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      cotisationPayee: true,
      activites: [
        ActiviteAVenir(
          titre: 'KAIROS 2027',
          dateDebut: DateTime(2027, 8, 22),
          dateFin: DateTime(2027, 8, 28),
          lieu: 'Bonoua',
        ),
        ActiviteAVenir(titre: 'Retraite', lieu: 'Abidjan'),
        ActiviteAVenir(
          titre: 'Ancien camp',
          dateDebut: DateTime(2026, 1, 5),
          dateFin: DateTime(2026, 1, 10),
        ),
      ],
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsOneWidget);
    expect(find.textContaining('KAIROS 2027'), findsOneWidget);
    expect(find.textContaining('22 au 28 août 2027'), findsOneWidget);
    expect(find.textContaining('Bonoua'), findsOneWidget);
    expect(find.textContaining('dates à confirmer'), findsOneWidget);
    expect(find.textContaining('Ancien camp'), findsNothing);
    expect(find.textContaining('FCFA'), findsNothing);
    expect(find.textContaining('jours'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : historique sauvegardé, rechargé, sujets masqués',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    await _ouvrirFeuille(tester);
    await tester.enterText(find.byType(TextField), 'Bonjour gardé');
    await tester.tap(find.byKey(const ValueKey('boutonEnvoyerAssistant')));
    await _pomper(tester);
    expect(await _historiqueStocke(), contains('Bonjour gardé'));
    // Réouverture : l'historique se recharge, la grille se masque.
    // On jette la feuille entre les deux, sinon le même état
    // serait réutilisé et initState ne tournerait pas.
    await tester.pumpWidget(const MaterialApp(home: SizedBox()));
    await tester.pump();
    await _ouvrirFeuille(tester);
    expect(find.text('Bonjour gardé'), findsOneWidget);
    expect(find.byKey(const ValueKey('sujet-carte')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : texte de prière exclu, confirmation gardée',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    await _ouvrirFeuille(tester);
    await tester.tap(find.byKey(const ValueKey('sujet-priere')));
    await _pomper(tester);
    await tester.enterText(
        find.byType(TextField), 'Prière secrète pour ma famille');
    await tester.tap(find.byKey(const ValueKey('boutonEnvoyerAssistant')));
    await _pomper(tester);
    expect(find.text('Prière secrète pour ma famille'), findsOneWidget);
    final brut = await _historiqueStocke();
    expect(brut, isNot(contains('Prière secrète pour ma famille')));
    expect(brut, contains('Ton sujet de prière a été transmis'));
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : titre structure exclu de l’historique',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    await _ouvrirFeuille(tester, service: _ServiceAssistantEnEchec());
    await tester.tap(find.byKey(const ValueKey('sujet-structure')));
    await _pomper(tester);
    final brut = await _historiqueStocke();
    expect(brut, isNotNull);
    expect(brut, isNot(contains('Parler à la structure')));
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : Nouvelle discussion efface l’historique',
      (tester) async {
    SharedPreferences.setMockInitialValues({
      'assistant_historique_json_moi': jsonEncode([
        {
          'texte': 'Bonjour gardé',
          'estUtilisateur': true,
          'creeLe': '2026-12-02T08:00:00.000Z',
        },
      ]),
    });
    await _ouvrirFeuille(tester);
    expect(find.text('Bonjour gardé'), findsOneWidget);
    expect(find.byKey(const ValueKey('sujet-carte')), findsNothing);
    await tester.tap(
        find.byKey(const ValueKey('nouvelleDiscussionAssistant')));
    await tester.pump();
    expect(find.text('Nouvelle discussion ?'), findsOneWidget);
    await tester.tap(find.text('Nouvelle discussion'));
    await _pomper(tester);
    expect(find.text('Bonjour gardé'), findsNothing);
    expect(find.byKey(const ValueKey('sujet-carte')), findsOneWidget);
    expect(await _historiqueStocke(), isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : JSON corrompu, feuille vide sans planter',
      (tester) async {
    SharedPreferences.setMockInitialValues({
      'assistant_historique_json_moi': 'ceci n’est pas du json {',
    });
    await _ouvrirFeuille(tester);
    expect(find.byKey(const ValueKey('sujet-carte')), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
      'Chatbox : rappel activités, un bouton Voir par événement, '
      'bon identifiant', (tester) async {
    final vues = <String>[];
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      cotisationPayee: true,
      activites: _activitesVoir,
      onVoirActivite: (a) => vues.add(a.evenementId),
    );
    expect(find.text('Voir'), findsNWidgets(2));
    expect(find.byKey(const ValueKey('voirActiviteRappel-0')),
        findsOneWidget);
    expect(find.byKey(const ValueKey('voirActiviteRappel-1')),
        findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('voirActiviteRappel-1')));
    await tester.pump();
    expect(vues, ['retraite-1']);
    await tester.tap(find.byKey(const ValueKey('voirActiviteRappel-0')));
    await tester.pump();
    expect(vues, ['retraite-1', 'kairos-2027']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : rappel activités, pas de bouton Voir sans rappel',
      (tester) async {
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      cotisationPayee: true,
      activites: _activitesVoir,
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsOneWidget);
    expect(find.text('Voir'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : rappel cotisation seule, pas de bouton Voir',
      (tester) async {
    await _ouvrirFeuille(
      tester,
      cotisationChargee: true,
      onPayerCotisation: () {},
    );
    expect(find.byKey(const ValueKey('bulleRappel')), findsOneWidget);
    expect(find.byKey(const ValueKey('reglerCotisationRappel')),
        findsOneWidget);
    expect(find.text('Voir'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : ouvrirAssistantLot, rappel silencieux, pas de Voir',
      (tester) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: Builder(
          builder: (context) => Center(
            child: ElevatedButton(
              onPressed: () => ouvrirAssistantLot(context),
              child: const Text('Ouvrir'),
            ),
          ),
        ),
      ),
    ));
    await tester.tap(find.text('Ouvrir'));
    await _pomper(tester);
    expect(find.byKey(const ValueKey('bulleRappel')), findsNothing);
    expect(find.text('Voir'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets(
      'Chatbox : Voir ferme la feuille et ouvre Camps avec le bon identifiant',
      (tester) async {
    tester.view.physicalSize = const Size(800, 1000);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(home: _HarnessVoirCamps(activites: _activitesVoir)),
    );
    await tester.tap(find.text('Ouvrir assistant'));
    await _pomper(tester);
    expect(find.text('Voir'), findsNWidgets(2));
    await tester.tap(find.byKey(const ValueKey('voirActiviteRappel-1')));
    await _pomper(tester);
    expect(find.text('Voir'), findsNothing);
    expect(find.text('Camps : retraite-1'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Chatbox : Voir depuis Camps déjà ouvert, détail basculé',
      (tester) async {
    var consommes = 0;
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    Future<void> pomper({String? initial}) async {
      await tester.pumpWidget(MaterialApp(
        home: Scaffold(
          body: PageCamps(
            activites: _activitesVoir,
            service: _FauxServiceT9Voir(),
            evenementInitialId: initial,
            onInitialConsomme: () => consommes++,
          ),
        ),
      ));
      await tester.pumpAndSettle();
    }

    await pomper();
    expect(find.text('Retour aux camps'), findsNothing);
    await pomper(initial: 'retraite-1');
    expect(find.text('Retour aux camps'), findsOneWidget);
    expect(find.text('Retraite'), findsOneWidget);
    expect(consommes, 1);
    expect(tester.takeException(), isNull);
  });
}

/// Activités de test, jamais les vraies données d'Axel.
final _activitesVoir = [
  ActiviteAVenir(
    titre: 'KAIROS 2027',
    evenementId: 'kairos-2027',
    dateDebut: DateTime(2027, 8, 22),
    dateFin: DateTime(2027, 8, 28),
    lieu: 'Bonoua',
  ),
  ActiviteAVenir(
    titre: 'Retraite',
    evenementId: 'retraite-1',
    lieu: 'Abidjan',
  ),
];

/// Faux service, pour la page Camps seulement : la galerie ne
/// touche pas le réseau, aucune inscription.
class _FauxServiceT9Voir implements ServiceT9 {
  @override
  Future<void> chargerGalerie() async {}

  @override
  List<InscriptionBadge> get inscriptions => const [];

  @override
  Member? get membre => Member(
        'Membre Test',
        'CP-TEST-0000',
        '',
        DateTime(2025, 1, 1),
      );

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(
        invocation,
      );
}

/// Page de test : ouvre la feuille comme la racine, et, dans
/// onVoirActivite, ferme la feuille puis ouvre Camps sur
/// l'événement, même contrat que la racine.
class _HarnessVoirCamps extends StatefulWidget {
  const _HarnessVoirCamps({required this.activites});
  final List<ActiviteAVenir> activites;

  @override
  State<_HarnessVoirCamps> createState() => _HarnessVoirCampsState();
}

class _HarnessVoirCampsState extends State<_HarnessVoirCamps> {
  String? _campsOuvertId;

  void _ouvrirAssistant() {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
      ),
      builder: (_) => FractionallySizedBox(
        heightFactor: 0.85,
        child: FeuilleAssistant(
          service: _FauxServiceAssistant(),
          serviceMessagerie: _FauxServiceMessagerie(),
          monMembreId: 'moi',
          role: 'membre',
          delaiReponse: Duration.zero,
          cotisationChargee: true,
          cotisationPayee: true,
          activites: widget.activites,
          onVoirActivite: (a) {
            Navigator.of(context).pop();
            setState(() => _campsOuvertId = a.evenementId);
          },
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Column(
        children: [
          ElevatedButton(
            onPressed: _ouvrirAssistant,
            child: const Text('Ouvrir assistant'),
          ),
          if (_campsOuvertId != null) Text('Camps : $_campsOuvertId'),
        ],
      ),
    );
  }
}
