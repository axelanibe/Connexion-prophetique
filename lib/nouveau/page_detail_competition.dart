// Détail d'une compétition : participation au quiz, inscriptions, homologation et football.
import 'dart:async';

import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../ux_global.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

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
  List<Map<String, dynamic>> _equipes = [];
  List<Map<String, dynamic>> _matchs = [];
  List<Map<String, dynamic>> _classement = [];

  /// Classement du quiz, 5 premiers, meilleure tentative par membre.
  List<Map<String, dynamic>> _classementQuiz = [];
  bool _peutGerer = false;
  Map<String, dynamic> _competition = {};

  /// Onglet du détail : 0 Jouer, 1 Résultats, 2 Gérer.
  /// Gérer n'existe que pour le gestionnaire.
  int _ongletDetail = 0;

  /// Mon équipe de football, trouvée en cherchant mon
  /// matricule dans les effectifs. Nulle si je ne suis
  /// dans aucune équipe de cette compétition.
  Map<String, dynamic>? _monEquipe;
  List<Map<String, dynamic>> _monEffectif = [];
  bool _monEquipeCherchee = false;

  String get _id => widget.competition['id'].toString();
  bool get _quiz => widget.competition['discipline'] == 'quiz_biblique';
  bool get _football => widget.competition['discipline'] == 'football';

  @override
  void initState() {
    super.initState();
    _competition = Map<String, dynamic>.from(widget.competition);
    _charger();
  }

  Future<void> _charger() async {
    if (mounted)
      setState(() {
        _chargement = true;
        _erreur = null;
      });
    try {
      final details = await api.fetchCompetition(_id);
      final delegations = await api.fetchCompetitionDelegations();
      final peutGerer = api.role == 'admin_general' ||
          api.fonctionAdmin == 'responsable_competitions' ||
          delegations.any((d) =>
              d['est_responsable'] == true &&
              (d['id']?.toString() ==
                  (details['delegation_id'] ??
                          widget.competition['delegation_id'])
                      ?.toString()));
      if (mounted)
        setState(() {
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
        if (mounted)
          setState(() {
            _peutGerer = peutGerer;
            _questions = questions;
            _questionsAdmin = adminRows;
            _tentativesQuiz = tentativesRows;
          });
        try {
          final classementQuiz = await api.fetchClassementQuiz(_id);
          if (mounted) setState(() => _classementQuiz = classementQuiz);
        } catch (_) {
          // Le classement est facultatif pour le détail.
        }
      }
      if (_football) {
        final resultats = await Future.wait([
          api.fetchEquipesFootball(_id),
          api.fetchMatchsFootball(_id),
          api.fetchClassementFootball(_id),
        ]);
        if (mounted)
          setState(() {
            _equipes = resultats[0];
            _matchs = resultats[1];
            _classement = resultats[2];
          });
        await _chargerMonEquipe();
      }
    } catch (e) {
      if (mounted)
        setState(() => _erreur = e is ApiException
            ? e.message
            : 'Chargement impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _chargement = false);
    }
  }

  /// Cherche mon équipe : l'équipe dont l'effectif
  /// contient mon matricule. Une seule requête par équipe,
  /// tolérante aux erreurs : si la recherche échoue, la
  /// carte Mon équipe n'apparaît simplement pas.
  Future<void> _chargerMonEquipe() async {
    if (_monEquipeCherchee || _equipes.isEmpty) return;
    _monEquipeCherchee = true;
    final moi = api.membreId;
    if (moi == null) return;
    for (final equipe in _equipes) {
      final equipeId = equipe['id']?.toString() ?? '';
      if (equipeId.isEmpty) continue;
      try {
        final joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
        if (joueurs.any((j) => j['membre_id']?.toString() == moi)) {
          if (!mounted) return;
          setState(() {
            _monEquipe = equipe;
            _monEffectif = joueurs;
          });
          return;
        }
      } catch (_) {
        // Équipe illisible : on passe à la suivante.
      }
    }
  }

  /// Carte Mon équipe : composition et saisie du résultat
  /// pour le prochain match de mon équipe qui attend un
  /// score, pour le gestionnaire seulement.
  Widget _carteMonEquipe() {
    final equipe = _monEquipe;
    if (equipe == null) return const SizedBox.shrink();
    final prochain = _matchs.where((m) {
      final domicile =
          m['equipe_domicile_id']?.toString() == equipe['id']?.toString();
      final exterieur =
          m['equipe_exterieur_id']?.toString() == equipe['id']?.toString();
      return (domicile || exterieur) &&
          ['planifie', 'conteste'].contains(m['statut']);
    }).toList();
    return Card(
      elevation: 0,
      color: const Color(0xFFFFF7E8),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: const BorderSide(color: Color(0xFFEAD9A0)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          _sectionTitre('Mon équipe'),
          Text(equipe['nom']?.toString() ?? '',
              style:
                  const TextStyle(fontSize: 17, fontWeight: FontWeight.w800)),
          const SizedBox(height: 8),
          if (_monEffectif.isEmpty)
            Text(tr('Composition non renseignée.'))
          else
            for (final joueur in _monEffectif)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 2),
                child: Text(
                  '${joueur['numero']?.toString() ?? '—'} · ${joueur['nom_complet']?.toString() ?? ''}${(joueur['poste'] ?? '').toString().isNotEmpty ? ' · ${joueur['poste']}' : ''}',
                ),
              ),
          if (_peutGerer && prochain.isNotEmpty) ...[
            const SizedBox(height: 12),
            Align(
              alignment: Alignment.centerRight,
              child: TextButton.icon(
                onPressed:
                    _action ? null : () => _saisirScoreFootball(prochain.first),
                icon: const Icon(Icons.edit_note),
                label: Text(tr('Saisir le résultat')),
              ),
            ),
          ],
        ]),
      ),
    );
  }

  void _message(String message) {
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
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
      _message(tr('Votre tentative est commencée. Bonne chance !'));
    } catch (e) {
      _message(
          e is ApiException ? e.message : 'Impossible de démarrer le quiz.');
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
    _quizTimer =
        Timer.periodic(const Duration(seconds: 1), (_) => actualiser());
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
        _id,
        tentativeId: tentativeId,
        reponses: _reponses,
      );
      if (!mounted) return;
      _quizTimer?.cancel();
      setState(() {
        _tentative = null;
        _tempsRestant = null;
      });
      _message(
          '${tr('Réponses envoyées. Résultat :')} ${resultat['score'] ?? tr('enregistré')}');
      await _charger();
    } catch (e) {
      _message(
          e is ApiException ? e.message : 'Envoi des réponses impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _inscrire() async {
    setState(() => _action = true);
    try {
      await api.inscrireCompetition(_id);
      _message(tr('Inscription enregistrée.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Inscription impossible pour le moment.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  /// Bouton Participer, héros de l'onglet Jouer. Devient
  /// « Vous participez » quand je suis déjà inscrit.
  Widget _inscrireBouton() {
    final ouverte = _competition['statut']?.toString() == 'ouverte';
    if (!ouverte) return const SizedBox.shrink();
    final inscrit = _inscriptions.any(
      (i) => i['membre_id']?.toString() == api.membreId,
    );
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: SizedBox(
        width: double.infinity,
        height: 52,
        child: FilledButton.tonalIcon(
          onPressed: _action || inscrit ? null : _inscrire,
          icon: const Icon(Icons.how_to_reg_outlined),
          label: Text(inscrit ? tr('Vous participez ✓') : tr('Participer')),
        ),
      ),
    );
  }

  /// Liste des inscrits, dans l'onglet Résultats.
  Widget _listeInscriptions() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Inscriptions (${_inscriptions.length})'),
      if (_inscriptions.isEmpty) Text(tr('Aucune inscription pour le moment.')),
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
    final gerer = _peutGerer;
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: RetourEcrit(onRetour: () => Navigator.of(context).pop()),
        actions: [
          TextButton(
            onPressed: () =>
                Navigator.of(context).popUntil((route) => route.isFirst),
            child: Text(tr('Accueil')),
          ),
        ],
        title: Text(titre, maxLines: 1, overflow: TextOverflow.ellipsis),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, bleu nuit, lisible sur fond blanc.
        titleTextStyle: Ux.title(size: 18, color: PaletteNouvelle.bleuNuit),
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
            if (!_chargement && _erreur == null) _blocSuppression(),
            const SizedBox(height: 18),
            if (_chargement)
              const Center(
                  child: Padding(
                padding: EdgeInsets.all(28),
                child: CircularProgressIndicator(),
              )),
            if (_erreur != null) ...[
              Text(_erreur!, style: const TextStyle(color: Colors.red)),
              TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
            ],
            if (!_chargement && _erreur == null) ...[
              SegmentedButton<int>(
                segments: [
                  const ButtonSegment(value: 0, label: Text('Jouer')),
                  ButtonSegment(value: 1, label: Text(tr('Résultats'))),
                  if (gerer) ButtonSegment(value: 2, label: Text(tr('Gérer'))),
                ],
                selected: {_ongletDetail},
                onSelectionChanged: (v) =>
                    setState(() => _ongletDetail = v.first),
              ),
              const SizedBox(height: 16),
              if (_ongletDetail == 0) ...[
                _inscrireBouton(),
                if (_quiz) ...[
                  _sectionTitre('Épreuve Quiz'),
                  const SizedBox(height: 8),
                  _quizJouer(),
                ],
                if (_quiz && _football) const SizedBox(height: 18),
                if (_football) ...[
                  _sectionTitre('Épreuve Football'),
                  const SizedBox(height: 8),
                  _footballJouer(),
                ],
                if (!_quiz && !_football)
                  Text(tr('Cette compétition n’a pas de mode de jeu.')),
              ],
              if (_ongletDetail == 1) ...[
                if (_quiz) _quizResultats(),
                if (_quiz && _football) const SizedBox(height: 18),
                if (_football) _footballResultats(),
                const SizedBox(height: 18),
                _listeInscriptions(),
              ],
              if (_ongletDetail == 2 && gerer) ...[
                if (_quiz) _quizGerer(),
                if (_quiz && _football) const SizedBox(height: 18),
                if (_football) _footballGerer(),
              ],
            ],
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
          Text(
              widget.competition['discipline'] == 'football'
                  ? (_competition['mode_football'] == 'recreatif'
                      ? 'FOOTBALL RÉCRÉATIF · MATCHS AMICAUX'
                      : 'FOOTBALL COMPÉTITIF')
                  : widget.competition['discipline'] == 'quiz_biblique'
                      ? 'DÉFI BIBLIQUE'
                      : 'COMPÉTITION',
              style: const TextStyle(
                  fontSize: 11,
                  letterSpacing: 1.1,
                  fontWeight: FontWeight.w800,
                  color: Color(0xFFB47B17))),
          if (description.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(description),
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
    final homologation =
        _competition['statut_homologation']?.toString() ?? 'non_soumise';
    final incluse = _competition['compte_classement_national'] == true;
    final admin = api.role == 'admin_general';
    final peutDemarrer = _peutGerer && statut == 'ouverte';
    final peutTerminer = _peutGerer && statut == 'en_cours';
    final peutSoumettre =
        _peutGerer && statut == 'terminee' && homologation != 'homologuee';
    final peutDecider =
        admin && statut == 'terminee' && homologation == 'en_attente';

    if (!peutDemarrer &&
        !peutTerminer &&
        !peutSoumettre &&
        !peutDecider &&
        homologation == 'non_soumise') {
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
            Expanded(
                child: Text(libelle,
                    style: const TextStyle(fontWeight: FontWeight.w700))),
          ]),
          if (peutDemarrer || peutTerminer) ...[
            const SizedBox(height: 8),
            Text(peutDemarrer
                ? 'La compétition est ouverte aux inscriptions.'
                : 'La compétition est en cours. Vous pouvez clôturer les épreuves lorsque les résultats sont prêts.'),
            const SizedBox(height: 8),
            FilledButton.tonalIcon(
              onPressed: _action
                  ? null
                  : () =>
                      _changerStatut(peutDemarrer ? 'en_cours' : 'terminee'),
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
            Text(tr(
                'La compétition est terminée. Vous pouvez transmettre le dossier à l’administration nationale.')),
            const SizedBox(height: 8),
            FilledButton.tonalIcon(
              onPressed: _action ? null : _soumettreHomologation,
              icon: const Icon(Icons.outbox_outlined),
              label: Text(tr('Soumettre à homologation')),
            ),
          ],
          if (peutDecider) ...[
            const SizedBox(height: 8),
            Text(tr(
                'Vérifiez les résultats avant de décider de leur publication nationale.')),
            const SizedBox(height: 8),
            Wrap(spacing: 8, children: [
              OutlinedButton.icon(
                onPressed:
                    _action ? null : () => _deciderHomologation('refusee'),
                icon: const Icon(Icons.close),
                label: const Text('Refuser'),
              ),
              FilledButton.icon(
                onPressed:
                    _action ? null : () => _deciderHomologation('homologuee'),
                icon: const Icon(Icons.verified),
                label: const Text('Homologuer'),
              ),
            ]),
          ],
        ]),
      ),
    );
  }

  /// Suppression d'un brouillon : zone de danger sous
  /// l'homologation. Le serveur refuse toute compétition
  /// qui n'est plus en brouillon.
  Widget _blocSuppression() {
    final brouillon = _competition['statut']?.toString() == 'brouillon';
    if (!_peutGerer || !brouillon) return const SizedBox.shrink();
    return Card(
      elevation: 0,
      color: const Color(0xFFFDF0F0),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            const Icon(Icons.delete_outline, color: Color(0xFFB3261E)),
            const SizedBox(width: 8),
            Expanded(
                child: Text(tr('Supprimer la compétition'),
                    style: TextStyle(fontWeight: FontWeight.w700))),
          ]),
          const SizedBox(height: 8),
          Text(tr(
              'Cette compétition est un brouillon. La suppression est définitive.')),
          const SizedBox(height: 8),
          FilledButton.tonalIcon(
            onPressed: _action ? null : _supprimerCompetition,
            icon: const Icon(Icons.delete_outline),
            label: const Text('Supprimer'),
          ),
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
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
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
      _message(
          e is ApiException ? e.message : 'Modification du statut impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _soumettreHomologation() async {
    setState(() => _action = true);
    try {
      await api.soumettreHomologationCompetition(_id);
      _message(tr('Dossier transmis à l’administration nationale.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Soumission de l’homologation impossible.');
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
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: const Text('Annuler')),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: const Text('Confirmer')),
          ],
        ),
      );
      if (confirme != true) return;
      if (motif.text.trim().length < 5) {
        _message(
            tr('Veuillez préciser un motif de refus (5 caractères minimum).'));
        return;
      }
    } else {
      final confirme = await showDialog<bool>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Homologuer cette compétition ?')),
          content: Text(tr(
              'Les résultats seront publiés dans le palmarès national de leur discipline.')),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: const Text('Annuler')),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: const Text('Homologuer')),
          ],
        ),
      );
      if (confirme != true) return;
    }
    setState(() => _action = true);
    try {
      await api.deciderHomologationCompetition(
        _id,
        decision: decision,
        motif: decision == 'refusee' ? motif.text.trim() : null,
      );
      _message(decision == 'homologuee'
          ? 'Compétition homologuée et ajoutée au palmarès national.'
          : 'Homologation refusée. Le motif a été enregistré.');
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Décision d’homologation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _contesterResultatQuiz(Map<String, dynamic> tentative) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Demander une vérification du résultat')),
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
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Envoyer')),
        ],
      ),
    );
    if (ok != true) return;
    if (motif.text.trim().length < 5) {
      _message(tr('Le motif doit contenir au moins 5 caractères.'));
      return;
    }
    setState(() => _action = true);
    try {
      await api.contesterTentativeQuiz(
        _id,
        tentativeId: tentative['id'].toString(),
        motif: motif.text.trim(),
      );
      _message(tr('Votre demande de vérification a été transmise.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Envoi de la contestation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _traiterContestationQuiz(
    Map<String, dynamic> contestation,
    String decision,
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
                labelText:
                    'Nouveau score (total : ${contestation['total'] ?? 0})',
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
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Confirmer')),
        ],
      ),
    );
    if (ok != true) return;
    if (motif.text.trim().length < 5 ||
        (decision == 'acceptee' && int.tryParse(score.text.trim()) == null)) {
      _message(tr('Vérifiez le motif et le score corrigé.'));
      return;
    }
    setState(() => _action = true);
    try {
      await api.deciderContestationQuiz(
        _id,
        contestationId: contestation['contestation_id'].toString(),
        decision: decision,
        motifDecision: motif.text.trim(),
        scoreCorrige:
            decision == 'acceptee' ? int.parse(score.text.trim()) : null,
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

  Widget _quizJouer() {
    if (_tentative != null) {
      return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _sectionTitre('Votre questionnaire'),
        Text(tr('Répondez à chaque question, puis envoyez vos réponses.')),
        const SizedBox(height: 12),
        if (_tempsRestant != null) _carteChronometre(),
        for (var i = 0; i < _questions.length; i++)
          _carteQuestion(_questions[i], i),
        const SizedBox(height: 12),
        FilledButton.icon(
          onPressed: _action ? null : _soumettreQuiz,
          icon: const Icon(Icons.send_rounded),
          label: Text(tr('Soumettre mes réponses')),
        ),
      ]);
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Questionnaire'),
      Text('${_questions.length} ${tr('question(s) publiée(s).')}'),
      if (_questions.isNotEmpty) ...[
        const SizedBox(height: 4),
        Text(
          '${tr('Règle')} : ${_questions.length} ${tr('questions, le meilleur score finit en tête du classement.')}',
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
      ],
      const SizedBox(height: 12),
      if (_questions.isEmpty)
        Text(tr('Le questionnaire n’est pas encore publié.'))
      else
        FilledButton.icon(
          onPressed: _action ? null : _demarrerQuiz,
          icon: const Icon(Icons.play_arrow_rounded),
          label: Text(tr('Commencer le quiz')),
        ),
    ]);
  }

  /// Classement en direct, 5 premiers, meilleure tentative par membre.
  /// Score corrigé si une contestation a été acceptée.
  Widget _classementQuizSection() {
    if (_classementQuiz.isEmpty) return const SizedBox.shrink();
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre(tr('Classement')),
      for (var i = 0; i < _classementQuiz.length; i++)
        ListTile(
          contentPadding: EdgeInsets.zero,
          leading: CircleAvatar(
            backgroundColor: PaletteNouvelle.bleuNuit,
            child: Text(
              '${i + 1}',
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
          title: Text(_classementQuiz[i]['nom_complet']?.toString() ?? ''),
          trailing: Text(
            '${_classementQuiz[i]['score'] ?? '—'} / ${_classementQuiz[i]['total'] ?? '—'}',
            style: const TextStyle(fontWeight: FontWeight.w700),
          ),
        ),
      const SizedBox(height: 12),
    ]);
  }

  Widget _quizResultats() {
    if (_peutGerer) {
      return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        _classementQuizSection(),
        _sectionTitre('Résultats et contestations'),
        if (_tentativesQuiz.isEmpty)
          Text(tr('Aucune tentative enregistrée.'))
        else
          for (final tentative in _tentativesQuiz)
            Card(
              elevation: 0,
              margin: const EdgeInsets.only(top: 6, bottom: 6),
              child: Padding(
                padding: const EdgeInsets.all(12),
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                          tentative['nom_complet']?.toString() ?? 'Participant',
                          style: const TextStyle(fontWeight: FontWeight.w700)),
                      Text(
                          'Statut : ${tentative['statut']} · Score : ${tentative['score'] ?? '—'} / ${tentative['total'] ?? '—'}'),
                      if (tentative['motif_contestation'] != null)
                        Text('Motif : ${tentative['motif_contestation']}'),
                      if (tentative['statut_contestation'] == 'en_attente')
                        Text(tr('Contestation en attente de décision.'),
                            style: TextStyle(color: Colors.deepOrange)),
                      if (tentative['statut_contestation'] == 'en_attente')
                        Wrap(alignment: WrapAlignment.end, children: [
                          TextButton(
                            onPressed: _action
                                ? null
                                : () => _traiterContestationQuiz(
                                    tentative, 'refusee'),
                            child: const Text('Refuser'),
                          ),
                          FilledButton.tonal(
                            onPressed: _action
                                ? null
                                : () => _traiterContestationQuiz(
                                    tentative, 'acceptee'),
                            child: Text(tr('Accepter et corriger')),
                          ),
                        ]),
                    ]),
              ),
            ),
      ]);
    }
    if (_tentativesQuiz.isEmpty) {
      return Text(tr('Aucun résultat enregistré.'));
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _classementQuizSection(),
      _sectionTitre('Mes résultats'),
      for (final tentative in _tentativesQuiz)
        Card(
          elevation: 0,
          child: ListTile(
            title: Text(
                'Score : ${tentative['score'] ?? '—'} / ${tentative['total'] ?? '—'}'),
            subtitle: Text(tentative['statut_contestation'] == 'en_attente'
                ? 'Vérification en attente'
                : tentative['statut_contestation'] == 'acceptee'
                    ? 'Résultat corrigé'
                    : tentative['statut_contestation'] == 'refusee'
                        ? 'Contestation refusée'
                        : 'Tentative ${tentative['statut']}'),
            trailing: tentative['statut'] == 'soumise' &&
                    tentative['statut_contestation'] == null
                ? IconButton(
                    tooltip: 'Contester le résultat',
                    onPressed: _action
                        ? null
                        : () => _contesterResultatQuiz(tentative),
                    icon: const Icon(Icons.flag_outlined),
                  )
                : null,
          ),
        ),
      const SizedBox(height: 8),
      Text(tr('Le chronomètre et la correction sont gérés par le serveur.'),
          style: TextStyle(color: Colors.black54, fontSize: 12)),
    ]);
  }

  Widget _quizGerer() {
    if (!_peutGerer) return const SizedBox.shrink();
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Administration du questionnaire'),
      if (!_questionsVerrouillees)
        FilledButton.tonalIcon(
          onPressed: _action ? null : _ajouterQuestionQuiz,
          icon: const Icon(Icons.add),
          label: Text(tr('Ajouter une question')),
        )
      else
        Text(tr(
            'Questionnaire verrouillé : une tentative a déjà commencé. Les questions ne peuvent plus être modifiées.')),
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
                  onChanged: _action || _questionsVerrouillees
                      ? null
                      : (v) => _publierQuestion(q, v),
                ),
                if (!_questionsVerrouillees)
                  Row(
                    mainAxisAlignment: MainAxisAlignment.end,
                    children: [
                      TextButton.icon(
                        onPressed:
                            _action ? null : () => _ajouterQuestionQuiz(q),
                        icon: const Icon(Icons.edit_outlined),
                        label: const Text('Modifier'),
                      ),
                      TextButton.icon(
                        onPressed:
                            _action ? null : () => _supprimerQuestionQuiz(q),
                        icon: const Icon(Icons.delete_outline),
                        label: const Text('Supprimer'),
                      ),
                    ],
                  ),
              ],
            ),
          ),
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
          Expanded(
              child: Text(
            expire
                ? 'Temps écoulé — envoyez vos réponses pour vérifier la tentative.'
                : 'Temps restant',
            style: const TextStyle(fontWeight: FontWeight.w600),
          )),
          Text('$minutes:$secondes',
              style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.w800,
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
              style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w800,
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
              onSelectionChanged: (v) =>
                  setState(() => _reponses[id] = v.first),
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
    final enonce =
        TextEditingController(text: existante?['enonce']?.toString() ?? '');
    final optionA = TextEditingController(
      text: optionsExistantes.isNotEmpty
          ? optionsExistantes[0]['texte']?.toString() ?? ''
          : '',
    );
    final optionB = TextEditingController(
      text: optionsExistantes.length > 1
          ? optionsExistantes[1]['texte']?.toString() ?? ''
          : '',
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
      builder: (ctx) => StatefulBuilder(
          builder: (ctx, actualiser) => AlertDialog(
                title: Text(existante == null
                    ? 'Nouvelle question'
                    : 'Modifier la question'),
                content: SingleChildScrollView(
                    child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    DropdownButtonFormField<String>(
                      value: type,
                      decoration:
                          const InputDecoration(labelText: 'Type de question'),
                      items: [
                        DropdownMenuItem(
                            value: 'qcm',
                            child: Text(tr('Choix multiple (QCM)'))),
                        DropdownMenuItem(
                            value: 'vrai_faux',
                            child: Text(tr('Vrai ou faux'))),
                        DropdownMenuItem(
                            value: 'reponse_courte',
                            child: Text(tr('Réponse courte'))),
                      ],
                      onChanged: (v) => actualiser(() {
                        if (v != null) type = v;
                      }),
                    ),
                    TextField(
                        controller: enonce,
                        maxLines: 3,
                        decoration: const InputDecoration(labelText: 'Énoncé')),
                    if (type == 'qcm') ...[
                      TextField(
                          controller: optionA,
                          decoration:
                              const InputDecoration(labelText: 'Option A')),
                      TextField(
                          controller: optionB,
                          decoration:
                              const InputDecoration(labelText: 'Option B')),
                      DropdownButtonFormField<String>(
                        value: bonneQcm,
                        decoration:
                            const InputDecoration(labelText: 'Bonne réponse'),
                        items: const [
                          DropdownMenuItem(value: 'A', child: Text('Option A')),
                          DropdownMenuItem(value: 'B', child: Text('Option B')),
                        ],
                        onChanged: (v) => actualiser(() {
                          if (v != null) bonneQcm = v;
                        }),
                      ),
                    ],
                    if (type == 'vrai_faux')
                      SwitchListTile(
                        contentPadding: EdgeInsets.zero,
                        title: Text(bonneVraiFaux
                            ? 'Réponse correcte : Vrai'
                            : 'Réponse correcte : Faux'),
                        value: bonneVraiFaux,
                        onChanged: (v) => actualiser(() => bonneVraiFaux = v),
                      ),
                    if (type == 'reponse_courte')
                      TextField(
                          controller: reponsesAcceptees,
                          maxLines: 2,
                          decoration: const InputDecoration(
                            labelText: 'Réponses acceptées',
                            hintText: 'Ex. Jérusalem, Jerusalem',
                            helperText:
                                'Séparez les variantes par une virgule.',
                          )),
                  ],
                )),
                actions: [
                  TextButton(
                      onPressed: () => Navigator.pop(ctx, false),
                      child: const Text('Annuler')),
                  FilledButton(
                      onPressed: () => Navigator.pop(ctx, true),
                      child: const Text('Enregistrer')),
                ],
              )),
    );
    if (ok != true) return;

    final texte = enonce.text.trim();
    if (texte.length < 3) {
      _message(tr('L’énoncé doit contenir au moins 3 caractères.'));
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
        _message(tr('Renseignez les deux options du QCM.'));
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
        _message(tr('Indiquez au moins une réponse acceptée.'));
        return;
      }
      donnees['reponses_acceptees'] = acceptees;
    }

    setState(() => _action = true);
    try {
      if (existante == null) {
        await api.creerQuestionQuiz(_id, donnees);
        _message(tr('Question créée. Publiez-la lorsqu’elle est prête.'));
      } else {
        await api.modifierQuestionQuiz(
          _id,
          questionId: existante['id'].toString(),
          donnees: donnees,
        );
        _message(tr('Question modifiée.'));
      }
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Création de la question impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  bool get _questionsVerrouillees =>
      _questionsAdmin.any((q) => q['verrouillee'] == true);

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
      _message(tr('Question supprimée.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Suppression impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _supprimerCompetition() async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Supprimer cette compétition ?')),
        content: Text(tr(
            'Cette compétition est un brouillon. La suppression est définitive.')),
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
      await api.supprimerCompetition(_id);
      _message(tr('Compétition supprimée.'));
      if (mounted) Navigator.pop(context);
    } catch (e) {
      _message(e is ApiException ? e.message : 'Suppression impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _publierQuestion(
      Map<String, dynamic> question, bool publiee) async {
    setState(() => _action = true);
    try {
      await api.publierQuestionQuiz(_id,
          questionId: question['id'].toString(), publiee: publiee);
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Modification de publication impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  /// Classement football : rang, équipe, J/V/N/D et
  /// points. Le nombre d'équipes est le nombre de
  /// participants ; la délégation est celle de la
  /// compétition, déjà visible dans l'en-tête.
  Widget _tableauClassement() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _sectionTitre('Classement'),
      if (_classement.isNotEmpty)
        Text('${_classement.length} ${tr('équipe(s) au classement.')}'),
      if (_classement.isEmpty)
        Text(tr(
            'Le classement sera disponible après validation des premiers résultats.'))
      else
        Card(
          elevation: 0,
          shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE5E9F0))),
          child: Column(children: [
            Padding(
              padding: EdgeInsets.fromLTRB(12, 12, 12, 4),
              child: Row(children: [
                Expanded(
                    child: Text(tr('Équipe'),
                        style: TextStyle(fontWeight: FontWeight.bold))),
                Text('J  V  N  D',
                    style: TextStyle(fontWeight: FontWeight.bold)),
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
                trailing: Text(
                    '${row['joues'] ?? 0}  ${row['gagnes'] ?? 0}  ${row['nuls'] ?? 0}  ${row['perdus'] ?? 0}     ${row['points'] ?? 0}',
                    style: const TextStyle(fontWeight: FontWeight.w700)),
              ),
          ]),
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

  /// Équipes, en lecture ou en gestion selon [admin] :
  /// l'ajout et la modification n'apparaissent qu'en
  /// gestion. L'effectif se voit en touchant l'équipe.
  Widget _listeEquipes({bool admin = false}) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        Expanded(child: _sectionTitre('Équipes · ${_equipes.length}')),
        if (admin)
          IconButton(
            tooltip: 'Ajouter une équipe',
            onPressed: _action ? null : _ajouterEquipeFootball,
            icon: const Icon(Icons.add_circle_outline),
          ),
      ]),
      if (_equipes.isEmpty) Text(tr('Aucune équipe inscrite pour le moment.')),
      for (final equipe in _equipes)
        ListTile(
          contentPadding: EdgeInsets.zero,
          leading: const CircleAvatar(child: Icon(Icons.shield_outlined)),
          title: Text(equipe['nom']?.toString() ?? ''),
          subtitle: Text(
              '${equipe['nombre_joueurs'] ?? 0} joueur(s) · Voir l’effectif'),
          trailing: Row(mainAxisSize: MainAxisSize.min, children: [
            if (admin)
              IconButton(
                tooltip: 'Modifier l’équipe',
                onPressed:
                    _action ? null : () => _ajouterEquipeFootball(equipe),
                icon: const Icon(Icons.edit_outlined),
              ),
            const Icon(Icons.chevron_right),
          ]),
          onTap: () => _ouvrirEffectifFootball(equipe),
        ),
    ]);
  }

  /// Une rencontre : feuille et événements pour tout le
  /// monde, programmation et saisie du score seulement
  /// en gestion.
  Widget _carteMatchFootball(Map<String, dynamic> match, {bool admin = false}) {
    return Card(
      elevation: 0,
      margin: const EdgeInsets.only(bottom: 8),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 6),
        child: Column(children: [
          ListTile(
            title: Text(
                '${match['equipe_domicile'] ?? 'Équipe A'}  -  ${match['equipe_exterieur'] ?? 'Équipe B'}'),
            subtitle: Text(
                '${tr('Journée')} ${match['journee'] ?? 1} · ${match['statut'] ?? ''}'),
            trailing: Text(
              match['score_domicile'] == null
                  ? 'À jouer'
                  : '${match['score_domicile']} - ${match['score_exterieur']}',
              style: const TextStyle(fontWeight: FontWeight.w800),
            ),
          ),
          if (admin && match['statut'] == 'planifie')
            Align(
                alignment: Alignment.centerRight,
                child: TextButton.icon(
                  onPressed: _action
                      ? null
                      : () => _modifierProgrammationMatchFootball(match),
                  icon: const Icon(Icons.edit_calendar_outlined),
                  label: Text(tr('Modifier la programmation')),
                )),
          Align(
              alignment: Alignment.centerRight,
              child: TextButton.icon(
                onPressed:
                    _action ? null : () => _ouvrirFeuilleMatchFootball(match),
                icon: const Icon(Icons.assignment_outlined),
                label: Text(tr('Feuille de match')),
              )),
          Align(
              alignment: Alignment.centerRight,
              child: TextButton.icon(
                onPressed: _action
                    ? null
                    : () => _ouvrirEvenementsMatchFootball(match),
                icon: const Icon(Icons.sports_soccer_outlined),
                label: Text(tr('Événements du match')),
              )),
          if (admin && ['planifie', 'conteste'].contains(match['statut']))
            Align(
                alignment: Alignment.centerRight,
                child: TextButton.icon(
                  onPressed: _action ? null : () => _saisirScoreFootball(match),
                  icon: const Icon(Icons.edit_note),
                  label: Text(tr('Saisir le score')),
                )),
          if (admin &&
              _competition['mode_football'] == 'recreatif' &&
              match['statut'] == 'soumis')
            Align(
                alignment: Alignment.centerRight,
                child: TextButton.icon(
                  onPressed: _action
                      ? null
                      : () => _confirmerScoreAmicalFootball(match),
                  icon: const Icon(Icons.handshake_outlined),
                  label: Text(tr('Confirmer le match amical')),
                )),
          if (api.role == 'admin_general' &&
              _competition['mode_football'] != 'recreatif' &&
              match['statut'] == 'soumis')
            Wrap(alignment: WrapAlignment.end, children: [
              TextButton.icon(
                onPressed:
                    _action ? null : () => _contesterScoreFootball(match),
                icon: const Icon(Icons.flag_outlined),
                label: const Text('Contester'),
              ),
              TextButton.icon(
                onPressed: _action ? null : () => _validerScoreFootball(match),
                icon: const Icon(Icons.verified_outlined),
                label: Text(tr('Valider le résultat')),
              ),
            ]),
          if ((match['motif_contestation'] ?? '').toString().isNotEmpty)
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
              child: Text('Motif : ${match['motif_contestation']}',
                  style:
                      const TextStyle(color: Colors.deepOrange, fontSize: 12)),
            ),
        ]),
      ),
    );
  }

  /// Rencontres, en lecture ou en gestion selon [admin].
  Widget _listeRencontres({bool admin = false}) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        Expanded(child: _sectionTitre('Rencontres · ${_matchs.length}')),
        if (admin)
          IconButton(
            tooltip: 'Programmer une rencontre',
            onPressed: _action || _equipes.length < 2
                ? null
                : _programmerMatchFootball,
            icon: const Icon(Icons.event_available_outlined),
          ),
      ]),
      if (_matchs.isEmpty) Text(tr('Le calendrier n’a pas encore été publié.')),
      for (final match in _matchs) _carteMatchFootball(match, admin: admin),
    ]);
  }

  /// Onglet Jouer : mon équipe, les équipes et les
  /// rencontres, en lecture.
  Widget _footballJouer() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      if (_monEquipe != null) ...[
        _carteMonEquipe(),
        const SizedBox(height: 16),
      ],
      _listeEquipes(),
      const SizedBox(height: 12),
      _listeRencontres(),
    ]);
  }

  /// Onglet Résultats : le classement, rien d'autre.
  Widget _footballResultats() => _tableauClassement();

  /// Onglet Gérer : équipes et rencontres, avec ajout,
  /// modification, programmation et saisie du score.
  Widget _footballGerer() {
    if (!_peutGerer) return const SizedBox.shrink();
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      _listeEquipes(admin: true),
      const SizedBox(height: 12),
      _listeRencontres(admin: true),
    ]);
  }

  Future<void> _ajouterEquipeFootball(
      [Map<String, dynamic>? equipeExistante]) async {
    final equipeId = equipeExistante?['id']?.toString();
    final nom =
        TextEditingController(text: equipeExistante?['nom']?.toString() ?? '');
    final code =
        TextEditingController(text: equipeExistante?['code']?.toString() ?? '');
    final modifier = equipeExistante != null;
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(modifier ? 'Modifier l’équipe' : 'Ajouter une équipe'),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          TextField(
              controller: nom,
              decoration: const InputDecoration(labelText: 'Nom de l’équipe')),
          TextField(
              controller: code,
              decoration:
                  const InputDecoration(labelText: 'Code (facultatif)')),
        ]),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(modifier ? 'Enregistrer' : 'Créer')),
        ],
      ),
    );
    if (ok != true) return;
    if (nom.text.trim().length < 2) {
      _message(tr('Le nom de l’équipe doit contenir au moins 2 caractères.'));
      return;
    }
    setState(() => _action = true);
    try {
      if (modifier && equipeId != null) {
        await api.modifierEquipeFootball(
          _id,
          equipeId,
          nom: nom.text.trim(),
          code: code.text.trim(),
        );
        _message(tr('Équipe mise à jour.'));
      } else {
        await api.creerEquipeFootball(_id,
            nom: nom.text.trim(), code: code.text.trim());
        _message(tr('Équipe ajoutée.'));
      }
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Enregistrement de l’équipe impossible.');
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
      builder: (ctx) => StatefulBuilder(
          builder: (ctx, refresh) => AlertDialog(
                title: Text(tr('Programmer une rencontre')),
                content: Column(mainAxisSize: MainAxisSize.min, children: [
                  DropdownButtonFormField<String>(
                    value: domicile,
                    decoration:
                        const InputDecoration(labelText: 'Équipe à domicile'),
                    items: _equipes
                        .map((e) => DropdownMenuItem(
                            value: e['id'].toString(),
                            child: Text(e['nom'].toString())))
                        .toList(),
                    onChanged: (v) => refresh(() {
                      if (v != null) domicile = v;
                    }),
                  ),
                  DropdownButtonFormField<String>(
                    value: exterieur,
                    decoration:
                        const InputDecoration(labelText: 'Équipe visiteuse'),
                    items: _equipes
                        .map((e) => DropdownMenuItem(
                            value: e['id'].toString(),
                            child: Text(e['nom'].toString())))
                        .toList(),
                    onChanged: (v) => refresh(() {
                      if (v != null) exterieur = v;
                    }),
                  ),
                  TextField(
                      controller: journee,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(labelText: 'Journée')),
                ]),
                actions: [
                  TextButton(
                      onPressed: () => Navigator.pop(ctx, false),
                      child: const Text('Annuler')),
                  FilledButton(
                      onPressed: () => Navigator.pop(ctx, true),
                      child: const Text('Programmer')),
                ],
              )),
    );
    if (ok != true) return;
    final numero = int.tryParse(journee.text);
    if (domicile == exterieur || numero == null || numero < 1) {
      _message(
          tr('Choisissez deux équipes différentes et une journée valide.'));
      return;
    }
    setState(() => _action = true);
    try {
      await api.creerMatchFootball(_id,
          equipeDomicileId: domicile,
          equipeExterieurId: exterieur,
          journee: numero);
      _message(tr('Rencontre programmée.'));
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
      text: dateInitiale == null
          ? ''
          : dateInitiale.substring(0, 16).replaceFirst('T', ' '),
    );
    final lieu = TextEditingController(text: match['lieu']?.toString() ?? '');
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Modifier la programmation')),
        content: Column(mainAxisSize: MainAxisSize.min, children: [
          TextField(
              controller: journee,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(labelText: 'Journée')),
          TextField(
              controller: date,
              decoration: const InputDecoration(
                labelText: 'Date et heure (AAAA-MM-JJ HH:MM)',
                hintText: 'Facultatif',
              )),
          TextField(
              controller: lieu,
              decoration: const InputDecoration(labelText: 'Lieu')),
        ]),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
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
    if (numero == null ||
        numero < 1 ||
        numero > 100 ||
        (date.text.trim().isNotEmpty && dateParsee == null)) {
      _message(tr('Vérifiez le numéro de journée et le format de date.'));
      return;
    }
    setState(() => _action = true);
    try {
      await api.modifierProgrammationMatchFootball(
        _id,
        matchId,
        journee: numero,
        datePrevue: dateParsee?.toIso8601String(),
        lieu: lieu.text.trim(),
      );
      _message(tr('Programmation mise à jour.'));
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
      _message(tr('Identifiant du joueur indisponible.'));
      return;
    }
    try {
      final resultat = await api.fetchStatistiquesJoueurFootball(_id, joueurId);
      if (!mounted) return;
      final stats = resultat['statistiques'] is Map
          ? Map<String, dynamic>.from(resultat['statistiques'] as Map)
          : resultat;
      final nom = resultat['joueur']?.toString() ??
          joueur['nom_complet']?.toString() ??
          'Joueur';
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
                Text('${tr('Équipe :')} ${resultat['equipe'] ?? '—'}'),
                const SizedBox(height: 8),
                Text(
                    '${tr('Feuilles de match validées :')} ${stats['feuilles_validees'] ?? 0}'),
                Text('Buts : ${stats['buts'] ?? 0}'),
                Text('Cartons jaunes : ${stats['cartons_jaunes'] ?? 0}'),
                Text('Cartons rouges : ${stats['cartons_rouges'] ?? 0}'),
                Text('${tr('Entrées en jeu :')} ${stats['entrees'] ?? 0}'),
                Text('Sorties : ${stats['sorties'] ?? 0}'),
                const SizedBox(height: 8),
                Text(
                  tr('Les présences sont comptées à partir des feuilles validées; elles ne représentent pas le temps de jeu.'),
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
      _message(e is ApiException
          ? e.message
          : 'Chargement de l’effectif impossible.');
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
              title: Text(tr('Ajouter un joueur')),
              content: SingleChildScrollView(
                  child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  TextField(
                      controller: membre,
                      decoration: const InputDecoration(
                          labelText: 'Identifiant UUID du membre')),
                  TextField(
                      controller: numero,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(
                          labelText: 'Numéro de maillot')),
                  TextField(
                      controller: poste,
                      decoration: const InputDecoration(
                          labelText: 'Poste (facultatif)')),
                ],
              )),
              actions: [
                TextButton(
                    onPressed: () => Navigator.pop(dialogCtx, false),
                    child: const Text('Annuler')),
                FilledButton(
                    onPressed: () => Navigator.pop(dialogCtx, true),
                    child: const Text('Ajouter')),
              ],
            ),
          );
          if (confirme != true) return;
          final n = int.tryParse(numero.text.trim());
          if (membre.text.trim().isEmpty || n == null || n < 1 || n > 99) {
            _message(tr('Indiquez un UUID de membre et un numéro de 1 à 99.'));
            return;
          }
          actualiser(() => chargement = true);
          try {
            await api.ajouterJoueurEquipeFootball(
              _id,
              equipeId,
              membreId: membre.text.trim(),
              numero: n,
              poste: poste.text.trim(),
            );
            joueurs = await api.fetchJoueursEquipeFootball(_id, equipeId);
            _message(tr('Joueur ajouté à l’effectif.'));
            await _charger();
          } catch (e) {
            _message(
                e is ApiException ? e.message : 'Ajout du joueur impossible.');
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
                    ? Text(tr('Aucun joueur inscrit pour le moment.'))
                    : ListView(
                        shrinkWrap: true,
                        children: joueurs
                            .map((j) => ListTile(
                                  dense: true,
                                  leading: CircleAvatar(
                                      child: Text('${j['numero'] ?? '-'}')),
                                  title: Text(j['nom_complet']?.toString() ??
                                      j['membre_id']?.toString() ??
                                      'Membre'),
                                  subtitle:
                                      Text(j['poste']?.toString() ?? 'Joueur'),
                                  trailing: _peutGerer
                                      ? Wrap(children: [
                                          IconButton(
                                            tooltip: 'Modifier le joueur',
                                            icon:
                                                const Icon(Icons.edit_outlined),
                                            onPressed: chargement
                                                ? null
                                                : () async {
                                                    final numero =
                                                        TextEditingController(
                                                            text:
                                                                '${j['numero'] ?? ''}');
                                                    final poste =
                                                        TextEditingController(
                                                            text: j['poste']
                                                                    ?.toString() ??
                                                                '');
                                                    final confirme =
                                                        await showDialog<bool>(
                                                      context: ctx,
                                                      builder: (editCtx) =>
                                                          AlertDialog(
                                                        title: Text(tr(
                                                            'Modifier le joueur')),
                                                        content: Column(
                                                            mainAxisSize:
                                                                MainAxisSize
                                                                    .min,
                                                            children: [
                                                              TextField(
                                                                  controller:
                                                                      numero,
                                                                  keyboardType:
                                                                      TextInputType
                                                                          .number,
                                                                  decoration: const InputDecoration(
                                                                      labelText:
                                                                          'Numéro de maillot')),
                                                              TextField(
                                                                  controller:
                                                                      poste,
                                                                  decoration: const InputDecoration(
                                                                      labelText:
                                                                          'Poste')),
                                                            ]),
                                                        actions: [
                                                          TextButton(
                                                              onPressed: () =>
                                                                  Navigator.pop(
                                                                      editCtx,
                                                                      false),
                                                              child: const Text(
                                                                  'Annuler')),
                                                          FilledButton(
                                                              onPressed: () =>
                                                                  Navigator.pop(
                                                                      editCtx,
                                                                      true),
                                                              child: const Text(
                                                                  'Enregistrer')),
                                                        ],
                                                      ),
                                                    );
                                                    if (confirme != true)
                                                      return;
                                                    final n = int.tryParse(
                                                        numero.text.trim());
                                                    if (n == null ||
                                                        n < 1 ||
                                                        n > 99) {
                                                      _message(tr(
                                                          'Le numéro doit être compris entre 1 et 99.'));
                                                      return;
                                                    }
                                                    actualiser(() =>
                                                        chargement = true);
                                                    try {
                                                      await api
                                                          .modifierJoueurEquipeFootball(
                                                        _id,
                                                        equipeId,
                                                        j['id'].toString(),
                                                        numero: n,
                                                        poste:
                                                            poste.text.trim(),
                                                      );
                                                      joueurs = await api
                                                          .fetchJoueursEquipeFootball(
                                                              _id, equipeId);
                                                      _message(tr(
                                                          'Fiche du joueur mise à jour.'));
                                                      await _charger();
                                                    } catch (e) {
                                                      _message(e is ApiException
                                                          ? e.message
                                                          : 'Modification impossible.');
                                                    } finally {
                                                      actualiser(() =>
                                                          chargement = false);
                                                    }
                                                  },
                                          ),
                                          IconButton(
                                            tooltip: 'Retirer de l’effectif',
                                            icon: const Icon(Icons
                                                .person_remove_alt_1_outlined),
                                            onPressed: chargement
                                                ? null
                                                : () async {
                                                    final confirme =
                                                        await showDialog<bool>(
                                                      context: ctx,
                                                      builder: (confirmCtx) =>
                                                          AlertDialog(
                                                        title: const Text(
                                                            'Retirer ce joueur ?'),
                                                        content: Text(
                                                            '${j['nom_complet'] ?? 'Ce joueur'} ne sera plus dans l’effectif actif. Ses statistiques et feuilles historiques seront conservées.'),
                                                        actions: [
                                                          TextButton(
                                                              onPressed: () =>
                                                                  Navigator.pop(
                                                                      confirmCtx,
                                                                      false),
                                                              child: const Text(
                                                                  'Annuler')),
                                                          FilledButton(
                                                              onPressed: () =>
                                                                  Navigator.pop(
                                                                      confirmCtx,
                                                                      true),
                                                              child: const Text(
                                                                  'Retirer')),
                                                        ],
                                                      ),
                                                    );
                                                    if (confirme != true)
                                                      return;
                                                    actualiser(() =>
                                                        chargement = true);
                                                    try {
                                                      await api
                                                          .retirerJoueurEquipeFootball(
                                                        _id,
                                                        equipeId,
                                                        j['id'].toString(),
                                                      );
                                                      joueurs = await api
                                                          .fetchJoueursEquipeFootball(
                                                              _id, equipeId);
                                                      _message(tr(
                                                          'Joueur retiré de l’effectif actif.'));
                                                      await _charger();
                                                    } catch (e) {
                                                      _message(e is ApiException
                                                          ? e.message
                                                          : 'Retrait impossible.');
                                                    } finally {
                                                      actualiser(() =>
                                                          chargement = false);
                                                    }
                                                  },
                                          ),
                                        ])
                                      : null,
                                  onTap: () =>
                                      _ouvrirStatistiquesJoueurFootball(j),
                                ))
                            .toList(),
                      ),
          ),
          actions: [
            if (_peutGerer)
              TextButton.icon(
                onPressed: chargement ? null : ajouterJoueur,
                icon: const Icon(Icons.person_add_alt_1),
                label: Text(tr('Ajouter un joueur')),
              ),
            TextButton(
                onPressed: () => Navigator.pop(ctx),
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
      _message(tr('Les informations de cette rencontre sont incomplètes.'));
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
              if (joueurId.isNotEmpty)
                compositions[equipeId]![joueurId] = statut;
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
              title: Text(tr('Feuille de match')),
              content: SizedBox(
                width: 480,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                        '${match['equipe_domicile'] ?? 'Domicile'} - ${match['equipe_exterieur'] ?? 'Extérieur'}',
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    const SizedBox(height: 10),
                    DropdownButtonFormField<String>(
                      value: equipeSelectionnee,
                      decoration:
                          const InputDecoration(labelText: 'Équipe à composer'),
                      items: [
                        DropdownMenuItem(
                            value: domicileId,
                            child: Text(match['equipe_domicile']?.toString() ??
                                'Domicile')),
                        DropdownMenuItem(
                            value: exterieurId,
                            child: Text(match['equipe_exterieur']?.toString() ??
                                'Extérieur')),
                      ],
                      onChanged: (value) {
                        if (value != null)
                          actualiser(() => equipeSelectionnee = value);
                      },
                    ),
                    const SizedBox(height: 8),
                    Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                            '${selection.length} ${tr('joueur(s) sélectionné(s)')}',
                            style:
                                const TextStyle(fontWeight: FontWeight.w600))),
                    SizedBox(
                      height: 320,
                      child: effectif.isEmpty
                          ? Center(
                              child: Text(
                                  tr('Aucun joueur actif dans cet effectif.')))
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
                                    onChanged: !editable || joueurId.isEmpty
                                        ? null
                                        : (oui) {
                                            actualiser(() {
                                              if (oui == true) {
                                                selection[joueurId] =
                                                    'titulaire';
                                              } else {
                                                selection.remove(joueurId);
                                              }
                                            });
                                          },
                                  ),
                                  title: Text(
                                      joueur['nom_complet']?.toString() ??
                                          'Joueur'),
                                  subtitle: Text(
                                      '#${joueur['numero'] ?? '-'} · ${joueur['poste'] ?? 'Poste non précisé'}'),
                                  trailing: statut == null
                                      ? null
                                      : DropdownButton<String>(
                                          value: statut,
                                          items: [
                                            DropdownMenuItem(
                                                value: 'titulaire',
                                                child: Text(tr('Titulaire'))),
                                            DropdownMenuItem(
                                                value: 'remplacant',
                                                child: Text(tr('Remplaçant'))),
                                          ],
                                          onChanged: !editable
                                              ? null
                                              : (value) {
                                                  if (value != null)
                                                    actualiser(() =>
                                                        selection[joueurId] =
                                                            value);
                                                },
                                        ),
                                );
                              }).toList(),
                            ),
                    ),
                    if (!editable)
                      Padding(
                        padding: EdgeInsets.only(top: 8),
                        child: Text(
                            tr(
                                'Lecture seule : résultat déjà soumis ou droits de gestion absents.'),
                            style:
                                TextStyle(color: Colors.black54, fontSize: 12)),
                      ),
                  ],
                ),
              ),
              actions: [
                TextButton(
                    onPressed:
                        sauvegarde ? null : () => Navigator.pop(ctx, false),
                    child: const Text('Fermer')),
                if (editable)
                  FilledButton(
                    onPressed: sauvegarde
                        ? null
                        : () async {
                            actualiser(() => sauvegarde = true);
                            try {
                              await api.enregistrerFeuilleMatchFootball(
                                _id,
                                matchId,
                                equipeSelectionnee,
                                joueurs: selection.entries
                                    .map((entry) => {
                                          'joueur_id': entry.key,
                                          'statut': entry.value,
                                        })
                                    .toList(),
                              );
                              if (ctx.mounted) Navigator.pop(ctx, true);
                            } catch (e) {
                              _message(e is ApiException
                                  ? e.message
                                  : 'Enregistrement de la feuille impossible.');
                              actualiser(() => sauvegarde = false);
                            }
                          },
                    child: Text(tr('Enregistrer cette équipe')),
                  ),
              ],
            );
          },
        ),
      );
      if (ok == true) {
        _message(tr('Composition enregistrée.'));
        await _charger();
      }
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : 'Chargement de la feuille de match impossible.');
    }
  }

  Future<void> _ouvrirEvenementsMatchFootball(
      Map<String, dynamic> match) async {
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
            final joueursIds =
                joueurs.map((j) => j['joueur_id']?.toString() ?? '').toSet();
            if (joueurId == null || !joueursIds.contains(joueurId)) {
              joueurId = joueurs.isEmpty
                  ? null
                  : joueurs.first['joueur_id']?.toString();
            }
            final remplacants = joueurs
                .where((j) => j['joueur_id']?.toString() != joueurId)
                .toList();
            if (joueurRemplaceId == null ||
                !remplacants.any(
                    (j) => j['joueur_id']?.toString() == joueurRemplaceId)) {
              joueurRemplaceId = remplacants.isEmpty
                  ? null
                  : remplacants.first['joueur_id']?.toString();
            }
            String nomType(String value) => switch (value) {
                  'but' => tr('But'),
                  'carton_jaune' => tr('Carton jaune'),
                  'carton_rouge' => tr('Carton rouge'),
                  'remplacement' => tr('Remplacement'),
                  _ => value,
                };
            return AlertDialog(
              title: Text(tr('Événements du match')),
              content: SizedBox(
                width: 520,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Text(
                        '${match['equipe_domicile'] ?? 'Domicile'} - ${match['equipe_exterieur'] ?? 'Extérieur'}',
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    const SizedBox(height: 8),
                    if (evenements.isEmpty)
                      Text(tr('Aucun événement enregistré.'))
                    else
                      SizedBox(
                        height: 150,
                        child: ListView(
                          shrinkWrap: true,
                          children: evenements.map((event) {
                            final typeEvent =
                                nomType(event['type']?.toString() ?? '');
                            final minuteEvent = event['minute'] == null
                                ? ''
                                : ' · ${event['minute']}’';
                            final joueur =
                                event['joueur']?.toString() ?? 'Joueur';
                            final sortant =
                                event['joueur_remplace']?.toString();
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
                          DropdownMenuItem(
                              value: domicileId,
                              child: Text(
                                  match['equipe_domicile']?.toString() ??
                                      'Domicile')),
                          DropdownMenuItem(
                              value: exterieurId,
                              child: Text(
                                  match['equipe_exterieur']?.toString() ??
                                      'Extérieur')),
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
                        decoration:
                            const InputDecoration(labelText: 'Événement'),
                        items: [
                          DropdownMenuItem(
                              value: 'but', child: Text(tr('But'))),
                          DropdownMenuItem(
                              value: 'carton_jaune',
                              child: Text(tr('Carton jaune'))),
                          DropdownMenuItem(
                              value: 'carton_rouge',
                              child: Text(tr('Carton rouge'))),
                          DropdownMenuItem(
                              value: 'remplacement',
                              child: Text(tr('Remplacement'))),
                        ],
                        onChanged: (value) => actualiser(() {
                          if (value != null) type = value;
                        }),
                      ),
                      DropdownButtonFormField<String>(
                        value: joueurId,
                        decoration: InputDecoration(
                            labelText: type == 'remplacement'
                                ? 'Joueur entrant'
                                : 'Joueur concerné'),
                        items: joueurs.map((j) {
                          final id = j['joueur_id']?.toString() ?? '';
                          final nom = j['nom_complet']?.toString() ?? 'Joueur';
                          return DropdownMenuItem(
                              value: id, child: Text('$nom · ${j['statut']}'));
                        }).toList(),
                        onChanged: joueurs.isEmpty
                            ? null
                            : (value) => actualiser(() {
                                  joueurId = value;
                                  joueurRemplaceId = null;
                                }),
                      ),
                      if (type == 'remplacement')
                        DropdownButtonFormField<String>(
                          value: joueurRemplaceId,
                          decoration: const InputDecoration(
                              labelText: 'Joueur remplacé'),
                          items: remplacants.map((j) {
                            final id = j['joueur_id']?.toString() ?? '';
                            return DropdownMenuItem(
                                value: id,
                                child: Text(
                                    j['nom_complet']?.toString() ?? 'Joueur'));
                          }).toList(),
                          onChanged: remplacants.isEmpty
                              ? null
                              : (value) =>
                                  actualiser(() => joueurRemplaceId = value),
                        ),
                      TextField(
                        controller: minute,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(
                            labelText: 'Minute (facultatif, 0 à 180)'),
                      ),
                      if (type == 'but')
                        TextField(
                            controller: detail,
                            decoration: const InputDecoration(
                                labelText: 'Précision (facultatif)')),
                    ] else
                      Padding(
                        padding: EdgeInsets.only(top: 8),
                        child: Text(
                            tr(
                                'Historique en lecture seule : la rencontre a déjà reçu un résultat.'),
                            style:
                                TextStyle(color: Colors.black54, fontSize: 12)),
                      ),
                  ],
                ),
              ),
              actions: [
                TextButton(
                    onPressed: enregistrement ? null : () => Navigator.pop(ctx),
                    child: const Text('Fermer')),
                if (editable)
                  FilledButton(
                    onPressed: enregistrement ||
                            joueurId == null ||
                            (type == 'remplacement' && joueurRemplaceId == null)
                        ? null
                        : () async {
                            final minuteValue = minute.text.trim().isEmpty
                                ? null
                                : int.tryParse(minute.text.trim());
                            if (minute.text.trim().isNotEmpty &&
                                (minuteValue == null ||
                                    minuteValue < 0 ||
                                    minuteValue > 180)) {
                              _message(tr(
                                  'La minute doit être comprise entre 0 et 180.'));
                              return;
                            }
                            actualiser(() => enregistrement = true);
                            try {
                              await api.ajouterEvenementMatchFootball(
                                _id,
                                matchId,
                                equipeId: equipeId,
                                type: type,
                                joueurId: joueurId!,
                                joueurRemplaceId: type == 'remplacement'
                                    ? joueurRemplaceId
                                    : null,
                                minute: minuteValue,
                                detail: detail.text,
                              );
                              evenements = await api
                                  .fetchEvenementsMatchFootball(_id, matchId);
                              minute.clear();
                              detail.clear();
                              actualiser(() => enregistrement = false);
                              _message(tr(
                                  'Événement ajouté à la feuille de match.'));
                            } catch (e) {
                              _message(e is ApiException
                                  ? e.message
                                  : 'Enregistrement de l’événement impossible.');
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
      _message(e is ApiException
          ? e.message
          : 'Chargement des événements impossible.');
    }
  }

  Future<void> _saisirScoreFootball(Map<String, dynamic> match) async {
    final domicile =
        TextEditingController(text: match['score_domicile']?.toString() ?? '');
    final exterieur =
        TextEditingController(text: match['score_exterieur']?.toString() ?? '');
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Saisir le résultat')),
        content: Row(children: [
          Expanded(
              child: TextField(
                  controller: domicile,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(labelText: 'Domicile'))),
          const Padding(
              padding: EdgeInsets.symmetric(horizontal: 10), child: Text('-')),
          Expanded(
              child: TextField(
                  controller: exterieur,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(labelText: 'Extérieur'))),
        ]),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: const Text('Soumettre')),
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
      await api.soumettreScoreFootball(_id,
          matchId: match['id'].toString(), scoreDomicile: a, scoreExterieur: b);
      _message(tr('Score soumis à validation.'));
      await _charger();
    } catch (e) {
      _message(
          e is ApiException ? e.message : 'Soumission du score impossible.');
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
          '${tr('Confirmez le score')} ${match['score_domicile'] ?? 0} - ${match['score_exterieur'] ?? 0}. '
          '${tr('Ce résultat restera dans le suivi récréatif et ne sera pas transmis au palmarès national.')}',
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Confirmer le score'))),
        ],
      ),
    );
    if (confirme != true) return;
    setState(() => _action = true);
    try {
      await api.confirmerScoreAmicalFootball(_id, match['id'].toString());
      _message(tr('Match amical confirmé.'));
      await _charger();
    } catch (e) {
      _message(
          e is ApiException ? e.message : 'Confirmation du match impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _validerScoreFootball(Map<String, dynamic> match) async {
    setState(() => _action = true);
    try {
      await api.validerScoreFootball(_id, match['id'].toString());
      _message(tr('Résultat validé et intégré au classement.'));
      await _charger();
    } catch (e) {
      _message(
          e is ApiException ? e.message : 'Validation du résultat impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _contesterScoreFootball(Map<String, dynamic> match) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Contester le résultat')),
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
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: const Text('Annuler')),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Confirmer la contestation'))),
        ],
      ),
    );
    if (ok != true) return;
    if (motif.text.trim().length < 5) {
      _message(tr('Le motif doit contenir au moins 5 caractères.'));
      return;
    }
    setState(() => _action = true);
    try {
      await api.contesterScoreFootball(_id,
          matchId: match['id'].toString(), motif: motif.text.trim());
      _message(tr('Résultat contesté. Le classement reste inchangé.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : 'Contestation impossible.');
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _sectionTitre(String titre) => Padding(
        padding: const EdgeInsets.only(bottom: 10),
        child: Text(titre,
            style: const TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.bleuNuit)),
      );
}
