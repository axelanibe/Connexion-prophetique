// Administration comptable, 28 nov. 2026.
// Rôles et droits, journal d'audit avec avant et après,
// paramètres avec devise par défaut, référence, Eco, seuils
// d'alerte, clôture de période, soldes initiaux, import
// des historiques. Les 12 règles RG01 à RG12 restent visibles.
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

const _regles = [
  ('RG01', 'Référence unique par opération'),
  ('RG02', 'Dépense approuvée deux fois'),
  ('RG03', 'Jamais sa propre demande'),
  ('RG04', 'Écriture comptabilisée jamais supprimée'),
  ('RG05', 'Toute correction tracée'),
  ('RG06', 'Toute écriture équilibrée'),
  ('RG07', 'Taux historique conservé'),
  ('RG08', 'Transfert interne, pas une recette'),
  ('RG09', 'Période clôturée verrouillée'),
  ('RG10', 'Consolidation sans doublon'),
  ('RG11', 'Engagé distinct du payé'),
  ('RG12', 'Justificatifs conservés et protégés'),
];

class PageComptaAdmin extends StatefulWidget {
  const PageComptaAdmin({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaAdmin> createState() => _PageComptaAdminState();
}

class _PageComptaAdminState extends State<PageComptaAdmin>
    with SingleTickerProviderStateMixin {
  late final TabController _onglets;
  var _charge = false;
  var _erreur = '';
  var _roles = <ComptaRole>[];
  var _audit = <ComptaAudit>[];
  var _comptes = <ComptaCompte>[];
  var _departements = <ComptaDepartement>[];
  var _periodeAudit = '';
  ComptaParametres? _parametres;
  var _ecoActif = false;

  @override
  void initState() {
    super.initState();
    _onglets = TabController(length: 3, vsync: this);
    _charger();
  }

  @override
  void dispose() {
    _onglets.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = '';
    });
    try {
      final roles = await widget.service.roles();
      final audit = await widget.service.audit(
        periode: _periodeAudit.isEmpty ? null : _periodeAudit,
      );
      final parametres = await widget.service.parametres();
      final comptes = await widget.service.comptes();
      final departements = await widget.service.departements();
      if (!mounted) return;
      setState(() {
        _roles = roles;
        _audit = audit;
        _parametres = parametres;
        _comptes = comptes;
        _departements = departements;
        _ecoActif = parametres.ecoActif;
        _charge = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _erreur = e.toString();
        _charge = true;
      });
    }
  }

  Future<void> _basculerEco(bool valeur) async {
    setState(() => _ecoActif = valeur);
    try {
      await widget.service.modifierParametres({'eco_actif': valeur});
      if (!mounted) return;
      messageCompta(
          context,
          valeur
              ? 'Eco activé.'
              : 'Eco désactivé, il reste prêt en réglage.');
    } catch (e) {
      if (!mounted) return;
      setState(() => _ecoActif = !valeur);
      messageCompta(context, e.toString());
    }
  }

  Future<void> _cloturer() async {
    final periode = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Clôturer une période'),
        content: TextField(
          controller: periode,
          decoration: const InputDecoration(
            labelText: 'Période, AAAA-MM',
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Clôturer'),
          ),
        ],
      ),
    );
    if (ok != true || periode.text.trim().isEmpty) return;
    try {
      await widget.service.cloturerPeriode(periode.text.trim());
      if (!mounted) return;
      messageCompta(context, 'Période clôturée, verrouillée, RG09.');
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _soldeInitial() async {
    if (_comptes.isEmpty) {
      messageCompta(context, 'Aucun compte pour saisir un solde initial.');
      return;
    }
    final montant = TextEditingController();
    var compteId = _comptes.first.id;
    final devise = _comptes.first.devise;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Solde initial'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            DropdownButtonFormField<String>(
              value: compteId,
              decoration: const InputDecoration(labelText: 'Compte'),
              items: [
                for (final c in _comptes)
                  DropdownMenuItem(
                      value: c.id, child: Text('${c.nom} · ${c.devise}')),
              ],
              onChanged: (v) {
                if (v != null) compteId = v;
              },
            ),
            const SizedBox(height: 8),
            TextField(
              controller: montant,
              keyboardType:
                  const TextInputType.numberWithOptions(decimal: true),
              decoration: const InputDecoration(labelText: 'Montant'),
            ),
            const SizedBox(height: 8),
            const Text(
              'Saisi à l’ouverture, avant l’import des historiques.',
              style: TextStyle(fontSize: 13, color: Colors.black54),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () {
              if (validerMontantSaisi(montant.text) != null) {
                messageCompta(context, 'Le montant doit être positif.');
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: const Text('Enregistrer'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      final valeur = double.parse(
          montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
      await widget.service.saisirSoldeInitial(
        compteId: compteId,
        soldeInitialMinor: montantMineur(valeur, devise),
      );
      if (!mounted) return;
      messageCompta(context, 'Solde initial enregistré.');
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _importerHistorique() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: const ['csv'],
        withData: true,
      );
      final f = choix?.files.single;
      final octets = f?.bytes;
      if (octets == null || octets.isEmpty) return;
      await widget.service.importerHistorique(
          csvOctets: octets, csvNom: f!.name);
      if (!mounted) return;
      messageCompta(context, 'Historique importé.');
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _attribuerRole() async {
    final membreId = TextEditingController();
    var role = 'comptable';
    String? departementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Attribuer un rôle comptable'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: membreId,
                decoration: const InputDecoration(
                    labelText: 'Identifiant du membre'),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: role,
                decoration: const InputDecoration(labelText: 'Rôle'),
                items: const [
                  DropdownMenuItem(
                      value: 'comptable', child: Text('Comptable')),
                  DropdownMenuItem(
                      value: 'auditeur', child: Text('Auditeur')),
                  DropdownMenuItem(
                      value: 'responsable_departement',
                      child: Text('Responsable de département')),
                ],
                onChanged: (v) {
                  if (v != null) role = v;
                },
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: departementId,
                decoration: const InputDecoration(
                    labelText: 'Département, requis pour un responsable'),
                items: [
                  const DropdownMenuItem<String?>(
                    value: null,
                    child: Text('Sans département'),
                  ),
                  for (final d in _departements)
                    DropdownMenuItem<String?>(
                        value: d.id, child: Text(d.nom)),
                ],
                onChanged: (v) => departementId = v,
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
            onPressed: () {
              if (membreId.text.trim().isEmpty) {
                messageCompta(context, 'Identifiant du membre requis.');
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: const Text('Attribuer'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.creerRole({
        'membre_id': membreId.text.trim(),
        'role': role,
        'departement_id': departementId,
      });
      if (!mounted) return;
      messageCompta(context, 'Rôle attribué.');
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _retirerRole(ComptaRole role) async {
    try {
      await widget.service.supprimerRole(role.id);
      if (!mounted) return;
      messageCompta(context, 'Rôle retiré.');
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Widget _vueRoles() {
    if (_roles.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.users,
        texte: 'Aucun rôle comptable configuré.',
        actionLibelle: 'Attribuer un rôle',
        onAction: _attribuerRole,
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        const Text(
          'Contrôles appliqués côté serveur, pas seulement dans l’interface. Un administrateur technique n’est pas automatiquement approbateur comptable.',
          style: TextStyle(fontSize: 13, color: Colors.black54),
        ),
        const SizedBox(height: 8),
        FilledButton.icon(
          onPressed: _attribuerRole,
          icon: const Icon(LucideIcons.plus, size: 18),
          label: const Text('Attribuer un rôle'),
        ),
        const SizedBox(height: 8),
        for (final r in _roles)
          ComptaLigne(
            titre: r.libelle,
            sousTitre: r.droits.join(' · '),
            trailing: IconButton(
              icon: const Icon(LucideIcons.trash2, size: 18),
              tooltip: 'Retirer le rôle',
              onPressed: () => _retirerRole(r),
            ),
          ),
      ],
    );
  }

  Widget _vueAudit() {
    if (_audit.isEmpty) {
      return ListView(
        padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
        children: [
          TextFormField(
            initialValue: _periodeAudit,
            decoration: const InputDecoration(
              labelText: 'Période, AAAA-MM, vide pour tout',
              border: OutlineInputBorder(),
            ),
            onFieldSubmitted: (v) {
              _periodeAudit = v.trim();
              _charger();
            },
          ),
          const ComptaVide(
            icone: LucideIcons.history,
            texte: 'Aucune trace d’audit pour cette période.',
          ),
        ],
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        TextFormField(
          initialValue: _periodeAudit,
          decoration: const InputDecoration(
            labelText: 'Période, AAAA-MM, vide pour tout',
            border: OutlineInputBorder(),
          ),
          onFieldSubmitted: (v) {
            _periodeAudit = v.trim();
            _charger();
          },
        ),
        const SizedBox(height: 8),
        for (final a in _audit)
          ComptaLigne(
            titre: '${a.date} · ${a.auteur} · ${a.action}',
            sousTitre: [
              if (a.avant.isNotEmpty) 'Avant : ${a.avant}',
              if (a.apres.isNotEmpty) 'Après : ${a.apres}',
            ].join(' · '),
          ),
      ],
    );
  }

  Widget _vueParametres() {
    final p = _parametres;
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        if (p != null) ...[
          ComptaLigne(
              titre: 'Devise par défaut', sousTitre: p.deviseDefaut),
          ComptaLigne(
              titre: 'Devise de référence',
              sousTitre: p.deviseReference),
          ComptaLigne(
            titre: 'Exercice',
            sousTitre: p.exercice.isEmpty ? 'Non renseigné' : p.exercice,
          ),
          ComptaLigne(
            titre: 'Seuils d’alerte budget',
            sousTitre:
                '${p.seuil70} %, ${p.seuil90} %, ${p.seuil100} %',
          ),
          ComptaLigne(
            titre: 'Périodes clôturées',
            sousTitre: p.periodesCloturees.isEmpty
                ? 'Aucune'
                : p.periodesCloturees.join(', '),
          ),
        ],
        SwitchListTile(
          title: const Text('Eco, future devise régionale'),
          subtitle: const Text(
              'Prêt en réglage, à activer le jour du lancement.'),
          value: _ecoActif,
          onChanged: _basculerEco,
        ),
        const SizedBox(height: 8),
        FilledButton(
          onPressed: _cloturer,
          child: const Text('Clôturer une période'),
        ),
        const SizedBox(height: 8),
        OutlinedButton(
          onPressed: _soldeInitial,
          child: const Text('Saisir un solde initial'),
        ),
        const SizedBox(height: 8),
        OutlinedButton(
          onPressed: _importerHistorique,
          child: const Text('Importer les historiques, CSV'),
        ),
        const SizedBox(height: 8),
        const Text(
          'Démarrage : soldes initiaux saisis à l’ouverture, puis import des historiques disponibles. Cotisations, dons et versements déjà en base restent en continuité, sans ressaisie et sans double comptage, RG10.',
          style: TextStyle(fontSize: 13, color: Colors.black54),
        ),
        const ComptaTitre('Les 12 règles, toujours visibles ici'),
        for (final (code, texte) in _regles)
          ComptaLigne(titre: code, sousTitre: texte),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: 'Rôles, audit, réglages',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : Column(
                  children: [
                    TabBar(
                      controller: _onglets,
                      labelColor: const Color(0xFF0B1F3A),
                      tabs: const [
                        Tab(text: 'Rôles'),
                        Tab(text: 'Audit'),
                        Tab(text: 'Paramètres'),
                      ],
                    ),
                    Expanded(
                      child: TabBarView(
                        controller: _onglets,
                        children: [
                          _vueRoles(),
                          _vueAudit(),
                          _vueParametres(),
                        ],
                      ),
                    ),
                  ],
                ),
    );
  }
}
