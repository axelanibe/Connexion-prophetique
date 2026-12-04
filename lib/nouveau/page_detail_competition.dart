// Détail d'une compétition : participation au quiz, inscriptions et homologation.
import 'dart:async';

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
  List<Map<String, dynamic>> _questions = [];
  List<Map<String, dynamic>> _questionsAdmin = [];
  List<Map<String, dynamic>> _tentativesQuiz = [];
  Map<String, dynamic>? _tentative;
  Timer? _quizTimer;
  Duration? _tempsRestant;
  final Map<String, dynamic> _reponses = {};
  bool _peutGerer = false;
  Map<String, dynamic> _competition = {};

  String get _id => widget.competition['id'].toString();
  bool get _quiz => widget.competition['discipline'] == 'quiz_biblique';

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
      if (_quiz) {
        List<Map<String, dynamic>> questions;
        List<Map<String, dynamic>> adminRows = [];
        List<Map<String, dynamic>> tentativesRows = [];
        if (peutGerer) {
          // Un gestionnaire n'a pas besoin d'être inscrit comme joueur
          // pour administrer le questionnaire. Cette route privée est
          // protégée par competitions.modifier côté serveur.
          final resultats = await Future.wait([
            api.fetchQuestionsQuizAdministration(_id),
            api.fetchTentativesQuizAdministration(_id),
          ]);
          adminRows = resultats[0];
          tentativesRows = resultats[1];
          questions = adminRows
              .where((q) => q['publiee'] == true)
              .map((q) => Map<String, dynamic>.from(q)
                ..remove('reponse_correcte')
                ..remove('reponses_acceptees'))
              .toList();
        } else {
          final data = await api.fetchQuestionsQuiz(_id);
          tentativesRows = await api.fetchMesTentativesQuiz(_id);
          final rows = data['questions'];
          questions = rows is List
              ? rows.cast<Map<String, dynamic>>()
              : <Map<String, dynamic>>[];
        }
        if (mounted) setState(() {
          _peutGerer = peutGerer;
          _questions = questions;
          _questionsAdmin = adminRows;
          _tentativesQuiz = tentativesRows;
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

  Future<void> _demarrerQuiz() async {
    setState(() => _action = true);
    try {
      final data = await api.demarrerQuiz(_id);
      if (!mounted) return;
      setState(() {
        _tentative = data;
        _reponses.clear();
      });
      _demarrerChronometre(data['expire_le']);
      _message('Votre tentative est commencée. Bonne chance !');
    } catch (e) {
      _message(e is ApiException ? e.message : 'Impossible de démarrer le quiz.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  void _demarrerChronometre(dynamic expireLe) {
    _quizTimer?.cancel();
    final expiration = DateTime.tryParse(expireLe?.toString() ?? '')?.toLocal();
    if (expiration == null) {
      _tempsRestant = null;
      return;
    }
    void actualiser() {
      if (!mounted) return;
      final restant = expiration.difference(DateTime.now());
      setState(() {
        _tempsRestant = restant.isNegative ? Duration.zero : restant;
      });
      if (restant <= Duration.zero) _quizTimer?.cancel();
    }
    actualiser();
    _quizTimer = Timer.periodic(const Duration(seconds: 1), (_) => actualiser());
  }

  @override
  void dispose() {
    _quizTimer?.cancel();
    super.dispose();
  }

  Future<void> _soumettreQuiz() async {
    final tentativeId = _tentative?['tentative_id']?.toString();
    if (tentativeId == null || tentativeId.isEmpty) return;
    setState(() => _action = true);
    try {
      final resultat = await api.soumettreTentativeQuiz(
        _id, tentativeId: tentativeId, reponses: _reponses,
      );
      if (!mounted) return;
      _quizTimer?.cancel();
      setState(() { _tentative = null; _tempsRestant = null; });
      _message('Réponses envoyées. Résultat : ${resultat['score'] ?? 'enregistré'}');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Envoi des réponses impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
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
            if (!_chargement && _erreur == null && _quiz) _contenuQuiz(),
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

  Future<void> _contesterResultatQuiz(Map<String, dynamic> tentative) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Demander une vérification du résultat'),
        content: TextField(
          controller: motif,
          maxLines: 4,
          decoration: const InputDecoration(
            labelText: 'Motif de la contestation',
            hintText: 'Précisez la question ou le point à vérifier.',
            border: OutlineInputBorder(),
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Envoyer')),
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
      await api.contesterTentativeQuiz(
        _id, tentativeId: tentative['id'].toString(), motif: motif.text.trim(),
      );
      _message('Votre demande de vérification a été transmise.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Envoi de la contestation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _traiterContestationQuiz(
    Map<String, dynamic> contestation, String decision,
  ) async {
    final motif = TextEditingController();
    final score = TextEditingController(
      text: contestation['score']?.toString() ?? '',
    );
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(decision == 'acceptee'
            ? 'Accepter et corriger le résultat'
            : 'Refuser la contestation'),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          if (decision == 'acceptee')
            TextField(
              controller: score,
              keyboardType: TextInputType.number,
              decoration: InputDecoration(
                labelText: 'Nouveau score (total : ${contestation['total'] ?? 0})',
              ),
            ),
          TextField(
            controller: motif,
            maxLines: 3,
            decoration: const InputDecoration(
              labelText: 'Motif de la décision',
              border: OutlineInputBorder(),
            ),
          ),
        ]),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler')),
          FilledButton(onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Confirmer')),
        ],
      ),
    );
    if (ok != true) return;
    if (motif.text.trim().length < 5 ||
        (decision == 'acceptee' && int.tryParse(score.text.trim()) == null)) {
      _message('Vérifiez le motif et le score corrigé.');
      return;
    }
    setState(() => _action = true);
    try {
      await api.deciderContestationQuiz(
        _id,
        contestationId: contestation['contestation_id'].toString(),
        decision: decision,
        motifDecision: motif.text.trim(),
        scoreCorrige: decision == 'acceptee' ? int.parse(score.text.trim()) : null,
      );
      _message(decision == 'acceptee'
          ? 'Résultat corrigé.'
          : 'Contestation refusée. La décision est enregistrée.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Décision impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _contenuQuiz() {
    if (_tentative == null) {
      return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _sectionTitre('Questionnaire'),
        Text('${_questions.length} question(s) publiée(s).'),
        const SizedBox(height: 12),
        if (_questions.isEmpty)
          const Text('Le questionnaire n’est pas encore publié.')
        else
          FilledButton.icon(
            onPressed: _action ? null : _demarrerQuiz,
            icon: const Icon(Icons.play_arrow_rounded),
            label: const Text('Commencer le quiz'),
          ),
        if (_peutGerer) ...[
          const SizedBox(height: 20),
          _sectionTitre('Administration du questionnaire'),
          if (!_questionsVerrouillees)
            FilledButton.tonalIcon(
              onPressed: _action ? null : _ajouterQuestionQuiz,
              icon: const Icon(Icons.add), label: const Text('Ajouter une question'),
            )
          else
            const Text('Questionnaire verrouillé : une tentative a déjà commencé. Les questions ne peuvent plus être modifiées.'),
          for (final q in _questionsAdmin)
            Card(
              elevation: 0,
              margin: const EdgeInsets.only(top: 6, bottom: 6),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(q['enonce']?.toString() ?? ''),
                      subtitle: Text(
                        '${q['type'] ?? 'qcm'} · ${q['points'] ?? 1} point(s) · Réponse : ${q['reponse_correcte'] ?? q['reponses_acceptees'] ?? ''}',
                      ),
                      value: q['publiee'] == true,
                      onChanged: _action || _questionsVerrouillees ? null : (v) => _publierQuestion(q, v),
                    ),
                    if (!_questionsVerrouillees)
                      Row(
                        mainAxisAlignment: MainAxisAlignment.end,
                        children: [
                          TextButton.icon(
                            onPressed: _action ? null : () => _ajouterQuestionQuiz(q),
                            icon: const Icon(Icons.edit_outlined),
                            label: const Text('Modifier'),
                          ),
                          TextButton.icon(
                            onPressed: _action ? null : () => _supprimerQuestionQuiz(q),
                            icon: const Icon(Icons.delete_outline),
                            label: const Text('Supprimer'),
                          ),
                        ],
                      ),
                  ],
                ),
              ),
            ),
          const SizedBox(height: 18),
          _sectionTitre('Résultats et contestations'),
          if (_tentativesQuiz.isEmpty)
            const Text('Aucune tentative enregistrée.')
          else
            for (final tentative in _tentativesQuiz)
              Card(
                elevation: 0,
                margin: const EdgeInsets.only(top: 6, bottom: 6),
                child: Padding(
                  padding: const EdgeInsets.all(12),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(tentative['nom_complet']?.toString() ?? 'Participant',
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                    Text('Statut : ${tentative['statut']} · Score : ${tentative['score'] ?? '—'} / ${tentative['total'] ?? '—'}'),
                    if (tentative['motif_contestation'] != null)
                      Text('Motif : ${tentative['motif_contestation']}'),
                    if (tentative['statut_contestation'] == 'en_attente')
                      const Text('Contestation en attente de décision.',
                        style: TextStyle(color: Colors.deepOrange)),
                    if (tentative['statut_contestation'] == 'en_attente')
                      Wrap(alignment: WrapAlignment.end, children: [
                        TextButton(
                          onPressed: _action ? null : () => _traiterContestationQuiz(tentative, 'refusee'),
                          child: const Text('Refuser'),
                        ),
                        FilledButton.tonal(
                          onPressed: _action ? null : () => _traiterContestationQuiz(tentative, 'acceptee'),
                          child: const Text('Accepter et corriger'),
                        ),
                      ]),
                  ]),
                ),
              ),
        ],
        if (!_peutGerer && _tentativesQuiz.isNotEmpty) ...[
          const SizedBox(height: 20),
          _sectionTitre('Mes résultats'),
          for (final tentative in _tentativesQuiz)
            Card(
              elevation: 0,
              child: ListTile(
                title: Text('Score : ${tentative['score'] ?? '—'} / ${tentative['total'] ?? '—'}'),
                subtitle: Text(tentative['statut_contestation'] == 'en_attente'
                    ? 'Vérification en attente'
                    : tentative['statut_contestation'] == 'acceptee'
                        ? 'Résultat corrigé'
                        : tentative['statut_contestation'] == 'refusee'
                            ? 'Contestation refusée'
                            : 'Tentative ${tentative['statut']}'),
                trailing: tentative['statut'] == 'soumise' && tentative['statut_contestation'] == null
                    ? IconButton(
                        tooltip: 'Contester le résultat',
                        onPressed: _action ? null : () => _contesterResultatQuiz(tentative),
                        icon: const Icon(Icons.flag_outlined),
                      )
                    : null,
              ),
            ),
        ],
        const SizedBox(height: 8),
        const Text('Le chronomètre et la correction sont gérés par le serveur.',
          style: TextStyle(color: Colors.black54, fontSize: 12)),
      ]);
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Votre questionnaire'),
      Text('Répondez à chaque question, puis envoyez vos réponses.'),
      const SizedBox(height: 12),
      if (_tempsRestant != null) _carteChronometre(),
      for (var i = 0; i < _questions.length; i++)
        _carteQuestion(_questions[i], i),
      const SizedBox(height: 12),
      FilledButton.icon(
        onPressed: _action ? null : _soumettreQuiz,
        icon: const Icon(Icons.send_rounded),
        label: const Text('Soumettre mes réponses'),
      ),
    ]);
  }

  Widget _carteChronometre() {
    final restant = _tempsRestant ?? Duration.zero;
    final minutes = restant.inMinutes.toString().padLeft(2, '0');
    final secondes = (restant.inSeconds % 60).toString().padLeft(2, '0');
    final expire = restant == Duration.zero;
    return Card(
      elevation: 0,
      color: expire ? const Color(0xFFFFEEEE) : const Color(0xFFFFF7E8),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Row(children: [
          Icon(Icons.timer_outlined,
            color: expire ? Colors.red : const Color(0xFFB47B17)),
          const SizedBox(width: 10),
          Expanded(child: Text(
            expire ? 'Temps écoulé — envoyez vos réponses pour vérifier la tentative.'
                : 'Temps restant',
            style: const TextStyle(fontWeight: FontWeight.w600),
          )),
          Text('$minutes:$secondes',
            style: TextStyle(fontSize: 20, fontWeight: FontWeight.w800,
              color: expire ? Colors.red : PaletteNouvelle.bleuNuit)),
        ]),
      ),
    );
  }

  Widget _carteQuestion(Map<String, dynamic> q, int index) {
    final id = q['id'].toString();
    final type = q['type']?.toString() ?? '';
    final options = q['options'] is List
        ? (q['options'] as List).whereType<Map>().toList()
        : <Map>[];
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: const BorderSide(color: Color(0xFFE5E9F0)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('QUESTION ${index + 1} · ${q['points'] ?? 1} pt(s)',
            style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w800,
              color: Color(0xFFB47B17))),
          const SizedBox(height: 8),
          Text(q['enonce']?.toString() ?? '',
            style: const TextStyle(fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          if (type == 'qcm')
            for (final option in options)
              RadioListTile<String>(
                contentPadding: EdgeInsets.zero,
                dense: true,
                value: option['id'].toString(),
                groupValue: _reponses[id]?.toString(),
                title: Text(option['texte']?.toString() ?? ''),
                onChanged: (v) => setState(() {
                  if (v != null) _reponses[id] = v;
                }),
              )
          else if (type == 'vrai_faux')
            SegmentedButton<bool>(
              segments: const [
                ButtonSegment(value: true, label: Text('Vrai')),
                ButtonSegment(value: false, label: Text('Faux')),
              ],
              selected: _reponses.containsKey(id)
                  ? {_reponses[id] as bool}
                  : <bool>{},
              onSelectionChanged: (v) => setState(() => _reponses[id] = v.first),
            )
          else
            TextFormField(
              initialValue: _reponses[id]?.toString() ?? '',
              decoration: const InputDecoration(
                hintText: 'Votre réponse',
                border: OutlineInputBorder(),
              ),
              onChanged: (v) => _reponses[id] = v,
            ),
        ]),
      ),
    );
  }

  Future<void> _ajouterQuestionQuiz([Map<String, dynamic>? existante]) async {
    final optionsExistantes = existante?['options'] is List
        ? (existante!['options'] as List)
        : const [];
    final enonce = TextEditingController(text: existante?['enonce']?.toString() ?? '');
    final optionA = TextEditingController(
      text: optionsExistantes.isNotEmpty ? optionsExistantes[0]['texte']?.toString() ?? '' : '',
    );
    final optionB = TextEditingController(
      text: optionsExistantes.length > 1 ? optionsExistantes[1]['texte']?.toString() ?? '' : '',
    );
    final reponsesAcceptees = TextEditingController(
      text: existante?['reponses_acceptees'] is List
          ? (existante!['reponses_acceptees'] as List).join(', ')
          : '',
    );
    String type = existante?['type']?.toString() ?? 'qcm';
    String bonneQcm = existante?['reponse_correcte']?.toString() ?? 'A';
    bool bonneVraiFaux = existante?['reponse_correcte'] == false ? false : true;
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(builder: (ctx, actualiser) =>
        AlertDialog(
          title: Text(existante == null ? 'Nouvelle question' : 'Modifier la question'),
          content: SingleChildScrollView(child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: type,
                decoration: const InputDecoration(labelText: 'Type de question'),
                items: const [
                  DropdownMenuItem(value: 'qcm', child: Text('Choix multiple (QCM)')),
                  DropdownMenuItem(value: 'vrai_faux', child: Text('Vrai ou faux')),
                  DropdownMenuItem(value: 'reponse_courte', child: Text('Réponse courte')),
                ],
                onChanged: (v) => actualiser(() { if (v != null) type = v; }),
              ),
              TextField(controller: enonce, maxLines: 3,
                decoration: const InputDecoration(labelText: 'Énoncé')),
              if (type == 'qcm') ...[
                TextField(controller: optionA,
                  decoration: const InputDecoration(labelText: 'Option A')),
                TextField(controller: optionB,
                  decoration: const InputDecoration(labelText: 'Option B')),
                DropdownButtonFormField<String>(
                  value: bonneQcm,
                  decoration: const InputDecoration(labelText: 'Bonne réponse'),
                  items: const [
                    DropdownMenuItem(value: 'A', child: Text('Option A')),
                    DropdownMenuItem(value: 'B', child: Text('Option B')),
                  ],
                  onChanged: (v) => actualiser(() { if (v != null) bonneQcm = v; }),
                ),
              ],
              if (type == 'vrai_faux')
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(bonneVraiFaux ? 'Réponse correcte : Vrai' : 'Réponse correcte : Faux'),
                  value: bonneVraiFaux,
                  onChanged: (v) => actualiser(() => bonneVraiFaux = v),
                ),
              if (type == 'reponse_courte')
                TextField(controller: reponsesAcceptees, maxLines: 2,
                  decoration: const InputDecoration(
                    labelText: 'Réponses acceptées',
                    hintText: 'Ex. Jérusalem, Jerusalem',
                    helperText: 'Séparez les variantes par une virgule.',
                  )),
            ],
          )),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
            FilledButton(onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Enregistrer')),
          ],
        )),
    );
    if (ok != true) return;

    final texte = enonce.text.trim();
    if (texte.length < 3) {
      _message('L’énoncé doit contenir au moins 3 caractères.');
      return;
    }
    final donnees = <String, dynamic>{
      'type': type,
      'enonce': texte,
      'points': existante?['points'] ?? 1,
      'penalite': existante?['penalite'] ?? 0,
      'ordre': existante?['ordre'] ?? _questionsAdmin.length + 1,
    };
    if (type == 'qcm') {
      if (optionA.text.trim().isEmpty || optionB.text.trim().isEmpty) {
        _message('Renseignez les deux options du QCM.');
        return;
      }
      donnees['options'] = [
        {'id': 'A', 'texte': optionA.text.trim()},
        {'id': 'B', 'texte': optionB.text.trim()},
      ];
      donnees['reponse_correcte'] = bonneQcm;
    } else if (type == 'vrai_faux') {
      donnees['reponse_correcte'] = bonneVraiFaux;
    } else {
      final acceptees = reponsesAcceptees.text
          .split(',')
          .map((v) => v.trim())
          .where((v) => v.isNotEmpty)
          .toSet()
          .toList();
      if (acceptees.isEmpty) {
        _message('Indiquez au moins une réponse acceptée.');
        return;
      }
      donnees['reponses_acceptees'] = acceptees;
    }

    setState(() => _action = true);
    try {
      if (existante == null) {
        await api.creerQuestionQuiz(_id, donnees);
        _message('Question créée. Publiez-la lorsqu’elle est prête.');
      } else {
        await api.modifierQuestionQuiz(
          _id,
          questionId: existante['id'].toString(),
          donnees: donnees,
        );
        _message('Question modifiée.');
      }
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Création de la question impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  bool get _questionsVerrouillees => _questionsAdmin.any((q) => q['verrouillee'] == true);

  Future<void> _supprimerQuestionQuiz(Map<String, dynamic> question) async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('Supprimer cette question ?'),
        content: Text(question['enonce']?.toString() ?? ''),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, true),
            child: const Text('Supprimer'),
          ),
        ],
      ),
    );
    if (confirmer != true) return;
    setState(() => _action = true);
    try {
      await api.supprimerQuestionQuiz(_id, question['id'].toString());
      _message('Question supprimée.');
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Suppression impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _publierQuestion(Map<String, dynamic> question, bool publiee) async {
    setState(() => _action = true);
    try {
      await api.publierQuestionQuiz(_id,
        questionId: question['id'].toString(), publiee: publiee);
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Modification de publication impossible.');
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
