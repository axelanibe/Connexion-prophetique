import '../i18n.dart';

// Modèles de la nouvelle Bible, tranche T6, 26 nov. 2026.
// Structure canonique des 66 livres, sans texte inventé : les
// noms et les textes viennent de BibleService, jamais recopiés
// ici. Ancien Testament : livres 0 à 38. Nouveau Testament :
// livres 39 à 65. Groupes repris de l'ancienne page Bible,
// mêmes bornes, mêmes libellés.

/// Nombre de livres de la Bible.
const kNbLivresBible = 66;

/// Nombre de livres de l'Ancien Testament.
const kNbLivresAncienTestament = 39;

/// Indices des livres d'un testament, dans l'ordre canonique.
List<int> indicesTestament(bool ancien) {
  final debut = ancien ? 0 : kNbLivresAncienTestament;
  final fin = ancien ? kNbLivresAncienTestament : kNbLivresBible;
  return [for (var i = debut; i < fin; i++) i];
}

/// Vrai si le livre appartient à l'Ancien Testament.
bool estAncienTestament(int livre) => livre < kNbLivresAncienTestament;

/// Groupe de livres, titre et bornes incluses.
class GroupeLivresBible {
  const GroupeLivresBible(this.titre, this.debut, this.fin);
  final String titre;
  final int debut;
  final int fin;
}

/// Groupes de l'Ancien Testament.
final groupesAncienTestament = <GroupeLivresBible>[
  GroupeLivresBible(tr('La Loi'), 0, 4),
  GroupeLivresBible(tr('Livres historiques'), 5, 16),
  GroupeLivresBible(tr('Poésie et sagesse'), 17, 21),
  GroupeLivresBible(tr('Prophètes'), 22, 38),
];

/// Groupes du Nouveau Testament.
final groupesNouveauTestament = <GroupeLivresBible>[
  GroupeLivresBible(tr('Évangiles'), 39, 42),
  GroupeLivresBible('Actes', 43, 43),
  GroupeLivresBible(tr('Lettres de Paul'), 44, 56),
  GroupeLivresBible(tr('Lettres générales'), 57, 64),
  GroupeLivresBible('Apocalypse', 65, 65),
];

/// Groupes du testament demandé.
List<GroupeLivresBible> groupesTestament(bool ancien) =>
    ancien ? groupesAncienTestament : groupesNouveauTestament;

// Études bibliques, personnages et versets à mémoriser,
// 5 déc. 2026. Données extraites des 20 études de la série
// et de la maquette validée, jamais recopiées à la main.
// Textes bibliques : Louis Segond 1910, citations exactes.

/// Un bloc titré d'une fiche : un repère, un point retenu,
/// une leçon. Le titre est un intitulé, jamais un fait
/// inventé ; la référence est celle de l'étude.
class BlocEtude {
  const BlocEtude(this.titre, this.texte, [this.reference = '']);
  final String titre;
  final String texte;
  final String reference;
}

/// Une étape de « L'histoire en détail », titre numéroté
/// dans l'étude, texte et références.
class EtapeHistoire {
  const EtapeHistoire(this.titre, this.texte, [this.reference = '']);
  final String titre;
  final String texte;
  final String reference;
}

/// Un jour du plan de lecture de 7 jours.
class JourLecture {
  const JourLecture(this.jour, this.texte);
  final int jour;
  final String texte;
}

/// Une fiche personnage, une des 20 études de la série (volume 1)
/// ou une des 78 études du fichier d'Axel (volumes 2 à 5).
/// Aucune rubrique succès ou erreur forcée : quand le récit
/// ne rapporte pas de chute, la fiche ne présente pas de
/// rubrique erreurs, et pour Jésus le titre est Son œuvre.
/// Les 78 fiches ont 3 leçons, 2 questions, verset et prière,
/// sans repères, sans rubrique retenue, sans plan de lecture :
/// ces champs sont vides par défaut, la vue les masque.
/// Les deux fiches deutérocanoniques (Tobit et Tobie, Judith)
/// portent le drapeau deuterocanonique, leur verset n'a pas de
/// texte dans bible.json (66 livres), seule la référence est
/// gardée.
class FichePersonnage {
  const FichePersonnage({
    required this.nom,
    required this.role,
    required this.reference,
    required this.ancienTestament,
    required this.femme,
    required this.resume,
    required this.significationNom,
    this.reperes = const <BlocEtude>[],
    required this.histoire,
    this.titreRetient = '',
    this.retient = const <BlocEtude>[],
    required this.lecons,
    required this.questions,
    this.planLecture = const <JourLecture>[],
    required this.verset,
    required this.referenceVerset,
    required this.priere,
    this.volume = 1,
    this.deuterocanonique = false,
  });
  final String nom;
  final String role;
  final String reference;
  final bool ancienTestament;
  final bool femme;
  final String resume;
  final String significationNom;
  final List<BlocEtude> reperes;
  final List<EtapeHistoire> histoire;
  final String titreRetient;
  final List<BlocEtude> retient;
  final List<BlocEtude> lecons;
  final List<String> questions;
  final List<JourLecture> planLecture;
  final String verset;
  final String referenceVerset;
  final String priere;

  /// Volume de la fiche : 1 pour les 20 premières études,
  /// 2 à 5 pour les 78 du fichier d'Axel.
  final int volume;

  /// Vrai pour les fiches tirées d'un livre
  /// deutérocanonique, hors des 66 livres de la Bible.
  final bool deuterocanonique;
}

/// Un chapitre d'Hénoch : titre et versets, dans l'ordre du PDF
/// fourni par Axel. Texte anglais seulement, hors des 66 livres.
class ChapitreEnoch {
  const ChapitreEnoch(this.titre, this.versets);
  final String titre;
  final List<String> versets;
}

/// Un livre d'Hénoch : titre et chapitres. Hors des 66 livres :
/// Hénoch n'entre ni dans le commentaire des 66 livres ni dans
/// les Versets à mémoriser.
class LivreEnoch {
  const LivreEnoch(this.titre, this.chapitres);
  final String titre;
  final List<ChapitreEnoch> chapitres;
}

/// Une partie d'Hénoch en français : titre et bornes en
/// chapitres globaux 1 à 105, selon les 5 parties de Martin
/// plus l'introduction. Le texte français garde sa structure,
/// sans alignement sur les 5 livres anglais.
class PartieEnochFr {
  const PartieEnochFr(this.titre, this.debut, this.fin);
  final String titre;
  final int debut;
  final int fin;
}

/// Un verset à mémoriser, Louis Segond 1910 en français,
/// King James en anglais. Le thème est le nom FR du sujet.
class VersetMemoriser {
  const VersetMemoriser(this.reference, this.theme, this.texte,
      {this.referenceEn = '', this.texteEn = ''});
  final String reference;
  final String theme;
  final String texte;
  final String referenceEn;
  final String texteEn;

  /// Référence et texte selon la langue de l'application.
  String referenceLangue(bool en) =>
      en && referenceEn.isNotEmpty ? referenceEn : reference;
  String texteLangue(bool en) =>
      en && texteEn.isNotEmpty ? texteEn : texte;
}

/// Un sujet de versets à mémoriser, modèle Bible Promise.
class SujetVersets {
  const SujetVersets(this.nomFr, this.nomEn, this.versets);
  final String nomFr;
  final String nomEn;
  final List<VersetMemoriser> versets;

  /// Nom selon la langue de l'application.
  String nom(bool en) => en ? nomEn : nomFr;
}

/// Une section du parcours, de Genèse à Apocalypse.
class SectionVersets {
  const SectionVersets(
      this.nomFr, this.nomEn, this.parcoursFr, this.parcoursEn, this.sujets);
  final String nomFr;
  final String nomEn;
  final String parcoursFr;
  final String parcoursEn;
  final List<SujetVersets> sujets;

  /// Nom et plage selon la langue de l'application.
  String nom(bool en) => en ? nomEn : nomFr;
  String parcours(bool en) => en ? parcoursEn : parcoursFr;
}
