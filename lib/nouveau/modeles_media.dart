// Modèles Média Chrétien, lot A, 11 déc. 2026.
// Département sous tutelle de CONNEXION PROPHÉTIQUE, marque MC.
// Rubriques fermées, Parole Vivante rubrique phare sans
// section séparée. Les contenus viennent des routes
// existantes, enseignements, actualités, témoignages,
// cultes en direct. Aucun contenu inventé, liste vide honnête.
import '../i18n.dart';

/// Rubriques de Média Chrétien, même liste que le serveur.
enum RubriqueMedia {
  paroleVivante('parole_vivante', 'Parole Vivante'),
  enseignements('enseignements', 'Enseignements'),
  actualites('actualites', 'Actualités'),
  temoignages('temoignages', 'Témoignages'),
  directs('directs', 'Directs');

  const RubriqueMedia(this.code, this.libelle);
  final String code;

  /// Clé française, traduite par tr() à l'affichage.
  final String libelle;

  static RubriqueMedia depuisCode(String? code) {
    for (final rubrique in values) {
      if (rubrique.code == code) return rubrique;
    }
    return RubriqueMedia.paroleVivante;
  }
}

/// Statuts de publication, même liste que le serveur.
enum StatutPublicationMedia {
  brouillon('brouillon', 'Brouillon'),
  enModeration('en_moderation', 'Envoyer au Bureau'),
  publie('publie', 'Publier'),
  refuse('refuse', 'Refusé');

  const StatutPublicationMedia(this.code, this.libelle);
  final String code;
  final String libelle;
}

/// Un contenu de Média Chrétien, forme commune aux rubriques.
/// Le lien est celui du contenu réel, fichier, direct ou
/// replay. Sans lien, aucun bouton de lecture.
class ContenuMedia {
  const ContenuMedia({
    required this.id,
    required this.rubrique,
    required this.titre,
    this.texte = '',
    this.auteur = '',
    this.lien = '',
    this.date,
    this.statut = '',
    this.source = '',
  });

  final String id;
  final RubriqueMedia rubrique;
  final String titre;
  final String texte;
  final String auteur;
  final String lien;
  final DateTime? date;
  final String statut;

  /// Table d'origine, enseignements, actualites, temoignages,
  /// directs. Sert à la modération et au calendrier.
  final String source;
}

DateTime? _date(dynamic valeur) =>
    valeur == null ? null : DateTime.tryParse(valeur.toString());

String _texte(dynamic valeur) => (valeur ?? '').toString().trim();

/// Enseignement du serveur vers Média. La rubrique vient du
/// serveur, repli Parole Vivante pour les anciennes lignes.
ContenuMedia contenuMediaDepuisEnseignement(Map<String, dynamic> ligne) {
  return ContenuMedia(
    id: _texte(ligne['id']),
    rubrique: RubriqueMedia.depuisCode(_texte(ligne['rubrique'])),
    titre: _texte(ligne['titre']),
    texte: _texte(ligne['description']),
    auteur: _texte(ligne['orateur']),
    lien: _texte(ligne['lien_audio']),
    date: _date(ligne['programmee_le']) ?? _date(ligne['publie_le']),
    statut: _texte(ligne['statut_publication']),
    source: 'enseignements',
  );
}

ContenuMedia contenuMediaDepuisActualite(Map<String, dynamic> ligne) {
  return ContenuMedia(
    id: _texte(ligne['id']),
    rubrique: RubriqueMedia.actualites,
    titre: _texte(ligne['titre']),
    texte: _texte(ligne['texte']),
    date: _date(ligne['programmee_le']) ?? _date(ligne['publiee_le']),
    statut: _texte(ligne['statut_publication']),
    source: 'actualites',
  );
}

/// Témoignage approuvé ou en modération, forme de
/// GET /temoignages. Le lien signé peut être vide, texte seul.
ContenuMedia contenuMediaDepuisTemoignage(Map<String, dynamic> ligne) {
  final texte = _texte(ligne['texte']);
  final auteur = _texte(ligne['auteur_nom']);
  return ContenuMedia(
    id: _texte(ligne['id']),
    rubrique: RubriqueMedia.temoignages,
    titre: auteur.isEmpty ? tr('Témoignage') : auteur,
    texte: texte,
    auteur: auteur,
    lien: _texte(ligne['url']).isNotEmpty
        ? _texte(ligne['url'])
        : _texte(ligne['lien']),
    date: _date(ligne['cree_le']),
    statut: _texte(ligne['statut']),
    source: 'temoignages',
  );
}

/// Culte en direct ou replay, forme de GET /cultes-direct.
ContenuMedia contenuMediaDepuisDirect(Map<String, dynamic> ligne) {
  final direct = _texte(ligne['url_direct']);
  final replay = _texte(ligne['url_replay']);
  return ContenuMedia(
    id: _texte(ligne['id']),
    rubrique: RubriqueMedia.directs,
    titre: _texte(ligne['titre']),
    texte: _texte(ligne['statut']),
    lien: direct.isNotEmpty ? direct : replay,
    date: _date(ligne['date']),
    statut: _texte(ligne['statut']),
    source: 'directs',
  );
}

/// Élément du calendrier éditorial, forme de
/// GET /admin/media-chretien/calendrier.
ContenuMedia contenuMediaDepuisCalendrier(Map<String, dynamic> ligne) {
  return ContenuMedia(
    id: _texte(ligne['id']),
    rubrique: RubriqueMedia.depuisCode(_texte(ligne['rubrique'])),
    titre: _texte(ligne['titre']).isEmpty
        ? _texte(ligne['texte'])
        : _texte(ligne['titre']),
    texte: _texte(ligne['texte']),
    date: _date(ligne['date']),
    statut: _texte(ligne['statut_publication']),
    source: _texte(ligne['source']),
  );
}

/// Adresse de partage Facebook d'un contenu. Le lien partagé
/// est celui du contenu, sinon la page du site. Aucune page
/// Facebook n'est inventée ici.
String adressePartageFacebook(String lien) {
  final cible = lien.trim().isEmpty
      ? 'https://www.connexionprophetique.com'
      : lien.trim();
  return 'https://www.facebook.com/sharer/sharer.php?u=${Uri.encodeComponent(cible)}';
}

/// Qualité de lecture. Économie par défaut, pensée pour les
/// connexions faibles. Le fichier servi reste celui de la
/// structure, le choix règle le mode de lecture et le
/// téléchargement manuel, jamais un débit inventé.
enum QualiteLectureMedia {
  economie('economie', 'Économie'),
  standard('standard', 'Standard');

  const QualiteLectureMedia(this.code, this.libelle);
  final String code;
  final String libelle;

  static QualiteLectureMedia depuisCode(String? code) =>
      code == 'standard' ? standard : economie;
}

/// Liens officiels de la structure, donnés par Axel le
/// 11 déc. 2026. Le serveur les sert en configuration, ces
/// constantes ne sont qu'un repli si la configuration est
/// injoignable.
const lienYoutubeMediaDefaut = 'https://youtube.com/@connexionprophetique';
const lienFacebookMediaDefaut = 'https://facebook.com/CILE2022';

/// Trois entrées seulement côté membre, restructuration du
/// 11 déc. 2026. Actualités et Témoignages vivent en filtres
/// dans Enseignements. Les rubriques de données restent
/// inchangées côté serveur.
enum EntreeMedia {
  paroleVivante('Parole Vivante'),
  enseignements('Enseignements'),
  directs('Directs');

  const EntreeMedia(this.libelle);
  final String libelle;
}

/// Filtres du flux Enseignements, recherche en plus.
enum FiltreEnseignements {
  tous('Tous'),
  enseignements('Enseignements'),
  actualites('Actualités'),
  temoignages('Témoignages');

  const FiltreEnseignements(this.libelle);
  final String libelle;
}

/// Vrai quand le contenu passe le filtre et la recherche.
/// Recherche simple, titre, texte et auteur, sans casse.
bool contenuMediaVisible(
  ContenuMedia contenu,
  FiltreEnseignements filtre,
  String recherche,
) {
  final passeFiltre = switch (filtre) {
    FiltreEnseignements.tous => true,
    FiltreEnseignements.enseignements =>
      contenu.rubrique == RubriqueMedia.enseignements ||
          contenu.rubrique == RubriqueMedia.paroleVivante ||
          contenu.source == 'directs',
    FiltreEnseignements.actualites =>
      contenu.rubrique == RubriqueMedia.actualites,
    FiltreEnseignements.temoignages =>
      contenu.rubrique == RubriqueMedia.temoignages,
  };
  if (!passeFiltre) return false;
  final mot = recherche.trim().toLowerCase();
  if (mot.isEmpty) return true;
  return contenu.titre.toLowerCase().contains(mot) ||
      contenu.texte.toLowerCase().contains(mot) ||
      contenu.auteur.toLowerCase().contains(mot);
}

/// Contenus triés du plus récent au plus ancien, sans date
/// en dernier. Tri stable sur le titre à date égale.
List<ContenuMedia> trierContenusMedia(List<ContenuMedia> contenus) {
  final liste = [...contenus];
  liste.sort((a, b) {
    final da = a.date;
    final db = b.date;
    if (da == null && db == null) return a.titre.compareTo(b.titre);
    if (da == null) return 1;
    if (db == null) return -1;
    final parDate = db.compareTo(da);
    return parDate != 0 ? parDate : a.titre.compareTo(b.titre);
  });
  return liste;
}

/// État d'une source de direct, tel que détecté côté
/// serveur. En direct seulement sur preuves serveur. Inconnu
/// assumé quand la source ne peut pas être lue, Facebook
/// sans jeton par exemple.
class SourceDirectMedia {
  const SourceDirectMedia({
    required this.etat,
    this.titre = '',
    this.urlDirect = '',
    this.urlIntegration = '',
    this.urlChaine = '',
    this.videoId = '',
    this.source = '',
  });

  /// en_direct, hors_direct ou inconnu.
  final String etat;
  final String titre;
  final String urlDirect;
  final String urlIntegration;

  /// Chaîne YouTube ou page Facebook, selon la source.
  final String urlChaine;
  final String videoId;

  /// page_publique, api_officielle, cultes_direct ou aucune.
  final String source;

  bool get enDirect => etat == 'en_direct' && urlDirect.isNotEmpty;
  bool get inconnu => etat == 'inconnu';
}

/// État complet du direct, forme de
/// GET /media-chretien/directs.
class EtatDirectMedia {
  const EtatDirectMedia({
    required this.youtube,
    required this.facebook,
    this.prochain,
    this.rediffusions = const [],
    this.verifieLe,
  });

  final SourceDirectMedia youtube;
  final SourceDirectMedia facebook;

  /// Prochain direct programmé depuis cultes_direct, date
  /// seule, sans heure inventée.
  final ContenuMedia? prochain;

  /// Rediffusions connues, rangées dans Enseignements.
  final List<ContenuMedia> rediffusions;
  final DateTime? verifieLe;

  bool get enDirect => youtube.enDirect || facebook.enDirect;
}

SourceDirectMedia _sourceDirect(dynamic valeur, String cleChaine) {
  if (valeur is! Map<String, dynamic>) {
    return const SourceDirectMedia(etat: 'inconnu');
  }
  return SourceDirectMedia(
    etat: _texte(valeur['etat']).isEmpty ? 'inconnu' : _texte(valeur['etat']),
    titre: _texte(valeur['titre']),
    urlDirect: _texte(valeur['url_direct']),
    urlIntegration: _texte(valeur['url_integration']),
    urlChaine: _texte(valeur[cleChaine]),
    videoId: _texte(valeur['video_id']),
    source: _texte(valeur['source']),
  );
}

EtatDirectMedia etatDirectMediaDepuisServeur(Map<String, dynamic> donnees) {
  final prochain = donnees['prochain'];
  final rediffusions = donnees['rediffusions'];
  return EtatDirectMedia(
    youtube: _sourceDirect(donnees['youtube'], 'url_chaine'),
    facebook: _sourceDirect(donnees['facebook'], 'url_page'),
    prochain: prochain is Map<String, dynamic>
        ? contenuMediaDepuisDirect(prochain)
        : null,
    rediffusions: [
      if (rediffusions is List)
        for (final ligne in rediffusions)
          if (ligne is Map<String, dynamic>)
            contenuMediaDepuisRediffusion(ligne),
    ],
    verifieLe: _date(donnees['verifie_le']),
  );
}

/// Rediffusion rangée dans Enseignements. La source reste
/// directs, pour l'étiquette Rediffusion à l'affichage.
ContenuMedia contenuMediaDepuisRediffusion(Map<String, dynamic> ligne) {
  final direct = contenuMediaDepuisDirect(ligne);
  return ContenuMedia(
    id: direct.id,
    rubrique: RubriqueMedia.enseignements,
    titre: direct.titre,
    texte: 'Rediffusion',
    lien: _texte(ligne['url_replay']).isNotEmpty
        ? _texte(ligne['url_replay'])
        : direct.lien,
    date: direct.date,
    statut: direct.statut,
    source: 'directs',
  );
}

/// Un message du chat du direct. Masqué par la structure, il
/// garde sa place sans texte côté membre.
class MessageDirectMedia {
  const MessageDirectMedia({
    required this.id,
    required this.auteur,
    required this.texte,
    this.masque = false,
    this.date,
  });

  final String id;
  final String auteur;
  final String texte;
  final bool masque;
  final DateTime? date;
}

MessageDirectMedia messageDirectMediaDepuisServeur(
  Map<String, dynamic> ligne,
) {
  return MessageDirectMedia(
    id: _texte(ligne['id']),
    auteur: _texte(ligne['auteur']),
    texte: _texte(ligne['texte']),
    masque: ligne['masque'] == true,
    date: _date(ligne['cree_le']),
  );
}

/// Reprise d'écoute réelle, dernier contenu ouvert par le
/// membre sur cet appareil. Aucune position inventée, le
/// lecteur Parole Vivante ne persiste pas de position.
class RepriseMedia {
  const RepriseMedia({
    required this.titre,
    required this.lien,
    this.rubrique = RubriqueMedia.enseignements,
  });

  final String titre;
  final String lien;
  final RubriqueMedia rubrique;
}
