// Service Média Chrétien, lot A, 11 déc. 2026.
// Réutilise les routes existantes, aucun doublon. Lectures,
// enseignements, actualités, témoignages, cultes en direct,
// configuration pour le lien Facebook. Publication structure
// par les routes admin existantes, avec rubrique, statut et
// programmation. Calendrier éditorial et modération du
// Bureau par la route admin Média Chrétien. En cas d'échec
// réseau, les dernières listes connues sont gardées.
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import 'modeles_media.dart';

abstract class ServiceMediaChretien {
  Future<void> charger();
  bool get aEchoue;
  bool get estStructure;
  bool get estAdminGeneral;
  String get lienFacebook;
  List<ContenuMedia> contenus(RubriqueMedia rubrique);
  List<ContenuMedia> get moderationTemoignages;
  List<ContenuMedia> get calendrier;
  QualiteLectureMedia get qualite;
  Future<void> definirQualite(QualiteLectureMedia qualite);
  Future<void> publier({
    required RubriqueMedia rubrique,
    required String titre,
    String texte = '',
    required StatutPublicationMedia statut,
    DateTime? programmeeLe,
  });
  Future<void> modererCalendrier(ContenuMedia element, bool approuver);
  Future<void> modererTemoignage(ContenuMedia element, bool approuver);
  Future<void> definirLienFacebook(String lien);
}

class ServiceMediaChretienReel implements ServiceMediaChretien {
  ServiceMediaChretienReel({ApiClient? client}) : _api = client ?? api;
  final ApiClient _api;

  var _enseignements = <ContenuMedia>[];
  var _actualites = <ContenuMedia>[];
  var _temoignages = <ContenuMedia>[];
  var _moderation = <ContenuMedia>[];
  var _directs = <ContenuMedia>[];
  var _calendrier = <ContenuMedia>[];
  var _lienFacebook = '';
  var _aEchoue = false;
  var _qualite = QualiteLectureMedia.economie;

  static const _cleQualite = 'media_qualite_lecture';

  @override
  bool get aEchoue => _aEchoue;

  @override
  bool get estStructure =>
      _api.role == 'admin_general' || _api.role == 'admin_etablissement';

  @override
  bool get estAdminGeneral => _api.role == 'admin_general';

  @override
  String get lienFacebook => _lienFacebook;

  @override
  QualiteLectureMedia get qualite => _qualite;

  @override
  List<ContenuMedia> get moderationTemoignages =>
      List.unmodifiable(_moderation);

  @override
  List<ContenuMedia> get calendrier => List.unmodifiable(_calendrier);

  @override
  List<ContenuMedia> contenus(RubriqueMedia rubrique) {
    return switch (rubrique) {
      RubriqueMedia.paroleVivante => _enseignements
          .where((c) => c.rubrique == RubriqueMedia.paroleVivante)
          .toList(),
      RubriqueMedia.enseignements => _enseignements
          .where((c) => c.rubrique == RubriqueMedia.enseignements)
          .toList(),
      RubriqueMedia.actualites => List.of(_actualites),
      RubriqueMedia.temoignages => List.of(_temoignages),
      RubriqueMedia.directs => List.of(_directs),
    };
  }

  List<Map<String, dynamic>> _lignes(dynamic valeur) {
    if (valeur is! List) return const [];
    return [
      for (final ligne in valeur)
        if (ligne is Map<String, dynamic>) ligne,
    ];
  }

  @override
  Future<void> charger() async {
    final prefs = await SharedPreferences.getInstance();
    _qualite = QualiteLectureMedia.depuisCode(prefs.getString(_cleQualite));
    var reussites = 0;
    try {
      final lignes = await _api.fetchEnseignements();
      _enseignements = [
        for (final ligne in lignes) contenuMediaDepuisEnseignement(ligne),
      ];
      reussites++;
    } catch (_) {}
    try {
      final lignes = await _api.fetchActualites();
      _actualites = [
        for (final ligne in lignes) contenuMediaDepuisActualite(ligne),
      ];
      reussites++;
    } catch (_) {}
    try {
      final donnees = await _api.fetchTemoignages();
      _temoignages = [
        for (final ligne in _lignes(donnees['temoignages']))
          contenuMediaDepuisTemoignage(ligne),
      ];
      _moderation = [
        for (final ligne in _lignes(donnees['moderation']))
          contenuMediaDepuisTemoignage(ligne),
      ];
      reussites++;
    } catch (_) {}
    try {
      final donnees = await _api.fetchCultesDirect();
      _directs = [
        for (final ligne in _lignes(donnees['cultes']))
          contenuMediaDepuisDirect(ligne),
      ];
      reussites++;
    } catch (_) {}
    try {
      final config = await _api.fetchConfig();
      _lienFacebook = (config['media_facebook_url'] ?? '').toString().trim();
    } catch (_) {}
    if (estStructure) {
      try {
        final donnees = await _api.fetchCalendrierMedia();
        _calendrier = [
          for (final ligne in _lignes(donnees['elements']))
            contenuMediaDepuisCalendrier(ligne),
        ];
      } catch (_) {}
    }
    _aEchoue = reussites == 0 &&
        _enseignements.isEmpty &&
        _actualites.isEmpty &&
        _temoignages.isEmpty &&
        _directs.isEmpty;
  }

  @override
  Future<void> definirQualite(QualiteLectureMedia qualite) async {
    _qualite = qualite;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_cleQualite, qualite.code);
  }

  @override
  Future<void> publier({
    required RubriqueMedia rubrique,
    required String titre,
    String texte = '',
    required StatutPublicationMedia statut,
    DateTime? programmeeLe,
  }) async {
    if (rubrique == RubriqueMedia.actualites) {
      await _api.createActualite(
        titre: titre,
        texte: texte.isEmpty ? titre : texte,
        programmeeLe: programmeeLe,
        brouillon: statut != StatutPublicationMedia.publie,
        rubrique: rubrique.code,
        statutPublication: statut.code,
      );
    } else {
      // Enseignements et Parole Vivante partagent la table
      // enseignements. Le fichier audio se téléverse par le
      // parcours Parole Vivante existant, jamais inventé ici.
      await _api.createEnseignement(
        titre: titre,
        description: texte.isEmpty ? null : texte,
        rubrique: rubrique.code,
        statutPublication: statut.code,
        programmeeLe: programmeeLe,
      );
    }
    await charger();
  }

  @override
  Future<void> modererCalendrier(ContenuMedia element, bool approuver) async {
    final statut = approuver
        ? StatutPublicationMedia.publie
        : StatutPublicationMedia.refuse;
    if (element.source == 'actualites') {
      await _api.updateActualite(
        element.id,
        statutPublication: statut.code,
        brouillon: !approuver,
      );
    } else if (element.source == 'temoignages') {
      await modererTemoignage(element, approuver);
      return;
    } else {
      await _api.updateEnseignement(
        element.id,
        statutPublication: statut.code,
      );
    }
    await charger();
  }

  @override
  Future<void> modererTemoignage(ContenuMedia element, bool approuver) async {
    await _api.modererTemoignage(
      element.id,
      approuver ? 'approuve' : 'refuse',
    );
    await charger();
  }

  @override
  Future<void> definirLienFacebook(String lien) async {
    await _api.definirLienFacebookMedia(lien);
    _lienFacebook = lien.trim();
  }
}
