// Départements, 28 nov. 2026.
// Liste et fiche : responsable, budget, recettes, dépenses,
// solde analytique. Un responsable ne voit que son périmètre,
// le centre voit tout, contrôle côté serveur.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaDepartements extends StatefulWidget {
  const PageComptaDepartements({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaDepartements> createState() =>
      _PageComptaDepartementsState();
}

class _PageComptaDepartementsState extends State<PageComptaDepartements> {
  var _charge = false;
  var _erreur = '';
  var _departements = <ComptaDepartement>[];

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
      final departements = await widget.service.departements();
      if (!mounted) return;
      setState(() {
        _departements = departements;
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

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: 'Départements',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : _departements.isEmpty
                  ? const ComptaVide(
                      icone: LucideIcons.building2,
                      texte: 'Aucun département.',
                    )
                  : RefreshIndicator(
                      onRefresh: _charger,
                      child: ListView(
                        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                        children: [
                          const Text(
                            'Le centre voit tout et consolide. Chaque responsable voit uniquement son périmètre, ses budgets, ses demandes et ses rapports autorisés.',
                            style: TextStyle(
                                fontSize: 13, color: Colors.black54),
                          ),
                          const SizedBox(height: 8),
                          for (final d in _departements)
                            ComptaLigne(
                              titre: d.nom,
                              sousTitre:
                                  'Budget ${formaterMontant(d.budgetMinor, d.devise)} · Dépensé ${formaterMontant(d.depensesMinor, d.devise)}',
                              trailing: const Icon(
                                  LucideIcons.chevronRight,
                                  size: 18),
                              onTap: () => Navigator.of(context).push(
                                MaterialPageRoute(
                                  builder: (_) =>
                                      PageComptaFicheDepartement(
                                    service: widget.service,
                                    departement: d,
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

/// Fiche d'un département : responsable, budget, recettes,
// dépenses, solde analytique, activités.
class PageComptaFicheDepartement extends StatefulWidget {
  const PageComptaFicheDepartement(
      {super.key, required this.service, required this.departement});
  final ServiceCompta service;
  final ComptaDepartement departement;

  @override
  State<PageComptaFicheDepartement> createState() =>
      _PageComptaFicheDepartementState();
}

class _PageComptaFicheDepartementState
    extends State<PageComptaFicheDepartement> {
  var _charge = false;
  ComptaDepartement? _departement;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final departement =
          await widget.service.departement(widget.departement.id);
      if (!mounted) return;
      setState(() {
        _departement = departement;
        _charge = true;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _departement = widget.departement;
        _charge = true;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final d = _departement ?? widget.departement;
    return ComptaScaffold(
      titre: d.nom,
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
              children: [
                ComptaKpi(
                  libelle: 'Solde analytique · ${d.devise}',
                  valeur: formaterMontant(d.soldeMinor, d.devise),
                  sousLigne:
                      'Recettes ${formaterMontant(d.recettesMinor, d.devise)} · Dépenses ${formaterMontant(d.depensesMinor, d.devise)}',
                  icone: LucideIcons.building2,
                ),
                const SizedBox(height: 8),
                ComptaLigne(
                  titre: 'Responsable',
                  sousTitre: d.responsable.isEmpty
                      ? 'Non renseigné'
                      : d.responsable,
                ),
                ComptaLigne(
                  titre: 'Budget',
                  sousTitre: formaterMontant(d.budgetMinor, d.devise),
                ),
                ComptaLigne(
                  titre: 'Recettes affectées',
                  sousTitre: formaterMontant(d.recettesMinor, d.devise),
                ),
                ComptaLigne(
                  titre: 'Dépenses',
                  sousTitre: formaterMontant(d.depensesMinor, d.devise),
                ),
                const ComptaTitre('Activités'),
                if (d.activites.isEmpty)
                  const ComptaVide(
                    icone: LucideIcons.calendarDays,
                    texte: 'Aucune activité rattachée.',
                  )
                else
                  for (final a in d.activites)
                    ComptaLigne(titre: a),
              ],
            ),
    );
  }
}
