// Transactions, 28 nov. 2026.
// Liste avec recherche et filtres, détail au toucher :
// référence, origine et converti, justificatif, validations,
// écriture liée.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaTransactions extends StatefulWidget {
  const PageComptaTransactions({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaTransactions> createState() => _PageComptaTransactionsState();
}

class _PageComptaTransactionsState extends State<PageComptaTransactions> {
  var _charge = false;
  var _erreur = '';
  var _items = <ComptaTransaction>[];
  var _recherche = '';
  String? _type;
  String? _statut;
  String? _devise;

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
      final items = await widget.service.transactions(
        recherche: _recherche.isEmpty ? null : _recherche,
        type: _type,
        statut: _statut,
        devise: _devise,
      );
      if (!mounted) return;
      setState(() {
        _items = items;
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
      titre: 'Transactions',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : Column(
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(20, 12, 20, 4),
                      child: TextField(
                        decoration: const InputDecoration(
                          labelText: 'Rechercher un libellé, une référence',
                          prefixIcon: Icon(LucideIcons.search, size: 18),
                          border: OutlineInputBorder(),
                        ),
                        onChanged: (v) => setState(() => _recherche = v),
                        onSubmitted: (_) => _charger(),
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 20),
                      child: Wrap(
                        spacing: 8,
                        children: [
                          DropdownButton<String>(
                            value: _type,
                            hint: const Text('Tous types'),
                            items: const [
                              DropdownMenuItem(
                                  value: 'recette', child: Text('Recettes')),
                              DropdownMenuItem(
                                  value: 'depense', child: Text('Dépenses')),
                              DropdownMenuItem(
                                  value: 'transfert',
                                  child: Text('Transferts')),
                            ],
                            onChanged: (v) {
                              setState(() => _type = v);
                              _charger();
                            },
                          ),
                          DropdownButton<String>(
                            value: _statut,
                            hint: const Text('Tous statuts'),
                            items: const [
                              DropdownMenuItem(
                                  value: 'comptabilisee',
                                  child: Text('Comptabilisées')),
                              DropdownMenuItem(
                                  value: 'en_attente',
                                  child: Text('En attente')),
                              DropdownMenuItem(
                                  value: 'rejetee', child: Text('Rejetées')),
                            ],
                            onChanged: (v) {
                              setState(() => _statut = v);
                              _charger();
                            },
                          ),
                          DropdownButton<String>(
                            value: _devise,
                            hint: const Text('Toutes devises'),
                            items: [
                              for (final d in devisesCompta)
                                DropdownMenuItem(value: d, child: Text(d)),
                            ],
                            onChanged: (v) {
                              setState(() => _devise = v);
                              _charger();
                            },
                          ),
                        ],
                      ),
                    ),
                    Expanded(
                      child: _items.isEmpty
                          ? const ComptaVide(
                              icone: LucideIcons.arrowLeftRight,
                              texte: 'Aucune transaction pour ces filtres.',
                            )
                          : RefreshIndicator(
                              onRefresh: _charger,
                              child: ListView.builder(
                                padding:
                                    const EdgeInsets.fromLTRB(20, 8, 20, 32),
                                itemCount: _items.length,
                                itemBuilder: (context, i) {
                                  final t = _items[i];
                                  return ComptaLigne(
                                    titre: '${t.reference} · ${t.libelle}',
                                    sousTitre:
                                        '${formaterMontant(t.montantMinor, t.devise)} · ${t.categorie} · ${t.dateOperation}',
                                    trailing: ComptaBadgeStatut(t.statut),
                                    onTap: () => Navigator.of(context).push(
                                      MaterialPageRoute(
                                        builder: (_) =>
                                            PageComptaDetailTransaction(
                                          service: widget.service,
                                          transaction: t,
                                        ),
                                      ),
                                    ),
                                  );
                                },
                              ),
                            ),
                    ),
                  ],
                ),
    );
  }
}

/// Détail d'une transaction : origine et converti avec taux
/// et date du taux, département, activité, compte, justificatif,
/// historique des deux validations, écriture liée.
class PageComptaDetailTransaction extends StatefulWidget {
  const PageComptaDetailTransaction({
    super.key,
    required this.service,
    required this.transaction,
  });
  final ServiceCompta service;
  final ComptaTransaction transaction;

  @override
  State<PageComptaDetailTransaction> createState() =>
      _PageComptaDetailTransactionState();
}

class _PageComptaDetailTransactionState
    extends State<PageComptaDetailTransaction> {
  var _charge = true;
  ComptaTransaction? _detail;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final detail =
          await widget.service.transaction(widget.transaction.id);
      if (!mounted) return;
      setState(() {
        _detail = detail;
        _charge = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _detail = widget.transaction;
        _charge = false;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = _detail ?? widget.transaction;
    return ComptaScaffold(
      titre: t.reference.isEmpty ? 'Transaction' : t.reference,
      enfant: !_charge && _detail == null
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
              children: [
                ComptaKpi(
                  libelle: t.libelle,
                  valeur: formaterMontant(t.montantMinor, t.devise),
                  sousLigne: t.conversion,
                  icone: t.estRecette
                      ? LucideIcons.trendingUp
                      : LucideIcons.trendingDown,
                ),
                const ComptaTitre('Détail'),
                ComptaLigne(titre: 'Statut', trailing: ComptaBadgeStatut(t.statut)),
                ComptaLigne(titre: 'Catégorie', sousTitre: t.categorie),
                ComptaLigne(titre: 'Département', sousTitre: t.departement),
                ComptaLigne(titre: 'Activité', sousTitre: t.activite),
                ComptaLigne(titre: 'Compte', sousTitre: t.compte),
                ComptaLigne(titre: 'Date', sousTitre: t.dateOperation),
                const ComptaTitre('Justificatif'),
                if (t.justificatifNom.isEmpty)
                  const ComptaVide(
                    icone: LucideIcons.paperclip,
                    texte: 'Aucun justificatif joint.',
                  )
                else
                  ComptaLigne(
                    titre: t.justificatifNom,
                    sousTitre: 'Justificatif conservé et protégé, RG12',
                  ),
                const ComptaTitre('Validations'),
                ComptaEtapes(etapeValidation(t.statut)),
                const SizedBox(height: 8),
                if (t.validations.isEmpty)
                  const ComptaVide(
                    icone: LucideIcons.checkCheck,
                    texte: 'Aucune validation enregistrée.',
                  )
                else
                  for (final v in t.validations)
                    ComptaLigne(
                      titre: 'Étape ${v.etape} · ${v.statut}',
                      sousTitre: [
                        if (v.par.isNotEmpty) v.par,
                        if (v.date != null) v.date!,
                        if (v.motif.isNotEmpty) 'Motif : ${v.motif}',
                      ].join(' · '),
                    ),
                const ComptaTitre('Écriture liée'),
                if (t.ecritureReference.isEmpty)
                  const ComptaVide(
                    icone: LucideIcons.bookOpen,
                    texte: 'Aucune écriture liée pour le moment.',
                  )
                else
                  ComptaLigne(
                    titre: t.ecritureReference,
                    sousTitre: 'Écriture comptable liée',
                  ),
              ],
            ),
    );
  }
}
