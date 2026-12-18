// Carte Quiz de l'accueil, tranche T2, 26 nov. 2026.
// Mêmes champs que l'ancien HomeQuiz, sans importer
// l'ancien écran. D'abord une carte d'appel avec le bouton
// Commencer, puis la question avec ses choix, puis le score.
// Les réponses partent par les rappels, l'état du jeu reste
// dans l'application, comme avant.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'palette.dart';
import 'verset_exact_quiz.dart';
import '../i18n.dart';

/// Question de quiz de l'accueil, mêmes champs que l'ancien
/// HomeQuiz. Données de l'application, jamais inventées.
class QuizAccueil {
  const QuizAccueil({
    required this.personnage,
    required this.indexQuestion,
    required this.nombreQuestions,
    required this.score,
    required this.question,
    required this.choix,
    required this.numeroQuiz,
    required this.totalQuiz,
    this.reponseChoisie,
    this.bonneReponse,
    this.estDerniere = false,
    this.termine = false,
    this.scoreFinal = 0,
    this.totalFinal = 0,
    this.referenceVerset = '',
    this.explication = '',
  });
  final String personnage, question;
  final int indexQuestion, nombreQuestions, score;
  final List<String> choix;
  final int numeroQuiz, totalQuiz;
  final int? reponseChoisie, bonneReponse;
  final bool estDerniere;
  final bool termine;
  final int scoreFinal, totalFinal;

  /// Référence et explication de la question en cours, pour le
  /// verset exact après la réponse. La racine les remplit
  /// depuis QuizQuestion.verseReference et explanation.
  final String referenceVerset, explication;
}

class CarteQuizAccueil extends StatefulWidget {
  const CarteQuizAccueil({
    super.key,
    required this.quiz,
    this.onRepondre,
    this.onQuestionSuivante,
    this.dejaJoue = false,
    this.estAdmin = false,
    this.onAjouterQuestion,
    this.onGererQuestions,
  });
  final QuizAccueil quiz;
  final ValueChanged<int>? onRepondre;
  final VoidCallback? onQuestionSuivante;

  /// Quiz du jour déjà joué aujourd'hui, une seule session par jour.
  final bool dejaJoue;

  /// Gestion des questions par l'administrateur général, T20 :
  /// ajouter et gérer, jamais la banque de départ.
  final bool estAdmin;
  final VoidCallback? onAjouterQuestion;
  final VoidCallback? onGererQuestions;

  @override
  State<CarteQuizAccueil> createState() => _CarteQuizAccueilState();
}

class _CarteQuizAccueilState extends State<CarteQuizAccueil> {
  /// La carte d'appel se retire au premier Commencer, pour
  /// ce quiz seulement : un autre quiz rouvre sa carte d'appel.
  bool _commence = false;

  @override
  void didUpdateWidget(covariant CarteQuizAccueil oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.quiz.numeroQuiz != widget.quiz.numeroQuiz) {
      _commence = false;
    }
  }

  @override
  Widget build(BuildContext context) {
    final quiz = widget.quiz;
    if (quiz.termine) return _score();
    if (widget.dejaJoue) return _appel(dejaJoue: true);
    if (!_commence && quiz.indexQuestion == 1 && quiz.reponseChoisie == null) {
      return _appel();
    }
    return _question();
  }

  /// Bouton principal du quiz, lot F, 11 déc. 2026 : en
  /// sombre, or à texte bleu nuit gras, contraste 8,10
  /// pour 1, hauteur 52. En clair, bleu nuit à texte blanc,
  /// même hauteur, lisible dans les deux modes.
  ButtonStyle _styleBoutonQuiz() {
    final sombre = CouleursTheme.estSombre(context);
    return FilledButton.styleFrom(
      backgroundColor: sombre ? PaletteNouvelle.or : PaletteNouvelle.bleuNuit,
      foregroundColor: sombre ? PaletteNouvelle.bleuNuit : Colors.white,
      disabledBackgroundColor: sombre
          ? PaletteNouvelle.or.withValues(alpha: 0.45)
          : PaletteNouvelle.bleuNuit.withValues(alpha: 0.35),
      disabledForegroundColor: sombre ? PaletteNouvelle.bleuNuit : Colors.white,
      textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(6)),
    );
  }

  /// Carte d'appel, maquette : icône dorée et bouton
  /// Commencer en pilule bleu nuit. Déjà joué : le bouton
  /// devient « Reviens demain », sans rejouer aujourd'hui.
  Widget _appel({bool dejaJoue = false}) {
    final quiz = widget.quiz;
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.zero,
        border: Border.all(color: CouleursTheme.ligne(context)),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.06),
            blurRadius: 16,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(14),
                ),
                child: const Icon(LucideIcons.circleHelp,
                    color: PaletteNouvelle.or, size: 24),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Text(
                  tr('Quiz Bible'),
                  style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 18,
                      fontWeight: FontWeight.w800),
                ),
              ),
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                decoration: BoxDecoration(
                  color: CouleursTheme.pastille(context),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  // Session mélangée : le badge montre le
                  // nombre de questions, plus de numéro de quiz.
                  '${quiz.nombreQuestions} questions',
                  style: TextStyle(
                      color: CouleursTheme.orTexte(context),
                      fontSize: 12,
                      fontWeight: FontWeight.w800),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          if (dejaJoue) ...[
            Text(
              tr('Déjà joué aujourd’hui.'),
              style: TextStyle(
                color: CouleursTheme.doux(context),
                fontSize: 14,
              ),
            ),
            const SizedBox(height: 16),
          ],
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              style: _styleBoutonQuiz(),
              onPressed:
                  dejaJoue ? null : () => setState(() => _commence = true),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(dejaJoue ? tr('Reviens demain') : tr('Commencer'),
                      style:
                          TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                  if (!dejaJoue) ...[
                    SizedBox(width: 8),
                    Icon(LucideIcons.arrowRight, size: 16),
                  ],
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// Question en cours, même comportement que l'ancien quiz :
  /// choix par lettre, bonne réponse en vert, mauvaise en rouge,
  /// puis Question suivante ou Voir mon score.
  Widget _question() {
    final quiz = widget.quiz;
    final repondu = quiz.reponseChoisie != null;
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.zero,
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: double.infinity,
            color: PaletteNouvelle.bleuNuit,
            padding: const EdgeInsets.fromLTRB(18, 18, 18, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('QUIZ DU MOMENT'),
                  style: TextStyle(
                      color: PaletteNouvelle.or,
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      letterSpacing: 3),
                ),
                const SizedBox(height: 8),
                Text(
                  'Personnage : ${quiz.personnage}',
                  style: const TextStyle(
                      color: Colors.white,
                      fontSize: 20,
                      fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 6),
                Text(
                  'Question ${quiz.indexQuestion} sur ${quiz.nombreQuestions} · Score en cours : ${quiz.score}',
                  style: const TextStyle(color: Colors.white70, fontSize: 14),
                ),
                const SizedBox(height: 10),
                LinearProgressIndicator(
                  value: quiz.nombreQuestions > 0
                      ? quiz.indexQuestion / quiz.nombreQuestions
                      : 0,
                  backgroundColor: Colors.white24,
                  valueColor: AlwaysStoppedAnimation<Color>(PaletteNouvelle.or),
                  minHeight: 6,
                  borderRadius: BorderRadius.circular(3),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  quiz.question,
                  style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 17,
                      fontWeight: FontWeight.w700,
                      height: 1.3),
                ),
                const SizedBox(height: 16),
                for (var i = 0; i < quiz.choix.length; i++) ...[
                  _Choix(
                    lettre: String.fromCharCode(65 + i),
                    texte: quiz.choix[i],
                    etat: !repondu
                        ? 0
                        : (i == quiz.bonneReponse
                            ? 1
                            : (i == quiz.reponseChoisie ? 2 : 0)),
                    diminue: repondu &&
                        i != quiz.bonneReponse &&
                        i != quiz.reponseChoisie,
                    onTap: repondu ? null : () => widget.onRepondre?.call(i),
                  ),
                  if (i < quiz.choix.length - 1) const SizedBox(height: 10),
                ],
                if (repondu && quiz.referenceVerset.isNotEmpty) ...[
                  const SizedBox(height: 16),
                  VersetExactQuiz(
                    reference: quiz.referenceVerset,
                    explication: quiz.explication,
                  ),
                ],
                if (repondu && widget.onQuestionSuivante != null) ...[
                  const SizedBox(height: 16),
                  SizedBox(
                    width: double.infinity,
                    height: 52,
                    child: FilledButton(
                      style: _styleBoutonQuiz(),
                      onPressed: widget.onQuestionSuivante,
                      child: Text(quiz.estDerniere
                          ? tr('Voir mon score')
                          : tr('Question suivante')),
                    ),
                  ),
                ],
                // Gestion directe façon artefact, comme l'ancien
                // quiz : administrateur général seulement, jamais
                // pour un membre ordinaire. La banque n'est jamais
                // touchée, seules les questions ajoutées sont gérées.
                if (widget.estAdmin) ...[
                  const SizedBox(height: 16),
                  const Divider(),
                  const SizedBox(height: 8),
                  SizedBox(
                    width: double.infinity,
                    height: 52,
                    child: OutlinedButton.icon(
                      onPressed: widget.onAjouterQuestion,
                      icon: const Icon(LucideIcons.plus),
                      label: Text(tr('Ajouter une question de quiz')),
                    ),
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    width: double.infinity,
                    height: 52,
                    child: OutlinedButton(
                      onPressed: widget.onGererQuestions,
                      child: Text(tr('Gérer les questions ajoutées')),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }

  /// Score final, une seule session par jour : « Rejouer demain »,
  /// sans rejouer la session du jour.
  Widget _score() {
    final quiz = widget.quiz;
    return Container(
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.zero,
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Quiz Bible'),
            style: TextStyle(
                color: CouleursTheme.encre(context),
                fontSize: 18,
                fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 8),
          Text(
            'Score : ${quiz.scoreFinal} / ${quiz.totalFinal}',
            style: TextStyle(
                color: CouleursTheme.encre(context),
                fontSize: 16,
                fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              style: _styleBoutonQuiz(),
              onPressed: null,
              child: Text(tr('Rejouer demain'),
                  style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
            ),
          ),
        ],
      ),
    );
  }
}

/// Un choix de réponse : 0 normal, 1 bonne réponse, 2 mauvaise.
class _Choix extends StatelessWidget {
  const _Choix({
    required this.lettre,
    required this.texte,
    required this.etat,
    required this.diminue,
    this.onTap,
  });
  final String lettre, texte;
  final int etat;
  final bool diminue;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final Color bordure;
    final Color fond;
    final Color couleurLettre;
    if (etat == 1) {
      bordure = CouleursTheme.estSombre(context)
          ? const Color(0xFF66BB6A)
          : const Color(0xFF1E7B34);
      fond = CouleursTheme.estSombre(context)
          ? const Color(0xFF14301C)
          : const Color(0xFFE6F4EA);
      couleurLettre = CouleursTheme.estSombre(context)
          ? const Color(0xFF81C784)
          : const Color(0xFF1E7B34);
    } else if (etat == 2) {
      bordure = CouleursTheme.estSombre(context)
          ? const Color(0xFFE57373)
          : const Color(0xFFB3261E);
      fond = CouleursTheme.estSombre(context)
          ? const Color(0xFF3D1414)
          : const Color(0xFFFDECEA);
      couleurLettre = CouleursTheme.estSombre(context)
          ? const Color(0xFFE57373)
          : const Color(0xFFB3261E);
    } else {
      bordure = CouleursTheme.ligne(context);
      fond = CouleursTheme.carte(context);
      couleurLettre = CouleursTheme.encre(context);
    }
    return Opacity(
      opacity: diminue ? 0.5 : 1,
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 48),
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
          decoration: BoxDecoration(
            color: fond,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: bordure, width: 1.2),
          ),
          child: Row(
            children: [
              Container(
                width: 28,
                height: 28,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: couleurLettre.withValues(alpha: 0.12),
                  shape: BoxShape.circle,
                ),
                child: Text(
                  lettre,
                  style: TextStyle(
                      color: couleurLettre,
                      fontSize: 14,
                      fontWeight: FontWeight.w800),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  texte,
                  style: TextStyle(
                      color: couleurLettre,
                      fontSize: 15,
                      fontWeight: FontWeight.w600),
                ),
              ),
              if (etat == 1)
                Icon(Icons.check_circle_outlined,
                    color: couleurLettre, size: 20),
              if (etat == 2)
                Icon(Icons.cancel_outlined, color: couleurLettre, size: 20),
            ],
          ),
        ),
      ),
    );
  }
}
