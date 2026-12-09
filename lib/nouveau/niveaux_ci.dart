// Table des niveaux de Côte d'Ivoire, maquette Scolarité,
// 9 déc. 2026. Portée telle quelle, lignes 800 à 938 de la
// maquette : 14 niveaux, codes, noms et coefficients.
// Aucun élève de démonstration de la maquette n'est recopié.

/// Une matière d'un niveau CI, code, nom et coefficient.
class MatiereCi {
  const MatiereCi(this.code, this.nom, this.coefficient);
  final String code;
  final String nom;
  final double coefficient;
}

/// Les 14 niveaux CI, dans l'ordre de la maquette.
const niveauxCi = <String, List<MatiereCi>>{
  '6ème': [
    MatiereCi('FR', 'Français', 3),
    MatiereCi('MATH', 'Mathématiques', 3),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PC', 'Physique-Chimie', 2),
    MatiereCi('EDHC', 'EDHC', 1),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '5ème': [
    MatiereCi('FR', 'Français', 3),
    MatiereCi('MATH', 'Mathématiques', 3),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PC', 'Physique-Chimie', 2),
    MatiereCi('EDHC', 'EDHC', 1),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '4ème': [
    MatiereCi('FR', 'Français', 3),
    MatiereCi('MATH', 'Mathématiques', 3),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('LV2', 'LV2 (Espagnol/Allemand)', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PC', 'Physique-Chimie', 2),
    MatiereCi('EDHC', 'EDHC', 1),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '3ème': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('MATH', 'Mathématiques', 4),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('LV2', 'LV2 (Espagnol/Allemand)', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PC', 'Physique-Chimie', 2),
    MatiereCi('EDHC', 'EDHC', 1),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '2nde A': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('ANG', 'Anglais', 3),
    MatiereCi('LV2', 'LV2', 3),
    MatiereCi('HG', 'Histoire-Géographie', 3),
    MatiereCi('MATH', 'Mathématiques', 2),
    MatiereCi('SVT', 'SVT', 1),
    MatiereCi('PC', 'Physique-Chimie', 1),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '2nde C': [
    MatiereCi('MATH', 'Mathématiques', 5),
    MatiereCi('PC', 'Physique-Chimie', 4),
    MatiereCi('FR', 'Français', 3),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '1ère A1': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('PHILO', 'Philosophie', 3),
    MatiereCi('ANG', 'Anglais', 3),
    MatiereCi('LV2', 'LV2', 3),
    MatiereCi('HG', 'Histoire-Géographie', 3),
    MatiereCi('MATH', 'Mathématiques', 3),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '1ère A2': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('PHILO', 'Philosophie', 3),
    MatiereCi('ANG', 'Anglais', 4),
    MatiereCi('LV2', 'LV2', 4),
    MatiereCi('HG', 'Histoire-Géographie', 3),
    MatiereCi('MATH', 'Mathématiques', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '1ère C': [
    MatiereCi('MATH', 'Mathématiques', 5),
    MatiereCi('PC', 'Physique-Chimie', 5),
    MatiereCi('FR', 'Français', 3),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PHILO', 'Philosophie', 2),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  '1ère D': [
    MatiereCi('MATH', 'Mathématiques', 4),
    MatiereCi('PC', 'Physique-Chimie', 4),
    MatiereCi('SVT', 'SVT', 4),
    MatiereCi('FR', 'Français', 3),
    MatiereCi('PHILO', 'Philosophie', 2),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  'Tle A1': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('PHILO', 'Philosophie', 4),
    MatiereCi('ANG', 'Anglais', 3),
    MatiereCi('LV2', 'LV2', 3),
    MatiereCi('HG', 'Histoire-Géographie', 3),
    MatiereCi('MATH', 'Mathématiques', 3),
    MatiereCi('EPS', 'EPS', 1),
  ],
  'Tle A2': [
    MatiereCi('FR', 'Français', 4),
    MatiereCi('PHILO', 'Philosophie', 4),
    MatiereCi('ANG', 'Anglais', 4),
    MatiereCi('LV2', 'LV2', 4),
    MatiereCi('HG', 'Histoire-Géographie', 3),
    MatiereCi('MATH', 'Mathématiques', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  'Tle C': [
    MatiereCi('MATH', 'Mathématiques', 6),
    MatiereCi('PC', 'Physique-Chimie', 5),
    MatiereCi('FR', 'Français', 3),
    MatiereCi('SVT', 'SVT', 2),
    MatiereCi('PHILO', 'Philosophie', 2),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
  'Tle D': [
    MatiereCi('MATH', 'Mathématiques', 4),
    MatiereCi('PC', 'Physique-Chimie', 4),
    MatiereCi('SVT', 'SVT', 5),
    MatiereCi('FR', 'Français', 3),
    MatiereCi('PHILO', 'Philosophie', 2),
    MatiereCi('ANG', 'Anglais', 2),
    MatiereCi('HG', 'Histoire-Géographie', 2),
    MatiereCi('EPS', 'EPS', 1),
  ],
};

/// Niveau CI d'une classe et d'une série, null quand la
/// classe n'a pas de table CI (primaire, Université,
/// Formation professionnelle, Autre).
String? niveauCiPour(String classe, String serie) {
  switch (classe) {
    case '6e':
      return '6ème';
    case '5e':
      return '5ème';
    case '4e':
      return '4ème';
    case '3e':
      return '3ème';
    case '2nde':
      if (serie == 'A' || serie == 'A1' || serie == 'A2') return '2nde A';
      if (serie == 'C') return '2nde C';
      return null;
    case '1ère':
      if (serie == 'A1') return '1ère A1';
      if (serie == 'A2') return '1ère A2';
      if (serie == 'C') return '1ère C';
      if (serie == 'D') return '1ère D';
      return null;
    case 'Terminale':
      if (serie == 'A1') return 'Tle A1';
      if (serie == 'A2') return 'Tle A2';
      if (serie == 'C') return 'Tle C';
      if (serie == 'D') return 'Tle D';
      return null;
    default:
      return null;
  }
}

/// Normalisation pour la correspondance matrice : sans
/// accents, en majuscules, espaces réduits.
String normaliserTexte(String texte) {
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
    'ñ': 'n',
  };
  final bas = texte.toLowerCase();
  final tampon = StringBuffer();
  for (var i = 0; i < bas.length; i++) {
    tampon.write(accents[bas[i]] ?? bas[i]);
  }
  return tampon
      .toString()
      .toUpperCase()
      .replaceAll(RegExp(r'\s+'), ' ')
      .trim();
}

/// Une ligne de matrice collée : matricule, nom et notes
/// par code matière.
class LigneMatrice {
  const LigneMatrice({
    required this.matricule,
    required this.nom,
    required this.notes,
  });
  final String matricule;
  final String nom;

  /// Notes par code matière, en majuscules, bornées 0 à 20.
  final Map<String, double> notes;
}

/// Découpe une matrice collée. En-tête attendu : MATRICULE,
/// NOM ET PRENOMS, puis codes matières. Délimiteur
/// point-virgule ou virgule. Virgule décimale acceptée.
/// Colonnes inconnues ignorées, valeurs non numériques
/// ignorées, notes bornées de 0 à 20. Lignes sans matricule
/// ni nom ignorées.
List<LigneMatrice> analyserMatrice(String texte) {
  final lignes = texte
      .split(RegExp(r'\r?\n'))
      .map((l) => l.trim())
      .where((l) => l.isNotEmpty)
      .toList();
  if (lignes.isEmpty) return const [];
  final separateur = lignes.first.contains(';') ? ';' : ',';
  List<String> decouper(String ligne) {
    if (separateur == ';') return ligne.split(';');
    final cellules = <String>[];
    final tampon = StringBuffer();
    var entreGuillemets = false;
    for (var i = 0; i < ligne.length; i++) {
      final c = ligne[i];
      if (c == '"') {
        entreGuillemets = !entreGuillemets;
      } else if (c == ',' && !entreGuillemets) {
        cellules.add(tampon.toString());
        tampon.clear();
      } else {
        tampon.write(c);
      }
    }
    cellules.add(tampon.toString());
    return cellules;
  }

  final entete = decouper(lignes.first)
      .map((c) => normaliserTexte(c))
      .toList();
  var colMatricule = -1;
  var colNom = -1;
  final colMatieres = <int, String>{};
  for (var i = 0; i < entete.length; i++) {
    final cellule = entete[i];
    if (cellule.contains('MATRICULE')) {
      colMatricule = i;
    } else if (cellule.contains('NOM')) {
      colNom = i;
    } else if (cellule.isNotEmpty) {
      colMatieres[i] = cellule;
    }
  }
  if (colMatricule < 0 && colNom < 0) return const [];
  final resultat = <LigneMatrice>[];
  for (var i = 1; i < lignes.length; i++) {
    final cellules = decouper(lignes[i]);
    String cellule(int index) =>
        index >= 0 && index < cellules.length ? cellules[index].trim() : '';
    final matricule = cellule(colMatricule);
    final nom = cellule(colNom);
    if (matricule.isEmpty && nom.isEmpty) continue;
    final notes = <String, double>{};
    for (final entree in colMatieres.entries) {
      final brut = cellule(entree.key);
      if (brut.isEmpty) continue;
      final valeur = double.tryParse(brut.replaceAll(',', '.'));
      if (valeur == null) continue;
      notes[entree.value] = valeur.clamp(0, 20).toDouble();
    }
    resultat.add(
      LigneMatrice(matricule: matricule, nom: nom, notes: notes),
    );
  }
  return resultat;
}
