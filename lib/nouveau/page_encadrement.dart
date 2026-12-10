// Encadrement spirituel, 9 déc. 2026 : remplace l'écran
// Suivi, le nom est Encadrement, les prières restent dans
// cet écran. Trois vues de la maquette, Jeune, Structure et
// Responsable, plus l'onglet Prières repris de l'ancien écran
// Suivi, filiation spirituelle, parrain, filleuls et demandes
// de prière, mêmes flux serveur. L'affectation est un système
// de responsables, pas du parrainage : n'importe quel membre
// peut être désigné responsable par la structure. Aucun
// responsable référent inventé : sans responsable, la carte
// montre À confirmer et le bouton Demander un responsable.
// Contacter ouvre la vraie conversation de la messagerie, par
// le rappel fourni par la racine. Noter un échange enregistre
// la date du jour et la note sur l'affectation.
import 'package:flutter/material.dart';

import '../i18n.dart';
import 'modeles_encadrement.dart';
import 'modeles_t9.dart';
import 'palette.dart';
import 'service_encadrement.dart';
import 'service_t9.dart';

class PageEncadrement extends StatefulWidget {
  const PageEncadrement({
    super.key,
    required this.service,
    required this.encadrement,
    required this.onContacter,
  });
  final ServiceT9 service;
  final ServiceEncadrement encadrement;

  /// Ouvre la conversation directe avec le membre, fourni
  /// par la racine : crée la conversation puis pousse
  /// l'écran de conversation de la messagerie.
  final Future<void> Function(String membreId, String nom) onContacter;

  @override
  State<PageEncadrement> createState() => _PageEncadrementState();
}

class _PageEncadrementState extends State<PageEncadrement> {
  var _charge = false;
  var _enCoursDemande = false;
  var _filtre = 'all';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.encadrement.chargerEncadrement();
    await widget.encadrement.chargerAdmin();
    await widget.service.chargerSuivi();
    if (mounted) setState(() => _charge = true);
  }

  /// Onglets visibles : Jeune toujours, Structure pour la
  /// structure seulement, Mes jeunes quand je suis
  /// responsable d'au moins un membre, Prières toujours.
  List<_Onglet> get _onglets {
    final liste = <_Onglet>[_Onglet.jeune];
    if (widget.encadrement.accesAdmin) liste.add(_Onglet.structure);
    if (widget.encadrement.mesJeunes.isNotEmpty) {
      liste.add(_Onglet.responsable);
    }
    liste.add(_Onglet.prieres);
    return liste;
  }

  String _titreOnglet(_Onglet onglet) => switch (onglet) {
        _Onglet.jeune => tr('Jeune'),
        _Onglet.structure => tr('Structure'),
        _Onglet.responsable => tr('Mes jeunes'),
        _Onglet.prieres => tr('Prières'),
      };

  Future<void> _demander() async {
    if (_enCoursDemande) return;
    setState(() => _enCoursDemande = true);
    final ok = await widget.encadrement.demanderResponsable();
    if (!mounted) return;
    setState(() => _enCoursDemande = false);
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible pour le moment.'))),
      );
    }
  }

  Future<void> _contacter(String membreId, String nom) async {
    try {
      await widget.onContacter(membreId, nom);
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible pour le moment.'))),
      );
    }
  }

  Future<void> _affecter(MembreEncadrement membre) async {
    final choisi = await showModalBottomSheet<CandidatResponsable>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (context) => _FeuilleAffectation(
        membre: membre,
        encadrement: widget.encadrement,
      ),
    );
    if (choisi == null || !mounted) return;
    final ok =
        await widget.encadrement.affecterResponsable(membre.id, choisi.id);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
            ok ? tr('Responsable affecté.') : tr('Impossible pour le moment.')),
      ),
    );
    if (ok) setState(() {});
  }

  Future<void> _noter(JeuneEncadre jeune) async {
    final note = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      showDragHandle: true,
      builder: (context) => _FeuilleNote(jeune: jeune),
    );
    if (note == null || !mounted) return;
    final ok = await widget.encadrement.noterContact(jeune.affectationId, note);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content:
            Text(ok ? tr('Échange noté.') : tr('Impossible pour le moment.')),
      ),
    );
    if (ok) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    final onglets = _onglets;
    return DefaultTabController(
      key: ValueKey(onglets.length),
      length: onglets.length,
      child: Column(
        children: [
          TabBar(
            isScrollable: true,
            tabAlignment: TabAlignment.start,
            labelColor: CouleursTheme.encre(context),
            unselectedLabelColor: CouleursTheme.doux(context),
            indicatorColor: PaletteNouvelle.or,
            tabs: [
              for (final o in onglets) Tab(text: _titreOnglet(o)),
            ],
          ),
          Expanded(
            child: TabBarView(
              children: [
                for (final o in onglets)
                  switch (o) {
                    _Onglet.jeune => _VueJeune(
                        encadrement: widget.encadrement,
                        onDemander: _demander,
                        enCoursDemande: _enCoursDemande,
                        onContacter: _contacter,
                      ),
                    _Onglet.structure => _VueStructure(
                        encadrement: widget.encadrement,
                        filtre: _filtre,
                        onFiltre: (v) => setState(() => _filtre = v),
                        onAffecter: _affecter,
                      ),
                    _Onglet.responsable => _VueResponsable(
                        encadrement: widget.encadrement,
                        onContacter: _contacter,
                        onNoter: _noter,
                      ),
                    _Onglet.prieres => _SectionPrieres(service: widget.service),
                  },
              ],
            ),
          ),
        ],
      ),
    );
  }
}

enum _Onglet { jeune, structure, responsable, prieres }

/// Vue Jeune de la maquette : mon responsable affecté ou
/// À confirmer, pastille Affecté ou En attente, bouton
/// Contacter, demande de responsable.
class _VueJeune extends StatelessWidget {
  const _VueJeune({
    required this.encadrement,
    required this.onDemander,
    required this.enCoursDemande,
    required this.onContacter,
  });
  final ServiceEncadrement encadrement;
  final VoidCallback onDemander;
  final bool enCoursDemande;
  final Future<void> Function(String membreId, String nom) onContacter;

  @override
  Widget build(BuildContext context) {
    final responsable = encadrement.monResponsable;
    final demande = encadrement.demandeEnCours;
    final affecte = responsable != null;
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _CarteMaquette(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _SectionLabel(tr('Mon responsable affecté').toUpperCase()),
                const SizedBox(height: 12),
                Row(
                  children: [
                    CircleAvatar(
                      radius: 25,
                      child: Text(
                        initialesEncadrement(affecte ? responsable.nom : '?'),
                        style: const TextStyle(fontWeight: FontWeight.w800),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            affecte ? responsable.nom : tr('À confirmer'),
                            style: const TextStyle(
                                fontWeight: FontWeight.w800, fontSize: 16),
                          ),
                          Text(
                            tr('Responsable d’encadrement'),
                            style: Theme.of(context).textTheme.bodySmall,
                          ),
                        ],
                      ),
                    ),
                    _PastilleStatut(
                      texte: affecte ? tr('Affecté') : tr('En attente'),
                      ok: affecte,
                    ),
                  ],
                ),
                if (affecte) ...[
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      onPressed: () => onContacter(
                          responsable.responsableId, responsable.nom),
                      child: Text(tr('Contacter')),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        _CarteMaquette(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _SectionLabel(tr('Accompagnement').toUpperCase()),
                const SizedBox(height: 8),
                Text(
                  affecte
                      ? '${tr('Vous êtes actuellement accompagné par')} ${responsable.nom}.'
                      : demande
                          ? tr(
                              'Votre demande d’encadrement a été transmise à la structure.')
                          : tr('Aucun responsable attribué pour le moment.'),
                ),
                const SizedBox(height: 14),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: affecte || demande || enCoursDemande
                        ? null
                        : onDemander,
                    child: Text(affecte
                        ? tr('Suivi actif')
                        : demande
                            ? tr('Demande envoyée')
                            : tr('Demander un responsable')),
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

/// Vue Structure de la maquette : compteurs Suivis et Sans
/// suivi, filtres Tous, Sans suivi et Suivis, liste des
/// membres, bouton Affecter ou Modifier.
class _VueStructure extends StatelessWidget {
  const _VueStructure({
    required this.encadrement,
    required this.filtre,
    required this.onFiltre,
    required this.onAffecter,
  });
  final ServiceEncadrement encadrement;
  final String filtre;
  final ValueChanged<String> onFiltre;
  final Future<void> Function(MembreEncadrement membre) onAffecter;

  @override
  Widget build(BuildContext context) {
    final membres = encadrement.membres;
    final suivis = membres.where((m) => m.estSuivi).length;
    final montres = membres
        .where((m) =>
            filtre == 'all' || (filtre == 'ok' ? m.estSuivi : !m.estSuivi))
        .toList();
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Row(
          children: [
            Expanded(child: _CarteStat('$suivis', tr('Suivis'))),
            const SizedBox(width: 10),
            Expanded(
                child:
                    _CarteStat('${membres.length - suivis}', tr('Sans suivi'))),
          ],
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          children: [
            _PuceFiltre(
                label: tr('Tous'),
                value: 'all',
                filtre: filtre,
                onFiltre: onFiltre),
            _PuceFiltre(
                label: tr('Sans suivi'),
                value: 'wait',
                filtre: filtre,
                onFiltre: onFiltre),
            _PuceFiltre(
                label: tr('Suivis'),
                value: 'ok',
                filtre: filtre,
                onFiltre: onFiltre),
          ],
        ),
        const SizedBox(height: 10),
        if (montres.isEmpty)
          Padding(
            padding: const EdgeInsets.all(12),
            child: Text(tr('Aucun jeune dans ce filtre.')),
          ),
        for (final m in montres) _LigneMembre(m: m, onAffecter: onAffecter),
      ],
    );
  }
}

class _CarteStat extends StatelessWidget {
  const _CarteStat(this.nombre, this.libelle);
  final String nombre;
  final String libelle;

  @override
  Widget build(BuildContext context) {
    return _CarteMaquette(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Column(
          children: [
            Text(nombre,
                style:
                    const TextStyle(fontSize: 25, fontWeight: FontWeight.w800)),
            Text(libelle),
          ],
        ),
      ),
    );
  }
}

class _PuceFiltre extends StatelessWidget {
  const _PuceFiltre({
    required this.label,
    required this.value,
    required this.filtre,
    required this.onFiltre,
  });
  final String label;
  final String value;
  final String filtre;
  final ValueChanged<String> onFiltre;

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label),
      selected: filtre == value,
      onSelected: (_) => onFiltre(value),
    );
  }
}

class _LigneMembre extends StatelessWidget {
  const _LigneMembre({required this.m, required this.onAffecter});
  final MembreEncadrement m;
  final Future<void> Function(MembreEncadrement membre) onAffecter;

  @override
  Widget build(BuildContext context) {
    final pastille = m.estSuivi
        ? (tr('Suivi actif'), true)
        : m.aDemande
            ? (tr('Demande reçue'), false)
            : (tr('Pas encore suivi'), false);
    return _CarteMaquette(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          children: [
            Row(
              children: [
                CircleAvatar(
                  backgroundColor:
                      Theme.of(context).colorScheme.surfaceContainerHighest,
                  child: Text(initialesEncadrement(m.nom)),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(m.nom,
                      style: const TextStyle(fontWeight: FontWeight.w800)),
                ),
                _PastilleStatut(texte: pastille.$1, ok: pastille.$2),
              ],
            ),
            const Divider(height: 20),
            Row(
              children: [
                Expanded(
                  child: Text(
                    m.estSuivi
                        ? '${tr('Responsable')} : ${m.responsableNom}'
                        : tr('Aucun responsable'),
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                ),
                FilledButton.tonal(
                  onPressed: () => onAffecter(m),
                  child: Text(m.estSuivi ? tr('Modifier') : tr('Affecter')),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// Vue Responsable de la maquette : mes jeunes, dernier
/// contact, bouton Contacter, dernier échange, note.
class _VueResponsable extends StatelessWidget {
  const _VueResponsable({
    required this.encadrement,
    required this.onContacter,
    required this.onNoter,
  });
  final ServiceEncadrement encadrement;
  final Future<void> Function(String membreId, String nom) onContacter;
  final Future<void> Function(JeuneEncadre jeune) onNoter;

  @override
  Widget build(BuildContext context) {
    final jeunes = encadrement.mesJeunes;
    if (jeunes.isEmpty) {
      return Center(
        child: Text(tr('Aucun jeune affecté pour le moment.')),
      );
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(
          tr('Mes jeunes'),
          style: Theme.of(context)
              .textTheme
              .titleLarge
              ?.copyWith(fontWeight: FontWeight.w800),
        ),
        const SizedBox(height: 12),
        for (final j in jeunes)
          _CarteMaquette(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                children: [
                  Row(
                    children: [
                      CircleAvatar(child: Text(initialesEncadrement(j.nom))),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(j.nom,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w800)),
                            Text(
                              '${tr('Dernier contact')} : ${j.dernierContact == null ? tr('À planifier') : dateCourteEncadrement(j.dernierContact)}',
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                      ),
                      TextButton(
                        onPressed: () => onContacter(j.jeuneId, j.nom),
                        child: Text(tr('Contacter')),
                      ),
                    ],
                  ),
                  if (j.note.isNotEmpty) ...[
                    const Divider(),
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        '${tr('Dernier échange')} : ${j.note}',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ),
                  ],
                  const SizedBox(height: 8),
                  Align(
                    alignment: Alignment.centerRight,
                    child: FilledButton.tonal(
                      onPressed: () => onNoter(j),
                      child: Text(tr('Noter un échange')),
                    ),
                  ),
                ],
              ),
            ),
          ),
      ],
    );
  }
}

/// Feuille d'affectation de la maquette : recherche par nom
/// ou matricule, liste des candidats avec le nombre de
/// jeunes suivis et la marque Actuel.
class _FeuilleAffectation extends StatefulWidget {
  const _FeuilleAffectation({
    required this.membre,
    required this.encadrement,
  });
  final MembreEncadrement membre;
  final ServiceEncadrement encadrement;

  @override
  State<_FeuilleAffectation> createState() => _FeuilleAffectationState();
}

class _FeuilleAffectationState extends State<_FeuilleAffectation> {
  final _recherche = TextEditingController();
  var _candidats = <CandidatResponsable>[];
  var _derniereRecherche = '';
  var _rechercheFaite = false;

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  int _jeunesSuivis(String responsableId) => widget.encadrement.membres
      .where((m) => m.responsableId == responsableId)
      .length;

  Future<void> _chercher(String saisie) async {
    if (saisie.trim().length < 3 || saisie.trim() == _derniereRecherche) {
      return;
    }
    _derniereRecherche = saisie.trim();
    final trouves = await widget.encadrement.chercherResponsable(saisie);
    if (!mounted) return;
    setState(() {
      _candidats = trouves;
      _rechercheFaite = true;
    });
  }

  @override
  Widget build(BuildContext context) {
    final saisie = _recherche.text.trim();
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.fromLTRB(
            20, 4, 20, MediaQuery.of(context).viewInsets.bottom + 20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              widget.membre.estSuivi
                  ? tr('Changer de responsable')
                  : tr('Affecter un responsable'),
              style: Theme.of(context).textTheme.titleLarge,
            ),
            Text(widget.membre.nom,
                style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 12),
            TextField(
              controller: _recherche,
              onChanged: (v) {
                setState(() {});
                _chercher(v);
              },
              decoration: InputDecoration(
                hintText: tr('Rechercher par nom ou matricule'),
                border:
                    OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
              ),
            ),
            const SizedBox(height: 8),
            if (saisie.isNotEmpty && saisie.length < 3)
              Text(tr('Saisissez au moins 3 caractères.'),
                  style: Theme.of(context).textTheme.bodySmall)
            else if (_rechercheFaite && _candidats.isEmpty)
              Text(tr('Aucun membre trouvé.'),
                  style: Theme.of(context).textTheme.bodySmall)
            else
              for (final c in _candidats)
                ListTile(
                  leading:
                      CircleAvatar(child: Text(initialesEncadrement(c.nom))),
                  title: Text(c.nom),
                  subtitle: Text(
                    '${jeunesSuivisPar(_jeunesSuivis(c.id))}${c.id == widget.membre.responsableId ? ' · ${tr('Actuel')}' : ''}',
                  ),
                  onTap: () => Navigator.pop(context, c),
                ),
          ],
        ),
      ),
    );
  }
}

/// Feuille de notation d'un échange : date du jour et note,
/// enregistrées sur l'affectation.
class _FeuilleNote extends StatefulWidget {
  const _FeuilleNote({required this.jeune});
  final JeuneEncadre jeune;

  @override
  State<_FeuilleNote> createState() => _FeuilleNoteState();
}

class _FeuilleNoteState extends State<_FeuilleNote> {
  final _note = TextEditingController();

  @override
  void initState() {
    super.initState();
    _note.text = widget.jeune.note;
  }

  @override
  void dispose() {
    _note.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.fromLTRB(
            20, 4, 20, MediaQuery.of(context).viewInsets.bottom + 20),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr('Noter un échange'),
              style: Theme.of(context).textTheme.titleLarge,
            ),
            Text(widget.jeune.nom,
                style: Theme.of(context).textTheme.bodyMedium),
            const SizedBox(height: 14),
            TextField(
              controller: _note,
              autofocus: true,
              minLines: 3,
              maxLines: 6,
              decoration: InputDecoration(
                hintText: tr('Votre note'),
                border:
                    OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => Navigator.pop(context),
                    child: Text(tr('Annuler')),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: FilledButton(
                    onPressed: () => Navigator.pop(context, _note.text.trim()),
                    child: Text(tr('Enregistrer')),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// Prières, reprises de l'ancien écran Suivi sans changement
/// de fond : filiation spirituelle, nouvelle demande de
/// prière, mes demandes de prière.
class _SectionPrieres extends StatefulWidget {
  const _SectionPrieres({required this.service});
  final ServiceT9 service;

  @override
  State<_SectionPrieres> createState() => _SectionPrieresState();
}

class _SectionPrieresState extends State<_SectionPrieres>
    with AutomaticKeepAliveClientMixin {
  final _texte = TextEditingController();
  var _enCours = false;

  @override
  bool get wantKeepAlive => true;

  @override
  void dispose() {
    _texte.dispose();
    super.dispose();
  }

  Future<void> _envoyer() async {
    final texte = _texte.text.trim();
    if (texte.isEmpty || _enCours) return;
    setState(() => _enCours = true);
    final ok = await widget.service.envoyerDemande(texte);
    if (!mounted) return;
    setState(() => _enCours = false);
    if (ok) {
      _texte.clear();
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible pour le moment.'))),
      );
    }
  }

  /// Compteur réel du serveur, singulier et pluriel.
  String _compteurFilleuls(int n) =>
      '$n ${n == 1 ? tr('membre suivi') : tr('membres suivis')}';

  String _dateCourte(DateTime? date) {
    if (date == null) return '';
    final j = date.day.toString().padLeft(2, '0');
    final m = date.month.toString().padLeft(2, '0');
    return '$j/$m/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    super.build(context);
    final s = widget.service;
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _CarteMaquette(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(14, 12, 14, 9),
                child: Text(
                  tr('Filiation spirituelle'),
                  style: TextStyle(
                    fontSize: 15.7,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
              Divider(height: 1, color: CouleursTheme.ligne(context)),
              _LigneFiliation(
                libelle: tr('Mon parrain'),
                valeur: s.monParrain == null || s.monParrain!.nom.isEmpty
                    ? tr('À confirmer')
                    : s.monParrain!.nom,
              ),
              Divider(height: 1, color: CouleursTheme.ligne(context)),
              _LigneFiliation(
                libelle: tr('Mes filleuls'),
                valeur: _compteurFilleuls(s.filleuls.length),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        _CarteMaquette(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  tr('Nouvelle demande de prière'),
                  style: TextStyle(
                    fontSize: 15.7,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _texte,
                  maxLines: 3,
                  // Lot 5, diagnostic 10 déc. 2026 : champ à fond
                  // blanc, texte du thème clair en sombre, blanc
                  // sur blanc. Fond et texte du thème, comme les
                  // champs du lot 2.
                  style: TextStyle(color: CouleursTheme.encre(context)),
                  decoration: InputDecoration(
                    hintText:
                        tr('Écrire ma demande de prière confidentielle...'),
                    filled: true,
                    fillColor: CouleursTheme.carte(context),
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide:
                          BorderSide(color: CouleursTheme.ligne(context)),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide:
                          BorderSide(color: CouleursTheme.ligne(context)),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide:
                          BorderSide(color: CouleursTheme.orTexte(context)),
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                FilledButton(
                  onPressed: _enCours ? null : _envoyer,
                  child: Text(tr('Envoyer')),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        _TitreSectionMaquette(tr('Mes demandes de prière')),
        if (s.demandes.isEmpty)
          _CarteMaquette(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 16),
              child: Text(
                tr('Aucune demande pour le moment.'),
                style: TextStyle(
                    color: CouleursTheme.doux(context), fontSize: 14.7),
              ),
            ),
          )
        else
          for (final d in s.demandes)
            _CarteDemande(demande: d, date: _dateCourte(d.date)),
      ],
    );
  }
}

/// Carte de la maquette : rayon 16, bordure du thème,
/// ombre légère. Lot 5, diagnostic 10 déc. 2026 : couleur
/// blanche codée en dur remplacée par la carte du thème.
class _CarteMaquette extends StatelessWidget {
  const _CarteMaquette({required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        // Lot 5, diagnostic 10 déc. 2026 : carte blanche codée
        // en dur, textes du thème clairs dessus en sombre,
        // blancs sur blanc. Carte du thème.
        color: CouleursTheme.carte(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0D0D1B3E),
            blurRadius: 3,
            offset: Offset(0, 1),
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: child,
    );
  }
}

/// Ligne clé-valeur de la carte Filiation, maquette :
/// libellé gris, valeur encre en gras.
class _LigneFiliation extends StatelessWidget {
  const _LigneFiliation({required this.libelle, required this.valeur});
  final String libelle;
  final String valeur;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
      child: Row(
        children: [
          Expanded(
            child: Text(
              libelle,
              style:
                  TextStyle(color: CouleursTheme.doux(context), fontSize: 14.7),
            ),
          ),
          const SizedBox(width: 12),
          Flexible(
            child: Text(
              valeur,
              textAlign: TextAlign.right,
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
                fontSize: 14.7,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Titre de section de la maquette : capitales, 12,8 px,
/// graisse 800, souligné or 26 px, gris #475569.
class _TitreSectionMaquette extends StatelessWidget {
  const _TitreSectionMaquette(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(2, 2, 2, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(texte).toUpperCase(),
            style: TextStyle(
              // Lot 5, diagnostic 10 déc. 2026 : gris #475569
              // sur fond sombre, 2,45 pour 1. Couleur douce
              // du thème.
              color: CouleursTheme.doux(context),
              fontSize: 12.8,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.9,
            ),
          ),
          const SizedBox(height: 6),
          Container(
            width: 26,
            height: 3,
            decoration: BoxDecoration(
              color: CouleursTheme.orIcone(context),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
        ],
      ),
    );
  }
}

/// Carte de demande, maquette : pastille verte et date en
/// haut, texte dessous. Le statut et la note de suivi du
/// Bureau restent en dessous, en petit gris : la maquette
/// ne les montre pas, ils ne sont pas supprimés.
class _CarteDemande extends StatelessWidget {
  const _CarteDemande({required this.demande, required this.date});
  final DemandeSuivi demande;
  final String date;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: _CarteMaquette(
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                    decoration: BoxDecoration(
                      color: const Color(0xFFCCFBF1),
                      borderRadius: BorderRadius.circular(7),
                    ),
                    child: Text(
                      tr('Reçue par l\'intercession'),
                      style: const TextStyle(
                        fontSize: 11.8,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF0F766E),
                      ),
                    ),
                  ),
                  if (date.isNotEmpty) ...[
                    const SizedBox(width: 6),
                    Text(
                      date,
                      style: TextStyle(
                          color: CouleursTheme.doux(context), fontSize: 12.5),
                    ),
                  ],
                ],
              ),
              const SizedBox(height: 8),
              Text(
                demande.texte,
                style: TextStyle(
                    color: CouleursTheme.encre(context), fontSize: 14.7),
              ),
              const SizedBox(height: 4),
              Text(
                libelleStatutDemande(demande.statut),
                style: TextStyle(
                    color: CouleursTheme.doux(context), fontSize: 12.5),
              ),
              if (demande.noteSuivi.isNotEmpty) ...[
                const SizedBox(height: 4),
                Text(
                  demande.noteSuivi,
                  style: TextStyle(
                      color: CouleursTheme.doux(context), fontSize: 12.5),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

/// Pastille de statut de la maquette d'encadrement : verte
/// quand c'est bon, orange sinon.
class _PastilleStatut extends StatelessWidget {
  const _PastilleStatut({required this.texte, required this.ok});
  final String texte;
  final bool ok;

  @override
  Widget build(BuildContext context) {
    final couleur =
        ok ? Colors.green.shade800 : const Color(0xFFBF360C);
    final fond = ok ? Colors.green.shade50 : Colors.orange.shade50;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
      decoration:
          BoxDecoration(color: fond, borderRadius: BorderRadius.circular(20)),
      child: Text(
        texte,
        style: TextStyle(
            color: couleur, fontSize: 11, fontWeight: FontWeight.w800),
      ),
    );
  }
}

/// Libellé de section de la maquette : capitales, graisse
/// 800, espacement 1, gris.
class _SectionLabel extends StatelessWidget {
  const _SectionLabel(this.text);
  final String text;

  @override
  Widget build(BuildContext context) => Text(
        text,
        style: Theme.of(context).textTheme.labelMedium?.copyWith(
              fontWeight: FontWeight.w800,
              letterSpacing: 1,
              color: Theme.of(context).colorScheme.onSurfaceVariant,
            ),
      );
}
