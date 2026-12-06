// Tableau de bord financier, 28 nov. 2026.
// KPIs, évolution simple, à traiter, dernières opérations.
// Filtres période, périmètre, devise d'affichage XOF ou CAD.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'page_compta_transactions.dart';
import 'page_compta_validations.dart';
import 'service_compta.dart';

class PageComptaTableauBord extends StatefulWidget {
  const PageComptaTableauBord({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaTableauBord> createState() => _PageComptaTableauBordState();
}

class _PageComptaTableauBordState extends State<PageComptaTableauBord> {
  var _charge = false;
  var _erreur = '';
  ComptaTableauBord? _donnees;
  String _periode = '';
  String? _departementId;
  var _devise = 'XOF';

  @override
  void initState() {
    super.initState();
    final maintenant = DateTime.now();
    _periode =
        '${maintenant.year}-${maintenant.month.toString().padLeft(2, '0')}';
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = '';
    });
    try {
      final donnees = await widget.service.tableauDeBord(
        periode: _periode.isEmpty ? null : _periode,
        departementId: _departementId,
        deviseAffichage: _devise,
      );
      if (!mounted) return;
      setState(() {
        _donnees = donnees;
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
    final d = _donnees;
    return ComptaScaffold(
      titre: tr('Tableau de bord'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : RefreshIndicator(
                  onRefresh: _charger,
                  child: ListView(
                    padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                    children: [
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          SizedBox(
                            width: 140,
                            child: TextFormField(
                              initialValue: _periode,
                              decoration: InputDecoration(
                                labelText: tr('Période, AAAA-MM'),
                                border: OutlineInputBorder(),
                              ),
                              onChanged: (v) => _periode = v.trim(),
                              onFieldSubmitted: (_) => _charger(),
                            ),
                          ),
                          DropdownButton<String>(
                            value: _devise,
                            items: [
                              DropdownMenuItem(
                                  value: 'XOF', child: Text(tr('Afficher en XOF'))),
                              DropdownMenuItem(
                                  value: 'CAD', child: Text(tr('Afficher en CAD'))),
                            ],
                            onChanged: (v) {
                              if (v == null) return;
                              setState(() => _devise = v);
                              _charger();
                            },
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      if (d == null)
                        ComptaVide(
                          icone: LucideIcons.layoutDashboard,
                          texte: tr('Aucune donnée pour cette période.'),
                        )
                      else ...[
                        GridView.count(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          crossAxisCount: 2,
                          mainAxisSpacing: 12,
                          crossAxisSpacing: 12,
                          childAspectRatio: 1.5,
                          children: [
                            ComptaKpi(
                              libelle: tr('Recettes du mois'),
                              valeur: formaterMontant(
                                  d.recettesMinor, d.devise),
                              icone: LucideIcons.trendingUp,
                            ),
                            ComptaKpi(
                              libelle: tr('Dépenses payées'),
                              valeur: formaterMontant(
                                  d.depensesPayeesMinor, d.devise),
                              sousLigne:
                                  '${tr('Engagées non payées :')} ${formaterMontant(d.engageesMinor, d.devise)}',
                              icone: LucideIcons.trendingDown,
                            ),
                            ComptaKpi(
                              libelle: tr('Trésorerie'),
                              valeur: formaterMontant(
                                  d.tresorerieParCompte.fold(
                                      0, (s, c) => s + c.soldeMinor),
                                  d.devise),
                              sousLigne: d.tresorerieParCompte
                                  .map((c) =>
                                      '${c.nom} ${formaterMontant(c.soldeMinor, c.devise)}')
                                  .join(' · '),
                              icone: LucideIcons.wallet,
                            ),
                            ComptaKpi(
                              libelle: tr('Budget consommé'),
                              valeur: '${d.budgetConsommePct} %',
                              sousLigne: tr('Alertes à 70, 90 et 100 %'),
                              icone: LucideIcons.chartPie,
                            ),
                          ],
                        ),
                        ComptaTitre(tr('Évolution')),
                        if (d.evolution.isEmpty)
                          ComptaVide(
                            icone: LucideIcons.chartLine,
                            texte: tr('Pas d’évolution sur cette période.'),
                          )
                        else
                          for (final mois in d.evolution)
                            ComptaLigne(
                              titre: (mois['periode'] ?? '').toString(),
                              sousTitre:
                                  'Recettes ${formaterMontant(_entierMois(mois, 'recettes'), d.devise)} · Dépenses ${formaterMontant(_entierMois(mois, 'depenses'), d.devise)}',
                            ),
                        ComptaTitre(tr('À traiter maintenant')),
                        if (d.enAttente == 0 && d.alertes.isEmpty)
                          ComptaVide(
                            icone: LucideIcons.checkCheck,
                            texte: tr('Rien en attente.'),
                          )
                        else ...[
                          if (d.enAttente > 0)
                            ComptaLigne(
                              titre: '${d.enAttente} validations en attente',
                              trailing: FilledButton(
                                onPressed: () =>
                                    Navigator.of(context).push(
                                  MaterialPageRoute(
                                    builder: (_) => PageComptaValidations(
                                        service: widget.service),
                                  ),
                                ),
                                child: Text(tr('Ouvrir')),
                              ),
                            ),
                          for (final alerte in d.alertes)
                            ComptaLigne(
                              titre: alerte,
                              sousTitre: tr('Alerte budget'),
                            ),
                        ],
                        ComptaTitre(tr('Dernières opérations')),
                        if (d.dernieres.isEmpty)
                          ComptaVide(
                            icone: LucideIcons.arrowLeftRight,
                            texte: tr('Aucune opération ce mois-ci.'),
                          )
                        else
                          for (final t in d.dernieres)
                            ComptaLigne(
                              titre:
                                  '${t.reference} · ${t.libelle}',
                              sousTitre:
                                  '${formaterMontant(t.montantMinor, t.devise)} · ${t.departement}',
                              trailing: ComptaBadgeStatut(t.statut),
                              onTap: () => Navigator.of(context).push(
                                MaterialPageRoute(
                                  builder: (_) => PageComptaTransactions(
                                      service: widget.service),
                                ),
                              ),
                            ),
                      ],
                    ],
                  ),
                ),
    );
  }
}

int _entierMois(Map<String, dynamic> mois, String cle) {
  final v = mois[cle] ?? mois['${cle}_minor'];
  if (v is num) return v.toInt();
  return int.tryParse((v ?? '').toString()) ?? 0;
}
