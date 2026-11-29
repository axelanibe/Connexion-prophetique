// Nouvelle Connexion, tranche T3, 26 nov. 2026.
// ServiceConnexion branché sur ApiClient : aucune route
// nouvelle côté client, seulement les méthodes du contrat
// ajoutées à lib/api.dart. Les lectures ne font qu'appeler
// des GET, jamais d'écriture en base.
import '../api.dart';
import '../bible.dart';
import 'modeles_connexion.dart';

List<PublicationConnexion> _publications(Object? v) {
  if (v is! List) return const [];
  return v
      .whereType<Map<String, dynamic>>()
      .map(PublicationConnexion.fromJson)
      .toList();
}

class ServiceConnexionApi implements ServiceConnexion {
  ServiceConnexionApi(this._api);
  final ApiClient _api;

  @override
  Future<PagePublications> chargerFil(
      {String? categorie, String? q, String? avant, int limite = 20}) async {
    final data = await _api.fetchMur(
        categorie: categorie, q: q, avant: avant, limite: limite);
    return PagePublications(
      publications: _publications(data['publications']),
      suivante: (data['suivante'] as String?)?.isEmpty == true
          ? null
          : data['suivante'] as String?,
    );
  }

  @override
  Future<List<PublicationConnexion>> chargerActualites() async {
    // Correction de suivi 27 nov. 2026 : les annonces audio
    // et les cartes vidéo s'affichent avec les actualités,
    // épinglées en tête du fil. Une seule lecture groupée.
    final resultats = await Future.wait([
      _api.fetchActualites(),
      _api.fetchAnnoncesAudio(),
      _api.fetchCartesVideo(),
    ]);
    // Studio 28 nov. 2026 : l'image de couverture devient la
    // photo de l'actualité, et l'audience filtre le fil :
    // Responsables, Jeunes & Étudiants, Parents ne voient que
    // ce qui les concerne, plus tout ce qui vaut pour tous.
    // En cas d'échec, tout s'affiche, jamais rien n'est caché.
    final actualitesBrutes = resultats[0];
    var audiences = <String>{};
    var groupesConnus = true;
    if (actualitesBrutes
        .any((j) => (j['audience'] as String?) != null && j['audience'] != 'tous')) {
      groupesConnus = false;
      try {
        final groupes = await Future.wait([
          _api.fetchMesNominations(),
          _api.fetchMesSuivisScolaires(),
          _api.fetchMesLiensParentEnfant(),
        ]);
        if (groupes[0].isNotEmpty) audiences.add('responsables');
        if (groupes[1].isNotEmpty) audiences.add('jeunes');
        if (groupes[2].isNotEmpty) audiences.add('parents');
        groupesConnus = true;
      } catch (_) {}
    }
    // Audience du studio, 29 nov. 2026 : même filtre pour les
    // actualités, les annonces audio et les cartes vidéo, un
    // brouillon n'arrive jamais ici, le serveur l'exclut.
    bool visible(Map<String, dynamic> j) {
      final audience = (j['audience'] as String?) ?? 'tous';
      return audience == 'tous' ||
          !groupesConnus ||
          audiences.contains(audience);
    }

    final actualites = actualitesBrutes
        .where(visible)
        .map((j) {
          final imageId = (j['image_id'] as String?)?.isEmpty == true
              ? null
              : j['image_id'] as String?;
          return PublicationConnexion.actualite({
            ...j,
            if (imageId != null) 'photo': '$kApiBaseUrl/fichiers/$imageId',
          });
        });
    final audios = resultats[1].where(visible).map((j) {
      final lien = (j['lien_audio'] as String?)?.isEmpty == true
          ? null
          : j['lien_audio'] as String?;
      final audioId = (j['audio_id'] as String?)?.isEmpty == true
          ? null
          : j['audio_id'] as String?;
      final url = lien ??
          (audioId == null ? null : '$kApiBaseUrl/fichiers/$audioId');
      return PublicationConnexion.annonceAudio(j, url);
    });
    final videos = resultats[2].where(visible).map((j) {
      final miniatureId = (j['miniature_id'] as String?)?.isEmpty == true
          ? null
          : j['miniature_id'] as String?;
      return PublicationConnexion.carteVideo({
        ...j,
        if (miniatureId != null)
          'miniature': '$kApiBaseUrl/fichiers/$miniatureId',
      });
    });
    final toutes = [...actualites, ...audios, ...videos];
    toutes.sort((a, b) {
      if (a.epinglee != b.epinglee) return a.epinglee ? -1 : 1;
      final da = a.creeLe ?? DateTime.fromMillisecondsSinceEpoch(0);
      final db = b.creeLe ?? DateTime.fromMillisecondsSinceEpoch(0);
      return db.compareTo(da);
    });
    return toutes;
  }

  @override
  Future<PublicationConnexion> chargerDetail(String id) async {
    return PublicationConnexion.fromJson(await _api.fetchMurDetail(id));
  }

  @override
  Future<PublicationConnexion> publier(
      {required String texte,
      required String categorie,
      String? photo,
      List<String>? photos}) async {
    final data = await _api.publierMur(
        texte: texte, photo: photo, photos: photos, categorie: categorie);
    final publication = data['publication'];
    if (publication is Map<String, dynamic>)
      return PublicationConnexion.fromJson(publication);
    return PublicationConnexion.fromJson(data);
  }

  @override
  Future<PublicationConnexion> modifierPublication(String id,
      {required String texte, required String categorie}) async {
    final data = await _api.modifierPublicationMur(id,
        texte: texte, categorie: categorie);
    final publication = data['publication'];
    if (publication is Map<String, dynamic>)
      return PublicationConnexion.fromJson(publication);
    return PublicationConnexion.fromJson(data);
  }

  @override
  Future<void> bloquerMembre(String membreId) async =>
      _api.bloquerMembre(membreId);

  @override
  Future<void> debloquerMembre(String membreId) async =>
      _api.debloquerMembre(membreId);

  @override
  Future<List<MembreConnexion>> chargerDecouvrir({String? q}) async {
    final liste = await _api.fetchDecouvrir(q: q);
    return liste.map(MembreConnexion.fromJson).toList();
  }

  @override
  Future<PublicationConnexion> publierVideo(String id,
      {required List<int> bytes, required String filename}) async {
    final data =
        await _api.publierVideoMur(id, bytes: bytes, filename: filename);
    final publication = data['publication'];
    if (publication is Map<String, dynamic>)
      return PublicationConnexion.fromJson(publication);
    return PublicationConnexion.fromJson(data);
  }

  @override
  Future<void> supprimerVideo(String id) async => _api.supprimerVideoMur(id);

  @override
  Future<void> supprimerPublication(String id) async {
    // Épinglée de la structure : identifiant synthétique du
    // fil, la suppression passe par la route de son vrai type,
    // DELETE /mur/:id ne connaît pas ces identifiants.
    if (id.startsWith('actualite-')) {
      await _api.deleteActualite(id.substring('actualite-'.length));
      return;
    }
    if (id.startsWith('annonce-audio-')) {
      await _api.deleteAnnonceAudio(id.substring('annonce-audio-'.length));
      return;
    }
    if (id.startsWith('carte-video-')) {
      await _api.deleteCarteVideo(id.substring('carte-video-'.length));
      return;
    }
    await _api.supprimerPublicationMur(id);
  }

  @override
  Future<CompteReactions> reagir(String id, String type) async {
    return CompteReactions.fromJson(
        await _api.publierAime('mur', id, type: type));
  }

  @override
  Future<CompteReactions> retirerReaction(String id) async {
    final data = await _api.retirerAime('mur', id);
    return CompteReactions.fromJson(data);
  }

  @override
  Future<List<CommentaireConnexion>> chargerCommentaires(String id) async {
    final data = await _api.fetchCommentaires('mur', id);
    final liste = data['commentaires'];
    if (liste is! List) return const [];
    return liste
        .whereType<Map<String, dynamic>>()
        .map(CommentaireConnexion.fromJson)
        .toList();
  }

  @override
  Future<CommentaireConnexion> commenter(String id, String texte,
      {String? parentId, List<String>? mentions}) async {
    final data = await _api.publierCommentaire('mur', id, texte,
        parentId: parentId, mentions: mentions);
    final commentaire = data['commentaire'];
    if (commentaire is Map<String, dynamic>)
      return CommentaireConnexion.fromJson(commentaire);
    return CommentaireConnexion.fromJson(data);
  }

  @override
  Future<void> supprimerCommentaire(String id) async =>
      _api.supprimerCommentaire(id);

  @override
  Future<List<MembreConnexion>> rechercherMembres(String q) async {
    final liste = await _api.fetchMembresMessagerie(q: q);
    return liste.map(MembreConnexion.fromJson).toList();
  }

  @override
  Future<PageProfil> chargerProfil(String membreId,
      {String? avant, int limite = 20}) async {
    final data =
        await _api.fetchProfilMur(membreId, avant: avant, limite: limite);
    final membre = data['membre'];
    return PageProfil(
      profil: membre is Map<String, dynamic>
          ? ProfilConnexion.fromJson(membre)
          : ProfilConnexion(id: membreId),
      publications: _publications(data['publications']),
      suivante: (data['suivante'] as String?)?.isEmpty == true
          ? null
          : data['suivante'] as String?,
    );
  }

  @override
  Future<void> suivre(String membreId) async => _api.suivreMembre(membreId);

  @override
  Future<void> nePlusSuivre(String membreId) async =>
      _api.nePlusSuivre(membreId);

  @override
  Future<List<MembreConnexion>> chargerAbonnes(String membreId) async {
    final liste = await _api.fetchAbonnes(membreId);
    return liste.map(MembreConnexion.fromJson).toList();
  }

  @override
  Future<List<MembreConnexion>> chargerAbonnements(String membreId) async {
    final liste = await _api.fetchAbonnements(membreId);
    return liste.map(MembreConnexion.fromJson).toList();
  }

  @override
  Future<void> enregistrer(String id) async => _api.enregistrerPublication(id);

  @override
  Future<void> retirerEnregistrement(String id) async =>
      _api.retirerEnregistrement(id);

  @override
  Future<PagePublications> chargerEnregistrements(
      {String? avant, int limite = 20}) async {
    final data = await _api.fetchEnregistrements(avant: avant, limite: limite);
    return PagePublications(
      publications: _publications(data['publications']),
      suivante: (data['suivante'] as String?)?.isEmpty == true
          ? null
          : data['suivante'] as String?,
    );
  }

  @override
  Future<Map<String, String>> chargerPhotosAuteurs(List<String> ids) async {
    final data = await _api.fetchPhotosAuteurs(ids);
    final photos = <String, String>{};
    final liste = data['photos'];
    if (liste is List) {
      for (final ligne in liste.whereType<Map<String, dynamic>>()) {
        final id = (ligne['membre_id'] ?? '').toString();
        final photo = ligne['photo'] as String?;
        if (id.isNotEmpty && photo != null && photo.isNotEmpty)
          photos[id] = photo;
      }
    }
    return photos;
  }

  @override
  Future<List<NotificationConnexion>> chargerNotifications() async {
    final data = await _api.fetchNotifications();
    final liste = data['notifications'];
    if (liste is! List) return const [];
    return liste
        .whereType<Map<String, dynamic>>()
        .map(NotificationConnexion.fromJson)
        .toList();
  }

  @override
  Future<void> marquerNotificationLue(String id) async =>
      _api.markNotificationRead(id);

  @override
  Future<void> toutMarquerLu() async => _api.markAllNotificationsRead();

  // Correctif global, 27 nov. 2026 : détail d'un paiement lié
  // à une notification, GET /moi/paiements, et sa facture.
  @override
  Future<Map<String, dynamic>?> chargerPaiement(String id) async {
    final lignes = await _api.fetchMyPayments();
    for (final l in lignes) {
      if ((l['id'] ?? '').toString() == id) return l;
    }
    return null;
  }

  @override
  Future<List<int>?> telechargerFacture(String reference) async {
    try {
      return await _api.downloadFacture(reference);
    } catch (_) {
      return null;
    }
  }

  @override
  Future<void> signaler(
      {required String cibleType,
      required String cibleId,
      required String motif,
      String? description}) async {
    await _api.signalerContenu(
      cibleType: cibleType,
      cibleId: cibleId,
      motif: motif,
      description: description,
      destinataire: 'etablissement',
    );
  }

  @override
  Future<List<VersetChoisi>> rechercherVersets(String q) async {
    await BibleService.instance.load();
    final hits = BibleService.instance.search('fr', q);
    return hits
        .take(10)
        .map((h) => VersetChoisi(
            reference: _referenceVerset(h.book, h.chapter, h.verse),
            texte: h.text))
        .toList();
  }

  String _referenceVerset(int livre, int chapitre, int verset) {
    return '${BibleService.instance.bookName('fr', livre)} $chapitre, $verset';
  }
}
