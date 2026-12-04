// Structure, tranche T9, 26 nov. 2026, refonte T18, 27 nov. 2026.
// Le Bureau, accessible depuis Structure par « Voir tout le
// Bureau », la section Liaison parents et enfants, la section
// Nos établissements, et l'entrée Espace structure, réservée
// aux administrateurs. L'Espace structure affiche les 6 chiffres
// de la maquette, les 3 actions, puis les entrées des lots 1 et 2.
import 'dart:convert';

import 'package:flutter/material.dart';

import '../app_models.dart';
import '../i18n.dart';
import 'grille.dart';
import 'icones_exactes.dart';
import 'modeles_t14.dart';
import 'modeles_t15.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'page_assistant.dart';
import 'page_carte.dart';
import 'page_espace_admin.dart';
import 'page_etablissements.dart';
import '../print_doc.dart';
import 'page_fiche_membre.dart';
import 'page_scanner_presence.dart';
import 'palette.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'service_t9.dart';

/// Boutons du lot Espace structure : action principale bleu nuit
/// à texte blanc, action secondaire or foncé à texte blanc.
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
          foregroundColor: couleur(PaletteNouvelle.orFonce),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(PaletteNouvelle.orFonce),
          side: WidgetStateProperty.resolveWith(
            (etats) => etats.contains(WidgetState.disabled)
                ? null
                : const BorderSide(color: PaletteNouvelle.orFonce),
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
              style: const TextStyle(
                fontSize: 17,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.bleuNuit,
              ),
            ),
            const SizedBox(height: 8),
            ListTile(
              leading: const Icon(
                Icons.school_outlined,
                color: PaletteNouvelle.bleuNuit,
              ),
              title: Text(tr('Voir les activités')),
              onTap: () => Navigator.of(context).pop('voir'),
            ),
            if (serviceT18.accesAdmin) ...[
              ListTile(
                leading: const Icon(
                  Icons.add_outlined,
                  color: PaletteNouvelle.bleuNuit,
                ),
                title: Text(tr('Publier une activité')),
                onTap: () => Navigator.of(context).pop('publier'),
              ),
              ListTile(
                leading: const Icon(
                  Icons.calendar_month_outlined,
                  color: PaletteNouvelle.bleuNuit,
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
      color: Colors.white,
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
                    (tr('Solde'), 'solde', PaletteNouvelle.bleuNuit),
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
                            style: const TextStyle(
                              fontSize: 12,
                              color: Colors.black54,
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
                      onTap: () => setState(() => _onglet = i),
                    ),
                  ),
                ),
            ],
          ),
        ),
        Expanded(
          child: ListView(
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
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        leading: const Icon(
                          Icons.school_outlined,
                          color: PaletteNouvelle.bleuNuit,
                        ),
                        title: Text(e.nom),
                        subtitle: Text(
                          '${s.bureau.where((m) => m.etablissement == e.nom).length} ${tr(s.bureau.where((m) => m.etablissement == e.nom).length > 1 ? 'responsables' : 'responsable')}',
                        ),
                        trailing: const Icon(
                          Icons.chevron_right,
                          color: Colors.grey,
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
                        color: Colors.white,
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: const Icon(Icons.school_outlined,
                              color: PaletteNouvelle.bleuNuit),
                          title: Text(e.nom),
                          subtitle: Text(e.compteurs),
                          trailing: const Icon(
                            Icons.chevron_right,
                            color: Colors.grey,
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
                  style: TextStyle(color: Colors.grey, fontSize: 14),
                ),
                const SizedBox(height: 12),
                // Salve 28 nov. 2026 : la barre de recherche est
                // en haut de l'onglet, avant les listes.
                TextField(
                  controller: _recherche,
                  decoration: InputDecoration(
                    hintText: tr('Nom ou matricule de l’enfant…'),
                    filled: true,
                    fillColor: Colors.white,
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
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        title: Text(e.nom),
                        subtitle: Text(e.matricule),
                        trailing: TextButton(
                          onPressed: () => _demanderLien(e),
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
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        leading: const Icon(Icons.child_care_outlined,
                            color: PaletteNouvelle.bleuNuit),
                        title: Text(e.nom),
                        subtitle: Text(e.matricule),
                      ),
                    ),
                  for (final l in s.liens.where((e) => e.statut != 'valide'))
                    Card(
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        leading: const Icon(Icons.hourglass_empty_outlined,
                            color: PaletteNouvelle.bleuNuit),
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
      ],
    );
  }
}

/// Onglet visible de la page Structure, correctif global
/// 27 nov. 2026 : l'onglet actif est marqué, bleu nuit plein,
/// les autres sont blancs avec le texte bleu nuit.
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
        backgroundColor: actif ? PaletteNouvelle.bleuNuit : Colors.white,
        foregroundColor: actif ? Colors.white : PaletteNouvelle.bleuNuit,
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
        content: Text(ajoute ? tr('Responsable ajouté.') : tr('Ajout impossible.')),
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
                const Text(
                  'Colle une ligne par responsable :\n'
                  'Nom ; Fonction ; Établissement ; Contact',
                  style: TextStyle(fontSize: 13, color: Colors.black54),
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
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: Colors.white,
        title: Text(
          tr('Le Bureau'),
          style: TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        iconTheme: const IconThemeData(color: PaletteNouvelle.bleuNuit),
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
                    color: PaletteNouvelle.bleuNuit,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Contacts affichés avec accord.'),
                  style: TextStyle(fontSize: 14, color: Colors.black54),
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
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        leading: CircleAvatar(
                          radius: 28,
                          backgroundColor: PaletteNouvelle.bleuNuit,
                          child: Text(
                            _initiales(m.nom),
                            style: const TextStyle(
                              color: PaletteNouvelle.or,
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

/// Espace structure, administrateurs seulement. Les lectures
/// échouent en 403 hors périmètre, la page le dit alors.
/// T18 : les 6 chiffres de la maquette, les 3 actions, puis les
/// entrées des lots 1 et 2, puis les sections existantes.
class PageEspaceStructure extends StatefulWidget {
  const PageEspaceStructure({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.poussee = false,
  });
  final ServiceT9 service;

  /// Service T14, fiche membre côté Bureau. Sans lui, la
  /// section Membres n'apparaît pas.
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

  @override
  State<PageEspaceStructure> createState() => _PageEspaceStructureState();
}

class _PageEspaceStructureState extends State<PageEspaceStructure> {
  var _charge = false;
  var _bandeauExports = false;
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
  /// à la ligne, Exports complets.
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
          if (titre == 'Exports complets') {
            setState(() => _bandeauExports = !_bandeauExports);
          } else {
            _aConfirmer(tr(message));
          }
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
            // Correction de suivi, 27 nov. 2026 : les chiffres
            // sont en haut de l'Espace structure, et seulement
            // ici. Chaque carte s'ouvre sur son détail.
            _TitreSectionEspace(tr('Tableau de Bord')),
            GrilleChiffresAdmin(
              chiffres: serviceT18.chiffres,
              onOuvrir: _ouvrirChiffre,
            ),
            const SizedBox(height: 12),
            // Maquette 1er déc. 2026, report : les 3 actions
            // rapides sur une seule ligne, grille de 3 colonnes,
            // icône au-dessus du texte, libellés d'un mot, sans
            // chevron, après Tableau de Bord, avant Quotidien.
            _TitreSectionEspace(tr('Accès rapide')),
            _AccesRapideEspace(
              onMembres: () {
                final serviceT14 = widget.serviceT14;
                if (serviceT14 == null) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(
                      content: Text(
                        tr('Gérer les membres n’est pas disponible.'),
                      ),
                    ),
                  );
                  return;
                }
                _ouvrir(PageGererMembres(
                  serviceT14: serviceT14,
                  serviceT18: serviceT18,
                ));
              },
              onPublier: () => _ouvrir(
                PagePublierActualite(service: serviceT18),
              ),
              onScanner: () => _ouvrir(
                PageScannerPresence(service: serviceT18),
              ),
            ),
            const SizedBox(height: 12),
            _TitreSectionEspace(tr('Quotidien')),
            _CarteGroupe(
              lignes: [
                for (final entree in _entreesLot1(serviceT18))
                  _ligneEntree(entree),
              ],
            ),
            if (_bandeauExports)
              const Padding(
                padding: EdgeInsets.only(top: 12),
                child: _BandeauExports(),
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
          ],
          _TitreSectionEspace(tr('Demandes de prière à suivre')),
          if (s.demandesBureau.isEmpty)
            _CarteVide(tr('Aucune demande pour le moment.'))
          else
            for (final d in s.demandesBureau)
              Card(
                color: Colors.white,
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  title: Text(d.texte),
                  subtitle: Text(libelleStatutDemande(d.statut)),
                ),
              ),
        ],
      );
    }
    if (!widget.poussee) return _themeBoutonsLot(context, contenu);
    return _themeBoutonsLot(
      context,
      Scaffold(
        backgroundColor: PaletteNouvelle.papier,
        appBar: AppBar(
          title: Text(
            tr('Espace structure'),
            style: TextStyle(color: PaletteNouvelle.bleuNuit),
          ),
          backgroundColor: Colors.white,
          foregroundColor: PaletteNouvelle.bleuNuit,
          actions: [
            BoutonAssistantEntete(
              onPressed: () => ouvrirAssistantLot(context),
            ),
            const SizedBox(width: 8),
          ],
        ),
        body: contenu,
      ),
    );
  }

  /// Entrées du lot 1, sauf « Camp » qui regroupe Prochain
  /// camp, Inscriptions et Badges, salve 28 nov. 2026 : trois
  /// tuiles pour une seule activité, une seule entrée reste.
  /// Maquette 1er déc. 2026 : Présences et Attestations
  /// n'ont pas d'écran dédié, la page est null, le toucher
  /// dit « écran à confirmer » ; Exports complets montre
  /// le bandeau de la maquette, pas une page.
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
          'Présences',
          'Présences des membres',
          Icons.check_circle_outlined,
          null,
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
          'Attestations',
          'Attestations et certificats',
          Icons.workspace_premium_outlined,
          null,
          null,
        ),
        (
          'Journal d’audit',
          'Traçabilité des actions, à confirmer',
          Icons.history_outlined,
          PageAuditAdmin(service: service),
          null,
        ),
        (
          'Exports complets',
          'Membres, présences et inscriptions',
          Icons.download_outlined,
          null,
          'Exports complets : export demandé, à confirmer.',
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
      ];
}

/// Bandeau vert des Exports complets, maquette 1er déc. 2026 :
/// fond #ecfdf5, texte #059669, affiché quand on touche la
/// ligne, pas une SnackBar.
class _BandeauExports extends StatelessWidget {
  const _BandeauExports();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFFECFDF5),
        borderRadius: BorderRadius.circular(13),
      ),
      padding: const EdgeInsets.fromLTRB(13, 11, 13, 11),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(Icons.check, size: 18, color: Color(0xFF059669)),
          const SizedBox(width: 9),
          Expanded(
            child: Text(
              tr('Exports complets : export demandé, à confirmer.'),
              style: const TextStyle(
                fontSize: 14.7,
                fontWeight: FontWeight.w600,
                color: Color(0xFF059669),
              ),
            ),
          ),
        ],
      ),
    );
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
        color: Colors.white,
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
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.bleuNuit,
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

  /// Sous-titre, vide pour les lignes d'Accès rapide.
  final String sousTitre;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Padding(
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
            const Icon(
              Icons.chevron_right,
              size: 20,
              color: Color(0xFF8FA3BC),
            ),
          ],
        ),
      ),
    );
  }
}

/// Accès rapide de l'Espace structure, maquette 1er déc. 2026,
/// report : 3 tuiles sur une seule ligne, grille de 3 colonnes,
/// icône or #9A7414 sur pastille gris bleu #EEF2F9 au-dessus
/// du libellé d'un mot, sans chevron, comme les cartes de
/// thème de la maquette. Hauteur fixe 96 px, jamais un ratio.
class _AccesRapideEspace extends StatelessWidget {
  const _AccesRapideEspace({
    required this.onMembres,
    required this.onPublier,
    required this.onScanner,
  });
  final VoidCallback onMembres;
  final VoidCallback onPublier;
  final VoidCallback onScanner;

  @override
  Widget build(BuildContext context) {
    final tuiles = [
      (Icons.group_outlined, tr('Membres')),
      (Icons.edit_outlined, tr('Publier')),
      (Icons.qr_code_scanner_outlined, tr('Scanner')),
    ];
    final rappels = [onMembres, onPublier, onScanner];
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      // Sans padding explicite, la grille reprend le padding
      // du MediaQuery ambiant : la coquille y ajoute 120 px
      // en bas, margeBasseCoquille, ce qui gonflait la grille
      // à 216 px et laissait 120 px de vide sous les tuiles,
      // soit 132 px jusqu'au titre Quotidien en ligne.
      padding: EdgeInsets.zero,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 3,
        mainAxisSpacing: 10,
        crossAxisSpacing: 10,
        mainAxisExtent: 96,
      ),
      itemCount: tuiles.length,
      itemBuilder: (context, i) {
        final tuile = tuiles[i];
        return InkWell(
          onTap: rappels[i],
          borderRadius: BorderRadius.circular(16),
          child: Container(
            decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              border: Border.all(color: CouleursTheme.ligne(context)),
              borderRadius: BorderRadius.circular(16),
            ),
            padding: const EdgeInsets.fromLTRB(6, 8, 6, 8),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  width: 40,
                  height: 40,
                  decoration: BoxDecoration(
                    color: CouleursTheme.pastille(context),
                    border: Border.all(color: CouleursTheme.ligne(context)),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(
                    tuile.$1,
                    color: CouleursTheme.orIcone(context),
                    size: 18,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  tuile.$2,
                  textAlign: TextAlign.center,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ],
            ),
          ),
        );
      },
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

class _PageGererMembresState extends State<PageGererMembres> {
  var _occupe = false;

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

  /// Exporter les fiches, 9 points, point 7 : 9 colonnes,
  /// Nom, Matricule, Téléphone, E-mail, Établissement,
  /// Fonction, Inscrit le, Valide jusqu'au, Cotisation.
  Future<void> _exporterFiches() async {
    await widget.serviceT14.chargerMembresAdmin();
    final csv = construireCsv(
      const [
        'Nom',
        'Matricule',
        'Téléphone',
        'E-mail',
        'Établissement',
        'Fonction',
        'Inscrit le',
        'Valide jusqu’au',
        'Cotisation',
      ],
      [
        for (final m in widget.serviceT14.membresAdmin)
          [
            m.nomComplet,
            m.matricule,
            m.telephone,
            m.email,
            m.etablissement,
            m.fonction,
            m.inscritLe,
            m.valideJusqua,
            m.cotisationStatut,
          ],
      ],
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

  @override
  Widget build(BuildContext context) {
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Gérer les membres'),
        enfant: ListView(
          padding: EdgeInsets.fromLTRB(
              16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
          children: [
            Wrap(
              spacing: 8,
              runSpacing: 8,
              alignment: WrapAlignment.end,
              children: [
                OutlinedButton.icon(
                  onPressed: () => Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PageToutesLesCartes(
                        service: widget.serviceT14,
                      ),
                    ),
                  ),
                  icon: const Icon(Icons.badge_outlined),
                  label: Text(tr('Toutes les cartes')),
                ),
                OutlinedButton.icon(
                  onPressed: _exporterFiches,
                  icon: const Icon(Icons.file_download_outlined),
                  label: Text(tr('Exporter les fiches')),
                ),
                OutlinedButton.icon(
                  onPressed: () => Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PageFichesImprimables(
                        service: widget.serviceT14,
                      ),
                    ),
                  ),
                  icon: const Icon(Icons.print_outlined),
                  label: Text(tr('Fiches imprimables')),
                ),
                OutlinedButton.icon(
                  onPressed: _occupe ? null : _imprimer,
                  icon: const Icon(Icons.print_outlined),
                  label: Text(_occupe ? 'Impression…' : tr('Imprimer la liste')),
                ),
              ],
            ),
            const SizedBox(height: 12),
            SectionMembresAdmin(service: widget.serviceT14),
          ],
        ),
      ),
    );
  }
}

/// Liste des membres pour le Bureau, avec recherche, fiche
/// et l'adhésion.
class SectionMembresAdmin extends StatefulWidget {
  const SectionMembresAdmin({super.key, required this.service});
  final ServiceT14 service;

  @override
  State<SectionMembresAdmin> createState() => _SectionMembresAdminState();
}

class _SectionMembresAdminState extends State<SectionMembresAdmin> {
  var _charge = false;
  final _recherche = TextEditingController();
  var _filtre = '';
  String? _etablissementId;
  String? _fonction;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEtablissements();
    if (mounted) setState(() => _charge = true);
  }

  List<MembreAdmin> get _visibles {
    final saisie = _filtre.trim().toLowerCase();
    var tous = widget.service.membresAdmin;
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

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return Card(
        color: Colors.white,
        margin: EdgeInsets.zero,
        child: ListTile(title: Text(tr('Chargement des membres…'))),
      );
    }
    if (!widget.service.accesAdminMembres) {
      return _Vide(tr('La liste des membres n’est pas accessible.'));
    }
    final visibles = _visibles;
    final fonctions = <String>{
      for (final m in widget.service.membresAdmin)
        if (m.fonction.isNotEmpty) m.fonction,
    }.toList()
      ..sort();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        TextField(
          controller: _recherche,
          decoration: InputDecoration(
            hintText: tr('Nom ou matricule du membre…'),
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide.none,
            ),
            suffixIcon: const Icon(Icons.search),
          ),
          onChanged: (v) => setState(() => _filtre = v),
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: DropdownButtonFormField<String>(
                value: _etablissementId,
                decoration: InputDecoration(
                  labelText: tr('Établissement'),
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: Colors.white,
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Tous')),
                  ),
                  for (final e in widget.service.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: (v) => setState(() => _etablissementId = v),
              ),
            ),
            const SizedBox(width: 8),
            Expanded(
              child: DropdownButtonFormField<String>(
                value: _fonction,
                decoration: InputDecoration(
                  labelText: tr('Fonction'),
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: Colors.white,
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Toutes')),
                  ),
                  for (final f in fonctions)
                    DropdownMenuItem(value: f, child: Text(tr(f))),
                ],
                onChanged: (v) => setState(() => _fonction = v),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        if (visibles.isEmpty)
          _Vide(tr('Aucun membre trouvé.'))
        else
          for (final m in visibles)
            Card(
              color: Colors.white,
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: const Icon(Icons.person_outline,
                    color: PaletteNouvelle.bleuNuit),
                title: Text(m.nomComplet),
                subtitle: Text([
                  m.matricule,
                  if (m.etablissement.isNotEmpty) m.etablissement,
                ].join(' · ')),
                trailing: const Icon(Icons.chevron_right, color: Colors.grey),
                onTap: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => PageFicheMembreAdmin(
                        service: widget.service,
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

  EtatCarte _etatDe(MembreAdmin m) => switch (m.statutAdhesion) {
        'validee' => EtatCarte.validee,
        'en_attente' => EtatCarte.enAttente,
        _ => EtatCarte.verrouillee,
      };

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
                              etat: _etatDe(m),
                              apercuDebloque: false,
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
      'body{font-family:sans-serif;color:#0B1F3A}'
      'h1{font-size:18px}h2{font-size:15px;margin:24px 0 4px}'
      'p{margin:2px 0;font-size:13px}'
      '.fiche{page-break-inside:avoid}</style></head><body>'
      '<h1>Fiches des membres, CONNEXION PROPHÉTIQUE</h1>',
    );
    for (final m in membres) {
      tampon.write('<div class="fiche"><h2>${_e(m.nomComplet)}</h2>'
          '<p>Matricule : ${_e(m.matricule)}</p>'
          '<p>Établissement : ${_e(m.etablissement)}</p>'
          '<p>Fonction : ${_e(m.fonction)}</p>'
          '<p>Téléphone : ${_e(m.telephone)}</p>'
          '<p>E-mail : ${_e(m.email)}</p>'
          '<p>Inscrit le : ${_e(m.inscritLe)}</p>'
          '<p>Valide jusqu’au : ${_e(m.valideJusqua)}</p>'
          '<p>Cotisation : ${_e(m.libelleCotisation)}</p></div>');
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
                        color: Colors.white,
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          title: Text(m.nomComplet),
                          subtitle: Text([
                            m.matricule,
                            if (m.etablissement.isNotEmpty) m.etablissement,
                            if (m.fonction.isNotEmpty) m.fonction,
                            m.libelleCotisation,
                          ].join(' · ')),
                          trailing: const Icon(
                            Icons.chevron_right,
                            color: Colors.grey,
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
        style: const TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w800,
          color: PaletteNouvelle.bleuNuit,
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
      color: Colors.white,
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
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading:
            const Icon(Icons.person_outline, color: PaletteNouvelle.bleuNuit),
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
