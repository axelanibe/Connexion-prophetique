// Nouvelle opération, 28 nov. 2026.
// Formulaires recette et dépense en vrai Form avec
// validateurs par champ. Devise XOF par défaut, CAD, USD,
// EUR, XAF, ECO affiché bientôt et non sélectionnable tant
// qu'inactif. Justificatif par sélecteur de fichier en
// octets sur le web, obligatoire pour la dépense.
import '../i18n.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaNouvelle extends StatefulWidget {
  const PageComptaNouvelle({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaNouvelle> createState() => _PageComptaNouvelleState();
}

class _PageComptaNouvelleState extends State<PageComptaNouvelle>
    with SingleTickerProviderStateMixin {
  late final TabController _onglets;

  @override
  void initState() {
    super.initState();
    _onglets = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _onglets.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: tr('Nouvelle opération'),
      enfant: Column(
        children: [
          TabBar(
            controller: _onglets,
            labelColor: const Color(0xFF0B1F3A),
            tabs: [
              Tab(text: tr('Recette')),
              Tab(text: tr('Dépense')),
            ],
          ),
          Expanded(
            child: TabBarView(
              controller: _onglets,
              children: [
                _FormulaireOperation(
                  service: widget.service,
                  estDepense: false,
                ),
                _FormulaireOperation(
                  service: widget.service,
                  estDepense: true,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _FormulaireOperation extends StatefulWidget {
  const _FormulaireOperation(
      {required this.service, required this.estDepense});
  final ServiceCompta service;
  final bool estDepense;

  @override
  State<_FormulaireOperation> createState() => _FormulaireOperationState();
}

class _FormulaireOperationState extends State<_FormulaireOperation> {
  final _formulaire = GlobalKey<FormState>();
  final _montant = TextEditingController();
  final _libelle = TextEditingController();
  final _beneficiaire = TextEditingController();
  final _date = TextEditingController();
  final _activite = TextEditingController();
  var _devise = 'XOF';
  var _categorie = '';
  var _enCours = false;
  // Le serveur exige compte_id : sans compte choisi, la
  // création échoue en 400. Premier compte présélectionné.
  List<ComptaCompte> _comptes = const [];
  String? _compteId;
  // Département et activité, écrans 04 et 05 de la maquette :
  // facultatifs, le serveur accepte nul, mais proposés ici.
  List<ComptaDepartement> _departements = const [];
  String? _departementId;
  List<int>? _justificatifOctets;
  String? _justificatifNom;

  @override
  void initState() {
    super.initState();
    final maintenant = DateTime.now();
    _date.text =
        '${maintenant.year}-${maintenant.month.toString().padLeft(2, '0')}-${maintenant.day.toString().padLeft(2, '0')}';
    _categorie =
        widget.estDepense ? categoriesDepenses.first : categoriesRecettes.first;
    widget.service.comptes().then((comptes) {
      if (!mounted) return;
      setState(() {
        _comptes = comptes;
        if (_compteId == null && comptes.isNotEmpty) {
          _compteId = comptes.first.id;
        }
      });
    }).catchError((_) {});
    widget.service.departements().then((departements) {
      if (!mounted) return;
      setState(() => _departements = departements);
    }).catchError((_) {});
  }

  @override
  void dispose() {
    _montant.dispose();
    _libelle.dispose();
    _beneficiaire.dispose();
    _date.dispose();
    _activite.dispose();
    super.dispose();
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
      if (mounted) messageCompta(context, tr('Choix du fichier impossible.'));
    }
  }

  Future<void> _envoyer() async {
    final sansJustificatif =
        validerJustificatifDepense(_justificatifOctets != null);
    if (widget.estDepense && sansJustificatif != null) {
      messageCompta(context, sansJustificatif);
      return;
    }
    if (!_formulaire.currentState!.validate()) return;
    final montantSaisi = double.parse(
        _montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
    setState(() => _enCours = true);
    try {
      if (widget.estDepense) {
        await widget.service.creerDepense(
          montantMinor: montantMineur(montantSaisi, _devise),
          devise: _devise,
          categorie: _categorie,
          dateOperation: _date.text.trim(),
          departementId: _departementId,
          activite: _activite.text.trim().isEmpty
              ? null
              : _activite.text.trim(),
          compteId: _compteId,
          libelle: _libelle.text.trim(),
          beneficiaire: _beneficiaire.text.trim().isEmpty
              ? null
              : _beneficiaire.text.trim(),
          justificatifOctets: _justificatifOctets!,
          justificatifNom: _justificatifNom ?? 'justificatif',
        );
      } else {
        await widget.service.creerRecette(
          montantMinor: montantMineur(montantSaisi, _devise),
          devise: _devise,
          categorie: _categorie,
          dateOperation: _date.text.trim(),
          departementId: _departementId,
          activite: _activite.text.trim().isEmpty
              ? null
              : _activite.text.trim(),
          compteId: _compteId,
          libelle: _libelle.text.trim(),
          justificatifOctets: _justificatifOctets,
          justificatifNom: _justificatifNom,
        );
      }
      if (!mounted) return;
      messageCompta(
          context,
          widget.estDepense
              ? tr('Demande envoyée en validation.')
              : tr('Recette enregistrée.'));
      Navigator.of(context).pop();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    } finally {
      if (mounted) setState(() => _enCours = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final categories =
        widget.estDepense ? categoriesDepenses : categoriesRecettes;
    return Form(
      key: _formulaire,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        children: [
          if (widget.estDepense)
            Text(
              tr('Elle part en demande. Deux validations distinctes seront exigées, jamais par le demandeur lui-même, jamais deux fois par la même personne.'),
              style: TextStyle(fontSize: 13, color: Colors.black54),
            ),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: TextFormField(
                  controller: _montant,
                  keyboardType:
                      const TextInputType.numberWithOptions(decimal: true),
                  decoration: InputDecoration(
                    labelText: tr('Montant'),
                    border: OutlineInputBorder(),
                  ),
                  validator: validerMontantSaisi,
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: DropdownButtonFormField<String>(
                  value: _devise,
                  decoration: InputDecoration(
                    labelText: tr('Devise'),
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final d in devisesCompta)
                      DropdownMenuItem(value: d, child: Text(d)),
                    DropdownMenuItem(
                      value: 'ECO',
                      enabled: false,
                      child: Text(tr('ECO, bientôt')),
                    ),
                  ],
                  onChanged: (v) {
                    if (v == null) return;
                    setState(() => _devise = v);
                  },
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _libelle,
            decoration: InputDecoration(
              labelText: tr('Libellé'),
              border: OutlineInputBorder(),
            ),
            validator: validerLibelle,
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String>(
            value: _categorie,
            decoration: InputDecoration(
              labelText: tr('Catégorie'),
              border: OutlineInputBorder(),
            ),
            items: [
              for (final c in categories)
                DropdownMenuItem(value: c, child: Text(tr(c))),
            ],
            onChanged: (v) {
              if (v == null) return;
              setState(() => _categorie = v);
            },
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String>(
            value: _compteId,
            decoration: const InputDecoration(
              labelText: 'Compte',
              border: OutlineInputBorder(),
            ),
            items: [
              for (final c in _comptes)
                DropdownMenuItem(value: c.id, child: Text(c.nom)),
            ],
            validator: (v) =>
                v == null || v.isEmpty ? tr('Le compte est obligatoire.') : null,
            onChanged: (v) {
              if (v == null) return;
              setState(() => _compteId = v);
            },
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String?>(
            value: _departementId,
            decoration: InputDecoration(
              labelText: tr('Département, facultatif'),
              border: OutlineInputBorder(),
            ),
            items: [
              DropdownMenuItem<String?>(
                value: null,
                child: Text(tr('Sans département')),
              ),
              for (final d in _departements)
                DropdownMenuItem<String?>(
                    value: d.id, child: Text(d.nom)),
            ],
            onChanged: (v) => setState(() => _departementId = v),
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _activite,
            decoration: InputDecoration(
              labelText: tr('Activité, facultatif'),
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _date,
            decoration: InputDecoration(
              labelText: tr('Date, AAAA-MM-JJ'),
              border: OutlineInputBorder(),
            ),
            validator: (v) => (v ?? '').trim().isEmpty
                ? tr('La date est obligatoire.')
                : null,
          ),
          if (widget.estDepense) ...[
            const SizedBox(height: 12),
            TextFormField(
              controller: _beneficiaire,
              decoration: InputDecoration(
                labelText: tr('Bénéficiaire ou fournisseur'),
                border: OutlineInputBorder(),
              ),
              validator: (v) => (v ?? '').trim().isEmpty
                  ? tr('Le bénéficiaire est obligatoire.')
                  : null,
            ),
          ],
          const SizedBox(height: 16),
          ComptaLigne(
            titre: _justificatifNom ?? 'Justificatif',
            sousTitre: widget.estDepense
                ? tr('Obligatoire pour une dépense')
                : tr('Facultatif pour une recette'),
            trailing: const Icon(LucideIcons.paperclip, size: 18),
            onTap: _choisirJustificatif,
          ),
          if (widget.estDepense && _justificatifOctets == null)
            Padding(
              padding: EdgeInsets.only(top: 6),
              child: Text(
                tr('Sans justificatif, l’envoi est refusé.'),
                style: TextStyle(fontSize: 12, color: Colors.red),
              ),
            ),
          const SizedBox(height: 20),
          FilledButton(
            onPressed: _enCours ? null : _envoyer,
            child: _enCours
                ? const SizedBox(
                    height: 18,
                    width: 18,
                    child: CircularProgressIndicator(strokeWidth: 2),
                  )
                : Text(widget.estDepense
                    ? tr('Envoyer en validation')
                    : tr('Enregistrer la recette')),
          ),
        ],
      ),
    );
  }
}
