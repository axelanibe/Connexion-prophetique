// Service des cours bibliques, lot 5, 11 déc. 2026 nuit.
// Progression sur le compte serveur, routes
// /moi/cours-bibliques : le serveur ne rend que les leçons
// du membre connecté, aucun identifiant de membre ne part
// du client. Sans connexion ou en échec, la page le dit,
// elle n'invente aucune progression locale.
import '../api.dart';

abstract class ServiceCoursBibliques {
  /// Vrai quand un membre est connecté, condition de la
  /// progression sur le compte.
  bool get connecte;

  /// Identifiants des leçons validées par le membre.
  Future<Set<String>> leconsTerminees();

  /// Valide une leçon après son quiz, deux bonnes réponses
  /// au moins. Le serveur revérifie le score et l'ordre.
  Future<void> validerLecon(String leconId, int bonnesReponses);
  Future<List<Map<String, dynamic>>> coursPublies() async => const [];
}

class ServiceCoursBibliquesReel implements ServiceCoursBibliques {
  ServiceCoursBibliquesReel({ApiClient? client}) : _api = client ?? api;
  final ApiClient _api;

  @override
  bool get connecte => _api.isConnected;

  @override
  Future<Set<String>> leconsTerminees() async {
    final lignes = await _api.fetchProgressionCoursBibliques();
    return {
      for (final ligne in lignes)
        if (ligne['lecon_id'] is String) ligne['lecon_id'] as String,
    };
  }

  @override
  Future<List<Map<String, dynamic>>> coursPublies() =>
      _api.fetchCatalogueCoursPublies();

  @override
  Future<void> validerLecon(String leconId, int bonnesReponses) async {
    await _api.enregistrerProgressionCoursBibliques(leconId, bonnesReponses);
  }
}
