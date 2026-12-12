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
  String get lienYoutube;
  List<ContenuMedia> contenus(RubriqueMedia rubrique);

  /// Flux Enseignements restructuré. Enseignements, Parole
  /// Vivante, actualités, témoignages et rediffusions, avec
  /// filtre et recherche. Trié du plus récent au plus ancien.
  List<ContenuMedia> fluxEnseignements(
    FiltreEnseignements filtre,
    String recherche,
  );

  /// Un seul contenu à la une, le plus récent de Parole
  /// Vivante et Enseignements. Null sans contenu réel.
  ContenuMedia? get aLaUne;

  /// Derniers enseignements, trois au plus.
  List<ContenuMedia> get derniersEnseignements;

  /// État du direct détecté côté serveur, null tant que la
  /// première lecture n'a pas répondu.
  EtatDirectMedia? get etatDirect;
  List<MessageDirectMedia> get messagesDirect;

  /// Messages du chat avec les masqués, structure seulement.
  List<MessageDirectMedia> get messagesDirectModeration;

  /// Dernier contenu ouvert sur cet appareil, null si aucun.
  RepriseMedia? get reprise;
  Future<void> enregistrerReprise(ContenuMedia contenu);
  Future<void> envoyerMessageDirect(String texte);
  Future<void> modererMessageDirect(String id, bool masque);
  Future<void> definirLiensDirect({
    required String youtube,
    required String facebook,
  });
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
  var _lienFacebook = lienFacebookMediaDefaut;
  var _lienYoutube = lienYoutubeMediaDefaut;
  EtatDirectMedia? _etatDirect;
  var _messagesDirect = <MessageDirectMedia>[];
  var _messagesDirectModeration = <MessageDirectMedia>[];
  RepriseMedia? _reprise;
  var _aEchoue = false;
  var _qualite = QualiteLectureMedia.economie;

  static const _cleQualite = 'media_qualite_lecture';
  static const _cleRepriseTitre = 'media_reprise_titre';
  static const _cleRepriseLien = 'media_reprise_lien';
  static const _cleRepriseRubrique = 'media_reprise_rubrique';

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
  String get lienYoutube => _lienYoutube;

  @override
  EtatDirectMedia? get etatDirect => _etatDirect;

  @override
  List<MessageDirectMedia> get messagesDirect =>
      List.unmodifiable(_messagesDirect);

  @override
  List<MessageDirectMedia> get messagesDirectModeration =>
      List.unmodifiable(_messagesDirectModeration);

  @override
  RepriseMedia? get reprise => _reprise;

  /// Rediffusions connues, depuis l'état du direct serveur
  /// et les cultes terminés avec replay.
  List<ContenuMedia> get _rediffusions {
    final parId = <String, ContenuMedia>{};
    for (final r in _etatDirect?.rediffusions ?? const <ContenuMedia>[]) {
      parId[r.id] = r;
    }
    for (final d in _directs) {
      if (d.statut == 'terminé' && d.lien.isNotEmpty && !parId.containsKey(d.id)) {
        parId[d.id] = ContenuMedia(
          id: d.id,
          rubrique: RubriqueMedia.enseignements,
          titre: d.titre,
          texte: 'Rediffusion',
          lien: d.lien,
          date: d.date,
          statut: d.statut,
          source: 'directs',
        );
      }
    }
    return parId.values.toList();
  }

  @override
  List<ContenuMedia> fluxEnseignements(
    FiltreEnseignements filtre,
    String recherche,
  ) {
    final flux = trierContenusMedia([
      ..._enseignements,
      ..._actualites,
      ..._temoignages,
      ..._rediffusions,
    ]);
    return [
      for (final contenu in flux)
        if (contenuMediaVisible(contenu, filtre, recherche)) contenu,
    ];
  }

  @override
  ContenuMedia? get aLaUne {
    final candidats = trierContenusMedia(_enseignements);
    return candidats.isEmpty ? null : candidats.first;
  }

  @override
  List<ContenuMedia> get derniersEnseignements =>
      trierContenusMedia(_enseignements).take(3).toList();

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
    final repriseTitre = prefs.getString(_cleRepriseTitre) ?? '';
    final repriseLien = prefs.getString(_cleRepriseLien) ?? '';
    _reprise = repriseTitre.isEmpty || repriseLien.isEmpty
        ? null
        : RepriseMedia(
            titre: repriseTitre,
            lien: repriseLien,
            rubrique:
                RubriqueMedia.depuisCode(prefs.getString(_cleRepriseRubrique)),
          );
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
      final facebook = (config['media_facebook_url'] ?? '').toString().trim();
      final youtube = (config['media_youtube_url'] ?? '').toString().trim();
      if (facebook.isNotEmpty) _lienFacebook = facebook;
      if (youtube.isNotEmpty) _lienYoutube = youtube;
    } catch (_) {}
    try {
      final donnees = await _api.fetchDirectsMedia();
      if (donnees.isNotEmpty) {
        _etatDirect = etatDirectMediaDepuisServeur(donnees);
        if (_etatDirect!.youtube.urlChaine.isNotEmpty) {
          _lienYoutube = _etatDirect!.youtube.urlChaine;
        }
        if (_etatDirect!.facebook.urlChaine.isNotEmpty) {
          _lienFacebook = _etatDirect!.facebook.urlChaine;
        }
      }
    } catch (_) {}
    try {
      final donnees = await _api.fetchMessagesDirectMedia();
      _messagesDirect = [
        for (final ligne in _lignes(donnees['messages']))
          messageDirectMediaDepuisServeur(ligne),
      ];
    } catch (_) {}
    if (estStructure) {
      try {
        final donnees = await _api.fetchCalendrierMedia();
        _calendrier = [
          for (final ligne in _lignes(donnees['elements']))
            contenuMediaDepuisCalendrier(ligne),
        ];
      } catch (_) {}
      try {
        final donnees =
            await _api.fetchMessagesDirectMedia(moderation: true);
        _messagesDirectModeration = [
          for (final ligne in _lignes(donnees['messages']))
            messageDirectMediaDepuisServeur(ligne),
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
    _lienFacebook = lien.trim().isEmpty ? lienFacebookMediaDefaut : lien.trim();
  }

  @override
  Future<void> definirLiensDirect({
    required String youtube,
    required String facebook,
  }) async {
    await _api.definirLiensMedia(youtube: youtube, facebook: facebook);
    _lienYoutube =
        youtube.trim().isEmpty ? lienYoutubeMediaDefaut : youtube.trim();
    _lienFacebook =
        facebook.trim().isEmpty ? lienFacebookMediaDefaut : facebook.trim();
    await charger();
  }

  @override
  Future<void> enregistrerReprise(ContenuMedia contenu) async {
    if (contenu.lien.isEmpty || contenu.titre.isEmpty) return;
    _reprise = RepriseMedia(
      titre: contenu.titre,
      lien: contenu.lien,
      rubrique: contenu.rubrique,
    );
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_cleRepriseTitre, contenu.titre);
    await prefs.setString(_cleRepriseLien, contenu.lien);
    await prefs.setString(_cleRepriseRubrique, contenu.rubrique.code);
  }

  @override
  Future<void> envoyerMessageDirect(String texte) async {
    await _api.envoyerMessageDirectMedia(texte);
    final donnees = await _api.fetchMessagesDirectMedia();
    _messagesDirect = [
      for (final ligne in _lignes(donnees['messages']))
        messageDirectMediaDepuisServeur(ligne),
    ];
  }

  @override
  Future<void> modererMessageDirect(String id, bool masque) async {
    await _api.modererMessageDirectMedia(id, masque);
    await charger();
  }
}
