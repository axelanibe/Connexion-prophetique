// Panneau Média de l'Espace structure, 11 déc. 2026.
// Publication, modération du Bureau, calendrier éditorial,
// liens YouTube et Facebook, modération du chat du direct.
// Structure seulement, jamais côté membre. La page membre ne
// montre que Parole Vivante, Enseignements et Directs.
import 'package:flutter/material.dart';

import '../i18n.dart';
import 'icone_media.dart';
import 'modeles_media.dart';
import 'palette.dart';
import 'service_media.dart';

class PanneauStructureMedia extends StatefulWidget {
  const PanneauStructureMedia({super.key, this.service});

  final ServiceMediaChretien? service;

  @override
  State<PanneauStructureMedia> createState() =>
      _PanneauStructureMediaState();
}

class _PanneauStructureMediaState extends State<PanneauStructureMedia> {
  late final ServiceMediaChretien _service;
  var _chargement = true;

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceMediaChretienReel();
    _charger();
  }

  Future<void> _charger() async {
    await _service.charger();
    if (mounted) setState(() => _chargement = false);
  }

  void _dire(String message) {
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
  }

  String _date(DateTime? date) {
    if (date == null) return '';
    final jour = date.day.toString().padLeft(2, '0');
    final mois = date.month.toString().padLeft(2, '0');
    return '$jour/$mois/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    if (_chargement) {
      return const Padding(
        padding: EdgeInsets.all(24),
        child: Center(child: CircularProgressIndicator()),
      );
    }
    final moderation = [
      ..._service.moderationTemoignages,
      ..._service.calendrier.where(
          (e) => e.statut == 'en_moderation' && e.source != 'temoignages'),
    ];
    final messages = _service.messagesDirectModeration;
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: PaletteNouvelle.or),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              const IconeMediaChretien(taille: 32),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  tr('Publication de la structure'),
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            tr('Brouillon, programmation et modération du Bureau avant mise en ligne.'),
            style: TextStyle(fontSize: 12, color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 10),
          FilledButton.icon(
            onPressed: _formulairePublication,
            icon: const Icon(Icons.add),
            label: Text(tr('Nouvelle publication')),
          ),
          if (_service.estAdminGeneral) ...[
            const SizedBox(height: 8),
            OutlinedButton.icon(
              onPressed: _formulaireLiens,
              icon: const Icon(Icons.link),
              label: Text(tr('Liens YouTube et Facebook')),
            ),
          ],
          if (moderation.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text(
              tr('Modération du Bureau'),
              style: TextStyle(
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            for (final element in moderation)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title:
                    Text(element.titre.isEmpty ? element.texte : element.titre),
                subtitle: Text(tr(element.rubrique.libelle)),
                trailing: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    IconButton(
                      tooltip: tr('Approuver'),
                      icon: const Icon(Icons.check_circle_outline),
                      onPressed: () => _moderer(element, true),
                    ),
                    IconButton(
                      tooltip: tr('Refuser'),
                      icon: const Icon(Icons.cancel_outlined),
                      onPressed: () => _moderer(element, false),
                    ),
                  ],
                ),
              ),
          ],
          if (messages.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text(
              tr('Chat du direct, modération'),
              style: TextStyle(
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            for (final message in messages)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(message.texte),
                subtitle: Text(
                  message.masque
                      ? '${message.auteur} · ${tr('Masqué')}'
                      : message.auteur,
                ),
                trailing: IconButton(
                  tooltip: message.masque ? tr('Restaurer') : tr('Masquer'),
                  icon: Icon(message.masque
                      ? Icons.visibility_outlined
                      : Icons.visibility_off_outlined),
                  onPressed: () => _modererMessage(message),
                ),
              ),
          ],
          if (_service.calendrier.isNotEmpty) ...[
            const SizedBox(height: 16),
            Text(
              tr('Calendrier éditorial'),
              style: TextStyle(
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            for (final element in _service.calendrier.take(30))
              ListTile(
                contentPadding: EdgeInsets.zero,
                leading: Text(_date(element.date)),
                title:
                    Text(element.titre.isEmpty ? element.texte : element.titre),
                subtitle: Text(
                    '${tr(element.rubrique.libelle)} · ${tr(_libelleStatut(element.statut))}'),
              ),
          ],
        ],
      ),
    );
  }

  String _libelleStatut(String statut) {
    return switch (statut) {
      'brouillon' => 'Brouillon',
      'en_moderation' => 'En modération',
      'publie' => 'Publié',
      'refuse' => 'Refusé',
      _ => statut,
    };
  }

  Future<void> _moderer(ContenuMedia element, bool approuver) async {
    try {
      if (element.source == 'temoignages') {
        await _service.modererTemoignage(element, approuver);
      } else {
        await _service.modererCalendrier(element, approuver);
      }
      if (mounted) {
        setState(() {});
        _dire(tr('Modération enregistrée.'));
      }
    } catch (_) {
      if (mounted) _dire(tr('Modération impossible. Réessayez.'));
    }
  }

  Future<void> _modererMessage(MessageDirectMedia message) async {
    try {
      await _service.modererMessageDirect(message.id, !message.masque);
      if (mounted) {
        setState(() {});
        _dire(tr('Modération enregistrée.'));
      }
    } catch (_) {
      if (mounted) _dire(tr('Modération impossible. Réessayez.'));
    }
  }

  Future<void> _formulaireLiens() async {
    final youtube = TextEditingController(text: _service.lienYoutube);
    final facebook = TextEditingController(text: _service.lienFacebook);
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Liens YouTube et Facebook')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: youtube,
              keyboardType: TextInputType.url,
              decoration: InputDecoration(
                labelText: tr('Chaîne YouTube'),
                hintText: 'https://youtube.com/@...',
              ),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: facebook,
              keyboardType: TextInputType.url,
              decoration: InputDecoration(
                labelText: tr('Page Facebook'),
                hintText: 'https://facebook.com/...',
              ),
            ),
            const SizedBox(height: 8),
            Text(
              tr('Vide rétablit le lien officiel par défaut.'),
              style: const TextStyle(fontSize: 12),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: Text(tr('Enregistrer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await _service.definirLiensDirect(
        youtube: youtube.text,
        facebook: facebook.text,
      );
      if (mounted) {
        setState(() {});
        _dire(tr('Liens du direct enregistrés.'));
      }
    } catch (_) {
      if (mounted) {
        _dire(tr('Lien refusé. Vérifiez les adresses YouTube et Facebook.'));
      }
    }
  }

  Future<void> _formulairePublication() async {
    final titre = TextEditingController();
    final texte = TextEditingController();
    var rubrique = RubriqueMedia.enseignements;
    var statut = StatutPublicationMedia.brouillon;
    DateTime? programmeeLe;
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setS) => Padding(
          padding: EdgeInsets.fromLTRB(
              16, 16, 16, MediaQuery.of(ctx).viewInsets.bottom + 16),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  tr('Nouvelle publication'),
                  style: const TextStyle(
                      fontSize: 17, fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<RubriqueMedia>(
                  value: rubrique,
                  decoration: InputDecoration(labelText: tr('Rubrique')),
                  items: [
                    for (final r in RubriqueMedia.values.where((r) =>
                        r != RubriqueMedia.temoignages &&
                        r != RubriqueMedia.directs))
                      DropdownMenuItem(value: r, child: Text(tr(r.libelle))),
                  ],
                  onChanged: (v) {
                    if (v != null) setS(() => rubrique = v);
                  },
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: titre,
                  decoration: InputDecoration(labelText: tr('Titre')),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: texte,
                  maxLines: 4,
                  decoration:
                      InputDecoration(labelText: tr('Texte ou description')),
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<StatutPublicationMedia>(
                  value: statut,
                  decoration: InputDecoration(labelText: tr('Statut')),
                  items: [
                    for (final s in StatutPublicationMedia.values
                        .where((s) => s != StatutPublicationMedia.refuse))
                      DropdownMenuItem(value: s, child: Text(tr(s.libelle))),
                  ],
                  onChanged: (v) {
                    if (v != null) setS(() => statut = v);
                  },
                ),
                const SizedBox(height: 10),
                OutlinedButton.icon(
                  onPressed: () async {
                    final date = await showDatePicker(
                      context: ctx,
                      initialDate: DateTime.now().add(const Duration(days: 1)),
                      firstDate: DateTime.now(),
                      lastDate: DateTime.now().add(const Duration(days: 730)),
                    );
                    if (date != null) {
                      setS(() => programmeeLe =
                          DateTime(date.year, date.month, date.day, 9));
                    }
                  },
                  icon: const Icon(Icons.schedule),
                  label: Text(programmeeLe == null
                      ? tr('Programmer une date')
                      : '${tr('Programmé le')} ${_date(programmeeLe)}'),
                ),
                const SizedBox(height: 14),
                FilledButton(
                  onPressed: () => Navigator.pop(ctx, true),
                  child: Text(tr('Enregistrer')),
                ),
              ],
            ),
          ),
        ),
      ),
    );
    if (ok != true) return;
    if (titre.text.trim().isEmpty) {
      if (mounted) _dire(tr('Le titre est obligatoire.'));
      return;
    }
    try {
      await _service.publier(
        rubrique: rubrique,
        titre: titre.text.trim(),
        texte: texte.text.trim(),
        statut: statut,
        programmeeLe: programmeeLe,
      );
      if (mounted) {
        setState(() {});
        _dire(tr('Publication enregistrée.'));
      }
    } catch (_) {
      if (mounted) _dire(tr('Publication impossible. Réessayez.'));
    }
  }
}
