// Programme du camp, correctif global 27 nov. 2026 : lecture
// pour les campeurs inscrits et leurs parents, gestion par la
// structure. Les routes existent déjà côté serveur, la page ne
// fait que les brancher. Le serveur refuse la lecture à qui
// n'est ni inscrit, ni parent validé, ni administrateur.
//
// Maquette du camp, 8 déc. 2026 : tableau 7 jours dimanche à
// samedi, 14 plages, 8 catégories ramenées à 3 accents, bleu nuit,
// blanc pur et or, neutres gris bleu et encre douce admis,
// panneau des orateurs, modale de cellule et modale de gestion
// des intervenants. Depuis le 11 déc. 2026, les intervenants
// sont persistés côté serveur, par camp, avec leurs
// assignations aux créneaux. Cette page les reçoit du
// programme servi et renvoie chaque écriture au serveur.
// Présentation inchangée, tableau conforme à la maquette.
import 'dart:async';

import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../ux_global.dart';
import 'modeles_t18.dart';
import 'palette.dart';
import 'service_t18.dart';
import 'smart.dart' show RetourEcrit;

List<String> get _joursSemaine => [
      tr('lundi'),
      tr('mardi'),
      tr('mercredi'),
      tr('jeudi'),
      tr('vendredi'),
      tr('samedi'),
      tr('dimanche'),
    ];
List<String> get _mois => [
      tr('janvier'),
      tr('février'),
      tr('mars'),
      tr('avril'),
      tr('mai'),
      tr('juin'),
      tr('juillet'),
      tr('août'),
      tr('septembre'),
      tr('octobre'),
      tr('novembre'),
      tr('décembre'),
    ];

String jourLong(String iso) {
  final d = DateTime.tryParse(iso);
  if (d == null) return iso;
  return '${_joursSemaine[d.weekday - 1]} ${d.day} ${_mois[d.month - 1]} ${d.year}';
}

void _dire(BuildContext context, String texte) {
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(texte)),
  );
}

/// Libération différée d'un contrôleur de modale : la
/// fermeture anime encore la modale, et le champ écoute son
/// contrôleur pendant l'animation. Le libérer tout de suite
/// déclenche une erreur de contrôleur libéré.
void _libererControleur(TextEditingController controleur) {
  Future<void>.delayed(
    const Duration(milliseconds: 350),
    controleur.dispose,
  );
}

Future<bool> _confirmer(
  BuildContext context,
  String titre,
  String texte,
) async {
  final ok = await showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      title: Text(titre),
      content: Text(texte),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(false),
          child: Text(tr('Annuler')),
        ),
        FilledButton(
          onPressed: () => Navigator.of(context).pop(true),
          child: Text(tr('Confirmer')),
        ),
      ],
    ),
  );
  return ok == true;
}

bool _heureValide(String s) => RegExp(r'^([01]\d|2[0-3]):[0-5]\d$').hasMatch(s);

bool _jourValide(String s) =>
    RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(s) && DateTime.tryParse(s) != null;

/// Palette du camp, 11 déc. 2026 : bleu nuit #084FAE,
/// blanc pur et or #0B5ED7 seulement, neutres gris bleu
/// et encre douce admis. Violet royal, aubergine, prune
/// et ambre retirés partout, programme compris.
abstract final class CouleursCamp {
  static const bleuNuit = PaletteNouvelle.bleuNuit;
  static const blanc = Colors.white;
  static const or = PaletteNouvelle.or;
  static const grisBleu = Color(0xFF94A3B8);
  static const encreDouce = PaletteNouvelle.encreSecondaire;
  static const fondClair = Colors.white;
  static const fondSombre = PaletteNouvelle.bleuNuit;
  static const carteSombre = PaletteNouvelle.carteSombre;
}

/// Une catégorie de la maquette, avec ses couleurs en clair et
/// en sombre : bordure gauche, pastille et fond de cellule.
class CategorieCamp {
  const CategorieCamp({
    required this.cle,
    required this.libelle,
    required this.bordureClair,
    required this.bordureSombre,
    required this.pastilleFondClair,
    required this.pastilleTexteClair,
    required this.pastilleFondSombre,
    required this.pastilleTexteSombre,
    required this.fondClair,
    required this.fondSombre,
  });
  final String cle;
  final String libelle;
  final Color bordureClair;
  final Color bordureSombre;
  final Color pastilleFondClair;
  final Color pastilleTexteClair;
  final Color pastilleFondSombre;
  final Color pastilleTexteSombre;
  final Color fondClair;
  final Color fondSombre;

  Color bordure(BuildContext context) =>
      CouleursTheme.estSombre(context) ? bordureSombre : bordureClair;
  Color pastilleFond(BuildContext context) =>
      CouleursTheme.estSombre(context) ? pastilleFondSombre : pastilleFondClair;
  Color pastilleTexte(BuildContext context) => CouleursTheme.estSombre(context)
      ? pastilleTexteSombre
      : pastilleTexteClair;
  Color fond(BuildContext context) =>
      CouleursTheme.estSombre(context) ? fondSombre : fondClair;
}

/// Les 8 catégories, dans leur ordre, ramenées à 3
/// accents seulement : bleu nuit pour Enseignement, Prière
/// et Évangélisation, or pour Atelier et Culte / Soirée,
/// gris bleu et encre douce pour Activité, Repas / Repos
/// et Quotidien. Fonds blanc pur ou gris bleu en clair,
/// bleu nuit ou neutre sombre en sombre. Pastilles
/// lisibles dans les deux thèmes.
const List<CategorieCamp> categoriesCamp = [
  CategorieCamp(
    cle: 'teaching',
    libelle: 'Enseignement',
    bordureClair: Color(0xFF084FAE),
    bordureSombre: Color(0xFFFFFFFF),
    pastilleFondClair: Color(0xFF084FAE),
    pastilleTexteClair: Colors.white,
    pastilleFondSombre: Color(0xFFFFFFFF),
    pastilleTexteSombre: Color(0xFF084FAE),
    fondClair: Color(0xFFFFFFFF),
    fondSombre: Color(0xFF122335),
  ),
  CategorieCamp(
    cle: 'workshop',
    libelle: 'Atelier',
    bordureClair: Color(0xFF0B5ED7),
    bordureSombre: Color(0xFF0B5ED7),
    pastilleFondClair: Color(0xFF0B5ED7),
    pastilleTexteClair: Colors.white,
    pastilleFondSombre: Color(0xFF0B5ED7),
    pastilleTexteSombre: Colors.white,
    fondClair: Color(0xFFEEF2F9),
    fondSombre: Color(0xFF084FAE),
  ),
  CategorieCamp(
    cle: 'prayer',
    libelle: 'Prière',
    bordureClair: Color(0xFF084FAE),
    bordureSombre: Color(0xFFFFFFFF),
    pastilleFondClair: Color(0xFF084FAE),
    pastilleTexteClair: Colors.white,
    pastilleFondSombre: Color(0xFFFFFFFF),
    pastilleTexteSombre: Color(0xFF084FAE),
    fondClair: Color(0xFFFFFFFF),
    fondSombre: Color(0xFF122335),
  ),
  CategorieCamp(
    cle: 'worship',
    libelle: 'Culte / Soirée',
    bordureClair: Color(0xFF0B5ED7),
    bordureSombre: Color(0xFF0B5ED7),
    pastilleFondClair: Color(0xFF0B5ED7),
    pastilleTexteClair: Colors.white,
    pastilleFondSombre: Color(0xFF0B5ED7),
    pastilleTexteSombre: Colors.white,
    fondClair: Color(0xFFEEF2F9),
    fondSombre: Color(0xFF084FAE),
  ),
  CategorieCamp(
    cle: 'outreach',
    libelle: 'Évangélisation',
    bordureClair: Color(0xFF084FAE),
    bordureSombre: Color(0xFFFFFFFF),
    pastilleFondClair: Color(0xFF084FAE),
    pastilleTexteClair: Colors.white,
    pastilleFondSombre: Color(0xFFFFFFFF),
    pastilleTexteSombre: Color(0xFF084FAE),
    fondClair: Color(0xFFFFFFFF),
    fondSombre: Color(0xFF122335),
  ),
  CategorieCamp(
    cle: 'activity',
    libelle: 'Activité',
    bordureClair: Color(0xFF52637C),
    bordureSombre: Color(0xFF94A3B8),
    pastilleFondClair: Color(0xFFEEF2F9),
    pastilleTexteClair: Color(0xFF084FAE),
    pastilleFondSombre: Color(0xFF52637C),
    pastilleTexteSombre: Colors.white,
    fondClair: Color(0xFFF8FAFC),
    fondSombre: Color(0xFF0F172A),
  ),
  CategorieCamp(
    cle: 'meal_rest',
    libelle: 'Repas / Repos',
    bordureClair: Color(0xFF52637C),
    bordureSombre: Color(0xFF94A3B8),
    pastilleFondClair: Color(0xFFEEF2F9),
    pastilleTexteClair: Color(0xFF084FAE),
    pastilleFondSombre: Color(0xFF52637C),
    pastilleTexteSombre: Colors.white,
    fondClair: Color(0xFFF8FAFC),
    fondSombre: Color(0xFF0F172A),
  ),
  CategorieCamp(
    cle: 'daily',
    libelle: 'Quotidien',
    bordureClair: Color(0xFF52637C),
    bordureSombre: Color(0xFF94A3B8),
    pastilleFondClair: Color(0xFFEEF2F9),
    pastilleTexteClair: Color(0xFF084FAE),
    pastilleFondSombre: Color(0xFF52637C),
    pastilleTexteSombre: Colors.white,
    fondClair: Color(0xFFF8FAFC),
    fondSombre: Color(0xFF0F172A),
  ),
];

String _sansAccents(String s) {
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
  };
  final tampon = StringBuffer();
  for (final c in s.split('')) {
    tampon.write(accents[c] ?? c);
  }
  return tampon.toString();
}

/// Catégorie de la maquette pour un type servi. Le serveur
/// sert des types en texte libre, la maquette range chaque
/// type dans l'une de ses 8 catégories. Partage va vers
/// Prière, comme À cœur ouvert dans la maquette. Un type
/// inconnu va vers Quotidien, jamais vers une couleur au
/// hasard.
CategorieCamp categorieDeType(String type) {
  const parNom = {
    'enseignement': 'teaching',
    'atelier': 'workshop',
    'priere': 'prayer',
    'partage': 'prayer',
    'culte': 'worship',
    'soiree': 'worship',
    'culte / soiree': 'worship',
    'evangelisation': 'outreach',
    'activite': 'activity',
    'repas': 'meal_rest',
    'repos': 'meal_rest',
    'repas / repos': 'meal_rest',
    'vie quotidienne': 'daily',
    'quotidien': 'daily',
    'reveil matinal': 'daily',
    'depart': 'daily',
  };
  final cle = parNom[_sansAccents(type.trim().toLowerCase())] ?? 'daily';
  return categoriesCamp.firstWhere((c) => c.cle == cle);
}

/// Catégorie d'un créneau servi. Réveil matinal et Départ
/// vont en Quotidien, quel que soit le type servi par le
/// modèle, Prière pour le réveil et Activité pour le départ.
/// Les créneaux déjà en base sont donc rangés comme la
/// maquette, sans réécriture serveur.
CategorieCamp categorieDeEntree(EntreeChronogramme e) {
  final titre = _sansAccents(e.titre.trim().toLowerCase());
  if (titre == 'reveil matinal' || titre == 'depart') {
    return categoriesCamp.firstWhere((c) => c.cle == 'daily');
  }
  return categorieDeType(e.type);
}

/// Rôles d'intervenant, liste fermée de la maquette, la même
/// que celle acceptée par le serveur.
const List<String> rolesIntervenant = [
  'Pasteur',
  'Prophète',
  'Orateur invité',
  'Responsable',
  'PCO',
  'Intervenant',
];

class CouleurBadgeIntervenant {
  const CouleurBadgeIntervenant({
    required this.cle,
    required this.libelle,
    required this.couleur,
    required this.avatarFond,
    required this.avatarTexte,
  });
  final String cle;
  final String libelle;
  final Color couleur;
  final Color avatarFond;
  final Color avatarTexte;
}

/// Couleurs de badge des intervenants. Les clés servies
/// par le serveur sont gardées, royal, or, emeraude,
/// indigo, rubis et azur, pour ne casser aucune donnée
/// enregistrée. Le rendu suit la palette du camp, bleu
/// nuit, or, blanc et neutres gris bleu seulement.
const List<CouleurBadgeIntervenant> couleursBadgeIntervenant = [
  CouleurBadgeIntervenant(
    cle: 'royal',
    libelle: 'Bleu nuit',
    couleur: Color(0xFF084FAE),
    avatarFond: Color(0xFF084FAE),
    avatarTexte: Colors.white,
  ),
  CouleurBadgeIntervenant(
    cle: 'or',
    libelle: 'Or',
    couleur: Color(0xFF0B5ED7),
    avatarFond: Color(0xFF0B5ED7),
    avatarTexte: Color(0xFF084FAE),
  ),
  CouleurBadgeIntervenant(
    cle: 'emeraude',
    libelle: 'Gris bleu',
    couleur: Color(0xFF94A3B8),
    avatarFond: Color(0xFF94A3B8),
    avatarTexte: Color(0xFF084FAE),
  ),
  CouleurBadgeIntervenant(
    cle: 'indigo',
    libelle: 'Encre douce',
    couleur: Color(0xFF52637C),
    avatarFond: Color(0xFF52637C),
    avatarTexte: Colors.white,
  ),
  CouleurBadgeIntervenant(
    cle: 'rubis',
    libelle: 'Blanc',
    couleur: Colors.white,
    avatarFond: Colors.white,
    avatarTexte: Color(0xFF084FAE),
  ),
  CouleurBadgeIntervenant(
    cle: 'azur',
    libelle: 'Gris bleu clair',
    couleur: Color(0xFFEEF2F9),
    avatarFond: Color(0xFFEEF2F9),
    avatarTexte: Color(0xFF084FAE),
  ),
];

CouleurBadgeIntervenant couleurBadgeDe(String cle) =>
    couleursBadgeIntervenant.firstWhere(
      (c) => c.cle == cle,
      orElse: () => couleursBadgeIntervenant.first,
    );

/// Couleurs de la pastille d'un intervenant, selon sa clé
/// de badge et le thème, ramenées aux 3 accents du camp :
/// or, bleu nuit et blanc, gris bleu et encre douce.
({Color fond, Color texte}) couleursPastilleBadge(
  BuildContext context,
  String cle,
) {
  final sombre = CouleursTheme.estSombre(context);
  switch (cle) {
    case 'or':
      return (fond: CouleursCamp.or, texte: CouleursCamp.bleuNuit);
    case 'emeraude':
    case 'azur':
    case 'rubis':
      return sombre
          ? (fond: CouleursCamp.encreDouce, texte: CouleursCamp.blanc)
          : (fond: const Color(0xFFEEF2F9), texte: CouleursCamp.bleuNuit);
    case 'royal':
    case 'indigo':
    default:
      return sombre
          ? (fond: CouleursCamp.blanc, texte: CouleursCamp.bleuNuit)
          : (fond: CouleursCamp.bleuNuit, texte: CouleursCamp.blanc);
  }
}

/// Initiales d'un intervenant, maquette : les préfixes sont
/// retirés avant le calcul, puis deux premières lettres des
/// deux premiers mots restants.
String initialesIntervenant(String nom) {
  const prefixes = {'pn', 'resp', 'pco', 'pasteur', 'prophete'};
  final mots =
      nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty).toList();
  var debut = 0;
  while (debut < mots.length) {
    final propre = _sansAccents(mots[debut].toLowerCase()).replaceAll('.', '');
    if (prefixes.contains(propre)) {
      debut++;
    } else {
      break;
    }
  }
  final restants = mots.sublist(debut);
  if (restants.isEmpty) return 'CP';
  if (restants.length == 1) {
    final m = restants.first;
    return m.length >= 2 ? m.substring(0, 2).toUpperCase() : m.toUpperCase();
  }
  return (restants[0][0] + restants[1][0]).toUpperCase();
}

/// Jours de la maquette, dimanche en premier.
const List<String> codesJourCamp = [
  'DIM',
  'LUN',
  'MAR',
  'MER',
  'JEU',
  'VEN',
  'SAM',
];
const List<String> nomsJourCamp = [
  'DIMANCHE',
  'LUNDI',
  'MARDI',
  'MERCREDI',
  'JEUDI',
  'VENDREDI',
  'SAMEDI',
];

/// Les 14 plages exactes de la maquette.
const List<(String, String)> plagesCamp = [
  ('05:00', '05:30'),
  ('05:30', '06:30'),
  ('06:30', '07:30'),
  ('07:30', '08:00'),
  ('08:00', '10:30'),
  ('10:30', '12:15'),
  ('12:15', '12:30'),
  ('12:30', '14:00'),
  ('14:00', '16:00'),
  ('16:00', '17:00'),
  ('17:00', '18:00'),
  ('18:00', '19:30'),
  ('19:45', '22:45'),
  ('22:50', '23:00'),
];

String etiquettePlage(String debut, String fin) =>
    '${debut.replaceFirst(':', 'H')}-${fin.replaceFirst(':', 'H')}';

/// Largeur sous laquelle le programme s'ouvre sur la vue Jour :
/// le tableau complet fait 920 px, il tient sans balayer dès
/// 960 px d'écran. Décision d'Axel, 9 déc. 2026.
const double largeurBasculeTableauJour = 700.0;

String _isoJour(DateTime d) =>
    '${d.year}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

String _dimancheSemaine(String iso) {
  final d = DateTime.tryParse(iso);
  if (d == null) return iso;
  return _isoJour(d.subtract(Duration(days: d.weekday % 7)));
}

String _jourDecale(String iso, int jours) {
  final d = DateTime.tryParse(iso);
  if (d == null) return iso;
  return _isoJour(d.add(Duration(days: jours)));
}

/// Indice du jour de semaine, dimanche 0, samedi 6.
int _indiceJourSemaine(String iso) {
  final d = DateTime.tryParse(iso);
  if (d == null) return -1;
  return d.weekday % 7;
}

/// Heure du camp, ancrée Africa/Abidjan. Abidjan reste à
/// UTC+0 toute l'année, sans heure d'été : l'heure du camp
/// est l'heure UTC de l'instant, quel que soit le fuseau du
/// téléphone. Le résultat est un DateTime UTC dont les
/// champs donnent l'heure murale du camp, comparable aux
/// jours et heures servis. Fonction pure, testable.
DateTime heureCampAbidjan(DateTime instant) => instant.toUtc();

DateTime? _instantCamp(String jour, String heure) {
  if (!_jourValide(jour) || !_heureValide(heure)) return null;
  final d = DateTime.parse(jour);
  if (_isoJour(d) != jour) return null;
  final h = int.parse(heure.substring(0, 2));
  final m = int.parse(heure.substring(3, 5));
  return DateTime.utc(d.year, d.month, d.day, h, m);
}

/// Repère du programme à un instant donné : le créneau en
/// direct à Abidjan et le prochain créneau annoncé. Un
/// créneau dont la fin n'est pas après le début est ignoré.
class RepereCamp {
  const RepereCamp({this.enDirect, this.prochain});
  final EntreeChronogramme? enDirect;
  final EntreeChronogramme? prochain;
}

/// Calcul pur du repère, sans horloge propre : l'instant est
/// fourni, converti en heure d'Abidjan, puis comparé aux
/// créneaux servis. En direct de l'heure de début incluse à
/// l'heure de fin exclue. Prochain, le premier début après
/// l'instant, le créneau en direct exclu.
RepereCamp repereCamp(
  List<EntreeChronogramme> entrees,
  DateTime instant,
) {
  final maintenant = heureCampAbidjan(instant);
  final valides = <(DateTime, DateTime, EntreeChronogramme)>[];
  for (final e in entrees) {
    final debut = _instantCamp(e.jour, e.heureDebut);
    final fin = _instantCamp(e.jour, e.heureFin);
    if (debut == null || fin == null || !fin.isAfter(debut)) continue;
    valides.add((debut, fin, e));
  }
  valides.sort((a, b) {
    final parDebut = a.$1.compareTo(b.$1);
    return parDebut != 0 ? parDebut : a.$2.compareTo(b.$2);
  });
  EntreeChronogramme? enDirect;
  EntreeChronogramme? prochain;
  for (final (debut, fin, e) in valides) {
    if (enDirect == null &&
        !maintenant.isBefore(debut) &&
        maintenant.isBefore(fin)) {
      enDirect = e;
    } else if (prochain == null && debut.isAfter(maintenant)) {
      prochain = e;
    }
    if (enDirect != null && prochain != null) break;
  }
  return RepereCamp(enDirect: enDirect, prochain: prochain);
}

/// Vrai quand le créneau est en direct à Abidjan, à
/// l'instant fourni, maintenant par défaut.
bool estEnDirectCamp(EntreeChronogramme e, [DateTime? instant]) =>
    repereCamp([e], instant ?? DateTime.now()).enDirect != null;

bool _estAujourdhui(String iso) {
  final d = DateTime.tryParse(iso);
  if (d == null) return false;
  final maintenant = heureCampAbidjan(DateTime.now());
  return d.year == maintenant.year &&
      d.month == maintenant.month &&
      d.day == maintenant.day;
}

/// Cellule en attente de retour depuis la modale des
/// intervenants, ouverte par le lien Nouvel intervenant de la
/// modale de cellule. Le titre, la catégorie et les cases
/// cochées sont gardés pour rouvrir la cellule ensuite.
class _CelluleEnAttente {
  const _CelluleEnAttente({
    required this.jour,
    required this.debut,
    required this.fin,
    this.entree,
    required this.titre,
    required this.categorie,
    required this.coches,
  });
  final String jour;
  final String debut;
  final String fin;
  final EntreeChronogramme? entree;
  final String titre;
  final String categorie;
  final Set<String> coches;
}

/// Tableau du programme, maquette du camp 8 déc. 2026. Le
/// tableau remplace la liste, jamais deux en doublon. Lignes,
/// les 14 plages de la maquette plus toute plage servie hors
/// modèle, pour ne jamais cacher un créneau. Colonnes, les 7
/// jours de la semaine servie, dimanche en premier. Filtres
/// par catégorie et par intervenant, panneau des intervenants,
/// bascule Tableau et Jour pour le téléphone. Vue initiale
/// selon la largeur : Jour sous 700 px, Tableau à partir de
/// 700 px. Un choix manuel n'est jamais écrasé au
/// redimensionnement. En lecture, les cellules ne font rien.
/// En gestion, une cellule remplie ouvre sa modification, une
/// cellule vide ouvre une création à ce jour et à cette plage.
class TableauChronogramme extends StatefulWidget {
  const TableauChronogramme({
    super.key,
    required this.entrees,
    this.intervenants = const [],
    this.surEnregistrerCellule,
    this.surRetrait,
    this.surCreerIntervenant,
    this.surModifierIntervenant,
    this.surSupprimerIntervenant,
    this.instantRepere,
  });
  final List<EntreeChronogramme> entrees;

  /// Intervenants du camp servis par le serveur, dans son
  /// ordre. Vide en lecture sans intervenant enregistré.
  final List<IntervenantCamp> intervenants;

  /// Enregistrement d'une cellule depuis sa modale : titre en
  /// majuscules, catégorie parmi les 8 libellés, intervenants
  /// assignés par leurs identifiants serveur. Le lieu de
  /// l'entrée existante est gardé, le serveur l'effacerait
  /// sinon. Vrai quand le serveur a enregistré, assignations
  /// comprises.
  final Future<bool> Function({
    EntreeChronogramme? existante,
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
    required List<String> intervenantIds,
  })? surEnregistrerCellule;
  final Future<void> Function(EntreeChronogramme)? surRetrait;

  /// Écritures des intervenants, gestion seulement. La
  /// création rend l'intervenant créé avec son identifiant
  /// serveur, null en cas d'échec. Sans ces rappels, aucune
  /// écriture locale ne remplace le serveur.
  final Future<IntervenantCamp?> Function({
    required String nom,
    required String role,
    required String couleur,
  })? surCreerIntervenant;
  final Future<bool> Function(IntervenantCamp)? surModifierIntervenant;
  final Future<bool> Function(IntervenantCamp)? surSupprimerIntervenant;

  /// Instant du repère En direct, fourni en test. Sans lui,
  /// l'horloge réelle, convertie en heure d'Abidjan, et un
  /// rafraîchissement chaque minute.
  final DateTime? instantRepere;

  @override
  State<TableauChronogramme> createState() => _TableauChronogrammeState();
}

class _TableauChronogrammeState extends State<TableauChronogramme> {
  var _vueTableau = true;

  /// Vue initiale selon la largeur, une seule fois : Jour sous
  /// 700 px, Tableau à partir de 700 px. Un choix manuel de
  /// l'utilisateur n'est jamais écrasé au redimensionnement.
  var _vueInitialeChoisie = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_vueInitialeChoisie) return;
    _vueInitialeChoisie = true;
    _vueTableau = MediaQuery.sizeOf(context).width >= largeurBasculeTableauJour;
  }

  String? _categorie;
  String? _intervenantId;
  String? _jourChoisi;

  /// Rafraîchit le repère En direct chaque minute, horloge
  /// réelle seulement. Avec un instant fourni, aucun minuteur.
  Timer? _minuteurRepere;

  RepereCamp get _repere =>
      repereCamp(widget.entrees, widget.instantRepere ?? DateTime.now());

  bool _estEnDirect(EntreeChronogramme e, {bool fusion = false}) {
    if (estEnDirectCamp(e, widget.instantRepere ?? DateTime.now())) {
      return true;
    }
    // REPAS fusionné 12H15-14H00 : la suite 12H30 en direct
    // marque aussi la cellule fusionnée affichée.
    final direct = _repere.enDirect;
    return fusion &&
        direct != null &&
        direct.jour == e.jour &&
        direct.heureDebut == '12:30';
  }

  /// Intervenants du camp, reçus du serveur : aucun nom de
  /// démonstration de la maquette n'est recopié, la liste
  /// vient des données réelles du camp.
  var _intervenants = <IntervenantCamp>[];

  /// Assignations reçues du serveur, par id d'entrée : id
  /// d'entrée vers ids des intervenants assignés au créneau.
  var _assignations = <String, List<String>>{};

  Map<String, List<String>> _assignationsDepuisEntrees(
    List<EntreeChronogramme> entrees,
  ) =>
      {
        for (final e in entrees)
          if (e.intervenantIds.isNotEmpty) e.id: [...e.intervenantIds],
      };

  @override
  void initState() {
    super.initState();
    _intervenants = [...widget.intervenants];
    _assignations = _assignationsDepuisEntrees(widget.entrees);
    if (widget.instantRepere == null) {
      _minuteurRepere = Timer.periodic(const Duration(minutes: 1), (_) {
        if (mounted) setState(() {});
      });
    }
  }

  @override
  void dispose() {
    _minuteurRepere?.cancel();
    super.dispose();
  }

  /// Le serveur fait foi : quand le programme est rechargé,
  /// intervenants et assignations suivent les données servies.
  @override
  void didUpdateWidget(TableauChronogramme ancien) {
    super.didUpdateWidget(ancien);
    if (!identical(ancien.intervenants, widget.intervenants)) {
      _intervenants = [...widget.intervenants];
      if (_intervenantId != null &&
          !_intervenants.any((sp) => sp.id == _intervenantId)) {
        _intervenantId = null;
      }
    }
    if (!identical(ancien.entrees, widget.entrees)) {
      _assignations = _assignationsDepuisEntrees(widget.entrees);
    }
  }

  _CelluleEnAttente? _retourCellule;
  String? _intervenantCreeId;

  bool get _gestion => widget.surEnregistrerCellule != null;

  /// Les 7 jours de la semaine servie, dimanche en premier,
  /// puis toute date servie hors de cette semaine, triée,
  /// pour ne jamais cacher un créneau.
  List<String> get _colonnes {
    if (widget.entrees.isEmpty) return const [];
    final dates = {for (final e in widget.entrees) e.jour};
    final premier = dates.reduce((a, b) => a.compareTo(b) < 0 ? a : b);
    final dimanche = _dimancheSemaine(premier);
    final semaine = [
      for (var i = 0; i < 7; i++) _jourDecale(dimanche, i),
    ];
    final hors = dates.where((d) => !semaine.contains(d)).toList()..sort();
    return [...semaine, ...hors];
  }

  /// Les 14 plages de la maquette, plus toute plage servie
  /// hors modèle, triée, pour ne jamais cacher un créneau.
  List<(String, String)> get _plages {
    final plages = {...plagesCamp};
    for (final e in widget.entrees) {
      plages.add((e.heureDebut, e.heureFin));
    }
    final tries = plages.toList()
      ..sort((a, b) {
        final debut = a.$1.compareTo(b.$1);
        return debut != 0 ? debut : a.$2.compareTo(b.$2);
      });
    return tries;
  }

  Map<String, List<EntreeChronogramme>> get _parCellule {
    final cellules = <String, List<EntreeChronogramme>>{};
    for (final e in widget.entrees) {
      (cellules['${e.jour}|${e.heureDebut}|${e.heureFin}'] ??= []).add(e);
    }
    return cellules;
  }

  List<EntreeChronogramme> _entreesCellule(
          String jour, (String, String) plage) =>
      _parCellule['$jour|${plage.$1}|${plage.$2}'] ?? const [];

  bool _estRepas(List<EntreeChronogramme> entrees) =>
      entrees.length == 1 &&
      entrees.first.titre.trim().toUpperCase() == 'REPAS';

  /// Fusion de lignes, maquette : seulement REPAS mercredi
  /// et vendredi 12H15-12H30, quand le créneau 12H30-14H00
  /// du même jour est aussi REPAS. Jamais généralisée.
  bool _estFusionRepas(String jour, (String, String) plage) {
    if (plage != ('12:15', '12:30')) return false;
    final indice = _indiceJourSemaine(jour);
    if (indice != 3 && indice != 5) return false;
    return _estRepas(_entreesCellule(jour, ('12:15', '12:30'))) &&
        _estRepas(_entreesCellule(jour, ('12:30', '14:00')));
  }

  /// Suite d'un REPAS fusionné : le créneau 12H30-14H00 ne
  /// s'affiche pas seul, il prolonge la cellule 12H15.
  bool _estSuiteFusion(String jour, (String, String) plage) =>
      plage == ('12:30', '14:00') && _estFusionRepas(jour, ('12:15', '12:30'));

  /// Intervenants assignés à une entrée, dans l'ordre de la
  /// liste des intervenants.
  List<IntervenantCamp> _intervenantsAssignes(EntreeChronogramme e) {
    final ids = _assignations[e.id] ?? const <String>[];
    return [
      for (final sp in _intervenants)
        if (ids.contains(sp.id)) sp,
    ];
  }

  /// Nombre de créneaux assignés à un intervenant. La suite
  /// d'un REPAS fusionné compte pour un seul créneau.
  int _compterCreneaux(String intervenantId) {
    var n = 0;
    for (final e in widget.entrees) {
      if (!(_assignations[e.id] ?? const []).contains(intervenantId)) {
        continue;
      }
      if (_estSuiteFusion(e.jour, (e.heureDebut, e.heureFin))) continue;
      n++;
    }
    return n;
  }

  /// Catégorie et intervenant se combinent avec un ET.
  bool _correspondFiltre(EntreeChronogramme e) {
    if (_categorie != null && categorieDeEntree(e).cle != _categorie) {
      return false;
    }
    if (_intervenantId != null &&
        !(_assignations[e.id] ?? const []).contains(_intervenantId)) {
      return false;
    }
    return true;
  }

  bool _celluleCorrespond(List<EntreeChronogramme> entrees) =>
      entrees.any(_correspondFiltre);

  String get _jourActif {
    final colonnes = _colonnes;
    if (colonnes.isEmpty) return '';
    if (_jourChoisi != null && colonnes.contains(_jourChoisi)) {
      return _jourChoisi!;
    }
    final aujourdhui = _isoJour(heureCampAbidjan(DateTime.now()));
    if (colonnes.contains(aujourdhui)) return aujourdhui;
    return colonnes.first;
  }

  List<({EntreeChronogramme entree, (String, String) plage, bool fusion})>
      _entreesDuJour(String jour) {
    final lignes =
        <({EntreeChronogramme entree, (String, String) plage, bool fusion})>[];
    for (final plage in _plages) {
      if (_estSuiteFusion(jour, plage)) continue;
      for (final e in _entreesCellule(jour, plage)) {
        if (!_correspondFiltre(e)) continue;
        lignes.add((
          entree: e,
          plage: plage,
          fusion: _estFusionRepas(jour, plage),
        ));
      }
    }
    return lignes;
  }

  @override
  Widget build(BuildContext context) {
    if (widget.entrees.isEmpty) {
      return Center(
        child: Text(tr('Aucun créneau pour ce camp.')),
      );
    }
    final colonnes = _colonnes;
    final jourActif = _jourActif;
    // Fond clair du programme, blanc pur #FFFFFF. Fond
    // sombre bleu nuit #084FAE en mode sombre.
    return ColoredBox(
      color: CouleursTheme.estSombre(context)
          ? CouleursCamp.fondSombre
          : CouleursCamp.fondClair,
      child: SingleChildScrollView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (_repere.enDirect != null || _repere.prochain != null) ...[
              _bandeauRepere(context),
              const SizedBox(height: 12),
            ],
            _filtres(context),
            const SizedBox(height: 12),
            SegmentedButton<bool>(
              segments: [
                ButtonSegment<bool>(
                  value: false,
                  icon: const Icon(Icons.calendar_view_day_outlined, size: 18),
                  label: Text(tr('Jour')),
                ),
                ButtonSegment<bool>(
                  value: true,
                  icon: const Icon(Icons.table_chart_outlined, size: 18),
                  label: Text(tr('Semaine')),
                ),
              ],
              selected: {_vueTableau},
              onSelectionChanged: (choix) =>
                  setState(() => _vueTableau = choix.first),
            ),
            const SizedBox(height: 12),
            if (_vueTableau)
              _tableau(context, colonnes)
            else
              _vueJour(context, colonnes, jourActif),
            const SizedBox(height: 16),
            _panneauIntervenants(context),
          ],
        ),
      ),
    );
  }

  /// Bandeau repère, maquette : bordure or, pastille
  /// En direct, créneau en cours à Abidjan, prochain créneau
  /// annoncé dessous. Sans créneau en cours, seul le prochain
  /// est annoncé. Bandeau bleu nuit, bordure et repère or.
  Widget _bandeauRepere(BuildContext context) {
    final repere = _repere;
    final enDirect = repere.enDirect;
    final prochain = repere.prochain;
    return Container(
      key: const ValueKey('repereCamp'),
      width: double.infinity,
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: CouleursCamp.bleuNuit,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursCamp.or, width: 2),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (enDirect != null) ...[
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _pastilleEnDirect(),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    '${enDirect.titre.toUpperCase()} · '
                    '${etiquettePlage(enDirect.heureDebut, enDirect.heureFin)}',
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w800,
                      color: Colors.white,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 6),
          ],
          Text(
            prochain == null
                ? tr('Aucun prochain créneau.')
                : '${tr('Prochain créneau')} : '
                    '${prochain.titre.toUpperCase()} · '
                    '${etiquettePlage(prochain.heureDebut, prochain.heureFin)}',
            key: const ValueKey('prochainCreneauCamp'),
            style: const TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w700,
              color: CouleursCamp.or,
            ),
          ),
        ],
      ),
    );
  }

  Widget _filtres(BuildContext context) {
    final filtreActif = _categorie != null || _intervenantId != null;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              _puceCategorie(context, tr('Toutes les catégories'), null),
              for (final c in categoriesCamp) ...[
                const SizedBox(width: 6),
                _puceCategorie(context, tr(c.libelle), c.cle),
              ],
            ],
          ),
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: DropdownButtonFormField<String?>(
                value: _intervenantId,
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: tr('Orateur / Intervenant :'),
                  border: const OutlineInputBorder(),
                  contentPadding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 8,
                  ),
                ),
                items: [
                  DropdownMenuItem<String?>(
                    value: null,
                    child: Text(tr('Tous les intervenants')),
                  ),
                  for (final sp in _intervenants)
                    DropdownMenuItem<String?>(
                      value: sp.id,
                      child: Text('${sp.nom} (${sp.role})'),
                    ),
                ],
                onChanged: (v) => setState(() => _intervenantId = v),
              ),
            ),
            if (filtreActif) ...[
              const SizedBox(width: 8),
              TextButton(
                onPressed: () => setState(() {
                  _categorie = null;
                  _intervenantId = null;
                }),
                child: Text(tr('Effacer')),
              ),
            ],
          ],
        ),
      ],
    );
  }

  Widget _puceCategorie(
    BuildContext context,
    String libelle,
    String? valeur,
  ) {
    final choisi = _categorie == valeur;
    final sombre = CouleursTheme.estSombre(context);
    return ChoiceChip(
      label: Text(libelle),
      selected: choisi,
      onSelected: (_) => setState(() => _categorie = valeur),
      selectedColor: sombre ? CouleursCamp.or : CouleursCamp.bleuNuit,
      labelStyle: TextStyle(
        fontWeight: FontWeight.w700,
        color: choisi
            ? (sombre ? CouleursCamp.bleuNuit : CouleursCamp.or)
            : CouleursTheme.encre(context),
      ),
      backgroundColor: CouleursTheme.carte(context),
      side: BorderSide(
        color: choisi ? CouleursCamp.or : CouleursTheme.ligne(context),
      ),
    );
  }

  Widget _tableau(BuildContext context, List<String> colonnes) {
    // Colonnes jours 120 px, minimum lisible pour les titres
    // 12 px majuscules, colonne heures 78 px, minimum pour
    // 05H00-05H30 en mono 11 px. Total 78 + 7 x 120 + 2 = 920 px,
    // le tableau tient sans balayer dès 960 px d'écran, marges
    // de page 20 px comprises.
    const largeurHeure = 78.0;
    const largeurJour = 120.0;
    final largeur = largeurHeure + largeurJour * colonnes.length;
    final plages = _plages;
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: SizedBox(
        // La bordure extérieure prend 2 px, le contenu garde
        // la largeur exacte des colonnes.
        width: largeur + 2,
        child: Container(
          decoration: BoxDecoration(
            border: Border.all(color: CouleursTheme.ligne(context)),
            borderRadius: BorderRadius.circular(12),
          ),
          clipBehavior: Clip.antiAlias,
          child: Column(
            children: [
              IntrinsicHeight(
                child:
                    _ligneEntete(context, colonnes, largeurHeure, largeurJour),
              ),
              for (var i = 0; i < plages.length; i++)
                IntrinsicHeight(
                  child: _lignePlage(
                    context,
                    colonnes,
                    plages[i],
                    largeurHeure,
                    largeurJour,
                    derniere: i == plages.length - 1,
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _ligneEntete(
    BuildContext context,
    List<String> colonnes,
    double largeurHeure,
    double largeurJour,
  ) {
    final ligne = CouleursTheme.ligne(context);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Container(
          width: largeurHeure,
          color: CouleursCamp.bleuNuit,
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 10),
          child: Text(
            tr('HORAIRES'),
            textAlign: TextAlign.center,
            style: const TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w800,
              color: CouleursCamp.or,
            ),
          ),
        ),
        for (final jour in colonnes)
          _enteteJour(context, jour, largeurJour, ligne),
      ],
    );
  }

  Widget _enteteJour(
    BuildContext context,
    String jour,
    double largeur,
    Color ligne,
  ) {
    final d = DateTime.tryParse(jour);
    final indice = _indiceJourSemaine(jour);
    final nom = indice >= 0 ? nomsJourCamp[indice] : jour;
    final date = d == null ? '' : '${d.day} ${_mois[d.month - 1]}';
    final aujourdhui = _estAujourdhui(jour);
    return Container(
      width: largeur,
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 8),
      decoration: BoxDecoration(
        color: aujourdhui ? CouleursCamp.or : CouleursCamp.bleuNuit,
        border: Border(
          left: BorderSide(color: ligne.withValues(alpha: 0.35)),
          bottom: BorderSide(color: ligne),
        ),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            nom,
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w800,
              color: aujourdhui ? CouleursCamp.bleuNuit : Colors.white,
            ),
          ),
          if (date.isNotEmpty)
            Text(
              date,
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 10,
                color: aujourdhui
                    ? CouleursCamp.bleuNuit
                    : Colors.white.withValues(alpha: 0.75),
              ),
            ),
        ],
      ),
    );
  }

  Widget _lignePlage(
    BuildContext context,
    List<String> colonnes,
    (String, String) plage,
    double largeurHeure,
    double largeurJour, {
    required bool derniere,
  }) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Container(
          width: largeurHeure,
          padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 10),
          decoration: BoxDecoration(
            color: CouleursTheme.carte(context),
            border: Border(
              right: BorderSide(color: CouleursTheme.ligne(context)),
              bottom: derniere
                  ? BorderSide.none
                  : BorderSide(color: CouleursTheme.ligne(context)),
            ),
          ),
          child: Center(
            child: Text(
              etiquettePlage(plage.$1, plage.$2),
              textAlign: TextAlign.center,
              style: TextStyle(
                fontFamily: 'monospace',
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.estSombre(context)
                    ? CouleursCamp.or
                    : CouleursCamp.bleuNuit,
              ),
            ),
          ),
        ),
        for (var i = 0; i < colonnes.length; i++)
          _cellule(
            context,
            colonnes[i],
            plage,
            largeurJour,
            droite: i < colonnes.length - 1,
            bas: !derniere,
          ),
      ],
    );
  }

  Widget _cellule(
    BuildContext context,
    String jour,
    (String, String) plage,
    double largeur, {
    required bool droite,
    required bool bas,
  }) {
    final entrees = _entreesCellule(jour, plage);
    final fusion = _estFusionRepas(jour, plage);
    final suite = _estSuiteFusion(jour, plage);
    final affichees =
        suite ? _entreesCellule(jour, ('12:15', '12:30')) : entrees;
    final visible = affichees.isEmpty || _celluleCorrespond(affichees);
    final ligne = CouleursTheme.ligne(context);
    final bordureBas = bas && !fusion;
    return SizedBox(
      width: largeur,
      child: Container(
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          border: Border(
            right: droite ? BorderSide(color: ligne) : BorderSide.none,
            bottom: bordureBas ? BorderSide(color: ligne) : BorderSide.none,
          ),
        ),
        child: Opacity(
          opacity: visible ? 1 : 0.25,
          child: suite
              ? _celluleSuite(context, affichees)
              : _contenuCellule(context, jour, plage, entrees, fusion),
        ),
      ),
    );
  }

  /// Suite d'un REPAS fusionné : même fond et même bordure
  /// que la cellule 12H15, sans titre, sans couture. Un clic
  /// ouvre la modification du REPAS 12H15.
  Widget _celluleSuite(
    BuildContext context,
    List<EntreeChronogramme> entrees,
  ) {
    final cat = entrees.isEmpty
        ? categorieDeType('')
        : categorieDeEntree(entrees.first);
    return InkWell(
      onTap: _gestion && entrees.isNotEmpty
          ? () => _ouvrirCellule(
                entree: entrees.first,
                jour: entrees.first.jour,
                debut: '12:15',
                fin: '12:30',
              )
          : null,
      child: Container(
        constraints: const BoxConstraints(minHeight: 64),
        decoration: BoxDecoration(
          color: cat.fond(context),
          border: Border(
            left: BorderSide(color: cat.bordure(context), width: 4),
          ),
        ),
      ),
    );
  }

  Widget _contenuCellule(
    BuildContext context,
    String jour,
    (String, String) plage,
    List<EntreeChronogramme> entrees,
    bool fusion,
  ) {
    final modifiable = _gestion;
    return InkWell(
      onTap: modifiable
          ? () => _surClicCellule(context, jour, plage, entrees)
          : null,
      child: entrees.isEmpty
          ? Container(
              constraints: const BoxConstraints(minHeight: 64),
              alignment: Alignment.center,
              child: Text(
                '—',
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            )
          : Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              mainAxisSize: MainAxisSize.max,
              children: [
                if (entrees.length == 1)
                  Expanded(
                    child: _blocEntree(
                      context,
                      entrees.first,
                      fusion: fusion,
                    ),
                  )
                else
                  for (var i = 0; i < entrees.length; i++) ...[
                    if (i > 0)
                      Container(
                        height: 1,
                        color: CouleursTheme.ligne(context),
                      ),
                    _blocEntree(context, entrees[i]),
                  ],
              ],
            ),
    );
  }

  /// Un clic sur une cellule remplie ouvre sa modification,
  /// sur une cellule vide ouvre une création à ce jour et à
  /// cette plage. Plusieurs créneaux à la même heure : le
  /// choix du créneau à modifier est demandé, aucun n'est
  /// caché.
  Future<void> _surClicCellule(
    BuildContext context,
    String jour,
    (String, String) plage,
    List<EntreeChronogramme> entrees,
  ) async {
    if (entrees.isEmpty) {
      await _ouvrirCellule(jour: jour, debut: plage.$1, fin: plage.$2);
      return;
    }
    if (entrees.length == 1) {
      await _ouvrirCellule(
        entree: entrees.first,
        jour: jour,
        debut: plage.$1,
        fin: plage.$2,
      );
      return;
    }
    final choix = await showDialog<EntreeChronogramme>(
      context: context,
      builder: (context) => SimpleDialog(
        title: Text(tr('Plusieurs créneaux à cette heure')),
        children: [
          for (final e in entrees)
            SimpleDialogOption(
              onPressed: () => Navigator.of(context).pop(e),
              child: Text('${e.titre.toUpperCase()} · ${e.plage}'),
            ),
          SimpleDialogOption(
            onPressed: () => Navigator.of(context).pop(),
            child: Text(tr('Annuler')),
          ),
        ],
      ),
    );
    if (choix == null || !mounted) return;
    await _ouvrirCellule(
      entree: choix,
      jour: jour,
      debut: plage.$1,
      fin: plage.$2,
    );
  }

  /// Un créneau dans sa cellule : titre en majuscules,
  /// bordure gauche d'accent 4 px couleur catégorie, pastilles
  /// des intervenants en bas, chaque pastille affiche
  /// seulement le nom.
  Widget _blocEntree(
    BuildContext context,
    EntreeChronogramme e, {
    bool fusion = false,
  }) {
    final cat = categorieDeEntree(e);
    final enDirect = _estEnDirect(e, fusion: fusion);
    final intervenants = _intervenantsAssignes(e);
    return Container(
      padding: const EdgeInsets.fromLTRB(10, 8, 8, 8),
      decoration: BoxDecoration(
        color: cat.fond(context),
        // En direct, bordure or sur les quatre côtés.
        // Sinon, bordure gauche d'accent couleur catégorie.
        border: enDirect
            ? Border.all(color: CouleursCamp.or, width: 2)
            : Border(
                left: BorderSide(color: cat.bordure(context), width: 4),
              ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            e.titre.toUpperCase(),
            maxLines: 3,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.estSombre(context)
                  ? Colors.white
                  : CouleursCamp.bleuNuit,
            ),
          ),
          if (enDirect) ...[
            const SizedBox(height: 4),
            _pastilleEnDirect(),
          ],
          if (fusion) ...[
            const SizedBox(height: 2),
            Text(
              '12H15-14H00',
              style: TextStyle(
                fontFamily: 'monospace',
                fontSize: 10,
                fontWeight: FontWeight.w600,
                color: CouleursTheme.doux(context),
              ),
            ),
          ],
          if (intervenants.isNotEmpty) ...[
            const SizedBox(height: 6),
            Wrap(
              spacing: 4,
              runSpacing: 4,
              children: [
                for (final sp in intervenants)
                  _pastilleNomIntervenant(context, sp),
              ],
            ),
          ],
        ],
      ),
    );
  }

  Widget _pastilleNomIntervenant(BuildContext context, IntervenantCamp sp) {
    final couleurs = couleursPastilleBadge(context, sp.couleur);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: couleurs.fond,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: couleurBadgeDe(sp.couleur).couleur.withValues(alpha: 0.4),
        ),
      ),
      child: Text(
        sp.nom,
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: TextStyle(
          fontSize: 10,
          fontWeight: FontWeight.w700,
          color: couleurs.texte,
        ),
      ),
    );
  }

  /// Pastille En direct, or seulement, jamais rouge, point
  /// et texte bleu nuit sur fond or.
  Widget _pastilleEnDirect() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
      decoration: BoxDecoration(
        color: CouleursCamp.or,
        borderRadius: BorderRadius.circular(999),
      ),
      child: FittedBox(
        fit: BoxFit.scaleDown,
        alignment: Alignment.centerLeft,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 6,
              height: 6,
              decoration: const BoxDecoration(
                color: CouleursCamp.bleuNuit,
                shape: BoxShape.circle,
              ),
            ),
            const SizedBox(width: 4),
            Text(
              tr('En direct'),
              style: const TextStyle(
                fontSize: 9,
                fontWeight: FontWeight.w800,
                color: CouleursCamp.bleuNuit,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _pastilleCategorie(BuildContext context, CategorieCamp cat) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        color: cat.pastilleFond(context),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(
        tr(cat.libelle),
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: TextStyle(
          fontSize: 10,
          fontWeight: FontWeight.w700,
          color: cat.pastilleTexte(context),
        ),
      ),
    );
  }

  Widget _vueJour(
    BuildContext context,
    List<String> colonnes,
    String jourActif,
  ) {
    final indice = _indiceJourSemaine(jourActif);
    final nomJour = indice >= 0 ? nomsJourCamp[indice] : '';
    final lignes = jourActif.isEmpty
        ? const <({
            EntreeChronogramme entree,
            (String, String) plage,
            bool fusion
          })>[]
        : _entreesDuJour(jourActif);
    final nombre = lignes.length;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: [
              for (final jour in colonnes) ...[
                _puceJour(context, jour, jour == jourActif),
                const SizedBox(width: 6),
              ],
            ],
          ),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: Text(
                nomJour,
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(
                horizontal: 10,
                vertical: 4,
              ),
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Text(
                '$nombre ${nombre <= 1 ? tr('séance') : tr('séances')}',
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        if (lignes.isEmpty)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 24),
            child: Center(
              child: Text(
                'Aucune séance affichée pour $nomJour avec les filtres actuels.',
                textAlign: TextAlign.center,
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ),
          )
        else
          for (final ligne in lignes) _carteJour(context, ligne),
      ],
    );
  }

  Widget _puceJour(BuildContext context, String jour, bool choisi) {
    final indice = _indiceJourSemaine(jour);
    final code = indice >= 0 ? codesJourCamp[indice] : jour;
    final sombre = CouleursTheme.estSombre(context);
    return ChoiceChip(
      label: Text(code),
      selected: choisi,
      onSelected: (_) => setState(() => _jourChoisi = jour),
      selectedColor: sombre ? CouleursCamp.or : CouleursCamp.bleuNuit,
      labelStyle: TextStyle(
        fontWeight: FontWeight.w700,
        color: choisi
            ? (sombre ? CouleursCamp.bleuNuit : CouleursCamp.or)
            : CouleursTheme.encre(context),
      ),
      backgroundColor: CouleursTheme.carte(context),
      side: BorderSide(
        color: choisi ? CouleursCamp.or : CouleursTheme.ligne(context),
      ),
    );
  }

  Widget _carteJour(
    BuildContext context,
    ({EntreeChronogramme entree, (String, String) plage, bool fusion}) ligne,
  ) {
    final e = ligne.entree;
    final cat = categorieDeEntree(e);
    final enDirect = _estEnDirect(e, fusion: ligne.fusion);
    final intervenants = _intervenantsAssignes(e);
    final etiquette = ligne.fusion
        ? '12H15-14H00'
        : etiquettePlage(ligne.plage.$1, ligne.plage.$2);
    final sombre = CouleursTheme.estSombre(context);
    return Card(
      color: cat.fond(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: _gestion
            ? () => _ouvrirCellule(
                  entree: e,
                  jour: e.jour,
                  debut: e.heureDebut,
                  fin: e.heureFin,
                )
            : null,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          decoration: BoxDecoration(
            border: enDirect
                ? Border.all(color: CouleursCamp.or, width: 2)
                : Border(
                    left: BorderSide(color: cat.bordure(context), width: 4),
                  ),
            borderRadius: BorderRadius.circular(12),
          ),
          padding: const EdgeInsets.all(12),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Wrap(
                      spacing: 8,
                      runSpacing: 4,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        Text(
                          etiquette,
                          style: TextStyle(
                            fontFamily: 'monospace',
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                            color: sombre
                                ? CouleursCamp.or
                                : CouleursCamp.bleuNuit,
                          ),
                        ),
                        _pastilleCategorie(context, cat),
                        if (enDirect) _pastilleEnDirect(),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      e.titre.toUpperCase(),
                      style: TextStyle(
                        fontSize: 14,
                        fontWeight: FontWeight.w800,
                        color: sombre ? Colors.white : CouleursCamp.bleuNuit,
                      ),
                    ),
                    if (intervenants.isNotEmpty) ...[
                      const SizedBox(height: 6),
                      Wrap(
                        spacing: 6,
                        runSpacing: 4,
                        children: [
                          for (final sp in intervenants)
                            _pastilleNomRoleIntervenant(context, sp),
                        ],
                      ),
                    ],
                  ],
                ),
              ),
              if (_gestion) ...[
                const SizedBox(width: 8),
                Text(
                  tr('Éditer'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: sombre ? CouleursCamp.or : CouleursCamp.bleuNuit,
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _pastilleNomRoleIntervenant(BuildContext context, IntervenantCamp sp) {
    final couleurs = couleursPastilleBadge(context, sp.couleur);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
      decoration: BoxDecoration(
        color: couleurs.fond,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: couleurBadgeDe(sp.couleur).couleur.withValues(alpha: 0.4),
        ),
      ),
      child: Text(
        '${sp.nom} • ${sp.role}',
        style: TextStyle(
          fontSize: 11,
          fontWeight: FontWeight.w700,
          color: couleurs.texte,
        ),
      ),
    );
  }

  Widget _panneauIntervenants(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return Card(
      color: CouleursTheme.carte(context),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr('Orateurs, Intervenants & Responsables'),
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w800,
                letterSpacing: 0.5,
                color: sombre ? CouleursCamp.or : CouleursCamp.bleuNuit,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              tr('Cliquez sur un intervenant pour filtrer ses créneaux dans le tableau, ou cliquez sur « Gérer / Ajouter » pour créer, modifier ou supprimer un orateur.'),
              style: TextStyle(
                fontSize: 13,
                color: CouleursTheme.doux(context),
              ),
            ),
            if (_gestion) ...[
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  FilledButton(
                    onPressed: () => _ouvrirGestionIntervenants(focusNom: true),
                    style: FilledButton.styleFrom(
                      backgroundColor: CouleursCamp.bleuNuit,
                      foregroundColor: CouleursCamp.or,
                    ),
                    child: Text(tr('+ Ajouter un intervenant')),
                  ),
                  OutlinedButton(
                    onPressed: () => _ouvrirGestionIntervenants(),
                    child: Text(tr('Gérer la liste')),
                  ),
                ],
              ),
            ],
            const SizedBox(height: 12),
            if (_intervenants.isEmpty)
              Text(
                tr('Aucun intervenant enregistré. Cliquez sur « + Ajouter un intervenant » pour en créer un.'),
                style: TextStyle(
                  fontSize: 13,
                  color: CouleursTheme.doux(context),
                ),
              )
            else
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  for (final sp in _intervenants)
                    _pastilleIntervenant(context, sp),
                ],
              ),
          ],
        ),
      ),
    );
  }

  Widget _pastilleIntervenant(BuildContext context, IntervenantCamp sp) {
    final choisi = _intervenantId == sp.id;
    final couleur = couleurBadgeDe(sp.couleur);
    final compte = _compterCreneaux(sp.id);
    final sombre = CouleursTheme.estSombre(context);
    return InkWell(
      onTap: () => setState(
        () => _intervenantId = choisi ? null : sp.id,
      ),
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        decoration: BoxDecoration(
          color:
              choisi ? CouleursCamp.bleuNuit : CouleursTheme.pastille(context),
          border: Border.all(
            color: choisi ? CouleursCamp.or : CouleursTheme.ligne(context),
          ),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            CircleAvatar(
              radius: 11,
              backgroundColor: choisi ? CouleursCamp.or : couleur.avatarFond,
              foregroundColor:
                  choisi ? CouleursCamp.bleuNuit : couleur.avatarTexte,
              child: Text(
                initialesIntervenant(sp.nom),
                style: const TextStyle(
                  fontSize: 9,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            const SizedBox(width: 6),
            Flexible(
              child: Text(
                sp.nom,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  color:
                      choisi ? CouleursCamp.or : CouleursTheme.encre(context),
                ),
              ),
            ),
            const SizedBox(width: 6),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              decoration: BoxDecoration(
                color: choisi
                    ? Colors.white.withValues(alpha: 0.15)
                    : CouleursTheme.carte(context),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                sp.role,
                style: TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.w700,
                  color: choisi ? CouleursCamp.or : CouleursTheme.doux(context),
                ),
              ),
            ),
            const SizedBox(width: 6),
            Text(
              '$compte',
              style: TextStyle(
                fontFamily: 'monospace',
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: choisi
                    ? CouleursCamp.or
                    : (sombre ? CouleursCamp.or : CouleursCamp.bleuNuit),
              ),
            ),
          ],
        ),
      ),
    );
  }

  /// Modale d'édition d'une cellule, maquette : intitulé,
  /// catégorie parmi les 8 libellés, intervenants assignés
  /// par cases à cocher. Un titre vide libère le créneau.
  Future<void> _ouvrirCellule({
    EntreeChronogramme? entree,
    required String jour,
    required String debut,
    required String fin,
    String? titreInitial,
    String? categorieInitiale,
    Set<String>? cochesInitiales,
  }) async {
    if (!_gestion) return;
    final indice = _indiceJourSemaine(jour);
    final nomJour = indice >= 0 ? nomsJourCamp[indice] : jour;
    final titreControleur = TextEditingController(
      text: titreInitial ?? entree?.titre ?? '',
    );
    var categorie = categorieInitiale ??
        (entree == null ? 'teaching' : categorieDeEntree(entree).cle);
    final coches = {
      ...(cochesInitiales ??
          (entree == null
              ? const <String>{}
              : (_assignations[entree.id] ?? const <String>[]))),
    };
    final issue = await showDialog<String>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => Dialog(
          insetPadding: const EdgeInsets.all(16),
          backgroundColor: CouleursTheme.estSombre(context)
              ? CouleursCamp.carteSombre
              : Colors.white,
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 480),
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _enteteModale(
                    context,
                    surTitre: '$nomJour • ${etiquettePlage(debut, fin)}',
                    titre: entree == null
                        ? tr('Ajouter une activité')
                        : tr('Modifier la cellule'),
                  ),
                  Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        TextField(
                          controller: titreControleur,
                          decoration: InputDecoration(
                            labelText: tr(
                                'Intitulé de l’activité (laisser vide pour libérer le créneau)'),
                            hintText: tr('Ex. ENSEIGNEMENT 1'),
                            border: const OutlineInputBorder(),
                          ),
                        ),
                        const SizedBox(height: 12),
                        DropdownButtonFormField<String>(
                          value: categorie,
                          isExpanded: true,
                          decoration: InputDecoration(
                            labelText: tr('Catégorie'),
                            border: const OutlineInputBorder(),
                          ),
                          items: [
                            for (final c in categoriesCamp)
                              DropdownMenuItem(
                                value: c.cle,
                                child: Text(c.libelle),
                              ),
                          ],
                          onChanged: (v) =>
                              setEtat(() => categorie = v ?? 'teaching'),
                        ),
                        const SizedBox(height: 12),
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(
                              child: Text(
                                tr('Intervenants & Responsables assignés'),
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w700,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                            ),
                            TextButton(
                              onPressed: () =>
                                  Navigator.of(context).pop('nouveau'),
                              child: Text(
                                tr('+ Nouvel intervenant'),
                                style: TextStyle(
                                  fontSize: 11,
                                  fontWeight: FontWeight.w800,
                                  color: CouleursTheme.estSombre(context)
                                      ? CouleursCamp.or
                                      : CouleursCamp.bleuNuit,
                                ),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        _listeCochesIntervenants(context, coches, setEtat),
                        const SizedBox(height: 16),
                        Wrap(
                          alignment: WrapAlignment.end,
                          spacing: 8,
                          runSpacing: 8,
                          children: [
                            TextButton(
                              onPressed: () => Navigator.of(context).pop(),
                              child: Text(tr('Annuler')),
                            ),
                            FilledButton(
                              onPressed: () => Navigator.of(context).pop(
                                'enregistrer',
                              ),
                              style: FilledButton.styleFrom(
                                backgroundColor: CouleursCamp.or,
                                foregroundColor: CouleursCamp.bleuNuit,
                              ),
                              child: Text(tr('Enregistrer')),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
    if (!mounted) {
      _libererControleur(titreControleur);
      return;
    }
    if (issue == 'nouveau') {
      _retourCellule = _CelluleEnAttente(
        jour: jour,
        debut: debut,
        fin: fin,
        entree: entree,
        titre: titreControleur.text,
        categorie: categorie,
        coches: {...coches},
      );
      _libererControleur(titreControleur);
      await _ouvrirGestionIntervenants(focusNom: true);
      if (!mounted) return;
      final retour = _retourCellule;
      _retourCellule = null;
      if (retour != null) {
        final coches2 = {...retour.coches};
        if (_intervenantCreeId != null) coches2.add(_intervenantCreeId!);
        _intervenantCreeId = null;
        await _ouvrirCellule(
          entree: retour.entree,
          jour: retour.jour,
          debut: retour.debut,
          fin: retour.fin,
          titreInitial: retour.titre,
          categorieInitiale: retour.categorie,
          cochesInitiales: coches2,
        );
      }
      return;
    }
    final titre = titreControleur.text.trim().toUpperCase();
    _libererControleur(titreControleur);
    if (issue != 'enregistrer') return;
    if (titre.isEmpty) {
      if (entree != null && widget.surRetrait != null) {
        await widget.surRetrait!(entree);
        if (!mounted) return;
        if (!widget.entrees.any((e) => e.id == entree.id)) {
          setState(() => _assignations.remove(entree.id));
        }
      }
      return;
    }
    final libelleCategorie =
        categoriesCamp.firstWhere((c) => c.cle == categorie).libelle;
    final ok = await widget.surEnregistrerCellule!(
      existante: entree,
      jour: jour,
      heureDebut: debut,
      heureFin: fin,
      titre: titre,
      lieu: entree?.lieu,
      type: libelleCategorie,
      intervenantIds: coches.toList(),
    );
    if (!mounted) return;
    if (!ok) {
      _dire(context, tr('Enregistrement impossible.'));
      return;
    }
    var cibleId = entree?.id;
    if (cibleId == null) {
      for (final e in widget.entrees) {
        if (e.jour == jour &&
            e.heureDebut == debut &&
            e.heureFin == fin &&
            e.titre == titre) {
          cibleId = e.id;
          break;
        }
      }
    }
    if (cibleId != null) {
      final id = cibleId;
      setState(() {
        if (coches.isEmpty) {
          _assignations.remove(id);
        } else {
          _assignations[id] = coches.toList();
        }
      });
    }
  }

  Widget _listeCochesIntervenants(
    BuildContext context,
    Set<String> coches,
    void Function(void Function()) setEtat,
  ) {
    if (_intervenants.isEmpty) {
      return Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(
          color: CouleursTheme.estSombre(context)
              ? CouleursCamp.fondSombre
              : CouleursCamp.fondClair,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: CouleursTheme.ligne(context)),
        ),
        child: Text(
          tr('Aucun intervenant disponible. Cliquez sur « + Nouvel intervenant » ci-dessus.'),
          style: TextStyle(
            fontSize: 12,
            color: CouleursTheme.doux(context),
          ),
        ),
      );
    }
    return Container(
      padding: const EdgeInsets.all(6),
      decoration: BoxDecoration(
        color: CouleursTheme.estSombre(context)
            ? CouleursCamp.fondSombre
            : CouleursCamp.fondClair,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (final sp in _intervenants)
            CheckboxListTile(
              value: coches.contains(sp.id),
              onChanged: (v) => setEtat(() {
                if (v == true) {
                  coches.add(sp.id);
                } else {
                  coches.remove(sp.id);
                }
              }),
              dense: true,
              contentPadding: const EdgeInsets.symmetric(horizontal: 4),
              controlAffinity: ListTileControlAffinity.leading,
              secondary: CircleAvatar(
                radius: 11,
                backgroundColor: couleurBadgeDe(sp.couleur).avatarFond,
                foregroundColor: couleurBadgeDe(sp.couleur).avatarTexte,
                child: Text(
                  initialesIntervenant(sp.nom),
                  style: const TextStyle(
                    fontSize: 9,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              title: Text(
                sp.nom,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                ),
              ),
              subtitle: Text(
                sp.role,
                style: const TextStyle(fontSize: 11),
              ),
            ),
        ],
      ),
    );
  }

  /// En-tête de modale : fond bleu nuit, sur-titre or,
  /// titre blanc, fermeture en croix.
  Widget _enteteModale(
    BuildContext context, {
    required String surTitre,
    required String titre,
  }) {
    return Container(
      color: CouleursCamp.bleuNuit,
      padding: const EdgeInsets.fromLTRB(16, 14, 8, 14),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  surTitre,
                  style: const TextStyle(
                    fontFamily: 'monospace',
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.5,
                    color: CouleursCamp.or,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  titre,
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w800,
                    color: Colors.white,
                  ),
                ),
              ],
            ),
          ),
          IconButton(
            icon: const Icon(Icons.close, color: Colors.white),
            onPressed: () => Navigator.of(context).pop(),
          ),
        ],
      ),
    );
  }

  /// Modale de gestion des intervenants, maquette : formulaire
  /// de création et de modification, puis liste des
  /// intervenants enregistrés. Chaque écriture part au
  /// serveur, la liste ne change qu'après son accord.
  Future<void> _ouvrirGestionIntervenants({bool focusNom = false}) async {
    final nomControleur = TextEditingController();
    var role = rolesIntervenant.first;
    var couleur = couleursBadgeIntervenant.first.cle;
    String? enModification;
    String? erreur;
    await showDialog<void>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) {
          void reinitialiserFormulaire() {
            nomControleur.clear();
            role = rolesIntervenant.first;
            couleur = couleursBadgeIntervenant.first.cle;
            enModification = null;
            erreur = null;
          }

          Future<void> soumettre() async {
            final nom = nomControleur.text.trim().toUpperCase();
            if (nom.isEmpty) {
              setEtat(
                () => erreur =
                    tr('Veuillez saisir le nom de l’orateur ou intervenant.'),
              );
              return;
            }
            final modifie = enModification;
            if (modifie != null) {
              final rappel = widget.surModifierIntervenant;
              final ok = rappel != null &&
                  await rappel(
                    IntervenantCamp(
                      id: modifie,
                      nom: nom,
                      role: role,
                      couleur: couleur,
                    ),
                  );
              if (!mounted || !context.mounted) return;
              if (!ok) {
                setEtat(() => erreur = tr('Enregistrement impossible.'));
                return;
              }
              setState(() {
                final i = _intervenants.indexWhere((s) => s.id == modifie);
                if (i >= 0) {
                  _intervenants[i] = IntervenantCamp(
                    id: modifie,
                    nom: nom,
                    role: role,
                    couleur: couleur,
                  );
                }
              });
              setEtat(reinitialiserFormulaire);
              return;
            }
            final rappel = widget.surCreerIntervenant;
            final cree = rappel == null
                ? null
                : await rappel(nom: nom, role: role, couleur: couleur);
            if (!mounted || !context.mounted) return;
            if (cree == null) {
              setEtat(() => erreur = tr('Enregistrement impossible.'));
              return;
            }
            setState(() {
              // Le rechargement du parent a pu déjà apporter
              // l'intervenant créé, jamais en double.
              if (!_intervenants.any((sp) => sp.id == cree.id)) {
                _intervenants = [..._intervenants, cree];
              }
              if (_retourCellule != null) _intervenantCreeId = cree.id;
            });
            final fermer = _retourCellule != null;
            setEtat(reinitialiserFormulaire);
            if (fermer) Navigator.of(context).pop();
          }

          Future<void> supprimer(IntervenantCamp sp) async {
            final rappel = widget.surSupprimerIntervenant;
            final ok = rappel != null && await rappel(sp);
            if (!mounted || !context.mounted) return;
            if (!ok) {
              setEtat(() => erreur = tr('Enregistrement impossible.'));
              return;
            }
            setState(() {
              _intervenants = [
                for (final s in _intervenants)
                  if (s.id != sp.id) s,
              ];
              for (final key in _assignations.keys.toList()) {
                final liste =
                    _assignations[key]!.where((id) => id != sp.id).toList();
                if (liste.isEmpty) {
                  _assignations.remove(key);
                } else {
                  _assignations[key] = liste;
                }
              }
              if (_intervenantId == sp.id) _intervenantId = null;
            });
            setEtat(() {
              if (enModification == sp.id) reinitialiserFormulaire();
            });
          }

          void modifier(IntervenantCamp sp) {
            setEtat(() {
              enModification = sp.id;
              nomControleur.text = sp.nom;
              role = rolesIntervenant.contains(sp.role)
                  ? sp.role
                  : rolesIntervenant.first;
              couleur = couleursBadgeIntervenant.any(
                (c) => c.cle == sp.couleur,
              )
                  ? sp.couleur
                  : couleursBadgeIntervenant.first.cle;
              erreur = null;
            });
          }

          final sombre = CouleursTheme.estSombre(context);
          return Dialog(
            insetPadding: const EdgeInsets.all(16),
            backgroundColor: sombre ? CouleursCamp.carteSombre : Colors.white,
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 560),
              child: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    _enteteModale(
                      context,
                      surTitre: tr('Équipe du Camp Connexion Prophétique'),
                      titre: tr('Ajouter ou gérer les orateurs & intervenants'),
                    ),
                    Padding(
                      padding: const EdgeInsets.all(16),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              color: sombre
                                  ? CouleursCamp.fondSombre
                                  : CouleursCamp.fondClair,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: CouleursTheme.ligne(context),
                              ),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Row(
                                  mainAxisAlignment:
                                      MainAxisAlignment.spaceBetween,
                                  children: [
                                    Expanded(
                                      child: Text(
                                        enModification == null
                                            ? tr('Nouvel orateur / intervenant')
                                            : '${tr('Modifier :')} ${_intervenants.firstWhere((s) => s.id == enModification, orElse: () => IntervenantCamp(id: '', nom: '', role: '', couleur: '')).nom}',
                                        style: TextStyle(
                                          fontSize: 11,
                                          fontWeight: FontWeight.w800,
                                          letterSpacing: 0.5,
                                          color: sombre
                                              ? CouleursCamp.or
                                              : CouleursCamp.bleuNuit,
                                        ),
                                      ),
                                    ),
                                    if (enModification != null)
                                      TextButton(
                                        onPressed: () => setEtat(
                                          reinitialiserFormulaire,
                                        ),
                                        child: Text(
                                          tr('Annuler la modification'),
                                          style: const TextStyle(fontSize: 11),
                                        ),
                                      ),
                                  ],
                                ),
                                const SizedBox(height: 10),
                                TextField(
                                  controller: nomControleur,
                                  autofocus: focusNom,
                                  textCapitalization:
                                      TextCapitalization.characters,
                                  decoration: InputDecoration(
                                    labelText: tr('Nom complet *'),
                                    hintText:
                                        tr('Ex. PASTEUR JEAN-MARC KOUADIO'),
                                    border: const OutlineInputBorder(),
                                    contentPadding: const EdgeInsets.symmetric(
                                      horizontal: 12,
                                      vertical: 10,
                                    ),
                                  ),
                                ),
                                const SizedBox(height: 10),
                                DropdownButtonFormField<String>(
                                  value: role,
                                  isExpanded: true,
                                  decoration: InputDecoration(
                                    labelText: tr('Titre / Rôle'),
                                    border: const OutlineInputBorder(),
                                    contentPadding: const EdgeInsets.symmetric(
                                      horizontal: 12,
                                      vertical: 10,
                                    ),
                                  ),
                                  items: [
                                    for (final r in rolesIntervenant)
                                      DropdownMenuItem(
                                        value: r,
                                        child: Text(r),
                                      ),
                                  ],
                                  onChanged: (v) => setEtat(
                                    () => role = v ?? rolesIntervenant.first,
                                  ),
                                ),
                                const SizedBox(height: 10),
                                Text(
                                  tr('Couleur du badge'),
                                  style: TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w700,
                                    color: CouleursTheme.encre(context),
                                  ),
                                ),
                                const SizedBox(height: 6),
                                Row(
                                  children: [
                                    for (final c in couleursBadgeIntervenant)
                                      Padding(
                                        padding: const EdgeInsets.only(
                                          right: 8,
                                        ),
                                        child: Tooltip(
                                          message: c.libelle,
                                          child: InkWell(
                                            onTap: () => setEtat(
                                              () => couleur = c.cle,
                                            ),
                                            customBorder: const CircleBorder(),
                                            child: Container(
                                              width: 28,
                                              height: 28,
                                              decoration: BoxDecoration(
                                                shape: BoxShape.circle,
                                                color: c.couleur,
                                                border: Border.all(
                                                  color: couleur == c.cle
                                                      ? (sombre
                                                          ? CouleursCamp.or
                                                          : CouleursCamp
                                                              .bleuNuit)
                                                      : CouleursTheme.ligne(
                                                          context),
                                                  width:
                                                      couleur == c.cle ? 2 : 1,
                                                ),
                                              ),
                                              child: couleur == c.cle
                                                  ? Icon(
                                                      Icons.check,
                                                      size: 16,
                                                      color: c.avatarTexte,
                                                    )
                                                  : null,
                                            ),
                                          ),
                                        ),
                                      ),
                                  ],
                                ),
                                if (erreur != null) ...[
                                  const SizedBox(height: 8),
                                  Text(
                                    erreur!,
                                    style: const TextStyle(
                                      fontSize: 12,
                                      fontWeight: FontWeight.w700,
                                      color: Color(0xFFE11D48),
                                    ),
                                  ),
                                ],
                                const SizedBox(height: 12),
                                Align(
                                  alignment: Alignment.centerRight,
                                  child: FilledButton(
                                    onPressed: soumettre,
                                    style: FilledButton.styleFrom(
                                      backgroundColor: CouleursCamp.or,
                                      foregroundColor: CouleursCamp.bleuNuit,
                                    ),
                                    child: Text(
                                      enModification == null
                                          ? tr('+ Ajouter au programme')
                                          : tr('Enregistrer les modifications'),
                                    ),
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 16),
                          Text(
                            '${tr('Intervenants enregistrés')} (${_intervenants.length})',
                            style: TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w800,
                              letterSpacing: 0.5,
                              color: CouleursTheme.doux(context),
                            ),
                          ),
                          const SizedBox(height: 8),
                          if (_intervenants.isEmpty)
                            Padding(
                              padding: const EdgeInsets.symmetric(
                                vertical: 16,
                              ),
                              child: Center(
                                child: Text(
                                  tr('Aucun intervenant enregistré pour le moment.'),
                                  style: TextStyle(
                                    fontSize: 13,
                                    color: CouleursTheme.doux(context),
                                  ),
                                ),
                              ),
                            )
                          else
                            for (final sp in _intervenants)
                              Padding(
                                padding: const EdgeInsets.only(bottom: 8),
                                child: _ligneIntervenant(
                                  context,
                                  sp,
                                  onModifier: () => modifier(sp),
                                  onSupprimer: () => supprimer(sp),
                                ),
                              ),
                          const SizedBox(height: 4),
                          Align(
                            alignment: Alignment.centerRight,
                            child: TextButton(
                              onPressed: () => Navigator.of(context).pop(),
                              child: Text(tr('Fermer')),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
    _libererControleur(nomControleur);
  }

  Widget _ligneIntervenant(
    BuildContext context,
    IntervenantCamp sp, {
    required void Function() onModifier,
    required void Function() onSupprimer,
  }) {
    final couleur = couleurBadgeDe(sp.couleur);
    final couleurs = couleursPastilleBadge(context, sp.couleur);
    final compte = _compterCreneaux(sp.id);
    final sombre = CouleursTheme.estSombre(context);
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: sombre ? CouleursCamp.fondSombre : CouleursCamp.fondClair,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              CircleAvatar(
                radius: 18,
                backgroundColor: couleur.avatarFond,
                foregroundColor: couleur.avatarTexte,
                child: Text(
                  initialesIntervenant(sp.nom),
                  style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  sp.nom,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Container(
                padding: const EdgeInsets.symmetric(
                  horizontal: 6,
                  vertical: 2,
                ),
                decoration: BoxDecoration(
                  color: couleurs.fond,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(
                    color: couleur.couleur.withValues(alpha: 0.4),
                  ),
                ),
                child: Text(
                  sp.role,
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.w700,
                    color: couleurs.texte,
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Flexible(
                child: Text(
                  '$compte ${compte <= 1 ? tr('séance') : tr('séances')}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 11,
                    color: CouleursTheme.doux(context),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Row(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              TextButton(
                onPressed: onModifier,
                style: TextButton.styleFrom(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 4,
                  ),
                  tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                ),
                child: Text(tr('Modifier')),
              ),
              TextButton(
                onPressed: onSupprimer,
                style: TextButton.styleFrom(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 4,
                  ),
                  tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                ),
                child: Text(
                  tr('Supprimer'),
                  style: const TextStyle(color: Color(0xFFE11D48)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Lecture du programme, pour un campeur inscrit ou son
/// parent. Lot 6, 11 déc. 2026 : le même tableau par jour
/// sert dans l'onglet Programme du détail du camp et dans la
/// page plein écran. Le serveur garde l'accès, campeur
/// inscrit, parent validé ou administrateur. Un membre non
/// inscrit reçoit le refus du serveur, jamais le tableau.
/// L'édition par la structure reste PageChronogrammeAdmin,
/// inchangée.
class ProgrammeCampLecture extends StatefulWidget {
  const ProgrammeCampLecture({
    super.key,
    required this.evenementId,
    this.chargerProgramme,
  });
  final String evenementId;

  /// Chargement injectable pour les tests. Par défaut, la
  /// lecture serveur du chronogramme.
  final Future<Map<String, dynamic>> Function(String evenementId)?
      chargerProgramme;

  @override
  State<ProgrammeCampLecture> createState() => _ProgrammeCampLectureState();
}

class _ProgrammeCampLectureState extends State<ProgrammeCampLecture> {
  var _charge = false;
  String? _erreur;
  var _entrees = <EntreeChronogramme>[];
  var _intervenants = <IntervenantCamp>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final charger = widget.chargerProgramme ?? api.fetchChronogramme;
      final data = await charger(widget.evenementId);
      final lignes = data['entrees'];
      final intervenants = data['intervenants'];
      if (!mounted) return;
      setState(() {
        _entrees = [
          if (lignes is List)
            for (final l in lignes)
              if (l is Map<String, dynamic>) EntreeChronogramme.depuisJson(l),
        ];
        _intervenants = [
          if (intervenants is List)
            for (final l in intervenants)
              if (l is Map<String, dynamic>) IntervenantCamp.depuisJson(l),
        ];
        _charge = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _charge = true;
        _erreur = e is ApiException ? e.message : tr('Programme indisponible.');
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) return const Center(child: CircularProgressIndicator());
    if (_erreur != null) {
      return Padding(
        padding: const EdgeInsets.all(16),
        child: Text(
          _erreur!,
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
      );
    }
    if (_entrees.isEmpty) {
      return Padding(
        padding: const EdgeInsets.all(16),
        child: Text(tr('Aucun programme pour ce camp.')),
      );
    }
    return TableauChronogramme(
      entrees: _entrees,
      intervenants: _intervenants,
    );
  }
}

/// Page plein écran du programme, même lecture que l'onglet
/// Programme du détail du camp.
class PageChronogrammeLecture extends StatelessWidget {
  const PageChronogrammeLecture({
    super.key,
    required this.evenementId,
    required this.titre,
  });
  final String evenementId;
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text('Programme · $titre'),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
      ),
      body: ProgrammeCampLecture(evenementId: evenementId),
    );
  }
}

/// Aperçu du modèle officiel, correction de suivi 27 nov.
/// 2026 : le chronogramme officiel du camp, semaine type
/// dimanche à samedi, 14 plages, 76 créneaux, 5 h à 23 h.
/// Copie d'affichage du document officiel d'Axel, alignée
/// avec MODELE_CHRONOGRAMME côté serveur, qui fait foi à
/// l'application. Les signataires du document ne sont pas
/// des créneaux, ils ne figurent pas ici.
List<(String, String, String)> get _apercuModeleChronogramme => [
      ('05:00 – 05:30', tr('Réveil matinal'), 'lun. – ven.'),
      ('05:30 – 06:30', tr('Dans sa présence'), 'lun. – ven.'),
      ('06:30 – 07:30', tr('Ménage + toilette'), 'lun. – ven.'),
      ('07:30 – 08:00', tr('Petit-déjeuner'), 'lun. – ven.'),
      ('08:00 – 10:30', tr('Enseignement 1, 3, 5, 7, 9'), 'lun. – ven.'),
      (
        '10:30 – 12:15',
        tr('Atelier 1 à 4, Évangélisation, Journée sportive'),
        'lun. – sam.',
      ),
      ('12:15 – 12:30', tr('À cœur ouvert, Repas'), 'lun. – ven.'),
      ('12:30 – 14:00', tr('Repos'), 'lun. – ven.'),
      (
        '14:00 – 16:00',
        tr('Rassemblement, Enseignement 2, 4, 6, 8, Sortie'),
        'dim. – ven.',
      ),
      (
        '16:00 – 17:00',
        tr('Départ, Éco-Évangile, Évangélisation, Jeux biblique'),
        'dim. – ven.',
      ),
      ('17:00 – 18:00', tr('Toilette, Rupture + toilette'), 'dim. – ven.'),
      ('18:00 – 19:30', tr('Réfectoire'), tr('tous les jours')),
      (
        '19:45 – 22:45',
        tr('Culte d’ouverture, Soirée d’édification, Mise en place pour la veillée'),
        'dim. – ven.',
      ),
      ('22:50 – 23:00', tr('Extinction des lumières'), 'lun. – jeu.'),
    ];

/// Gestion du programme, pour la structure.
class PageChronogrammeAdmin extends StatefulWidget {
  const PageChronogrammeAdmin({
    super.key,
    required this.service,
    required this.evenementId,
    required this.nomCamp,
  });
  final ServiceT18 service;
  final String evenementId;
  final String nomCamp;

  @override
  State<PageChronogrammeAdmin> createState() => _PageChronogrammeAdminState();
}

class _PageChronogrammeAdminState extends State<PageChronogrammeAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerChronogramme(widget.evenementId);
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _appliquerModele() async {
    final debut = widget.service.chronogrammeDebut ?? '';
    final dimanche = TextEditingController(
      text: debut.isNotEmpty ? _dimancheSemaine(debut) : '',
    );
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Appliquer le modèle')),
        content: SizedBox(
          width: double.maxFinite,
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Chronogramme officiel, semaine type dimanche à samedi'),
                  style: TextStyle(fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('76 créneaux, 5 h à 23 h.'),
                  style: TextStyle(
                      color: CouleursTheme.doux(context), fontSize: 13),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  height: 220,
                  child: ListView(
                    shrinkWrap: true,
                    children: [
                      for (final (heures, titre, jours)
                          in _apercuModeleChronogramme)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              SizedBox(
                                width: 96,
                                child: Text(
                                  heures,
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w700,
                                    fontSize: 12,
                                  ),
                                ),
                              ),
                              Expanded(
                                child: Text(
                                  '$titre · $jours',
                                  style: const TextStyle(fontSize: 12),
                                ),
                              ),
                            ],
                          ),
                        ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: dimanche,
                  decoration: InputDecoration(
                    labelText: tr('Dimanche de la semaine'),
                    hintText: tr('AAAA-MM-JJ'),
                    border: OutlineInputBorder(),
                  ),
                ),
              ],
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Appliquer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final valeur = dimanche.text.trim();
    if (!_jourValide(valeur)) {
      if (mounted)
        _dire(context, tr('Dimanche invalide : un jour AAAA-MM-JJ.'));
      return;
    }
    final applique = await widget.service.appliquerModeleChronogramme(
      widget.evenementId,
      valeur,
    );
    if (!mounted) return;
    _dire(
      context,
      applique ? tr('Modèle appliqué.') : tr('Application impossible.'),
    );
    if (applique) setState(() {});
  }

  /// Enregistrement d'une cellule depuis sa modale. Le lieu
  /// de l'entrée existante est gardé : le serveur met le lieu
  /// à null quand il est absent du PUT.
  Future<bool> _enregistrerCellule({
    EntreeChronogramme? existante,
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
    required List<String> intervenantIds,
  }) async {
    final fait = existante == null
        ? await widget.service.creerEntreeChronogramme(
            widget.evenementId,
            jour: jour,
            heureDebut: heureDebut,
            heureFin: heureFin,
            titre: titre,
            lieu: lieu,
            type: type,
          )
        : await widget.service.modifierEntreeChronogramme(
            widget.evenementId,
            existante.id,
            jour: jour,
            heureDebut: heureDebut,
            heureFin: heureFin,
            titre: titre,
            lieu: lieu,
            type: type,
          );
    if (!fait) return false;
    // Assignations après le créneau : une création n'a son
    // identifiant serveur qu'après rechargement du programme.
    var entreeId = existante?.id;
    if (entreeId == null) {
      for (final e in widget.service.chronogramme) {
        if (e.jour == jour &&
            e.heureDebut == heureDebut &&
            e.heureFin == heureFin &&
            e.titre == titre) {
          entreeId = e.id;
          break;
        }
      }
    }
    if (entreeId == null) return false;
    final assigne = await widget.service.assignerIntervenantsCamp(
      widget.evenementId,
      entreeId,
      intervenantIds,
    );
    if (!mounted) return assigne;
    if (assigne) {
      _dire(
        context,
        existante == null ? tr('Créneau ajouté.') : tr('Créneau modifié.'),
      );
      setState(() {});
    }
    return assigne;
  }

  Future<IntervenantCamp?> _creerIntervenant({
    required String nom,
    required String role,
    required String couleur,
  }) async {
    final cree = await widget.service.creerIntervenantCamp(
      widget.evenementId,
      nom: nom,
      role: role,
      couleur: couleur,
    );
    if (cree != null && mounted) setState(() {});
    return cree;
  }

  Future<bool> _modifierIntervenant(IntervenantCamp sp) async {
    final ok = await widget.service.modifierIntervenantCamp(
      widget.evenementId,
      sp.id,
      nom: sp.nom,
      role: sp.role,
      couleur: sp.couleur,
    );
    if (ok && mounted) setState(() {});
    return ok;
  }

  Future<bool> _supprimerIntervenant(IntervenantCamp sp) async {
    final ok = await widget.service.supprimerIntervenantCamp(
      widget.evenementId,
      sp.id,
    );
    if (ok && mounted) setState(() {});
    return ok;
  }

  Future<void> _formulaire({
    EntreeChronogramme? existante,
    String? jour,
    String? heureDebut,
    String? heureFin,
  }) async {
    final jourControleur = TextEditingController(
      text: existante?.jour ??
          jour ??
          widget.service.chronogrammeDebut ??
          DateTime.now().toIso8601String().substring(0, 10),
    );
    final debut = TextEditingController(
      text: existante?.heureDebut ?? heureDebut ?? '05:00',
    );
    final fin = TextEditingController(
      text: existante?.heureFin ?? heureFin ?? '06:00',
    );
    final titre = TextEditingController(text: existante?.titre ?? '');
    final lieu = TextEditingController(text: existante?.lieu ?? '');
    String? type = existante?.type.isNotEmpty == true ? existante!.type : null;
    var retirer = false;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(
            existante == null
                ? tr('Ajouter un créneau')
                : tr('Modifier le créneau'),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: jourControleur,
                  decoration: InputDecoration(
                    labelText: tr('Jour (AAAA-MM-JJ)'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: debut,
                        decoration: InputDecoration(
                          labelText: tr('Début (HH:MM)'),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: TextField(
                        controller: fin,
                        decoration: InputDecoration(
                          labelText: tr('Fin (HH:MM)'),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: titre,
                  decoration: InputDecoration(
                    labelText: tr('Titre'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: lieu,
                  decoration: InputDecoration(
                    labelText: tr('Lieu (facultatif)'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: type,
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Type (facultatif)'),
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Sans type')),
                    ),
                    for (final t in widget.service.chronogrammeTypes)
                      DropdownMenuItem(value: t, child: Text(t)),
                  ],
                  onChanged: (v) => setEtat(() => type = v),
                ),
              ],
            ),
          ),
          actions: [
            if (existante != null)
              TextButton(
                onPressed: () {
                  retirer = true;
                  Navigator.of(context).pop(false);
                },
                child: Text(tr('Retirer')),
              ),
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child:
                  Text(existante == null ? tr('Ajouter') : tr('Enregistrer')),
            ),
          ],
        ),
      ),
    );
    if (retirer) {
      if (existante != null) await _supprimer(existante);
      return;
    }
    if (ok != true) return;
    final jourValeur = jourControleur.text.trim();
    final debutValeur = debut.text.trim();
    final finValeur = fin.text.trim();
    if (!_jourValide(jourValeur)) {
      if (mounted) _dire(context, tr('Jour invalide : un jour AAAA-MM-JJ.'));
      return;
    }
    if (!_heureValide(debutValeur) || !_heureValide(finValeur)) {
      if (mounted) _dire(context, tr('Heures invalides : des heures HH:MM.'));
      return;
    }
    if (debutValeur.compareTo(finValeur) >= 0) {
      if (mounted) _dire(context, tr('La fin doit être après le début.'));
      return;
    }
    if (titre.text.trim().isEmpty) {
      if (mounted) _dire(context, tr('Le titre est obligatoire.'));
      return;
    }
    final fait = existante == null
        ? await widget.service.creerEntreeChronogramme(
            widget.evenementId,
            jour: jourValeur,
            heureDebut: debutValeur,
            heureFin: finValeur,
            titre: titre.text.trim(),
            lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
            type: type,
          )
        : await widget.service.modifierEntreeChronogramme(
            widget.evenementId,
            existante.id,
            jour: jourValeur,
            heureDebut: debutValeur,
            heureFin: finValeur,
            titre: titre.text.trim(),
            lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
            type: type,
          );
    if (!mounted) return;
    _dire(
      context,
      fait
          ? existante == null
              ? tr('Créneau ajouté.')
              : tr('Créneau modifié.')
          : tr('Enregistrement impossible.'),
    );
    if (fait) setState(() {});
  }

  Future<void> _supprimer(EntreeChronogramme e) async {
    final ok = await _confirmer(
      context,
      tr('Retirer ce créneau'),
      '« ${e.titre} » (${e.plage}) ne sera plus au programme.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerEntreeChronogramme(
      widget.evenementId,
      e.id,
    );
    if (!mounted) return;
    _dire(
      context,
      supprime ? tr('Créneau retiré.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text('Programme · ${widget.nomCamp}'),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
      ),
      body: !_charge
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
                  child: Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _appliquerModele,
                          child: Text(tr('Appliquer le modèle')),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: FilledButton(
                          onPressed: () => _formulaire(),
                          child: Text(tr('Ajouter un créneau')),
                        ),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: service.chronogramme.isEmpty
                      ? Center(
                          child: Text(tr('Aucun créneau pour ce camp.')),
                        )
                      : TableauChronogramme(
                          entrees: service.chronogramme,
                          intervenants: service.intervenantsCamp,
                          surEnregistrerCellule: _enregistrerCellule,
                          surRetrait: _supprimer,
                          surCreerIntervenant: _creerIntervenant,
                          surModifierIntervenant: _modifierIntervenant,
                          surSupprimerIntervenant: _supprimerIntervenant,
                        ),
                ),
              ],
            ),
    );
  }
}
