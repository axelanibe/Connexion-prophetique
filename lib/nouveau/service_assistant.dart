// Nouvel Assistant, tranche T5, 26 nov. 2026.
// Contrat de l'Assistant : tout est local, sauf la demande de
// prière privée, transmise par la route existante POST /prieres,
// qui envoie l'e-mail à la structure sans rien conserver.
// Chatbox, 2 déc. 2026 : le sujet « Parler à la structure »
// ouvre le fil aide continu du membre, un fil par membre.
import '../api.dart';
import '../messagerie.dart';

/// Fil ouvert ou en cours à rouvrir, parmi les fils du membre,
/// la plus récente d'abord, sinon null. Un fil résolu n'est
/// pas rouvert ici, une nouvelle demande est créée.
DemandeAide? filAideOuvert(List<DemandeAide> fils) {
  for (final fil in fils) {
    if (fil.statut == 'ouvert' || fil.statut == 'en_cours') return fil;
  }
  return null;
}

abstract class ServiceAssistant {
  /// Envoie le sujet de prière à la structure, par e-mail.
  Future<void> envoyerSujetPriere(String sujet);

  /// Ouvre le fil aide continu du membre : réutilise le fil
  /// ouvert ou en cours, sinon le crée avec [messageInitial]
  /// comme premier message, motif problème.
  Future<ConversationMessagerie> ouvrirFilAide(String messageInitial);
}

class ServiceAssistantApi implements ServiceAssistant {
  ServiceAssistantApi(this._api);
  final ApiClient _api;

  @override
  Future<void> envoyerSujetPriere(String sujet) async {
    await _api.envoyerSujetPriere(sujet);
  }

  @override
  Future<ConversationMessagerie> ouvrirFilAide(
      String messageInitial) async {
    final bruts = await _api.fetchMesFilsAide();
    final fils = bruts.map(DemandeAide.fromJson).toList();
    final existant = filAideOuvert(fils);
    if (existant != null) return existant.toConversation();
    final cree = await _api.creerDemandeAide(
      motif: 'probleme',
      message: messageInitial,
    );
    return DemandeAide.fromJson(cree).toConversation();
  }
}
