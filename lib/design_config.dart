// Configuration design pilotée par le serveur, carte 47, 6 nov. 2026.
// Parallèle à remote_config.dart, distincte : couleurs de la palette,
// titres d'accueil et ordre des entrées de la barre du bas, lus sur
// GET /config/design au démarrage et à chaque synchronisation, avec
// la dernière configuration gardée en local comme repli hors ligne.
// Les valeurs par défaut ci-dessous sont exactement les valeurs
// actuelles de l'application, rien n'est inventé : si le serveur est
// injoignable ou si la configuration est absente, le thème et la
// navigation restent identiques à aujourd'hui. Aucun prix, aucun
// paiement, aucun texte biblique ne passe par cette configuration.
// Limite honnête : seules les couleurs du thème, la barre du bas et
// les titres d'accueil suivent cette config. Les couleurs Cp codées
// en dur dans les pages profondes ne changent pas par cette tranche.
import 'package:flutter/material.dart';

// Clés canoniques des entrées de navigation, dans l'ordre par défaut.
// L'index canonique ne change jamais : accueil 0, bible 1, librairie 2,
// structure 3, témoignages 4, plus 5. Seul l'ordre d'affichage est piloté.
// 17 nov. 2026 : la clé 'carte' devient 'temoignages', l'onglet Carte
// quitte la pilule, remplacé par Témoignages. Une ancienne config
// serveur avec 'carte' retombe sur l'ordre par défaut, jamais une erreur.
const List<String> designNavKeys = [
  'accueil',
  'bible',
  'librairie',
  'structure',
  'temoignages',
  'plus'
];
const Map<String, int> designNavIndex = {
  'accueil': 0,
  'bible': 1,
  'librairie': 2,
  'structure': 3,
  'temoignages': 4,
  'plus': 5,
};

// Palette logo validée Axel, 23 déc. 2026. Les
// clés serveur anciennes gardent leurs noms pour
// compatibilité. Leurs valeurs générales sont encre, bleu,
// bleu foncé et surface de la nouvelle palette.
const Map<String, dynamic> designConfigDefaults = {
  'bleuNuit': '#0A1B33',
  'or': '#0B2A5E',
  'orFonce': '#081E42',
  'fond': '#F7F9FC',
  'titreVieSpirituelle': 'Ma vie spirituelle',
  'titreExplorer': 'Explorer',
  'titreDecouvrir': 'Découvrir',
  'titreRendezVous': 'Prochains rendez-vous',
  'titreActualites': 'Actualités de la structure',
  'ordreSections': [
    'accueil',
    'bible',
    'librairie',
    'structure',
    'temoignages',
    'plus'
  ],
};

bool _couleurValide(Object? v) =>
    v is String && RegExp(r'^#[0-9A-Fa-f]{6}$').hasMatch(v);

bool _titreValide(Object? v) =>
    v is String && v.trim().isNotEmpty && v.length <= 120;

bool _ordreValide(Object? v) {
  if (v is! List || v.length != designNavKeys.length) return false;
  final vues = <String>{};
  for (final e in v) {
    if (e is! String || !designNavKeys.contains(e) || !vues.add(e))
      return false;
  }
  return true;
}

/// Couleur stricte depuis un hexadécimal #RRGGBB, repli sur [repli]
// si la valeur est absente ou invalide.
Color colorFromHex(Object? v, Color repli) {
  if (!_couleurValide(v)) return repli;
  final hex = (v as String).substring(1);
  return Color(int.parse(hex, radix: 16) + 0xFF000000);
}

/// Hexadécimal #RRGGBB d'une couleur, pour la sauvegarde locale.
String _hex(Color c) {
  String part(double v) =>
      (v * 255).round().clamp(0, 255).toRadixString(16).padLeft(2, '0');
  return '#${part(c.r)}${part(c.g)}${part(c.b)}'.toUpperCase();
}

/// Migration palette logo du 23 déc. 2026. Une ancienne valeur
/// générale encore servie ou gardée en local est lue dans
/// la palette logo. Les anciennes valeurs ne
/// subsistent que comme clés source de migration, jamais
/// comme couleur appliquée. Toute autre couleur serveur
/// reste respectée.
Color _couleurDepuisJson(Object? v, Color repli, Map<String, Color> migration) {
  if (v is String) {
    final migree = migration[v.toUpperCase()];
    if (migree != null) return migree;
  }
  return colorFromHex(v, repli);
}

Color _fondDepuisJson(Object? v, Color repli) => _couleurDepuisJson(
      v,
      repli,
      const {
        '#FFFFFF': Color(0xFFF7F9FC),
        '#F5F6FA': Color(0xFFF7F9FC),
        '#F4F6F9': Color(0xFFF7F9FC),
        '#F7FAFF': Color(0xFFF7F9FC),
        '#F2F7FF': Color(0xFFF7F9FC),
        '#F0F2F5': Color(0xFFF7F9FC),
      },
    );

class DesignConfig {
  const DesignConfig({
    required this.bleuNuit,
    required this.or,
    required this.orFonce,
    required this.fond,
    required this.titreVieSpirituelle,
    required this.titreExplorer,
    required this.titreDecouvrir,
    required this.titreRendezVous,
    required this.titreActualites,
    required this.ordreSections,
  });

  factory DesignConfig.defaults() => DesignConfig(
        bleuNuit: const Color(0xFF0A1B33),
        or: const Color(0xFF0B2A5E),
        orFonce: const Color(0xFF081E42),
        fond: const Color(0xFFF7F9FC),
        titreVieSpirituelle: 'Ma vie spirituelle',
        titreExplorer: 'Explorer',
        titreDecouvrir: 'Découvrir',
        titreRendezVous: 'Prochains rendez-vous',
        titreActualites: 'Actualités de la structure',
        ordreSections: List<String>.from(designNavKeys),
      );

  factory DesignConfig.fromJson(Map<String, dynamic>? json) {
    final defauts = DesignConfig.defaults();
    if (json == null) return defauts;
    return DesignConfig(
      bleuNuit: _couleurDepuisJson(
        json['bleuNuit'],
        defauts.bleuNuit,
        const {
          '#0B152B': Color(0xFF0A1B33),
          '#0B1F3A': Color(0xFF0A1B33),
          '#17324D': Color(0xFF0A1B33),
          '#14233C': Color(0xFF0A1B33),
        },
      ),
      or: _couleurDepuisJson(
        json['or'],
        defauts.or,
        const {
          '#D4A72C': Color(0xFF0B2A5E),
          '#2673C4': Color(0xFF0B2A5E),
          '#0B5ED7': Color(0xFF0B2A5E),
          '#1877F2': Color(0xFF0B2A5E),
        },
      ),
      orFonce: _couleurDepuisJson(
        json['orFonce'],
        defauts.orFonce,
        const {
          '#8A6A12': Color(0xFF081E42),
          '#1E5FA6': Color(0xFF081E42),
          '#084FAE': Color(0xFF081E42),
          '#1463CC': Color(0xFF081E42),
        },
      ),
      fond: _fondDepuisJson(json['fond'], defauts.fond),
      titreVieSpirituelle: _titreValide(json['titreVieSpirituelle'])
          ? json['titreVieSpirituelle'] as String
          : defauts.titreVieSpirituelle,
      titreExplorer: _titreValide(json['titreExplorer'])
          ? json['titreExplorer'] as String
          : defauts.titreExplorer,
      titreDecouvrir: _titreValide(json['titreDecouvrir'])
          ? json['titreDecouvrir'] as String
          : defauts.titreDecouvrir,
      titreRendezVous: _titreValide(json['titreRendezVous'])
          ? json['titreRendezVous'] as String
          : defauts.titreRendezVous,
      titreActualites: _titreValide(json['titreActualites'])
          ? json['titreActualites'] as String
          : defauts.titreActualites,
      ordreSections: _ordreValide(json['ordreSections'])
          ? List<String>.from(json['ordreSections'] as List)
          : defauts.ordreSections,
    );
  }

  /// Noms de clés serveur conservés. Lire les valeurs
  /// générales par encre, bleu, bleuFonce et surface.
  final Color bleuNuit, or, orFonce, fond;

  Color get encre => bleuNuit;
  Color get bleu => or;
  Color get bleuFonce => orFonce;
  Color get surface => fond;
  final String titreVieSpirituelle,
      titreExplorer,
      titreDecouvrir,
      titreRendezVous,
      titreActualites;
  final List<String> ordreSections;

  Map<String, dynamic> toJson() => {
        'bleuNuit': _hex(bleuNuit),
        'or': _hex(or),
        'orFonce': _hex(orFonce),
        'fond': _hex(fond),
        'titreVieSpirituelle': titreVieSpirituelle,
        'titreExplorer': titreExplorer,
        'titreDecouvrir': titreDecouvrir,
        'titreRendezVous': titreRendezVous,
        'titreActualites': titreActualites,
        'ordreSections': List<String>.from(ordreSections),
      };

  /// Titre d'accueil piloté : la valeur design ne s'applique que si
  /// elle diffère du défaut, sinon [repli] garde la main. Ainsi, tant
  /// que la structure ne touche à rien, les textes distants existants
  // et les traductions restent exactement comme avant.
  String titreAccueil(String cle, String repli) {
    switch (cle) {
      case 'titreVieSpirituelle':
        return titreVieSpirituelle == 'Ma vie spirituelle'
            ? repli
            : titreVieSpirituelle;
      case 'titreExplorer':
        return titreExplorer == 'Explorer' ? repli : titreExplorer;
      case 'titreDecouvrir':
        return titreDecouvrir == 'Découvrir' ? repli : titreDecouvrir;
      case 'titreRendezVous':
        return titreRendezVous == 'Prochains rendez-vous'
            ? repli
            : titreRendezVous;
      case 'titreActualites':
        return titreActualites == 'Actualités de la structure'
            ? repli
            : titreActualites;
      default:
        return repli;
    }
  }
}

// Configuration courante, mise à jour par AppState au chargement
// local puis à chaque synchronisation serveur. Les widgets qui ne
// reçoivent pas AppState en paramètre, comme la barre du bas, la
// lisent ici, comme pour currentRemoteConfig.
DesignConfig currentDesignConfig = DesignConfig.defaults();

void setCurrentDesignConfig(DesignConfig config) {
  currentDesignConfig = config;
}

/// Ordre d'affichage de la barre du bas, en index canoniques 0 à 5,
/// selon l'ordre serveur. Repli sur [0, 1, 2, 3, 4, 5] si l'ordre
// est invalide, incomplet ou avec doublon.
List<int> designNavOrder() {
  final ordre = currentDesignConfig.ordreSections;
  if (ordre.length != designNavKeys.length) return const [0, 1, 2, 3, 4, 5];
  final vus = <String>{};
  final indices = <int>[];
  for (final cle in ordre) {
    final i = designNavIndex[cle];
    if (i == null || !vus.add(cle)) return const [0, 1, 2, 3, 4, 5];
    indices.add(i);
  }
  return indices;
}

/// Corps exact du contrôle admin fond blanc, lot 2 du
/// 11 déc. 2026 : une seule clé, fond, en blanc pur. Aucune
/// autre clé ne peut partir par ce contrôle, le serveur
/// fusionne et garde les autres clés telles quelles.
const Map<String, dynamic> fondBlancDesignPayload = {'fond': '#FFFFFF'};

/// Clés connues de la configuration design, même liste que
/// le serveur, design.js.
const List<String> designKnownKeys = [
  'bleuNuit',
  'or',
  'orFonce',
  'fond',
  'titreVieSpirituelle',
  'titreExplorer',
  'titreDecouvrir',
  'titreRendezVous',
  'titreActualites',
  'ordreSections',
];

bool _valeurEgale(Object? a, Object? b) {
  if (a is List && b is List) {
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (!_valeurEgale(a[i], b[i])) return false;
    }
    return true;
  }
  return a == b;
}

/// Résultat de la vérification après envoi du fond blanc :
/// fond lu blanc pur, autres clés inchangées entre la
/// lecture d'avant et celle d'après, ordre des sections
/// avec temoignages et sans carte.
class VerificationFondBlanc {
  const VerificationFondBlanc({
    required this.fondLu,
    required this.fondBlanc,
    required this.clesModifiees,
    required this.ordreSections,
    required this.ordreTemoignagesSansCarte,
  });
  final String fondLu;
  final bool fondBlanc;

  /// Clés connues autres que fond dont la valeur a changé
  /// entre avant et après. Vide quand rien d'autre n'a bougé.
  final List<String> clesModifiees;
  final List<String> ordreSections;
  final bool ordreTemoignagesSansCarte;

  bool get autresInchangees => clesModifiees.isEmpty;
  bool get ok => fondBlanc && autresInchangees && ordreTemoignagesSansCarte;
}

/// Vérification pure, testable sans serveur.
VerificationFondBlanc verifierFondBlancDesign(
  Map<String, dynamic> avant,
  Map<String, dynamic> apres,
) {
  final fondLu = (apres['fond'] ?? '').toString();
  final modifiees = <String>[
    for (final cle in designKnownKeys)
      if (cle != 'fond' && !_valeurEgale(avant[cle], apres[cle])) cle,
  ];
  final ordreBrut = apres['ordreSections'];
  final ordre = ordreBrut is List
      ? [for (final e in ordreBrut) e.toString()]
      : const <String>[];
  return VerificationFondBlanc(
    fondLu: fondLu,
    fondBlanc: fondLu.toUpperCase() == '#FFFFFF',
    clesModifiees: modifiees,
    ordreSections: ordre,
    ordreTemoignagesSansCarte:
        ordre.contains('temoignages') && !ordre.contains('carte'),
  );
}
