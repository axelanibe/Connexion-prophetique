import '../dictionary.dart';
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

// ---------- Dictionnaire et personnages servis par le serveur,
// 9 déc. 2026, maquette validée. Modèles, mapping de migration
// et aides pures, sans texte inventé : les règles sont les
// mêmes que côté serveur, voir src/dictionnaire.js.

/// Langue d'origine depuis le numéro Strong : H pour
/// l'hébreu, G pour le grec. Un Strong composé, H1984 +
/// H3050, commence par H, il est hébreu.
String langueOrigineDepuisStrong(String strong) {
  final s = strong.trim();
  if (s.startsWith('H')) return 'Hébreu';
  if (s.startsWith('G')) return 'Grec';
  return '';
}

/// Premier livre cité dans une référence, par exemple Genèse
/// pour « Genèse 6 à 9 », 2 Samuel pour « 2 Samuel 11 et 12 ».
String premierLivreReference(String reference) {
  final ref = reference.trim();
  final m = RegExp(r"^(\d?\s?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’\- ]*?)\s*\d").firstMatch(ref);
  if (m != null) return m.group(1)!.replaceAll(RegExp(r'\s+'), ' ').trim();
  return ref.split(';').first.trim();
}

/// Un mot du dictionnaire biblique servi par le serveur.
class MotDictionnaire {
  MotDictionnaire({
    required this.id,
    required this.mot,
    required this.langueOrigine,
    this.translitteration = '',
    this.ecritureOriginale = '',
    required this.definition,
    this.reference = '',
    this.strong = '',
    this.livre = '',
    this.source = 'serveur',
    DateTime? creeLe,
    DateTime? modifieLe,
  })  : creeLe = creeLe ?? _sansDate,
        modifieLe = modifieLe ?? _sansDate;

  static final DateTime _sansDate =
      DateTime.fromMillisecondsSinceEpoch(0, isUtc: true);

  factory MotDictionnaire.fromJson(Map<String, dynamic> json) {
    DateTime lireDate(Object? valeur) {
      if (valeur is String) return DateTime.tryParse(valeur) ?? _sansDate;
      return _sansDate;
    }

    return MotDictionnaire(
      id: (json['id'] ?? '').toString(),
      mot: (json['mot'] ?? '').toString(),
      langueOrigine: (json['langue_origine'] ?? '').toString(),
      translitteration: (json['translitteration'] ?? '').toString(),
      ecritureOriginale: (json['ecriture_originale'] ?? '').toString(),
      definition: (json['definition'] ?? '').toString(),
      reference: (json['reference'] ?? '').toString(),
      strong: (json['strong'] ?? '').toString(),
      livre: (json['livre'] ?? '').toString(),
      source: (json['source'] ?? 'serveur').toString(),
      creeLe: lireDate(json['cree_le']),
      modifieLe: lireDate(json['modifie_le']),
    );
  }

  final String id;
  final String mot;
  final String langueOrigine;
  final String translitteration;
  final String ecritureOriginale;
  final String definition;
  final String reference;
  final String strong;
  final String livre;
  final String source;
  final DateTime creeLe;
  final DateTime modifieLe;

  Map<String, dynamic> toJson() => {
        'id': id,
        'mot': mot,
        'langue_origine': langueOrigine,
        'translitteration': translitteration,
        'ecriture_originale': ecritureOriginale,
        'definition': definition,
        'reference': reference,
        'strong': strong,
        'livre': livre,
        'source': source,
        'cree_le': creeLe.toIso8601String(),
        'modifie_le': modifieLe.toIso8601String(),
      };
}

/// Mapping d'une entrée DictEntry vers un mot du serveur :
/// french vers mot, hebrew vers écriture originale,
/// transliteration, meaningFr vers définition, reference,
/// strong, book vers livre. La langue vient du Strong.
MotDictionnaire motDepuisEntreeDict(DictEntry entree, {String id = ''}) {
  return MotDictionnaire(
    id: id,
    mot: entree.french,
    langueOrigine: langueOrigineDepuisStrong(entree.strong),
    translitteration: entree.transliteration,
    ecritureOriginale: entree.hebrew,
    definition: entree.meaningFr,
    reference: entree.reference,
    strong: entree.strong,
    livre: entree.book,
    source: 'local',
  );
}

/// Fusion des 48 mots essentiels et des 66 mots par livre :
/// même mot et même Strong fusionnent, la référence du livre
/// est gardée quand elle existe. Même mot, Strong différent,
/// deux lignes distinctes, hébreu et grec.
List<MotDictionnaire> fusionnerMotsDictionnaire(
    List<DictEntry> essentiels, List<DictEntry> parLivre) {
  final parCle = <String, MotDictionnaire>{};
  for (final entree in [...essentiels, ...parLivre]) {
    final mot = motDepuisEntreeDict(entree);
    final cle = '${mot.mot}\u0000${mot.strong}';
    final precedent = parCle[cle];
    if (precedent == null) {
      parCle[cle] = mot;
      continue;
    }
    parCle[cle] = MotDictionnaire(
      id: precedent.id,
      mot: precedent.mot,
      langueOrigine: precedent.langueOrigine,
      translitteration: precedent.translitteration,
      ecritureOriginale: precedent.ecritureOriginale,
      definition: precedent.definition,
      reference:
          precedent.reference.isEmpty ? mot.reference : precedent.reference,
      strong: precedent.strong,
      livre: precedent.livre.isEmpty ? mot.livre : precedent.livre,
      source: precedent.source,
    );
  }
  final lignes = parCle.values.toList();
  lignes.sort((a, b) {
    final ordre = a.mot.toLowerCase().compareTo(b.mot.toLowerCase());
    return ordre != 0 ? ordre : a.strong.compareTo(b.strong);
  });
  return lignes;
}

/// Une fiche personnage servie par le serveur. Le détail
/// jsonb préserve le contenu riche de la fiche locale :
/// repères, histoire, leçons, questions, verset, prière,
/// signification du nom, plan de lecture.
class PersonnageBiblique {
  PersonnageBiblique({
    required this.id,
    required this.nom,
    this.periode = '',
    this.livrePrincipal = '',
    required this.resume,
    this.lecon = '',
    this.detail = const <String, dynamic>{},
    this.reference = '',
    this.ancienTestament = true,
    this.femme = false,
    this.source = 'serveur',
    DateTime? creeLe,
    DateTime? modifieLe,
  })  : creeLe = creeLe ?? MotDictionnaire._sansDate,
        modifieLe = modifieLe ?? MotDictionnaire._sansDate;

  factory PersonnageBiblique.fromJson(Map<String, dynamic> json) {
    DateTime lireDate(Object? valeur) {
      if (valeur is String) return DateTime.tryParse(valeur) ?? MotDictionnaire._sansDate;
      return MotDictionnaire._sansDate;
    }

    final brut = json['detail'];
    final detail = brut is Map<String, dynamic>
        ? brut
        : brut is Map
            ? Map<String, dynamic>.from(brut)
            : const <String, dynamic>{};
    return PersonnageBiblique(
      id: (json['id'] ?? '').toString(),
      nom: (json['nom'] ?? '').toString(),
      periode: (json['periode'] ?? '').toString(),
      livrePrincipal: (json['livre_principal'] ?? '').toString(),
      resume: (json['resume'] ?? '').toString(),
      lecon: (json['lecon'] ?? '').toString(),
      detail: detail,
      reference: (json['reference'] ?? '').toString(),
      ancienTestament: json['ancien_testament'] != false,
      femme: json['femme'] == true,
      source: (json['source'] ?? 'serveur').toString(),
      creeLe: lireDate(json['cree_le']),
      modifieLe: lireDate(json['modifie_le']),
    );
  }

  final String id;
  final String nom;
  final String periode;
  final String livrePrincipal;
  final String resume;
  final String lecon;
  final Map<String, dynamic> detail;
  final String reference;
  final bool ancienTestament;
  final bool femme;
  final String source;
  final DateTime creeLe;
  final DateTime modifieLe;

  List<Map<String, dynamic>> _blocs(String cle) {
    final liste = detail[cle];
    if (liste is! List) return const [];
    return [
      for (final e in liste)
        if (e is Map<String, dynamic>)
          e
        else if (e is Map)
          Map<String, dynamic>.from(e),
    ];
  }

  String get role => (detail['role'] ?? '').toString();
  String get significationNom => (detail['significationNom'] ?? '').toString();
  List<Map<String, dynamic>> get reperes => _blocs('reperes');
  List<Map<String, dynamic>> get histoire => _blocs('histoire');
  String get titreRetient => (detail['titreRetient'] ?? '').toString();
  List<Map<String, dynamic>> get retient => _blocs('retient');
  List<Map<String, dynamic>> get lecons => _blocs('lecons');
  List<String> get questions {
    final liste = detail['questions'];
    if (liste is! List) return const [];
    return [for (final q in liste) q.toString()];
  }

  List<Map<String, dynamic>> get planLecture => _blocs('planLecture');
  String get verset => (detail['verset'] ?? '').toString();
  String get referenceVerset => (detail['referenceVerset'] ?? '').toString();
  String get priere => (detail['priere'] ?? '').toString();
  int get volume => detail['volume'] is num ? (detail['volume'] as num).toInt() : 1;
  bool get deuterocanonique => detail['deuterocanonique'] == true;

  Map<String, dynamic> toJson() => {
        'id': id,
        'nom': nom,
        'periode': periode,
        'livre_principal': livrePrincipal,
        'resume': resume,
        'lecon': lecon,
        'detail': detail,
        'reference': reference,
        'ancien_testament': ancienTestament,
        'femme': femme,
        'source': source,
        'cree_le': creeLe.toIso8601String(),
        'modifie_le': modifieLe.toIso8601String(),
      };
}

Map<String, dynamic> _blocJson(BlocEtude bloc) => {
      'titre': bloc.titre,
      'texte': bloc.texte,
      'reference': bloc.reference,
    };

Map<String, dynamic> _etapeJson(EtapeHistoire etape) => {
      'titre': etape.titre,
      'texte': etape.texte,
      'reference': etape.reference,
    };

/// Mapping d'une fiche locale vers un personnage du serveur.
/// Leçon principale : titre de la première leçon quand la
/// fiche en a une, vide sinon, jamais inventée. Période :
/// vide, la fiche ne la donne pas. Livre principal : premier
/// livre cité dans la référence de la fiche.
PersonnageBiblique personnageDepuisFiche(FichePersonnage fiche,
    {String id = ''}) {
  return PersonnageBiblique(
    id: id,
    nom: fiche.nom,
    periode: '',
    livrePrincipal: premierLivreReference(fiche.reference),
    resume: fiche.resume,
    lecon: fiche.lecons.isEmpty ? '' : fiche.lecons.first.titre,
    detail: {
      'role': fiche.role,
      'significationNom': fiche.significationNom,
      'reperes': [for (final b in fiche.reperes) _blocJson(b)],
      'histoire': [for (final e in fiche.histoire) _etapeJson(e)],
      'titreRetient': fiche.titreRetient,
      'retient': [for (final b in fiche.retient) _blocJson(b)],
      'lecons': [for (final b in fiche.lecons) _blocJson(b)],
      'questions': fiche.questions,
      'planLecture': [
        for (final j in fiche.planLecture)
          {'jour': j.jour, 'texte': j.texte},
      ],
      'verset': fiche.verset,
      'referenceVerset': fiche.referenceVerset,
      'priere': fiche.priere,
      'volume': fiche.volume,
      'deuterocanonique': fiche.deuterocanonique,
    },
    reference: fiche.reference,
    ancienTestament: fiche.ancienTestament,
    femme: fiche.femme,
    source: 'local',
  );
}

/// Vrai quand l'entrée est arrivée après la synchronisation
/// précédente : elle porte le badge Nouveau jusqu'à la
/// synchronisation suivante. Sans synchronisation précédente,
/// rien n'est nouveau : le contenu initial n'est pas une
/// nouveauté. Calcul côté client seulement, aucune écriture
/// en base lors d'une lecture.
bool estEntreeNouvelle(DateTime creeLe, DateTime? synchroPrecedente) {
  if (synchroPrecedente == null) return false;
  return creeLe.isAfter(synchroPrecedente);
}

/// Comparaison sans accents, comme la recherche Bible.
String sansAccentsDictionnaire(String texte) {
  const avec = 'àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ';
  const sans = 'aaaeeeeiioouuucAAAEEEEIIOOUUUC';
  var sortie = texte.toLowerCase();
  for (var i = 0; i < avec.length; i++) {
    sortie = sortie.replaceAll(avec[i], sans[i]);
  }
  return sortie;
}

/// Recherche locale sur les mots : mot, translittération,
/// définition, livre et référence, sans accents.
List<MotDictionnaire> rechercherMotsDictionnaire(
    List<MotDictionnaire> mots, String requete) {
  final q = sansAccentsDictionnaire(requete.trim());
  if (q.isEmpty) return List.of(mots);
  return [
    for (final mot in mots)
      if (sansAccentsDictionnaire(
              '${mot.mot} ${mot.translitteration} ${mot.definition} ${mot.livre} ${mot.reference} ${mot.strong}')
          .contains(q))
        mot,
  ];
}

/// Recherche locale sur les personnages : nom, résumé,
/// livre principal et référence, sans accents.
List<PersonnageBiblique> rechercherPersonnagesBibliques(
    List<PersonnageBiblique> personnages, String requete) {
  final q = sansAccentsDictionnaire(requete.trim());
  if (q.isEmpty) return List.of(personnages);
  return [
    for (final personnage in personnages)
      if (sansAccentsDictionnaire(
              '${personnage.nom} ${personnage.resume} ${personnage.livrePrincipal} ${personnage.reference}')
          .contains(q))
        personnage,
  ];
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
