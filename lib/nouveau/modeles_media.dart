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
