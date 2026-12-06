// Rapports financiers, 28 nov. 2026.
// Liste des rapports, génération et téléchargement PDF
// et Excel, avec période, devise et date de génération
// affichées. Téléchargement comme les exports existants,
// downloadBytesFile, octets du serveur.
import '../i18n.dart';
import 'package:flutter/material.dart';

import '../print_doc.dart';
import 'compta_commun.dart';
import 'modeles_compta.dart';
import 'service_compta.dart';

class PageComptaRapports extends StatefulWidget {
  const PageComptaRapports({super.key, required this.service});
  final ServiceCompta service;

  @override
  State<PageComptaRapports> createState() => _PageComptaRapportsState();
}

class _PageComptaRapportsState extends State<PageComptaRapports> {
  var _periode = '';
  var _devise = 'CAD';
  var _activite = '';
  String? _enCours;

  @override
  void initState() {
    super.initState();
    final maintenant = DateTime.now();
    _periode =
        '${maintenant.year}-${maintenant.month.toString().padLeft(2, '0')}';
  }

  String _extension(String format) => format == 'xlsx' ? 'xlsx' : 'pdf';
  String _mime(String format) => format == 'xlsx'
      ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      : 'application/pdf';

  Future<void> _generer(String type, String libelle, String format) async {
    final cle = '$type-$format';
    setState(() => _enCours = cle);
    try {
      final octets = await widget.service.telechargerRapport(
        type,
        periode: _periode.isEmpty ? null : _periode,
        activite: type == 'evenement' && _activite.isNotEmpty ? _activite : null,
        devise: _devise,
        format: format,
      );
      final nom =
          'compta-$type-$_periode.${_extension(format)}';
      await downloadBytesFile(nom, octets, _mime(format));
      if (!mounted) return;
      messageCompta(context, tr('Rapport téléchargé.'));
    } catch (e) {
      if (!mounted) return;
      messageCompta(context, e.toString());
    } finally {
      if (mounted) setState(() => _enCours = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final maintenant = DateTime.now();
    final generation =
        '${maintenant.day}/${maintenant.month}/${maintenant.year}';
    return ComptaScaffold(
      titre: tr('Rapports & Export CSV'),
      enfant: ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        children: [
          Text(
            tr('Même période, mêmes écritures, mêmes taux, même résultat à chaque génération.'),
            style: TextStyle(fontSize: 13, color: Colors.black54),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: TextFormField(
                  initialValue: _periode,
                  decoration: InputDecoration(
                    labelText: tr('Période, AAAA-MM'),
                    border: OutlineInputBorder(),
                  ),
                  onChanged: (v) => _periode = v.trim(),
                ),
              ),
              const SizedBox(width: 12),
              DropdownButton<String>(
                value: _devise,
                items: const [
                  DropdownMenuItem(value: 'CAD', child: Text('CAD')),
                  DropdownMenuItem(value: 'XOF', child: Text('XOF')),
                ],
                onChanged: (v) {
                  if (v == null) return;
                  setState(() => _devise = v);
                },
              ),
            ],
          ),
          const SizedBox(height: 8),
          TextFormField(
            initialValue: _activite,
            decoration: InputDecoration(
              labelText: tr('Activité, pour le rapport par événement'),
              border: OutlineInputBorder(),
            ),
            onChanged: (v) => _activite = v.trim(),
          ),
          const SizedBox(height: 8),
          Text(
            '${tr('Date de génération :')} $generation',
            style: const TextStyle(fontSize: 13, color: Colors.black54),
          ),
          const SizedBox(height: 12),
          for (final (type, libelle) in typesRapportsCompta)
            ComptaCarte(
              enfant: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    libelle,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${tr('Période')} $_periode · $_devise',
                    style: const TextStyle(fontSize: 13, color: Colors.black54),
                  ),
                  const SizedBox(height: 10),
                  Row(
                    children: [
                      FilledButton(
                        onPressed: _enCours == '$type-pdf'
                            ? null
                            : () => _generer(type, libelle, 'pdf'),
                        child: Text(tr('Générer en PDF')),
                      ),
                      const SizedBox(width: 8),
                      OutlinedButton(
                        onPressed: _enCours == '$type-xlsx'
                            ? null
                            : () => _generer(type, libelle, 'xlsx'),
                        child: Text(tr('Exporter en Excel')),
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
}
