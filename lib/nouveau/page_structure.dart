// Structure, tranche T9, 26 nov. 2026, refonte T18, 27 nov. 2026.
// Le Bureau, accessible depuis Structure par « Voir tout le
// Bureau », la section Liaison parents et enfants, la section
// Nos établissements, et l'entrée Espace structure, réservée
// aux administrateurs. L'Espace structure affiche les 6 chiffres
// de la maquette, les 3 actions, puis les entrées des lots 1 et 2.
import 'dart:convert';

import 'package:flutter/material.dart';

import '../app_models.dart';
import 'accueil_partage.dart';
import 'grille.dart';
import 'modeles_t14.dart';
import 'modeles_t15.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'page_carte.dart';
import 'page_espace_admin.dart';
import 'page_annonces_audio_admin.dart';
import 'page_demarche.dart';
import 'page_etablissements.dart';
import 'page_scanner_presence.dart';
import '../print_doc.dart';
import 'page_fiche_membre.dart';
import 'palette.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'service_t9.dart';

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
            ? 'Demande envoyée. Un responsable la valide.'
            : 'Impossible pour le moment.'),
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
              title: const Text('Voir les activités'),
              onTap: () => Navigator.of(context).pop('voir'),
            ),
            if (serviceT18.accesAdmin) ...[
              ListTile(
                leading: const Icon(
                  Icons.add_outlined,
                  color: PaletteNouvelle.bleuNuit,
                ),
                title: const Text('Publier une activité'),
                onTap: () => Navigator.of(context).pop('publier'),
              ),
              ListTile(
                leading: const Icon(
                  Icons.calendar_month_outlined,
                  color: PaletteNouvelle.bleuNuit,
                ),
                title: const Text('Planification'),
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
              const _TitreSection('Transparence financière'),
              Row(
                children: [
                  for (final (libelle, cle, couleur)
                      in <(String, String, Color)>[
                    ('Entrées', 'entrees', const Color(0xFF15803D)),
                    ('Dépenses', 'depenses', const Color(0xFFB91C1C)),
                    ('Solde', 'solde', PaletteNouvelle.bleuNuit),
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
                      libelle: const [
                        'Le Bureau',
                        'Établissements',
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
                const _TitreSection('Le Bureau'),
                if (s.bureau.isEmpty)
                  const _Vide('À confirmer.')
                else
                  for (final m in s.bureau.take(3)) _TuileBureau(m),
                TextButton.icon(
                  onPressed: () => _ouvrirBureau(),
                  icon: const Icon(Icons.groups_outlined),
                  label: const Text('Voir tout le Bureau'),
                ),
                const SizedBox(height: 8),
                // Salve 28 nov. 2026 : les établissements
                // s'affichent dans Le Bureau comme dans Nos
                // établissements, un toucher ouvre le bureau de
                // cet établissement.
                if (serviceT18 != null &&
                    serviceT18.etablissements.isNotEmpty) ...[
                  const _TitreSection('Établissements'),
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
                          '${s.bureau.where((m) => m.etablissement == e.nom).length} responsable(s)',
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
                  const _TitreSection('Établissements'),
                  if (serviceT18.etablissements.isEmpty)
                    const _Vide('Aucun établissement pour le moment.')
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
                const Text(
                  'Le parent lié au compte de son enfant suit ses résultats et ses autres informations.',
                  style: TextStyle(color: Colors.grey, fontSize: 14),
                ),
                const SizedBox(height: 12),
                // Salve 28 nov. 2026 : la barre de recherche est
                // en haut de l'onglet, avant les listes.
                TextField(
                  controller: _recherche,
                  decoration: InputDecoration(
                    hintText: 'Nom ou matricule de l’enfant…',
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
                  const _Vide('Aucun membre trouvé.')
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
                          child: const Text('Demander le lien'),
                        ),
                      ),
                    ),
                const SizedBox(height: 12),
                if (s.enfants.isEmpty && s.liens.isEmpty)
                  const _Vide('Aucun enfant lié pour le moment.')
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
                        subtitle: Text('En attente de validation'),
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
          title: const Text('Ajouter un responsable'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: nom,
                  decoration: const InputDecoration(labelText: 'Nom'),
                ),
                TextField(
                  controller: fonction,
                  decoration: const InputDecoration(labelText: 'Fonction'),
                ),
                TextField(
                  controller: contact,
                  decoration: const InputDecoration(
                    labelText: 'Contact (facultatif)',
                  ),
                ),
                CheckboxListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Contact affiché publiquement'),
                  value: contactPublic,
                  onChanged: (v) => setEtat(() => contactPublic = v ?? false),
                ),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  decoration: const InputDecoration(
                    labelText: 'Établissement (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    const DropdownMenuItem(
                      value: null,
                      child: Text('Structure'),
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
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Ajouter'),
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
        content: Text(ajoute ? 'Responsable ajouté.' : 'Ajout impossible.'),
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
          title: const Text('Importer un fichier'),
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
                  decoration: const InputDecoration(
                    labelText: 'Établissement (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    const DropdownMenuItem(
                      value: null,
                      child: Text('Structure'),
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
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Importer'),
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
        const SnackBar(content: Text('Aucune ligne valable.')),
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
              ? '${importees.length} responsable(s) importé(s).'
              : 'Import impossible.',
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
          title: const Text('Déplacer ce bureau'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String?>(
                value: sourceId,
                decoration: const InputDecoration(
                  labelText: 'Bureau à déplacer',
                  border: OutlineInputBorder(),
                ),
                items: [
                  const DropdownMenuItem(
                    value: null,
                    child: Text('Structure'),
                  ),
                  for (final e in widget.serviceT18.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: (v) => setEtat(() => sourceId = v),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: destinationId,
                decoration: const InputDecoration(
                  labelText: 'Destination',
                  border: OutlineInputBorder(),
                ),
                items: [
                  const DropdownMenuItem(
                    value: null,
                    child: Text('Structure'),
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
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Déplacer'),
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
          deplace ? 'Bureau déplacé.' : 'Déplacement impossible.',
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
        title: const Text(
          'Le Bureau',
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
                const Text(
                  'Le Bureau',
                  style: TextStyle(
                    fontFamily: 'Cinzel',
                    fontSize: 28,
                    fontWeight: FontWeight.w700,
                    color: PaletteNouvelle.bleuNuit,
                  ),
                ),
                const SizedBox(height: 4),
                const Text(
                  'Contacts affichés avec accord.',
                  style: TextStyle(fontSize: 14, color: Colors.black54),
                ),
                const SizedBox(height: 16),
                SingleChildScrollView(
                  padding: EdgeInsets.zero,
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      for (final (valeur, libelle) in [
                        (null, 'Tous'),
                        ('Structure', 'Structure'),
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
                        label: const Text('Ajouter'),
                      ),
                      OutlinedButton.icon(
                        onPressed: _importer,
                        icon: const Icon(Icons.upload_file_outlined),
                        label: const Text('Importer un fichier'),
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
                        label: const Text('Nominations'),
                      ),
                      OutlinedButton.icon(
                        onPressed: _deplacer,
                        icon: const Icon(Icons.move_up_outlined),
                        label: const Text('Déplacer ce bureau'),
                      ),
                    ],
                  ),
                ],
                const SizedBox(height: 16),
                if (visibles.isEmpty)
                  const _Vide('Aucun responsable pour ce filtre.')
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
/// Maquette appliquée, 29 nov. 2026 : le même contenu sert
/// d'accueil admin sur l'onglet Accueil et d'Espace structure.
/// L'accueil admin n'affiche pas les demandes de prière, les
/// sujets restent privés par e-mail.
class PageEspaceStructure extends StatelessWidget {
  const PageEspaceStructure({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.onEvenementsModifies,
    this.onSupprimerCompte,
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

  /// Rechargement de l'accueil après une modification des activités.
  final VoidCallback? onEvenementsModifies;

  /// Suppression du compte, depuis les Paramètres.
  final VoidCallback? onSupprimerCompte;

  /// Vrai quand la page est poussée depuis la page Structure :
  /// une AppBar avec flèche retour s'affiche alors. En
  /// destination (Plus, tiroir), le chevron de la coquille
  /// suffit, pas de double barre.
  final bool poussee;

  @override
  Widget build(BuildContext context) {
    final contenu = ContenuAccueilAdmin(
      service: service,
      serviceT14: serviceT14,
      serviceT18: serviceT18,
      onOuvrirCamps: onOuvrirCamps,
      onEvenementsModifies: onEvenementsModifies,
      onSupprimerCompte: onSupprimerCompte,
      afficherStructure: true,
      afficherDemandes: true,
    );
    if (!poussee) return contenu;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: const Text(
          'Espace structure',
          style: TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: contenu,
    );
  }
}

/// Accueil admin, onglet Accueil pour les administrateurs,
/// maquette écran 1, 29 nov. 2026 : mêmes chiffres, actions et
/// sections que l'Espace structure, sans les demandes de prière.
class PageAccueilAdmin extends StatelessWidget {
  const PageAccueilAdmin({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.onEvenementsModifies,
    this.onSupprimerCompte,
  });
  final ServiceT9 service;
  final ServiceT14? serviceT14;
  final ServiceT18? serviceT18;
  final VoidCallback? onOuvrirCamps;
  final VoidCallback? onEvenementsModifies;
  final VoidCallback? onSupprimerCompte;

  @override
  Widget build(BuildContext context) {
    return ContenuAccueilAdmin(
      service: service,
      serviceT14: serviceT14,
      serviceT18: serviceT18,
      onOuvrirCamps: onOuvrirCamps,
      onEvenementsModifies: onEvenementsModifies,
      onSupprimerCompte: onSupprimerCompte,
      afficherStructure: false,
    );
  }
}

/// Contenu partagé de l'accueil admin et de l'Espace structure.
class ContenuAccueilAdmin extends StatefulWidget {
  const ContenuAccueilAdmin({
    super.key,
    required this.service,
    this.serviceT14,
    this.serviceT18,
    this.onOuvrirCamps,
    this.onEvenementsModifies,
    this.onSupprimerCompte,
    this.afficherDemandes = false,
    this.afficherStructure = true,
  });
  final ServiceT9 service;
  final ServiceT14? serviceT14;
  final ServiceT18? serviceT18;
  final VoidCallback? onOuvrirCamps;
  final VoidCallback? onEvenementsModifies;
  final VoidCallback? onSupprimerCompte;

  /// Demandes de prière à suivre, Espace structure seulement.
  final bool afficherDemandes;

  /// Faux pour l'accueil admin, 29 nov. 2026 : la partie
  /// Structure vit dans l'Espace structure, pas sur l'accueil.
  final bool afficherStructure;

  @override
  State<ContenuAccueilAdmin> createState() => _ContenuAccueilAdminState();
}

class _ContenuAccueilAdminState extends State<ContenuAccueilAdmin> {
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
    // Salutation de l'accueil admin, 29 nov. 2026 : le profil
    // doit être chargé ici, sinon s.membre reste null et la
    // salutation ne rend rien.
    await widget.service.chargerMembre();
    await widget.service.chargerEspaceStructure();
    await widget.serviceT18?.chargerTableauDeBord();
    if (mounted) setState(() => _charge = true);
  }

  void _ouvrir(Widget page) {
    Navigator.of(context).push(
      MaterialPageRoute(builder: (_) => page),
    );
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
      contenu = const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: Text(
            'Espace structure, réservé aux administrateurs.',
            textAlign: TextAlign.center,
          ),
        ),
      );
    } else {
      // Accueil réorganisé, 29 nov. 2026 : la partie Structure
      // vit dans l'Espace structure, pas sur l'accueil. Les
      // listes d'entrées restent définies une seule fois,
      // _choisir les compose par titre, dans l'ordre demandé.
      final structure = widget.afficherStructure;
      final lot1 = serviceT18 == null
          ? const <(String, IconData, Widget)>[]
          : _entreesLot1(serviceT18);
      final lot2 = serviceT18 == null
          ? const <(String, IconData, Widget)>[]
          : _entreesLot2(serviceT18);
      final toutes = [...lot1, ...lot2];
      final chiffres = serviceT18 == null
          ? const <ChiffreAdmin>[]
          : structure
              ? serviceT18.chiffres
              : serviceT18.chiffres
                  .where((c) => c.libelle != 'Établissements')
                  .toList();
      final liste = ListView(
        controller: _defilement,
        padding: EdgeInsets.fromLTRB(
          16,
          12,
          16,
          (structure ? 24 : Grille.basBoutonAssistant) +
              MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          if (serviceT18 != null) ...[
            if (!structure) ...[
              SalutationAccueil(membre: s.membre),
              const SizedBox(height: 16),
            ],
            // Correction de suivi, 27 nov. 2026 : les chiffres
            // sont en haut de l'Espace structure, et seulement
            // ici. Chaque carte s'ouvre sur son détail.
            const _TitreSection('En chiffres'),
            GrilleChiffresAdmin(
              chiffres: chiffres,
              onOuvrir: _ouvrirChiffre,
            ),
            const SizedBox(height: 16),
            if (!structure) const _TitreSection('Actions rapides'),
            // Salve 28 nov. 2026 : « Valider les paiements »
            // ouvrait la même page que « Comptabilité », la
            // validation vit déjà dans la Comptabilité, une
            // seule entrée reste.
            _ActionAdmin(
              icone: Icons.group_outlined,
              libelle: 'Gérer les membres',
              onTap: () {
                final serviceT14 = widget.serviceT14;
                if (serviceT14 == null) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('Gérer les membres n’est pas disponible.'),
                    ),
                  );
                  return;
                }
                _ouvrir(PageGererMembres(
                  serviceT14: serviceT14,
                  serviceT18: serviceT18,
                ));
              },
            ),
            _ActionAdmin(
              icone: Icons.post_add_outlined,
              libelle: 'Publier une actualité',
              onTap: () => _ouvrir(PagePublierActualite(service: serviceT18)),
            ),
            _ActionAdmin(
              icone: Icons.qr_code_scanner_outlined,
              libelle: 'Scanner QR · Encaisser espèces',
              onTap: () => _ouvrir(PageScannerPresence(service: serviceT18)),
            ),
            const SizedBox(height: 16),
            if (structure) ...[
              const _TitreSection('Quotidien'),
              for (final (titre, icone, page) in lot1)
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
              const SizedBox(height: 16),
              const _TitreSection('Établissements'),
              for (final (titre, icone, page) in _choisir(toutes, const [
                'Nos établissements',
                'Département scolaire',
                'Tremplin professionnel',
                'Liens parent-enfant',
              ]))
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
              const SizedBox(height: 16),
              const _TitreSection('Gouvernance et réglages'),
              for (final (titre, icone, page) in _choisir(toutes, const [
                'Administrateurs',
                'Nominations',
                'Élections',
                'Planning des responsables',
                'Démarche administrative',
              ]))
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
            ] else ...[
              const _TitreSection('Au quotidien'),
              for (final (titre, icone, page) in _choisir(toutes, const [
                'Comptabilité',
                'Actualités',
                'Annonces audio',
                'Camp',
                'Présences',
                'Documents',
              ]))
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
              const SizedBox(height: 16),
              const _TitreSection('Gouvernance'),
              for (final (titre, icone, page) in _choisir(toutes, const [
                'Administrateurs',
                'Nominations',
                'Élections',
                'Planning des responsables',
                'Journal d’audit',
                'Exports complets',
              ]))
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
              const SizedBox(height: 16),
              const _TitreSection('Mes démarches'),
              for (final (titre, icone, page) in _choisir(toutes, const [
                'Démarche administrative',
                'Attestations',
              ]))
                _EntreeAdmin(
                  titre: titre,
                  icone: icone,
                  onTap: () => _ouvrir(page),
                ),
            ],
            const SizedBox(height: 16),
            if (!structure) const PiedPageAccueil(),
          ],
          if (widget.afficherDemandes) ...[
            const _TitreSection('Demandes de prière à suivre'),
            if (s.demandesBureau.isEmpty)
              const _Vide('Aucune demande pour le moment.')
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
        ],
      );
      contenu = structure ? liste : ContenuCentre(enfant: liste);
    }
    return contenu;
  }

  /// Compose une section à partir des listes définies une
  /// seule fois, dans l'ordre des titres demandés. Un titre
  /// absent est ignoré, jamais d'erreur.
  List<(String, IconData, Widget)> _choisir(
    List<(String, IconData, Widget)> entrees,
    List<String> titres,
  ) {
    final parTitre = {for (final e in entrees) e.$1: e};
    return [
      for (final titre in titres)
        if (parTitre.containsKey(titre)) parTitre[titre]!,
    ];
  }

  /// Entrées du lot 1, sauf « Camp » qui regroupe Prochain
  /// camp, Inscriptions et Badges, salve 28 nov. 2026 : trois
  /// tuiles pour une seule activité, une seule entrée reste.
  List<(String, IconData, Widget)> _entreesLot1(ServiceT18 service) => [
        (
          'Comptabilité',
          Icons.account_balance_outlined,
          PageComptabiliteAdmin(service: service),
        ),
        (
          'Actualités',
          Icons.newspaper_outlined,
          PageActualitesAdmin(service: service),
        ),
        (
          'Annonces audio',
          Icons.audiotrack_outlined,
          const PageAnnoncesAudioAdmin(),
        ),
        (
          'Camp',
          Icons.event_outlined,
          PageCampAdmin(
            service: service,
            onOuvrirCamps: widget.onOuvrirCamps,
            onEvenementsModifies: widget.onEvenementsModifies,
          ),
        ),
        (
          'Présences',
          Icons.check_circle_outlined,
          PagePresencesAdmin(service: service),
        ),
        (
          'Documents',
          Icons.folder_outlined,
          PageDocumentsAdmin(service: service),
        ),
        (
          'Attestations',
          Icons.workspace_premium_outlined,
          PageAttestationsAdmin(service: service),
        ),
        (
          'Journal d’audit',
          Icons.history_outlined,
          PageAuditAdmin(service: service),
        ),
        (
          'Exports complets',
          Icons.download_outlined,
          PageExportsAdmin(
            service: service,
            serviceT14: widget.serviceT14 ?? ServiceT14Reel(),
          ),
        ),
      ];

  /// Entrées du lot 2. Paramètres n'y est plus, 29 nov. 2026 :
  /// sa place est dans le tiroir, accessible à chaque membre ;
  /// « Réglages des notifications » faisait double emploi avec
  /// l'onglet Notifications des Paramètres, mêmes 15 catégories.
  List<(String, IconData, Widget)> _entreesLot2(ServiceT18 service) => [
        (
          'Administrateurs',
          Icons.admin_panel_settings_outlined,
          PageAdministrateurs(service: service),
        ),
        (
          'Nominations',
          Icons.badge_outlined,
          PageNominationsAdmin(service: service),
        ),
        (
          'Élections',
          Icons.how_to_vote_outlined,
          PageElectionsAdmin(service: service),
        ),
        (
          'Liens parent-enfant',
          Icons.family_restroom_outlined,
          PageLiensAdmin(service: service),
        ),
        (
          'Département scolaire',
          Icons.school_outlined,
          PageDepartementScolaire(service: service),
        ),
        (
          'Tremplin professionnel',
          Icons.work_outline,
          PageTremplinBureau(service: service),
        ),
        (
          'Planning des responsables',
          Icons.calendar_month_outlined,
          PagePlanningResponsables(service: service),
        ),
        (
          'Nos établissements',
          Icons.business_outlined,
          PageEtablissements(service: service, poussee: true),
        ),
        (
          'Démarche administrative',
          Icons.description_outlined,
          const PageDemarches(poussee: true),
        ),
      ];
}

/// Une des 3 actions de la maquette, en ligne.
class _ActionAdmin extends StatelessWidget {
  const _ActionAdmin({
    required this.icone,
    required this.libelle,
    required this.onTap,
  });
  final IconData icone;
  final String libelle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(icone, color: PaletteNouvelle.bleuNuit),
        title: Text(
          libelle,
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
        trailing: const Icon(Icons.chevron_right, color: Colors.grey),
        onTap: onTap,
      ),
    );
  }
}

/// Une entrée de l'Espace structure, lot 1 ou lot 2.
class _EntreeAdmin extends StatelessWidget {
  const _EntreeAdmin({
    required this.titre,
    required this.icone,
    required this.onTap,
  });
  final String titre;
  final IconData icone;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: Icon(icone, color: PaletteNouvelle.bleuNuit),
        title: Text(titre),
        trailing: const Icon(Icons.chevron_right, color: Colors.grey),
        onTap: onTap,
      ),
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
        const SnackBar(content: Text('Impression impossible.')),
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
        const SnackBar(content: Text('Export fait.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: 'Gérer les membres',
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
                label: const Text('Toutes les cartes'),
              ),
              OutlinedButton.icon(
                onPressed: _exporterFiches,
                icon: const Icon(Icons.file_download_outlined),
                label: const Text('Exporter les fiches'),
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
                label: const Text('Fiches imprimables'),
              ),
              OutlinedButton.icon(
                onPressed: _occupe ? null : _imprimer,
                icon: const Icon(Icons.print_outlined),
                label: Text(_occupe ? 'Impression…' : 'Imprimer la liste'),
              ),
            ],
          ),
          const SizedBox(height: 12),
          SectionMembresAdmin(service: widget.serviceT14),
        ],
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
      return const Card(
        color: Colors.white,
        margin: EdgeInsets.zero,
        child: ListTile(title: Text('Chargement des membres…')),
      );
    }
    if (!widget.service.accesAdminMembres) {
      return const _Vide('La liste des membres n’est pas accessible.');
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
            hintText: 'Nom ou matricule du membre…',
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
                decoration: const InputDecoration(
                  labelText: 'Établissement',
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: Colors.white,
                ),
                items: [
                  const DropdownMenuItem(
                    value: null,
                    child: Text('Tous'),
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
                decoration: const InputDecoration(
                  labelText: 'Fonction',
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: Colors.white,
                ),
                items: [
                  const DropdownMenuItem(
                    value: null,
                    child: Text('Toutes'),
                  ),
                  for (final f in fonctions)
                    DropdownMenuItem(value: f, child: Text(f)),
                ],
                onChanged: (v) => setState(() => _fonction = v),
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        if (visibles.isEmpty)
          const _Vide('Aucun membre trouvé.')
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
    return PageAdmin(
      titre: 'Toutes les cartes',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : membres.isEmpty
              ? const _Vide('Aucun membre.')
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
    return PageAdmin(
      titre: 'Fiches imprimables',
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
                    label: const Text('Imprimer les fiches'),
                  ),
                ),
                const SizedBox(height: 12),
                if (membres.isEmpty)
                  const _Vide('Aucun membre.')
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
