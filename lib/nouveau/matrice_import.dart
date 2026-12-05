// Import de matrice scolaire, côté client, 5 déc. 2026.
// Lecture CSV ou Excel, suggestions tirées du fichier réel,
// extraction des élèves de la structure seulement. Aucune
// donnée de démonstration, aucun nom inventé.
import 'dart:convert';

import 'package:archive/archive.dart';
import 'package:xml/xml.dart';

/// Une matrice lue : en-têtes puis lignes, toutes en texte.
class MatriceLue {
  const MatriceLue({required this.entetes, required this.lignes});
  final List<String> entetes;
  final List<List<String>> lignes;
}

/// Découpe une ligne CSV, guillemets et séparateur gérés.
List<String> decouperLigneCsv(String ligne, String separateur) {
  final cellules = <String>[];
  final tampon = StringBuffer();
  var entreGuillemets = false;
  for (var i = 0; i < ligne.length; i++) {
    final c = ligne[i];
    if (c == '"') {
      if (entreGuillemets && i + 1 < ligne.length && ligne[i + 1] == '"') {
        tampon.write('"');
        i++;
      } else {
        entreGuillemets = !entreGuillemets;
      }
    } else if (c == separateur && !entreGuillemets) {
      cellules.add(tampon.toString().trim());
      tampon.clear();
    } else {
      tampon.write(c);
    }
  }
  cellules.add(tampon.toString().trim());
  return cellules;
}

/// Lit un CSV ou un texte collé. Le séparateur est détecté
/// sur la première ligne, point-virgule ou virgule. La
/// première ligne non vide porte les en-têtes.
MatriceLue lireMatriceCsv(String texte) {
  final lignesBrutes = texte
      .split(RegExp(r'\r?\n'))
      .where((l) => l.trim().isNotEmpty)
      .toList();
  if (lignesBrutes.isEmpty) return const MatriceLue(entetes: [], lignes: []);
  final premiere = lignesBrutes.first;
  final nbPoints = ';'.allMatches(premiere).length;
  final nbVirgules = ','.allMatches(premiere).length;
  final separateur = nbPoints >= nbVirgules ? ';' : ',';
  final entetes = decouperLigneCsv(premiere, separateur);
  final lignes = <List<String>>[];
  for (var i = 1; i < lignesBrutes.length; i++) {
    final cellules = decouperLigneCsv(lignesBrutes[i], separateur);
    if (cellules.every((c) => c.isEmpty)) continue;
    while (cellules.length < entetes.length) {
      cellules.add('');
    }
    lignes.add(cellules);
  }
  return MatriceLue(entetes: entetes, lignes: lignes);
}

int _indiceColonne(String reference) {
  final lettres = RegExp(r'[A-Z]+').firstMatch(reference)?.group(0) ?? 'A';
  var indice = 0;
  for (var i = 0; i < lettres.length; i++) {
    indice = indice * 26 + (lettres.codeUnitAt(i) - 64);
  }
  return indice - 1;
}

/// Lit un classeur Excel (.xlsx) : première feuille, chaînes
/// partagées résolues, cellules vides gardées vides.
MatriceLue lireMatriceXlsx(List<int> octets) {
  final archive = ZipDecoder().decodeBytes(octets);
  final chaines = <String>[];
  final partagees = archive.findFile('xl/sharedStrings.xml');
  if (partagees != null) {
    final doc = XmlDocument.parse(
      utf8.decode(partagees.content as List<int>),
    );
    for (final si in doc.findAllElements('si')) {
      chaines.add(
        si.findAllElements('t').map((e) => e.innerText).join(),
      );
    }
  }
  final feuilles = archive.files
      .where(
        (f) => RegExp(r'xl/worksheets/sheet\d+\.xml$').hasMatch(f.name),
      )
      .toList()
    ..sort((a, b) => a.name.compareTo(b.name));
  if (feuilles.isEmpty) return const MatriceLue(entetes: [], lignes: []);
  final doc = XmlDocument.parse(
    utf8.decode(feuilles.first.content as List<int>),
  );
  final lignes = <List<String>>[];
  for (final rangee in doc.findAllElements('row')) {
    final cellules = <String>[];
    for (final c in rangee.findElements('c')) {
      final ref = c.getAttribute('r') ?? '';
      final indice = ref.isEmpty ? cellules.length : _indiceColonne(ref);
      while (cellules.length <= indice) {
        cellules.add('');
      }
      final type = c.getAttribute('t');
      var valeur = '';
      if (type == 's') {
        final v = c.findElements('v').firstOrNull?.innerText ?? '';
        final idx = int.tryParse(v);
        if (idx != null && idx >= 0 && idx < chaines.length) {
          valeur = chaines[idx];
        }
      } else if (type == 'inlineStr') {
        valeur = c
            .findAllElements('t')
            .map((e) => e.innerText)
            .join();
      } else {
        valeur = c.findElements('v').firstOrNull?.innerText ?? '';
      }
      cellules[indice] = valeur.trim();
    }
    if (cellules.any((c) => c.isNotEmpty)) lignes.add(cellules);
  }
  if (lignes.isEmpty) return const MatriceLue(entetes: [], lignes: []);
  return MatriceLue(entetes: lignes.first, lignes: lignes.sublist(1));
}

/// Normalisation pour comparer un nom ou un matricule :
/// minuscules, accents retirés, espaces resserrés.
String normaliserMatrice(String s) {
  const accents = {
    'à': 'a',
    'â': 'a',
    'ä': 'a',
    'é': 'e',
    'è': 'e',
    'ê': 'e',
    'ë': 'e',
    'î': 'i',
    'ï': 'i',
    'ô': 'o',
    'ö': 'o',
    'ù': 'u',
    'û': 'u',
    'ü': 'u',
    'ç': 'c',
    'ÿ': 'y',
    'ñ': 'n',
  };
  final bas = s.toLowerCase().trim();
  final tampon = StringBuffer();
  for (var i = 0; i < bas.length; i++) {
    tampon.write(accents[bas[i]] ?? bas[i]);
  }
  return tampon.toString().replaceAll(RegExp(r'\s+'), ' ');
}

/// Mots clés d'un champ, pour suggérer son libellé.
const _motsClesChamps = {
  'nom': ['nom', 'eleve', 'nom et prenoms', 'nom complet', 'apprenant'],
  'matiere': ['matiere', 'discipline', 'branche'],
  'note': ['note', 'moyenne', 'note /20', 'note sur 20'],
  'coefficient': ['coefficient', 'coef', 'ponderation'],
};

/// Libellé par défaut d'un champ.
const _libellesDefaut = {
  'nom': 'Nom',
  'matiere': 'Matière',
  'note': 'Note',
  'coefficient': 'Coefficient',
};

/// Suggère l'en-tête du fichier pour un champ, ou le libellé
/// par défaut quand aucun en-tête ne correspond.
String suggererLibelle(List<String> entetes, String champ) {
  final mots = _motsClesChamps[champ] ?? const [];
  var meilleur = '';
  var meilleurScore = 0;
  for (final entete in entetes) {
    final normalise = normaliserMatrice(entete);
    var score = 0;
    for (final mot in mots) {
      if (normalise == mot) score = 3;
      if (score < 2 && normalise.contains(mot)) score = 2;
    }
    if (score > meilleurScore) {
      meilleurScore = score;
      meilleur = entete;
    }
  }
  if (meilleurScore > 0) return meilleur;
  return _libellesDefaut[champ] ?? champ;
}

/// Choix proposés pour un champ : les en-têtes du fichier qui
/// ressemblent au champ, puis le libellé par défaut.
List<String> choixLibelles(List<String> entetes, String champ) {
  final mots = _motsClesChamps[champ] ?? const [];
  final choix = <String>[];
  for (final entete in entetes) {
    final normalise = normaliserMatrice(entete);
    if (mots.any((m) => normalise.contains(m))) choix.add(entete);
  }
  final defaut = _libellesDefaut[champ] ?? champ;
  if (!choix.contains(defaut)) choix.add(defaut);
  return choix;
}

/// Niveaux de la maquette, avec la classe serveur.
const niveauxMatrice = [
  '6ème',
  '5ème',
  '4ème',
  '3ème',
  '2nde',
  '1ère',
  'Terminale',
];

/// Classe serveur d'un niveau de la maquette.
const classesNiveaux = {
  '6ème': '6e',
  '5ème': '5e',
  '4ème': '4e',
  '3ème': '3e',
  '2nde': '2nde',
  '1ère': '1ère',
  'Terminale': 'Terminale',
};

/// Séries de la maquette par niveau. Le collège n'a pas de série.
const seriesNiveaux = {
  '2nde': ['2nde A', '2nde C'],
  '1ère': ['1ère A1', '1ère A2', '1ère C', '1ère D'],
  'Terminale': ['Tle A1', 'Tle A2', 'Tle C', 'Tle D'],
};

/// Série serveur d'un libellé de la maquette. La série 2nde A
/// n'existe pas côté serveur, elle revient vide.
String? serieServeur(String? libelle) {
  if (libelle == null) return null;
  if (libelle == '2nde A') return null;
  final fin = libelle.split(' ').last;
  if (['A1', 'A2', 'C', 'D'].contains(fin)) return fin;
  return null;
}

const _jetonsNiveaux = {
  '6e': '6ème',
  '6eme': '6ème',
  '5e': '5ème',
  '5eme': '5ème',
  '4e': '4ème',
  '4eme': '4ème',
  '3e': '3ème',
  '3eme': '3ème',
  '2nde': '2nde',
  'seconde': '2nde',
  '1ere': '1ère',
  'premiere': '1ère',
  'tle': 'Terminale',
  'terminale': 'Terminale',
};

/// Suggère le niveau d'après le contenu du fichier : le niveau
/// le plus cité dans les cellules, nul quand rien ne correspond.
String? suggererNiveau(MatriceLue matrice) {
  final comptes = <String, int>{};
  for (final ligne in [matrice.entetes, ...matrice.lignes]) {
    for (final cellule in ligne) {
      final normalise = normaliserMatrice(cellule);
      for (final jeton in normalise.split(RegExp(r'[^a-z0-9]+'))) {
        final niveau = _jetonsNiveaux[jeton];
        if (niveau != null) {
          comptes[niveau] = (comptes[niveau] ?? 0) + 1;
        }
      }
    }
  }
  if (comptes.isEmpty) return null;
  var meilleur = '';
  var meilleurCompte = 0;
  comptes.forEach((niveau, compte) {
    if (compte > meilleurCompte) {
      meilleurCompte = compte;
      meilleur = niveau;
    }
  });
  return meilleur;
}

/// Année scolaire en cours, septembre à août.
String anneeScolaireCourante(DateTime maintenant) {
  final annee = maintenant.year;
  if (maintenant.month >= 9) return '$annee-${annee + 1}';
  return '${annee - 1}-$annee';
}

double? _nombreMatrice(String texte) {
  final v = double.tryParse(texte.trim().replaceAll(',', '.'));
  if (v == null || v < 0 || v > 20) return null;
  return v;
}

/// Un membre de la structure, pour l'extraction.
class MembreMatrice {
  const MembreMatrice({
    required this.id,
    required this.nom,
    required this.matricule,
  });
  final String id;
  final String nom;
  final String matricule;
}

/// Un élève extrait de la matrice, prêt à enregistrer.
class EleveExtrait {
  const EleveExtrait({
    required this.membreId,
    required this.nom,
    required this.matricule,
    required this.moyenne,
    required this.ponderee,
  });
  final String membreId;
  final String nom;
  final String matricule;
  final double moyenne;
  final bool ponderee;
}

/// Résultat de l'extraction : élèves triés par nom, lignes
/// ignorées quand l'élève n'est pas dans la structure ou que
/// la note est absente.
class ExtractionMatrice {
  const ExtractionMatrice({
    required this.eleves,
    required this.lignesIgnorees,
  });
  final List<EleveExtrait> eleves;
  final int lignesIgnorees;
}

/// Extrait les élèves de la structure d'une matrice lue.
/// Appariement par matricule d'abord, puis par nom exact.
/// Les notes d'un même élève sont regroupées, moyenne
/// pondérée par les coefficients quand la colonne existe.
ExtractionMatrice extraireEleves({
  required MatriceLue matrice,
  required int colonneNom,
  required int colonneNote,
  int? colonneCoefficient,
  int? colonneMatricule,
  required List<MembreMatrice> membres,
}) {
  final parMatricule = {
    for (final m in membres) normaliserMatrice(m.matricule): m,
  };
  final parNom = {
    for (final m in membres) normaliserMatrice(m.nom): m,
  };
  final notes = <String, List<(double, double)>>{};
  var ignorees = 0;
  for (final ligne in matrice.lignes) {
    String cellule(int? colonne) {
      if (colonne == null || colonne < 0 || colonne >= ligne.length) {
        return '';
      }
      return ligne[colonne];
    }

    MembreMatrice? membre;
    final matricule = normaliserMatrice(cellule(colonneMatricule));
    if (matricule.isNotEmpty) membre = parMatricule[matricule];
    membre ??= parNom[normaliserMatrice(cellule(colonneNom))];
    final note = _nombreMatrice(cellule(colonneNote));
    if (membre == null || note == null) {
      ignorees++;
      continue;
    }
    var coefficient = 1.0;
    if (colonneCoefficient != null) {
      final brut = double.tryParse(
        cellule(colonneCoefficient).replaceAll(',', '.'),
      );
      if (brut != null && brut > 0 && brut <= 10) coefficient = brut;
    }
    (notes[membre.id] ??= []).add((note, coefficient));
  }
  final eleves = <EleveExtrait>[];
  for (final entree in notes.entries) {
    final membre = membres.firstWhere((m) => m.id == entree.key);
    var somme = 0.0;
    var poids = 0.0;
    for (final (note, coefficient) in entree.value) {
      somme += note * coefficient;
      poids += coefficient;
    }
    eleves.add(
      EleveExtrait(
        membreId: membre.id,
        nom: membre.nom,
        matricule: membre.matricule,
        moyenne: poids > 0 ? somme / poids : 0,
        ponderee: colonneCoefficient != null,
      ),
    );
  }
  eleves.sort((a, b) => a.nom.compareTo(b.nom));
  return ExtractionMatrice(eleves: eleves, lignesIgnorees: ignorees);
}

/// Libellé suggéré d'une opération, selon le type et l'origine.
String libelleOperationSuggere({
  required bool estEntree,
  required String origine,
  required DateTime maintenant,
}) {
  const mois = [
    'janvier',
    'février',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'août',
    'septembre',
    'octobre',
    'novembre',
    'décembre',
  ];
  if (!estEntree) return 'Opération';
  if (origine == 'Cotisation') {
    return 'Cotisation mensuelle de ${mois[maintenant.month - 1]}';
  }
  if (origine == 'Offrande') return 'Offrande du culte';
  if (origine == 'Don') return 'Don';
  return 'Opération';
}

/// Une moyenne sur 20, deux décimales, virgule française.
String formaterMoyenne(double moyenne) =>
    moyenne.toStringAsFixed(2).replaceAll('.', ',');
