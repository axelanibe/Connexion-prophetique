// États financiers, 28 nov. 2026.
// Bilan OBNL avec fonds associatifs et actif net, compte
// de résultat, état de trésorerie, filtrables par exercice,
// période et devise.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaEtats extends StatefulWidget {
  const PageComptaEtats({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaEtats> createState() => _PageComptaEtatsState();
}

class _PageComptaEtatsState extends State<PageComptaEtats>
    with SingleTickerProviderStateMixin {
  late final TabController _onglets;
  var _charge = false;
  var _erreur = '';
  var _bilan = <ComptaEtatLigne>[];
  var _resultat = <ComptaEtatLigne>[];
  var _tresorerie = <ComptaEtatLigne>[];
  var _exercice = '2026';
  var _periode = '';
  var _devise = 'CAD';

  @override
  void initState() {
    super.initState();
    _onglets = TabController(length: 3, vsync: this);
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
      final bilan = await widget.service.etat('bilan',
          exercice: _exercice,
          periode: _periode.isEmpty ? null : _periode,
          devise: _devise);
      final resultat = await widget.service.etat('resultat',
          exercice: _exercice,
          periode: _periode.isEmpty ? null : _periode,
          devise: _devise);
      final tresorerie = await widget.service.etat('tresorerie',
          exercice: _exercice,
          periode: _periode.isEmpty ? null : _periode,
          devise: _devise);
      if (!mounted) return;
      setState(() {
        _bilan = bilan;
        _resultat = resultat;
        _tresorerie = tresorerie;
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

  Widget _vue(List<ComptaEtatLigne> lignes, String vide) {
    if (lignes.isEmpty) {
      return ComptaVide(icone: LucideIcons.landmark, texte: vide);
    }
    final total = lignes.fold(0, (s, l) => s + l.montantMinor);
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 12, 20, 32),
      children: [
        for (final l in lignes)
          ComptaLigne(
            titre: l.libelle,
            sousTitre: formaterMontant(l.montantMinor, _devise),
          ),
        ComptaLigne(
          titre: tr('Total'),
          sousTitre: formaterMontant(total, _devise),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: tr('Bilan et résultats'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : Column(
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(20, 12, 20, 4),
                      child: Wrap(
                        spacing: 8,
                        children: [
                          SizedBox(
                            width: 100,
                            child: TextFormField(
                              initialValue: _exercice,
                              decoration: InputDecoration(
                                labelText: tr('Exercice'),
                                border: OutlineInputBorder(),
                              ),
                              onFieldSubmitted: (v) {
                                _exercice = v.trim();
                                _charger();
                              },
                            ),
                          ),
                          SizedBox(
                            width: 130,
                            child: TextFormField(
                              initialValue: _periode,
                              decoration: InputDecoration(
                                labelText: tr('Période'),
                                border: OutlineInputBorder(),
                              ),
                              onFieldSubmitted: (v) {
                                _periode = v.trim();
                                _charger();
                              },
                            ),
                          ),
                          DropdownButton<String>(
                            value: _devise,
                            items: const [
                              DropdownMenuItem(
                                  value: 'CAD', child: Text('CAD')),
                              DropdownMenuItem(
                                  value: 'XOF', child: Text('XOF')),
                            ],
                            onChanged: (v) {
                              if (v == null) return;
                              setState(() => _devise = v);
                              _charger();
                            },
                          ),
                        ],
                      ),
                    ),
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 20),
                      child: Text(
                        '${tr('Présentation adaptée à un organisme sans but lucratif, actif net et fonds associatifs, pas un bilan de société commerciale. Montants en')} $_devise, ${tr('devise choisie, CAD par défaut.')}',
                        style: const TextStyle(
                            fontSize: 13, color: Colors.black54),
                      ),
                    ),
                    TabBar(
                      controller: _onglets,
                      labelColor: const Color(0xFF084FAE),
                      tabs: [
                        Tab(text: tr('Bilan')),
                        Tab(text: tr('Résultat')),
                        Tab(text: tr('Trésorerie')),
                      ],
                    ),
                    Expanded(
                      child: TabBarView(
                        controller: _onglets,
                        children: [
                          _vue(_bilan, tr('Bilan vide pour cet exercice.')),
                          _vue(_resultat,
                              tr('Compte de résultat vide pour cet exercice.')),
                          _vue(_tresorerie,
                              tr('État de trésorerie vide pour cet exercice.')),
                        ],
                      ),
                    ),
                  ],
                ),
    );
  }
}
