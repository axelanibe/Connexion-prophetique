// Validation des cours par le Bureau, 12 déc. 2026.
// Brouillon, relecture, validé, publié. Six points à cocher,
// remarques, aperçu membre des cours publiés seulement.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../i18n.dart';
import 'palette.dart';

const pointsValidationCours = [
  'Titre et leçons relus',
  'Versets exacts vérifiés',
  'Questions et réponses vérifiées',
  'Doctrine vérifiée',
  'Français relu',
  'Anglais relu',
];

class PanneauValidationCours extends StatefulWidget {
  const PanneauValidationCours({super.key});
  @override
  State<PanneauValidationCours> createState() =>
      _PanneauValidationCoursState();
}

class _PanneauValidationCoursState extends State<PanneauValidationCours> {
  var _charge = false;
  var _erreur = false;
  var _filtre = 'tous';
  List<Map<String, dynamic>> _cours = [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    try {
      final cours = await api.fetchValidationCours();
      if (mounted) {
        setState(() {
          _cours = cours;
          _charge = true;
        });
      }
    } catch (_) {
      if (mounted) {
        setState(() {
          _charge = true;
          _erreur = true;
        });
      }
    }
  }

  Future<void> _maj(Map<String, dynamic> cours, Map<String, dynamic> corps) async {
    try {
      await api.majValidationCours('${cours['id']}', corps);
      await _charger();
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('$e')),
        );
      }
    }
  }

  String _libelleEtat(String etat) => switch (etat) {
        'brouillon' => tr('Brouillon'),
        'relecture' => tr('En relecture'),
        'valide' => tr('Validé'),
        'publie' => tr('Publié'),
        _ => etat,
      };

  @override
  Widget build(BuildContext context) {
    if (!_charge) return const Center(child: CircularProgressIndicator());
    if (_erreur) {
      return Card(
        child: ListTile(
          leading: const Icon(LucideIcons.circleAlert),
          title: Text(tr('Validation des cours indisponible.')),
          trailing: TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
        ),
      );
    }
    final visibles = _cours.where((c) => _filtre == 'tous' || c['etat'] == _filtre).toList();
    final publies = _cours.where((c) => c['etat'] == 'publie').toList();
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(tr('Validation des cours'),
          style: TextStyle(fontSize: 18, fontWeight: FontWeight.w800, color: CouleursTheme.encre(context))),
      const SizedBox(height: 4),
      Text(tr('Seul le Bureau valide et publie. Les membres voient les cours publiés seulement.'),
          style: TextStyle(color: CouleursTheme.doux(context))),
      const SizedBox(height: 12),
      SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(children: [
          for (final f in ['tous', 'brouillon', 'relecture', 'valide', 'publie'])
            Padding(
              padding: const EdgeInsets.only(right: 8),
              child: ChoiceChip(
                label: Text(f == 'tous'
                    ? '${tr('Tous')} (${_cours.length})'
                    : '${_libelleEtat(f)} (${_cours.where((c) => c['etat'] == f).length})'),
                selected: _filtre == f,
                onSelected: (_) => setState(() => _filtre = f),
              ),
            ),
        ]),
      ),
      const SizedBox(height: 12),
      for (final cours in visibles) _carte(cours),
      const SizedBox(height: 16),
      Text(tr('Aperçu membre'),
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: CouleursTheme.encre(context))),
      const SizedBox(height: 8),
      if (publies.isEmpty)
        Text(tr('Aucun cours publié pour le moment.'),
            style: TextStyle(color: CouleursTheme.doux(context)))
      else
        for (final cours in publies)
          Card(child: ListTile(
            leading: const Icon(LucideIcons.bookOpen),
            title: Text('${cours['titre'] ?? ''}'),
            subtitle: Text('${cours['source'] ?? ''} · ${cours['format'] ?? ''}'),
          )),
    ]);
  }

  Widget _carte(Map<String, dynamic> cours) {
    final etat = '${cours['etat'] ?? 'brouillon'}';
    final points = [for (final p in (cours['points'] as List? ?? const [])) p == true];
    while (points.length < 6) {
      points.add(false);
    }
    final six = points.take(6).every((p) => p);
    final remarques = TextEditingController(text: '${cours['remarques'] ?? ''}');
    final lien = TextEditingController(text: '${cours['lien'] ?? ''}');
    return Card(
      key: ValueKey('validationCours-${cours['id']}'),
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            Expanded(child: Text('${cours['titre'] ?? ''}',
                style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w800))),
            Chip(label: Text(_libelleEtat(etat))),
          ]),
          Text('${cours['source'] ?? ''} · ${cours['format'] ?? ''} · ${cours['langue'] ?? ''}'),
          Text('${tr('Droit')} : ${cours['droit'] ?? ''}'),
          Text('${tr('Doctrine')} : ${cours['doctrine'] ?? ''}'),
          const SizedBox(height: 8),
          for (var i = 0; i < 6; i++)
            CheckboxListTile(
              dense: true,
              contentPadding: EdgeInsets.zero,
              title: Text(tr(pointsValidationCours[i])),
              value: points[i],
              onChanged: (v) {
                final nouveaux = [...points.take(6)];
                nouveaux[i] = v ?? false;
                _maj(cours, {'points': nouveaux});
              },
            ),
          TextField(
            controller: remarques,
            decoration: InputDecoration(labelText: tr('Remarques du Bureau')),
            minLines: 1,
            maxLines: 3,
          ),
          if (cours['type'] == 'externe') ...[
            const SizedBox(height: 8),
            TextField(
              controller: lien,
              decoration: InputDecoration(
                labelText: tr('Lien externe exact'),
                hintText: tr('À confirmer par le Bureau'),
              ),
            ),
          ],
          const SizedBox(height: 10),
          Wrap(spacing: 8, runSpacing: 8, children: [
            OutlinedButton(
              onPressed: () => _maj(cours, {
                'remarques': remarques.text,
                if (cours['type'] == 'externe')
                  'lien_externe': lien.text.trim().isEmpty ? null : lien.text.trim(),
              }),
              child: Text(tr('Enregistrer')),
            ),
            if (etat == 'brouillon')
              FilledButton(
                onPressed: () => _maj(cours, {'etat': 'relecture'}),
                child: Text(tr('Mettre en relecture')),
              ),
            if (etat == 'relecture') ...[
              OutlinedButton(
                onPressed: () => _maj(cours, {'etat': 'brouillon'}),
                child: Text(tr('Retour brouillon')),
              ),
              FilledButton(
                key: ValueKey('validerCours-${cours['id']}'),
                onPressed: six ? () => _maj(cours, {'etat': 'valide'}) : null,
                child: Text(tr('Valider')),
              ),
            ],
            if (etat == 'valide')
              FilledButton(
                onPressed: () => _maj(cours, {'etat': 'publie'}),
                child: Text(tr('Publier')),
              ),
            if (etat == 'publie')
              OutlinedButton(
                onPressed: () => _maj(cours, {'etat': 'relecture'}),
                child: Text(tr('Retirer de la publication')),
              ),
          ]),
          if (!six && etat == 'relecture')
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(tr('Valider reste bloqué tant que les six points ne sont pas cochés.')),
            ),
        ]),
      ),
    );
  }
}
