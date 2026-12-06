// Validations, 28 nov. 2026.
// Deux onglets, En attente du comptable et En attente de
// l'administrateur général, étapes 1 à 5 visibles, valider
// et rejeter avec motif obligatoire.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaValidations extends StatefulWidget {
  const PageComptaValidations({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaValidations> createState() => _PageComptaValidationsState();
}

class _PageComptaValidationsState extends State<PageComptaValidations>
    with SingleTickerProviderStateMixin {
  late final TabController _onglets;
  var _charge = false;
  var _erreur = '';
  var _items = <ComptaTransaction>[];

  @override
  void initState() {
    super.initState();
    _onglets = TabController(length: 2, vsync: this);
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
      // Sans filtre de statut : le serveur renvoie en_attente
      // et validee_1 séparément, la page répartit en local.
      final items = await widget.service.transactions();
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

  Future<void> _valider(ComptaTransaction t, int etape) async {
    try {
      await widget.service.valider(t.id, etape);
      if (!mounted) return;
      messageCompta(context, tr('Validation enregistrée.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Future<void> _rejeter(ComptaTransaction t) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Rejeter cette dépense')),
        content: TextField(
          controller: motif,
          decoration: InputDecoration(
            labelText: tr('Motif du rejet, obligatoire'),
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
                messageCompta(
                    context, tr('Le motif du rejet est obligatoire.'));
                return;
              }
              Navigator.of(context).pop(true);
            },
            child: Text(tr('Rejeter')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await widget.service.rejeter(t.id, motif.text.trim());
      if (!mounted) return;
      messageCompta(context, tr('Dépense rejetée, motif envoyé au demandeur.'));
      _charger();
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    }
  }

  Widget _liste(String statutAttendu, int etape) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_erreur.isNotEmpty) {
      return ComptaErreur(texte: _erreur, onReessayer: _charger);
    }
    final items =
        _items.where((t) => t.statut == statutAttendu).toList();
    if (items.isEmpty) {
      return ComptaVide(
        icone: LucideIcons.checkCheck,
        texte: tr('Aucune demande en attente à cette étape.'),
      );
    }
    return RefreshIndicator(
      onRefresh: _charger,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
        children: [
          for (final t in items)
            ComptaCarte(
              enfant: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  ComptaEtapes(etapeValidation(t.statut)),
                  const SizedBox(height: 10),
                  Text(
                    '${t.reference} · ${t.libelle}',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${formaterMontant(t.montantMinor, t.devise)} · ${t.departement}',
                    style:
                        const TextStyle(fontSize: 13, color: Colors.black54),
                  ),
                  const SizedBox(height: 10),
                  Row(
                    children: [
                      FilledButton(
                        onPressed: () => _valider(t, etape),
                        child: Text('${tr('Valider, étape')} $etape'),
                      ),
                      const SizedBox(width: 8),
                      OutlinedButton(
                        onPressed: () => _rejeter(t),
                        child: Text(tr('Rejeter')),
                      ),
                    ],
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: tr('Validations en attente'),
      enfant: Column(
        children: [
          Padding(
            padding: EdgeInsets.fromLTRB(20, 12, 20, 4),
            child: Text(
              tr('L’approbation finale rend la dépense payable. La sortie de trésorerie n’est comptée qu’au paiement effectif.'),
              style: TextStyle(fontSize: 13, color: Colors.black54),
            ),
          ),
          TabBar(
            controller: _onglets,
            labelColor: const Color(0xFF0B1F3A),
            tabs: [
              Tab(text: tr('En attente du comptable')),
              Tab(text: tr('En attente de l’administrateur général')),
            ],
          ),
          Expanded(
            child: TabBarView(
              controller: _onglets,
              children: [
                _liste('en_attente', 1),
                _liste('validee_1', 2),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
