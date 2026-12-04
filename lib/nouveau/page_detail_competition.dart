// Détail d'une compétition : informations, inscriptions, homologation et football.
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
  List<Map<String, dynamic>> _equipes = [];
  List<Map<String, dynamic>> _matchs = [];
  List<Map<String, dynamic>> _classement = [];
  bool _peutGerer = false;
  Map<String, dynamic> _competition = {};

  String get _id => widget.competition['id'].toString();
  bool get _football => widget.competition['discipline'] == 'football';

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
      if (_football) {
        final resultats = await Future.wait([
          api.fetchEquipesFootball(_id),
          api.fetchMatchsFootball(_id),
          api.fetchClassementFootball(_id),
        ]);
        if (mounted) setState(() {
          _equipes = resultats[0];
          _matchs = resultats[1];
          _classement = resultats[2];
        });
      }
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
            if (!_chargement && _erreur == null && _football) _contenuFootball(),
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
          Text(widget.competition['discipline'] == 'football'
              ? (_competition['mode_football'] == 'recreatif'
                  ? 'FOOTBALL RÉCRÉATIF · MATCHS AMICAUX'
                  : 'FOOTBALL COMPÉTITIF')
              : widget.competition['discipline'] == 'quiz_biblique'
                  ? 'DÉFI BIBLIQUE'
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
          content: const Text('La compétition sera marquée comme homologuée nationalement.'),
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
          ? 'Compétition homologuée.'
          : 'Homologation refusée. Le motif a été enregistré.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Décision d’homologation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _contenuFootball() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Classement'),
      if (_classement.isEmpty)
        const Text('Le classement sera disponible après validation des premiers résultats.')
      else
        Card(
          elevation: 0,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14),
            side: const BorderSide(color: Color(0xFFE5E9F0))),
          child: Column(children: [
            const Padding(
              padding: EdgeInsets.fromLTRB(12, 12, 12, 4),
              child: Row(children: [
                Expanded(child: Text('Équipe', style: TextStyle(fontWeight: FontWeight.bold))),
                Text('J  V  N  D', style: TextStyle(fontWeight: FontWeight.bold)),
                SizedBox(width: 12),
                Text('Pts', style: TextStyle(fontWeight: FontWeight.bold)),
              ]),
            ),
            for (final row in _classement)
              ListTile(
                dense: true,
                leading: CircleAvatar(
                  radius: 14,
                  child: Text('${row['rang'] ?? '-'}',
                    style: const TextStyle(fontSize: 12)),
                ),
                title: Text(row['nom']?.toString() ?? ''),
                trailing: Text('${row['joues'] ?? 0}  ${row['gagnes'] ?? 0}  ${row['nuls'] ?? 0}  ${row['perdus'] ?? 0}     ${row['points'] ?? 0}',
                  style: const TextStyle(fontWeight: FontWeight.w700)),
              ),
          ]),
        ),
      const SizedBox(height: 18),
      Row(children: [
        Expanded(child: _sectionTitre('Équipes · ${_equipes.length}')),
        if (_peutGerer) IconButton(
          tooltip: 'Ajouter une équipe',
          onPressed: _action ? null : _ajouterEquipeFootball,
          icon: const Icon(Icons.add_circle_outline),
        ),
      ]),
      if (_equipes.isEmpty) const Text('Aucune équipe inscrite pour le moment.'),
      for (final equipe in _equipes)
        ListTile(
          contentPadding: EdgeInsets.zero,
          leading: const CircleAvatar(child: Icon(Icons.shield_outlined)),
          title: Text(equipe['nom']?.toString() ?? ''),
          subtitle: Text('${equipe['nombre_joueurs'] ?? 0} joueur(s) · Voir l’effectif'),
          trailing: Row(mainAxisSize: MainAxisSize.min, children: [
            if (_peutGerer)
              IconButton(
                tooltip: 'Modifier l’équipe',
                onPressed: _action ? null : () => _ajouterEquipeFootball(equipe),
                icon: const Icon(Icons.edit_outlined),
              ),
            const Icon(Icons.chevron_right),
          ]),
          onTap: () => _ouvrirEffectifFootball(equipe),
        ),
      const SizedBox(height: 12),
      Row(children: [
        Expanded(child: _sectionTitre('Rencontres · ${_matchs.length}')),
        if (_peutGerer) IconButton(
          tooltip: 'Programmer une rencontre',
          onPressed: _action || _equipes.length < 2 ? null : _programmerMatchFootball,
          icon: const Icon(Icons.event_available_outlined),
        ),
      ]),
      if (_matchs.isEmpty) const Text('Le calendrier n’a pas encore été publié.'),
      for (final match in _matchs)
        Card(
          elevation: 0,
          margin: const EdgeInsets.only(bottom: 8),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 6),
            child: Column(children: [
              ListTile(
                title: Text('${match['equipe_domicile'] ?? 'Équipe A'}  -  ${match['equipe_exterieur'] ?? 'Équipe B'}'),
                subtitle: Text('Journée ${match['journee'] ?? 1} · ${match['statut'] ?? ''}'),
                trailing: Text(
                  match['score_domicile'] == null
                      ? 'À jouer'
                      : '${match['score_domicile']} - ${match['score_exterieur']}',
                  style: const TextStyle(fontWeight: FontWeight.w800),
                ),
              ),
              if (_peutGerer && match['statut'] == 'planifie')
                Align(alignment: Alignment.centerRight, child: TextButton.icon(
                  onPressed: _action ? null : () => _modifierProgrammationMatchFootball(match),
                  icon: const Icon(Icons.edit_calendar_outlined),
                  label: const Text('Modifier la programmation'),
                )),
              Align(alignment: Alignment.centerRight, child: TextButton.icon(
                onPressed: _action ? null : () => _ouvrirFeuilleMatchFootball(match),
                icon: const Icon(Icons.assignment_outlined),
                label: const Text('Feuille de match'),
              )),
              Align(alignment: Alignment.centerRight, child: TextButton.icon(
                onPressed: _action ? null : () => _ouvrirEvenementsMatchFootball(match),
                icon: const Icon(Icons.sports_soccer_outlined),
                label: const Text('Événements du match'),
              )),
              if (_peutGerer && ['planifie', 'conteste'].contains(match['statut']))
                Align(alignment: Alignment.centerRight, child: TextButton.icon(
                  onPressed: _action ? null : () => _saisirScoreFootball(match),
                  icon: const Icon(Icons.edit_note),
                  label: const Text('Saisir le score'),
                )),
              if (_peutGerer && _competition['mode_football'] == 'recreatif' && match['statut'] == 'soumis')
                Align(alignment: Alignment.centerRight, child: TextButton.icon(
                  onPressed: _action ? null : () => _confirmerScoreAmicalFootball(match),
                  icon: const Icon(Icons.handshake_outlined),
                  label: const Text('Confirmer le match amical'),
                )),
              if (api.role == 'admin_general' && _competition['mode_football'] != 'recreatif' && match['statut'] == 'soumis')
                Wrap(alignment: WrapAlignment.end, children: [
                  TextButton.icon(
                    onPressed: _action ? null : () => _contesterScoreFootball(match),
                    icon: const Icon(Icons.flag_outlined),
                    label: const Text('Contester'),
                  ),
                  TextButton.icon(
                    onPressed: _action ? null : () => _validerScoreFootball(match),
                    icon: const Icon(Icons.verified_outlined),
                    label: const Text('Valider le résultat'),
                  ),
                ]),
              if ((match['motif_contestation'] ?? '').toString().isNotEmpty)
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                  child: Text('Motif : ${match['motif_contestation']}',
                    style: const TextStyle(color: Colors.deepOrange, fontSize: 12)),
                ),
            ]),
          ),
        ),
      const SizedBox(height: 8),
      Text(
        _competition['mode_football'] == 'recreatif'
            ? 'Les scores des matchs amicaux sont confirmés par le gestionnaire. Ils restent hors du palmarès national.'
            : 'Seuls les scores validés par l’administration comptent au classement.',
        style: const TextStyle(color: Colors.black54, fontSize: 12),
      ),
    ]);
  }

  Future<void> _ajouterEquipeFootball([Map<String, dynamic>? equipeExistante]) async {
    final equipeId = equipeExistante?['id']?.toString();
    final nom = TextEditingController(text: equipeExistante?['nom']?.toString() ?? '');
    final code = TextEditingController(text: equipeExistante?['code']?.toString() ?? '');
    final modifier = equipeExistante != null;
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(modifier ? 'Modifier l’équipe' : 'Ajouter une équipe'),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          TextField(controller: nom, decoration: const InputDecoration(labelText: 'Nom de l’équipe')),
          TextField(controller: code, decoration: const InputDecoration(labelText: 'Code (facultatif)')),
        ]),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: Text(modifier ? 'Enregistrer' : 'Créer')),
        ],
      ),
    );
    if (ok != true) return;
    if (nom.text.trim().length < 2) {
      _message('Le nom de l’équipe doit contenir au moins 2 caractères.');
      return;
    }
    setState(() => _action = true);
    try {
      if (modifier && equipeId != null) {
        await api.modifierEquipeFootball(
          _id, equipeId, nom: nom.text.trim(), code: code.text.trim(),
        );
        _message('Équipe mise à jour.');
      } else {
        await api.creerEquipeFootball(_id, nom: nom.text.trim(), code: code.text.trim());
        _message('Équipe ajoutée.');
      }
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Enregistrement de l’équipe impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _programmerMatchFootball() async {
    String domicile = _equipes.first['id'].toString();
    String exterieur = _equipes[1]['id'].toString();
    final journee = TextEditingController(text: '1');
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(builder: (ctx, refresh) => AlertDialog(
        title: const Text('Programmer une rencontre'),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          DropdownButtonFormField<String>(
            value: domicile,
            decoration: const InputDecoration(labelText: 'Équipe à domicile'),
            items: _equipes.map((e) => DropdownMenuItem(
              value: e['id'].toString(), child: Text(e['nom'].toString()))).toList(),
            onChanged: (v) => refresh(() { if (v != null) domicile = v; }),
          ),
          DropdownButtonFormField<String>(
            value: exterieur,
            decoration: const InputDecoration(labelText: 'Équipe visiteuse'),
            items: _equipes.map((e) => DropdownMenuItem(
              value: e['id'].toString(), child: Text(e['nom'].toString()))).toList(),
            onChanged: (v) => refresh(() { if (v != null) exterieur = v; }),
          ),
          TextField(controller: journee, keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Journée')),
        ]),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Programmer')),
        ],
      )),
    );
    if (ok != true) return;
    final numero = int.tryParse(journee.text);
    if (domicile == exterieur || numero == null || numero < 1) {
      _message('Choisissez deux équipes différentes et une journée valide.');
      return;
    }
    setState(() => _action = true);
    try {
      await api.creerMatchFootball(_id,
        equipeDomicileId: domicile, equipeExterieurId: exterieur, journee: numero);
      _message('Rencontre programmée.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Programmation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _modifierProgrammationMatchFootball(
    Map<String, dynamic> match,
  ) async {
    final matchId = match['id']?.toString() ?? '';
    if (matchId.isEmpty) return;
    final journee = TextEditingController(text: '${match['journee'] ?? 1}');
    final dateInitiale = match['date_prevue']?.toString();
    final date = TextEditingController(
      text: dateInitiale == null ? '' : dateInitiale.substring(0, 16).replaceFirst('T', ' '),
    );
    final lieu = TextEditingController(text: match['lieu']?.toString() ?? '');
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Modifier la programmation'),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          TextField(controller: journee, keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Journée')),
          TextField(controller: date,
            decoration: const InputDecoration(
              labelText: 'Date et heure (AAAA-MM-JJ HH:MM)',
              hintText: 'Facultatif',
            )),
          TextField(controller: lieu,
            decoration: const InputDecoration(labelText: 'Lieu')),
        ]),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Enregistrer')),
        ],
      ),
    );
    if (ok != true) return;
    final numero = int.tryParse(journee.text);
    DateTime? dateParsee;
    if (date.text.trim().isNotEmpty) {
      dateParsee = DateTime.tryParse(date.text.trim().replaceFirst(' ', 'T'));
    }
    if (numero == null || numero < 1 || numero > 100 ||
        (date.text.trim().isNotEmpty && dateParsee == null)) {
      _message('Vérifiez le numéro de journée et le format de date.');
      return;
    }
    setState(() => _action = true);
    try {
      await api.modifierProgrammationMatchFootball(
        _id, matchId,
        journee: numero,
        datePrevue: dateParsee?.toIso8601String(),
        lieu: lieu.text.trim(),
      );
      _message('Programmation mise à jour.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Modification impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _ouvrirStatistiquesJoueurFootball(
    Map<String, dynamic> joueur,
  ) async {
    final joueurId = joueur['id']?.toString() ?? '';
    if (joueurId.isEmpty) {
      _message('Identifiant du joueur indisponible.');
      return;
    }
    try {
      final resultat = await api.fetchStatistiquesJoueurFootball(_id, joueurId);
      if (!mounted) return;
      final stats = resultat['statistiques'] is Map
          ? Map<String, dynamic>.from(resultat['statistiques'] as Map)
          : resultat;
      final nom = resultat['joueur']?.toString() ??
          joueur['nom_complet']?.toString() ?? 'Joueur';
      await showDialog<void>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text('Statistiques · $nom'),
          content: SizedBox(
            width: 360,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Équipe : ${resultat['equipe'] ?? '—'}'),
                const SizedBox(height: 8),
                Text('Feuilles de match validées : ${stats['feuilles_validees'] ?? 0}'),
                Text('Buts : ${stats['buts'] ?? 0}'),
                Text('Cartons jaunes : ${stats['cartons_jaunes'] ?? 0}'),
                Text('Cartons rouges : ${stats['cartons_rouges'] ?? 0}'),
                Text('Entrées en jeu : ${stats['entrees'] ?? 0}'),
                Text('Sorties : ${stats['sorties'] ?? 0}'),
                const SizedBox(height: 8),
                const Text(
                  'Les présences sont comptées à partir des feuilles validées; '
                  'elles ne représentent pas le temps de jeu.',
                  style: TextStyle(fontSize: 12, color: Colors.black54),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(ctx),
              child: const Text('Fermer'),
            ),
          ],
        ),
      );
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Chargement des statistiques impossible.');
    }
  }

  Future<void> _ouvrirEffectifFootball(Map<String, dynamic> equipe) async {
    final equipeId = equipe['id']?.toString() ?? '';
    if (equipeId.isEmpty) return;
    var joueurs = <Map<String, dynamic>>[];
    var chargement = true;
    try {
      joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
    } catch (e) {
      _message(e is ApiException ? e.message : 'Chargement de l’effectif impossible.');
      return;
    }
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      builder: (ctx) => StatefulBuilder(builder: (ctx, actualiser) {
        Future<void> ajouterJoueur() async {
          final membre = TextEditingController();
          final numero = TextEditingController();
          final poste = TextEditingController();
          final confirme = await showDialog<bool>(
            context: ctx,
            builder: (dialogCtx) => AlertDialog(
              title: const Text('Ajouter un joueur'),
              content: SingleChildScrollView(child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  TextField(controller: membre,
                    decoration: const InputDecoration(
                      labelText: 'Identifiant UUID du membre')),
                  TextField(controller: numero,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(labelText: 'Numéro de maillot')),
                  TextField(controller: poste,
                    decoration: const InputDecoration(labelText: 'Poste (facultatif)')),
                ],
              )),
              actions: [
                TextButton(onPressed: () => Navigator.pop(dialogCtx, false),
                  child: const Text('Annuler')),
                FilledButton(onPressed: () => Navigator.pop(dialogCtx, true),
                  child: const Text('Ajouter')),
              ],
            ),
          );
          if (confirme != true) return;
          final n = int.tryParse(numero.text.trim());
          if (membre.text.trim().isEmpty || n == null || n < 1 || n > 99) {
            _message('Indiquez un UUID de membre et un numéro de 1 à 99.');
            return;
          }
          actualiser(() => chargement = true);
          try {
            await api.ajouterJoueurEquipeFootball(
              _id, equipeId,
              membreId: membre.text.trim(),
              numero: n,
              poste: poste.text.trim(),
            );
            joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
            _message('Joueur ajouté à l’effectif.');
            await _charger();
          } catch (e) {
            _message(e is ApiException ? e.message : 'Ajout du joueur impossible.');
          } finally {
            actualiser(() => chargement = false);
          }
        }

        return AlertDialog(
          title: Text('Effectif · ${equipe['nom'] ?? 'Équipe'}'),
          content: SizedBox(
            width: 420,
            child: chargement
                ? const Center(child: CircularProgressIndicator())
                : joueurs.isEmpty
                    ? const Text('Aucun joueur inscrit pour le moment.')
                    : ListView(
                        shrinkWrap: true,
                        children: joueurs.map((j) => ListTile(
                          dense: true,
                          leading: CircleAvatar(
                            child: Text('${j['numero'] ?? '-'}')),
                          title: Text(j['nom_complet']?.toString() ??
                              j['membre_id']?.toString() ?? 'Membre'),
                          subtitle: Text(j['poste']?.toString() ?? 'Joueur'),
                          trailing: _peutGerer
                              ? Wrap(children: [
                                  IconButton(
                                    tooltip: 'Modifier le joueur',
                                    icon: const Icon(Icons.edit_outlined),
                                    onPressed: chargement ? null : () async {
                                      final numero = TextEditingController(text: '${j['numero'] ?? ''}');
                                      final poste = TextEditingController(text: j['poste']?.toString() ?? '');
                                      final confirme = await showDialog<bool>(
                                        context: ctx,
                                        builder: (editCtx) => AlertDialog(
                                          title: const Text('Modifier le joueur'),
                                          content: Column(mainAxisSize: MainAxisSize.min, children: [
                                            TextField(controller: numero, keyboardType: TextInputType.number,
                                              decoration: const InputDecoration(labelText: 'Numéro de maillot')),
                                            TextField(controller: poste,
                                              decoration: const InputDecoration(labelText: 'Poste')),
                                          ]),
                                          actions: [
                                            TextButton(onPressed: () => Navigator.pop(editCtx, false),
                                              child: const Text('Annuler')),
                                            FilledButton(onPressed: () => Navigator.pop(editCtx, true),
                                              child: const Text('Enregistrer')),
                                          ],
                                        ),
                                      );
                                      if (confirme != true) return;
                                      final n = int.tryParse(numero.text.trim());
                                      if (n == null || n < 1 || n > 99) {
                                        _message('Le numéro doit être compris entre 1 et 99.');
                                        return;
                                      }
                                      actualiser(() => chargement = true);
                                      try {
                                        await api.modifierJoueurEquipeFootball(
                                          _id, equipeId, j['id'].toString(),
                                          numero: n, poste: poste.text.trim(),
                                        );
                                        joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
                                        _message('Fiche du joueur mise à jour.');
                                        await _charger();
                                      } catch (e) {
                                        _message(e is ApiException ? e.message : 'Modification impossible.');
                                      } finally {
                                        actualiser(() => chargement = false);
                                      }
                                    },
                                  ),
                                  IconButton(
                                    tooltip: 'Retirer de l’effectif',
                                    icon: const Icon(Icons.person_remove_alt_1_outlined),
                                    onPressed: chargement ? null : () async {
                                      final confirme = await showDialog<bool>(
                                        context: ctx,
                                        builder: (confirmCtx) => AlertDialog(
                                          title: const Text('Retirer ce joueur ?'),
                                          content: Text('${j['nom_complet'] ?? 'Ce joueur'} ne sera plus dans l’effectif actif. Ses statistiques et feuilles historiques seront conservées.'),
                                          actions: [
                                            TextButton(onPressed: () => Navigator.pop(confirmCtx, false),
                                              child: const Text('Annuler')),
                                            FilledButton(onPressed: () => Navigator.pop(confirmCtx, true),
                                              child: const Text('Retirer')),
                                          ],
                                        ),
                                      );
                                      if (confirme != true) return;
                                      actualiser(() => chargement = true);
                                      try {
                                        await api.retirerJoueurEquipeFootball(
                                          _id, equipeId, j['id'].toString(),
                                        );
                                        joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
                                        _message('Joueur retiré de l’effectif actif.');
                                        await _charger();
                                      } catch (e) {
                                        _message(e is ApiException ? e.message : 'Retrait impossible.');
                                      } finally {
                                        actualiser(() => chargement = false);
                                      }
                                    },
                                  ),
                                ])
                              : null,
                          onTap: () => _ouvrirStatistiquesJoueurFootball(j),
                        )).toList(),
                      ),
          ),
          actions: [
            if (_peutGerer)
              TextButton.icon(
                onPressed: chargement ? null : ajouterJoueur,
                icon: const Icon(Icons.person_add_alt_1),
                label: const Text('Ajouter un joueur'),
              ),
            TextButton(onPressed: () => Navigator.pop(ctx),
              child: const Text('Fermer')),
          ],
        );
      }),
    );
  }

  Future<void> _ouvrirFeuilleMatchFootball(Map<String, dynamic> match) async {
    final matchId = match['id']?.toString() ?? '';
    final domicileId = match['equipe_domicile_id']?.toString() ?? '';
    final exterieurId = match['equipe_exterieur_id']?.toString() ?? '';
    if (matchId.isEmpty || domicileId.isEmpty || exterieurId.isEmpty) {
      _message('Les informations de cette rencontre sont incomplètes.');
      return;
    }
    try {
      final resultats = await Future.wait([
        api.fetchFeuilleMatchFootball(_id, matchId),
        api.fetchJoueursEquipeFootball(_id, domicileId),
        api.fetchJoueursEquipeFootball(_id, exterieurId),
      ]);
      final feuille = resultats[0] as Map<String, dynamic>;
      final compositions = <String, Map<String, String>>{
        domicileId: <String, String>{},
        exterieurId: <String, String>{},
      };
      final feuillesEquipes = feuille['equipes'];
      if (feuillesEquipes is List) {
        for (final cote in feuillesEquipes) {
          if (cote is! Map) continue;
          final equipeId = cote['equipe_id']?.toString() ?? '';
          final joueurs = cote['joueurs'];
          if (!compositions.containsKey(equipeId) || joueurs is! List) continue;
          for (final joueur in joueurs) {
            if (joueur is Map) {
              final joueurId = joueur['joueur_id']?.toString() ?? '';
              final statut = joueur['statut']?.toString() ?? 'titulaire';
              if (joueurId.isNotEmpty) compositions[equipeId]![joueurId] = statut;
            }
          }
        }
      }
      final effectifs = <String, List<Map<String, dynamic>>>{
        domicileId: resultats[1] as List<Map<String, dynamic>>,
        exterieurId: resultats[2] as List<Map<String, dynamic>>,
      };
      var equipeSelectionnee = domicileId;
      var sauvegarde = false;
      final editable = _peutGerer && match['statut'] == 'planifie';
      final ok = await showDialog<bool>(
        context: context,
        builder: (ctx) => StatefulBuilder(
          builder: (ctx, actualiser) {
            final selection = compositions[equipeSelectionnee]!;
            final effectif = effectifs[equipeSelectionnee]!;
            return AlertDialog(
              title: const Text('Feuille de match'),
              content: SizedBox(
                width: 480,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('${match['equipe_domicile'] ?? 'Domicile'} - ${match['equipe_exterieur'] ?? 'Extérieur'}',
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                    const SizedBox(height: 10),
                    DropdownButtonFormField<String>(
                      value: equipeSelectionnee,
                      decoration: const InputDecoration(labelText: 'Équipe à composer'),
                      items: [
                        DropdownMenuItem(value: domicileId,
                          child: Text(match['equipe_domicile']?.toString() ?? 'Domicile')),
                        DropdownMenuItem(value: exterieurId,
                          child: Text(match['equipe_exterieur']?.toString() ?? 'Extérieur')),
                      ],
                      onChanged: (value) {
                        if (value != null) actualiser(() => equipeSelectionnee = value);
                      },
                    ),
                    const SizedBox(height: 8),
                    Align(alignment: Alignment.centerLeft,
                      child: Text('${selection.length} joueur(s) sélectionné(s)',
                        style: const TextStyle(fontWeight: FontWeight.w600))),
                    SizedBox(
                      height: 320,
                      child: effectif.isEmpty
                          ? const Center(child: Text('Aucun joueur actif dans cet effectif.'))
                          : ListView(
                              shrinkWrap: true,
                              children: effectif.map((joueur) {
                                final joueurId = joueur['id']?.toString() ?? '';
                                final statut = selection[joueurId];
                                return ListTile(
                                  dense: true,
                                  contentPadding: EdgeInsets.zero,
                                  leading: Checkbox(
                                    value: statut != null,
                                    onChanged: !editable || joueurId.isEmpty ? null : (oui) {
                                      actualiser(() {
                                        if (oui == true) {
                                          selection[joueurId] = 'titulaire';
                                        } else {
                                          selection.remove(joueurId);
                                        }
                                      });
                                    },
                                  ),
                                  title: Text(joueur['nom_complet']?.toString() ?? 'Joueur'),
                                  subtitle: Text('#${joueur['numero'] ?? '-'} · ${joueur['poste'] ?? 'Poste non précisé'}'),
                                  trailing: statut == null
                                      ? null
                                      : DropdownButton<String>(
                                          value: statut,
                                          items: const [
                                            DropdownMenuItem(value: 'titulaire', child: Text('Titulaire')),
                                            DropdownMenuItem(value: 'remplacant', child: Text('Remplaçant')),
                                          ],
                                          onChanged: !editable ? null : (value) {
                                            if (value != null) actualiser(() => selection[joueurId] = value);
                                          },
                                        ),
                                );
                              }).toList(),
                            ),
                    ),
                    if (!editable)
                      const Padding(
                        padding: EdgeInsets.only(top: 8),
                        child: Text('Lecture seule : résultat déjà soumis ou droits de gestion absents.',
                          style: TextStyle(color: Colors.black54, fontSize: 12)),
                      ),
                  ],
                ),
              ),
              actions: [
                TextButton(onPressed: sauvegarde ? null : () => Navigator.pop(ctx, false),
                  child: const Text('Fermer')),
                if (editable)
                  FilledButton(
                    onPressed: sauvegarde ? null : () async {
                      actualiser(() => sauvegarde = true);
                      try {
                        await api.enregistrerFeuilleMatchFootball(
                          _id, matchId, equipeSelectionnee,
                          joueurs: selection.entries.map((entry) => {
                            'joueur_id': entry.key,
                            'statut': entry.value,
                          }).toList(),
                        );
                        if (ctx.mounted) Navigator.pop(ctx, true);
                      } catch (e) {
                        _message(e is ApiException ? e.message : 'Enregistrement de la feuille impossible.');
                        actualiser(() => sauvegarde = false);
                      }
                    },
                    child: const Text('Enregistrer cette équipe'),
                  ),
              ],
            );
          },
        ),
      );
      if (ok == true) {
        _message('Composition enregistrée.');
        await _charger();
      }
    } catch (e) {
      _message(e is ApiException ? e.message : 'Chargement de la feuille de match impossible.');
    }
  }

  Future<void> _ouvrirEvenementsMatchFootball(Map<String, dynamic> match) async {
    final matchId = match['id']?.toString() ?? '';
    final domicileId = match['equipe_domicile_id']?.toString() ?? '';
    final exterieurId = match['equipe_exterieur_id']?.toString() ?? '';
    if (matchId.isEmpty || domicileId.isEmpty || exterieurId.isEmpty) return;
    try {
      final resultats = await Future.wait([
        api.fetchEvenementsMatchFootball(_id, matchId),
        api.fetchFeuilleMatchFootball(_id, matchId),
      ]);
      var evenements = resultats[0] as List<Map<String, dynamic>>;
      final feuille = resultats[1] as Map<String, dynamic>;
      final equipes = (feuille['equipes'] as List? ?? const [])
          .whereType<Map>()
          .map((e) => Map<String, dynamic>.from(e))
          .toList();
      final joueursParEquipe = <String, List<Map<String, dynamic>>>{};
      for (final equipe in equipes) {
        final equipeId = equipe['equipe_id']?.toString() ?? '';
        final joueurs = (equipe['joueurs'] as List? ?? const [])
            .whereType<Map>()
            .map((j) => Map<String, dynamic>.from(j))
            .toList();
        joueursParEquipe[equipeId] = joueurs;
      }
      var equipeId = domicileId;
      var type = 'but';
      String? joueurId;
      String? joueurRemplaceId;
      final minute = TextEditingController();
      final detail = TextEditingController();
      var enregistrement = false;
      final editable = _peutGerer && match['statut'] == 'planifie';
      await showDialog<void>(
        context: context,
        builder: (ctx) => StatefulBuilder(
          builder: (ctx, actualiser) {
            final joueurs = joueursParEquipe[equipeId] ?? [];
            final joueursIds = joueurs.map((j) => j['joueur_id']?.toString() ?? '').toSet();
            if (joueurId == null || !joueursIds.contains(joueurId)) {
              joueurId = joueurs.isEmpty ? null : joueurs.first['joueur_id']?.toString();
            }
            final remplacants = joueurs.where((j) =>
              j['joueur_id']?.toString() != joueurId).toList();
            if (joueurRemplaceId == null ||
                !remplacants.any((j) => j['joueur_id']?.toString() == joueurRemplaceId)) {
              joueurRemplaceId = remplacants.isEmpty
                  ? null : remplacants.first['joueur_id']?.toString();
            }
            String nomType(String value) => switch (value) {
              'but' => 'But',
              'carton_jaune' => 'Carton jaune',
              'carton_rouge' => 'Carton rouge',
              'remplacement' => 'Remplacement',
              _ => value,
            };
            return AlertDialog(
              title: const Text('Événements du match'),
              content: SizedBox(
                width: 520,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Text('${match['equipe_domicile'] ?? 'Domicile'} - ${match['equipe_exterieur'] ?? 'Extérieur'}',
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                    const SizedBox(height: 8),
                    if (evenements.isEmpty)
                      const Text('Aucun événement enregistré.')
                    else
                      SizedBox(
                        height: 150,
                        child: ListView(
                          shrinkWrap: true,
                          children: evenements.map((event) {
                            final typeEvent = nomType(event['type']?.toString() ?? '');
                            final minuteEvent = event['minute'] == null ? '' : ' · ${event['minute']}’';
                            final joueur = event['joueur']?.toString() ?? 'Joueur';
                            final sortant = event['joueur_remplace']?.toString();
                            return ListTile(
                              dense: true,
                              contentPadding: EdgeInsets.zero,
                              leading: Icon(switch (event['type']) {
                                'but' => Icons.sports_soccer,
                                'carton_jaune' => Icons.crop_portrait,
                                'carton_rouge' => Icons.stop_circle_outlined,
                                _ => Icons.swap_horiz,
                              }),
                              title: Text('$typeEvent$minuteEvent'),
                              subtitle: Text(sortant == null
                                  ? '${event['equipe'] ?? ''} · $joueur'
                                  : '${event['equipe'] ?? ''} · $joueur entre pour $sortant'),
                            );
                          }).toList(),
                        ),
                      ),
                    if (editable) ...[
                      const Divider(),
                      DropdownButtonFormField<String>(
                        value: equipeId,
                        decoration: const InputDecoration(labelText: 'Équipe'),
                        items: [
                          DropdownMenuItem(value: domicileId,
                            child: Text(match['equipe_domicile']?.toString() ?? 'Domicile')),
                          DropdownMenuItem(value: exterieurId,
                            child: Text(match['equipe_exterieur']?.toString() ?? 'Extérieur')),
                        ],
                        onChanged: (value) => actualiser(() {
                          if (value != null) {
                            equipeId = value;
                            joueurId = null;
                            joueurRemplaceId = null;
                          }
                        }),
                      ),
                      DropdownButtonFormField<String>(
                        value: type,
                        decoration: const InputDecoration(labelText: 'Événement'),
                        items: const [
                          DropdownMenuItem(value: 'but', child: Text('But')),
                          DropdownMenuItem(value: 'carton_jaune', child: Text('Carton jaune')),
                          DropdownMenuItem(value: 'carton_rouge', child: Text('Carton rouge')),
                          DropdownMenuItem(value: 'remplacement', child: Text('Remplacement')),
                        ],
                        onChanged: (value) => actualiser(() {
                          if (value != null) type = value;
                        }),
                      ),
                      DropdownButtonFormField<String>(
                        value: joueurId,
                        decoration: InputDecoration(labelText: type == 'remplacement' ? 'Joueur entrant' : 'Joueur concerné'),
                        items: joueurs.map((j) {
                          final id = j['joueur_id']?.toString() ?? '';
                          final nom = j['nom_complet']?.toString() ?? 'Joueur';
                          return DropdownMenuItem(value: id, child: Text('$nom · ${j['statut']}'));
                        }).toList(),
                        onChanged: joueurs.isEmpty ? null : (value) => actualiser(() {
                          joueurId = value;
                          joueurRemplaceId = null;
                        }),
                      ),
                      if (type == 'remplacement')
                        DropdownButtonFormField<String>(
                          value: joueurRemplaceId,
                          decoration: const InputDecoration(labelText: 'Joueur remplacé'),
                          items: remplacants.map((j) {
                            final id = j['joueur_id']?.toString() ?? '';
                            return DropdownMenuItem(value: id,
                              child: Text(j['nom_complet']?.toString() ?? 'Joueur'));
                          }).toList(),
                          onChanged: remplacants.isEmpty ? null : (value) =>
                            actualiser(() => joueurRemplaceId = value),
                        ),
                      TextField(
                        controller: minute,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(labelText: 'Minute (facultatif, 0 à 180)'),
                      ),
                      if (type == 'but')
                        TextField(controller: detail,
                          decoration: const InputDecoration(labelText: 'Précision (facultatif)')),
                    ] else
                      const Padding(
                        padding: EdgeInsets.only(top: 8),
                        child: Text('Historique en lecture seule : la rencontre a déjà reçu un résultat.',
                          style: TextStyle(color: Colors.black54, fontSize: 12)),
                      ),
                  ],
                ),
              ),
              actions: [
                TextButton(onPressed: enregistrement ? null : () => Navigator.pop(ctx),
                  child: const Text('Fermer')),
                if (editable)
                  FilledButton(
                    onPressed: enregistrement || joueurId == null ||
                        (type == 'remplacement' && joueurRemplaceId == null)
                        ? null : () async {
                      final minuteValue = minute.text.trim().isEmpty
                          ? null : int.tryParse(minute.text.trim());
                      if (minute.text.trim().isNotEmpty &&
                          (minuteValue == null || minuteValue < 0 || minuteValue > 180)) {
                        _message('La minute doit être comprise entre 0 et 180.');
                        return;
                      }
                      actualiser(() => enregistrement = true);
                      try {
                        await api.ajouterEvenementMatchFootball(
                          _id, matchId,
                          equipeId: equipeId,
                          type: type,
                          joueurId: joueurId!,
                          joueurRemplaceId: type == 'remplacement' ? joueurRemplaceId : null,
                          minute: minuteValue,
                          detail: detail.text,
                        );
                        evenements = await api.fetchEvenementsMatchFootball(_id, matchId);
                        minute.clear();
                        detail.clear();
                        actualiser(() => enregistrement = false);
                        _message('Événement ajouté à la feuille de match.');
                      } catch (e) {
                        _message(e is ApiException ? e.message : 'Enregistrement de l’événement impossible.');
                        actualiser(() => enregistrement = false);
                      }
                    },
                    child: const Text('Ajouter'),
                  ),
              ],
            );
          },
        ),
      );
    } catch (e) {
      _message(e is ApiException ? e.message : 'Chargement des événements impossible.');
    }
  }

  Future<void> _saisirScoreFootball(Map<String, dynamic> match) async {
    final domicile = TextEditingController(text: match['score_domicile']?.toString() ?? '');
    final exterieur = TextEditingController(text: match['score_exterieur']?.toString() ?? '');
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Saisir le résultat'),
        content: Row(children: [
          Expanded(child: TextField(controller: domicile, keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Domicile'))),
          const Padding(padding: EdgeInsets.symmetric(horizontal: 10), child: Text('-')),
          Expanded(child: TextField(controller: exterieur, keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Extérieur'))),
        ]),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true), child: const Text('Soumettre')),
        ],
      ),
    );
    if (ok != true) return;
    final a = int.tryParse(domicile.text);
    final b = int.tryParse(exterieur.text);
    if (a == null || b == null || a < 0 || b < 0) {
      _message('Saisissez deux scores entiers positifs ou nuls.');
      return;
    }
    setState(() => _action = true);
    try {
      await api.soumettreScoreFootball(_id, matchId: match['id'].toString(),
        scoreDomicile: a, scoreExterieur: b);
      _message('Score soumis à validation.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Soumission du score impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _confirmerScoreAmicalFootball(Map<String, dynamic> match) async {
    final confirme = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Confirmer ce match amical ?'),
        content: Text(
          'Confirmez le score ${match['score_domicile'] ?? 0} - ${match['score_exterieur'] ?? 0}. '
          'Ce résultat restera dans le suivi récréatif et ne sera pas transmis au palmarès national.',
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Confirmer le score')),
        ],
      ),
    );
    if (confirme != true) return;
    setState(() => _action = true);
    try {
      await api.confirmerScoreAmicalFootball(_id, match['id'].toString());
      _message('Match amical confirmé.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Confirmation du match impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _validerScoreFootball(Map<String, dynamic> match) async {
    setState(() => _action = true);
    try {
      await api.validerScoreFootball(_id, match['id'].toString());
      _message('Résultat validé et intégré au classement.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Validation du résultat impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _contesterScoreFootball(Map<String, dynamic> match) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Contester le résultat'),
        content: TextField(
          controller: motif,
          maxLines: 4,
          decoration: const InputDecoration(
            labelText: 'Motif obligatoire',
            hintText: 'Expliquez précisément le problème constaté.',
            border: OutlineInputBorder(),
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Confirmer la contestation')),
        ],
      ),
    );
    if (ok != true) return;
    if (motif.text.trim().length < 5) {
      _message('Le motif doit contenir au moins 5 caractères.');
      return;
    }
    setState(() => _action = true);
    try {
      await api.contesterScoreFootball(
        _id, matchId: match['id'].toString(), motif: motif.text.trim());
      _message('Résultat contesté. Le classement reste inchangé.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Contestation impossible.');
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
