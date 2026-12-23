// Structure, tranche T9, 26 nov. 2026, refonte T18, 27 nov. 2026.
// Le Bureau, accessible depuis Structure par « Voir tout le
// Bureau », la section Liaison parents et enfants, la section
// Nos établissements, et l'entrée Espace structure, réservée
// aux administrateurs. L'Espace structure affiche les 6 chiffres
// de la maquette, puis les entrées des lots 1 et 2 et la section
// Membres.
import 'dart:convert';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../app_models.dart';
import '../i18n.dart';
import 'grille.dart';
import 'icones_exactes.dart';
import 'modeles_t14.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'page_carte.dart';
import 'page_competitions.dart';
import 'page_espace_admin.dart';
import 'page_etablissements.dart';
import '../print_doc.dart';
import 'page_fiche_membre.dart';
import 'palette.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'service_t9.dart';
import 'smart.dart' show RetourEcrit;

/// Boutons du lot Espace structure : action principale bleu nuit
/// à texte blanc, action secondaire or du thème à texte or du
/// thème. Lot 4, diagnostic 10 déc. 2026 : or foncé fixe
/// #084FAE sur carte sombre, 3,15 pour 1. Or du thème, vif en
/// sombre, 8,27 pour 1, foncé en clair, 5,06 pour 1.
/// Les états désactivés gardent leurs couleurs par défaut (la
/// résolution à null laisse la place au style par défaut) et les
/// styles explicites aux points d'appel priment sur ce thème local.
Theme _themeBoutonsLot(BuildContext context, Widget enfant) {
  WidgetStateProperty<Color?> couleur(Color couleur) =>
      WidgetStateProperty.resolveWith(
        (etats) => etats.contains(WidgetState.disabled) ? null : couleur,
      );
  return Theme(
    data: Theme.of(context).copyWith(
      filledButtonTheme: FilledButtonThemeData(
        style: ButtonStyle(
          backgroundColor: couleur(PaletteNouvelle.bleuNuit),
          foregroundColor: couleur(Colors.white),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(CouleursTheme.orTexte(context)),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(CouleursTheme.orTexte(context)),
          side: WidgetStateProperty.resolveWith(
            (etats) => etats.contains(WidgetState.disabled)
                ? null
                : BorderSide(color: CouleursTheme.orTexte(context)),
          ),
        ),
      ),
    ),
    child: enfant,
  );
}

class PageStructure extends StatefulWidget {
  const PageStructure({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.onOuvrirEtablissements,
  });
  final ServiceT9 service;

  /// Service T14, fiche membre côté Bureau, transmis à
  /// l'Espace structure.
  final ServiceT14? serviceT14;

  /// Service T18, pour les établissements et l'Espace structure.
  final ServiceT18? serviceT18;

  /// Ouverture de la destination Camps, pour « Prochain camp ».
  final VoidCallback? onOuvrirCamps;

  /// Ouverture de la destination Nos établissements, pour
  /// « Voir les établissements » : la barre du bas reste
  /// visible, au lieu d'une page poussée qui la cachait.
  final VoidCallback? onOuvrirEtablissements;

  @override
  State<PageStructure> createState() => _PageStructureState();
}

class _PageStructureState extends State<PageStructure> {
  var _charge = false;
  // Correctif global, 27 nov. 2026 : la page est en onglets
  // visibles, 0 Le Bureau, 1 Établissements, 2 Liaison.
  var _onglet = 0;
  final _recherche = TextEditingController();
  final _defilement = ScrollController();
  var _resultats = <EnfantLie>[];
  var _rechercheEnCours = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _recherche.dispose();
    _defilement.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerStructure();
    if (widget.serviceT18 != null) {
      await widget.serviceT18!.chargerEtablissements();
      // Transparence financière, onglet Le Bureau, pour les
      // administrateurs seulement.
      if (widget.service.accesAdmin) {
        await widget.serviceT18!.chargerComptabilite();
      }
    }
    if (mounted) setState(() => _charge = true);
  }

  /// Onglet actif retouché, zone rafraîchie au départ,
  /// défilement revenu en haut, effet visible.
  Future<void> _retoucherOnglet(int i) async {
    if (i != _onglet) {
      setState(() => _onglet = i);
      return;
    }
    if (_defilement.hasClients) {
      await _defilement.animateTo(
        0,
        duration: const Duration(milliseconds: 250),
        curve: Curves.easeOut,
      );
    }
    await _charger();
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(tr('Zone rafraîchie')),
        duration: const Duration(milliseconds: 900),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  Future<void> _chercher() async {
    final saisie = _recherche.text.trim();
    if (saisie.isEmpty) return;
    setState(() => _rechercheEnCours = true);
    final resultats = await widget.service.chercherEnfant(saisie);
    if (mounted) {
      setState(() {
        _resultats = resultats;
        _rechercheEnCours = false;
      });
    }
  }

  Future<void> _demanderLien(EnfantLie enfant) async {
    final ok = await widget.service.demanderLien(enfant.id);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(ok
            ? tr('Demande envoyée. Un responsable la valide.')
            : tr('Impossible pour le moment.')),
      ),
    );
    if (ok) setState(() => _resultats = []);
  }

  void _ouvrirBureau({String? filtreInitial}) {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageBureau(
          serviceT18: serviceT18,
          filtreInitial: filtreInitial,
        ),
      ),
    );
  }

  /// Raccourcis d'un établissement, salve 28 nov. 2026 : un
  /// toucher sur sa carte ouvre voir ou publier des activités
  /// et la planification, selon l'accréditation.
  Future<void> _ouvrirRaccourcisEtablissement(
    EtablissementAdmin etablissement,
  ) async {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (context) => Padding(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              etablissement.nom,
              style: TextStyle(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 8),
            ListTile(
              leading: Icon(
                Icons.school_outlined,
                color: CouleursTheme.encre(context),
              ),
              title: Text(tr('Voir les activités')),
              onTap: () => Navigator.of(context).pop('voir'),
            ),
            if (serviceT18.accesAdmin) ...[
              ListTile(
                leading: Icon(
                  Icons.add_outlined,
                  color: CouleursTheme.encre(context),
                ),
                title: Text(tr('Publier une activité')),
                onTap: () => Navigator.of(context).pop('publier'),
              ),
              ListTile(
                leading: Icon(
                  Icons.calendar_month_outlined,
                  color: CouleursTheme.encre(context),
                ),
                title: Text(tr('Planification')),
                onTap: () => Navigator.of(context).pop('planning'),
              ),
            ],
          ],
        ),
      ),
    );
    if (choix == null || !mounted) return;
    switch (choix) {
      case 'voir':
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageFicheEtablissement(
              service: serviceT18,
              etablissement: etablissement,
            ),
          ),
        );
      case 'publier':
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageFicheEtablissement(
              service: serviceT18,
              etablissement: etablissement,
              saisieActivite: true,
            ),
          ),
        );
      case 'planning':
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PagePlanningResponsables(service: serviceT18),
          ),
        );
    }
  }

  /// Transparence financière, correctif global 27 nov. 2026 :
  /// la carte de la maquette, remplie par les totaux du mois
  /// de la Comptabilité, pour les administrateurs seulement.
  /// Toucher ouvre la Comptabilité.
  Widget _carteTransparence(ServiceT18 service) {
    final totaux = service.comptabilite!.totaux;
    int montant(String cle) => (totaux[cle] as num?)?.toInt() ?? 0;
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: InkWell(
        onTap: () => Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageComptabiliteAdmin(service: service),
          ),
        ),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _TitreSection(tr('Transparence financière')),
              Row(
                children: [
                  for (final (libelle, cle, couleur)
                      in <(String, String, Color)>[
                    (tr('Entrées'), 'entrees', const Color(0xFF15803D)),
                    (tr('Dépenses'), 'depenses', const Color(0xFFB91C1C)),
                    (
                      tr('Solde'),
                      'solde',
                      CouleursTheme.encre(context),
                    ),
                  ])
                    Expanded(
                      child: Column(
                        children: [
                          Text(
                            formaterFcfa(montant(cle)),
                            style: TextStyle(
                              fontFamily: 'Cinzel',
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                              color: couleur,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            libelle,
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
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.service;
    final serviceT18 = widget.serviceT18;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    return Column(
      children: [
        // Correctif global, 27 nov. 2026 : onglets visibles,
        // l'onglet actif est marqué, bleu nuit plein.
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
          child: Row(
            children: [
              for (var i = 0; i < 3; i++)
                Expanded(
                  child: Padding(
                    padding: EdgeInsets.only(left: i == 0 ? 0 : 6),
                    child: _OngletStructure(
                      libelle: [
                        tr('Le Bureau'),
                        tr('Établissements'),
                        'Liaison',
                      ][i],
                      actif: _onglet == i,
                      onTap: () => _retoucherOnglet(i),
                    ),
                  ),
                ),
            ],
          ),
        ),
        Expanded(
          child: RefreshIndicator(
            onRefresh: _charger,
            child: ListView(
              controller: _defilement,
              physics: const AlwaysScrollableScrollPhysics(),
              padding: EdgeInsets.fromLTRB(
                  16, 4, 16, 24 + MediaQuery.paddingOf(context).bottom),
              children: [
                if (_onglet == 0) ...[
                  _TitreSection(tr('Le Bureau')),
                  if (s.bureau.isEmpty)
                    _Vide(tr('À confirmer.'))
                  else
                    for (final m in s.bureau.take(3)) _TuileBureau(m),
                  TextButton.icon(
                    onPressed: () => _ouvrirBureau(),
                    style: TextButton.styleFrom(
                      foregroundColor: CouleursTheme.orTexte(context),
                    ),
                    icon: const Icon(Icons.groups_outlined),
                    label: Text(tr('Voir tout le Bureau')),
                  ),
                  const SizedBox(height: 8),
                  // Salve 28 nov. 2026 : les établissements
                  // s'affichent dans Le Bureau comme dans Nos
                  // établissements, un toucher ouvre le bureau de
                  // cet établissement.
                  if (serviceT18 != null &&
                      serviceT18.etablissements.isNotEmpty) ...[
                    _TitreSection(tr('Établissements')),
                    for (final e in serviceT18.etablissements)
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: Icon(
                            Icons.school_outlined,
                            color: CouleursTheme.encre(context),
                          ),
                          title: Text(e.nom),
                          subtitle: Text(
                            '${s.bureau.where((m) => m.etablissement == e.nom).length} ${tr(s.bureau.where((m) => m.etablissement == e.nom).length > 1 ? 'responsables' : 'responsable')}',
                          ),
                          trailing: Icon(
                            Icons.chevron_right,
                            color: CouleursTheme.doux(context),
                          ),
                          onTap: () => _ouvrirBureau(filtreInitial: e.id),
                        ),
                      ),
                    const SizedBox(height: 8),
                  ],
                  // Correctif global, 27 nov. 2026 : la carte Espace
                  // structure est retirée de la page Structure, elle
                  // reste dans Plus. La carte Transparence financière
                  // de la maquette prend sa place, pour les admins.
                  if (s.accesAdmin &&
                      serviceT18 != null &&
                      serviceT18.comptabilite != null)
                    _carteTransparence(serviceT18),
                ],
                if (_onglet == 1) ...[
                  if (serviceT18 != null) ...[
                    _TitreSection(tr('Établissements')),
                    if (serviceT18.etablissements.isEmpty)
                      _Vide(tr('Aucun établissement pour le moment.'))
                    else
                      // Salve 28 nov. 2026 : les cartes sont
                      // cliquables, plus de « Voir les
                      // établissements », un toucher ouvre les
                      // raccourcis de l'établissement.
                      for (final e in serviceT18.etablissements.take(3))
                        Card(
                          color: CouleursTheme.carte(context),
                          margin: const EdgeInsets.only(bottom: 8),
                          child: ListTile(
                            leading: Icon(
                              Icons.school_outlined,
                              color: CouleursTheme.encre(context),
                            ),
                            title: Text(e.nom),
                            subtitle: Text(e.compteurs),
                            trailing: Icon(
                              Icons.chevron_right,
                              color: CouleursTheme.doux(context),
                            ),
                            onTap: () => _ouvrirRaccourcisEtablissement(e),
                          ),
                        ),
                  ],
                ],
                if (_onglet == 2) ...[
                  const _TitreSection('Liaison'),
                  Text(
                    tr('Le parent lié au compte de son enfant suit ses résultats et ses autres informations.'),
                    style: TextStyle(
                      color: CouleursTheme.doux(context),
                      fontSize: 14,
                    ),
                  ),
                  const SizedBox(height: 12),
                  // Salve 28 nov. 2026 : la barre de recherche est
                  // en haut de l'onglet, avant les listes.
                  TextField(
                    controller: _recherche,
                    decoration: InputDecoration(
                      hintText: tr('Nom ou matricule de l’enfant…'),
                      filled: true,
                      fillColor: CouleursTheme.carte(context),
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(12),
                        borderSide: BorderSide.none,
                      ),
                      suffixIcon: IconButton(
                        icon: const Icon(Icons.search),
                        onPressed: _rechercheEnCours ? null : _chercher,
                      ),
                    ),
                    onSubmitted: (_) => _chercher(),
                  ),
                  const SizedBox(height: 8),
                  if (_resultats.isEmpty && _recherche.text.trim().isNotEmpty)
                    _Vide(tr('Aucun membre trouvé.'))
                  else
                    for (final e in _resultats)
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          title: Text(e.nom),
                          subtitle: Text(e.matricule),
                          trailing: TextButton(
                            onPressed: () => _demanderLien(e),
                            style: TextButton.styleFrom(
                              foregroundColor: CouleursTheme.orTexte(context),
                            ),
                            child: Text(tr('Demander le lien')),
                          ),
                        ),
                      ),
                  const SizedBox(height: 12),
                  if (s.enfants.isEmpty && s.liens.isEmpty)
                    _Vide(tr('Aucun enfant lié pour le moment.'))
                  else ...[
                    for (final e in s.enfants)
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: Icon(
                            Icons.child_care_outlined,
                            color: CouleursTheme.encre(context),
                          ),
                          title: Text(e.nom),
                          subtitle: Text(e.matricule),
                        ),
                      ),
                    for (final l in s.liens.where((e) => e.statut != 'valide'))
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: Icon(
                            Icons.hourglass_empty_outlined,
                            color: CouleursTheme.encre(context),
                          ),
                          title: Text(l.nom),
                          subtitle: Text(tr('En attente de validation')),
                          trailing: IconButton(
                            icon: const Icon(Icons.close_outlined),
                            onPressed: () => s.retirerLien(l.id).then((_) {
                              if (mounted) setState(() {});
                            }),
                          ),
                        ),
                      ),
                  ],
                ],
              ],
            ),
          ),
        ),
      ],
    );
  }
}

/// Onglet visible de la page Structure, lot F : actif or
/// et bleu nuit en sombre, bleu nuit et blanc en clair,
/// inactif carte bordée neutre du thème.
class _OngletStructure extends StatelessWidget {
  const _OngletStructure({
    required this.libelle,
    required this.actif,
    required this.onTap,
  });
  final String libelle;
  final bool actif;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      onPressed: onTap,
      style: FilledButton.styleFrom(
        backgroundColor: actif
            ? (CouleursTheme.estSombre(context)
                ? PaletteNouvelle.or
                : PaletteNouvelle.bleuNuit)
            : CouleursTheme.carte(context),
        foregroundColor: actif
            ? (CouleursTheme.estSombre(context)
                ? PaletteNouvelle.bleuNuit
                : Colors.white)
            : CouleursTheme.encre(context),
        side: BorderSide(color: CouleursTheme.ligne(context)),
        padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 4),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(10),
        ),
      ),
      child: Text(
        libelle,
        style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600),
        textAlign: TextAlign.center,
      ),
    );
  }
}

/// Initiales d'un nom, pour le cercle du Bureau.
String _initiales(String nom) {
  final mots =
      nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty).toList();
  if (mots.isEmpty) return '?';
  if (mots.length == 1) return mots.first[0].toUpperCase();
  return (mots[0][0] + mots[1][0]).toUpperCase();
}

/// Tout le Bureau, tranche T18. Filtres en pastilles : Tous,
/// Structure, puis les établissements du serveur. Le serveur ne
/// renvoie pas de photo pour le Bureau : initiales en cercle 56.
class PageBureau extends StatefulWidget {
  const PageBureau({
    super.key,
    required this.serviceT18,
    this.filtreInitial,
  });
  final ServiceT18 serviceT18;

  /// Filtre initial : 'Structure', ou l'identifiant d'un
  /// établissement. Sans lui, « Tous ».
  final String? filtreInitial;

  @override
  State<PageBureau> createState() => _PageBureauState();
}

class _PageBureauState extends State<PageBureau> {
  var _charge = false;
  String? _filtre;

  @override
  void initState() {
    super.initState();
    _filtre = widget.filtreInitial;
    _charger();
  }

  Future<void> _charger() async {
    await widget.serviceT18.chargerBureau(
      etablissementId: _estEtablissement(_filtre) ? _filtre : null,
    );
    await widget.serviceT18.chargerEtablissements();
    await widget.serviceT18.chargerAccesAdmin();
    if (mounted) setState(() => _charge = true);
  }

  bool _estEtablissement(String? filtre) =>
      filtre != null && filtre != 'Structure';

  List<MembreBureau> get _visibles {
    final tous = widget.serviceT18.bureau;
    if (_filtre == null) return tous;
    if (_filtre == 'Structure') {
      return tous.where((m) => m.etablissement.trim().isEmpty).toList();
    }
    return tous;
  }

  Future<void> _ajouter() async {
    final nom = TextEditingController();
    final fonction = TextEditingController();
    final contact = TextEditingController();
    var contactPublic = false;
    String? etablissementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Ajouter un responsable')),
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
                  title: Text(tr('Contact affiché publiquement')),
                  value: contactPublic,
                  onChanged: (v) => setEtat(() => contactPublic = v ?? false),
                ),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  decoration: InputDecoration(
                    labelText: tr('Établissement (facultatif)'),
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Structure')),
                    ),
                    for (final e in widget.serviceT18.etablissements)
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
    final ajoute = await widget.serviceT18.ajouterResponsable(
      nom: nom.text.trim(),
      fonction: fonction.text.trim(),
      contact: contact.text.trim().isEmpty ? null : contact.text.trim(),
      contactPublic: contactPublic,
      etablissementId: etablissementId,
    );
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content:
            Text(ajoute ? tr('Responsable ajouté.') : tr('Ajout impossible.')),
      ),
    );
    if (ajoute) _charger();
  }

  /// Import par collage de lignes : une ligne par responsable,
  /// « Nom ; Fonction ; Établissement ; Contact ». Sans création
  /// de compte membre. L'ancienne analyse Word et PDF n'est pas
  /// reconstruite.
  Future<void> _importer() async {
    final lignes = TextEditingController();
    String? etablissementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Importer un fichier')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Colle une ligne par responsable :\n'
                  'Nom ; Fonction ; Établissement ; Contact',
                  style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 12),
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
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Structure')),
                    ),
                    for (final e in widget.serviceT18.etablissements)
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
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Aucune ligne valable.'))),
      );
      return;
    }
    final importe = await widget.serviceT18.importerBureau(
      importees,
      etablissementId: etablissementId,
    );
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          importe
              ? '${importees.length} ${tr(importees.length > 1 ? 'responsables importés.' : 'responsable importé.')}'
              : tr('Import impossible.'),
        ),
      ),
    );
    if (importe) _charger();
  }

  Future<void> _deplacer() async {
    String? sourceId;
    String? destinationId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(tr('Déplacer ce bureau')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String?>(
                value: sourceId,
                decoration: InputDecoration(
                  labelText: tr('Bureau à déplacer'),
                  border: OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Structure')),
                  ),
                  for (final e in widget.serviceT18.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: (v) => setEtat(() => sourceId = v),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: destinationId,
                decoration: InputDecoration(
                  labelText: tr('Destination'),
                  border: OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Structure')),
                  ),
                  for (final e in widget.serviceT18.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: (v) => setEtat(() => destinationId = v),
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
    final deplace = await widget.serviceT18.deplacerBureau(
      sourceEtablissementId: sourceId,
      destinationEtablissementId: destinationId,
    );
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          deplace ? tr('Bureau déplacé.') : tr('Déplacement impossible.'),
        ),
      ),
    );
    if (deplace) _charger();
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.serviceT18;
    final visibles = _visibles;
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        backgroundColor: CouleursTheme.carte(context),
        title: Text(
          tr('Le Bureau'),
          style: TextStyle(color: CouleursTheme.encre(context)),
        ),
        iconTheme: IconThemeData(color: CouleursTheme.encre(context)),
      ),
      body: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  16, 20, 16, 24 + MediaQuery.paddingOf(context).bottom),
              children: [
                Text(
                  tr('Le Bureau'),
                  style: TextStyle(
                    fontFamily: 'Cinzel',
                    fontSize: 28,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Contacts affichés avec accord.'),
                  style: TextStyle(
                    fontSize: 14,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 16),
                SingleChildScrollView(
                  padding: EdgeInsets.zero,
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      for (final (valeur, libelle) in [
                        (null, tr('Tous')),
                        ('Structure', tr('Structure')),
                        for (final e in service.etablissements) (e.id, e.nom),
                      ])
                        Padding(
                          padding: const EdgeInsets.only(right: 8),
                          child: ChoiceChip(
                            label: Text(libelle),
                            selected: _filtre == valeur,
                            onSelected: (_) {
                              setState(() => _filtre = valeur);
                              _charger();
                            },
                          ),
                        ),
                    ],
                  ),
                ),
                if (service.accesAdmin) ...[
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      FilledButton.icon(
                        onPressed: _ajouter,
                        icon: const Icon(Icons.person_add_outlined),
                        label: Text(tr('Ajouter')),
                      ),
                      OutlinedButton.icon(
                        onPressed: _importer,
                        icon: const Icon(Icons.upload_file_outlined),
                        label: Text(tr('Importer un fichier')),
                      ),
                      OutlinedButton.icon(
                        onPressed: () {
                          Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => PageNominationsAdmin(
                                service: service,
                              ),
                            ),
                          );
                        },
                        icon: const Icon(Icons.badge_outlined),
                        label: Text(tr('Nominations')),
                      ),
                      OutlinedButton.icon(
                        onPressed: _deplacer,
                        icon: const Icon(Icons.move_up_outlined),
                        label: Text(tr('Déplacer ce bureau')),
                      ),
                    ],
                  ),
                ],
                const SizedBox(height: 16),
                if (visibles.isEmpty)
                  _Vide(tr('Aucun responsable pour ce filtre.'))
                else
                  for (final m in visibles)
                    Card(
                      color: CouleursTheme.carte(context),
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        leading: CircleAvatar(
                          radius: 28,
                          backgroundColor: PaletteNouvelle.bleuNuit,
                          child: Text(
                            _initiales(m.nom),
                            style: const TextStyle(
                              color: Colors.white,
                              fontWeight: FontWeight.w700,
                              fontSize: 16,
                            ),
                          ),
                        ),
                        title: Text(m.nom),
                        subtitle: Text(
                          [
                            if (m.fonction.isNotEmpty) m.fonction,
                            if (m.etablissement.isNotEmpty) m.etablissement,
                            if (m.contact.isNotEmpty) m.contact,
                          ].join(' · '),
                        ),
                      ),
                    ),
              ],
            ),
    );
  }
}

class PageEspaceStructure extends StatefulWidget {
  const PageEspaceStructure({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.poussee = false,
    this.onAjouterQuestionQuiz,
    this.onGererQuestionsQuiz,
  });
  final ServiceT9 service;

  /// Service T14, fiche membre côté Bureau. Sans lui, les
  /// lignes Membres disent que Gérer les membres n'est pas
  /// disponible.
  final ServiceT14? serviceT14;

  /// Service T18, chiffres et pages administrateurs.
  final ServiceT18? serviceT18;

  /// Ouverture de la destination Camps, pour « Prochain camp ».
  final VoidCallback? onOuvrirCamps;

  /// Vrai quand la page est poussée depuis la page Structure :
  /// une AppBar avec flèche retour s'affiche alors. En
  /// destination (Plus, tiroir), le chevron de la coquille
  /// suffit, pas de double barre.
  final bool poussee;

  /// Gestion des questions ajoutées au quiz du jour, admin
  /// seulement, transmise à l'écran Organiser de Jeux.
  final VoidCallback? onAjouterQuestionQuiz;
  final VoidCallback? onGererQuestionsQuiz;

  @override
  State<PageEspaceStructure> createState() => _PageEspaceStructureState();
}

class _PageEspaceStructureState extends State<PageEspaceStructure> {
  var _charge = false;
  final _defilement = ScrollController();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _defilement.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerEspaceStructure();
    await widget.serviceT18?.chargerTableauDeBord();
    if (mounted) setState(() => _charge = true);
  }

  void _ouvrir(Widget page) {
    Navigator.of(context).push(
      MaterialPageRoute(builder: (_) => page),
    );
  }

  /// Message de la maquette quand une ligne n'ouvre pas
  /// d'écran : « écran à confirmer », ou le message propre
  /// à la ligne.
  void _aConfirmer(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  /// Une ligne de Quotidien ou de Gouvernance : une page
  /// quand la maquette en donne une, sinon le message
  /// « écran à confirmer », ou le message de la maquette
  /// quand elle en donne un.
  _LigneStructure _ligneEntree(
    (String, String, IconData, Widget?, String?) entree,
  ) {
    final (titre, sousTitre, icone, page, message) = entree;
    return _LigneStructure(
      icone: icone,
      iconeWidget: _iconeEntree(titre),
      titre: tr(titre),
      sousTitre: tr(sousTitre),
      onTap: () {
        if (page != null) {
          _ouvrir(page);
        } else if (message != null) {
          _aConfirmer(tr(message));
        } else {
          _aConfirmer('${tr(titre)}, ${tr('écran à confirmer')}.');
        }
      },
    );
  }

  /// Icône sur mesure de l'entrée, sinon null et l'icône
  /// Material de l'entrée sert. Couplé aux titres des deux
  /// entrées, un renommage fait retomber sur Material.
  Widget? _iconeEntree(String titre) {
    if (titre == 'Comptabilité') {
      return const IconeComptabiliteArgent(taille: 18);
    }
    if (titre == 'Liens parent-enfant') {
      return const IconeLienParentEnfant(taille: 18);
    }
    return null;
  }

  /// Toucher d'une carte du tableau de bord : chaque chiffre
  /// s'ouvre sur son détail, correction de suivi 27 nov. 2026.
  void _ouvrirChiffre(int index) {
    final serviceT18 = widget.serviceT18;
    if (serviceT18 == null) return;
    switch (index) {
      case 0:
        final serviceT14 = widget.serviceT14;
        if (serviceT14 == null) return;
        _ouvrir(PageGererMembres(
          serviceT14: serviceT14,
          serviceT18: serviceT18,
        ));
      case 1:
        _ouvrir(PagePresencesAdmin(service: serviceT18));
      case 2:
        _ouvrir(PageDetailCotisationsAdmin(service: serviceT18));
      case 3:
        _ouvrir(PageInscriptionsCamp(service: serviceT18));
      case 4:
        _ouvrir(PageLiensAdmin(service: serviceT18));
      case 5:
        _ouvrir(PageEtablissements(service: serviceT18, poussee: true));
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.service;
    final serviceT18 = widget.serviceT18;
    final Widget contenu;
    if (!_charge) {
      contenu = const Center(child: CircularProgressIndicator());
    } else if (!s.accesAdmin) {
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
      contenu = ListView(
        controller: _defilement,
        padding: EdgeInsets.fromLTRB(
            16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
        children: [
          if (serviceT18 != null) ...[
            // Les 6 chiffres en haut de l'Espace structure, et
            // seulement ici. Chaque carte s'ouvre sur son détail.
            GrilleChiffresAdmin(
              chiffres: serviceT18.chiffres,
              onOuvrir: _ouvrirChiffre,
            ),
            const SizedBox(height: 12),
            _TitreSectionEspace(tr('Quotidien')),
            _CarteGroupe(
              lignes: [
                for (final entree in _entreesLot1(serviceT18))
                  _ligneEntree(entree),
              ],
            ),
            const SizedBox(height: 12),
            _TitreSectionEspace(tr('Gouvernance et réglages')),
            _CarteGroupe(
              lignes: [
                for (final entree in _entreesLot2(serviceT18))
                  _ligneEntree(entree),
              ],
            ),
            const SizedBox(height: 12),
            _TitreSectionEspace(tr('Membres')),
            _CarteGroupe(
              lignes: [
                for (final entree in _entreesMembres(serviceT18))
                  _ligneEntree(entree),
              ],
            ),
            const SizedBox(height: 12),
          ],
          _TitreSectionEspace(tr('Demandes de prière à suivre')),
          if (s.demandesBureau.isEmpty)
            _CarteVide(tr('Aucune demande pour le moment.'))
          else
            for (final d in s.demandesBureau)
              Card(
                color: CouleursTheme.carte(context),
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  title: Text(d.texte),
                  subtitle: Text(libelleStatutDemande(d.statut)),
                ),
              ),
        ],
      );
    }
    final fondEcran = CouleursTheme.estSombre(context)
        ? PaletteNouvelle.bleuNuit
        : PaletteNouvelle.papier;
    final contenuFond = ColoredBox(color: fondEcran, child: contenu);
    if (!widget.poussee) return _themeBoutonsLot(context, contenuFond);
    return _themeBoutonsLot(
      context,
      Scaffold(
        backgroundColor: fondEcran,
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
          backgroundColor: fondEcran,
          foregroundColor: CouleursTheme.encre(context),
        ),
        body: contenuFond,
      ),
    );
  }

  /// Entrées du lot 1, sauf « Camp » qui regroupe Prochain
  /// camp, Inscriptions et Badges, salve 28 nov. 2026 : trois
  /// tuiles pour une seule activité, une seule entrée reste.
  /// Décision d'Axel 8 déc. 2026 : Présences, Attestations
  /// et Exports complets deviennent une seule entrée,
  /// « Présences et attestations », un seul écran à trois
  /// onglets.
  List<(String, String, IconData, Widget?, String?)> _entreesLot1(
    ServiceT18 service,
  ) =>
      [
        (
          'Comptabilité',
          'Encaissements, validations QR, trésorerie & journal',
          Icons.account_balance_outlined,
          PageComptabiliteAdmin(service: service),
          null,
        ),
        (
          'Actualités',
          'Modifier ou supprimer une publication',
          Icons.newspaper_outlined,
          PageActualitesAdmin(service: service),
          null,
        ),
        (
          'Camp',
          'Inscriptions et badges du camp',
          Icons.event_outlined,
          PageCampAdmin(
            service: service,
            onOuvrirCamps: widget.onOuvrirCamps,
          ),
          null,
        ),
        (
          'Présences et attestations',
          'Membres, présences et inscriptions',
          Icons.check_circle_outlined,
          PagePresencesAttestationsAdmin(service: service),
          null,
        ),
        (
          'Documents',
          'Documents de la structure',
          Icons.folder_outlined,
          PageDocumentsAdmin(service: service),
          null,
        ),
        (
          'Dictionnaire et personnages',
          'Mots et fiches bibliques du serveur',
          Icons.book_outlined,
          PageDictionnaireAdmin(service: service),
          null,
        ),
        (
          'Journal d’audit',
          'Traçabilité des actions, à confirmer',
          Icons.history_outlined,
          PageAuditAdmin(service: service),
          null,
        ),
      ];

  /// Entrées du lot 2. Maquette 29 nov. 2026 : « Nos
  /// établissements » entre en Gouvernance, « Réglages des
  /// notifications » sort, les paramètres vivent dans la
  /// coquille, pas dans l'Espace structure. Maquette
  /// 1er déc. 2026 : « Nos établissements » sort de
  /// Gouvernance, 7 lignes restent. Rétabli 1er déc. 2026,
  /// décision d'Axel : les 5 lignes sont leurs anciens
  /// accès, adaptés avec la nouvelle mise en forme.
  List<(String, String, IconData, Widget?, String?)> _entreesLot2(
    ServiceT18 service,
  ) =>
      [
        (
          'Administrateurs',
          'Administrateurs de la structure',
          Icons.admin_panel_settings_outlined,
          PageAdministrateurs(service: service),
          null,
        ),
        (
          'Nominations',
          'Nominations des responsables',
          Icons.badge_outlined,
          PageNominationsAdmin(service: service),
          null,
        ),
        (
          'Élections',
          'Scrutins et résultats',
          Icons.how_to_vote_outlined,
          PageElectionsAdmin(service: service),
          null,
        ),
        (
          'Liens parent-enfant',
          'Liens entre parents et enfants',
          Icons.family_restroom_outlined,
          PageLiensAdmin(service: service),
          null,
        ),
        (
          'Département scolaire',
          'Département scolaire de la structure',
          Icons.school_outlined,
          PageDepartementScolaire(service: service),
          null,
        ),
        (
          'Tremplin professionnel',
          'Accompagnement professionnel',
          Icons.work_outline,
          PageTremplinBureau(service: service),
          null,
        ),
        (
          'Planning des responsables',
          'Planning des responsables',
          Icons.calendar_month_outlined,
          PagePlanningResponsables(service: service),
          null,
        ),
        (
          'Jeux et Compétitions',
          'Organiser les jeux et les compétitions',
          Icons.emoji_events_outlined,
          PageCompetitions(
            organiserSeul: true,
            onAjouterQuestionQuiz: widget.onAjouterQuestionQuiz,
            onGererQuestionsQuiz: widget.onGererQuestionsQuiz,
          ),
          null,
        ),
      ];

  /// Entrée Membres, maquette Espace structure, 5 déc. 2026,
  /// corrigée 6 déc. 2026 : Gérer les membres seul, Toutes
  /// les cartes et Fiches imprimables vivent déjà dedans,
  /// en boutons. Sans service T14, la page est null et le
  /// toucher dit que Gérer les membres n'est pas disponible.
  List<(String, String, IconData, Widget?, String?)> _entreesMembres(
    ServiceT18 service,
  ) {
    final serviceT14 = widget.serviceT14;
    const indisponible = 'Gérer les membres n’est pas disponible.';
    return [
      (
        'Gérer les membres',
        '',
        Icons.group_outlined,
        serviceT14 == null
            ? null
            : PageGererMembres(
                serviceT14: serviceT14,
                serviceT18: service,
              ),
        serviceT14 == null ? indisponible : null,
      ),
    ];
  }
}

/// État vide dans une carte bordurée, maquette 1er déc. 2026,
/// comme « Aucune demande pour le moment. ».
class _CarteVide extends StatelessWidget {
  const _CarteVide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color.fromRGBO(13, 27, 62, 0.05),
            offset: Offset(0, 1),
            blurRadius: 3,
          ),
        ],
      ),
      padding: const EdgeInsets.fromLTRB(14, 16, 14, 16),
      child: Text(
        texte,
        style: TextStyle(
          fontSize: 14.7,
          color: CouleursTheme.doux(context),
        ),
      ),
    );
  }
}

/// Titre de section bleu nuit, casse normale, maquette
/// Espace structure 1er déc. 2026, pour l'Espace structure
/// seulement, les pages publiques gardent _TitreSection.
class _TitreSectionEspace extends StatelessWidget {
  const _TitreSectionEspace(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 6),
          child: Text(
            texte,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        const SizedBox(height: 6),
      ],
    );
  }
}

/// Une carte blanche, des lignes séparées par un trait fin,
/// design validé 30 nov. 2026.
class _CarteGroupe extends StatelessWidget {
  const _CarteGroupe({required this.lignes});
  final List<Widget> lignes;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color.fromRGBO(13, 27, 62, 0.05),
            offset: Offset(0, 1),
            blurRadius: 3,
          ),
        ],
      ),
      child: Column(
        children: [
          for (var i = 0; i < lignes.length; i++) ...[
            if (i > 0)
              Divider(
                height: 1,
                indent: 0,
                color: CouleursTheme.ligne(context),
              ),
            lignes[i],
          ],
        ],
      ),
    );
  }
}

/// Une ligne de l'Espace structure : icône or trait fin
/// #9A7414 sur pastille gris bleu #EEF2F9, titre bleu nuit,
/// sous-titre gris quand il y en a un, chevron argent.
/// Maquette 1er déc. 2026, pas de bronze, pas de crème.
class _LigneStructure extends StatelessWidget {
  const _LigneStructure({
    required this.icone,
    this.iconeWidget,
    required this.titre,
    this.sousTitre = '',
    this.onTap,
  });
  final IconData icone;

  /// Icône sur mesure, un SVG aux couleurs intrinsèques,
  /// qui remplace l'icône Material quand elle est fournie.
  final Widget? iconeWidget;
  final String titre;

  /// Sous-titre, vide pour les lignes Membres.
  final String sousTitre;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final contenu = Padding(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
      child: Row(
        children: [
          Container(
            width: 36,
            height: 36,
            decoration: BoxDecoration(
              color: CouleursTheme.pastille(context),
              border: Border.all(color: CouleursTheme.ligne(context)),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Center(
              child: iconeWidget ??
                  Icon(
                    icone,
                    color: CouleursTheme.orIcone(context),
                    size: 18,
                  ),
            ),
          ),
          const SizedBox(width: 11),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  titre,
                  style: TextStyle(
                    fontSize: 14.7,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                if (sousTitre.isNotEmpty) ...[
                  const SizedBox(height: 2),
                  Text(
                    sousTitre,
                    style: TextStyle(
                      fontSize: 12.5,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ],
            ),
          ),
          Icon(
            Icons.chevron_right,
            size: 20,
            color: CouleursTheme.doux(context),
          ),
        ],
      ),
    );
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: contenu,
    );
  }
}

/// Membres de l'administration, tranche T14 : liste chargée
/// depuis GET /admin/membres, recherche locale par nom ou
/// matricule, toucher un membre ouvre sa fiche avec Corriger
/// Gérer les membres, une seule page, correction de suivi
/// 27 nov. 2026 : la longue liste ne vit plus en bas de
/// l'Espace structure. Recherche, impression de la liste,
/// modification et carte du membre depuis la fiche.
class PageGererMembres extends StatefulWidget {
  const PageGererMembres({
    super.key,
    required this.serviceT14,
    required this.serviceT18,
  });
  final ServiceT14 serviceT14;
  final ServiceT18 serviceT18;

  @override
  State<PageGererMembres> createState() => _PageGererMembresState();
}

/// Sous-vue d'aperçu ouverte depuis la roue radiale.
enum _ApercuMembres { cartes, csv, fiches, liste }

class _PageGererMembresState extends State<PageGererMembres> {
  var _occupe = false;
  var _charge = false;
  final _recherche = TextEditingController();
  final _defilement = ScrollController();
  var _filtre = '';
  String? _etablissementId;
  String? _fonction;
  var _roueOuverte = false;
  var _rotation = 0;
  _ApercuMembres? _apercu;

  /// Centre du bouton de la roue, en fractions de la taille
  /// de la page, déplacé au doigt et persisté en local.
  /// Null au premier usage : centre par défaut, à 41 px du
  /// bord droit et 47 px du bas.
  Offset? _centreRoueFraction;

  static const _cleRoueX = 'roue_membres_x';
  static const _cleRoueY = 'roue_membres_y';
  static const _cleLibelleTournerVu = 'roue_membres_libelle_tourner_vu';

  /// Libellé Tourner la roue, montré au premier appui qui
  /// ouvre la roue, retiré après le premier toucher du
  /// bouton de rotation et jamais remontré ensuite.
  /// Vrai par défaut, le temps de lire la préférence, pour
  /// ne pas le faire clignoter chez qui l'a déjà vu.
  var _libelleTournerVu = true;

  /// Angles de l'arc : 90, 140 et 186 degrés, rayon 126,
  /// 0 degré à droite, 90 degrés en haut. Écarts verticaux
  /// de 81 et 94 px, très au-delà de la hauteur des
  /// pastilles, aucun chevauchement à 320, 360 ou 390 px.
  static const _anglesRoue = [90.0, 140.0, 186.0];
  static const _rayonRoue = 126.0;

  /// Les 3 actions de la roue : Toutes les cartes, Exporter
  /// les fiches, Imprimer la liste. Fiches imprimables est
  /// retirée de la roue, sa fonction reste dans le code.
  static const _actionsRoue = <(_ApercuMembres, IconData)>[
    (_ApercuMembres.cartes, Icons.badge_outlined),
    (_ApercuMembres.csv, Icons.file_download_outlined),
    (_ApercuMembres.liste, LucideIcons.table),
  ];

  @override
  void initState() {
    super.initState();
    _charger();
    _chargerPositionRoue();
  }

  Future<void> _chargerPositionRoue() async {
    final prefs = await SharedPreferences.getInstance();
    final x = prefs.getDouble(_cleRoueX);
    final y = prefs.getDouble(_cleRoueY);
    final libelleVu = prefs.getBool(_cleLibelleTournerVu) ?? false;
    if (!mounted) return;
    setState(() {
      if (x != null && y != null) {
        _centreRoueFraction = Offset(x, y);
      }
      _libelleTournerVu = libelleVu;
    });
  }

  /// Appui long sur le bouton principal : retour à la
  /// position par défaut, en bas à droite, préférence
  /// effacée.
  Future<void> _reinitialiserPositionRoue() async {
    HapticFeedback.lightImpact();
    setState(() => _centreRoueFraction = null);
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_cleRoueX);
    await prefs.remove(_cleRoueY);
  }

  /// Centre borné pour que la roue ouverte tienne à
  /// l'écran : pastilles à gauche du nœud à 186 degrés,
  /// nœud du haut à 126 px au-dessus du centre.
  Offset _bornerCentreRoue(Offset centre, double largeur, double hauteur) {
    final xMin = math.min(273.0, largeur - 33);
    final xMax = math.max(xMin, largeur - 33);
    final yMin = math.min(154.0, hauteur - 41);
    final yMax = math.max(yMin, hauteur - 41);
    return Offset(
      centre.dx.clamp(xMin, xMax).toDouble(),
      centre.dy.clamp(yMin, yMax).toDouble(),
    );
  }

  Offset _centreRoue(double largeur, double hauteur) {
    final fraction = _centreRoueFraction;
    final brut = fraction == null
        ? Offset(largeur - 41, hauteur - 47)
        : Offset(fraction.dx * largeur, fraction.dy * hauteur);
    return _bornerCentreRoue(brut, largeur, hauteur);
  }

  void _deplacerRoue(Offset delta, double largeur, double hauteur) {
    final borne = _bornerCentreRoue(
      _centreRoue(largeur, hauteur) + delta,
      largeur,
      hauteur,
    );
    setState(() {
      _centreRoueFraction = Offset(borne.dx / largeur, borne.dy / hauteur);
    });
  }

  Future<void> _persisterPositionRoue() async {
    final fraction = _centreRoueFraction;
    if (fraction == null) return;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setDouble(_cleRoueX, fraction.dx);
    await prefs.setDouble(_cleRoueY, fraction.dy);
  }

  @override
  void dispose() {
    _recherche.dispose();
    _defilement.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.serviceT14.chargerMembresAdmin();
    await widget.serviceT14.chargerEtablissements();
    if (mounted) setState(() => _charge = true);
  }

  /// Membres visibles après recherche et filtres.
  List<MembreAdmin> get _visibles {
    final saisie = _filtre.trim().toLowerCase();
    var tous = widget.serviceT14.membresAdmin;
    if (_etablissementId != null) {
      tous = tous.where((m) => m.etablissementId == _etablissementId).toList();
    }
    if (_fonction != null) {
      tous = tous.where((m) => m.fonction == _fonction).toList();
    }
    if (saisie.isEmpty) return tous;
    return tous
        .where((m) =>
            m.nomComplet.toLowerCase().contains(saisie) ||
            m.matricule.toLowerCase().contains(saisie))
        .toList();
  }

  bool get _filtreActif =>
      _filtre.trim().isNotEmpty ||
      _etablissementId != null ||
      _fonction != null;

  void _effacerFiltres() {
    _recherche.clear();
    setState(() {
      _filtre = '';
      _etablissementId = null;
      _fonction = null;
    });
  }

  Future<void> _imprimer() async {
    setState(() => _occupe = true);
    final octets = await widget.serviceT18.telechargerExport(
      'membres',
      format: 'pdf',
    );
    if (!mounted) return;
    setState(() => _occupe = false);
    if (octets == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impression impossible.'))),
      );
      return;
    }
    await downloadBytesFile('membres.pdf', octets, 'application/pdf');
  }

  /// En-têtes CSV, 9 colonnes, point 7 : Nom, Matricule,
  /// Téléphone, E-mail, Établissement, Fonction, Inscrit le,
  /// Valide jusqu'au, Cotisation.
  List<String> get _entetesCsv => [
        tr('Nom'),
        tr('Matricule'),
        tr('Téléphone'),
        tr('E-mail'),
        tr('Établissement'),
        tr('Fonction'),
        tr('Inscrit le'),
        tr('Valide jusqu’au'),
        tr('Cotisation'),
      ];

  /// Ligne CSV d'un membre, mêmes 9 colonnes que l'export.
  List<String> _ligneCsv(MembreAdmin m) => [
        m.nomComplet,
        m.matricule,
        m.telephone,
        m.email,
        m.etablissement,
        m.fonction,
        m.inscritLe,
        m.valideJusqua,
        m.cotisationStatut,
      ];

  /// Exporter les fiches, 9 colonnes. Le prototype exporte
  /// les membres ciblés par la recherche et les filtres.
  Future<void> _exporterFiches() async {
    await widget.serviceT14.chargerMembresAdmin();
    final csv = construireCsv(
      _entetesCsv,
      [for (final m in _visibles) _ligneCsv(m)],
    );
    await downloadBytesFile(
      'fiches-membres.csv',
      utf8.encode(csv),
      'text/csv',
    );
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Export fait.'))),
      );
    }
  }

  void _basculerRoue() {
    if (!_roueOuverte) HapticFeedback.lightImpact();
    setState(() => _roueOuverte = !_roueOuverte);
  }

  /// Rotation de la roue, un cran à chaque toucher, haptique
  /// léger. Le premier toucher retire le libellé Tourner la
  /// roue pour de bon.
  void _tournerRoue() {
    HapticFeedback.selectionClick();
    final premier = !_libelleTournerVu;
    setState(() {
      _rotation = (_rotation + 1) % _actionsRoue.length;
      _libelleTournerVu = true;
    });
    if (premier) {
      SharedPreferences.getInstance().then(
        (prefs) => prefs.setBool(_cleLibelleTournerVu, true),
      );
    }
  }

  Future<void> _ouvrirApercu(_ApercuMembres apercu) async {
    if (!_charge) await _charger();
    if (!mounted) return;
    setState(() {
      _roueOuverte = false;
      _apercu = apercu;
    });
  }

  void _allerCartes() {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageToutesLesCartes(
          service: widget.serviceT14,
        ),
      ),
    );
  }

  void _allerFiches() {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageFichesImprimables(
          service: widget.serviceT14,
        ),
      ),
    );
  }

  void _ouvrirFiche(MembreAdmin m) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageFicheMembreAdmin(
          service: widget.serviceT14,
          membreId: m.id,
          nomInitial: m.nomComplet,
        ),
      ),
    );
  }

  Member _membreDe(MembreAdmin m) => Member(
        m.nomComplet,
        m.matricule,
        m.etablissement,
        DateTime.tryParse(m.inscritLe) ?? DateTime.now(),
        fonction: m.fonction,
        photoData: m.photo ?? '',
        validUntilOverride: DateTime.tryParse(m.valideJusqua),
        telephone: m.telephone,
        email: m.email,
        statutAdhesion: m.statutAdhesion,
      );

  String _titreApercu(_ApercuMembres apercu) {
    if (apercu == _ApercuMembres.csv) return 'fiches-membres.csv';
    return _libelleAction(apercu);
  }

  String _libelleAction(_ApercuMembres apercu) {
    switch (apercu) {
      case _ApercuMembres.cartes:
        return tr('Toutes les cartes');
      case _ApercuMembres.csv:
        return tr('Exporter les fiches');
      case _ApercuMembres.fiches:
        return tr('Fiches imprimables');
      case _ApercuMembres.liste:
        return tr('Imprimer la liste');
    }
  }

  String _sousLibelleAction(_ApercuMembres apercu) {
    switch (apercu) {
      case _ApercuMembres.cartes:
        return tr('Aperçu visuel');
      case _ApercuMembres.csv:
        return tr('Fichier CSV');
      case _ApercuMembres.fiches:
        return tr('Détails complets');
      case _ApercuMembres.liste:
        return tr('Tableau PDF');
    }
  }

  @override
  Widget build(BuildContext context) {
    final apercu = _apercu;
    return _themeBoutonsLot(
      context,
      LayoutBuilder(
        builder: (context, contraintes) {
          final largeur = contraintes.maxWidth;
          final hauteur = contraintes.maxHeight;
          // Centre du bouton, 50 par 50. Défaut : 41 px du
          // bord droit, 47 px du bas. Déplaçable au doigt,
          // position persistée.
          final centre = _centreRoue(largeur, hauteur);
          final ancrageX = centre.dx;
          final ancrageY = centre.dy;
          return Stack(
            children: [
              PageAdmin(
                titre: apercu == null
                    ? tr('Gérer les membres')
                    : _titreApercu(apercu),
                enfant:
                    apercu == null ? _corpsPrincipal() : _corpsApercu(apercu),
              ),
              if (apercu == null) ...[
                _voileRoue(),
                for (var i = 0; i < _actionsRoue.length; i++)
                  _noeudRoue(i, ancrageX, ancrageY, largeur),
                // Bouton de rotation après les nœuds, comme le
                // prototype, z-index 65, il reste au-dessus.
                _boutonRotation(ancrageX, ancrageY, largeur),
                _boutonFlottant(ancrageX, ancrageY, largeur, hauteur),
              ],
            ],
          );
        },
      ),
    );
  }

  Widget _corpsPrincipal() {
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        12,
        16,
        96 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        SectionMembresAdmin(
          service: widget.serviceT14,
          charge: _charge,
          recherche: _recherche,
          etablissementId: _etablissementId,
          fonction: _fonction,
          visibles: _visibles,
          filtreActif: _filtreActif,
          onFiltreChange: (v) => setState(() => _filtre = v),
          onEtablissementChange: (v) => setState(() => _etablissementId = v),
          onFonctionChange: (v) => setState(() => _fonction = v),
          onEffacerFiltres: _effacerFiltres,
        ),
      ],
    );
  }

  /// Voile, toucher hors de la roue la referme. Flou 2,5 px
  /// comme le prototype, teinte bleu nuit légère 0,35, 8 déc.
  /// 2026 au soir : le voile à 0,55 sans flou grisait tout
  /// l'écran en mode clair, la liste devenait terne.
  Widget _voileRoue() {
    return Positioned.fill(
      child: AnimatedOpacity(
        duration: const Duration(milliseconds: 210),
        opacity: _roueOuverte ? 1 : 0,
        child: IgnorePointer(
          ignoring: !_roueOuverte,
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTap: () => setState(() => _roueOuverte = false),
            child: BackdropFilter(
              filter: ui.ImageFilter.blur(sigmaX: 2.5, sigmaY: 2.5),
              child: Container(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.35),
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// Bouton central de rotation, au milieu du rayon, trait
  /// doré renforcé. Au premier appui qui ouvre la roue, le
  /// libellé Tourner la roue se montre à sa gauche, sans
  /// soulignement, jusqu'au premier toucher de rotation.
  Widget _boutonRotation(double ancrageX, double ancrageY, double largeur) {
    final angle = 138 * math.pi / 180;
    final centreX = ancrageX + 60 * math.cos(angle);
    final centreY = ancrageY - 60 * math.sin(angle);
    return Stack(
      children: [
        if (_roueOuverte && !_libelleTournerVu)
          Positioned(
            right: largeur - centreX + 24,
            top: centreY - 14,
            child: Container(
              key: const ValueKey('libelleTournerRoue'),
              padding: const EdgeInsets.symmetric(
                horizontal: 10,
                vertical: 6,
              ),
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(999),
                border: Border.all(
                  color: PaletteNouvelle.or,
                  width: 1.5,
                ),
              ),
              child: Text(
                tr('Tourner la roue'),
                maxLines: 1,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 11.5,
                  fontWeight: FontWeight.w600,
                  decoration: TextDecoration.none,
                ),
              ),
            ),
          ),
        AnimatedPositioned(
          duration: const Duration(milliseconds: 240),
          left: centreX - 18,
          top: centreY - 18,
          child: AnimatedOpacity(
            duration: const Duration(milliseconds: 180),
            opacity: _roueOuverte ? 1 : 0,
            child: IgnorePointer(
              ignoring: !_roueOuverte,
              child: Material(
                color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.95),
                shape: const CircleBorder(
                  side: BorderSide(
                    color: PaletteNouvelle.or,
                    width: 1.5,
                  ),
                ),
                elevation: 6,
                child: InkWell(
                  key: const ValueKey('boutonRotationRoue'),
                  customBorder: const CircleBorder(),
                  onTap: _tournerRoue,
                  child: SizedBox(
                    width: 36,
                    height: 36,
                    child: AnimatedRotation(
                      turns: _rotation * 0.25,
                      duration: const Duration(milliseconds: 300),
                      child: const Icon(
                        // Icône Lucide, 8 déc. 2026 au soir : le
                        // refresh Material ne s'affichait pas.
                        LucideIcons.rotateCw,
                        size: 16,
                        color: PaletteNouvelle.or,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ],
    );
  }

  /// Un nœud de la roue, pastille à gauche et cercle à droite.
  /// Le cercle touche l'arc par son bord droit, la pastille
  /// s'étend vers la gauche, comme dans le prototype.
  Widget _noeudRoue(
      int index, double ancrageX, double ancrageY, double largeur) {
    final (apercu, icone) = _actionsRoue[index];
    final emplacement = (index + _rotation) % _actionsRoue.length;
    final angle = _anglesRoue[emplacement] * math.pi / 180;
    final centreX =
        _roueOuverte ? ancrageX + _rayonRoue * math.cos(angle) : ancrageX;
    final centreY =
        _roueOuverte ? ancrageY - _rayonRoue * math.sin(angle) : ancrageY;
    // Largeur maximale de la pastille, calculée sur la
    // position ouverte : bord gauche gardé à 8 px au moins
    // de l'écran, à 320, 360 et 390 px, quelle que soit
    // l'action tournée à cet emplacement. Le texte trop
    // long est tronqué proprement, jamais hors écran.
    final centreOuvertX = ancrageX + _rayonRoue * math.cos(angle);
    final largeurPastilleMax =
        (centreOuvertX + 20 - 49 - 8).clamp(72.0, 220.0).toDouble();
    return AnimatedPositioned(
      duration: const Duration(milliseconds: 250),
      curve: Curves.easeOutCubic,
      right: largeur - centreX - 20,
      top: centreY - 20,
      child: AnimatedOpacity(
        duration: const Duration(milliseconds: 180),
        opacity: _roueOuverte ? 1 : 0,
        child: IgnorePointer(
          ignoring: !_roueOuverte,
          child: AnimatedScale(
            duration: const Duration(milliseconds: 250),
            scale: _roueOuverte ? 1 : 0.25,
            child: GestureDetector(
              onTap: () => _ouvrirApercu(apercu),
              child: Row(
                key: ValueKey('noeudRoue-${apercu.name}'),
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    constraints: BoxConstraints(
                      maxWidth: largeurPastilleMax,
                    ),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 7,
                    ),
                    decoration: BoxDecoration(
                      // Sombre dans les deux modes : #084FAE,
                      // bordure or fine, titre blanc,
                      // sous-titre #0B5ED7.
                      color: PaletteNouvelle.bleuNuit,
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(
                        color: PaletteNouvelle.or,
                        width: 1.5,
                      ),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          // Lot 7, diagnostic 10 déc. 2026 : libellé
                          // « Exporter les fiches » sur le nœud à
                          // 186 degrés, bord gauche 13 px hors écran
                          // à 320 px. Libellé court sous 360 px, les
                          // autres libellés et les emplacements de
                          // la roue ne changent pas.
                          apercu == _ApercuMembres.csv &&
                                  MediaQuery.sizeOf(context).width < 360
                              ? tr('Exporter fiches')
                              : _libelleAction(apercu),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          textAlign: TextAlign.right,
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 11.5,
                            fontWeight: FontWeight.w600,
                            decoration: TextDecoration.none,
                          ),
                        ),
                        Text(
                          _sousLibelleAction(apercu),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          textAlign: TextAlign.right,
                          style: const TextStyle(
                            color: PaletteNouvelle.or,
                            fontSize: 9.5,
                            fontWeight: FontWeight.w500,
                            decoration: TextDecoration.none,
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 9),
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.bleuNuit,
                      shape: BoxShape.circle,
                      border: Border.all(
                        color: PaletteNouvelle.or,
                        width: 2,
                      ),
                      boxShadow: const [
                        BoxShadow(
                          color: Colors.black26,
                          blurRadius: 10,
                          offset: Offset(0, 4),
                        ),
                      ],
                    ),
                    child: Icon(
                      icone,
                      size: 18,
                      color: PaletteNouvelle.or,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// Bouton principal, 50 px, bleu nuit à trait doré
  /// renforcé. Toucher ouvre ou ferme la roue, glisser le
  /// déplace au doigt, position persistée à la fin du
  /// glisser, appui long retour en bas à droite. Aucun
  /// point vert, compteur or quand un filtre est actif.
  Widget _boutonFlottant(
      double ancrageX, double ancrageY, double largeur, double hauteur) {
    final filtreActif = _filtreActif;
    final compteur = _visibles.length;
    return Positioned(
      left: ancrageX - 25,
      top: ancrageY - 25,
      child: GestureDetector(
        key: const ValueKey('boutonRoueMembres'),
        behavior: HitTestBehavior.opaque,
        onPanUpdate: (details) =>
            _deplacerRoue(details.delta, largeur, hauteur),
        onPanEnd: (_) => _persisterPositionRoue(),
        onLongPress: _reinitialiserPositionRoue,
        child: SizedBox(
          width: 50,
          height: 50,
          child: Stack(
            clipBehavior: Clip.none,
            children: [
              Material(
                color: PaletteNouvelle.bleuNuit,
                shape: CircleBorder(
                  side: const BorderSide(
                    color: PaletteNouvelle.or,
                    width: 2.5,
                  ),
                ),
                elevation: 8,
                child: InkWell(
                  customBorder: const CircleBorder(),
                  onTap: _basculerRoue,
                  child: Center(
                    child: AnimatedRotation(
                      turns: _roueOuverte ? 0.125 : 0,
                      duration: const Duration(milliseconds: 200),
                      child: _iconeRoue(),
                    ),
                  ),
                ),
              ),
              if (filtreActif)
                Positioned(
                  top: -1,
                  right: -1,
                  child: Container(
                    constraints: const BoxConstraints(
                      minWidth: 16,
                      minHeight: 16,
                    ),
                    padding: const EdgeInsets.symmetric(horizontal: 3),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.or,
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: Colors.white, width: 2),
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      '$compteur',
                      style: const TextStyle(
                        fontSize: 9,
                        fontWeight: FontWeight.w800,
                        color: PaletteNouvelle.bleuNuit,
                        decoration: TextDecoration.none,
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  /// Icône de la roue, 3 points autour d'un anneau central.
  Widget _iconeRoue() {
    const point = PaletteNouvelle.or;
    return SizedBox(
      width: 22,
      height: 22,
      child: Stack(
        children: [
          Positioned(
            left: 6.5,
            top: 6.5,
            child: Container(
              width: 9,
              height: 9,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                border: Border.all(color: point, width: 2),
              ),
            ),
          ),
          Positioned(
            left: 9.25,
            top: 0,
            child: Container(
              width: 3.5,
              height: 3.5,
              decoration: const BoxDecoration(
                color: point,
                shape: BoxShape.circle,
              ),
            ),
          ),
          Positioned(
            left: 18.5,
            top: 15,
            child: Container(
              width: 3.5,
              height: 3.5,
              decoration: const BoxDecoration(
                color: point,
                shape: BoxShape.circle,
              ),
            ),
          ),
          Positioned(
            left: 0,
            top: 15,
            child: Container(
              width: 3.5,
              height: 3.5,
              decoration: const BoxDecoration(
                color: point,
                shape: BoxShape.circle,
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// Sous-vue d'aperçu, retour et action principale en haut.
  Widget _corpsApercu(_ApercuMembres apercu) {
    final visibles = _visibles;
    final String sousTitre;
    final IconData actionIcone;
    final VoidCallback? action;
    switch (apercu) {
      case _ApercuMembres.cartes:
        sousTitre = '${visibles.length} ${tr('carte(s) officielle(s)')}';
        actionIcone = Icons.badge_outlined;
        action = _allerCartes;
      case _ApercuMembres.csv:
        sousTitre = '${visibles.length} ${tr('ligne(s) exportée(s)')}';
        actionIcone = Icons.file_download_outlined;
        action = _exporterFiches;
      case _ApercuMembres.fiches:
        sousTitre = '${visibles.length} ${tr('fiche(s) détaillée(s)')}';
        actionIcone = Icons.print_outlined;
        action = _allerFiches;
      case _ApercuMembres.liste:
        sousTitre =
            '${tr('Tableau PDF')} • ${visibles.length} ${tr('ligne(s)')}';
        actionIcone = Icons.print_outlined;
        action = _occupe ? null : _imprimer;
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        12,
        16,
        24 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Row(
          children: [
            RetourEcrit(onRetour: () => setState(() => _apercu = null)),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                sousTitre,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 12,
                  color: CouleursTheme.doux(context),
                ),
              ),
            ),
            const SizedBox(width: 8),
            FilledButton.icon(
              onPressed: action,
              icon: Icon(actionIcone),
              label: Text(_libelleAction(apercu)),
            ),
          ],
        ),
        const SizedBox(height: 12),
        if (visibles.isEmpty)
          _Vide(tr('Aucun membre trouvé.'))
        else if (apercu == _ApercuMembres.cartes)
          for (final m in visibles)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: InkWell(
                onTap: () => _ouvrirFiche(m),
                child: CartePremium(membre: _membreDe(m)),
              ),
            )
        else if (apercu == _ApercuMembres.csv)
          _tableauCsv(visibles)
        else if (apercu == _ApercuMembres.fiches)
          for (final m in visibles) _blocFiche(m)
        else
          _tableauListe(visibles),
      ],
    );
  }

  /// Aperçu CSV, mêmes 9 colonnes et mêmes lignes que l'export.
  /// Le vrai fichier utilise la virgule, pas le point-virgule.
  Widget _tableauCsv(List<MembreAdmin> visibles) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 10, 12, 10),
            child: Text(
              tr('Aperçu tableur CSV'),
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w600,
                color: CouleursTheme.doux(context),
              ),
            ),
          ),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: DataTable(
              headingRowColor:
                  WidgetStateProperty.all(PaletteNouvelle.bleuNuit),
              headingTextStyle: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
                fontSize: 12,
              ),
              dataTextStyle: const TextStyle(fontSize: 12),
              columns: [
                for (final h in _entetesCsv) DataColumn(label: Text(h)),
              ],
              rows: [
                for (final m in visibles)
                  DataRow(
                    cells: [
                      for (final v in _ligneCsv(m)) DataCell(Text(v)),
                    ],
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  /// Aperçu du tableau PDF, Nom, Matricule, Fonction, Rôle,
  /// Établissement, comme dans le prototype, avec le rôle
  /// réel du compte, jamais inventé.
  Widget _tableauListe(List<MembreAdmin> visibles) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      clipBehavior: Clip.antiAlias,
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: DataTable(
          headingRowColor: WidgetStateProperty.all(PaletteNouvelle.bleuNuit),
          headingTextStyle: const TextStyle(
            color: Colors.white,
            fontWeight: FontWeight.w700,
            fontSize: 12,
          ),
          dataTextStyle: const TextStyle(fontSize: 12),
          columns: [
            DataColumn(label: Text(tr('Nom'))),
            DataColumn(label: Text(tr('Matricule'))),
            DataColumn(label: Text(tr('Fonction'))),
            DataColumn(label: Text(tr('Rôle'))),
            DataColumn(label: Text(tr('Établissement'))),
          ],
          rows: [
            for (final m in visibles)
              DataRow(
                cells: [
                  DataCell(Text(m.nomComplet)),
                  DataCell(Text(m.matricule)),
                  DataCell(Text(m.fonction)),
                  DataCell(Text(m.roleCompte)),
                  DataCell(Text(m.etablissement)),
                ],
              ),
          ],
        ),
      ),
    );
  }

  /// Une fiche imprimable, mêmes champs que le document HTML.
  Widget _blocFiche(MembreAdmin m) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              m.nomComplet,
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 6),
            for (final (libelle, valeur) in [
              (tr('Matricule'), m.matricule),
              (tr('Établissement'), m.etablissement),
              (tr('Fonction'), m.fonction),
              (tr('Téléphone'), m.telephone),
              (tr('E-mail'), m.email),
              (tr('Inscrit le'), m.inscritLe),
              (tr('Valide jusqu’au'), m.valideJusqua),
              (tr('Cotisation'), m.libelleCotisation),
            ])
              Padding(
                padding: const EdgeInsets.only(bottom: 2),
                child: Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: '$libelle : ',
                        style: TextStyle(
                          color: CouleursTheme.doux(context),
                        ),
                      ),
                      TextSpan(text: valeur),
                    ],
                  ),
                  style: const TextStyle(fontSize: 13),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// Liste des membres pour le Bureau, avec recherche, fiche
/// et l'adhésion. La recherche et les filtres vivent dans
/// PageGererMembres, pour la barre de filtre actif, le
/// compteur du bouton radial et les aperçus.
class SectionMembresAdmin extends StatelessWidget {
  const SectionMembresAdmin({
    super.key,
    required this.service,
    required this.charge,
    required this.recherche,
    required this.etablissementId,
    required this.fonction,
    required this.visibles,
    required this.filtreActif,
    required this.onFiltreChange,
    required this.onEtablissementChange,
    required this.onFonctionChange,
    required this.onEffacerFiltres,
  });
  final ServiceT14 service;
  final bool charge;
  final TextEditingController recherche;
  final String? etablissementId;
  final String? fonction;
  final List<MembreAdmin> visibles;
  final bool filtreActif;
  final ValueChanged<String> onFiltreChange;
  final ValueChanged<String?> onEtablissementChange;
  final ValueChanged<String?> onFonctionChange;
  final VoidCallback onEffacerFiltres;

  @override
  Widget build(BuildContext context) {
    if (!charge) {
      return Card(
        color: CouleursTheme.carte(context),
        margin: EdgeInsets.zero,
        child: ListTile(title: Text(tr('Chargement des membres…'))),
      );
    }
    if (!service.accesAdminMembres) {
      return _Vide(tr('La liste des membres n’est pas accessible.'));
    }
    final fonctions = <String>{
      for (final m in service.membresAdmin)
        if (m.fonction.isNotEmpty) m.fonction,
    }.toList()
      ..sort();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        TextField(
          controller: recherche,
          style: TextStyle(color: CouleursTheme.encre(context)),
          decoration: InputDecoration(
            hintText: tr('Nom ou matricule du membre…'),
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide.none,
            ),
            suffixIcon: const Icon(Icons.search),
          ),
          onChanged: onFiltreChange,
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: DropdownButtonFormField<String>(
                value: etablissementId,
                style: TextStyle(color: CouleursTheme.encre(context)),
                // isExpanded, 8 déc. 2026 au soir : sans lui le
                // bouton mesure l'élément le plus long et déborde
                // à 390 px dès qu'un nom d'établissement est long.
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: tr('Établissement'),
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Tous')),
                  ),
                  for (final e in service.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: onEtablissementChange,
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: DropdownButtonFormField<String>(
                value: fonction,
                style: TextStyle(color: CouleursTheme.encre(context)),
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: tr('Fonction'),
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Toutes')),
                  ),
                  for (final f in fonctions)
                    DropdownMenuItem(value: f, child: Text(tr(f))),
                ],
                onChanged: onFonctionChange,
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        if (filtreActif)
          Container(
            padding: const EdgeInsets.symmetric(
              horizontal: 12,
              vertical: 6,
            ),
            decoration: BoxDecoration(
              color: CouleursTheme.fondDoux(context),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: PaletteNouvelle.or.withValues(alpha: 0.4),
              ),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    '${tr('Filtre actif :')} ${visibles.length} '
                    '${tr('membre(s) ciblé(s)')}',
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w500,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                TextButton(
                  onPressed: onEffacerFiltres,
                  style: TextButton.styleFrom(
                    padding: EdgeInsets.zero,
                    minimumSize: Size.zero,
                    tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                  ),
                  child: Text(
                    tr('Effacer'),
                    style: const TextStyle(
                      fontWeight: FontWeight.w700,
                      decoration: TextDecoration.underline,
                    ),
                  ),
                ),
              ],
            ),
          ),
        if (filtreActif) const SizedBox(height: 8),
        if (visibles.isEmpty)
          _Vide(tr('Aucun membre trouvé.'))
        else
          for (final m in visibles)
            Card(
              color: CouleursTheme.carte(context),
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: Icon(Icons.person_outline,
                    color: CouleursTheme.encre(context)),
                title: Text(m.nomComplet),
                subtitle: Text([
                  m.matricule,
                  if (m.etablissement.isNotEmpty) m.etablissement,
                ].join(' · ')),
                trailing: Icon(Icons.chevron_right,
                    color: CouleursTheme.doux(context)),
                onTap: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PageFicheMembreAdmin(
                        service: service,
                        membreId: m.id,
                        nomInitial: m.nomComplet,
                      ),
                    ),
                  );
                },
              ),
            ),
      ],
    );
  }
}

/// Toutes les cartes des membres, 9 points, point 7 :
/// la carte de chaque membre, toucher une carte ouvre sa fiche.
class PageToutesLesCartes extends StatefulWidget {
  const PageToutesLesCartes({super.key, required this.service});
  final ServiceT14 service;

  @override
  State<PageToutesLesCartes> createState() => _PageToutesLesCartesState();
}

class _PageToutesLesCartesState extends State<PageToutesLesCartes> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerMembresAdmin();
    if (mounted) setState(() => _charge = true);
  }

  Member _membreDe(MembreAdmin m) => Member(
        m.nomComplet,
        m.matricule,
        m.etablissement,
        DateTime.tryParse(m.inscritLe) ?? DateTime.now(),
        fonction: m.fonction,
        photoData: m.photo ?? '',
        validUntilOverride: DateTime.tryParse(m.valideJusqua),
        telephone: m.telephone,
        email: m.email,
        statutAdhesion: m.statutAdhesion,
      );

  @override
  Widget build(BuildContext context) {
    final membres = widget.service.membresAdmin;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Toutes les cartes'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : membres.isEmpty
                ? _Vide(tr('Aucun membre.'))
                : ListView(
                    padding: EdgeInsets.fromLTRB(
                      16,
                      12,
                      16,
                      24 + MediaQuery.paddingOf(context).bottom,
                    ),
                    children: [
                      for (final m in membres)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 12),
                          child: InkWell(
                            onTap: () => Navigator.of(context).push(
                              MaterialPageRoute(
                                builder: (_) => PageFicheMembreAdmin(
                                  service: widget.service,
                                  membreId: m.id,
                                  nomInitial: m.nomComplet,
                                ),
                              ),
                            ),
                            child: CartePremium(
                              membre: _membreDe(m),
                            ),
                          ),
                        ),
                    ],
                  ),
      ),
    );
  }
}

/// Fiches imprimables, 9 points, point 7 : une fiche par
/// membre, profil, carte, cotisation, avec un bouton pour
/// ouvrir le document à imprimer.
class PageFichesImprimables extends StatefulWidget {
  const PageFichesImprimables({super.key, required this.service});
  final ServiceT14 service;

  @override
  State<PageFichesImprimables> createState() => _PageFichesImprimablesState();
}

class _PageFichesImprimablesState extends State<PageFichesImprimables> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerMembresAdmin();
    if (mounted) setState(() => _charge = true);
  }

  String _e(String v) => v
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');

  Future<void> _imprimer() async {
    final membres = widget.service.membresAdmin;
    final tampon = StringBuffer(
      '<html><head><meta charset="utf-8"><style>'
      'body{font-family:sans-serif;color:#084FAE}'
      'h1{font-size:18px}h2{font-size:15px;margin:24px 0 4px}'
      'p{margin:2px 0;font-size:13px}'
      '.fiche{page-break-inside:avoid}</style></head><body>'
      '<h1>${tr('Fiches des membres')}, CONNEXION PROPHÉTIQUE</h1>',
    );
    for (final m in membres) {
      tampon.write('<div class="fiche"><h2>${_e(m.nomComplet)}</h2>'
          '<p>${tr('Matricule')} : ${_e(m.matricule)}</p>'
          '<p>${tr('Établissement')} : ${_e(m.etablissement)}</p>'
          '<p>${tr('Fonction')} : ${_e(m.fonction)}</p>'
          '<p>${tr('Téléphone')} : ${_e(m.telephone)}</p>'
          '<p>${tr('E-mail')} : ${_e(m.email)}</p>'
          '<p>${tr('Inscrit le')} : ${_e(m.inscritLe)}</p>'
          '<p>${tr('Valide jusqu’au')} : ${_e(m.valideJusqua)}</p>'
          '<p>${tr('Cotisation')} : ${_e(m.libelleCotisation)}</p></div>');
    }
    tampon.write('</body></html>');
    await openPrintDocument('fiches-membres.html', tampon.toString());
  }

  @override
  Widget build(BuildContext context) {
    final membres = widget.service.membresAdmin;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Fiches imprimables'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : ListView(
                padding: EdgeInsets.fromLTRB(
                  16,
                  12,
                  16,
                  24 + MediaQuery.paddingOf(context).bottom,
                ),
                children: [
                  Align(
                    alignment: Alignment.centerRight,
                    child: FilledButton.icon(
                      onPressed: membres.isEmpty ? null : _imprimer,
                      icon: const Icon(Icons.print_outlined),
                      label: Text(tr('Imprimer les fiches')),
                    ),
                  ),
                  const SizedBox(height: 12),
                  if (membres.isEmpty)
                    _Vide(tr('Aucun membre.'))
                  else
                    for (final m in membres)
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          title: Text(m.nomComplet),
                          subtitle: Text([
                            m.matricule,
                            if (m.etablissement.isNotEmpty) m.etablissement,
                            if (m.fonction.isNotEmpty) m.fonction,
                            m.libelleCotisation,
                          ].join(' · ')),
                          trailing: Icon(
                            Icons.chevron_right,
                            color: CouleursTheme.doux(context),
                          ),
                          onTap: () => Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => PageFicheMembreAdmin(
                                service: widget.service,
                                membreId: m.id,
                                nomInitial: m.nomComplet,
                              ),
                            ),
                          ),
                        ),
                      ),
                ],
              ),
      ),
    );
  }
}

class _TitreSection extends StatelessWidget {
  const _TitreSection(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Text(
        texte,
        style: TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      ),
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(title: Text(texte)),
    );
  }
}

class _TuileBureau extends StatelessWidget {
  const _TuileBureau(this.m);
  final MembreBureau m;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(
          Icons.person_outline,
          color: CouleursTheme.encre(context),
        ),
        title: Text(m.nom),
        subtitle: Text(
          [
            if (m.fonction.isNotEmpty) m.fonction,
            if (m.etablissement.isNotEmpty) m.etablissement,
          ].join(' · '),
        ),
      ),
    );
  }
}
