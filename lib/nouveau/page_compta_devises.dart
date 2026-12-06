// Multi-devises, 28 nov. 2026.
// Table des devises avec rôles, XOF par défaut, CAD
// référence, ECO prêt en réglage, convertisseur de contrôle.
// On n'additionne jamais 100 CAD et 100 USD comme une
// même valeur, RG07.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaDevises extends StatefulWidget {
  const PageComptaDevises({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaDevises> createState() => _PageComptaDevisesState();
}

class _PageComptaDevisesState extends State<PageComptaDevises> {
  var _charge = false;
  var _erreur = '';
  var _devises = <ComptaDevise>[];
  final _montant = TextEditingController(text: '100000');
  var _origine = 'XOF';
  var _cible = 'CAD';
  String? _resultat;
  var _conversionEnCours = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _montant.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = '';
    });
    try {
      final devises = await widget.service.devises();
      if (!mounted) return;
      setState(() {
        _devises = devises;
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

  Future<void> _convertir() async {
    if (validerMontantSaisi(_montant.text) != null) {
      messageCompta(context, tr('Le montant doit être un nombre positif.'));
      return;
    }
    setState(() => _conversionEnCours = true);
    try {
      final valeur = double.parse(
          _montant.text.trim().replaceAll(' ', '').replaceAll(',', '.'));
      final data = await widget.service.convertir(
        montantMinor: montantMineur(valeur, _origine),
        deviseOrigine: _origine,
        deviseCible: _cible,
      );
      if (!mounted) return;
      final converti = data['montant_converti_minor'] ??
          data['converti_minor'] ??
          0;
      final tauxMillion = data['taux_million'];
      final taux = tauxMillion is num
          ? '1 $_origine = ${tauxMillion / 1000000} $_cible'
          : (data['taux'] ?? '').toString();
      final minor = converti is num
          ? converti.toInt()
          : int.tryParse(converti.toString()) ?? 0;
      setState(() {
        _resultat = texteConversion(
          origineMinor: montantMineur(valeur, _origine),
          origineDevise: _origine,
          convertiMinor: minor,
          deviseReference: _cible,
          taux: taux,
        );
      });
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    } finally {
      if (mounted) setState(() => _conversionEnCours = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return ComptaScaffold(
      titre: tr('Multi-devises'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur.isNotEmpty
              ? ComptaErreur(texte: _erreur, onReessayer: _charger)
              : ListView(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                  children: [
                    Text(
                      tr('Chaque opération garde son montant d’origine, son taux historique et son montant converti.'),
                      style:
                          TextStyle(fontSize: 13, color: Colors.black54),
                    ),
                    const SizedBox(height: 12),
                    if (_devises.isEmpty)
                      ComptaVide(
                        icone: LucideIcons.coins,
                        texte: tr('Aucune devise configurée.'),
                      )
                    else
                      for (final d in _devises)
                        ComptaLigne(
                          titre: '${d.code} · ${d.role}',
                          sousTitre: d.tauxVersCad.isEmpty
                              ? null
                              : 'Taux vers CAD : ${d.tauxVersCad}',
                          trailing: Text(
                            d.active ? tr('Active') : tr('Inactive'),
                            style: const TextStyle(
                                fontWeight: FontWeight.w600),
                          ),
                        ),
                    ComptaTitre(tr('ECO, future devise régionale')),
                    ComptaLigne(
                      titre: tr('ECO · CEDEAO'),
                      sousTitre:
                          tr('Prête en réglage, lancement annoncé juillet 2027. À activer le jour venu, sans reconstruire.'),
                      trailing: Text(tr('Bientôt'),
                          style: TextStyle(fontWeight: FontWeight.w600)),
                    ),
                    ComptaTitre(tr('Convertisseur de contrôle')),
                    Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: _montant,
                            keyboardType:
                                const TextInputType.numberWithOptions(
                                    decimal: true),
                            decoration: InputDecoration(
                              labelText: tr('Montant'),
                              border: OutlineInputBorder(),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        DropdownButton<String>(
                          value: _origine,
                          items: [
                            for (final d in devisesCompta)
                              DropdownMenuItem(value: d, child: Text(d)),
                          ],
                          onChanged: (v) {
                            if (v != null) setState(() => _origine = v);
                          },
                        ),
                        Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 4),
                          child: Text(tr('vers')),
                        ),
                        DropdownButton<String>(
                          value: _cible,
                          items: [
                            for (final d in devisesCompta)
                              DropdownMenuItem(value: d, child: Text(d)),
                          ],
                          onChanged: (v) {
                            if (v != null) setState(() => _cible = v);
                          },
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    FilledButton(
                      onPressed:
                          _conversionEnCours ? null : _convertir,
                      child: Text(tr('Convertir')),
                    ),
                    if (_resultat != null) ...[
                      const SizedBox(height: 12),
                      Text(
                        _resultat!,
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                    ],
                  ],
                ),
    );
  }
}
