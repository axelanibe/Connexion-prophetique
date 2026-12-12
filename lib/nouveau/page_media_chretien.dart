// Page Média Chrétien, lot A, 11 déc. 2026.
// Département sous tutelle de CONNEXION PROPHÉTIQUE, marque
// MC en tête. Rubriques Enseignements, Actualités,
// Témoignages, Directs, et Parole Vivante rubrique phare
// sans section séparée. L'ancien accès Parole Vivante arrive
// ici, sur sa rubrique. Qualité Économie par défaut,
// streaming léger, téléchargement manuel dans le lecteur
// Parole Vivante existant. Partage Facebook depuis chaque
// contenu, page Facebook seulement si la structure a
// renseigné son lien en configuration. Publication structure,
// brouillon, programmation, modération du Bureau et
// calendrier éditorial, sur les routes existantes.
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../i18n.dart';
import 'modeles_media.dart';
import 'palette.dart';
import 'service_media.dart';

class PageMediaChretien extends StatefulWidget {
  const PageMediaChretien({
    super.key,
    this.service,
    this.rubriqueInitiale = RubriqueMedia.paroleVivante,
    this.onRetour,
    this.paroleVivante,
  });

  final ServiceMediaChretien? service;
  final RubriqueMedia rubriqueInitiale;
  final VoidCallback? onRetour;

  /// Lecteur Parole Vivante existant, intégré à sa rubrique.
  final Widget? paroleVivante;

  @override
  State<PageMediaChretien> createState() => _PageMediaChretienState();
}

class _PageMediaChretienState extends State<PageMediaChretien> {
  late final ServiceMediaChretien _service;
  late RubriqueMedia _rubrique;
  var _chargement = true;

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceMediaChretienReel();
    _rubrique = widget.rubriqueInitiale;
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

  Future<void> _ouvrir(String lien) async {
    final uri = Uri.tryParse(lien);
    if (uri == null || !await launchUrl(uri)) {
      if (mounted) _dire(tr('Lien indisponible.'));
    }
  }

  String _date(DateTime? date) {
    if (date == null) return '';
    final jour = date.day.toString().padLeft(2, '0');
    final mois = date.month.toString().padLeft(2, '0');
    return '$jour/$mois/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      body: SafeArea(
        child: Column(
          children: [
            _entete(),
            _rubriques(),
            Expanded(child: _corps()),
          ],
        ),
      ),
    );
  }

  Widget _entete() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(8, 10, 16, 4),
      child: Row(
        children: [
          IconButton(
            icon: Icon(Icons.chevron_left,
                color: CouleursTheme.encre(context), size: 28),
            onPressed: widget.onRetour,
          ),
          Container(
            width: 38,
            height: 38,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: PaletteNouvelle.bleuNuit,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: PaletteNouvelle.or),
            ),
            child: const Text(
              'MC',
              style: TextStyle(
                color: PaletteNouvelle.or,
                fontWeight: FontWeight.w800,
                fontSize: 14,
              ),
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Média Chrétien'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 19,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                Text(
                  tr('Département sous tutelle de CONNEXION PROPHÉTIQUE'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                      fontSize: 11, color: CouleursTheme.doux(context)),
                ),
              ],
            ),
          ),
          if (_service.lienFacebook.isNotEmpty)
            IconButton(
              tooltip: tr('Page Facebook'),
              icon: Icon(Icons.facebook, color: CouleursTheme.orTexte(context)),
              onPressed: () => _ouvrir(_service.lienFacebook),
            ),
        ],
      ),
    );
  }

  Widget _rubriques() {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      padding: const EdgeInsets.fromLTRB(16, 6, 16, 8),
      child: Row(
        children: [
          for (final rubrique in RubriqueMedia.values) ...[
            ChoiceChip(
              label: Text(
                rubrique == RubriqueMedia.paroleVivante
                    ? '${tr(rubrique.libelle)} ★'
                    : tr(rubrique.libelle),
              ),
              selected: _rubrique == rubrique,
              onSelected: (_) => setState(() => _rubrique = rubrique),
            ),
            const SizedBox(width: 8),
          ],
        ],
      ),
    );
  }

  Widget _corps() {
    if (_chargement) {
      return const Center(child: CircularProgressIndicator());
    }
    if (_rubrique == RubriqueMedia.paroleVivante &&
        widget.paroleVivante != null) {
      return Column(
        children: [
          _barreQualite(),
          Expanded(child: widget.paroleVivante!),
          if (_service.estStructure) _boutonPublication(),
        ],
      );
    }
    final contenus = _service.contenus(_rubrique);
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 4, 16, 20 + MediaQuery.paddingOf(context).bottom),
      children: [
        _barreQualite(),
        const SizedBox(height: 10),
        if (_service.aEchoue)
          _message(tr('Contenus indisponibles. Vérifiez la connexion.'))
        else if (contenus.isEmpty)
          _message(
              tr('Aucun contenu publié dans cette rubrique pour le moment.'))
        else
          for (final contenu in contenus) _carteContenu(contenu),
        if (_service.estStructure) ...[
          const SizedBox(height: 14),
          _panneauStructure(),
        ],
      ],
    );
  }

  Widget _message(String texte) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Text(texte, style: TextStyle(color: CouleursTheme.doux(context))),
    );
  }

  Widget _barreQualite() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: [
          Expanded(
            child: Text(
              tr('Qualité de lecture'),
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
          SegmentedButton<QualiteLectureMedia>(
            segments: [
              for (final qualite in QualiteLectureMedia.values)
                ButtonSegment(
                  value: qualite,
                  label: Text(tr(qualite.libelle)),
                ),
            ],
            selected: {_service.qualite},
            onSelectionChanged: (choix) async {
              await _service.definirQualite(choix.first);
              if (mounted) setState(() {});
            },
          ),
        ],
      ),
    );
  }

  Widget _carteContenu(ContenuMedia contenu) {
    final meta = [
      if (contenu.auteur.isNotEmpty) contenu.auteur,
      if (contenu.date != null) _date(contenu.date),
      if (contenu.rubrique == RubriqueMedia.directs && contenu.texte.isNotEmpty)
        tr(contenu.texte),
    ].join(' · ');
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            contenu.titre.isEmpty ? tr('Sans titre') : contenu.titre,
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          if (meta.isNotEmpty) ...[
            const SizedBox(height: 3),
            Text(meta,
                style: TextStyle(
                    fontSize: 11, color: CouleursTheme.doux(context))),
          ],
          if (contenu.texte.isNotEmpty &&
              contenu.rubrique != RubriqueMedia.directs) ...[
            const SizedBox(height: 6),
            Text(
              contenu.texte,
              maxLines: 4,
              overflow: TextOverflow.ellipsis,
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.encre(context)),
            ),
          ],
          const SizedBox(height: 8),
          Row(
            children: [
              if (contenu.lien.isNotEmpty)
                FilledButton.icon(
                  onPressed: () => _ouvrir(contenu.lien),
                  icon: const Icon(Icons.play_arrow, size: 18),
                  label: Text(tr('Ouvrir')),
                ),
              const Spacer(),
              IconButton(
                tooltip: tr('Partager sur Facebook'),
                icon:
                    Icon(Icons.facebook, color: CouleursTheme.orTexte(context)),
                onPressed: () => _ouvrir(adressePartageFacebook(contenu.lien)),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _boutonPublication() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 6, 16, 12),
      child: OutlinedButton.icon(
        onPressed: () =>
            setState(() => _rubrique = RubriqueMedia.enseignements),
        icon: const Icon(Icons.edit_note),
        label: Text(tr('Publication et calendrier éditorial')),
      ),
    );
  }

  Widget _panneauStructure() {
    final moderation = [
      ..._service.moderationTemoignages,
      ..._service.calendrier.where(
          (e) => e.statut == 'en_moderation' && e.source != 'temoignages'),
    ];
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
          Text(
            tr('Publication de la structure'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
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
              onPressed: _formulaireFacebook,
              icon: const Icon(Icons.facebook),
              label: Text(tr('Lien de la page Facebook')),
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

  Future<void> _formulaireFacebook() async {
    final controleur = TextEditingController(text: _service.lienFacebook);
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Lien de la page Facebook')),
        content: TextField(
          controller: controleur,
          keyboardType: TextInputType.url,
          decoration: const InputDecoration(
            hintText: 'https://www.facebook.com/...',
          ),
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
      await _service.definirLienFacebook(controleur.text);
      if (mounted) {
        setState(() {});
        _dire(tr('Lien Facebook enregistré.'));
      }
    } catch (_) {
      if (mounted) {
        _dire(tr('Lien refusé. Adresse https de facebook.com seulement.'));
      }
    }
  }

  Future<void> _formulairePublication() async {
    final titre = TextEditingController();
    final texte = TextEditingController();
    var rubrique = _rubrique == RubriqueMedia.temoignages ||
            _rubrique == RubriqueMedia.directs
        ? RubriqueMedia.enseignements
        : _rubrique;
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
        setState(() => _rubrique = rubrique);
        _dire(tr('Publication enregistrée.'));
      }
    } catch (_) {
      if (mounted) _dire(tr('Publication impossible. Réessayez.'));
    }
  }
}
