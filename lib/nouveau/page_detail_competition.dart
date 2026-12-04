// Détail d'une compétition : informations, inscriptions et homologation.
import 'package:flutter/material.dart';

import '../api.dart';
import 'palette.dart';

class PageDetailCompetition extends StatefulWidget {
  const PageDetailCompetition({super.key, required this.competition});
  final Map<String, dynamic> competition;

  @override
  State<PageDetailCompetition> createState() => _PageDetailCompetitionState();
}

class _PageDetailCompetitionState extends State<PageDetailCompetition> {
  var _chargement = true;
  var _action = false;
  String? _erreur;
  List<Map<String, dynamic>> _inscriptions = [];
  bool _peutGerer = false;
  Map<String, dynamic> _competition = {};

  String get _id => widget.competition['id'].toString();

  @override
  void initState() {
    super.initState();
    _competition = Map<String, dynamic>.from(widget.competition);
    _charger();
  }

  Future<void> _charger() async {
    if (mounted) setState(() { _chargement = true; _erreur = null; });
    try {
      final details = await api.fetchCompetition(_id);
      final delegations = await api.fetchCompetitionDelegations();
      final peutGerer = api.role == 'admin_general' ||
          api.fonctionAdmin == 'responsable_competitions' ||
          delegations.any((d) => d['est_responsable'] == true &&
              (d['id']?.toString() == (details['delegation_id'] ?? widget.competition['delegation_id'])?.toString()));
      if (mounted) setState(() {
        _competition = details.isEmpty
            ? Map<String, dynamic>.from(widget.competition)
            : details;
        _peutGerer = peutGerer;
      });
      final inscriptions = await api.fetchInscriptionsCompetition(_id);
      if (mounted) setState(() => _inscriptions = inscriptions);
    } catch (e) {
      if (mounted) setState(() => _erreur =
          e is ApiException ? e.message : 'Chargement impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _chargement = false);
    }
  }

  void _message(String message) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _inscrire() async {
    setState(() => _action = true);
    try {
      await api.inscrireCompetition(_id);
      _message('Inscription enregistrée.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Inscription impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _contenuInscriptions() {
    final ouverte = _competition['statut']?.toString() == 'ouverte';
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Inscriptions (${_inscriptions.length})'),
      if (ouverte)
        Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: FilledButton.tonalIcon(
            onPressed: _action ? null : _inscrire,
            icon: const Icon(Icons.how_to_reg_outlined),
            label: const Text('S’inscrire'),
          ),
        ),
      if (_inscriptions.isEmpty)
        const Text('Aucune inscription pour le moment.'),
      for (final inscription in _inscriptions)
        ListTile(
          contentPadding: EdgeInsets.zero,
          title: Text(inscription['nom_complet']?.toString() ?? ''),
          subtitle: Text(inscription['matricule']?.toString() ?? ''),
          trailing: Text(inscription['statut']?.toString() ?? ''),
        ),
    ]);
  }

  @override
  Widget build(BuildContext context) {
    final titre = widget.competition['titre']?.toString() ?? 'Compétition';
    return Scaffold(
      appBar: AppBar(
        title: Text(titre, maxLines: 1, overflow: TextOverflow.ellipsis),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
        elevation: 0,
      ),
      body: RefreshIndicator(
        onRefresh: _charger,
        child: ListView(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 32),
          children: [
            _entete(),
            const SizedBox(height: 12),
            if (!_chargement && _erreur == null) _blocHomologation(),
            const SizedBox(height: 18),
            if (_chargement)
              const Center(child: Padding(
                padding: EdgeInsets.all(28), child: CircularProgressIndicator(),
              )),
            if (_erreur != null) ...[
              Text(_erreur!, style: const TextStyle(color: Colors.red)),
              TextButton(onPressed: _charger, child: const Text('Réessayer')),
            ],
            if (!_chargement && _erreur == null) _contenuInscriptions(),
          ],
        ),
      ),
    );
  }

  Widget _entete() {
    final description = widget.competition['description']?.toString() ?? '';
    final delegation = widget.competition['delegation']?.toString() ?? '';
    final saison = widget.competition['saison']?.toString() ?? '';
    return Card(
      elevation: 0,
      color: const Color(0xFFF5F7FB),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(widget.competition['discipline'] == 'quiz_biblique'
              ? 'DÉFI BIBLIQUE'
              : widget.competition['discipline'] == 'football'
                  ? 'FOOTBALL'
                  : 'COMPÉTITION',
            style: const TextStyle(fontSize: 11, letterSpacing: 1.1,
              fontWeight: FontWeight.w800, color: Color(0xFFB47B17))),
          if (description.isNotEmpty) ...[
            const SizedBox(height: 8), Text(description),
          ],
          if (delegation.isNotEmpty || saison.isNotEmpty) ...[
            const SizedBox(height: 10),
            Text([delegation, saison].where((v) => v.isNotEmpty).join(' · '),
              style: const TextStyle(color: Colors.black54, fontSize: 12)),
          ],
        ]),
      ),
    );
  }

  Widget _blocHomologation() {
    final statut = _competition['statut']?.toString() ?? '';
    final homologation = _competition['statut_homologation']?.toString() ?? 'non_soumise';
    final incluse = _competition['compte_classement_national'] == true;
    final admin = api.role == 'admin_general';
    final peutDemarrer = _peutGerer && statut == 'ouverte';
    final peutTerminer = _peutGerer && statut == 'en_cours';
    final peutSoumettre = _peutGerer && statut == 'terminee' &&
        homologation != 'homologuee';
    final peutDecider = admin && statut == 'terminee' &&
        homologation == 'en_attente';

    if (!peutDemarrer && !peutTerminer && !peutSoumettre &&
        !peutDecider && homologation == 'non_soumise') {
      return const SizedBox.shrink();
    }
    final libelle = switch (homologation) {
      'homologuee' => 'Homologuée nationalement',
      'en_attente' => 'Homologation en attente',
      'refusee' => 'Homologation refusée',
      'suspendue' => 'Homologation suspendue',
      _ => 'Non soumise',
    };
    return Card(
      elevation: 0,
      color: const Color(0xFFF5F7FB),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            const Icon(Icons.verified_outlined, color: Color(0xFFB47B17)),
            const SizedBox(width: 8),
            Expanded(child: Text(libelle,
              style: const TextStyle(fontWeight: FontWeight.w700))),
          ]),
          if (peutDemarrer || peutTerminer) ...[
            const SizedBox(height: 8),
            Text(peutDemarrer
                ? 'La compétition est ouverte aux inscriptions.'
                : 'La compétition est en cours. Vous pouvez clôturer les épreuves lorsque les résultats sont prêts.'),
            const SizedBox(height: 8),
            FilledButton.tonalIcon(
              onPressed: _action ? null : () => _changerStatut(
                peutDemarrer ? 'en_cours' : 'terminee'),
              icon: Icon(peutDemarrer ? Icons.play_arrow : Icons.flag_outlined),
              label: Text(peutDemarrer
                  ? 'Démarrer la compétition'
                  : 'Terminer la compétition'),
            ),
          ],
          if (homologation == 'homologuee')
            Padding(
              padding: const EdgeInsets.only(top: 6),
              child: Text(incluse
                  ? 'Cette épreuve alimente le palmarès national de sa discipline.'
                  : 'Cette épreuve est homologuée mais non retenue au palmarès national.'),
            ),
          if (peutSoumettre) ...[
            const SizedBox(height: 8),
            const Text('La compétition est terminée. Vous pouvez transmettre le dossier à l’administration nationale.'),
            const SizedBox(height: 8),
            FilledButton.tonalIcon(
              onPressed: _action ? null : _soumettreHomologation,
              icon: const Icon(Icons.outbox_outlined),
              label: const Text('Soumettre à homologation'),
            ),
          ],
          if (peutDecider) ...[
            const SizedBox(height: 8),
            const Text('Vérifiez les résultats avant de décider de leur publication nationale.'),
            const SizedBox(height: 8),
            Wrap(spacing: 8, children: [
              OutlinedButton.icon(
                onPressed: _action ? null : () => _deciderHomologation('refusee'),
                icon: const Icon(Icons.close),
                label: const Text('Refuser'),
              ),
              FilledButton.icon(
                onPressed: _action ? null : () => _deciderHomologation('homologuee'),
                icon: const Icon(Icons.verified),
                label: const Text('Homologuer'),
              ),
            ]),
          ],
        ]),
      ),
    );
  }

  Future<void> _changerStatut(String statut) async {
    final confirme = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(statut == 'terminee'
            ? 'Terminer la compétition ?'
            : 'Démarrer la compétition ?'),
        content: Text(statut == 'terminee'
            ? 'La compétition sera marquée comme terminée. Vous pourrez ensuite soumettre le dossier à homologation.'
            : 'La compétition passera au statut « en cours ».'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Confirmer')),
        ],
      ),
    );
    if (confirme != true) return;
    setState(() => _action = true);
    try {
      await api.changerStatutCompetition(_id, statut);
      _message(statut == 'terminee'
          ? 'Compétition terminée. Vous pouvez demander son homologation.'
          : 'Compétition démarrée.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Modification du statut impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _soumettreHomologation() async {
    setState(() => _action = true);
    try {
      await api.soumettreHomologationCompetition(_id);
      _message('Dossier transmis à l’administration nationale.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Soumission de l’homologation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _deciderHomologation(String decision) async {
    final motif = TextEditingController();
    if (decision == 'refusee') {
      final confirme = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: const Text('Refuser l’homologation'),
          content: TextField(
            controller: motif,
            maxLines: 3,
            decoration: const InputDecoration(
              labelText: 'Motif du refus',
              border: OutlineInputBorder(),
            ),
          ),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
            FilledButton(onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Confirmer')),
          ],
        ),
      );
      if (confirme != true) return;
      if (motif.text.trim().length < 5) {
        _message('Veuillez préciser un motif de refus (5 caractères minimum).');
        return;
      }
    } else {
      final confirme = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: const Text('Homologuer cette compétition ?'),
          content: const Text('Les résultats seront publiés dans le palmarès national de leur discipline.'),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
            FilledButton(onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Homologuer')),
          ],
        ),
      );
      if (confirme != true) return;
    }
    setState(() => _action = true);
    try {
      await api.deciderHomologationCompetition(
        _id, decision: decision,
        motif: decision == 'refusee' ? motif.text.trim() : null,
      );
      _message(decision == 'homologuee'
          ? 'Compétition homologuée et ajoutée au palmarès national.'
          : 'Homologation refusée. Le motif a été enregistré.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Décision d’homologation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _sectionTitre(String titre) => Padding(
    padding: const EdgeInsets.only(bottom: 10),
    child: Text(titre, style: const TextStyle(fontSize: 18,
      fontWeight: FontWeight.w800, color: PaletteNouvelle.bleuNuit)),
  );
}
