// Journal comptable, 28 nov. 2026.
// Journaux par type, plan comptable, grand livre par compte,
// balance générale avec totaux débit et crédit, RG06.
// Nouvelle écriture avec contrôle d'équilibre affiché,
// extourne avec motif, jamais de suppression, RG04 et RG05.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

/// Journaux du serveur : recettes, dépenses, banque, caisse,
/// od pour les opérations diverses.
List<(String, String)> get _journaux => [
      ('recettes', tr('Recettes')),
      ('depenses', tr('Dépenses')),
      ('banque', tr('Banque')),
      ('caisse', tr('Caisse')),
      ('od', tr('Opérations diverses')),
    ];

class PageComptaJournal extends StatefulWidget {
  const PageComptaJournal({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaJournal> createState() => _PageComptaJournalState();
}

class _PageComptaJournalState extends State<PageComptaJournal>
    with SingleTickerProviderStateMixin {
  late final TabController _onglets;
  var _charge = false;
  var _erreur = '';
  var _ecritures = <ComptaEcriture>[];
  var _plan = <ComptaComptePlan>[];
  var _grandLivre = <ComptaComptePlan>[];
  var _balance = <String, dynamic>{};
  String? _journal;
  String _periode = '';

  @override
  void initState() {
    super.initState();
    _onglets = TabController(length: 4, vsync: this);
    final maintenant = DateTime.now();
    _periode =
        '${maintenant.year}-${maintenant.month.toString().padLeft(2, '0')}';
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
      final ecritures = await widget.service.journal(
        journal: _journal,
        periode: _periode.isEmpty ? null : _periode,
      );
      final plan = await widget.service.plan();
      final grandLivre = await widget.service.grandLivre(periode: _periode);
      final balance = await widget.service.balance(periode: _periode);
      if (!mounted) return;
      setState(() {
        _ecritures = ecritures;
        _plan = plan;
        _grandLivre = grandLivre;
        _balance = balance;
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

  Future<void> _nouvelleEcriture() async {
    final lignes = <Map<String, dynamic>>[];
    final libelle = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _DialogEcriture(
        libelle: libelle,
        lignes: lignes,
        plan: _plan,
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.creerEcriture({
        'libelle': libelle.text.trim(),
        'date': DateTime.now().toIso8601String().substring(0, 10),
        'lignes': lignes,
      });
      if (!mounted) return;
      messageCompta(context, tr('Écriture enregistrée.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _extourner(ComptaEcriture e) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Extourner ${e.reference}'),
        content: TextField(
          controller: motif,
          decoration: InputDecoration(
            labelText: tr('Motif, obligatoire'),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () {
              if (validerMotifRejet(motif.text) != null) {
                messageCompta(context, tr('Le motif est obligatoire.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Extourner')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.extournerEcriture(e.id, motif.text.trim());
      if (!mounted) return;
      messageCompta(context, tr('Contre écriture enregistrée.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Widget _vueJournal() {
    if (_ecritures.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.bookOpen,
        texte: tr('Aucune écriture sur cette période.'),
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        for (final e in _ecritures)
          ComptaCarte(
            enfant: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        '${e.reference} · ${e.libelle}',
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                    ),
                    if (!e.equilibree)
                      Text(
                        tr('Déséquilibrée'),
                        style: const TextStyle(
                            color: Colors.red, fontWeight: FontWeight.w700),
                      ),
                  ],
                ),
                const SizedBox(height: 4),
                for (final l in e.lignes)
                  Text(
                    '${l.compteCode} · ${l.compteNom} · Débit ${formaterMontant(l.debitMinor, 'XOF')} · Crédit ${formaterMontant(l.creditMinor, 'XOF')}',
                    style: const TextStyle(fontSize: 13),
                  ),
                const SizedBox(height: 4),
                Text(
                  'Total débit ${formaterMontant(e.totalDebit, 'XOF')} · Total crédit ${formaterMontant(e.totalCredit, 'XOF')}',
                  style: const TextStyle(
                      fontSize: 13, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 8),
                OutlinedButton(
                  onPressed: () => _extourner(e),
                  child: Text(tr('Extourner')),
                ),
              ],
            ),
          ),
      ],
    );
  }

  Future<void> _nouveauPlan() async {
    final code = TextEditingController();
    final libelle = TextEditingController();
    var type = 'actif';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Nouveau compte du plan')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: code,
              decoration: InputDecoration(labelText: tr('Code, unique')),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: libelle,
              decoration: InputDecoration(labelText: tr('Libellé')),
            ),
            const SizedBox(height: 8),
            DropdownButtonFormField<String>(
              value: type,
              decoration: InputDecoration(labelText: tr('Type')),
              items: [
                DropdownMenuItem(value: 'actif', child: Text(tr('Actif'))),
                DropdownMenuItem(value: 'passif', child: Text(tr('Passif'))),
                DropdownMenuItem(value: 'fonds', child: Text(tr('Fonds'))),
                DropdownMenuItem(value: 'produit', child: Text(tr('Produit'))),
                DropdownMenuItem(value: 'charge', child: Text(tr('Charge'))),
              ],
              onChanged: (v) {
                if (v != null) type = v;
              },
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () {
              if (code.text.trim().isEmpty ||
                  libelle.text.trim().isEmpty) {
                messageCompta(context, tr('Code et libellé requis.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Créer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.creerPlan({
        'code': code.text.trim(),
        'libelle': libelle.text.trim(),
        'type': type,
      });
      if (!mounted) return;
      messageCompta(context, tr('Compte du plan créé.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _modifierPlan(ComptaComptePlan compte) async {
    if (compte.id.isEmpty) {
      messageCompta(context, tr('Ce compte du plan ne peut pas être modifié.'));
      return;
    }
    final libelle = TextEditingController(text: compte.nom);
    var actif = compte.actif;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Modifier ${compte.code}'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: libelle,
              decoration: InputDecoration(labelText: tr('Libellé')),
            ),
            const SizedBox(height: 8),
            SwitchListTile(
              title: Text(tr('Actif')),
              value: actif,
              onChanged: (v) => actif = v,
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () {
              if (libelle.text.trim().isEmpty) {
                messageCompta(context, tr('Le libellé est requis.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Enregistrer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.modifierPlan(compte.id, {
        'libelle': libelle.text.trim(),
        'actif': actif,
      });
      if (!mounted) return;
      messageCompta(context, tr('Compte du plan modifié.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Widget _vuePlan() {
    if (_plan.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.listOrdered,
        texte: tr('Plan comptable vide.'),
        actionLibelle: tr('Nouveau compte du plan'),
        onAction: _nouveauPlan,
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        FilledButton.icon(
          onPressed: _nouveauPlan,
          icon: const Icon(LucideIcons.plus, size: 18),
          label: Text(tr('Nouveau compte du plan')),
        ),
        const SizedBox(height: 8),
        for (final c in _plan)
          ComptaLigne(
            titre: '${c.code} · ${c.nom}',
            sousTitre: c.type,
            trailing: IconButton(
              icon: const Icon(LucideIcons.pencil, size: 18),
              tooltip: tr('Modifier'),
              onPressed: () => _modifierPlan(c),
            ),
          ),
      ],
    );
  }

  Widget _vueGrandLivre() {
    if (_grandLivre.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.bookMarked,
        texte: tr('Grand livre vide pour cette période.'),
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        for (final c in _grandLivre)
          ComptaLigne(
            titre: '${c.code} · ${c.nom}',
            sousTitre:
                'Débit ${formaterMontant(c.soldeDebitMinor, 'XOF')} · Crédit ${formaterMontant(c.soldeCreditMinor, 'XOF')}',
          ),
      ],
    );
  }

  Widget _vueBalance() {
    final lignes = <ComptaComptePlan>[];
    final brut = _balance['lignes'] ?? _balance['comptes'];
    if (brut is List) {
      for (final e in brut) {
        if (e is Map) {
          lignes.add(ComptaComptePlan.depuisJson(
              Map<String, dynamic>.from(e)));
        }
      }
    }
    final totalDebit = lignes.fold(0, (s, c) => s + c.soldeDebitMinor);
    final totalCredit = lignes.fold(0, (s, c) => s + c.soldeCreditMinor);
    if (lignes.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.scale,
        texte: tr('Balance vide pour cette période.'),
      );
    }
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        for (final c in lignes)
          ComptaLigne(
            titre: '${c.code} · ${c.nom}',
            sousTitre:
                'Débit ${formaterMontant(c.soldeDebitMinor, 'XOF')} · Crédit ${formaterMontant(c.soldeCreditMinor, 'XOF')}',
          ),
        ComptaLigne(
          titre: tr('Total'),
          sousTitre:
              'Débit ${formaterMontant(totalDebit, 'XOF')} · Crédit ${formaterMontant(totalCredit, 'XOF')}',
        ),
        Padding(
          padding: const EdgeInsets.only(top: 8),
          child: Text(
            totalDebit == totalCredit
                ? tr('Balance équilibrée.')
                : tr('Balance déséquilibrée, à régulariser.'),
            style: TextStyle(
              fontWeight: FontWeight.w700,
              color: totalDebit == totalCredit
                  ? const Color(0xFF14532D)
                  : Colors.red,
            ),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: 'Journal comptable',
      actions: [
        IconButton(
          icon: const Icon(LucideIcons.plus, size: 20),
          tooltip: tr('Nouvelle écriture'),
          onPressed: _nouvelleEcriture,
        ),
      ],
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : Column(
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(20, 12, 20, 4),
                      child: Row(
                        children: [
                          Expanded(
                            child: DropdownButton<String>(
                              value: _journal,
                              hint: Text(tr('Tous journaux')),
                              isExpanded: true,
                              items: [
                                for (final (valeur, libelle) in _journaux)
                                  DropdownMenuItem(
                                      value: valeur, child: Text(libelle)),
                              ],
                              onChanged: (v) {
                                setState(() => _journal = v);
                                _charger();
                              },
                            ),
                          ),
                          const SizedBox(width: 12),
                          SizedBox(
                            width: 120,
                            child: TextFormField(
                              initialValue: _periode,
                              decoration: InputDecoration(
                                labelText: tr('Période'),
                                border: const OutlineInputBorder(),
                              ),
                              onFieldSubmitted: (v) {
                                _periode = v.trim();
                                _charger();
                              },
                            ),
                          ),
                        ],
                      ),
                    ),
                    TabBar(
                      controller: _onglets,
                      labelColor: const Color(0xFF0B152B),
                      tabs: [
                        Tab(text: tr('Journal')),
                        Tab(text: tr('Plan')),
                        Tab(text: tr('Grand livre')),
                        Tab(text: tr('Balance')),
                      ],
                    ),
                    Expanded(
                      child: TabBarView(
                        controller: _onglets,
                        children: [
                          _vueJournal(),
                          _vuePlan(),
                          _vueGrandLivre(),
                          _vueBalance(),
                        ],
                      ),
                    ),
                  ],
                ),
    );
  }
}

/// Dialogue de nouvelle écriture : deux lignes débit et
/// crédit, contrôle d'équilibre affiché en direct, RG06.
class _DialogEcriture extends StatefulWidget {
  const _DialogEcriture({
    required this.libelle,
    required this.lignes,
    required this.plan,
  });
  final TextEditingController libelle;
  final List<Map<String, dynamic>> lignes;
  final List<ComptaComptePlan> plan;

  @override
  State<_DialogEcriture> createState() => _DialogEcritureState();
}

class _DialogEcritureState extends State<_DialogEcriture> {
  final _debitCompte = TextEditingController();
  final _debitMontant = TextEditingController();
  final _creditCompte = TextEditingController();
  final _creditMontant = TextEditingController();

  int get _debit =>
      int.tryParse(_debitMontant.text.trim().replaceAll(' ', '')) ?? 0;
  int get _credit =>
      int.tryParse(_creditMontant.text.trim().replaceAll(' ', '')) ?? 0;
  bool get _equilibre => _debit > 0 && _debit == _credit;

  @override
  void dispose() {
    _debitCompte.dispose();
    _debitMontant.dispose();
    _creditCompte.dispose();
    _creditMontant.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AlertDialog(
      title: Text(tr('Nouvelle écriture')),
      content: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: widget.libelle,
              decoration: InputDecoration(labelText: tr('Libellé')),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _debitCompte,
              decoration: InputDecoration(
                  labelText: tr('Compte débité, code')),
              onChanged: (_) => setState(() {}),
            ),
            TextField(
              controller: _debitMontant,
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                  labelText: tr('Débit, unités mineures')),
              onChanged: (_) => setState(() {}),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _creditCompte,
              decoration: InputDecoration(
                  labelText: tr('Compte crédité, code')),
              onChanged: (_) => setState(() {}),
            ),
            TextField(
              controller: _creditMontant,
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                  labelText: tr('Crédit, unités mineures')),
              onChanged: (_) => setState(() {}),
            ),
            const SizedBox(height: 12),
            Text(
              _equilibre
                  ? tr('Équilibrée, donc enregistrable.')
                  : 'Débit $_debit, crédit $_credit : l’écriture doit être équilibrée, RG06.',
              style: TextStyle(
                fontWeight: FontWeight.w600,
                color: _equilibre ? const Color(0xFF14532D) : Colors.red,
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
          onPressed: _equilibre
              ? () {
                  widget.lignes.addAll([
                    {
                      'compte_code': _debitCompte.text.trim(),
                      'debit_minor': _debit,
                      'credit_minor': 0,
                    },
                    {
                      'compte_code': _creditCompte.text.trim(),
                      'debit_minor': 0,
                      'credit_minor': _credit,
                    },
                  ]);
                  Navigator.of(context).pop(true);
                }
              : null,
          child: Text(tr('Enregistrer')),
        ),
      ],
    );
  }
}
