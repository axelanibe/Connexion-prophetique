// Service de l'encadrement spirituel, 9 déc. 2026.
// Lectures par l'API existante seulement, aucune écriture en
// base lors d'une lecture. Les écritures sont celles que
// l'utilisateur demande : sa demande de responsable,
// l'affectation par la structure, la note d'un échange.
import '../api.dart';
import 'modeles_encadrement.dart';

/// Contrat du service d'encadrement, pour la page et ses tests.
abstract class ServiceEncadrement {
  Future<void> chargerEncadrement();
  ResponsableEncadrement? get monResponsable;
  List<JeuneEncadre> get mesJeunes;
  bool get demandeEnCours;
  Future<bool> demanderResponsable();

  Future<void> chargerAdmin();
  bool get accesAdmin;
  List<MembreEncadrement> get membres;

  Future<bool> affecterResponsable(String jeuneId, String responsableId);
  Future<bool> noterContact(String affectationId, String note);
  Future<List<CandidatResponsable>> chercherResponsable(String saisie);
}

/// Implémentation réelle, sur l'API existante.
class ServiceEncadrementReel implements ServiceEncadrement {
  ServiceEncadrementReel({ApiClient? client}) : _api = client ?? api;
  final ApiClient _api;

  ResponsableEncadrement? _monResponsable;
  var _mesJeunes = <JeuneEncadre>[];
  var _demandeEnCours = false;

  var _accesAdmin = false;
  var _membres = <MembreEncadrement>[];

  @override
  ResponsableEncadrement? get monResponsable => _monResponsable;

  @override
  List<JeuneEncadre> get mesJeunes => List.unmodifiable(_mesJeunes);

  @override
  bool get demandeEnCours => _demandeEnCours;

  @override
  bool get accesAdmin => _accesAdmin;

  @override
  List<MembreEncadrement> get membres => List.unmodifiable(_membres);

  @override
  Future<void> chargerEncadrement() async {
    try {
      final data = await _api.fetchEncadrement();
      final responsable = data['mon_responsable'];
      _monResponsable = responsable is Map<String, dynamic>
          ? ResponsableEncadrement.depuisJson(responsable)
          : null;
      final jeunes = (data['mes_jeunes'] as List?) ?? const [];
      _mesJeunes = [
        for (final l in jeunes)
          if (l is Map<String, dynamic>) JeuneEncadre.depuisJson(l),
      ];
      _demandeEnCours = data['demande_en_cours'] == true;
    } catch (_) {
      // Hors ligne : l'encadrement connu est gardé.
    }
  }

  @override
  Future<bool> demanderResponsable() async {
    try {
      await _api.demanderResponsableEncadrement();
      await chargerEncadrement();
      return true;
    } catch (_) {
      return false;
    }
  }

  @override
  Future<void> chargerAdmin() async {
    try {
      final lignes = await _api.fetchEncadrementAdmin();
      _membres = [
        for (final l in lignes) MembreEncadrement.depuisJson(l),
      ];
      _accesAdmin = true;
    } catch (_) {
      _accesAdmin = false;
      _membres = [];
    }
  }

  @override
  Future<bool> affecterResponsable(String jeuneId, String responsableId) async {
    try {
      await _api.affecterResponsableEncadrement(jeuneId, responsableId);
      await chargerAdmin();
      return true;
    } catch (_) {
      return false;
    }
  }

  @override
  Future<bool> noterContact(String affectationId, String note) async {
    try {
      await _api.noterContactEncadrement(affectationId, note);
      await chargerEncadrement();
      return true;
    } catch (_) {
      return false;
    }
  }

  @override
  Future<List<CandidatResponsable>> chercherResponsable(String saisie) async {
    if (saisie.trim().length < 3) return const [];
    try {
      final lignes = await _api.chercherMembresParNomOuMatricule(saisie);
      return [
        for (final l in lignes) CandidatResponsable.depuisJson(l),
      ];
    } catch (_) {
      return const [];
    }
  }
}
