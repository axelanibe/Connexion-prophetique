// Lecteur de quiz : une question par écran, 4 réponses, retour
// visuel vert et rouge, verset exact mot pour mot après chaque
// réponse, bouton Suivant, puis écran de résultat avec score.
// Réponse verrouillée, aucun retour arrière pendant la
// question, abandon par le bouton Abandonner seulement.
// Maquette Jeux et Compétitions, 6 déc. 2026. En match, échelle
// de 10 niveaux avec paliers sûrs 3 et 7, et trois aides, chacune
// une fois : 50:50, Passer, Référence.
import 'dart:async';
import 'dart:math' show Random;

import 'package:flutter/material.dart';

import '../i18n.dart';
import '../models.dart';
import '../ux_global.dart';
import 'regles_match.dart';
import 'verset_exact_quiz.dart';
import 'smart.dart' show RetourEcrit;

/// Lecteur autonome : l'état du jeu vit ici, pas dans la page.
/// [onTermine] est appelé une seule fois, à l'arrivée sur le résultat.
class LecteurQuiz extends StatefulWidget {
  const LecteurQuiz({
    super.key,
    required this.quiz,
    required this.titre,
    this.estMatch = false,
    this.onTermine,
    this.boutonFin,
    this.onFin,
    this.fournisseurVerset,
  });

  final Quiz quiz;
  final String titre;

  /// Match : échelle de niveaux et aides. Sinon, quiz simple.
  final bool estMatch;

  /// Score, total, niveau final. Niveau égal au score hors match.
  final void Function(int score, int total, int niveau)? onTermine;

  /// Libellé du bouton de fin, par exemple « Rejouer demain ».
  final String? boutonFin;
  final VoidCallback? onFin;

  /// Fournisseur du verset exact, injectable pour les tests.
  /// Par défaut, la Bible embarquée.
  final FournisseurVersetQuiz? fournisseurVerset;

  @override
  State<LecteurQuiz> createState() => _LecteurQuizState();
}

class _LecteurQuizState extends State<LecteurQuiz> {
  var _index = 0;
  var _score = 0;
  int? _choisie;
  int? _selection;
  var _suspense = false;
  var _tempsEcoule = false;
  var _secondes = 30;
  Timer? _minuteur;
  var _termine = false;
  var _echoue = false;
  var _pauseChrono = false;

  /// Aides du match, une fois chacune.
  var _cinquanteUtilisee = false;
  var _passerUtilisee = false;
  var _referenceUtilisee = false;
  var _masquees = <int>{};
  var _referenceVisible = false;

  QuizQuestion get _question => widget.quiz.questions[_index];
  int get _total => widget.quiz.questions.length;

  int get _niveau {
    if (!widget.estMatch) return _score;
    return niveauFinalMatch(bonnesReponses: _score, echoue: _echoue);
  }

  @override
  void initState() { super.initState(); _demarrerChrono(); }
  @override
  void dispose() { _minuteur?.cancel(); super.dispose(); }
  void _demarrerChrono() {
    _minuteur?.cancel(); _secondes = 30;
    _minuteur = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted || _choisie != null || _suspense || _termine || _pauseChrono) return;
      setState(() => _secondes--);
      if (_secondes <= 0) { _minuteur?.cancel(); setState(() { _tempsEcoule = true; _choisie = -1; if (widget.estMatch) _echoue = true; }); }
    });
  }
  Future<void> _valider() async {
    if (_selection == null || _choisie != null || _suspense) return;
    setState(() => _suspense = true);
    await Future<void>.delayed(const Duration(milliseconds: 700));
    if (!mounted) return;
    setState(() => _suspense = false);
    _repondre(_selection!);
  }
  /// Réponse définitive : verrouillée dès le choix, aucune
  /// avance automatique. Le verset exact se révèle, puis le
  /// bouton Suivant fait avancer.
  void _repondre(int index) {
    if (_choisie != null || _termine) return;
    _minuteur?.cancel();
    final bonne = index == _question.correctIndex;
    setState(() {
      _choisie = index;
      if (bonne) _score++;
      if (!bonne && widget.estMatch) _echoue = true;
    });
  }

  void _suivant() {
    if (_choisie == null || _termine) return;
    if (_echoue || _index + 1 >= _total) {
      setState(() => _termine = true);
      widget.onTermine?.call(_score, _total, _niveau);
    } else {
      setState(() {
        _index++;
        _choisie = null; _selection = null; _tempsEcoule = false;
        _masquees = <int>{};
        _referenceVisible = false;
      });
      _demarrerChrono();
    }
  }

  /// Abandon seulement par ce bouton, avec confirmation.
  Future<void> _confirmerAbandon({bool accueil = false}) async {
    if (mounted) setState(() => _pauseChrono = true);
    final abandonner = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(tr('Abandonner le quiz ?')),
        content: Text(tr('La partie en cours sera perdue.')),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: Text(tr('Annuler')),
          ),
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: Text(tr('Abandonner')),
          ),
        ],
      ),
    );
    if (!mounted) return;
    if (abandonner == true) {
      if (accueil) {
        Navigator.of(context).popUntil((route) => route.isFirst);
      } else {
        Navigator.of(context).pop();
      }
    } else {
      setState(() => _pauseChrono = false);
    }
  }

  void _utiliserCinquante() {
    if (_cinquanteUtilisee || _choisie != null || _termine) return;
    setState(() {
      _cinquanteUtilisee = true;
      _masquees = indicesCinquanteCinquante(
        _question.correctIndex,
        _question.choices.length,
        Random(),
      ).toSet();
    });
  }

  void _utiliserPasser() {
    if (_passerUtilisee || _choisie != null || _termine) return;
    setState(() => _passerUtilisee = true);
    if (_index + 1 >= _total) {
      setState(() => _termine = true);
      widget.onTermine?.call(_score, _total, _niveau);
    } else {
      setState(() {
        _index++; _selection = null; _tempsEcoule = false;
        _masquees = <int>{};
        _referenceVisible = false;
      });
      _demarrerChrono();
    }
  }

  void _utiliserReference() {
    if (_referenceUtilisee || _termine) return;
    setState(() {
      _referenceUtilisee = true;
      _referenceVisible = true;
    });
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      // Aucun retour arrière pendant la question. Le résultat
      // seul laisse repartir normalement.
      canPop: _termine,
      child: Scaffold(
        backgroundColor: const Color(0xFF0B2A5E),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: RetourEcrit(couleur: Colors.white, onRetour: _termine ? () => Navigator.of(context).maybePop() : _confirmerAbandon),
          title: Text(widget.titre),
          // Titre blanc du thème global sur fond blanc : illisible.
          // Style explicite, encre du thème, bleu nuit en clair.
          titleTextStyle:
              Ux.title(size: 18, color: Colors.white),
          backgroundColor: const Color(0xFF0B2A5E),
          foregroundColor: Colors.white,
          elevation: 0,
          actions: [
            TextButton(
              onPressed: _termine
                  ? () => Navigator.of(context)
                      .popUntil((route) => route.isFirst)
                  : () => _confirmerAbandon(accueil: true),
              style: TextButton.styleFrom(
                foregroundColor: Colors.white,
                minimumSize: const Size(48, 48),
              ),
              child: Text(tr('Accueil'),
                  style: const TextStyle(fontSize: 13)),
            ),
            if (!_termine)
              TextButton(
                onPressed: _confirmerAbandon,
                style: TextButton.styleFrom(
                  foregroundColor: Colors.white,
                  minimumSize: const Size(48, 48),
                ),
                child: Text(tr('Abandonner'),
                    style: const TextStyle(fontSize: 13)),
              ),
          ],
        ),
        body: _termine ? _resultat() : _questionVue(),
      ),
    );
  }

  Widget _questionVue() {
    final question = _question;
    const bleu = Color(0xFF0B2A5E);
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 8, 20, 128),
      children: [
        Row(children: [
          Expanded(child: Text('${tr('Question')} ${_index + 1} ${tr('sur')} $_total',
              style: const TextStyle(fontWeight: FontWeight.w700, color: Colors.white))),
          Semantics(label: '${tr('Temps restant')} $_secondes',
            child: Text(_choisie != null || _pauseChrono ? tr('Pause') : '$_secondes s',
                style: const TextStyle(fontWeight: FontWeight.w900, color: Colors.white, fontSize: 18))),
        ]),
        const SizedBox(height: 8),
        ClipRRect(borderRadius: BorderRadius.circular(4),
          child: LinearProgressIndicator(value: _secondes / 30, minHeight: 6,
              backgroundColor: Colors.white24, valueColor: const AlwaysStoppedAnimation(Colors.white))),
        const SizedBox(height: 12),
        _echelle(),
        const SizedBox(height: 12),
        _aides(),
        if (_referenceVisible && question.verseReference.isNotEmpty) ...[
          Text(question.verseReference, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
          const SizedBox(height: 10),
        ],
        Container(
          width: double.infinity,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 22),
          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(18),
),
          child: Text(question.question, textAlign: TextAlign.center,
              style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: bleu)),
        ),
        const SizedBox(height: 16),
        for (var i = 0; i < question.choices.length; i++)
          if (!_masquees.contains(i)) _boutonReponse(question, i),
        if (_selection != null && _choisie == null) ...[
          const SizedBox(height: 8),
          SizedBox(height: 54, child: FilledButton(
            key: const ValueKey('validerQuiz'),
            onPressed: _suspense ? null : _valider,
            style: FilledButton.styleFrom(backgroundColor: Colors.white, foregroundColor: bleu,
                textStyle: const TextStyle(fontWeight: FontWeight.w900)),
            child: Text(_suspense ? tr('Suspense…') : tr('Valider')),
          )),
        ],
        if (_choisie != null) ...[
          const SizedBox(height: 12),
          Text(_tempsEcoule ? tr('Temps écoulé.') : _choisie == question.correctIndex ? tr('Bonne réponse.') : tr('La bonne réponse est en vert.'),
              style: TextStyle(fontWeight: FontWeight.w800,
                  color: !_tempsEcoule && _choisie == question.correctIndex ? Colors.green.shade300 : Colors.red.shade300)),
          const SizedBox(height: 12),
          VersetExactQuiz(reference: question.verseReference, explication: question.explanation, fournisseur: widget.fournisseurVerset),
          const SizedBox(height: 16),
          SizedBox(height: 54, child: FilledButton(
            key: const ValueKey('suivantQuiz'), onPressed: _suivant,
            style: FilledButton.styleFrom(backgroundColor: Colors.white, foregroundColor: bleu,
                textStyle: const TextStyle(fontWeight: FontWeight.w900)),
            child: Text(_echoue || _index + 1 >= _total ? tr('Voir le résultat') : tr('Suivant')),
          )),
        ],
      ],
    );
  }

  Widget _echelle() {
    final total = widget.estMatch ? niveauxMatch : _total;
    return Row(children: [
      for (var niveau = 1; niveau <= total; niveau++)
        Expanded(child: Container(height: 6, margin: const EdgeInsets.symmetric(horizontal: 1.5),
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(3),
            color: niveau <= _score ? Colors.white : (niveau == 5 || niveau == 10) ? Colors.white70 : Colors.white24))),
    ]);
  }

  Widget _aides() {
    Widget aide(String libelle, bool utilisee, VoidCallback action) => Expanded(
      child: OutlinedButton(onPressed: utilisee || _choisie != null ? null : action,
        style: OutlinedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 12),
          side: const BorderSide(color: Colors.white), foregroundColor: Colors.white,
          disabledForegroundColor: Colors.white38),
        child: Text(libelle, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w800))));
    return Padding(padding: const EdgeInsets.only(bottom: 12), child: Row(children: [
      aide('50:50', _cinquanteUtilisee, _utiliserCinquante), const SizedBox(width: 8),
      aide(tr('Public'), _passerUtilisee, _utiliserPasser), const SizedBox(width: 8),
      aide(tr('Indice'), _referenceUtilisee, _utiliserReference),
    ]));
  }

  Widget _boutonReponse(QuizQuestion question, int index) {
    final lettres = ['A', 'B', 'C', 'D'];
    const bleu = Color(0xFF0B2A5E);
    var fond = bleu; var bord = Colors.white; var texte = Colors.white;
    if (_choisie != null && index == question.correctIndex) {
      fond = Colors.green.shade700; bord = Colors.green.shade700;
    } else if (_choisie != null && index == _choisie) {
      fond = Colors.red.shade700; bord = Colors.red.shade700;
    } else if (_selection == index) {
      fond = Colors.white; texte = bleu;
    }
    return Padding(padding: const EdgeInsets.only(bottom: 10),
      child: Semantics(button: true, selected: _selection == index, label: question.choices[index],
        child: SizedBox(width: double.infinity, child: OutlinedButton(
          onPressed: _choisie != null || _suspense ? null : () => setState(() => _selection = index),
          style: OutlinedButton.styleFrom(alignment: Alignment.centerLeft,
            minimumSize: const Size(double.infinity, 56),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
            backgroundColor: fond, side: BorderSide(color: bord), foregroundColor: texte,
            disabledForegroundColor: texte,
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14))),
          child: Row(children: [
            CircleAvatar(radius: 16, backgroundColor: Colors.transparent,
              child: Text(index < lettres.length ? lettres[index] : '',
                  style: TextStyle(color: texte, fontWeight: FontWeight.w900))),
            const SizedBox(width: 8),
            Expanded(child: Text(question.choices[index], style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w700))),
            if (_choisie != null && index == question.correctIndex) const Icon(Icons.check, color: Colors.white),
            if (_choisie != null && index == _choisie && index != question.correctIndex) const Icon(Icons.close, color: Colors.white),
          ]),
        ))));
  }

  Widget _resultat() {
    // Seuils en proportion, pas en nombre absolu : un quiz à thème
    // de 3 questions donne aussi Excellent à 3 sur 3. Pour 10
    // questions, 80 % et 50 % redonnent 8 et 5, comme la maquette.
    final ratio = _total == 0 ? 0.0 : _score / _total;
    final message = ratio >= 0.8
        ? tr('Excellent !')
        : ratio >= 0.5
            ? tr('Bien joué !')
            : tr('Bon début !');
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 32, 20, 128),
      children: [
        Center(
          child: SizedBox(
            width: 140,
            height: 140,
            child: Stack(alignment: Alignment.center, children: [
              SizedBox(
                width: 140,
                height: 140,
                child: CircularProgressIndicator(
                  value: _total == 0 ? 0 : _score / _total,
                  strokeWidth: 10,
                  backgroundColor: Colors.white24,
                  valueColor: const AlwaysStoppedAnimation(Colors.white),
                ),
              ),
              Text(
                '$_score / $_total',
                style: TextStyle(
                  fontSize: 26,
                  fontWeight: FontWeight.w800,
                  color: Colors.white,
                ),
              ),
            ]),
          ),
        ),
        const SizedBox(height: 20),
        Center(
          child: Text(
            message,
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w800,
              color: Colors.white,
            ),
          ),
        ),
        if (widget.estMatch) ...[
          const SizedBox(height: 8),
          Center(
            child: Text(
              '${tr('Niveau atteint')} : $_niveau ${tr('sur')} $niveauxMatch',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: Colors.white,
              ),
            ),
          ),
        ],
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
        if (widget.boutonFin != null)
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              onPressed: widget.onFin,
              style: FilledButton.styleFrom(
                backgroundColor: Colors.white,
                foregroundColor: const Color(0xFF0B2A5E),
              ),
              child: Text(widget.boutonFin!),
            ),
          ),
      ],
    );
  }
}
