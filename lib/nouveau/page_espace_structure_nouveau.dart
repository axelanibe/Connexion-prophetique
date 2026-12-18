// Nouvel Espace structure, maquette validée, 5 déc. 2026.
// Tableau de Bord en première vue. Refonte smart
// 17 déc. 2026, maquette refonte-smart-maquette validée :
// six onglets réels en trois groupes courts, Piloter
// (Tableau de Bord, Bureau, Finances), Accueil et
// validation (Scolarité, Cours), Publier (Média).
// Aucun onglet retiré, aucun doublon, aucune porte morte.
// Carte blanche, bleu e-System #0B5ED7 en accent.
// Données du serveur seulement, aucun contenu de
// démonstration. Les champs sans donnée réelle restent
// vides ou à confirmer.
// Desktop, 18 déc. 2026 : à partir de 900 px de largeur
// utile, les chiffres du solde s'étalent dans sa carte,
// les cartes passent en grille de deux colonnes et les
// sections se rangent côte à côte. Le téléphone garde
// sa liste inchangée, mêmes fonctions, mêmes données.
import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../api.dart';
import '../design_config.dart';
import '../i18n.dart';
import 'matrice_import.dart';
import 'modeles_compta.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'page_espace_admin.dart';
import 'panneau_structure_media.dart';
import 'panneau_validation_cours.dart';
import 'page_cellules.dart';
import 'page_etablissements.dart';
import 'palette.dart';
import 'service_compta.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'service_t9.dart';
import 'smart.dart' show RetourEcrit;

/// Bleu e-System, refonte smart, accent seulement.
const _bleuSmart = Color(0xFF0B5ED7);

/// Palette de l'Espace structure, alignée sur
/// l'application, lot F, 11 déc. 2026, maquette
/// espace-structure-quiz-affiche-camp validée. Règle
/// 60-30-10 : blanc pur en clair, bleu nuit en sombre,
/// cartes bordées neutres, or en accent seulement.
abstract final class PaletteEspaceStructure {
  static const bleuNuit = PaletteNouvelle.bleuNuit;
  static const bronze = PaletteNouvelle.orFonce;
  static const or = PaletteNouvelle.or;
  static const creme = PaletteNouvelle.grisBleu;
  static const fond = PaletteNouvelle.papier;
  static const ligne = Color(0xFFDCE2E9);
  static const encre = PaletteNouvelle.bleuNuit;
  static const doux = Color(0xFF54626F);

  /// Fond de l'écran interne : blanc pur en clair, bleu
  /// nuit en sombre.
  static Color fondEcran(BuildContext context) =>
      CouleursTheme.estSombre(context)
          ? PaletteNouvelle.bleuNuit
          : PaletteNouvelle.papier;
}

/// Origines de la ventilation des entrées.
const _originesFinances = ['Cotisation', 'Offrande', 'Don', 'Autre'];

/// Catégorie du module Comptabilité pour une origine, en entrée.
String _categorieRecette(String origine) {
  switch (origine) {
    case 'Cotisation':
      return 'Cotisations';
    case 'Offrande':
      return 'Offrandes';
    case 'Don':
      return 'Dons';
    default:
      return 'Autres revenus';
  }
}

/// Libellé d'une catégorie du journal des opérations.
String _libelleCategorie(String categorie) {
  switch (categorie) {
    case 'cotisation':
    case 'cotisation_enregistree':
      return 'Cotisation';
    case 'offrande':
      return 'Offrande';
    case 'don':
      return 'Don';
    case 'depense':
      return 'Dépense';
    case 'achat':
      return 'Achat';
    case 'carte':
      return 'Carte';
    case 'camp':
      return 'Camp';
    default:
      return categorie;
  }
}

/// Initiales d'un nom, pour le cercle du Bureau.
String _initiales(String nom) {
  final parties = nom.trim().split(RegExp(r'\s+'));
  if (parties.isEmpty) return '?';
  if (parties.length == 1) return parties.first.characters.first.toUpperCase();
  return (parties.first.characters.first + parties.last.characters.first)
      .toUpperCase();
}

/// Une date AAAA-MM-JJ en JJ/MM/AAAA, texte tel quel sinon.
String _dateJJMMAAAA(String date) {
  final parties = date.split('-');
  if (parties.length != 3) return date;
  return '${parties[2]}/${parties[1]}/${parties[0]}';
}

/// Une date du jour en AAAA-MM-JJ.
String _dateAujourdhui() {
  final m = DateTime.now();
  final mois = m.month.toString().padLeft(2, '0');
  final jour = m.day.toString().padLeft(2, '0');
  return '${m.year}-$mois-$jour';
}

/// Grille desktop de deux colonnes. Une carte seule
/// garde sa demi-largeur, elle ne s'étire pas sur tout
/// l'écran. [etirer] égalise la hauteur par rangée pour
/// les cartes simples, jamais pour les panneaux dont
/// la hauteur intrinsèque n'est pas garantie.
Widget _grilleDeuxColonnes(List<Widget> cartes, {bool etirer = false}) {
  return Column(
    children: [
      for (var i = 0; i < cartes.length; i += 2) ...[
        if (i > 0) const SizedBox(height: 12),
        Builder(
          builder: (context) {
            final rangee = Row(
              crossAxisAlignment: etirer
                  ? CrossAxisAlignment.stretch
                  : CrossAxisAlignment.start,
              children: [
                Expanded(child: cartes[i]),
                const SizedBox(width: 12),
                Expanded(
                  child: i + 1 < cartes.length
                      ? cartes[i + 1]
                      : const SizedBox.shrink(),
                ),
              ],
            );
            return etirer ? IntrinsicHeight(child: rangee) : rangee;
          },
        ),
      ],
    ],
  );
}

/// Un bureau : un nom, ses membres venus du serveur.
class _GroupeBureau {
  const _GroupeBureau(this.nom, this.membres);
  final String nom;
  final List<MembreBureau> membres;
}

class PageEspaceStructureNouveau extends StatefulWidget {
  const PageEspaceStructureNouveau({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.poussee = false,
    this.serviceCompta,
  });
  final ServiceT9 service;

  /// Service T14, fiche membre côté Bureau. Sans lui, la
  /// section Membres n'apparaît pas.
  final ServiceT14? serviceT14;
  final ServiceT18? serviceT18;
  final VoidCallback? onOuvrirCamps;

  /// Vrai quand la page est poussée depuis la page Structure :
  /// une AppBar avec flèche retour s'affiche alors.
  final bool poussee;

  /// Service Comptabilité, pour la nouvelle opération.
  final ServiceCompta? serviceCompta;

  @override
  State<PageEspaceStructureNouveau> createState() =>
      _PageEspaceStructureNouveauState();
}

class _PageEspaceStructureNouveauState
    extends State<PageEspaceStructureNouveau> {
  var _charge = false;
  var _onglet = 0;
  final _defilement = ScrollController();

  // Bureau.
  final _rechercheBureau = TextEditingController();
  var _filtreBureau = '';
  _GroupeBureau? _bureauOuvert;

  // Finances.
  var _operationOuverte = false;
  var _estEntree = true;
  var _origine = 'Cotisation';
  final _montant = TextEditingController();
  final _libelle = TextEditingController();
  var _libelleManuel = false;
  var _envoiOperation = false;
  var _comptes = <ComptaCompte>[];
  String? _compteId;
  List<int>? _justificatifOctets;
  String? _justificatifNom;

  // Scolarité.
  final _rechercheScolarite = TextEditingController();
  var _filtreScolarite = '';
  var _trimestre = 0;

  // Matrice.
  var _matriceOuverte = false;
  var _matriceEtape = 1;
  final _matriceCollee = TextEditingController();
  MatriceLue? _matrice;
  String? _fichierMatrice;
  final _libellesChoisis = <String, String>{};
  var _niveau = '6ème';
  String? _serie;
  var _trimestreMatrice = 0;
  ExtractionMatrice? _extraction;
  final _coches = <String>{};
  var _enregistres = 0;

  ServiceCompta get _serviceCompta =>
      widget.serviceCompta ?? ServiceComptaReel();

  @override
  void initState() {
    super.initState();
    _libelle.text = libelleOperationSuggere(
      estEntree: true,
      origine: _origine,
      maintenant: DateTime.now(),
    );
    _charger();
  }

  @override
  void dispose() {
    _defilement.dispose();
    _rechercheBureau.dispose();
    _rechercheScolarite.dispose();
    _montant.dispose();
    _libelle.dispose();
    _matriceCollee.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerEspaceStructure();
    final serviceT18 = widget.serviceT18;
    if (serviceT18 != null) {
      await serviceT18.chargerTableauDeBord();
      await serviceT18.chargerBureau();
      await serviceT18.chargerEtablissements();
      await serviceT18.chargerSuivisScolaires();
      await serviceT18.chargerMembresAdmin();
    }
    try {
      _comptes = await _serviceCompta.comptes();
      if (_compteId == null && _comptes.isNotEmpty) {
        _compteId = _comptes.first.id;
      }
    } catch (_) {}
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _rechargerFinances() async {
    await widget.serviceT18?.chargerTableauDeBord();
    if (mounted) setState(() {});
  }

  void _message(String texte) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(SnackBar(content: Text(tr(texte))));
  }

  void _allerOnglet(int onglet) {
    setState(() {
      _onglet = onglet;
      _bureauOuvert = null;
    });
    _defilement.jumpTo(0);
  }

  // ---------------------------------------------------------------
  // Bureau
  // ---------------------------------------------------------------

  // ---------------------------------------------------------------
  // Bureau
  // ---------------------------------------------------------------

  /// Bureaux regroupés par établissement, depuis le serveur
  /// seulement. Les cinq premiers sont ceux de la maquette,
  /// dans son ordre. Un établissement du serveur qui n'y
  /// figure pas suit, avec ses membres. Aucun membre
  /// inventé, aucun compteur en dur : le compteur d'un
  /// bureau est le nombre de membres que le serveur
  /// renvoie pour lui.
  List<_GroupeBureau> get _groupesBureau {
    final serviceT18 = widget.serviceT18;
    final tous = serviceT18?.bureau ?? const <MembreBureau>[];
    const base = [
      'Structure',
      'Bureau national',
      'Céleste',
      'ISPAM',
      'La Silhouette',
    ];
    final parNom = <String, List<MembreBureau>>{
      for (final nom in base) nom: [],
    };
    final ordre = [...base];
    String cle(String etab) {
      for (final nom in base) {
        if (nom.toLowerCase() == etab.toLowerCase()) return nom;
      }
      for (final e in serviceT18?.etablissements ?? const []) {
        if (e.nom.trim().toLowerCase() == etab.toLowerCase()) {
          return e.nom.trim();
        }
      }
      return etab;
    }

    for (final membre in tous) {
      final etab = membre.etablissement.trim();
      final nom = etab.isEmpty ? 'Structure' : cle(etab);
      parNom.putIfAbsent(nom, () {
        ordre.add(nom);
        return [];
      });
      parNom[nom]!.add(membre);
    }
    return [for (final nom in ordre) _GroupeBureau(nom, parNom[nom]!)];
  }

  /// Membres du bureau ouvert, filtrés par la recherche.
  List<MembreBureau> get _membresVisibles {
    final ouvert = _bureauOuvert;
    if (ouvert == null) return const [];
    final saisie = _filtreBureau.trim().toLowerCase();
    if (saisie.isEmpty) return ouvert.membres;
    return ouvert.membres
        .where(
          (m) =>
              m.nom.toLowerCase().contains(saisie) ||
              m.fonction.toLowerCase().contains(saisie),
        )
        .toList();
  }

  /// Identifiant serveur d'un groupe, null pour la Structure,
  /// null aussi quand le groupe n'a pas d'établissement côté
  /// serveur : il ne peut alors pas être déplacé par
  /// identifiant, ni recevoir un membre par identifiant.
  String? _idEtablissement(String nomGroupe) {
    if (nomGroupe == 'Structure') return null;
    for (final e in widget.serviceT18?.etablissements ?? const []) {
      if (e.nom.trim().toLowerCase() == nomGroupe.toLowerCase()) return e.id;
    }
    return null;
  }

  bool _groupeAdressable(String nomGroupe) {
    if (nomGroupe == 'Structure') return true;
    return _idEtablissement(nomGroupe) != null;
  }

  void _ouvrirBureau(_GroupeBureau groupe) {
    // Le groupe complet, pas la copie filtrée par la
    // recherche : le détail montre tous ses membres.
    final complet = _groupesBureau.firstWhere(
      (g) => g.nom == groupe.nom,
      orElse: () => groupe,
    );
    _rechercheBureau.clear();
    setState(() {
      _filtreBureau = '';
      _bureauOuvert = complet;
    });
    _defilement.jumpTo(0);
  }

  void _fermerBureau() {
    setState(() => _bureauOuvert = null);
  }

  /// Fiche d'un membre, centrée verticalement. Fonction,
  /// téléphone avec Appeler quand le serveur le renvoie,
  /// moyenne du trimestre 2 quand le membre a un suivi
  /// scolaire avec cette moyenne, rien sinon.
  Future<void> _ficheMembre(MembreBureau membre) async {
    final contact = membre.contact.trim();
    SuiviScolaire? suivi;
    for (final s in widget.serviceT18?.suivisScolaires ?? const []) {
      if (s.membreNom.trim().toLowerCase() == membre.nom.trim().toLowerCase()) {
        suivi = s;
        break;
      }
    }
    final moyenneT2 = suivi?.moyenneT2;
    await showDialog<void>(
      context: context,
      builder: (context) => Dialog(
        insetPadding: const EdgeInsets.symmetric(horizontal: 24),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
        ),
        child: Padding(
          padding: const EdgeInsets.all(18),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    width: 56,
                    height: 56,
                    decoration: const BoxDecoration(
                      shape: BoxShape.circle,
                      color: PaletteEspaceStructure.bleuNuit,
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      _initiales(membre.nom),
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 17,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          membre.nom,
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                        if (membre.fonction.trim().isNotEmpty)
                          Text(
                            membre.fonction.trim().toUpperCase(),
                            style: TextStyle(
                              fontSize: 12,
                              color: CouleursTheme.doux(context),
                            ),
                          ),
                      ],
                    ),
                  ),
                ],
              ),
              if (contact.isNotEmpty) ...[
                const SizedBox(height: 14),
                const Divider(height: 1),
                const SizedBox(height: 12),
                Text(
                  tr('Téléphone'),
                  style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: PaletteEspaceStructure.bronze,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  contact,
                  style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: () => launchUrl(
                      Uri.parse('tel:${contact.replaceAll(' ', '')}'),
                    ),
                    style: FilledButton.styleFrom(
                      backgroundColor: PaletteEspaceStructure.bleuNuit,
                      foregroundColor: Colors.white,
                    ),
                    icon: const Icon(Icons.call, size: 18),
                    label: Text(tr('Appeler')),
                  ),
                ),
              ],
              if (moyenneT2 != null) ...[
                const SizedBox(height: 14),
                const Divider(height: 1),
                const SizedBox(height: 12),
                Text(
                  tr('Moyenne du trimestre · Trimestre 2'),
                  style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: PaletteEspaceStructure.bronze,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  formaterMoyenne(moyenneT2),
                  style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ],
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  onPressed: () => Navigator.of(context).pop(),
                  child: Text(tr('Fermer')),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _ajouterMembre({String? etablissementInitial}) async {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    final nom = TextEditingController();
    final fonction = TextEditingController();
    final contact = TextEditingController();
    var contactPublic = false;
    String? etablissementId = etablissementInitial;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Ajouter un membre')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: nom,
                  decoration: InputDecoration(labelText: tr('Nom')),
                ),
                TextField(
                  controller: fonction,
                  decoration: InputDecoration(labelText: tr('Fonction')),
                ),
                TextField(
                  controller: contact,
                  decoration: InputDecoration(
                    labelText: tr('Contact (facultatif)'),
                  ),
                ),
                CheckboxListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(tr('Contact affiché au Bureau')),
                  value: contactPublic,
                  onChanged: (v) => setEtat(() => contactPublic = v ?? false),
                ),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  decoration: InputDecoration(
                    labelText: tr('Établissement (facultatif)'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Structure')),
                    ),
                    for (final e in serviceT18.etablissements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) => setEtat(() => etablissementId = v),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Ajouter')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (nom.text.trim().isEmpty || fonction.text.trim().isEmpty) return;
    final ajoute = await serviceT18.ajouterResponsable(
      nom: nom.text.trim(),
      fonction: fonction.text.trim(),
      contact: contact.text.trim().isEmpty ? null : contact.text.trim(),
      contactPublic: contactPublic,
      etablissementId: etablissementId,
    );
    if (!mounted) return;
    _message(ajoute ? 'Membre ajouté.' : 'Ajout impossible.');
    if (ajoute) {
      await serviceT18.chargerBureau();
      if (mounted) setState(() {});
    }
  }

  /// Import de responsables, une ligne par responsable :
  /// nom ; fonction ; établissement ; contact.
  Future<void> _importerBureau() async {
    final serviceT18 = widget.serviceT18;
    final ouvert = _bureauOuvert;
    if (serviceT18 == null || ouvert == null) return;
    final lignes = TextEditingController();
    String? etablissementId = _idEtablissement(ouvert.nom);
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Importer un fichier')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: lignes,
                  maxLines: 8,
                  decoration: const InputDecoration(
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  decoration: InputDecoration(
                    labelText: tr('Établissement (facultatif)'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Structure')),
                    ),
                    for (final e in serviceT18.etablissements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) => setEtat(() => etablissementId = v),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Importer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final importees = <Map<String, dynamic>>[];
    for (final ligne in lignes.text.split('\n')) {
      final champs = ligne
          .split(';')
          .map((c) => c.trim())
          .where((c) => c.isNotEmpty)
          .toList();
      if (champs.length < 2) continue;
      importees.add({
        'nom': champs[0],
        'fonction': champs[1],
        if (champs.length > 2) 'etablissement': champs[2],
        if (champs.length > 3) 'contact': champs[3],
      });
    }
    if (importees.isEmpty) {
      _message('Aucune ligne valable.');
      return;
    }
    final importe = await serviceT18.importerBureau(
      importees,
      etablissementId: etablissementId,
    );
    if (!mounted) return;
    _message(
      importe
          ? '${importees.length} '
              '${importees.length > 1 ? tr('responsables importés.') : tr('responsable importé.')}'
          : 'Import impossible.',
    );
    if (importe) {
      await serviceT18.chargerBureau();
      if (mounted) setState(() {});
    }
  }

  /// Déplacement de tout le bureau d'un établissement, vers
  /// la structure ou un autre établissement. Le bureau ouvert
  /// est présélectionné comme source.
  Future<void> _deplacerBureau() async {
    final serviceT18 = widget.serviceT18;
    final ouvert = _bureauOuvert;
    if (serviceT18 == null || ouvert == null) return;
    final groupes = _groupesBureau;
    String? source = ouvert.nom;
    String? destination;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Déplacer ce bureau')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                tr("Le déplacement porte sur tout le bureau d'un établissement, vers la structure ou un autre établissement."),
                style: const TextStyle(
                  color: PaletteEspaceStructure.doux,
                  fontSize: 13,
                ),
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String?>(
                value: source,
                decoration: InputDecoration(
                  labelText: tr('Bureau à déplacer'),
                  border: const OutlineInputBorder(),
                ),
                items: [
                  for (final g in groupes)
                    DropdownMenuItem(value: g.nom, child: Text(g.nom)),
                ],
                onChanged: (v) => setEtat(() => source = v),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: destination,
                decoration: InputDecoration(
                  labelText: tr('Destination'),
                  border: const OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Choisir')),
                  ),
                  for (final g in groupes)
                    DropdownMenuItem(value: g.nom, child: Text(g.nom)),
                ],
                onChanged: (v) => setEtat(() => destination = v),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Déplacer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (source == null || destination == null || source == destination) {
      _message(tr('Choisissez une destination différente.'));
      return;
    }
    if (!_groupeAdressable(source!) || !_groupeAdressable(destination!)) {
      _message(tr('Déplacement impossible pour ce bureau.'));
      return;
    }
    final deplace = await serviceT18.deplacerBureau(
      sourceEtablissementId: _idEtablissement(source!),
      destinationEtablissementId: _idEtablissement(destination!),
    );
    if (!mounted) return;
    _message(deplace ? 'Bureau déplacé.' : 'Déplacement impossible.');
    if (deplace) {
      await serviceT18.chargerBureau();
      if (mounted) setState(() => _bureauOuvert = null);
    }
  }

  /// Nouvel établissement, puis son premier responsable.
  /// Le nom est affiché en majuscules comme le serveur.
  Future<void> _creerEtablissement() async {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    final nom = TextEditingController();
    final description = TextEditingController();
    var erreurNom = false;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Nouvel établissement')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TextField(
                  controller: nom,
                  maxLength: 120,
                  textCapitalization: TextCapitalization.characters,
                  decoration: InputDecoration(
                    labelText: tr("Nom de l'établissement"),
                  ),
                ),
                if (erreurNom)
                  Text(
                    tr('Le nom est obligatoire.'),
                    style: const TextStyle(
                      color: Color(0xFFA63A2E),
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                TextField(
                  controller: description,
                  maxLength: 5000,
                  maxLines: 3,
                  decoration: InputDecoration(
                    labelText: tr('Description'),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () {
                if (nom.text.trim().isEmpty) {
                  setEtat(() => erreurNom = true);
                  return;
                }
                Navigator.of(context).pop(true);
              },
              child: Text(tr('Créer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final nomCree = nom.text.trim();
    final cree = await serviceT18.creerEtablissement(
      nomCree,
      description:
          description.text.trim().isEmpty ? null : description.text.trim(),
    );
    if (!mounted) return;
    if (!cree) {
      _message(tr('Création impossible.'));
      return;
    }
    await serviceT18.chargerEtablissements();
    String? nouvelId;
    for (final e in serviceT18.etablissements) {
      if (e.nom.trim().toLowerCase() == nomCree.toLowerCase()) {
        nouvelId = e.id;
        break;
      }
    }
    if (mounted) setState(() {});
    if (nouvelId == null) {
      _message(tr('Établissement créé.'));
      return;
    }
    await _ajouterResponsableNouvel(nouvelId);
  }

  /// Premier responsable d'un établissement tout juste
  /// créé, champs nom, fonction, contact facultatif.
  Future<void> _ajouterResponsableNouvel(String etablissementId) async {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    final nom = TextEditingController();
    final fonction = TextEditingController();
    final contact = TextEditingController();
    var erreurNom = false;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Ajouter un responsable')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TextField(
                  controller: nom,
                  maxLength: 120,
                  decoration: InputDecoration(labelText: tr('Nom')),
                ),
                if (erreurNom)
                  Text(
                    tr('Le nom est obligatoire.'),
                    style: const TextStyle(
                      color: Color(0xFFA63A2E),
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                TextField(
                  controller: fonction,
                  maxLength: 120,
                  decoration: InputDecoration(labelText: tr('Fonction')),
                ),
                TextField(
                  controller: contact,
                  maxLength: 120,
                  decoration: InputDecoration(
                    labelText: tr('Contact (facultatif)'),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () {
                if (nom.text.trim().isEmpty) {
                  setEtat(() => erreurNom = true);
                  return;
                }
                Navigator.of(context).pop(true);
              },
              child: Text(tr('Enregistrer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (fonction.text.trim().isEmpty) {
      _message(tr('Nom et fonction obligatoires.'));
      return;
    }
    final ajoute = await serviceT18.ajouterResponsable(
      nom: nom.text.trim(),
      fonction: fonction.text.trim(),
      contact: contact.text.trim().isEmpty ? null : contact.text.trim(),
      etablissementId: etablissementId,
    );
    if (!mounted) return;
    _message(ajoute ? 'Responsable ajouté.' : 'Ajout impossible.');
    if (ajoute) {
      await serviceT18.chargerBureau();
      if (mounted) setState(() {});
    }
  }

  // ---------------------------------------------------------------
  // Finances
  // ---------------------------------------------------------------

  ComptabiliteAdmin? get _compta => widget.serviceT18?.comptabilite;

  int _montantTotal(String cle) => (_compta?.totaux[cle] as num?)?.toInt() ?? 0;

  int _ventilation(String origine) {
    final par = <String, int>{};
    for (final (categorie, total)
        in _compta?.parCategorie ?? const <(String, int)>[]) {
      par[categorie] = total;
    }
    switch (origine) {
      case 'Cotisation':
        return (par['cotisation'] ?? 0) + (par['cotisation_enregistree'] ?? 0);
      case 'Offrande':
        return par['offrande'] ?? 0;
      case 'Don':
        return par['don'] ?? 0;
      default:
        return (par['achat'] ?? 0) +
            (par['carte'] ?? 0) +
            (par['camp'] ?? 0) +
            (par['autre'] ?? 0);
    }
  }

  /// Lignes du journal des opérations, validées et en attente.
  /// Une dépense créée attend sa validation, elle reste visible
  /// dans le journal avec son statut, sans entrer dans les
  /// totaux. Même tri que le serveur, date puis libellé.
  List<Map<String, dynamic>> _lignesJournal(ComptabiliteAdmin? compta) {
    final lignes = [
      ...?compta?.lignes,
      ...?compta?.brouillonLignes,
    ];
    lignes.sort((a, b) {
      final dateA = (a['date'] ?? '').toString();
      final dateB = (b['date'] ?? '').toString();
      if (dateB != dateA) return dateB.compareTo(dateA);
      return (a['libelle'] ?? '')
          .toString()
          .compareTo((b['libelle'] ?? '').toString());
    });
    return lignes;
  }

  void _suggererLibelle() {
    if (_libelleManuel) return;
    _libelle.text = libelleOperationSuggere(
      estEntree: _estEntree,
      origine: _origine,
      maintenant: DateTime.now(),
    );
  }

  void _choisirType(bool entree) {
    setState(() {
      _estEntree = entree;
      _suggererLibelle();
    });
  }

  void _choisirOrigine(String origine) {
    setState(() {
      _origine = origine;
      _suggererLibelle();
    });
  }

  Future<void> _choisirJustificatif() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: const ['pdf', 'jpg', 'jpeg', 'png', 'webp'],
        withData: true,
      );
      final f = choix?.files.single;
      final octets = f?.bytes;
      if (octets == null || octets.isEmpty) return;
      setState(() {
        _justificatifOctets = octets;
        _justificatifNom = f!.name;
      });
    } catch (_) {
      _message(tr('Choix du fichier impossible.'));
    }
  }

  Future<void> _enregistrerOperation() async {
    final montantSaisi = double.tryParse(
      _montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'),
    );
    if (montantSaisi == null || montantSaisi <= 0) {
      _message('Montant invalide.');
      return;
    }
    if (_libelle.text.trim().isEmpty) {
      _message(tr('Libellé obligatoire.'));
      return;
    }
    if (!_estEntree &&
        (_justificatifOctets == null || _justificatifOctets!.isEmpty)) {
      _message(tr('Justificatif obligatoire pour une dépense.'));
      return;
    }
    if (_compteId == null || _compteId!.isEmpty) {
      _message(tr('Aucun compte. Créez un compte dans Comptabilité.'));
      return;
    }
    setState(() => _envoiOperation = true);
    try {
      if (_estEntree) {
        await _serviceCompta.creerRecette(
          montantMinor: montantMineur(montantSaisi, 'XOF'),
          devise: 'XOF',
          categorie: _categorieRecette(_origine),
          dateOperation: _dateAujourdhui(),
          compteId: _compteId,
          libelle: _libelle.text.trim(),
          justificatifOctets: _justificatifOctets,
          justificatifNom: _justificatifNom,
        );
      } else {
        await _serviceCompta.creerDepense(
          montantMinor: montantMineur(montantSaisi, 'XOF'),
          devise: 'XOF',
          categorie: 'Autres',
          dateOperation: _dateAujourdhui(),
          compteId: _compteId,
          libelle: _libelle.text.trim(),
          justificatifOctets: _justificatifOctets!,
          justificatifNom: _justificatifNom ?? 'justificatif',
        );
      }
      if (!mounted) return;
      _message(
        _estEntree ? 'Recette enregistrée.' : 'Demande envoyée en validation.',
      );
      setState(() {
        _operationOuverte = false;
        _montant.clear();
        _libelleManuel = false;
        _justificatifOctets = null;
        _justificatifNom = null;
        _suggererLibelle();
      });
      await _rechargerFinances();
    } catch (_) {
      if (mounted) _message('Enregistrement impossible.');
    } finally {
      if (mounted) setState(() => _envoiOperation = false);
    }
  }

  // ---------------------------------------------------------------
  // Scolarité
  // ---------------------------------------------------------------

  List<SuiviScolaire> get _suivisVisibles {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return const [];
    final saisie = _filtreScolarite.trim().toLowerCase();
    final tous = serviceT18.suivisScolaires;
    if (saisie.isEmpty) return tous;
    return tous
        .where(
          (s) =>
              s.membreNom.toLowerCase().contains(saisie) ||
              s.matricule.toLowerCase().contains(saisie),
        )
        .toList();
  }

  double? _moyenneTrimestre(SuiviScolaire suivi) {
    switch (_trimestre) {
      case 1:
        return suivi.moyenneT2;
      case 2:
        return suivi.moyenneT3;
      default:
        return suivi.moyenneT1;
    }
  }

  void _ouvrirScolarite() {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageDepartementScolaire(service: serviceT18),
      ),
    );
  }

  Future<void> _ajouterNote() async {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null || serviceT18.suivisScolaires.isEmpty) {
      _message(tr('Aucun élève. Créez un suivi dans Scolarité.'));
      return;
    }
    final matiere = TextEditingController();
    final note = TextEditingController();
    var suiviId = serviceT18.suivisScolaires.first.id;
    var type = 'devoir';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Nouvelle note')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<String>(
                  value: suiviId,
                  decoration: InputDecoration(
                    labelText: tr('Élève'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    for (final s in serviceT18.suivisScolaires)
                      DropdownMenuItem(
                        value: s.id,
                        child: Text(
                          s.classeAffichee.isEmpty
                              ? s.membreNom
                              : '${s.membreNom} (${s.classeAffichee})',
                        ),
                      ),
                  ],
                  onChanged: (v) => setEtat(() => suiviId = v ?? suiviId),
                ),
                TextField(
                  controller: matiere,
                  decoration: InputDecoration(labelText: tr('Matière')),
                ),
                TextField(
                  controller: note,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: InputDecoration(
                    labelText: tr('Note sur 20'),
                  ),
                ),
                DropdownButtonFormField<String>(
                  value: type,
                  decoration: InputDecoration(
                    labelText: tr('Type'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                        value: 'devoir', child: Text(tr('Devoir'))),
                    DropdownMenuItem(
                      value: 'interrogation',
                      child: Text(tr('Interrogation')),
                    ),
                  ],
                  onChanged: (v) => setEtat(() => type = v ?? type),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Enregistrer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final valeur = double.tryParse(
      note.text.trim().replaceAll(',', '.'),
    );
    if (matiere.text.trim().isEmpty ||
        valeur == null ||
        valeur < 0 ||
        valeur > 20) {
      _message('Note invalide.');
      return;
    }
    final enregistree = await serviceT18.enregistrerNoteSuivi(suiviId, {
      'matiere': matiere.text.trim(),
      'type': type,
      'note': valeur,
      'date_note': _dateAujourdhui(),
      'coefficient': 1,
    });
    if (!mounted) return;
    _message(enregistree ? 'Note enregistrée.' : 'Enregistrement impossible.');
  }

  // ---------------------------------------------------------------
  // Matrice
  // ---------------------------------------------------------------

  Future<void> _choisirFichierMatrice() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: const ['csv', 'xlsx', 'xls'],
        withData: true,
      );
      final f = choix?.files.single;
      final octets = f?.bytes;
      if (octets == null || octets.isEmpty) return;
      final nom = f!.name.toLowerCase();
      final matrice = nom.endsWith('.xlsx') || nom.endsWith('.xls')
          ? lireMatriceXlsx(octets)
          : lireMatriceCsv(utf8.decode(octets));
      if (matrice.entetes.isEmpty) {
        _message(tr('Fichier vide ou sans ligne de données.'));
        return;
      }
      setState(() {
        _matrice = matrice;
        _fichierMatrice = f.name;
        _preparerLibelles();
      });
    } catch (_) {
      _message(tr('Lecture du fichier impossible.'));
    }
  }

  void _lireMatriceCollee() {
    if (_matriceCollee.text.trim().isEmpty) {
      _message(tr('Collez la matrice ou choisissez un fichier.'));
      return;
    }
    final matrice = lireMatriceCsv(_matriceCollee.text);
    if (matrice.entetes.isEmpty) {
      _message(tr('Fichier vide ou sans ligne de données.'));
      return;
    }
    setState(() {
      _matrice = matrice;
      _fichierMatrice = null;
      _preparerLibelles();
    });
  }

  void _preparerLibelles() {
    final matrice = _matrice;
    if (matrice == null) return;
    for (final champ in ['nom', 'matiere', 'note', 'coefficient']) {
      _libellesChoisis[champ] = suggererLibelle(matrice.entetes, champ);
    }
    final niveau = suggererNiveau(matrice);
    if (niveau != null) _niveau = niveau;
    _serie = null;
    _extraction = null;
    _coches.clear();
    _enregistres = 0;
  }

  int _colonneMatrice(String champ) {
    final matrice = _matrice;
    if (matrice == null) return -1;
    final libelle = _libellesChoisis[champ];
    if (libelle == null) return -1;
    return matrice.entetes.indexOf(libelle);
  }

  int? _colonneMatricule() {
    final matrice = _matrice;
    if (matrice == null) return null;
    for (var i = 0; i < matrice.entetes.length; i++) {
      if (normaliserMatrice(matrice.entetes[i]) == 'matricule') return i;
    }
    return null;
  }

  void _trierMatrice() {
    final serviceT18 = widget.serviceT18;
    final matrice = _matrice;
    if (serviceT18 == null || matrice == null) return;
    final extraction = extraireEleves(
      matrice: matrice,
      colonneNom: _colonneMatrice('nom'),
      colonneNote: _colonneMatrice('note'),
      colonneCoefficient: _colonneMatrice('coefficient') >= 0
          ? _colonneMatrice('coefficient')
          : null,
      colonneMatricule: _colonneMatricule(),
      membres: [
        for (final m in serviceT18.membresAdmin)
          MembreMatrice(
            id: m.id,
            nom: m.nomComplet,
            matricule: m.matricule,
          ),
      ],
    );
    setState(() {
      _extraction = extraction;
      _coches.clear();
      _enregistres = 0;
      _matriceEtape = 4;
    });
  }

  Future<void> _enregistrerEleves() async {
    final serviceT18 = widget.serviceT18;
    final extraction = _extraction;
    if (serviceT18 == null || extraction == null) return;
    final choisis =
        extraction.eleves.where((e) => _coches.contains(e.membreId)).toList();
    if (choisis.isEmpty) return;
    final classe = classesNiveaux[_niveau] ?? _niveau;
    final annee = anneeScolaireCourante(DateTime.now());
    var enregistres = 0;
    for (final eleve in choisis) {
      final moyenne = _trimestreMatrice == 0
          ? {'moyenne_t1': eleve.moyenne}
          : _trimestreMatrice == 1
              ? {'moyenne_t2': eleve.moyenne}
              : {'moyenne_t3': eleve.moyenne};
      final ok = await serviceT18.creerSuiviScolaire({
        'membre_id': eleve.membreId,
        'classe': classe,
        'serie': serieServeur(_serie),
        'annee_scolaire': annee,
        ...moyenne,
      });
      if (ok) enregistres++;
    }
    if (!mounted) return;
    setState(() {
      _enregistres = enregistres;
      _extraction = ExtractionMatrice(
        eleves: extraction.eleves
            .where((e) => !_coches.contains(e.membreId))
            .toList(),
        lignesIgnorees: extraction.lignesIgnorees,
      );
      _coches.clear();
    });
    _message(
      enregistres == 1
          ? '1 élève enregistré. Les autres ont été ignorés.'
          : '$enregistres élèves enregistrés. Les autres ont été ignorés.',
    );
    await serviceT18.chargerSuivisScolaires();
    if (mounted) setState(() {});
  }

  void _reinitialiserMatrice() {
    setState(() {
      _matrice = null;
      _fichierMatrice = null;
      _matriceCollee.clear();
      _libellesChoisis.clear();
      _extraction = null;
      _coches.clear();
      _enregistres = 0;
      _matriceEtape = 1;
    });
  }

  // ---------------------------------------------------------------
  // Rendu
  // ---------------------------------------------------------------

  @override
  Widget build(BuildContext context) {
    final Widget contenu;
    if (!_charge) {
      contenu = const Center(child: CircularProgressIndicator());
    } else if (!widget.service.accesAdmin) {
      contenu = Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Text(
            tr('Espace structure, réservé aux administrateurs.'),
            textAlign: TextAlign.center,
          ),
        ),
      );
    } else {
      contenu = LayoutBuilder(
        builder: (context, contraintes) {
          final desktop = contraintes.maxWidth >= 900;
          final titre = Text(
            tr('Espace structure'),
            style: TextStyle(
              fontSize: desktop ? 24 : 20,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          );
          final onglets = _PastillesOnglets(
            onglet: _onglet,
            onChoisir: _allerOnglet,
          );
          return ListView(
            controller: _defilement,
            padding: EdgeInsets.fromLTRB(
              16,
              12,
              16,
              24 + MediaQuery.paddingOf(context).bottom,
            ),
            children: [
              if (desktop && !widget.poussee) ...[
                Row(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    titre,
                    const SizedBox(width: 16),
                    Expanded(child: onglets),
                  ],
                ),
                const SizedBox(height: 16),
              ] else ...[
                if (!widget.poussee) ...[
                  titre,
                  const SizedBox(height: 12),
                ],
                onglets,
                const SizedBox(height: 12),
              ],
              if (_onglet == 0) ..._tableauDeBord(desktop),
              if (_onglet == 1) ..._bureau(desktop),
              if (_onglet == 2) ..._finances(desktop),
              if (_onglet == 3) ..._scolarite(desktop),
              // Média Chrétien, 11 déc. 2026 : publication,
              // modération et calendrier côté structure seulement.
              if (_onglet == 4) const PanneauStructureMedia(),
              if (_onglet == 5) const PanneauValidationCours(),
            ],
          );
        },
      );
    }
    final contenuFond = ColoredBox(
      color: PaletteEspaceStructure.fondEcran(context),
      child: contenu,
    );
    if (!widget.poussee) return contenuFond;
    // Un seul retour : la flèche de l'en-tête. Quand un
    // bureau est ouvert, elle referme le détail au lieu de
    // quitter la page. Même chose pour le retour système.
    return PopScope(
      canPop: _bureauOuvert == null,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop && _bureauOuvert != null) {
          setState(() => _bureauOuvert = null);
        }
      },
      child: Scaffold(
        backgroundColor: PaletteEspaceStructure.fondEcran(context),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(
            tr('Espace structure'),
            style: TextStyle(color: CouleursTheme.encre(context)),
          ),
          backgroundColor: PaletteEspaceStructure.fondEcran(context),
          foregroundColor: CouleursTheme.encre(context),
        ),
        body: contenuFond,
      ),
    );
  }

  List<Widget> _tableauDeBord(bool desktop) {
    final compta = _compta;
    final serviceT18 = widget.serviceT18;
    final lignes = compta?.lignes ?? const [];
    final parEtablissement = <String, (int, int)>{};
    for (final ligne in lignes) {
      final nom = (ligne['etablissement'] ?? '').toString().trim();
      if (nom.isEmpty) continue;
      final montant = (ligne['montant_fcfa'] as num?)?.toInt() ?? 0;
      final (e, d) = parEtablissement[nom] ?? (0, 0);
      parEtablissement[nom] =
          ligne['categorie'] == 'depense' ? (e, d + montant) : (e + montant, d);
    }
    String montant(String cle) =>
        compta == null ? '•••' : formaterMontantF(_montantTotal(cle));
    Widget carteEtablissement(EtablissementAdmin etablissement) {
      return _CarteEtablissement(
        nom: etablissement.nom,
        chiffres: parEtablissement[etablissement.nom.trim()],
        onTap: () {
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (_) => PageFicheEtablissement(
                service: serviceT18!,
                etablissement: etablissement,
              ),
            ),
          );
        },
      );
    }

    return [
      _CarteSolde(
        libelle: tr('Solde de la structure'),
        valeur: montant('solde'),
        note: lignes.isEmpty ? tr('Aucune opération enregistrée.') : null,
        // Desktop : entrées et dépenses réelles à droite
        // du solde, mêmes totaux que l'onglet Finances.
        stats: desktop
            ? [
                (tr('Entrées'), montant('entrees')),
                (tr('Dépenses'), montant('depenses')),
              ]
            : const [],
      ),
      // Lot 2, 11 déc. 2026 : contrôle fond blanc du
      // serveur, administrateur général seulement. Un
      // administrateur d'établissement ne le voit pas, le
      // serveur refuse aussi la route à tout autre rôle.
      if (api.role == 'admin_general') ...[
        const SizedBox(height: 12),
        if (desktop)
          _grilleDeuxColonnes(const [
            CarteFondBlancAdmin(),
            DemandesCellulesBureau(),
          ])
        else ...[
          const CarteFondBlancAdmin(),
          const SizedBox(height: 12),
          const DemandesCellulesBureau(),
        ],
      ],
      const SizedBox(height: 12),
      Row(
        children: [
          Expanded(
            child: Text(
              tr('Établissements'),
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
          // Lot 6, 11 déc. 2026 : bouton en haut à droite du
          // titre, Tableau de Bord seulement, doublon Bureau
          // et bouton du bas retirés.
          FilledButton(
            onPressed: _creerEtablissement,
            style: FilledButton.styleFrom(
              backgroundColor: PaletteNouvelle.or,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              textStyle:
                  const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(999),
              ),
            ),
            child: Text(tr('+ Nouvel établissement')),
          ),
        ],
      ),
      const SizedBox(height: 8),
      if (serviceT18 == null || serviceT18.etablissements.isEmpty)
        Align(
          alignment: Alignment.centerLeft,
          child: SizedBox(
            width: desktop ? 560 : double.infinity,
            child: _CarteEspace(
              enfant: Text(
                tr('Aucun établissement.'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
            ),
          ),
        )
      else if (desktop)
        _grilleDeuxColonnes(
          [
            for (final etablissement in serviceT18.etablissements)
              carteEtablissement(etablissement),
          ],
          etirer: true,
        )
      else
        for (final etablissement in serviceT18.etablissements) ...[
          carteEtablissement(etablissement),
          const SizedBox(height: 8),
        ],
    ];
  }

  List<Widget> _bureau(bool desktop) {
    final ouvert = _bureauOuvert;
    if (ouvert != null) return _detailBureau(ouvert, desktop);
    final groupes = _groupesBureau;
    final saisie = _filtreBureau.trim().toLowerCase();
    final visibles = saisie.isEmpty
        ? groupes
        : [
            for (final g in groupes)
              _GroupeBureau(
                g.nom,
                g.membres
                    .where(
                      (m) =>
                          m.nom.toLowerCase().contains(saisie) ||
                          m.fonction.toLowerCase().contains(saisie),
                    )
                    .toList(),
              ),
          ].where((g) => g.membres.isNotEmpty).toList();
    final entete = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          tr('LE BUREAU'),
          style: TextStyle(
            fontSize: 22,
            fontWeight: FontWeight.w700,
            letterSpacing: 0.05,
            color: CouleursTheme.encre(context),
          ),
        ),
        Text(
          tr('Contacts affichés avec accord.'),
          style: TextStyle(
            fontSize: 14,
            color: CouleursTheme.doux(context),
          ),
        ),
      ],
    );
    final recherche = _BarreRecherche(
      controleur: _rechercheBureau,
      indice: tr('Rechercher un membre'),
      onChange: (v) => setState(() => _filtreBureau = v),
    );
    Widget carte(_GroupeBureau groupe) => _CarteBureau(
          nom: groupe.nom,
          compteur: groupe.membres.length,
          onTap: () => _ouvrirBureau(groupe),
        );
    return [
      if (desktop)
        Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Expanded(child: entete),
            const SizedBox(width: 16),
            SizedBox(width: 420, child: recherche),
          ],
        )
      else ...[
        entete,
        const SizedBox(height: 12),
        recherche,
      ],
      const SizedBox(height: 12),
      if (desktop)
        _grilleDeuxColonnes(
          [for (final groupe in visibles) carte(groupe)],
          etirer: true,
        )
      else
        for (final groupe in visibles) ...[
          carte(groupe),
          const SizedBox(height: 10),
        ],
    ];
  }

  /// Détail d'un bureau : ses membres, quatre boutons.
  /// Un seul retour, la flèche de l'en-tête : en page
  /// poussée c'est la flèche de l'AppBar, sinon le bouton
  /// Bureaux ci-dessous.
  List<Widget> _detailBureau(_GroupeBureau groupe, bool desktop) {
    final serviceT18 = widget.serviceT18;
    final membres = _membresVisibles;
    final styleContour = OutlinedButton.styleFrom(
      foregroundColor: CouleursTheme.encre(context),
      side: BorderSide(color: CouleursTheme.encre(context)),
      padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
      textStyle: const TextStyle(fontSize: 13),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
      ),
    );
    final boutons = <Widget>[
      FilledButton.icon(
        onPressed: () => _ajouterMembre(
          etablissementInitial: _idEtablissement(groupe.nom),
        ),
        style: FilledButton.styleFrom(
          padding: const EdgeInsets.symmetric(
            vertical: 12,
            horizontal: 8,
          ),
          textStyle: const TextStyle(fontSize: 13),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
        ),
        icon: const Icon(Icons.person_add_outlined, size: 18),
        label: Text(tr('Ajouter')),
      ),
      // Lot 7, diagnostic 10 déc. 2026 : « Importer un
      // fichier » demande 181 px pour 140 px à 320 px.
      // Libellé tronqué avec ellipsis au lieu de déborder.
      OutlinedButton(
        onPressed: _importerBureau,
        style: styleContour,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.upload_file_outlined, size: 18),
            const SizedBox(width: 8),
            Flexible(
              child: Text(
                tr('Importer un fichier'),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
      ),
      OutlinedButton.icon(
        onPressed: serviceT18 == null
            ? null
            : () {
                Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => PageNominationsAdmin(
                      service: serviceT18,
                    ),
                  ),
                );
              },
        style: styleContour,
        icon: const Icon(Icons.badge_outlined, size: 18),
        label: Text(tr('Nominations')),
      ),
      // Lot 7, diagnostic 10 déc. 2026 : même cause que
      // « Importer un fichier », libellé tronqué avec
      // ellipsis au lieu de déborder à 320 px.
      OutlinedButton(
        onPressed: _deplacerBureau,
        style: styleContour,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.move_up_outlined, size: 18),
            const SizedBox(width: 8),
            Flexible(
              child: Text(
                tr('Déplacer ce bureau'),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
      ),
    ];
    Widget rangee(List<Widget> enfants) => Row(
          children: [
            for (var i = 0; i < enfants.length; i++) ...[
              if (i > 0) const SizedBox(width: 8),
              Expanded(child: enfants[i]),
            ],
          ],
        );
    return [
      if (!widget.poussee)
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton(
            onPressed: _fermerBureau,
            child: Text(tr('Bureaux')),
            style: TextButton.styleFrom(
              foregroundColor: CouleursTheme.encre(context),
              padding: EdgeInsets.zero,
            ),
          ),
        ),
      // Desktop : les quatre boutons sur une rangée.
      // Téléphone : deux rangées de deux, inchangé.
      if (desktop)
        rangee(boutons)
      else ...[
        rangee(boutons.sublist(0, 2)),
        const SizedBox(height: 8),
        rangee(boutons.sublist(2)),
      ],
      const SizedBox(height: 12),
      _CarteEspace(
        enfant: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    groupe.nom,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                _PastilleTexte(
                  '${groupe.membres.length} ${groupe.membres.length > 1 ? tr('membres') : tr('membre')}',
                ),
              ],
            ),
            const SizedBox(height: 8),
            if (membres.isEmpty)
              Padding(
                padding: EdgeInsets.symmetric(vertical: 12),
                child: Center(
                  child: Text(
                    'Aucun membre.',
                    style: TextStyle(color: CouleursTheme.doux(context)),
                  ),
                ),
              )
            else if (desktop)
              _grilleDeuxColonnes([
                for (final membre in membres)
                  _LigneBureau(
                    membre: membre,
                    onNom: () => _ficheMembre(membre),
                  ),
              ])
            else
              for (final membre in membres) ...[
                _LigneBureau(
                  membre: membre,
                  onNom: () => _ficheMembre(membre),
                ),
              ],
          ],
        ),
      ),
    ];
  }

  List<Widget> _finances(bool desktop) {
    final compta = _compta;
    final entrees = _montantTotal('entrees');
    final depenses = _montantTotal('depenses');
    final solde = _montantTotal('solde');
    final lignes = _lignesJournal(compta);
    String montant(int valeur) =>
        compta == null ? '•••' : formaterMontantF(valeur);
    final carteSolde = _CarteSolde(
      libelle: tr('Solde'),
      valeur: montant(solde),
      note: lignes.isEmpty ? tr('Aucune opération enregistrée.') : null,
      // Desktop : entrées et dépenses dans la carte du
      // solde, les trois KPI téléphone y sont repris,
      // aucun chiffre perdu, aucun doublon à l'écran.
      stats: desktop
          ? [
              (tr('Entrées'), montant(entrees)),
              (tr('Dépenses'), montant(depenses)),
            ]
          : const [],
    );
    final boutonOperation = SizedBox(
      width: double.infinity,
      child: FilledButton(
        onPressed: () => setState(() => _operationOuverte = !_operationOuverte),
        style: FilledButton.styleFrom(
          backgroundColor: PaletteEspaceStructure.bronze,
          foregroundColor: Colors.white,
          padding: const EdgeInsets.symmetric(vertical: 12),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
          ),
        ),
        child: Text(tr('+ Nouvelle opération')),
      ),
    );
    final formulaire = !_operationOuverte
        ? null
        : _CarteEspace(
            enfant: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Nouvelle opération'),
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  tr("Type d'opération"),
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 6),
                Wrap(
                  spacing: 8,
                  children: [
                    _Puce(
                      libelle: tr('Entrée'),
                      choisie: _estEntree,
                      onTap: () => _choisirType(true),
                    ),
                    _Puce(
                      libelle: tr('Dépense'),
                      choisie: !_estEntree,
                      onTap: () => _choisirType(false),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  tr('Origine suggérée'),
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w600,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 6),
                Wrap(
                  spacing: 8,
                  children: [
                    for (final origine in _originesFinances)
                      _Puce(
                        libelle: tr(origine),
                        choisie: _origine == origine,
                        onTap: () => _choisirOrigine(origine),
                      ),
                  ],
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _montant,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: InputDecoration(
                    labelText: tr('Montant (FCFA)'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _libelle,
                  onChanged: (_) => _libelleManuel = true,
                  decoration: InputDecoration(
                    labelText: tr('Libellé'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                if (!_estEntree) ...[
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          _justificatifNom ?? tr('Justificatif obligatoire.'),
                          style: TextStyle(
                            color: CouleursTheme.doux(context),
                            fontSize: 13,
                          ),
                        ),
                      ),
                      OutlinedButton(
                        onPressed: _choisirJustificatif,
                        child: Text(tr('Choisir un fichier')),
                      ),
                    ],
                  ),
                ],
                if (_comptes.isEmpty) ...[
                  const SizedBox(height: 8),
                  Text(
                    tr('Aucun compte. Créez un compte dans Comptabilité.'),
                    style: TextStyle(
                      color: CouleursTheme.doux(context),
                      fontSize: 13,
                    ),
                  ),
                ],
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _envoiOperation ? null : _enregistrerOperation,
                    style: FilledButton.styleFrom(
                      backgroundColor: PaletteEspaceStructure.bronze,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 12),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                    ),
                    child: Text(tr("Enregistrer l'opération")),
                  ),
                ),
              ],
            ),
          );
    final kpis = Row(
      children: [
        _Kpi(libelle: tr('Entrées'), valeur: montant(entrees)),
        const SizedBox(width: 8),
        _Kpi(libelle: tr('Dépenses'), valeur: montant(depenses)),
        const SizedBox(width: 8),
        _Kpi(libelle: tr('Solde'), valeur: montant(solde)),
      ],
    );
    final origines = _CarteEspace(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Entrées par origine'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 8),
          for (final origine in _originesFinances)
            _LigneOrigine(
              origine: origine,
              montant: _ventilation(origine),
              total: entrees,
            ),
        ],
      ),
    );
    final journal = _CarteEspace(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Journal des opérations'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 8),
          if (lignes.isEmpty)
            Padding(
              padding: EdgeInsets.symmetric(vertical: 12),
              child: Center(
                child: Text(
                  tr('Aucune opération.'),
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
              ),
            )
          else
            for (final ligne in lignes) ...[
              _LigneJournal(ligne: ligne),
              const Divider(height: 1),
            ],
        ],
      ),
    );
    if (desktop) {
      return [
        carteSolde,
        const SizedBox(height: 12),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  boutonOperation,
                  if (formulaire != null) ...[
                    const SizedBox(height: 12),
                    formulaire,
                  ],
                  const SizedBox(height: 12),
                  origines,
                ],
              ),
            ),
            const SizedBox(width: 12),
            Expanded(child: journal),
          ],
        ),
      ];
    }
    return [
      carteSolde,
      const SizedBox(height: 12),
      boutonOperation,
      if (formulaire != null) ...[
        const SizedBox(height: 12),
        formulaire,
      ],
      const SizedBox(height: 12),
      kpis,
      const SizedBox(height: 12),
      origines,
      const SizedBox(height: 12),
      journal,
    ];
  }

  List<Widget> _scolarite(bool desktop) {
    final visibles = _suivisVisibles;
    final avecMoyenne =
        visibles.where((s) => s.moyenneAnnuelle != null).toList();
    final recherche = _BarreRecherche(
      controleur: _rechercheScolarite,
      indice: tr('Rechercher un élève'),
      onChange: (v) => setState(() => _filtreScolarite = v),
    );
    final boutons = Row(
      children: [
        Expanded(
          flex: 3,
          child: FilledButton(
            onPressed: _ouvrirScolarite,
            style: FilledButton.styleFrom(
              padding: const EdgeInsets.symmetric(
                vertical: 12,
                horizontal: 5,
              ),
              textStyle: const TextStyle(fontSize: 13),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: Text(
              tr('+ Nouvel élève'),
              softWrap: false,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          flex: 2,
          child: OutlinedButton(
            onPressed: _ajouterNote,
            style: OutlinedButton.styleFrom(
              foregroundColor: CouleursTheme.encre(context),
              side: BorderSide(
                color: CouleursTheme.encre(context),
              ),
              padding: const EdgeInsets.symmetric(
                vertical: 12,
                horizontal: 5,
              ),
              textStyle: const TextStyle(fontSize: 13),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: Text(
              tr('+ Note'),
              softWrap: false,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          flex: 4,
          child: FilledButton(
            onPressed: () => setState(() {
              _matriceOuverte = !_matriceOuverte;
              if (_matriceOuverte && _matrice == null) {
                _matriceEtape = 1;
              }
            }),
            style: FilledButton.styleFrom(
              backgroundColor: PaletteEspaceStructure.bronze,
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(
                vertical: 12,
                horizontal: 5,
              ),
              textStyle: const TextStyle(fontSize: 13),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: Text(
              tr('Importer une matrice'),
              softWrap: false,
              overflow: TextOverflow.ellipsis,
            ),
          ),
        ),
      ],
    );
    final carteParents = _CarteEspace(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Vue Parents'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            children: [
              for (var i = 0; i < 3; i++)
                _Puce(
                  libelle: '${tr('Trimestre')} ${i + 1}',
                  choisie: _trimestre == i,
                  onTap: () => setState(() => _trimestre = i),
                ),
            ],
          ),
          const SizedBox(height: 8),
          if (visibles.isEmpty)
            Padding(
              padding: EdgeInsets.symmetric(vertical: 12),
              child: Center(
                child: Text(
                  'Aucun bulletin.',
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
              ),
            )
          else
            for (final suivi in visibles) ...[
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 6),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            suivi.membreNom,
                            style: TextStyle(
                              fontWeight: FontWeight.w600,
                              color: CouleursTheme.encre(context),
                            ),
                          ),
                          Text(
                            suivi.classeAffichee.isEmpty
                                ? suivi.matricule
                                : '${suivi.classeAffichee} · ${suivi.matricule}',
                            style: TextStyle(
                              fontSize: 12,
                              color: CouleursTheme.doux(context),
                            ),
                          ),
                        ],
                      ),
                    ),
                    Text(
                      _moyenneTrimestre(suivi) == null
                          ? '•••'
                          : formaterMoyenne(_moyenneTrimestre(suivi)!),
                      style: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ],
                ),
              ),
              const Divider(height: 1),
            ],
          const SizedBox(height: 8),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ouvrirScolarite,
              style: FilledButton.styleFrom(
                padding: const EdgeInsets.symmetric(vertical: 12),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: Text(tr('Voir le bulletin')),
            ),
          ),
        ],
      ),
    );
    final carteNotes = _CarteEspace(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Saisie Notes'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 10),
          Text(
            tr('Moyennes pondérées'),
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 8),
          if (avecMoyenne.isEmpty)
            Padding(
              padding: EdgeInsets.symmetric(vertical: 12),
              child: Center(
                child: Text(
                  'Aucune note.',
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
              ),
            )
          else
            for (final suivi in avecMoyenne) ...[
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 6),
                child: Row(
                  children: [
                    Expanded(child: Text(suivi.membreNom)),
                    Text(
                      formaterMoyenne(suivi.moyenneAnnuelle!),
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                  ],
                ),
              ),
              const Divider(height: 1),
            ],
          const SizedBox(height: 8),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton(
              onPressed: _ajouterNote,
              style: OutlinedButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context),
                side: BorderSide(
                  color: CouleursTheme.encre(context),
                ),
                padding: const EdgeInsets.symmetric(vertical: 12),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(12),
                ),
              ),
              child: Text(tr('Saisir une note')),
            ),
          ),
        ],
      ),
    );
    return [
      if (desktop)
        Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            SizedBox(width: 420, child: recherche),
            const SizedBox(width: 12),
            Expanded(child: boutons),
          ],
        )
      else ...[
        recherche,
        const SizedBox(height: 12),
        boutons,
      ],
      if (_matriceOuverte) ..._fluxMatrice(),
      const SizedBox(height: 12),
      if (desktop)
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(child: carteParents),
            const SizedBox(width: 12),
            Expanded(child: carteNotes),
          ],
        )
      else ...[
        carteParents,
        carteNotes,
      ],
    ];
  }

  List<Widget> _fluxMatrice() {
    final matrice = _matrice;
    final extraction = _extraction;
    final coches = _coches.length;
    return [
      const SizedBox(height: 14),
      Row(
        children: [
          for (var i = 1; i <= 4; i++)
            Expanded(
              child: Column(
                children: [
                  Container(
                    width: 22,
                    height: 22,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      // Lot 5, diagnostic 10 déc. 2026 : pastille
                      // active bleu nuit sur fond sombre, 1,02
                      // pour 1. Or et bleu nuit en sombre.
                      color: _matriceEtape == i
                          ? (CouleursTheme.estSombre(context)
                              ? PaletteNouvelle.or
                              : PaletteEspaceStructure.bleuNuit)
                          : CouleursTheme.fond(context),
                      border: Border.all(
                        color: CouleursTheme.ligne(context),
                      ),
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      '$i',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: _matriceEtape == i
                            ? (CouleursTheme.estSombre(context)
                                ? PaletteNouvelle.bleuNuit
                                : Colors.white)
                            : CouleursTheme.doux(context),
                      ),
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    tr(['Import', 'Libellés', 'Sélection', 'Résultat'][i - 1]),
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      fontSize: 11,
                      fontWeight: _matriceEtape == i
                          ? FontWeight.w700
                          : FontWeight.w400,
                      color: _matriceEtape == i
                          ? CouleursTheme.encre(context)
                          : CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ),
            ),
        ],
      ),
      if (_matriceEtape == 1) ...[
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: Text(
                _fichierMatrice ?? tr('Fichier de la matrice, CSV ou Excel'),
                style: TextStyle(
                  color: CouleursTheme.doux(context),
                  fontSize: 13,
                ),
              ),
            ),
            OutlinedButton(
              onPressed: _choisirFichierMatrice,
              child: Text(tr('Choisir un fichier')),
            ),
          ],
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _matriceCollee,
          maxLines: 5,
          decoration: InputDecoration(
            labelText: tr('Ou collez la matrice'),
            border: const OutlineInputBorder(),
          ),
        ),
        const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          child: FilledButton(
            onPressed: () {
              if (matrice != null) {
                setState(() => _matriceEtape = 2);
              } else {
                _lireMatriceCollee();
                if (_matrice != null) {
                  setState(() => _matriceEtape = 2);
                }
              }
            },
            style: FilledButton.styleFrom(
              padding: const EdgeInsets.symmetric(vertical: 12),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: Text(tr('Continuer')),
          ),
        ),
      ],
      if (_matriceEtape == 2 && matrice != null) ...[
        const SizedBox(height: 12),
        Text(
          tr('Le système lit les en-têtes du fichier et suggère ces libellés. Confirmez ou corrigez chaque libellé d’un tap, avant l’affichage des données.'),
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 13,
          ),
        ),
        for (final champ in ['nom', 'matiere', 'note', 'coefficient']) ...[
          const SizedBox(height: 12),
          Text(
            tr({
              'nom': "Nom de l'élève",
              'matiere': 'Matière',
              'note': 'Note',
              'coefficient': 'Coefficient',
            }[champ]!),
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 8,
            children: [
              for (final choix in choixLibelles(matrice.entetes, champ))
                _Puce(
                  libelle: choix,
                  choisie: _libellesChoisis[champ] == choix,
                  onTap: () => setState(() => _libellesChoisis[champ] = choix),
                ),
            ],
          ),
        ],
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: OutlinedButton(
                onPressed: () => setState(() => _matriceEtape = 1),
                child: Text(tr('Retour')),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: FilledButton(
                onPressed: () => setState(() => _matriceEtape = 3),
                child: Text(tr('Confirmer les libellés')),
              ),
            ),
          ],
        ),
      ],
      if (_matriceEtape == 3) ...[
        const SizedBox(height: 12),
        Text(
          tr('Niveau'),
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w600,
            color: CouleursTheme.encre(context),
          ),
        ),
        Text(
          tr("Niveau suggéré d'après le contenu du fichier. Touchez une autre pastille pour corriger."),
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 13,
          ),
        ),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          children: [
            for (final niveau in niveauxMatrice)
              _Puce(
                libelle: niveau,
                choisie: _niveau == niveau,
                onTap: () => setState(() {
                  _niveau = niveau;
                  _serie = null;
                }),
              ),
          ],
        ),
        if (seriesNiveaux[_niveau] != null) ...[
          const SizedBox(height: 12),
          Text(
            tr('Série'),
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 8,
            children: [
              for (final serie in seriesNiveaux[_niveau]!)
                _Puce(
                  libelle: serie,
                  choisie: _serie == serie,
                  onTap: () => setState(() => _serie = serie),
                ),
            ],
          ),
        ] else ...[
          const SizedBox(height: 8),
          Text(
            tr('Pas de série au collège.'),
            style: TextStyle(
              color: CouleursTheme.doux(context),
              fontSize: 13,
            ),
          ),
        ],
        const SizedBox(height: 12),
        Text(
          tr('Trimestre'),
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w600,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          children: [
            for (var i = 0; i < 3; i++)
              _Puce(
                libelle: '${tr('Trimestre')} ${i + 1}',
                choisie: _trimestreMatrice == i,
                onTap: () => setState(() => _trimestreMatrice = i),
              ),
          ],
        ),
        const SizedBox(height: 12),
        Text(
          tr("Ce qu'on extrait"),
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w600,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 6),
        const _Puce(libelle: 'Les élèves de la structure', choisie: true),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: OutlinedButton(
                onPressed: () => setState(() => _matriceEtape = 2),
                child: Text(tr('Retour')),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: FilledButton(
                onPressed: _trierMatrice,
                child: Text(tr('Trier et afficher')),
              ),
            ),
          ],
        ),
      ],
      if (_matriceEtape == 4) ...[
        const SizedBox(height: 12),
        Text(
          tr('Résultat du tri'),
          style: TextStyle(
            fontSize: 14,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        Text(
          tr('Matrice filtrée et triée. Cochez les élèves à enregistrer, un seul ou plusieurs, puis touchez Enregistrer. Les élèves non cochés sont ignorés.'),
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 13,
          ),
        ),
        if (extraction != null && extraction.lignesIgnorees > 0) ...[
          const SizedBox(height: 6),
          Text(
            '${extraction.lignesIgnorees} ${tr('lignes ignorées, élèves hors structure.')}',
            style: TextStyle(
              color: CouleursTheme.doux(context),
              fontSize: 13,
            ),
          ),
        ],
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Text(
              coches == 0
                  ? tr('0 élève coché')
                  : coches == 1
                      ? tr('1 élève coché')
                      : '$coches ${tr('élèves cochés')}',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
            OutlinedButton(
              onPressed: extraction == null
                  ? null
                  : () => setState(
                        () => _coches.addAll(
                          extraction.eleves.map((e) => e.membreId),
                        ),
                      ),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 10),
              ),
              child: Text(tr('Tout cocher')),
            ),
            OutlinedButton(
              onPressed: () => setState(() => _coches.clear()),
              style: OutlinedButton.styleFrom(
                padding: const EdgeInsets.symmetric(horizontal: 10),
              ),
              child: Text(tr('Tout décocher')),
            ),
          ],
        ),
        if (extraction == null || extraction.eleves.isEmpty) ...[
          const SizedBox(height: 12),
          Center(
            child: Text(
              tr('Aucun élève de la structure dans cette matrice.'),
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
          ),
        ] else
          for (final eleve in extraction.eleves)
            CheckboxListTile(
              contentPadding: EdgeInsets.zero,
              value: _coches.contains(eleve.membreId),
              onChanged: (v) => setState(() {
                if (v == true) {
                  _coches.add(eleve.membreId);
                } else {
                  _coches.remove(eleve.membreId);
                }
              }),
              title: Text(eleve.nom),
              subtitle: Text(
                eleve.ponderee
                    ? '${tr('Moyenne pondérée')} ${formaterMoyenne(eleve.moyenne)}'
                    : '${tr('Moyenne')} ${formaterMoyenne(eleve.moyenne)}',
              ),
            ),
        if (_enregistres > 0) ...[
          const SizedBox(height: 8),
          Text(
            _enregistres == 1
                ? tr('1 élève enregistré. Les autres ont été ignorés.')
                : '$_enregistres ${tr('élèves enregistrés. Les autres ont été ignorés.')}',
            style: TextStyle(
              fontWeight: FontWeight.w700,
              color: CouleursTheme.orTexte(context),
            ),
          ),
        ],
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: FilledButton(
                onPressed: coches == 0 ? null : _enregistrerEleves,
                style: FilledButton.styleFrom(
                  backgroundColor: PaletteEspaceStructure.bronze,
                  foregroundColor: Colors.white,
                ),
                child: Text(tr('Enregistrer')),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: OutlinedButton(
                onPressed: () => setState(() => _matriceEtape = 3),
                child: Text(tr('Retour')),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        SizedBox(
          width: double.infinity,
          child: FilledButton(
            onPressed: _reinitialiserMatrice,
            child: Text(tr('Nouvel import')),
          ),
        ),
      ],
    ];
  }
}

/// Pastilles des onglets, sur une seule ligne défilante.
/// Contrôle admin fond blanc, lot 2 du 11 déc. 2026.
/// Confirmation avant envoi, corps d'une seule clé fond via
/// PUT /admin/design, vérification après affichée sous le
/// bouton : fond relu, autres clés inchangées, ordre des
/// sections avec temoignages et sans carte. Le rappel
/// d'application est injectable en test, le vrai passe par
/// l'API et le serveur.
class CarteFondBlancAdmin extends StatefulWidget {
  const CarteFondBlancAdmin({super.key, this.appliquer});
  final Future<({Map<String, dynamic> avant, Map<String, dynamic> apres})>
      Function()? appliquer;

  @override
  State<CarteFondBlancAdmin> createState() => _CarteFondBlancAdminState();
}

class _CarteFondBlancAdminState extends State<CarteFondBlancAdmin> {
  var _occupe = false;
  VerificationFondBlanc? _verification;
  String? _erreur;

  Future<void> _confirmerPuisAppliquer() async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Fond blanc du serveur')),
        content: Text(
          tr('Passer le fond du serveur en blanc pur #FFFFFF. Seule la clé fond change, les autres clés restent inchangées.'),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            key: const ValueKey('confirmerFondBlancAdmin'),
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Confirmer')),
          ),
        ],
      ),
    );
    if (confirmer != true || !mounted) return;
    setState(() {
      _occupe = true;
      _erreur = null;
    });
    try {
      final resultat =
          await (widget.appliquer ?? api.appliquerFondBlancDesignServeur)();
      if (!mounted) return;
      // La configuration relue devient la configuration
      // courante, le fond blanc s'applique sans redémarrage.
      setCurrentDesignConfig(DesignConfig.fromJson(resultat.apres));
      setState(() {
        _occupe = false;
        _verification = verifierFondBlancDesign(resultat.avant, resultat.apres);
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _occupe = false;
        _erreur = '$e'.replaceFirst('Exception: ', '');
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final verification = _verification;
    return _CarteEspace(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Fond blanc du serveur'),
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            tr('Passer le fond du serveur en blanc pur #FFFFFF. Seule la clé fond change, les autres clés restent inchangées.'),
            style: TextStyle(
              fontSize: 13,
              color: CouleursTheme.doux(context),
            ),
          ),
          const SizedBox(height: 10),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              key: const ValueKey('boutonFondBlancAdmin'),
              onPressed: _occupe ? null : _confirmerPuisAppliquer,
              child: Text(
                _occupe ? tr('En cours…') : tr('Appliquer le fond blanc'),
              ),
            ),
          ),
          if (_erreur != null) ...[
            const SizedBox(height: 8),
            Text(
              _erreur!,
              style: const TextStyle(color: PaletteNouvelle.rougeBadge),
            ),
          ],
          if (verification != null) ...[
            const SizedBox(height: 10),
            Text(
              verification.ok
                  ? tr(
                      'Fond serveur vérifié : #FFFFFF. Autres clés inchangées. Ordre des sections avec temoignages, sans carte.')
                  : tr('Vérification du fond serveur incomplète.'),
              key: const ValueKey('verificationFondBlanc'),
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: verification.ok
                    ? CouleursTheme.encre(context)
                    : PaletteNouvelle.rougeBadge,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              '${tr('Fond serveur lu après envoi')} : '
              '${verification.fondLu.isEmpty ? '—' : verification.fondLu}',
              style: TextStyle(
                fontSize: 13,
                color: CouleursTheme.doux(context),
              ),
            ),
            Text(
              '${tr('Autres clés inchangées')} : '
              '${verification.autresInchangees ? tr('Oui') : verification.clesModifiees.join(', ')}',
              style: TextStyle(
                fontSize: 13,
                color: CouleursTheme.doux(context),
              ),
            ),
            Text(
              '${tr('Ordre des sections')} : '
              '${verification.ordreSections.join(', ')}',
              style: TextStyle(
                fontSize: 13,
                color: CouleursTheme.doux(context),
              ),
            ),
          ],
        ],
      ),
    );
  }
}

/// Onglets en trois groupes courts, refonte smart
/// 17 déc. 2026 : Piloter, Accueil et validation, Publier.
/// Six onglets réels gardés, indices inchangés. Groupes
/// côte à côte en défilement horizontal, carte blanche
/// compacte, le contenu dessous reste visible.
class _PastillesOnglets extends StatelessWidget {
  const _PastillesOnglets({required this.onglet, required this.onChoisir});
  final int onglet;
  final ValueChanged<int> onChoisir;

  @override
  Widget build(BuildContext context) {
    const groupes = [
      ('Piloter', [(0, 'Tableau de Bord'), (1, 'Bureau'), (2, 'Finances')]),
      ('Accueil et validation', [(3, 'Scolarité'), (5, 'Cours')]),
      ('Publier', [(4, 'Média')]),
    ];
    Widget groupe(int g) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(groupes[g].$1).toUpperCase(),
            style: const TextStyle(
              fontSize: 10.5,
              fontWeight: FontWeight.w700,
              letterSpacing: 1.0,
              color: _bleuSmart,
            ),
          ),
          const SizedBox(height: 6),
          Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              for (final (index, libelle) in groupes[g].$2) ...[
                if (index != groupes[g].$2.first.$1) const SizedBox(width: 8),
                _Puce(
                  libelle: libelle,
                  choisie: onglet == index,
                  onTap: () => onChoisir(index),
                ),
              ],
            ],
          ),
        ],
      );
    }

    Widget separateur() => Container(
          width: 1,
          height: 52,
          margin: const EdgeInsets.symmetric(horizontal: 12),
          color: CouleursTheme.ligne(context),
        );
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      // Desktop : les trois groupes s'étalent sur la
      // largeur utile, sans défilement ni moitié vide.
      // Le seuil suit la largeur propre de la carte,
      // réduite par le titre à sa gauche. Téléphone :
      // défilement horizontal inchangé.
      child: LayoutBuilder(
        builder: (context, contraintes) {
          if (contraintes.maxWidth >= 720) {
            // Étalés quand ils tiennent, défilants sinon,
            // grande police comprise, jamais de débordement.
            return SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: ConstrainedBox(
                constraints: BoxConstraints(minWidth: contraintes.maxWidth),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    groupe(0),
                    separateur(),
                    groupe(1),
                    separateur(),
                    groupe(2),
                  ],
                ),
              ),
            );
          }
          return SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (var g = 0; g < groupes.length; g++) ...[
                  if (g > 0) separateur(),
                  groupe(g),
                ],
              ],
            ),
          );
        },
      ),
    );
  }
}

/// Une puce de choix, une seule sélection par groupe.
class _Puce extends StatelessWidget {
  const _Puce({required this.libelle, required this.choisie, this.onTap});
  final String libelle;
  final bool choisie;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
        decoration: BoxDecoration(
          // Refonte smart 17 déc. 2026 : puce choisie bleu
          // e-System, texte blanc, clair comme sombre.
          color: choisie ? _bleuSmart : CouleursTheme.fondDoux(context),
          borderRadius: BorderRadius.circular(999),
          border: Border.all(
            color: choisie ? _bleuSmart : CouleursTheme.ligne(context),
          ),
        ),
        child: Text(
          tr(libelle),
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w600,
            color: choisie ? Colors.white : CouleursTheme.encre(context),
          ),
        ),
      ),
    );
  }
}

/// Une carte blanche de l'Espace structure.
class _CarteEspace extends StatelessWidget {
  const _CarteEspace({required this.enfant});
  final Widget enfant;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(context)),
        boxShadow: [
          BoxShadow(
            color: PaletteEspaceStructure.bleuNuit.withValues(alpha: 0.05),
            blurRadius: 3,
            offset: const Offset(0, 1),
          ),
        ],
      ),
      child: enfant,
    );
  }
}

/// Carte solde bleu nuit, chiffres en or. Desktop :
/// [stats] étale les chiffres réels déjà connus,
/// entrées et dépenses, à droite du solde, la carte
/// ne reste pas vide sur sa moitié droite.
class _CarteSolde extends StatelessWidget {
  const _CarteSolde({
    required this.libelle,
    required this.valeur,
    this.note,
    this.stats = const [],
  });
  final String libelle;
  final String valeur;
  final String? note;

  /// Chiffres desktop, libellé et valeur déjà formatée.
  final List<(String, String)> stats;

  @override
  Widget build(BuildContext context) {
    Widget colonne(String libelle, String valeur, double taille) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(libelle),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 13,
              color: Colors.white.withValues(alpha: 0.8),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            valeur,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: taille,
              fontWeight: FontWeight.w800,
              color: PaletteEspaceStructure.or,
              fontFamily: 'JetBrains Mono',
            ),
          ),
        ],
      );
    }

    final principal = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        colonne(libelle, valeur, 28),
        if (note != null) ...[
          const SizedBox(height: 4),
          Text(
            tr(note!),
            style: TextStyle(
              fontSize: 13,
              color: Colors.white.withValues(alpha: 0.8),
            ),
          ),
        ],
      ],
    );
    return Container(
      key: const ValueKey('carteSoldeAdmin'),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: PaletteEspaceStructure.bleuNuit,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: stats.isEmpty
          ? principal
          : Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: principal),
                for (final (libelleStat, valeurStat) in stats) ...[
                  Container(
                    width: 1,
                    height: 56,
                    margin: const EdgeInsets.symmetric(horizontal: 16),
                    color: Colors.white.withValues(alpha: 0.24),
                  ),
                  Expanded(child: colonne(libelleStat, valeurStat, 22)),
                ],
              ],
            ),
    );
  }
}

/// Carte d'un établissement, Entrées, Dépenses, Solde.
class _CarteEtablissement extends StatelessWidget {
  const _CarteEtablissement({
    required this.nom,
    required this.chiffres,
    required this.onTap,
  });
  final String nom;
  final (int, int)? chiffres;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final (entrees, depenses) = chiffres ?? (0, 0);
    String valeur(int v) => chiffres == null ? '•••' : formaterMontantF(v);
    return _CarteEspace(
      enfant: InkWell(
        onTap: onTap,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    nom,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                Icon(
                  Icons.chevron_right,
                  color: CouleursTheme.doux(context),
                ),
              ],
            ),
            const SizedBox(height: 10),
            Container(
              padding: const EdgeInsets.only(top: 10),
              decoration: BoxDecoration(
                border: Border(
                  top: BorderSide(color: CouleursTheme.ligne(context)),
                ),
              ),
              child: Row(
                children: [
                  _ChiffreEtablissement(
                    libelle: tr('Entrées'),
                    valeur: valeur(entrees),
                  ),
                  _ChiffreEtablissement(
                    libelle: tr('Dépenses'),
                    valeur: valeur(depenses),
                  ),
                  _ChiffreEtablissement(
                    libelle: tr('Solde'),
                    valeur: chiffres == null
                        ? '•••'
                        : formaterMontantF(entrees - depenses),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ChiffreEtablissement extends StatelessWidget {
  const _ChiffreEtablissement({required this.libelle, required this.valeur});
  final String libelle;
  final String valeur;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Column(
        children: [
          Text(
            valeur,
            textAlign: TextAlign.center,
            // Lot 7, diagnostic 10 déc. 2026 : « 1 250 000 FCFA »,
            // 126 px dans une colonne de 85 px à 320 px, valeurs
            // chevauchées. Tronqué avec ellipsis.
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
              fontFamily: 'JetBrains Mono',
            ),
          ),
          const SizedBox(height: 2),
          Text(
            tr(libelle),
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 12,
              color: CouleursTheme.doux(context),
            ),
          ),
        ],
      ),
    );
  }
}

/// Pastille bronze sur crème.
class _PastilleTexte extends StatelessWidget {
  const _PastilleTexte(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
      decoration: BoxDecoration(
        color: CouleursTheme.fondDoux(context),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: CouleursTheme.orTexte(context)),
      ),
      child: Text(
        tr(texte),
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: CouleursTheme.orTexte(context),
        ),
      ),
    );
  }
}

/// Recherche en haut d'une liste.
class _BarreRecherche extends StatelessWidget {
  const _BarreRecherche({
    required this.controleur,
    required this.indice,
    required this.onChange,
  });
  final TextEditingController controleur;
  final String indice;
  final ValueChanged<String> onChange;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Row(
        children: [
          Icon(
            Icons.search,
            size: 18,
            color: CouleursTheme.orTexte(context),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: TextField(
              controller: controleur,
              onChanged: onChange,
              style: TextStyle(color: CouleursTheme.encre(context)),
              decoration: InputDecoration(
                hintText: tr(indice),
                hintStyle: TextStyle(color: CouleursTheme.doux(context)),
                border: InputBorder.none,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Une carte de bureau : casquette bleu nuit, nom,
/// compteur, chevron. Toucher la carte ouvre le détail.
class _CarteBureau extends StatelessWidget {
  const _CarteBureau({
    required this.nom,
    required this.compteur,
    required this.onTap,
  });
  final String nom;
  final int compteur;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return _CarteEspace(
      enfant: InkWell(
        onTap: onTap,
        child: Row(
          children: [
            Icon(
              Icons.school,
              size: 26,
              color: CouleursTheme.encre(context),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    nom,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '$compteur ${compteur > 1 ? tr('responsables') : tr('responsable')}',
                    style: TextStyle(
                      fontSize: 13,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ),
            ),
            Icon(
              Icons.chevron_right,
              color: CouleursTheme.doux(context),
            ),
          ],
        ),
      ),
    );
  }
}

/// Une ligne du Bureau. Cercle bleu nuit à initiales
/// blanches, défaut 4, 5 déc. 2026, décision d'Axel,
/// nom cliquable vers la fiche. Le téléphone ne s'affiche
/// que quand le serveur le renvoie, c'est-à-dire quand le
/// membre a donné son accord, contact public.
class _LigneBureau extends StatelessWidget {
  const _LigneBureau({required this.membre, required this.onNom});
  final MembreBureau membre;
  final VoidCallback onNom;

  @override
  Widget build(BuildContext context) {
    final contact = membre.contact.trim();
    final details = [
      membre.fonction.trim(),
      if (membre.etablissement.trim().isNotEmpty) membre.etablissement.trim(),
      if (contact.isNotEmpty) contact,
    ].where((d) => d.isNotEmpty).join(' · ');
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 5),
      padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 12),
      decoration: BoxDecoration(
        color: CouleursTheme.fond(context),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        children: [
          Container(
            width: 52,
            height: 52,
            decoration: const BoxDecoration(
              shape: BoxShape.circle,
              color: PaletteEspaceStructure.bleuNuit,
            ),
            alignment: Alignment.center,
            child: Text(
              _initiales(membre.nom),
              style: const TextStyle(
                fontWeight: FontWeight.w800,
                fontSize: 16,
                color: Colors.white,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                InkWell(
                  onTap: onNom,
                  child: Text(
                    membre.nom,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                      decoration: TextDecoration.underline,
                      decorationColor: Color(0x738C6D1F),
                    ),
                  ),
                ),
                if (details.isNotEmpty)
                  Text(
                    details.toUpperCase(),
                    style: TextStyle(
                      fontSize: 12,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Un KPI, trois colonnes centrées.
class _Kpi extends StatelessWidget {
  const _Kpi({required this.libelle, required this.valeur});
  final String libelle;
  final String valeur;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 6),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: CouleursTheme.ligne(context)),
        ),
        child: Column(
          children: [
            Text(
              valeur,
              textAlign: TextAlign.center,
              // Lot 7, diagnostic 10 déc. 2026 : valeurs Mono
              // 15 px dans trois colonnes, sans ellipsis, coupées
              // à 320 px. Tronqué avec ellipsis.
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
                fontFamily: 'JetBrains Mono',
              ),
            ),
            const SizedBox(height: 3),
            Text(
              tr(libelle),
              textAlign: TextAlign.center,
              style: TextStyle(
                fontSize: 12,
                color: CouleursTheme.doux(context),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Une ligne de la ventilation par origine.
class _LigneOrigine extends StatelessWidget {
  const _LigneOrigine({
    required this.origine,
    required this.montant,
    required this.total,
  });
  final String origine;
  final int montant;
  final int total;

  @override
  Widget build(BuildContext context) {
    final fraction = total > 0 ? montant / total : 0.0;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 9),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                tr(origine),
                style: TextStyle(
                  fontWeight: FontWeight.w600,
                  color: CouleursTheme.encre(context),
                ),
              ),
              Text(
                montant == 0 ? tr('Aucune entrée') : formaterMontantF(montant),
                style: TextStyle(
                  fontSize: 12,
                  color: CouleursTheme.doux(context),
                ),
              ),
            ],
          ),
          const SizedBox(height: 7),
          ClipRRect(
            borderRadius: BorderRadius.circular(999),
            child: LinearProgressIndicator(
              value: fraction,
              minHeight: 7,
              backgroundColor: CouleursTheme.ligne(context),
              valueColor: const AlwaysStoppedAnimation(
                PaletteEspaceStructure.or,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Une ligne du journal des opérations.
class _LigneJournal extends StatelessWidget {
  const _LigneJournal({required this.ligne});
  final Map<String, dynamic> ligne;

  @override
  Widget build(BuildContext context) {
    final estDepense = ligne['categorie'] == 'depense';
    final montant = (ligne['montant_fcfa'] as num?)?.toInt() ?? 0;
    final etablissement = (ligne['etablissement'] ?? '').toString().trim();
    // Statut visible pour une ligne en attente, rapport
    // brouillon ou dépense en validation. Les lignes validées
    // gardent leur affichage, sans référence ajoutée.
    final source = (ligne['source'] ?? '').toString();
    final reference = (ligne['reference'] ?? '').toString().trim();
    final statut = source.endsWith('_brouillon') && reference.isNotEmpty
        ? ' · $reference'
        : '';
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 9),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  (ligne['libelle'] ?? '').toString(),
                  style: TextStyle(
                    fontWeight: FontWeight.w600,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                Text(
                  '${_dateJJMMAAAA((ligne['date'] ?? '').toString())} · ${_libelleCategorie((ligne['categorie'] ?? '').toString())}'
                  '${etablissement.isEmpty ? '' : ' · $etablissement'}$statut',
                  style: TextStyle(
                    fontSize: 12,
                    color: CouleursTheme.doux(context),
                  ),
                ),
              ],
            ),
          ),
          Text(
            '${estDepense ? '- ' : '+ '}${formaterMontantF(montant)}',
            style: TextStyle(
              fontWeight: FontWeight.w700,
              // Lot 5, diagnostic 10 déc. 2026 : rouge et
              // sarcelle fixes, faibles sur carte sombre.
              // Rouges du lot 3, sarcelle claire en sombre.
              color: estDepense
                  ? (CouleursTheme.estSombre(context)
                      ? const Color(0xFFE57373)
                      : const Color(0xFFB91C1C))
                  : (CouleursTheme.estSombre(context)
                      ? const Color(0xFF2DD4BF)
                      : const Color(0xFF0F766E)),
            ),
          ),
        ],
      ),
    );
  }
}
