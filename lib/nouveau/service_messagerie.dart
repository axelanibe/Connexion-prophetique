// Nouvelle Messagerie, tranche T4, 26 nov. 2026.
// ServiceMessagerie branché sur ApiClient et sur les aides
// existantes de lib/messagerie.dart : aperçu du dernier message
// et non lus calculés côté client, comme l'ancienne liste, la
// route liste ne renvoyant ni aperçu ni non lus. Les lectures
// ne font qu'appeler des GET, jamais d'écriture en base, sauf
// l'envoi d'un message, la création d'une conversation, un
// appel et un signalement, qui sont des actions de l'utilisateur.
import '../api.dart';
import '../messagerie.dart';
import 'modeles_messagerie.dart';

class ServiceMessagerieApi implements ServiceMessagerie {
  ServiceMessagerieApi(this._api);
  final ApiClient _api;

  /// Photos des membres en échange, par identifiant, 5 déc. 2026 :
  /// un seul appel en lot par page, mise en cache, même règle que
  /// le mur. Jamais de photo dans une liste.
  final _photosParMembreId = <String, String>{};

  /// Photos manquantes, en un seul appel en lot. Les identifiants
  /// déjà en cache ne repartent pas.
  Future<Map<String, String>> chargerPhotosMembres(List<String> ids) async {
    final manquants = ids
        .where((id) => id.isNotEmpty && !_photosParMembreId.containsKey(id))
        .toSet()
        .toList();
    if (manquants.isNotEmpty) {
      try {
        final data = await _api.fetchPhotosMembresMessagerie(manquants);
        final liste = data['photos'];
        if (liste is List) {
          for (final ligne in liste.whereType<Map<String, dynamic>>()) {
            final id = (ligne['membre_id'] ?? '').toString();
            final photo = ligne['photo'] as String?;
            if (id.isNotEmpty && photo != null && photo.isNotEmpty) {
              _photosParMembreId[id] = photo;
            }
          }
        }
      } catch (_) {}
    }
    return {
      for (final id in ids)
        if (_photosParMembreId.containsKey(id)) id: _photosParMembreId[id]!,
    };
  }

  @override
  Future<String?> monMembreId() async {
    try {
      final moi = await _api.fetchMoi();
      final id = moi['id'] ?? moi['membre_id'] ?? moi['member_id'];
      return id?.toString();
    } catch (_) {
      return null;
    }
  }

  @override
  Future<List<ConversationMessagerie>> chargerConversations() async {
    final brutes = await _api.fetchConversationsMessagerie();
    final monId = await monMembreId();
    final lecture = MessagerieLectureService.instance;
    try {
      await lecture.charger();
    } catch (_) {}
    final enrichies = <ConversationMessagerie>[];
    for (final brut in brutes) {
      final conversation = ConversationMessagerie.fromJson(brut);
      try {
        final messages = await _api.fetchMessagesConversation(
          conversation.id,
          limit: 100,
        );
        final liste = messages.map(MessageMessagerie.fromJson).toList();
        enrichies.add(
          conversation.copyWith(
            dernierMessage:
                liste.isEmpty ? null : apercuMessage(liste.last, monId),
            nonLus: compterMessagesNonLus(
              liste,
              monId,
              lecture.luLe(conversation.id) ?? conversation.lastReadAt,
            ),
            nonLusConnu: true,
          ),
        );
      } catch (_) {
        enrichies.add(conversation);
      }
    }
    // Photos des autres membres, en un seul appel en lot, 5 déc.
    // 2026 : la liste ne renvoie jamais la photo, elle se va
    // chercher ici, par identifiant, comme pour le mur.
    final ids = <String>{
      for (final c in enrichies)
        if (c.type == 'directe' && (c.autreId ?? '').isNotEmpty) c.autreId!,
    }.toList();
    final photos = await chargerPhotosMembres(ids);
    final avecPhotos = enrichies
        .map((c) => c.type == 'directe' && photos.containsKey(c.autreId)
            ? c.copyWith(autrePhoto: photos[c.autreId])
            : c)
        .toList();
    lecture.recalculerNonLus(avecPhotos);
    return avecPhotos;
  }

  @override
  Future<Map<String, bool>> chargerPresence(
      List<ConversationMessagerie> conversations) async {
    final enLigne = <String, bool>{};
    for (final c in conversations) {
      if (c.type != 'directe') continue;
      try {
        final presence = await _api.fetchPresenceConversation(c.id);
        enLigne[c.id] = presence['en_ligne'] == true;
      } catch (_) {
        enLigne[c.id] = false;
      }
    }
    return enLigne;
  }

  @override
  Future<List<AppelMessagerie>> chargerAppels() async {
    final liste = await _api.fetchHistoriqueAppels();
    return liste.map(AppelMessagerie.fromJson).toList();
  }

  @override
  Future<List<MessageMessagerie>> chargerMessages(String conversationId) async {
    final liste = await _api.fetchMessagesConversation(conversationId);
    return liste.map(MessageMessagerie.fromJson).toList();
  }

  @override
  Future<MessageMessagerie> envoyerMessage(
      String conversationId, String texte) async {
    final data = await _api.envoyerMessageConversation(
      conversationId,
      content: texte,
    );
    final message = data['message'];
    if (message is Map<String, dynamic>) {
      return MessageMessagerie.fromJson(message);
    }
    return MessageMessagerie.fromJson(data);
  }

  @override
  Future<MessageMessagerie> envoyerMessageVocal(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
    required int dureeSecondes,
  }) async {
    final data = await _api.envoyerMessageVocal(
      conversationId,
      bytes: octets,
      filename: nomFichier,
      dureeSecondes: dureeSecondes,
    );
    final message = data['message'];
    if (message is Map<String, dynamic>) {
      return MessageMessagerie.fromJson(message);
    }
    return MessageMessagerie.fromJson(data);
  }

  @override
  Future<MessageMessagerie> envoyerMessageFichier(
    String conversationId, {
    required List<int> octets,
    required String nomFichier,
  }) async {
    final data = await _api.envoyerMessageFichier(
      conversationId,
      bytes: octets,
      filename: nomFichier,
    );
    final message = data['message'];
    if (message is Map<String, dynamic>) {
      return MessageMessagerie.fromJson(message);
    }
    return MessageMessagerie.fromJson(data);
  }

  @override
  Future<void> marquerLue(String conversationId) async {
    await MessagerieLectureService.instance.marquerLu(conversationId);
    // Reçus de lecture niveau 1, 10 déc. 2026 : la lecture est
    // aussi posée côté serveur, à l'ouverture seulement. Un échec
    // ne bloque jamais l'écran, la lecture locale est déjà posée
    // et la coche se mettra à jour à la prochaine ouverture.
    try {
      final data = await _api.marquerConversationLue(conversationId);
      final date = DateTime.tryParse((data['last_read_at'] ?? '').toString());
      if (date != null) {
        await MessagerieLectureService.instance.marquerLu(conversationId, date);
      }
    } catch (_) {}
  }

  @override
  Future<Map<String, DateTime?>> chargerLectures(String conversationId) async {
    try {
      final data = await _api.fetchConversationMessagerie(conversationId);
      final participants = data['participants'];
      if (participants is! List) return {};
      final lectures = <String, DateTime?>{};
      for (final ligne in participants.whereType<Map<String, dynamic>>()) {
        final participant = ParticipantConversation.fromJson(ligne);
        if (participant.memberId.isNotEmpty) {
          lectures[participant.memberId] = participant.lastReadAt;
        }
      }
      return lectures;
    } catch (_) {
      return {};
    }
  }

  @override
  Future<List<MembreMessagerie>> rechercherMembres(String q) async {
    final liste = await _api.fetchMembresMessagerie(q: q);
    final membres = liste.map(MembreMessagerie.fromJson).toList();
    final photos = await chargerPhotosMembres(
      membres.map((m) => m.id).toList(),
    );
    return [
      for (final m in membres)
        photos.containsKey(m.id) ? m.withPhoto(photos[m.id]) : m,
    ];
  }

  @override
  Future<ConversationMessagerie> creerConversationDirecte(
      String membreId) async {
    final data = await _api.creerConversationMessagerie(
      type: 'directe',
      participantIds: [membreId],
    );
    final conversation = data['conversation'];
    if (conversation is Map<String, dynamic>) {
      return ConversationMessagerie.fromJson(conversation);
    }
    return ConversationMessagerie.fromJson(data);
  }

  @override
  Future<Map<String, dynamic>> appeler(String conversationId,
      {required String type}) async {
    return _api.creerAppelConversation(conversationId, type: type);
  }

  @override
  Future<Map<String, dynamic>?> appelActif(String conversationId) async {
    final brut = await _api.fetchAppelActifConversation(conversationId);
    final appel = brut['appel'];
    if (appel is Map<String, dynamic>) return appel;
    return null;
  }

  @override
  Future<void> signaler(
      {required String cibleType,
      required String cibleId,
      required String motif}) async {
    await _api.signalerContenu(
      cibleType: cibleType,
      cibleId: cibleId,
      motif: motif,
      destinataire: 'etablissement',
    );
  }
}
