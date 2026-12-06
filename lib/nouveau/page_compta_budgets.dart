// Budgets, 28 nov. 2026.
// Liste et détail : prévu, engagé, payé, disponible,
// barres, alertes 70, 90, 100. RG11, engagé distinct du payé.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaBudgets extends StatefulWidget {
  const PageComptaBudgets({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaBudgets> createState() => _PageComptaBudgetsState();
}

class _PageComptaBudgetsState extends State<PageComptaBudgets> {
  var _charge = false;
  var _erreur = '';
  var _budgets = <ComptaBudget>[];
  var _periode = '';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = '';
    });
    try {
      final budgets = await widget.service.budgets(
        periode: _periode.isEmpty ? null : _periode,
      );
      if (!mounted) return;
      setState(() {
        _budgets = budgets;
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

  Future<void> _nouveauBudget() async {
    final departements = await widget.service
        .departements()
        .catchError((_) => <ComptaDepartement>[]);
    if (!mounted) return;
    final nom = TextEditingController();
    final annee = TextEditingController(
        text: DateTime.now().year.toString());
    final mois = TextEditingController();
    final montant = TextEditingController();
    final activite = TextEditingController();
    var type = 'annuel';
    var devise = 'XOF';
    String? departementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Nouveau budget')),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nom,
                decoration: InputDecoration(labelText: tr('Nom')),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: type,
                decoration: InputDecoration(labelText: tr('Type')),
                items: [
                  DropdownMenuItem(value: 'annuel', child: Text(tr('Annuel'))),
                  DropdownMenuItem(value: 'mensuel', child: Text(tr('Mensuel'))),
                  DropdownMenuItem(
                      value: 'departement', child: Text(tr('Département'))),
                  DropdownMenuItem(
                      value: 'activite', child: Text(tr('Activité'))),
                ],
                onChanged: (v) {
                  if (v != null) type = v;
                },
              ),
              const SizedBox(height: 8),
              TextField(
                controller: annee,
                keyboardType: TextInputType.number,
                decoration: InputDecoration(labelText: tr('Année')),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: mois,
                keyboardType: TextInputType.number,
                decoration: InputDecoration(
                    labelText: tr('Mois, 1 à 12, vide pour annuel')),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: montant,
                keyboardType:
                    const TextInputType.numberWithOptions(decimal: true),
                decoration: InputDecoration(labelText: tr('Montant')),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: devise,
                decoration: InputDecoration(labelText: tr('Devise')),
                items: [
                  for (final d in devisesCompta)
                    DropdownMenuItem(value: d, child: Text(d)),
                ],
                onChanged: (v) {
                  if (v != null) devise = v;
                },
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: departementId,
                decoration: InputDecoration(
                    labelText: tr('Département, facultatif')),
                items: [
                  DropdownMenuItem<String?>(
                    value: null,
                    child: Text(tr('Sans département')),
                  ),
                  for (final d in departements)
                    DropdownMenuItem<String?>(
                        value: d.id, child: Text(d.nom)),
                ],
                onChanged: (v) => departementId = v,
              ),
              const SizedBox(height: 8),
              TextField(
                controller: activite,
                decoration: InputDecoration(
                    labelText: tr('Activité, facultatif')),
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
              if (nom.text.trim().isEmpty ||
                  validerMontantSaisi(montant.text) != null ||
                  int.tryParse(annee.text.trim()) == null) {
                messageCompta(context, tr('Nom, année et montant requis.'));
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
      final valeur = double.parse(
          montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
      await widget.service.creerBudget({
        'nom': nom.text.trim(),
        'type': type,
        'departement_id': departementId,
        'activite':
            activite.text.trim().isEmpty ? null : activite.text.trim(),
        'annee': int.parse(annee.text.trim()),
        'mois': mois.text.trim().isEmpty
            ? null
            : int.parse(mois.text.trim()),
        'montant_minor': montantMineur(valeur, devise),
        'devise': devise,
      });
      if (!mounted) return;
      messageCompta(context, tr('Budget créé.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: 'Budgets',
      actions: [
        IconButton(
          icon: const Icon(LucideIcons.plus, size: 20),
          tooltip: tr('Nouveau budget'),
          onPressed: _nouveauBudget,
        ),
      ],
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : _budgets.isEmpty
                  ? ComptaVide(
                      icone: LucideIcons.chartPie,
                      texte: tr('Aucun budget défini.'),
                    )
                  : RefreshIndicator(
                      onRefresh: _charger,
                      child: ListView(
                        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                        children: [
                          Text(
                            tr('Les demandes approuvées non payées comptent dans les engagements, sans être confondues avec les paiements.'),
                            style: const TextStyle(
                                fontSize: 13, color: Colors.black54),
                          ),
                          const SizedBox(height: 8),
                          TextFormField(
                            initialValue: _periode,
                            decoration: InputDecoration(
                              labelText: tr('Période, AAAA-MM, vide pour tout'),
                              border: const OutlineInputBorder(),
                            ),
                            onFieldSubmitted: (v) {
                              _periode = v.trim();
                              _charger();
                            },
                          ),
                          const SizedBox(height: 8),
                          for (final b in _budgets)
                            ComptaCarte(
                              onTap: () => Navigator.of(context).push(
                                MaterialPageRoute(
                                  builder: (_) => PageComptaDetailBudget(
                                    service: widget.service,
                                    budget: b,
                                  ),
                                ),
                              ),
                              enfant: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      Expanded(
                                        child: Text(
                                          b.nom,
                                          style: const TextStyle(
                                              fontWeight: FontWeight.w700),
                                        ),
                                      ),
                                      if (b.alerte != null)
                                        Container(
                                          padding: const EdgeInsets.symmetric(
                                              horizontal: 8, vertical: 3),
                                          decoration: BoxDecoration(
                                            color: const Color(0xFFFDE3E0),
                                            borderRadius:
                                                BorderRadius.circular(999),
                                          ),
                                          child: Text(
                                            b.alerte!,
                                            style: const TextStyle(
                                              fontSize: 12,
                                              fontWeight: FontWeight.w700,
                                              color: Color(0xFF7A1A12),
                                            ),
                                          ),
                                        ),
                                    ],
                                  ),
                                  const SizedBox(height: 6),
                                  Text(
                                    'Disponible ${formaterMontant(b.disponibleMinor, b.devise)} sur ${formaterMontant(b.prevuMinor, b.devise)}',
                                    style: const TextStyle(
                                        fontSize: 13, color: Colors.black54),
                                  ),
                                  const SizedBox(height: 8),
                                  ComptaBarre(b.consommePct),
                                  const SizedBox(height: 4),
                                  Text(
                                    '${b.consommePct} % ${tr('consommé')}',
                                    style: const TextStyle(fontSize: 12),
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

/// Détail d'un budget : prévu, engagé, payé, disponible.
class PageComptaDetailBudget extends StatefulWidget {
  const PageComptaDetailBudget(
      {super.key, required this.service, required this.budget});
  final ServiceCompta service;
  final ComptaBudget budget;

  @override
  State<PageComptaDetailBudget> createState() =>
      _PageComptaDetailBudgetState();
}

class _PageComptaDetailBudgetState extends State<PageComptaDetailBudget> {
  var _charge = false;
  ComptaBudget? _budget;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final budget = await widget.service.budget(widget.budget.id);
      if (!mounted) return;
      setState(() {
        _budget = budget;
        _charge = true;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _budget = widget.budget;
        _charge = true;
      });
    }
  }

  Future<void> _modifier() async {
    final b = _budget ?? widget.budget;
    final nom = TextEditingController(text: b.nom);
    final montant = TextEditingController(
        text: montantMajeur(b.prevuMinor, b.devise).toString());
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Modifier le budget')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: nom,
              decoration: InputDecoration(labelText: tr('Nom')),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: montant,
              keyboardType:
                  const TextInputType.numberWithOptions(decimal: true),
              decoration: InputDecoration(labelText: tr('Montant')),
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
              if (nom.text.trim().isEmpty ||
                  validerMontantSaisi(montant.text) != null) {
                messageCompta(context, tr('Nom et montant requis.'));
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
      final valeur = double.parse(
          montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
      await widget.service.modifierBudget(b.id, {
        'nom': nom.text.trim(),
        'montant_minor': montantMineur(valeur, b.devise),
      });
      if (!mounted) return;
      messageCompta(context, tr('Budget modifié.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  @override
  Widget build(BuildContext context) {
    final b = _budget ?? widget.budget;
    return ComptaScaffold(
      titre: b.nom,
      actions: [
        IconButton(
          icon: const Icon(LucideIcons.pencil, size: 20),
          tooltip: tr('Modifier le budget'),
          onPressed: _modifier,
        ),
      ],
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
              children: [
                ComptaKpi(
                  libelle: 'Disponible · ${b.devise}',
                  valeur: formaterMontant(b.disponibleMinor, b.devise),
                  sousLigne: '${b.consommePct} % consommé',
                  icone: LucideIcons.chartPie,
                ),
                const SizedBox(height: 8),
                ComptaBarre(b.consommePct),
                const SizedBox(height: 8),
                if (b.alerte != null)
                  ComptaLigne(
                    titre: b.alerte!,
                    sousTitre: tr('Seuil atteint, alerte envoyée au responsable'),
                  ),
                ComptaLigne(
                  titre: tr('Prévu'),
                  sousTitre: formaterMontant(b.prevuMinor, b.devise),
                ),
                ComptaLigne(
                  titre: tr('Payé'),
                  sousTitre: formaterMontant(b.payeMinor, b.devise),
                ),
                ComptaLigne(
                  titre: tr('Engagé, non payé'),
                  sousTitre: formaterMontant(b.engageMinor, b.devise),
                ),
                ComptaLigne(
                  titre: tr('Disponible'),
                  sousTitre: formaterMontant(b.disponibleMinor, b.devise),
                ),
                if (b.periode.isNotEmpty)
                  ComptaLigne(titre: tr('Période'), sousTitre: b.periode),
                if (b.departement.isNotEmpty)
                  ComptaLigne(
                      titre: tr('Département'), sousTitre: b.departement),
              ],
            ),
    );
  }
}
