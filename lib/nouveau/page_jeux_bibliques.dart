// Page Jeux bibliques, lot du 11 déc. 2026.
// Entrée dans Plus, quiz gardé, sport retiré. Rubriques
// Quiz, Personnages, Versets à mémoriser, Défi de la
// semaine, Duels, mode Paliers, défi de cellule. Correction
// serveur, réponse verrouillée, verset exact après chaque
// réponse, aucun argent, badge et connaissance seulement.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../i18n.dart';
import '../models.dart';
import '../services.dart';
import 'donnees_versets_sujets.dart';
import 'lecteur_quiz.dart';
import 'modeles_jeux.dart';
import 'palette.dart';
import 'verset_exact_quiz.dart';
import 'smart.dart' show RetourEcrit;

class PageJeuxBibliques extends StatefulWidget {
  const PageJeuxBibliques({
    super.key,
    this.quizJour,
    this.quizJourFait = false,
    this.onQuizJourTermine,
  });

  final Quiz? quizJour;
  final bool quizJourFait;
  final void Function(int score, int total)? onQuizJourTermine;

  @override
  State<PageJeuxBibliques> createState() => _PageJeuxBibliquesState();
}

class _PageJeuxBibliquesState extends State<PageJeuxBibliques> {
  var _chargement = true;
  var _erreur = false;
  var _progression = <String, dynamic>{};
  var _duels = <Map<String, dynamic>>[];
  var _defis = <Map<String, dynamic>>[];
  var _aides = <Map<String, dynamic>>[];
  var _classement = <String, dynamic>{};
  var _optIn = false;
  var _action = false;

  String get _langue => isEn ? 'en' : 'fr';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _chargement = true;
      _erreur = false;
    });
    try {
      final resultats = await Future.wait<dynamic>([
        api.jeuxProgression(),
        api.jeuxDuels(),
        api.jeuxDefisCellule(),
        api.jeuxAidesCelluleEnAttente(),
        api.jeuxClassement('structure'),
      ]);
      if (!mounted) return;
      setState(() {
        _progression = resultats[0] as Map<String, dynamic>;
        _duels = resultats[1] as List<Map<String, dynamic>>;
        _defis = resultats[2] as List<Map<String, dynamic>>;
        _aides = resultats[3] as List<Map<String, dynamic>>;
        _classement = resultats[4] as Map<String, dynamic>;
        _optIn = _classement['opt_in'] == true;
        _chargement = false;
      });
      await _sauverCacheSolo();
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _erreur = true;
      });
    }
  }

  /// Solo hors ligne : la banque locale reste jouable sans
  /// réseau, le cache garde la dernière progression connue.
  Future<void> _sauverCacheSolo() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(
        'jeux_progression_cache', '${_progression['points'] ?? 0}');
  }

  void _message(String texte) {
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(texte)));
  }

  Future<void> _agir(Future<void> Function() action) async {
    if (_action) return;
    setState(() => _action = true);
    try {
      await action();
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Action impossible.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 8, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(tr('Jeux bibliques'),
            style: TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context))),
        const SizedBox(height: 4),
        Text(
            tr('Quiz, duels et défis de cellule. Aucun argent, badge et connaissance.'),
            style: TextStyle(color: CouleursTheme.doux(context))),
        const SizedBox(height: 16),
        _carteProgression(),
        if (_erreur) ...[
          const SizedBox(height: 12),
          _carteMessage(
            tr('Les duels et les paliers demandent une connexion. Le quiz solo reste jouable hors ligne.'),
            action: tr('Réessayer'),
            onAction: _charger,
          ),
        ],
        const SizedBox(height: 16),
        _titreSection(tr('Jouer')),
        _boutonQuiz(),
        const SizedBox(height: 10),
        _grilleRubriques(),
        const SizedBox(height: 20),
        _titreSection(tr('Mode Paliers')),
        _cartePaliers(),
        const SizedBox(height: 20),
        _titreSection(tr('Duels')),
        _sectionDuels(),
        const SizedBox(height: 20),
        _titreSection(tr('Défi de cellule')),
        _sectionDefis(),
        if (_aides.isNotEmpty) ...[
          const SizedBox(height: 20),
          _titreSection(tr('Aide de la cellule demandée')),
          for (final aide in _aides) _carteAide(aide),
        ],
        const SizedBox(height: 20),
        _titreSection(tr('Classement doux')),
        _carteClassement(),
      ],
    );
  }

  Widget _titreSection(String titre) => Padding(
        padding: const EdgeInsets.only(bottom: 10),
        child: Text(titre,
            style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context))),
      );

  Widget _carteProgression() {
    final points = (_progression['points'] as num?)?.toInt() ?? 0;
    final niveau =
        (_progression['niveau'] as num?)?.toInt() ?? niveauMembreJeux(points);
    final serie = (_progression['serie_jours'] as num?)?.toInt() ?? 0;
    final badge = '${_progression['libelle'] ?? badgePourPoints(points)}';
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: PaletteNouvelle.bleuNuit,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Row(children: [
        const Icon(LucideIcons.trophy, color: PaletteNouvelle.orLogo, size: 32),
        const SizedBox(width: 12),
        Expanded(
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(tr(badge),
                style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 16)),
            Text(
                '${tr('Niveau')} $niveau · $points ${tr('points de connaissance')} · ${tr('Série')} $serie ${tr('jours')}',
                style: const TextStyle(color: Colors.white70)),
          ]),
        ),
        if (_chargement)
          const SizedBox(
              width: 20,
              height: 20,
              child: CircularProgressIndicator(
                  strokeWidth: 2, color: PaletteNouvelle.surSombre)),
      ]),
    );
  }

  Widget _boutonQuiz() {
    final quiz = widget.quizJour;
    return SizedBox(
      width: double.infinity,
      height: 52,
      child: FilledButton.icon(
        onPressed: quiz == null || widget.quizJourFait
            ? null
            : () => Navigator.of(context).push(MaterialPageRoute(
                  builder: (_) => LecteurQuiz(
                    quiz: quiz,
                    titre: tr('Quiz du jour'),
                    boutonFin: tr('Terminer'),
                    onTermine: (score, total, niveau) =>
                        widget.onQuizJourTermine?.call(score, total),
                    onFin: () => Navigator.of(context).pop(),
                  ),
                )),
        style: FilledButton.styleFrom(
          backgroundColor: PaletteNouvelle.or,
          foregroundColor: Colors.white,
          textStyle: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16),
        ),
        icon: const Icon(LucideIcons.play),
        label: Text(widget.quizJourFait
            ? tr('Quiz du jour déjà joué')
            : tr('Quiz du jour')),
      ),
    );
  }

  Widget _grilleRubriques() {
    final rubriques = <(IconData, String, String, VoidCallback)>[
      (
        LucideIcons.users,
        'Personnages',
        'Quiz par personnage',
        _ouvrirPersonnages
      ),
      (
        LucideIcons.bookOpen,
        'Versets à mémoriser',
        'Texte exact par sujet',
        _ouvrirVersets
      ),
      (
        LucideIcons.calendarDays,
        'Défi de la semaine',
        'Participation de la semaine',
        _ouvrirDefiSemaine
      ),
    ];
    return GridView.count(
      crossAxisCount: 2,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      mainAxisSpacing: 10,
      crossAxisSpacing: 10,
      childAspectRatio: 1.55,
      children: [
        for (final r in rubriques)
          Semantics(
            button: true,
            label: tr(r.$2),
            child: InkWell(
              onTap: r.$4,
              borderRadius: BorderRadius.circular(14),
              child: Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                ),
                child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Icon(r.$1,
                          color: CouleursTheme.orTexte(context), size: 24),
                      const Spacer(),
                      Text(tr(r.$2),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.encre(context))),
                      Text(tr(r.$3),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                              fontSize: 12,
                              color: CouleursTheme.doux(context))),
                    ]),
              ),
            ),
          ),
      ],
    );
  }

  void _ouvrirPersonnages() {
    final banque = isEn ? QuizService.seedQuizzesEn : QuizService.seedQuizzesFr;
    Navigator.of(context).push(MaterialPageRoute(
      builder: (ctx) => Scaffold(
        appBar: AppBar(
            automaticallyImplyLeading: false,
            leadingWidth: 84,
            leading: RetourEcrit(onRetour: () => Navigator.of(ctx).pop()),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(ctx)
                    .popUntil((route) => route.isFirst),
                child: Text(tr('Accueil')),
              ),
            ],
            title: Text(tr('Personnages'))),
        body: ListView.builder(
          itemCount: banque.length,
          itemBuilder: (_, i) => ListTile(
            minTileHeight: 56,
            leading: const Icon(LucideIcons.user),
            title: Text(banque[i].character),
            subtitle: Text('${banque[i].questions.length} ${tr('questions')}'),
            trailing: const Icon(LucideIcons.chevronRight),
            onTap: () => Navigator.of(ctx).push(MaterialPageRoute(
              builder: (_) => LecteurQuiz(
                quiz: banque[i],
                titre: banque[i].character,
                boutonFin: tr('Terminer'),
                onFin: () => Navigator.of(ctx).pop(),
              ),
            )),
          ),
        ),
      ),
    ));
  }

  void _ouvrirVersets() {
    Navigator.of(context).push(MaterialPageRoute(
      builder: (ctx) => Scaffold(
        appBar: AppBar(
            automaticallyImplyLeading: false,
            leadingWidth: 84,
            leading: RetourEcrit(onRetour: () => Navigator.of(ctx).pop()),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(ctx)
                    .popUntil((route) => route.isFirst),
                child: Text(tr('Accueil')),
              ),
            ],
            title: Text(tr('Versets à mémoriser'))),
        body: ListView.builder(
          itemCount: sujetsVersets.length,
          itemBuilder: (_, i) {
            final sujet = sujetsVersets[i];
            return ExpansionTile(
              title: Text(sujet.nom(isEn)),
              children: [
                for (final v in sujet.versets)
                  ListTile(
                    title: Text(v.referenceLangue(isEn),
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Text(v.texteLangue(isEn)),
                  ),
              ],
            );
          },
        ),
      ),
    ));
  }

  Future<void> _ouvrirDefiSemaine() async {
    await _agir(() async {
      final moi = await api.fetchDefiMoi();
      final classement = await api.fetchDefiClassement();
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (ctx) => AlertDialog(
          title: Text(tr('Défi de la semaine')),
          content: Text(
              '${tr('Semaine')} : ${moi['semaine'] ?? ''}\n${tr('Participation')} : ${moi['participation'] == null ? tr('pas encore') : tr('enregistrée')}\n${tr('Classement')} : ${(classement['classement'] as List? ?? const []).length} ${tr('établissements')}'),
          actions: [
            TextButton(
                onPressed: () => Navigator.of(ctx).pop(),
                child: Text(tr('Fermer'))),
          ],
        ),
      );
    });
  }

  Widget _cartePaliers() => _carteMessage(
        tr('15 questions, difficulté croissante, paliers de sécurité aux questions 5 et 10. Jokers 50/50, Aide de la cellule, Avis du public.'),
        action: tr('Commencer les Paliers'),
        onAction: () => _agir(() async {
          final session = await api.jeuxDemarrerPaliers(_langue);
          if (!mounted) return;
          await Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => _JoueurQuestionsServeur(
              titre: tr('Mode Paliers'),
              session: session,
              mode: 'paliers',
              onTermine: _charger,
            ),
          ));
          await _charger();
        }),
      );

  Widget _sectionDuels() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Row(children: [
        Expanded(
          child: SizedBox(
            height: 52,
            child: FilledButton.icon(
              onPressed: _action ? null : _creerDuel,
              style: FilledButton.styleFrom(
                  backgroundColor: PaletteNouvelle.bleuNuit,
                  foregroundColor: Colors.white),
              icon: const Icon(LucideIcons.swords),
              label: Text(tr('Défier un membre')),
            ),
          ),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: SizedBox(
            height: 52,
            child: OutlinedButton.icon(
              onPressed: _action ? null : _rejoindreParCode,
              icon: const Icon(LucideIcons.keyRound),
              label: Text(tr('Code de secours')),
            ),
          ),
        ),
      ]),
      Align(
        alignment: Alignment.centerRight,
        child: TextButton(
          onPressed: _action ? null : _creerCodeSecours,
          child: Text(tr('Créer un code de secours')),
        ),
      ),
      if (_duels.isEmpty)
        Text(tr('Aucun duel pour le moment. Invitation valable 48 heures.'),
            style: TextStyle(color: CouleursTheme.doux(context))),
      for (final duel in _duels) _carteDuel(duel),
    ]);
  }

  Widget _carteDuel(Map<String, dynamic> duel) {
    final statut = '${duel['statut'] ?? ''}';
    final adversaire =
        '${duel['adversaire_nom'] ?? duel['invite_nom'] ?? duel['demandeur_nom'] ?? ''}';
    final code = '${duel['code'] ?? ''}';
    return Card(
      child: ListTile(
        minTileHeight: 64,
        leading: const Icon(LucideIcons.swords),
        title: Text(adversaire.isEmpty ? tr('Duel') : adversaire),
        subtitle: Text(
            '${tr('État')} : ${tr(statut)}${code.isEmpty ? '' : ' · ${tr('Code')} $code'} · ${duel['score_createur'] ?? 0} / ${duel['score_adversaire'] ?? 0}'),
        trailing: statut == 'invite' &&
                '${duel['adversaire_id'] ?? ''}' == api.membreId
            ? Wrap(spacing: 6, children: [
                FilledButton(
                  onPressed:
                      _action ? null : () => _actionDuel(duel, 'accepter'),
                  child: Text(tr('Accepter')),
                ),
                OutlinedButton(
                  onPressed:
                      _action ? null : () => _actionDuel(duel, 'refuser'),
                  child: Text(tr('Refuser')),
                ),
              ])
            : PopupMenuButton<String>(
                onSelected: (choix) => _actionDuel(duel, choix),
                itemBuilder: (_) => [
                  if (statut == 'invite') ...[
                    PopupMenuItem(
                        value: 'accepter', child: Text(tr('Accepter'))),
                    PopupMenuItem(
                        value: 'refuser',
                        child: Text(tr('Refuser sans pénalité'))),
                  ],
                  if (statut == 'en_cours' || statut == 'accepte')
                    PopupMenuItem(value: 'jouer', child: Text(tr('Jouer'))),
                  if (statut == 'termine')
                    PopupMenuItem(
                        value: 'revanche', child: Text(tr('Revanche'))),
                  if (code.isNotEmpty)
                    PopupMenuItem(
                        value: 'copier', child: Text(tr('Copier le code'))),
                ],
              ),
      ),
    );
  }

  Future<void> _creerDuel() async {
    final controleur = TextEditingController();
    var resultats = <Map<String, dynamic>>[];
    var recherche = false;
    final adversaire = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setEtat) => AlertDialog(
          title: Text(tr('Défier un membre')),
          content: SizedBox(
            width: 420,
            child: Column(mainAxisSize: MainAxisSize.min, children: [
              TextField(
                key: const ValueKey('rechercheMembreDuel'),
                controller: controleur,
                textInputAction: TextInputAction.search,
                decoration: InputDecoration(
                  labelText: tr('Nom ou matricule'),
                  hintText: tr('Au moins 3 caractères'),
                  prefixIcon: const Icon(LucideIcons.search),
                ),
                onSubmitted: (_) async {
                  if (controleur.text.trim().length < 3) return;
                  setEtat(() => recherche = true);
                  try {
                    final lignes = await api
                        .chercherMembresParNomOuMatricule(controleur.text);
                    if (ctx.mounted) {
                      setEtat(() {
                        resultats = lignes
                            .where((m) => '${m['id'] ?? ''}' != api.membreId)
                            .toList();
                        recherche = false;
                      });
                    }
                  } catch (_) {
                    if (ctx.mounted) setEtat(() => recherche = false);
                  }
                },
              ),
              const SizedBox(height: 8),
              if (recherche)
                const Padding(
                  padding: EdgeInsets.all(12),
                  child: CircularProgressIndicator(),
                )
              else if (resultats.isEmpty)
                Text(tr('Recherche un membre, puis touche Défier.'))
              else
                Flexible(
                  child: ListView(shrinkWrap: true, children: [
                    for (final membre in resultats)
                      ListTile(
                        title: Text('${membre['nom_complet'] ?? ''}'),
                        subtitle: Text([
                          '${membre['matricule'] ?? ''}',
                          '${membre['etablissement'] ?? ''}',
                        ].where((v) => v.isNotEmpty).join(' · ')),
                        trailing: FilledButton(
                          onPressed: () => Navigator.of(ctx).pop(membre),
                          child: Text(tr('Défier')),
                        ),
                      ),
                  ]),
                ),
            ]),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(ctx).pop(),
              child: Text(tr('Annuler')),
            ),
          ],
        ),
      ),
    );
    if (adversaire == null) return;
    await _agir(() async {
      await api.jeuxCreerDuel(
        adversaireId: '${adversaire['id'] ?? ''}',
        langue: _langue,
      );
      _message(tr('Invitation envoyée. Le membre peut accepter ou refuser.'));
      await _charger();
    });
  }

  Future<void> _creerCodeSecours() => _agir(() async {
        final duel = await api.jeuxCreerDuel(langue: _langue);
        if (!mounted) return;
        final code = '${duel['code'] ?? ''}';
        await showDialog<void>(
          context: context,
          builder: (ctx) => AlertDialog(
            title: Text(tr('Code de secours')),
            content: Text(
                '${tr('Partage ce code à un membre. Il expire dans 48 heures.')}\n\n$code'),
            actions: [
              TextButton(
                  onPressed: () async {
                    await Clipboard.setData(ClipboardData(text: code));
                    if (ctx.mounted) Navigator.of(ctx).pop();
                  },
                  child: Text(tr('Copier le code'))),
              TextButton(
                  onPressed: () => Navigator.of(ctx).pop(),
                  child: Text(tr('Fermer'))),
            ],
          ),
        );
        await _charger();
      });

  Future<void> _rejoindreParCode() async {
    final controleur = TextEditingController();
    final code = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Code de duel')),
        content: TextField(
          controller: controleur,
          textCapitalization: TextCapitalization.characters,
          decoration: InputDecoration(labelText: tr('Code reçu')),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.of(ctx).pop(),
              child: Text(tr('Annuler'))),
          FilledButton(
              onPressed: () => Navigator.of(ctx).pop(controleur.text.trim()),
              child: Text(tr('Rejoindre'))),
        ],
      ),
    );
    if (code == null || code.isEmpty) return;
    await _agir(() async {
      await api.jeuxRejoindreDuel(code);
      await _charger();
    });
  }

  Future<void> _actionDuel(Map<String, dynamic> duel, String choix) async {
    final id = '${duel['id'] ?? ''}';
    if (choix == 'copier') {
      await Clipboard.setData(ClipboardData(text: '${duel['code'] ?? ''}'));
      _message(tr('Code copié.'));
      return;
    }
    await _agir(() async {
      if (choix == 'jouer') {
        final detail = await api.jeuxDuel(id);
        if (!mounted) return;
        await Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => _JoueurQuestionsServeur(
            titre: tr('Duel'),
            session: detail,
            mode: 'duel',
            onTermine: _charger,
          ),
        ));
      } else {
        await api.jeuxDuelAction(id, choix);
      }
      await _charger();
    });
  }

  Widget _sectionDefis() {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      SizedBox(
        width: double.infinity,
        height: 52,
        child: OutlinedButton.icon(
          onPressed: _action ? null : _creerDefiCellule,
          icon: const Icon(LucideIcons.users),
          label: Text(tr('Défier une autre cellule')),
        ),
      ),
      const SizedBox(height: 10),
      Text(
          tr('Cellule contre cellule, une semaine, moyenne par participant, minimum 5 membres, badge seulement.'),
          style: TextStyle(color: CouleursTheme.doux(context))),
      for (final defi in _defis) _carteDefi(defi),
    ]);
  }

  Widget _carteDefi(Map<String, dynamic> defi) {
    final statut = '${defi['statut'] ?? ''}';
    return Card(
      child: ListTile(
        minTileHeight: 64,
        leading: const Icon(LucideIcons.users),
        title: Text(
            '${defi['etablissement_nom'] ?? ''} · ${defi['etablissement_adverse_nom'] ?? ''}'),
        subtitle: Text(
            '${tr('État')} : ${tr(statut)} · ${(defi['resultat'] as Map?)?['cellule']?['participants'] ?? 0} / ${(defi['resultat'] as Map?)?['cellule_adverse']?['participants'] ?? 0} ${tr('participants')}'),
        trailing: PopupMenuButton<String>(
          onSelected: (choix) => _actionDefi(defi, choix),
          itemBuilder: (_) => [
            if (statut == 'invite') ...[
              PopupMenuItem(value: 'accepter', child: Text(tr('Accepter'))),
              PopupMenuItem(value: 'refuser', child: Text(tr('Refuser'))),
            ],
            if (statut == 'en_cours' || statut == 'accepte')
              PopupMenuItem(value: 'participer', child: Text(tr('Participer'))),
          ],
        ),
      ),
    );
  }

  Future<void> _creerDefiCellule() => _agir(() async {
        final etablissements = await api.fetchEtablissements();
        if (!mounted) return;
        final choix = await showDialog<Map<String, dynamic>>(
          context: context,
          builder: (ctx) => SimpleDialog(
            title: Text(tr('Cellule à défier')),
            children: [
              for (final e in etablissements)
                SimpleDialogOption(
                  onPressed: () => Navigator.of(ctx).pop(e),
                  child: Text('${e['nom'] ?? ''}'),
                ),
            ],
          ),
        );
        if (choix == null) return;
        await api.jeuxCreerDefiCellule(
            etablissementAdverseId: '${choix['id']}', langue: _langue);
        await _charger();
      });

  Future<void> _actionDefi(Map<String, dynamic> defi, String choix) async {
    final id = '${defi['id'] ?? ''}';
    await _agir(() async {
      if (choix == 'participer') {
        final detail = await api.jeuxDefiCellule(id);
        if (!mounted) return;
        await Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => _JoueurQuestionsServeur(
            titre: tr('Défi de cellule'),
            session: detail,
            mode: 'defi',
            onTermine: _charger,
          ),
        ));
      } else {
        await api.jeuxDefiCelluleAction(id, choix);
      }
      await _charger();
    });
  }

  Widget _carteAide(Map<String, dynamic> aide) {
    final question =
        (aide['question'] as Map?)?.cast<String, dynamic>() ?? aide;
    final choix = [
      for (final c in (question['choix'] as List? ?? const [])) '$c',
    ];
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text('${question['enonce'] ?? ''}',
              style: const TextStyle(fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          Text(tr('Réponse anonyme, 60 secondes, aucun nom affiché.'),
              style: TextStyle(color: CouleursTheme.doux(context))),
          const SizedBox(height: 10),
          for (var i = 0; i < choix.length; i++)
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: SizedBox(
                width: double.infinity,
                height: 52,
                child: OutlinedButton(
                  onPressed: _action
                      ? null
                      : () => _agir(() async {
                            await api.jeuxAideCelluleRepondre(
                                '${aide['id']}', i);
                            await _charger();
                          }),
                  child: Text(choix[i]),
                ),
              ),
            ),
        ]),
      ),
    );
  }

  Widget _carteClassement() {
    final lignes = (_classement['classement'] as List? ?? const [])
        .whereType<Map>()
        .map((e) => e.cast<String, dynamic>())
        .toList();
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: Text(tr('Apparaître au classement doux')),
            subtitle: Text(tr('Choix libre, jamais obligatoire.')),
            value: _optIn,
            onChanged: (v) => _agir(() async {
              await api.jeuxClassementOptIn(v);
              await _charger();
            }),
          ),
          for (final ligne in lignes.take(10))
            ListTile(
              dense: true,
              leading: const Icon(LucideIcons.medal),
              title: Text('${ligne['nom'] ?? ''}'),
              trailing: Text('${ligne['points'] ?? 0}'),
            ),
          if (lignes.isEmpty)
            Text(tr('Personne au classement pour le moment.'),
                style: TextStyle(color: CouleursTheme.doux(context))),
        ]),
      ),
    );
  }

  Widget _carteMessage(String texte, {String? action, VoidCallback? onAction}) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(texte, style: TextStyle(color: CouleursTheme.encre(context))),
        if (action != null) ...[
          const SizedBox(height: 12),
          SizedBox(
            height: 52,
            child: FilledButton(
              onPressed: _action ? null : onAction,
              style: FilledButton.styleFrom(
                  backgroundColor: Colors.white,
                  foregroundColor: const Color(0xFF0B2A5E),
                  textStyle: const TextStyle(fontWeight: FontWeight.w800)),
              child: Text(action),
            ),
          ),
        ],
      ]),
    );
  }
}

/// Joueur de questions serveur, duel, défi et Paliers.
/// Réponse verrouillée définitive, retour désactivé pendant
/// la question, abandon avec confirmation seulement, verset
/// exact après chaque révélation.
class _JoueurQuestionsServeur extends StatefulWidget {
  const _JoueurQuestionsServeur({
    required this.titre,
    required this.session,
    required this.mode,
    this.onTermine,
  });

  final String titre;
  final Map<String, dynamic> session;
  final String mode;
  final Future<void> Function()? onTermine;

  @override
  State<_JoueurQuestionsServeur> createState() =>
      _JoueurQuestionsServeurState();
}

class _JoueurQuestionsServeurState extends State<_JoueurQuestionsServeur> {
  late List<QuestionJeux> _questions;
  final _reponsesDefi = <Map<String, dynamic>>[];
  Map<String, dynamic>? _prochainePalier;
  var _index = 0;
  int? _choisie;
  int? _selection;
  var _suspense = false;
  RevelationJeux? _revelation;
  var _termine = false;
  var _score = 0;
  var _secondesRestantes = 0;
  Timer? _minuteur;
  DateTime? _debutQuestion;
  var _masquees = <int>{};
  var _jokersUtilises = <String>{};
  String? _indice;
  var _envoi = false;
  var _pauseChrono = false;

  String get _id => '${widget.session['id'] ?? ''}';
  QuestionJeux get _question =>
      _questions[widget.mode == 'paliers' ? 0 : _index];
  int get _totalAffiche => widget.mode == 'paliers' ? 15 : _questions.length;
  int get _limite => 30;

  @override
  void initState() {
    super.initState();
    final brutes = (widget.session['questions'] as List? ?? const [])
        .whereType<Map>()
        .map((e) => QuestionJeux.depuisJson(e.cast<String, dynamic>()))
        .where((q) => q.id.isNotEmpty && q.choix.length >= 2)
        .toList();
    _questions = brutes;
    final questionPalier = widget.session['question'];
    if (_questions.isEmpty && questionPalier is Map) {
      _questions = [
        QuestionJeux.depuisJson(questionPalier.cast<String, dynamic>()),
      ];
    }
    _demarrerMinuteur();
  }

  @override
  void dispose() {
    _minuteur?.cancel();
    super.dispose();
  }

  void _demarrerMinuteur() {
    _minuteur?.cancel();
    _debutQuestion = DateTime.now();
    _secondesRestantes = _limite;
    _minuteur = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted || _choisie != null || _termine || _pauseChrono || _suspense) return;
      setState(() => _secondesRestantes--);
      if (_secondesRestantes <= 0) _repondre(-1);
    });
  }

  Future<void> _validerServeur() async {
    if (_selection == null || _choisie != null || _suspense) return;
    setState(() => _suspense = true);
    await Future<void>.delayed(const Duration(milliseconds: 700));
    if (!mounted) return;
    setState(() => _suspense = false);
    await _repondre(_selection!);
  }
  Future<void> _repondre(int choix) async {
    if (_choisie != null || _termine || _envoi) return;
    _minuteur?.cancel();
    final tempsMs = _debutQuestion == null
        ? _limite * 1000
        : DateTime.now().difference(_debutQuestion!).inMilliseconds;
    setState(() {
      _choisie = choix;
      _envoi = true;
    });
    if (widget.mode == 'defi') {
      _reponsesDefi.add({
        'question_id': _question.id,
        'choix': choix,
        'temps_ms': tempsMs,
      });
      setState(() {
        _revelation = RevelationJeux(
          bonne: false,
          bonneReponse: -1,
          reference: _question.reference,
          explication: '',
          termine: _index + 1 >= _questions.length,
        );
        _envoi = false;
      });
      return;
    }
    try {
      final Map<String, dynamic> reponse;
      if (widget.mode == 'paliers') {
        reponse = await api.jeuxPaliersRepondre(_id,
            questionId: _question.id, choix: choix, tempsMs: tempsMs);
      } else {
        reponse = await api.jeuxDuelRepondre(_id,
            questionId: _question.id, choix: choix, tempsMs: tempsMs);
      }
      if (!mounted) return;
      var revelation = RevelationJeux.depuisJson(reponse);
      final palier = reponse['palier'];
      if (palier is Map) {
        final prochaine = palier['question'];
        _prochainePalier =
            prochaine is Map ? prochaine.cast<String, dynamic>() : null;
        revelation = RevelationJeux(
          bonne: revelation.bonne,
          bonneReponse: revelation.bonneReponse,
          reference: revelation.reference,
          explication: revelation.explication,
          score: revelation.score,
          termine: palier['statut'] != 'en_cours',
        );
      }
      setState(() {
        _revelation = revelation;
        if (revelation.bonne) _score++;
        _envoi = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _envoi = false);
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(
              e is ApiException ? e.message : tr('Réponse non envoyée.'))));
    }
  }

  Future<void> _suivant() async {
    final fini = _revelation?.termine == true ||
        (widget.mode != 'paliers' && _index + 1 >= _questions.length) ||
        (widget.mode == 'paliers' && _revelation?.bonne == false);
    if (fini) {
      if (widget.mode == 'defi') {
        try {
          final resultat =
              await api.jeuxDefiCelluleParticiper(_id, _reponsesDefi);
          _score = (resultat['score'] as num?)?.toInt() ?? 0;
        } catch (e) {
          if (mounted) {
            ScaffoldMessenger.of(context).showSnackBar(SnackBar(
                content: Text(e is ApiException
                    ? e.message
                    : tr('Réponse non envoyée.'))));
          }
        }
      }
      setState(() => _termine = true);
      await widget.onTermine?.call();
      return;
    }
    if (widget.mode == 'paliers' && _prochainePalier != null) {
      setState(() {
        _index++;
        _questions = [QuestionJeux.depuisJson(_prochainePalier!)];
        _index = _score;
        _choisie = null; _selection = null;
        _revelation = null;
        _masquees = <int>{};
        _indice = null;
        _prochainePalier = null;
      });
      _demarrerMinuteur();
      return;
    }
    setState(() {
      _index++;
      _choisie = null;
      _revelation = null;
      _masquees = <int>{};
      _indice = null;
    });
    _demarrerMinuteur();
  }

  Future<void> _joker(String type) async {
    if (_jokersUtilises.contains(type) || _choisie != null) return;
    try {
      final reponse =
          await api.jeuxPaliersJoker(_id, type: type, questionId: _question.id);
      if (!mounted) return;
      setState(() {
        _jokersUtilises = {..._jokersUtilises, type};
        final masquees = (reponse['indices_a_masquer'] as List? ?? const [])
            .map((e) => (e as num).toInt())
            .toSet();
        if (masquees.isNotEmpty) _masquees = masquees;
        final pourcentages = reponse['pourcentages'];
        if (pourcentages is Map) {
          _indice = pourcentages.entries
              .map((e) => '${e.key} : ${e.value} %')
              .join(' · ');
        }
        if (reponse['aide_id'] != null) {
          _indice = tr('Demande envoyée à ta cellule, 60 secondes.');
          _attendreAide('${reponse['aide_id']}');
        }
      });
    } catch (e) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content:
              Text(e is ApiException ? e.message : tr('Joker indisponible.'))));
    }
  }

  Future<void> _attendreAide(String aideId) async {
    for (var i = 0; i < 12; i++) {
      await Future<void>.delayed(const Duration(seconds: 5));
      if (!mounted || _choisie != null) return;
      try {
        final aide = await api.jeuxAideCellule(aideId);
        final pourcentages = aide['pourcentages'];
        if (pourcentages is Map && pourcentages.isNotEmpty) {
          setState(() {
            _indice = pourcentages.entries
                .map((e) => '${e.key} : ${e.value} %')
                .join(' · ');
          });
          return;
        }
        if (aide['statut'] == 'expire') {
          setState(() {
            _jokersUtilises = {..._jokersUtilises}..remove('cellule');
            _indice = tr('Aucune réponse, joker rendu.');
          });
          return;
        }
      } catch (_) {
        return;
      }
    }
  }

  Future<void> _abandonner({bool accueil = false}) async {
    if (mounted) setState(() => _pauseChrono = true);
    final confirme = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Abandonner définitivement ?')),
        content: Text(widget.mode == 'paliers'
            ? tr('Ton niveau de sécurité est gardé.')
            : tr('Cette partie sera comptée comme abandonnée.')),
        actions: [
          TextButton(
              onPressed: () => Navigator.of(ctx).pop(false),
              child: Text(tr('Continuer'))),
          FilledButton(
              onPressed: () => Navigator.of(ctx).pop(true),
              child: Text(tr('Oui, abandonner'))),
        ],
      ),
    );
    if (!mounted) return;
    if (confirme != true) {
      setState(() => _pauseChrono = false);
      return;
    }
    try {
      if (widget.mode == 'paliers') {
        await api.jeuxPaliersAbandonner(_id);
      } else if (widget.mode == 'duel') {
        await api.jeuxDuelAction(_id, 'abandonner');
      }
    } catch (_) {}
    await widget.onTermine?.call();
    if (!mounted) return;
    if (accueil) {
      Navigator.of(context).popUntil((route) => route.isFirst);
    } else {
      Navigator.of(context).pop();
    }
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: _termine || _questions.isEmpty,
      child: Scaffold(
        backgroundColor: const Color(0xFF0B2A5E),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: RetourEcrit(couleur: Colors.white, onRetour: _termine ? () => Navigator.of(context).maybePop() : _abandonner),
          title: Text(widget.titre),
          backgroundColor: const Color(0xFF0B2A5E),
          foregroundColor: Colors.white,
          elevation: 0,
          actions: [
            TextButton(
              onPressed: _termine || _questions.isEmpty
                  ? () => Navigator.of(context)
                      .popUntil((route) => route.isFirst)
                  : () => _abandonner(accueil: true),
              child: Text(tr('Accueil'),
                  style: const TextStyle(color: Colors.white)),
            ),
            if (!_termine && _questions.isNotEmpty)
              TextButton(
                onPressed: _abandonner,
                child: Text(tr('Abandonner'),
                    style: const TextStyle(color: Colors.white)),
              ),
          ],
        ),
        body: _questions.isEmpty
            ? Center(child: Text(tr('Aucune question disponible.')))
            : _termine
                ? _resultat()
                : _vueQuestion(),
      ),
    );
  }

  Widget _vueQuestion() {
    const sombre = true;
    const encre = Colors.white;
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 8, 20, 128),
      children: [
        Row(children: [
          Expanded(
            child: Text(
                '${tr('Question')} ${_index + 1} ${tr('sur')} $_totalAffiche',
                style: TextStyle(fontWeight: FontWeight.w700, color: encre)),
          ),
          Semantics(
            label: '${tr('Temps restant')} $_secondesRestantes',
            child: Text(_choisie != null || _pauseChrono ? tr('Pause') : '$_secondesRestantes s',
                style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: Colors.white)),
          ),
        ]),
        const SizedBox(height: 8),
        LinearProgressIndicator(
          value: _secondesRestantes / 30,
          minHeight: 6,
          backgroundColor: Colors.white24,
          valueColor: const AlwaysStoppedAnimation(Colors.white),
        ),
        if (widget.mode == 'paliers') ...[
          const SizedBox(height: 12),
          _echelle(),
          const SizedBox(height: 12),
          Row(children: [
            _boutonJoker('50/50', 'cinquante'),
            const SizedBox(width: 8),
            _boutonJoker(tr('Aide de la cellule'), 'cellule'),
            const SizedBox(width: 8),
            _boutonJoker(tr('Avis du public'), 'public'),
          ]),
        ],
        if (_indice != null) ...[
          const SizedBox(height: 10),
          Text(_indice!,
              style: TextStyle(
                  fontWeight: FontWeight.w700, color: Colors.white)),
        ],
        const SizedBox(height: 20),
        Container(width: double.infinity, padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 22),
          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(18),
),
          child: Text(_question.enonce, textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: Color(0xFF0B2A5E)))),
        const SizedBox(height: 16),
        for (var i = 0; i < _question.choix.length; i++)
          if (!_masquees.contains(i)) _boutonReponse(i, sombre),
        if (_selection != null && _choisie == null) SizedBox(height: 54, child: FilledButton(
          onPressed: _suspense ? null : _validerServeur,
          style: FilledButton.styleFrom(backgroundColor: Colors.white, foregroundColor: const Color(0xFF0B2A5E), textStyle: const TextStyle(fontWeight: FontWeight.w900)),
          child: Text(_suspense ? tr('Suspense…') : tr('Valider')))),
        if (_envoi) const Center(child: CircularProgressIndicator()),
        if (_revelation != null) ...[
          const SizedBox(height: 8),
          Text(
            widget.mode == 'defi'
                ? tr('Réponse verrouillée.')
                : _revelation!.bonne
                    ? tr('Bonne réponse.')
                    : tr('La bonne réponse est en vert.'),
            style: TextStyle(
                fontWeight: FontWeight.w800,
                color: _revelation!.bonne
                    ? Colors.green.shade300
                    : Colors.red.shade300),
          ),
          const SizedBox(height: 10),
          VersetExactQuiz(
            reference: _revelation!.reference,
            explication: _revelation!.explication,
          ),
          const SizedBox(height: 14),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              onPressed: _suivant,
              style: FilledButton.styleFrom(
                  backgroundColor: Colors.white,
                  foregroundColor: const Color(0xFF0B2A5E),
                  textStyle: const TextStyle(fontWeight: FontWeight.w800)),
              child: Text(tr('Suivant')),
            ),
          ),
        ],
      ],
    );
  }

  Widget _echelle() => Row(children: [
        for (var niveau = 1; niveau <= 15; niveau++)
          Expanded(
            child: Container(
              height: 6,
              margin: const EdgeInsets.symmetric(horizontal: 1.5),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(3),
                color: niveau <= _score
                    ? Colors.white
                    : (niveau == 5 || niveau == 10)
                        ? Colors.white54
                        : Colors.white24,
              ),
            ),
          ),
      ]);

  Widget _boutonJoker(String libelle, String type) {
    final utilise = _jokersUtilises.contains(type);
    return Expanded(
      child: SizedBox(
        height: 52,
        child: OutlinedButton(
          onPressed: utilise || _choisie != null ? null : () => _joker(type),
          style: OutlinedButton.styleFrom(
            foregroundColor: Colors.white,
            side: const BorderSide(color: Colors.white),
            padding: const EdgeInsets.symmetric(horizontal: 4),
          ),
          child: Text(libelle,
              textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 12)),
        ),
      ),
    );
  }

  Widget _boutonReponse(int index, bool sombre) {
    final lettres = ['A', 'B', 'C', 'D'];
    Color? fond;
    Color? bord;
    var texte = sombre ? Colors.white : CouleursTheme.encre(context);
    if (_revelation != null && index == _revelation!.bonneReponse) {
      fond = Colors.green.shade700; bord = Colors.green.shade700; texte = Colors.white;
    } else if (_revelation != null && index == _choisie) {
      fond = Colors.red.shade700; bord = Colors.red.shade700; texte = Colors.white;
    } else if (_selection == index) {
      fond = Colors.white; bord = Colors.white; texte = const Color(0xFF0B2A5E);
    }
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: SizedBox(
        width: double.infinity,
        height: 56,
        child: OutlinedButton(
          onPressed: _choisie != null || _suspense ? null : () => setState(() => _selection = index),
          style: OutlinedButton.styleFrom(
            alignment: Alignment.centerLeft,
            backgroundColor: fond ?? const Color(0xFF0B2A5E),
            side: BorderSide(
                color: bord ?? Colors.white),
            foregroundColor: texte,
            shape:
                RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          ),
          child: Text(
              '${index < lettres.length ? lettres[index] : ''}. ${_question.choix[index]}',
              style: const TextStyle(fontSize: 15)),
        ),
      ),
    );
  }

  Widget _resultat() {
    final niveau =
        widget.mode == 'paliers' ? niveauGardePalier(_score) : _score;
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 32, 20, 128),
      children: [
        Center(
          child: Text('$_score / $_totalAffiche',
              style: TextStyle(
                  fontSize: 30,
                  fontWeight: FontWeight.w900,
                  color: widget.mode == 'paliers'
                      ? Colors.white
                      : CouleursTheme.encre(context))),
        ),
        const SizedBox(height: 12),
        Center(
          child: Text(
            widget.mode == 'paliers'
                ? '${tr('Niveau gardé')} : $niveau · ${pointsConnaissancePalier(niveau)} ${tr('points de connaissance')}'
                : tr('Partie terminée. Le résultat complet est dans la liste.'),
            textAlign: TextAlign.center,
            style: TextStyle(
                color: widget.mode == 'paliers'
                    ? Colors.white70
                    : CouleursTheme.doux(context)),
          ),
        ),
        const SizedBox(height: 24),
        Row(children: [
          Expanded(
            child: OutlinedButton(
              onPressed: () => Navigator.of(context).pop(),
              style: OutlinedButton.styleFrom(
                foregroundColor: Colors.white,
                side: const BorderSide(color: Colors.white),
                minimumSize: const Size(0, 52),
              ),
              child: Text(tr('Retour aux Jeux')),
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: OutlinedButton(
              onPressed: () => Navigator.of(context)
                  .popUntil((route) => route.isFirst),
              style: OutlinedButton.styleFrom(
                foregroundColor: Colors.white,
                side: const BorderSide(color: Colors.white),
                minimumSize: const Size(0, 52),
              ),
              child: Text(tr('Accueil')),
            ),
          ),
        ]),
        const SizedBox(height: 12),
        SizedBox(
          height: 52,
          child: FilledButton(
            onPressed: () => Navigator.of(context).pop(),
            style: FilledButton.styleFrom(
                backgroundColor: Colors.white,
                foregroundColor: const Color(0xFF0B2A5E),
                textStyle: const TextStyle(fontWeight: FontWeight.w800)),
            child: Text(tr('Terminer')),
          ),
        ),
      ],
    );
  }
}
