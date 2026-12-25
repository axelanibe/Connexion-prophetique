// Matchs entre membres, format « Qui veut gagner des millions » adapté.
// Défi, acceptation, mêmes 10 questions pour les deux joueurs, échelle
// de 10 niveaux, paliers sûrs 3 et 7. Pas d'argent, points et classement.
import 'dart:math' show Random;

import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../models.dart';
import '../services.dart';
import '../ux_global.dart';
import 'lecteur_quiz.dart';
import 'palette.dart';
import 'regles_match.dart';
import 'smart.dart' show RetourEcrit;

/// Questions d'un match, depuis les indices de la banque locale.
/// La banque est dans le même ordre en français et en anglais.
Quiz quizMatch(List<int> indices, String langue) {
  final banque =
      langue == 'en' ? QuizService.seedQuizzesEn : QuizService.seedQuizzesFr;
  final questions = banque.expand((q) => q.questions).toList();
  return Quiz(
    id: 'match-$langue',
    character: '',
    questions: List.unmodifiable([
      for (final i in indices)
        if (i >= 0 && i < questions.length) questions[i],
    ]),
  );
}

/// 10 indices distincts de la banque, pour un nouveau défi.
List<int> indicesMatchNouveau() {
  final tous = List.generate(80, (i) => i)..shuffle(Random());
  return tous.take(10).toList();
}

/// Liste de mes matchs, avec un bouton pour défier un membre.
class PageMatchs extends StatefulWidget {
  const PageMatchs({super.key});

  @override
  State<PageMatchs> createState() => _PageMatchsState();
}

class _PageMatchsState extends State<PageMatchs> {
  var _chargement = true;
  String? _erreur;
  var _matchs = <Map<String, dynamic>>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (mounted)
      setState(() {
        _chargement = true;
        _erreur = null;
      });
    try {
      final matchs = await api.fetchMatchs();
      if (mounted)
        setState(() {
          _matchs = matchs;
          _chargement = false;
        });
    } catch (e) {
      if (mounted) {
        setState(() {
          _erreur = e is ApiException
              ? e.message
              : 'Chargement impossible pour le moment.';
          _chargement = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final aRepondre = _matchs
        .where((m) => m['statut'] == 'en_attente' && m['mon_role'] == 'defie')
        .toList();
    final enCours = _matchs
        .where((m) => m['statut'] == 'accepte' || m['statut'] == 'en_cours')
        .toList();
    final termines = _matchs
        .where((m) => m['statut'] == 'termine' || m['statut'] == 'refuse')
        .toList();
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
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
        title: Text(tr('Matchs')),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, encre du thème, bleu nuit en clair.
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 0,
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton.icon(
              onPressed: () async {
                await Navigator.of(context).push(MaterialPageRoute(
                  builder: (_) => const PageNouveauMatch(),
                ));
                _charger();
              },
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.bleuNuit,
                foregroundColor: Colors.white,
              ),
              icon: const Icon(Icons.sports_esports_outlined),
              label: Text(tr('Nouveau match')),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tr('Défie un membre, 10 questions, 10 niveaux.'),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 16),
          if (_chargement)
            const Center(
              child: Padding(
                padding: EdgeInsets.all(28),
                child: CircularProgressIndicator(),
              ),
            ),
          if (_erreur != null) ...[
            Text(_erreur!, style: const TextStyle(color: Colors.red)),
            TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
          ],
          if (!_chargement && _erreur == null) ...[
            if (aRepondre.isNotEmpty) ...[
              _titreSection(tr('À répondre')),
              for (final m in aRepondre) _carteMatch(m),
            ],
            if (enCours.isNotEmpty) ...[
              _titreSection(tr('En cours')),
              for (final m in enCours) _carteMatch(m),
            ],
            if (termines.isNotEmpty) ...[
              _titreSection(tr('Terminés')),
              for (final m in termines) _carteMatch(m),
            ],
            if (_matchs.isEmpty)
              Card(
                elevation: 0,
                color: CouleursTheme.carte(context),
                child: ListTile(
                  title: Text(tr('Aucun match pour le moment.')),
                ),
              ),
          ],
        ],
      ),
    );
  }

  Widget _titreSection(String titre) {
    return Padding(
      padding: const EdgeInsets.only(top: 12, bottom: 8),
      child: Text(
        titre,
        style: TextStyle(
          fontSize: 16,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      ),
    );
  }

  Widget _carteMatch(Map<String, dynamic> match) {
    final statut = _libelleStatut(match);
    final adversaire = match['adversaire_nom']?.toString() ?? '';
    final matricule = match['adversaire_matricule']?.toString() ?? '';
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      margin: const EdgeInsets.only(bottom: 10),
      child: ListTile(
        title: Text(
          adversaire.isEmpty ? tr('Match') : adversaire,
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
        subtitle: Text(
          [if (matricule.isNotEmpty) matricule, statut].join(' · '),
        ),
        trailing: const Icon(Icons.chevron_right),
        onTap: () async {
          await Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => PageDetailMatch(matchId: match['id'].toString()),
          ));
          _charger();
        },
      ),
    );
  }

  String _libelleStatut(Map<String, dynamic> match) {
    return switch (match['statut']) {
      'en_attente' => tr('En attente'),
      'accepte' => tr('Accepté'),
      'en_cours' => tr('En cours'),
      'termine' => tr('Terminé'),
      'refuse' => tr('Refusé'),
      _ => match['statut']?.toString() ?? '',
    };
  }
}

/// Nouveau défi : recherche d'un membre réel, par nom ou matricule.
class PageNouveauMatch extends StatefulWidget {
  const PageNouveauMatch({super.key});

  @override
  State<PageNouveauMatch> createState() => _PageNouveauMatchState();
}

class _PageNouveauMatchState extends State<PageNouveauMatch> {
  final _recherche = TextEditingController();
  var _resultats = <Map<String, dynamic>>[];
  var _rechercheEnCours = false;
  var _envoi = false;

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _chercher(String texte) async {
    final q = texte.trim();
    if (q.isEmpty) {
      if (mounted) setState(() => _resultats = []);
      return;
    }
    setState(() => _rechercheEnCours = true);
    try {
      final resultats = await api.fetchMembresMessagerie(q: q);
      final moi = api.membreId;
      if (mounted) {
        setState(() {
          _resultats =
              resultats.where((m) => m['id']?.toString() != moi).toList();
          _rechercheEnCours = false;
        });
      }
    } catch (_) {
      if (mounted) setState(() => _rechercheEnCours = false);
    }
  }

  Future<void> _defier(Map<String, dynamic> membre) async {
    final nom = membre['nom_complet']?.toString() ?? '';
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(tr('Défier ce membre ?')),
        content: Text(nom),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext, false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(dialogContext, true),
            child: Text(tr('Défier')),
          ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    setState(() => _envoi = true);
    try {
      await api.creerMatch(
        defieId: membre['id'].toString(),
        langue: currentLang,
        indices: indicesMatchNouveau(),
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Défi envoyé.'))),
      );
      Navigator.of(context).pop();
    } catch (e) {
      if (!mounted) return;
      setState(() => _envoi = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(e is ApiException
              ? e.message
              : tr('Envoi impossible pour le moment.')),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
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
        title: Text(tr('Nouveau match')),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, encre du thème, bleu nuit en clair.
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 0,
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          TextField(
            controller: _recherche,
            onChanged: _chercher,
            decoration: InputDecoration(
              hintText: tr('Nom ou matricule du membre…'),
              prefixIcon: const Icon(Icons.search),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tr('Le membre défié accepte avant que le match commence.'),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 12),
          if (_rechercheEnCours)
            const Center(
              child: Padding(
                padding: EdgeInsets.all(20),
                child: CircularProgressIndicator(),
              ),
            ),
          if (!_rechercheEnCours &&
              _recherche.text.trim().isNotEmpty &&
              _resultats.isEmpty)
            Card(
              elevation: 0,
              color: CouleursTheme.carte(context),
              child: ListTile(
                title: Text(tr('Aucun membre trouvé.')),
              ),
            ),
          for (final membre in _resultats)
            Card(
              elevation: 0,
              color: CouleursTheme.carte(context),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(14),
                side: BorderSide(color: CouleursTheme.ligne(context)),
              ),
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                title: Text(
                  membre['nom_complet']?.toString() ?? '',
                  style: const TextStyle(fontWeight: FontWeight.w700),
                ),
                subtitle: Text(
                  [
                    if ((membre['matricule'] ?? '').toString().isNotEmpty)
                      membre['matricule'].toString(),
                    if ((membre['etablissement'] ?? '').toString().isNotEmpty)
                      membre['etablissement'].toString(),
                  ].join(' · '),
                  // Lot 7, diagnostic 10 déc. 2026 : sous-titre
                  // long sans isThreeLine, coupé avec un nom
                  // d'établissement long. Deux lignes au maximum.
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                ),
                trailing: _envoi
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(strokeWidth: 2),
                      )
                    : const Icon(Icons.chevron_right),
                onTap: _envoi ? null : () => _defier(membre),
              ),
            ),
        ],
      ),
    );
  }
}

/// Détail d'un match : joueurs, niveaux, gagnant, et le jeu.
class PageDetailMatch extends StatefulWidget {
  const PageDetailMatch({super.key, required this.matchId});
  final String matchId;

  @override
  State<PageDetailMatch> createState() => _PageDetailMatchState();
}

class _PageDetailMatchState extends State<PageDetailMatch> {
  var _chargement = true;
  var _action = false;
  String? _erreur;
  Map<String, dynamic> _match = {};

  bool get _jeSuisDefiant => _match['defiant_id']?.toString() == api.membreId;
  bool get _jaiJoue => _jeSuisDefiant
      ? _match['niveau_defiant'] != null
      : _match['niveau_defie'] != null;
  bool get _adversaireAJoue => _jeSuisDefiant
      ? _match['niveau_defie'] != null
      : _match['niveau_defiant'] != null;

  String get _monNom =>
      (_jeSuisDefiant ? _match['defiant_nom'] : _match['defie_nom'])
          ?.toString() ??
      '';
  String get _nomAdversaire =>
      (_jeSuisDefiant ? _match['defie_nom'] : _match['defiant_nom'])
          ?.toString() ??
      '';

  int? get _monNiveau => _jeSuisDefiant
      ? (_match['niveau_defiant'] as num?)?.toInt()
      : (_match['niveau_defie'] as num?)?.toInt();
  int? get _monScore => _jeSuisDefiant
      ? (_match['score_defiant'] as num?)?.toInt()
      : (_match['score_defie'] as num?)?.toInt();
  int? get _niveauAdversaire => _jeSuisDefiant
      ? (_match['niveau_defie'] as num?)?.toInt()
      : (_match['niveau_defiant'] as num?)?.toInt();
  int? get _scoreAdversaire => _jeSuisDefiant
      ? (_match['score_defie'] as num?)?.toInt()
      : (_match['score_defiant'] as num?)?.toInt();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (mounted)
      setState(() {
        _chargement = true;
        _erreur = null;
      });
    try {
      final match = await api.fetchMatch(widget.matchId);
      if (mounted)
        setState(() {
          _match = match;
          _chargement = false;
        });
    } catch (e) {
      if (mounted) {
        setState(() {
          _erreur = e is ApiException
              ? e.message
              : 'Chargement impossible pour le moment.';
          _chargement = false;
        });
      }
    }
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(texte)));
  }

  Future<void> _repondre(bool accepter) async {
    setState(() => _action = true);
    try {
      if (accepter) {
        await api.accepterMatch(widget.matchId);
        _message(tr('Match accepté.'));
      } else {
        await api.refuserMatch(widget.matchId);
        _message(tr('Match refusé.'));
      }
      await _charger();
    } catch (e) {
      _message(
          e is ApiException ? e.message : tr('Impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _jouer() async {
    final indices = (_match['questions'] as List?)
            ?.map((v) => (v as num).toInt())
            .toList() ??
        <int>[];
    final langue = _match['langue']?.toString() ?? currentLang;
    final quiz = quizMatch(indices, langue);
    if (quiz.questions.isEmpty) {
      _message(tr('Questions indisponibles pour le moment.'));
      return;
    }
    await Navigator.of(context).push(MaterialPageRoute(
      builder: (_) => LecteurQuiz(
        quiz: quiz,
        titre: tr('Match'),
        estMatch: true,
        boutonFin: tr('Retour aux matchs'),
        onFin: () => Navigator.of(context).pop(),
        onTermine: (score, total, niveau) async {
          try {
            await api.soumettreResultatMatch(
              widget.matchId,
              niveau: niveau,
              score: score,
            );
          } catch (e) {
            _message(
                e is ApiException ? e.message : tr('Résultat non enregistré.'));
          }
          await _charger();
        },
      ),
    ));
    await _charger();
  }

  @override
  Widget build(BuildContext context) {
    final statut = _match['statut']?.toString() ?? '';
    final termine = statut == 'termine';
    final gagnant = _match['gagnant_id']?.toString();
    final jeGagne = termine && gagnant == api.membreId;
    final egalite = termine && gagnant == null;
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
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
        title: Text(tr('Match')),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, encre du thème, bleu nuit en clair.
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 0,
      ),
      body: ListView(
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
        children: [
          if (_chargement)
            const Center(
              child: Padding(
                padding: EdgeInsets.all(28),
                child: CircularProgressIndicator(),
              ),
            ),
          if (_erreur != null) ...[
            Text(_erreur!, style: const TextStyle(color: Colors.red)),
            TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
          ],
          if (!_chargement && _erreur == null) ...[
            _ligneJoueur(_monNom, tr('Vous'), _monNiveau, _monScore),
            const SizedBox(height: 8),
            _ligneJoueur(
              _nomAdversaire,
              tr('Adversaire'),
              _niveauAdversaire,
              _scoreAdversaire,
            ),
            const SizedBox(height: 16),
            if (termine) ...[
              Card(
                elevation: 0,
                color: PaletteNouvelle.bleuNuit,
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(
                    egalite
                        ? tr('Égalité.')
                        : jeGagne
                            ? tr('Vous avez gagné.')
                            : tr('Votre adversaire a gagné.'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 17,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
              ),
            ] else if (statut == 'refuse') ...[
              Text(tr('Match refusé.')),
            ] else if (statut == 'en_attente') ...[
              if (!_jeSuisDefiant) ...[
                Text(tr('Ce membre te défie. Accepte avant de jouer.')),
                const SizedBox(height: 12),
                Row(children: [
                  Expanded(
                    child: SizedBox(
                      height: 52,
                      child: FilledButton(
                        onPressed: _action ? null : () => _repondre(true),
                        style: FilledButton.styleFrom(
                          backgroundColor: PaletteNouvelle.bleuNuit,
                          foregroundColor: Colors.white,
                        ),
                        child: Text(tr('Accepter')),
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: SizedBox(
                      height: 52,
                      child: OutlinedButton(
                        onPressed: _action ? null : () => _repondre(false),
                        child: Text(tr('Refuser')),
                      ),
                    ),
                  ),
                ]),
              ] else
                Text(
                  '${tr('En attente de')} $_nomAdversaire.',
                ),
            ] else ...[
              if (_jaiJoue) ...[
                if (_adversaireAJoue)
                  Text(tr('Résultats enregistrés des deux côtés.'))
                else
                  Text('${tr('En attente de')} $_nomAdversaire.'),
              ] else ...[
                Text(tr('10 questions, 10 niveaux, 3 aides.')),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  height: 52,
                  child: FilledButton.icon(
                    onPressed: _jouer,
                    style: FilledButton.styleFrom(
                      backgroundColor: PaletteNouvelle.bleuNuit,
                      foregroundColor: Colors.white,
                    ),
                    icon: const Icon(Icons.play_arrow_rounded),
                    label: Text(tr('Jouer mon match')),
                  ),
                ),
              ],
            ],
          ],
        ],
      ),
    );
  }

  Widget _ligneJoueur(
    String nom,
    String role,
    int? niveau,
    int? score,
  ) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        title: Text(
          nom.isEmpty ? role : nom,
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
        subtitle: Text(role),
        trailing: niveau == null
            ? Text(tr('Pas encore joué'))
            : Text(
                '${tr('Niveau')} $niveau · $score / $niveauxMatch',
                style: const TextStyle(fontWeight: FontWeight.w700),
              ),
      ),
    );
  }
}
