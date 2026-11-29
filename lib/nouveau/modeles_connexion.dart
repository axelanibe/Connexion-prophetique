// Nouvelle Connexion, tranche T3, 26 nov. 2026.
// Modèles du fil, du détail, des profils et des notifications,
// selon la conception du mur v2, sections 2 et 3. Les données
// de test vivent seulement dans les tests, jamais ici.
// ServiceConnexion abstrait l'API pour que les pages se testent
// avec un faux service, comme T1 et T2 avec leurs rappels.
import 'dart:convert';

/// Catégories du mur, côté serveur. Le fil ne filtre que sur
/// Témoignage, Prière et Verset ; les autres ne vivent que sous
/// Tous. L'actualité de la structure n'est pas une catégorie,
/// c'est une publication épinglée en tête du fil.
enum CategorieConnexion {
  temoignage('temoignage', 'Témoignage'),
  priere('priere', 'Prière'),
  verset('verset', 'Verset'),
  encouragement('encouragement', 'Encouragement'),
  enseignement('enseignement', 'Enseignement'),
  autre('autre', 'Autre');

  const CategorieConnexion(this.code, this.libelle);
  final String code;
  final String libelle;

  static CategorieConnexion depuis(String? code) => values.firstWhere(
        (c) => c.code == code,
        orElse: () => CategorieConnexion.autre,
      );
}

/// Filtres du fil : Tous, Témoignages, Prières, Versets.
enum FiltreConnexion {
  tous(null, 'Tous'),
  temoignages('temoignage', 'Témoignages'),
  prieres('priere', 'Prières'),
  versets('verset', 'Versets');

  const FiltreConnexion(this.categorie, this.libelle);
  final String? categorie;
  final String libelle;
}

/// Types de réaction, un seul par membre et par publication.
enum TypeReaction {
  jaime('jaime', "J'aime"),
  amen('amen', 'Amen'),
  priere('priere', 'Prière');

  const TypeReaction(this.code, this.libelle);
  final String code;
  final String libelle;

  static TypeReaction? depuis(String? code) {
    if (code == null || code.isEmpty) return null;
    for (final t in values) {
      if (t.code == code) return t;
    }
    return null;
  }
}

int _nombre(Object? v) =>
    v is int ? v : int.tryParse((v ?? '').toString()) ?? 0;

/// Publication du fil, forme du contrat, section 3.
class PublicationConnexion {
  PublicationConnexion({
    required this.id,
    this.auteurId = '',
    this.auteurNom = '',
    this.etablissementNom = '',
    this.texte = '',
    this.photo,
    this.photos = const [],
    this.videoUrl,
    this.audioUrl,
    this.categorie = 'autre',
    this.statutModeration = 'visible',
    this.nbJaime = 0,
    this.nbAmen = 0,
    this.nbPriere = 0,
    this.monType,
    this.nbCommentaires = 0,
    this.enregistre = false,
    this.estAuteur = false,
    this.suiviParMoi = false,
    this.creeLe,
    this.epinglee = false,
    this.titre,
    this.categorieActualite,
    this.audience = 'tous',
    this.dateEvenement,
    this.lieuEvenement,
    this.inscriptionEnLigne = false,
    this.orateur,
    this.duree,
    this.miniatureUrl,
  });

  factory PublicationConnexion.fromJson(Map<String, dynamic> j) {
    int nombre(Object? v) =>
        v is int ? v : int.tryParse((v ?? '').toString()) ?? 0;
    final video = j['video'] as Map<String, dynamic>?;
    final monType = (j['mon_type'] as String?)?.isEmpty == true
        ? null
        : j['mon_type'] as String?;
    return PublicationConnexion(
      id: (j['id'] ?? '').toString(),
      auteurId: (j['auteur_id'] ?? '').toString(),
      auteurNom: (j['auteur_nom'] ?? '').toString(),
      etablissementNom: (j['etablissement_nom'] ?? '').toString(),
      texte: (j['texte'] ?? '').toString(),
      photo: (j['photo'] as String?)?.isEmpty == true
          ? null
          : j['photo'] as String?,
      photos: [
        for (final p in (j['photos'] as List?) ?? const [])
          if (p is String && p.isNotEmpty) p,
        if (((j['photos'] as List?) ?? const []).isEmpty &&
            (j['photo'] as String?)?.isNotEmpty == true)
          j['photo'] as String,
      ],
      videoUrl: (video?['url'] as String?)?.isEmpty == true
          ? null
          : video?['url'] as String?,
      categorie: (j['categorie'] ?? 'autre').toString(),
      statutModeration: (j['statut_moderation'] ?? 'visible').toString(),
      nbJaime: nombre(j['nb_jaime']),
      nbAmen: nombre(j['nb_amen']),
      nbPriere: nombre(j['nb_priere']),
      monType: monType,
      nbCommentaires: nombre(j['nb_commentaires']),
      enregistre: j['enregistre'] == true,
      estAuteur: j['est_auteur'] == true,
      suiviParMoi: j['suivi_par_moi'] == true,
      creeLe: j['cree_le'] == null
          ? null
          : DateTime.tryParse(j['cree_le'].toString()),
    );
  }

  /// Actualité de la structure, rendue comme une publication
  /// épinglée en tête du fil, sans rubrique séparée. Champs
  /// serveur : id, titre, texte, publiee_le, plus ceux du
  /// studio : categorie, epingle, audience, date_evenement,
  /// lieu_evenement, photo déjà résolue par le service.
  factory PublicationConnexion.actualite(Map<String, dynamic> j) {
    return PublicationConnexion(
      id: 'actualite-${(j['id'] ?? '').toString()}',
      auteurNom: 'CONNEXION PROPHÉTIQUE',
      texte: (j['texte'] ?? '').toString(),
      titre: (j['titre'] ?? '').toString(),
      photo: (j['photo'] as String?)?.isEmpty == true
          ? null
          : j['photo'] as String?,
      creeLe: j['publiee_le'] == null
          ? null
          : DateTime.tryParse(j['publiee_le'].toString()),
      epinglee: (j['epingle'] as bool?) ?? true,
      categorieActualite: (j['categorie'] as String?)?.isEmpty == true
          ? null
          : j['categorie'] as String?,
      audience: (j['audience'] ?? 'tous').toString(),
      dateEvenement: j['date_evenement'] == null
          ? null
          : DateTime.tryParse(j['date_evenement'].toString()),
      lieuEvenement: (j['lieu_evenement'] as String?)?.isEmpty == true
          ? null
          : j['lieu_evenement'] as String?,
      inscriptionEnLigne: j['inscription_en_ligne'] == true,
    );
  }

  final String id;
  final String auteurId;
  final String auteurNom;
  final String etablissementNom;
  final String texte;
  final String? photo;

  /// Photos de la publication, lot 1 Connexion 2.0, 4 au plus.
  /// photo reste la première, pour l'ancienne application.
  final List<String> photos;
  final String? videoUrl;
  final String? audioUrl;
  final String categorie;
  final String statutModeration;
  final int nbJaime;
  final int nbAmen;
  final int nbPriere;
  final String? monType;
  final int nbCommentaires;
  final bool enregistre;
  final bool estAuteur;

  /// Je suis cet auteur, renvoyé par le fil du mur.
  final bool suiviParMoi;
  final DateTime? creeLe;

  /// Actualité épinglée, jamais une publication de membre.
  final bool epinglee;

  /// Titre de l'actualité, null pour une publication de membre.
  final String? titre;

  /// Catégorie du studio d'une actualité, null pour une
  /// publication de membre. Jamais la catégorie du mur.
  final String? categorieActualite;

  /// Audience du studio d'une actualité, 'tous' par défaut.
  final String audience;

  /// Date et lieu d'un événement, null hors format Événement.
  final DateTime? dateEvenement;
  final String? lieuEvenement;

  /// Inscription en ligne ouverte sur l'événement, studio
  /// 29 nov. 2026. Le flux d'inscription côté membre n'est
  /// pas encore construit.
  final bool inscriptionEnLigne;

  /// Orateur et durée d'une annonce audio, studio 29 nov. 2026.
  final String? orateur;
  final String? duree;

  /// Miniature d'une carte vidéo, adresse déjà résolue par le
  /// service, studio 29 nov. 2026.
  final String? miniatureUrl;

  CategorieConnexion get categorieEnum => CategorieConnexion.depuis(categorie);
  TypeReaction? get maReaction => TypeReaction.depuis(monType);

  /// Annonce audio de la structure, épinglée comme une
  /// actualité, correction de suivi 27 nov. 2026. L'adresse
  /// audio arrive déjà résolue, lien ou /fichiers/<id>.
  factory PublicationConnexion.annonceAudio(
    Map<String, dynamic> j,
    String? audioUrl,
  ) {
    return PublicationConnexion(
      id: 'annonce-audio-${(j['id'] ?? '').toString()}',
      auteurNom: 'CONNEXION PROPHÉTIQUE',
      texte: (j['texte'] ?? '').toString(),
      titre: (j['titre'] ?? '').toString(),
      audioUrl: audioUrl,
      creeLe: j['publiee_le'] == null
          ? null
          : DateTime.tryParse(j['publiee_le'].toString()),
      epinglee: (j['epingle'] as bool?) ?? true,
      categorieActualite: (j['categorie'] as String?)?.isEmpty == true
          ? null
          : j['categorie'] as String?,
      audience: (j['audience'] ?? 'tous').toString(),
      orateur: (j['orateur'] as String?)?.isEmpty == true
          ? null
          : j['orateur'] as String?,
      duree: (j['duree'] as String?)?.isEmpty == true
          ? null
          : j['duree'] as String?,
    );
  }

  /// Carte vidéo de la structure, épinglée comme une
  /// actualité, correction de suivi 27 nov. 2026.
  factory PublicationConnexion.carteVideo(Map<String, dynamic> j) {
    return PublicationConnexion(
      id: 'carte-video-${(j['id'] ?? '').toString()}',
      auteurNom: 'CONNEXION PROPHÉTIQUE',
      texte: (j['explication'] ?? '').toString(),
      titre: (j['titre'] ?? '').toString(),
      videoUrl: (j['lien_video'] as String?)?.isEmpty == true
          ? null
          : j['lien_video'] as String?,
      miniatureUrl: (j['miniature'] as String?)?.isEmpty == true
          ? null
          : j['miniature'] as String?,
      creeLe: j['publiee_le'] == null
          ? null
          : DateTime.tryParse(j['publiee_le'].toString()),
      epinglee: (j['epingle'] as bool?) ?? true,
      categorieActualite: (j['categorie'] as String?)?.isEmpty == true
          ? null
          : j['categorie'] as String?,
      audience: (j['audience'] ?? 'tous').toString(),
    );
  }

  /// Actualité de la structure, jamais une publication de
  /// membre : la fabrique actualite préfixe son identifiant.
  bool get estActualite => id.startsWith('actualite-');

  PublicationConnexion avecReaction(
      {required int jaime,
      required int amen,
      required int priere,
      String? monType}) {
    return PublicationConnexion(
      id: id,
      auteurId: auteurId,
      auteurNom: auteurNom,
      etablissementNom: etablissementNom,
      texte: texte,
      photo: photo,
      photos: photos,
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      categorie: categorie,
      statutModeration: statutModeration,
      nbJaime: jaime,
      nbAmen: amen,
      nbPriere: priere,
      monType: monType,
      nbCommentaires: nbCommentaires,
      enregistre: enregistre,
      estAuteur: estAuteur,
      suiviParMoi: suiviParMoi,
      creeLe: creeLe,
      epinglee: epinglee,
      titre: titre,
    );
  }

  /// Copie avec un texte et une catégorie modifiés, lot 1
  /// Connexion 2.0 : la modification ne touche jamais les
  /// médias ni les compteurs.
  PublicationConnexion avecModification(
      {required String texte, required String categorie}) {
    return PublicationConnexion(
      id: id,
      auteurId: auteurId,
      auteurNom: auteurNom,
      etablissementNom: etablissementNom,
      texte: texte,
      photo: photo,
      photos: photos,
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      categorie: categorie,
      statutModeration: statutModeration,
      nbJaime: nbJaime,
      nbAmen: nbAmen,
      nbPriere: nbPriere,
      monType: monType,
      nbCommentaires: nbCommentaires,
      enregistre: enregistre,
      estAuteur: estAuteur,
      suiviParMoi: suiviParMoi,
      creeLe: creeLe,
      epinglee: epinglee,
      titre: titre,
    );
  }

  PublicationConnexion avecCommentaireEnPlus() {
    return PublicationConnexion(
      id: id,
      auteurId: auteurId,
      auteurNom: auteurNom,
      etablissementNom: etablissementNom,
      texte: texte,
      photo: photo,
      photos: photos,
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      categorie: categorie,
      statutModeration: statutModeration,
      nbJaime: nbJaime,
      nbAmen: nbAmen,
      nbPriere: nbPriere,
      monType: monType,
      nbCommentaires: nbCommentaires + 1,
      enregistre: enregistre,
      estAuteur: estAuteur,
      suiviParMoi: suiviParMoi,
      creeLe: creeLe,
      epinglee: epinglee,
      titre: titre,
    );
  }

  PublicationConnexion avecEnregistrement(bool valeur) {
    return PublicationConnexion(
      id: id,
      auteurId: auteurId,
      auteurNom: auteurNom,
      etablissementNom: etablissementNom,
      texte: texte,
      photo: photo,
      photos: photos,
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      categorie: categorie,
      statutModeration: statutModeration,
      nbJaime: nbJaime,
      nbAmen: nbAmen,
      nbPriere: nbPriere,
      monType: monType,
      nbCommentaires: nbCommentaires,
      enregistre: valeur,
      estAuteur: estAuteur,
      suiviParMoi: suiviParMoi,
      creeLe: creeLe,
      epinglee: epinglee,
      titre: titre,
    );
  }

  PublicationConnexion avecSuivi(bool valeur) {
    return PublicationConnexion(
      id: id,
      auteurId: auteurId,
      auteurNom: auteurNom,
      etablissementNom: etablissementNom,
      texte: texte,
      photo: photo,
      photos: photos,
      videoUrl: videoUrl,
      audioUrl: audioUrl,
      categorie: categorie,
      statutModeration: statutModeration,
      nbJaime: nbJaime,
      nbAmen: nbAmen,
      nbPriere: nbPriere,
      monType: monType,
      nbCommentaires: nbCommentaires,
      enregistre: enregistre,
      estAuteur: estAuteur,
      suiviParMoi: valeur,
      creeLe: creeLe,
      epinglee: epinglee,
      titre: titre,
    );
  }
}

/// Page de publications, avec le curseur de la suivante.
class PagePublications {
  const PagePublications({required this.publications, this.suivante});
  final List<PublicationConnexion> publications;
  final String? suivante;
}

/// Compte de réactions renvoyé par POST /aimes.
class CompteReactions {
  const CompteReactions(
      {this.nbJaime = 0, this.nbAmen = 0, this.nbPriere = 0, this.monType});
  factory CompteReactions.fromJson(Map<String, dynamic> j) => CompteReactions(
        nbJaime: _nombre(j['nb_jaime']),
        nbAmen: _nombre(j['nb_amen']),
        nbPriere: _nombre(j['nb_priere']),
        monType: (j['mon_type'] as String?)?.isEmpty == true
            ? null
            : j['mon_type'] as String?,
      );
  final int nbJaime;
  final int nbAmen;
  final int nbPriere;
  final String? monType;
}

/// Commentaire, avec sa réponse à un niveau (parentId).
class CommentaireConnexion {
  CommentaireConnexion({
    required this.id,
    this.membreId = '',
    this.auteurNom = '',
    this.texte = '',
    this.parentId,
    this.creeLe,
    this.estAuteur = false,
  });

  factory CommentaireConnexion.fromJson(Map<String, dynamic> j) {
    return CommentaireConnexion(
      id: (j['id'] ?? '').toString(),
      membreId: (j['membre_id'] ?? '').toString(),
      auteurNom: (j['auteur_nom'] ?? j['auteur'] ?? '').toString(),
      texte: (j['texte'] ?? '').toString(),
      parentId: (j['parent_id'] as String?)?.isEmpty == true
          ? null
          : j['parent_id'] as String?,
      creeLe: j['cree_le'] == null
          ? null
          : DateTime.tryParse(j['cree_le'].toString()),
      estAuteur: j['est_auteur'] == true,
    );
  }

  final String id;
  final String membreId;
  final String auteurNom;
  final String texte;
  final String? parentId;
  final DateTime? creeLe;
  final bool estAuteur;
}

/// Membre nommé, pour les mentions, les abonnés et les
/// abonnements : nom et établissement seulement, jamais de
/// coordonnée de contact.
class MembreConnexion {
  MembreConnexion(
      {required this.id,
      this.nomComplet = '',
      this.etablissementNom = '',
      this.nbPublications = 0,
      this.nbAbonnes = 0,
      this.suiviParMoi = false});

  factory MembreConnexion.fromJson(Map<String, dynamic> j) {
    int nombre(Object? v) =>
        v is int ? v : int.tryParse((v ?? '').toString()) ?? 0;
    return MembreConnexion(
      id: (j['id'] ?? j['membre_id'] ?? '').toString(),
      nomComplet: (j['nom_complet'] ?? j['nom'] ?? '').toString(),
      etablissementNom:
          (j['etablissement_nom'] ?? j['etablissement'] ?? '').toString(),
      nbPublications: nombre(j['nb_publications']),
      nbAbonnes: nombre(j['nb_abonnes']),
      suiviParMoi: j['suivi_par_moi'] == true,
    );
  }

  final String id;
  final String nomComplet;
  final String etablissementNom;

  /// Découvrir, lot 1 Connexion 2.0 : nombre de publications
  /// et d'abonnés, et mon suivi.
  final int nbPublications;
  final int nbAbonnes;
  final bool suiviParMoi;

  MembreConnexion avecSuivi(bool valeur) => MembreConnexion(
        id: id,
        nomComplet: nomComplet,
        etablissementNom: etablissementNom,
        nbPublications: nbPublications,
        nbAbonnes: nbAbonnes + (valeur ? 1 : -1),
        suiviParMoi: valeur,
      );
}

/// Profil public d'un membre du mur.
class ProfilConnexion {
  ProfilConnexion({
    required this.id,
    this.nomComplet = '',
    this.fonction = '',
    this.etablissementNom = '',
    this.photo,
    this.presentation = '',
    this.inscritLe,
    this.nbPublications = 0,
    this.nbReactions = 0,
    this.nbAbonnes = 0,
    this.nbAbonnements = 0,
    this.suiviParMoi = false,
    this.bloqueParMoi = false,
    this.estMoi = false,
  });

  factory ProfilConnexion.fromJson(Map<String, dynamic> j) {
    return ProfilConnexion(
      id: (j['id'] ?? '').toString(),
      nomComplet: (j['nom_complet'] ?? '').toString(),
      fonction: (j['fonction'] ?? '').toString(),
      etablissementNom: (j['etablissement_nom'] ?? '').toString(),
      photo: (j['photo'] as String?)?.isEmpty == true
          ? null
          : j['photo'] as String?,
      presentation: (j['presentation'] ?? '').toString(),
      inscritLe: j['inscrit_le'] == null
          ? null
          : DateTime.tryParse(j['inscrit_le'].toString()),
      nbPublications: _nombre(j['nb_publications']),
      nbReactions: _nombre(j['nb_reactions']),
      nbAbonnes: _nombre(j['nb_abonnes']),
      nbAbonnements: _nombre(j['nb_abonnements']),
      suiviParMoi: j['suivi_par_moi'] == true,
      bloqueParMoi: j['bloque_par_moi'] == true,
      estMoi: j['est_moi'] == true,
    );
  }

  final String id;
  final String nomComplet;
  final String fonction;
  final String etablissementNom;
  final String? photo;
  final String presentation;
  final DateTime? inscritLe;
  final int nbPublications;
  final int nbReactions;
  final int nbAbonnes;
  final int nbAbonnements;
  final bool suiviParMoi;

  /// Je l'ai bloqué, lot 1 Connexion 2.0.
  final bool bloqueParMoi;
  final bool estMoi;

  ProfilConnexion avecSuivi(bool valeur) {
    return ProfilConnexion(
      id: id,
      nomComplet: nomComplet,
      fonction: fonction,
      etablissementNom: etablissementNom,
      photo: photo,
      presentation: presentation,
      inscritLe: inscritLe,
      nbPublications: nbPublications,
      nbReactions: nbReactions,
      nbAbonnes: nbAbonnes + (valeur ? 1 : -1),
      nbAbonnements: nbAbonnements,
      suiviParMoi: valeur,
      bloqueParMoi: bloqueParMoi,
      estMoi: estMoi,
    );
  }

  ProfilConnexion avecBloque(bool valeur) {
    return ProfilConnexion(
      id: id,
      nomComplet: nomComplet,
      fonction: fonction,
      etablissementNom: etablissementNom,
      photo: photo,
      presentation: presentation,
      inscritLe: inscritLe,
      nbPublications: nbPublications,
      nbReactions: nbReactions,
      nbAbonnes: nbAbonnes,
      nbAbonnements: nbAbonnements,
      suiviParMoi: valeur ? false : suiviParMoi,
      bloqueParMoi: valeur,
      estMoi: estMoi,
    );
  }
}

/// Profil et ses publications, forme de GET /mur/membres/:id.
class PageProfil {
  const PageProfil(
      {required this.profil, required this.publications, this.suivante});
  final ProfilConnexion profil;
  final List<PublicationConnexion> publications;
  final String? suivante;
}

/// Notification de la cloche, forme de GET /notifications.
class NotificationConnexion {
  NotificationConnexion({
    required this.id,
    this.type = '',
    this.titre = '',
    this.message = '',
    this.lienType = '',
    this.lienId = '',
    this.lue = false,
    this.creeLe,
  });

  factory NotificationConnexion.fromJson(Map<String, dynamic> j) {
    return NotificationConnexion(
      id: (j['id'] ?? '').toString(),
      type: (j['type'] ?? '').toString(),
      titre: (j['titre'] ?? '').toString(),
      message: (j['message'] ?? '').toString(),
      lienType: (j['lien_type'] ?? '').toString(),
      lienId: (j['lien_id'] ?? '').toString(),
      lue: j['lue'] == true,
      creeLe: j['cree_le'] == null
          ? null
          : DateTime.tryParse(j['cree_le'].toString()),
    );
  }

  final String id;
  final String type;
  final String titre;
  final String message;
  final String lienType;
  final String lienId;
  final bool lue;
  final DateTime? creeLe;

  bool get estMention => type == 'mur_mention';
  bool get estMur => type.startsWith('mur_');
}

/// Verset choisi dans les données Bible existantes : le texte
/// vient de la Bible embarquée, jamais recopié à la main.
class VersetChoisi {
  const VersetChoisi({required this.reference, required this.texte});
  final String reference;
  final String texte;
}

/// Média choisi dans le compositeur : photo (octets et adresse
/// de données) ou vidéo courte (octets et nom de fichier).
class MediaChoisi {
  const MediaChoisi(
      {required this.bytes,
      required this.nom,
      required this.estVideo,
      this.dataUrl});
  final List<int> bytes;
  final String nom;
  final bool estVideo;
  final String? dataUrl;

  /// Adresse de données JPEG, pour la photo publiée.
  static String dataUrlPhoto(List<int> bytes) =>
      'data:image/jpeg;base64,${base64Encode(bytes)}';
}

/// Motifs de signalement, clés françaises envoyées au serveur,
/// qui les normalise vers ses clés stockées.
const motifsSignalement = <(String, String)>[
  ('harcelement', 'Harcèlement'),
  ('propos_haineux', 'Propos haineux'),
  ('menace', 'Menace'),
  ('desinformation', 'Désinformation'),
  ('spam', 'Contenu indésirable'),
  ('securite_enfant', 'Sécurité des enfants'),
  ('erreur_doctrinale', 'Erreur doctrinale'),
  ('trafic_influence', 'Trafic d’influence'),
  ('mauvaise_gestion_finances', 'Mauvaise gestion des finances'),
  ('autre', 'Autre'),
];

/// Accès au mur pour les pages nouvelles. L'implémentation
/// réelle vit dans service_connexion.dart ; les tests injectent
/// un faux service.
abstract class ServiceConnexion {
  Future<PagePublications> chargerFil(
      {String? categorie, String? q, String? avant, int limite = 20});
  Future<List<PublicationConnexion>> chargerActualites();
  Future<PublicationConnexion> chargerDetail(String id);
  Future<PublicationConnexion> publier(
      {required String texte, required String categorie, String? photo, List<String>? photos});

  /// Modifier sa publication, lot 1 Connexion 2.0 : auteur
  /// seul, texte et catégorie seulement.
  Future<PublicationConnexion> modifierPublication(String id,
      {required String texte, required String categorie});

  /// Bloquer et débloquer un membre, lot 1 Connexion 2.0.
  Future<void> bloquerMembre(String membreId);
  Future<void> debloquerMembre(String membreId);

  /// Découvrir des membres, lot 1 Connexion 2.0 : sans
  /// recherche, les plus actifs ; avec recherche, par mot.
  Future<List<MembreConnexion>> chargerDecouvrir({String? q});
  Future<PublicationConnexion> publierVideo(String id,
      {required List<int> bytes, required String filename});
  Future<void> supprimerVideo(String id);
  Future<void> supprimerPublication(String id);
  Future<CompteReactions> reagir(String id, String type);
  Future<CompteReactions> retirerReaction(String id);
  Future<List<CommentaireConnexion>> chargerCommentaires(String id);
  Future<CommentaireConnexion> commenter(String id, String texte,
      {String? parentId, List<String>? mentions});
  Future<void> supprimerCommentaire(String id);
  Future<List<MembreConnexion>> rechercherMembres(String q);
  Future<PageProfil> chargerProfil(String membreId,
      {String? avant, int limite = 20});
  Future<void> suivre(String membreId);
  Future<void> nePlusSuivre(String membreId);
  Future<List<MembreConnexion>> chargerAbonnes(String membreId);
  Future<List<MembreConnexion>> chargerAbonnements(String membreId);
  Future<void> enregistrer(String id);
  Future<void> retirerEnregistrement(String id);
  Future<PagePublications> chargerEnregistrements(
      {String? avant, int limite = 20});
  Future<Map<String, String>> chargerPhotosAuteurs(List<String> ids);
  Future<List<NotificationConnexion>> chargerNotifications();
  Future<void> marquerNotificationLue(String id);
  Future<void> toutMarquerLu();

  /// Détail d'un paiement lié à une notification, et sa
  /// facture, correctif global 27 nov. 2026 : la cotisation
  /// soldée s'ouvre depuis l'onglet Notifications.
  Future<Map<String, dynamic>?> chargerPaiement(String id);
  Future<List<int>?> telechargerFacture(String reference);
  Future<void> signaler(
      {required String cibleType,
      required String cibleId,
      required String motif,
      String? description});
  Future<List<VersetChoisi>> rechercherVersets(String q);
}
