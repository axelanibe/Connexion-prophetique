// Lecteur de quiz : une question par écran, 4 réponses, retour
// visuel vert et rouge, verset exact mot pour mot après chaque
// réponse, bouton Suivant, puis écran de résultat avec score.
// Réponse verrouillée, aucun retour arrière pendant la
// question, abandon par le bouton Abandonner seulement.
// Maquette Jeux et Compétitions, 6 déc. 2026. En match, échelle
// de 10 niveaux avec paliers sûrs 3 et 7, et trois aides, chacune
// une fois : 50:50, Passer, Référence.
import 'dart:math' show Random;

import 'package:flutter/material.dart';

import '../i18n.dart';
import '../models.dart';
import '../ux_global.dart';
import 'palette.dart';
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
  var _termine = false;
  var _echoue = false;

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

  /// Réponse définitive : verrouillée dès le choix, aucune
  /// avance automatique. Le verset exact se révèle, puis le
  /// bouton Suivant fait avancer.
  void _repondre(int index) {
    if (_choisie != null || _termine) return;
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
        _choisie = null;
        _masquees = <int>{};
        _referenceVisible = false;
      });
    }
  }

  /// Abandon seulement par ce bouton, avec confirmation.
  Future<void> _confirmerAbandon() async {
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
    if (abandonner == true && mounted) Navigator.of(context).pop();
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
        _index++;
        _masquees = <int>{};
        _referenceVisible = false;
      });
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
        backgroundColor: CouleursTheme.fond(context),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(widget.titre),
          // Titre blanc du thème global sur fond blanc : illisible.
          // Style explicite, encre du thème, bleu nuit en clair.
          titleTextStyle:
              Ux.title(size: 18, color: CouleursTheme.encre(context)),
          backgroundColor: CouleursTheme.fond(context),
          foregroundColor: CouleursTheme.encre(context),
          elevation: 0,
          actions: [
            if (!_termine)
              TextButton(
                onPressed: _confirmerAbandon,
                style: TextButton.styleFrom(
                  foregroundColor: CouleursTheme.doux(context),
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
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 8, 20, 24),
      children: [
        Row(children: [
          Expanded(
            child: Text(
              '${tr('Question')} ${_index + 1} ${tr('sur')} $_total',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
          if (widget.estMatch)
            Text(
              '${tr('Niveau')} $_score ${tr('sur')} $niveauxMatch',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.orTexte(context),
              ),
            ),
        ]),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(4),
          child: LinearProgressIndicator(
            value: (_index + 1) / _total,
            minHeight: 6,
            backgroundColor: CouleursTheme.ligne(context),
            valueColor: const AlwaysStoppedAnimation(PaletteNouvelle.or),
          ),
        ),
        if (widget.estMatch) ...[
          const SizedBox(height: 12),
          _echelle(),
        ],
        const SizedBox(height: 20),
        Text(
          question.question,
          style: TextStyle(
            fontSize: 19,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        if (_referenceVisible && question.verseReference.isNotEmpty) ...[
          const SizedBox(height: 10),
          Text(
            question.verseReference,
            style: TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w600,
              color: CouleursTheme.orTexte(context),
            ),
          ),
        ],
        const SizedBox(height: 16),
        if (widget.estMatch) _aides(),
        for (var i = 0; i < question.choices.length; i++)
          if (!_masquees.contains(i)) _boutonReponse(question, i),
        if (_choisie != null) ...[
          const SizedBox(height: 12),
          Text(
            _choisie == question.correctIndex
                ? tr('Bonne réponse.')
                : tr('La bonne réponse est en vert.'),
            style: TextStyle(
              fontWeight: FontWeight.w600,
              color: _choisie == question.correctIndex
                  ? (CouleursTheme.estSombre(context)
                      ? const Color(0xFF81C784)
                      : const Color(0xFF1B5E20))
                  : (CouleursTheme.estSombre(context)
                      ? const Color(0xFFE57373)
                      : const Color(0xFFB3261E)),
            ),
          ),
          const SizedBox(height: 12),
          VersetExactQuiz(
            reference: question.verseReference,
            explication: question.explanation,
            fournisseur: widget.fournisseurVerset,
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              key: const ValueKey('suivantQuiz'),
              onPressed: _suivant,
              style: FilledButton.styleFrom(
                backgroundColor: CouleursTheme.estSombre(context)
                    ? PaletteNouvelle.or
                    : PaletteNouvelle.bleuNuit,
                foregroundColor: CouleursTheme.estSombre(context)
                    ? PaletteNouvelle.bleuNuit
                    : Colors.white,
                textStyle:
                    const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
              ),
              child: Text(_echoue || _index + 1 >= _total
                  ? tr('Voir le résultat')
                  : tr('Suivant')),
            ),
          ),
        ],
      ],
    );
  }

  Widget _echelle() {
    return Row(
      children: [
        for (var niveau = 1; niveau <= niveauxMatch; niveau++)
          Expanded(
            child: Container(
              height: 6,
              margin: const EdgeInsets.symmetric(horizontal: 1.5),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(3),
                color: niveau <= _score
                    ? PaletteNouvelle.or
                    : paliersMatch.contains(niveau)
                        ? PaletteNouvelle.bleuNuit.withValues(alpha: 0.35)
                        : CouleursTheme.ligne(context),
              ),
            ),
          ),
      ],
    );
  }

  Widget _aides() {
    Widget aide(String libelle, bool utilisee, VoidCallback action) {
      return Expanded(
        child: OutlinedButton(
          onPressed: utilisee ? null : action,
          style: OutlinedButton.styleFrom(
            padding: const EdgeInsets.symmetric(vertical: 10),
            side: BorderSide(color: CouleursTheme.ligne(context)),
            foregroundColor: CouleursTheme.encre(context),
          ),
          child: Text(libelle, style: const TextStyle(fontSize: 13)),
        ),
      );
    }

    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(children: [
        aide('50:50', _cinquanteUtilisee, _utiliserCinquante),
        const SizedBox(width: 8),
        aide(tr('Passer'), _passerUtilisee, _utiliserPasser),
        const SizedBox(width: 8),
        aide(tr('Référence'), _referenceUtilisee, _utiliserReference),
      ]),
    );
  }

  Widget _boutonReponse(QuizQuestion question, int index) {
    final lettres = ['A', 'B', 'C', 'D'];
    final lettre = index < lettres.length ? lettres[index] : '';
    Color? fond;
    Color? bord;
    Color texte = CouleursTheme.encre(context);
    if (_choisie != null) {
      if (index == question.correctIndex) {
        fond = Colors.green.shade100;
        bord = Colors.green.shade700;
        texte = Colors.green.shade900;
      } else if (index == _choisie) {
        fond = Colors.red.shade100;
        bord = Colors.red.shade700;
        texte = Colors.red.shade900;
      }
    }
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Semantics(
        button: true,
        selected: _choisie == index,
        label: question.choices[index],
        child: SizedBox(
          width: double.infinity,
          child: OutlinedButton(
            onPressed: _choisie != null ? null : () => _repondre(index),
            style: OutlinedButton.styleFrom(
              alignment: Alignment.centerLeft,
              minimumSize: const Size(double.infinity, 48),
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
              backgroundColor: fond,
              side: BorderSide(color: bord ?? CouleursTheme.ligne(context)),
              foregroundColor: texte,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(12),
              ),
            ),
            child: Text(
              lettre.isEmpty
                  ? question.choices[index]
                  : '$lettre. ${question.choices[index]}',
              style: const TextStyle(fontSize: 15),
            ),
          ),
        ),
      ),
    );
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
      padding: const EdgeInsets.fromLTRB(20, 32, 20, 24),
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
                  backgroundColor: CouleursTheme.ligne(context),
                  valueColor: const AlwaysStoppedAnimation(PaletteNouvelle.or),
                ),
              ),
              Text(
                '$_score / $_total',
                style: TextStyle(
                  fontSize: 26,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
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
              color: CouleursTheme.encre(context),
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
                color: CouleursTheme.orTexte(context),
              ),
            ),
          ),
        ],
        const SizedBox(height: 24),
        if (widget.boutonFin != null)
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              onPressed: widget.onFin,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.bleuNuit,
                foregroundColor: Colors.white,
              ),
              child: Text(widget.boutonFin!),
            ),
          ),
      ],
    );
  }
}
