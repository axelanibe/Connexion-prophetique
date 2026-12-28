// Page des cours bibliques, lot 5, 11 déc. 2026 nuit,
// maquette validée. Entrée depuis la grille de l'accueil
// Bible, sans doublon avec le plan de lecture ni le quiz
// des compétitions. Thèmes et leçons courtes, progression
// par thème et totale sur le compte serveur, leçons cochées,
// suivantes verrouillées. Leçon : verset exact de la Bible
// embarquée, Louis Segond 1910 en français, King James en
// anglais, référence exacte, quiz de trois questions avec
// retour et référence, deux bonnes réponses valident.
// Contenu d'exemple signalé à valider par la structure,
// aucun enseignement officiel inventé.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:url_launcher/url_launcher.dart';

import '../bible.dart';
import '../i18n.dart';
import 'modeles_cours_bibliques.dart';
import 'palette.dart';
import 'service_cours_bibliques.dart';
import 'verset_exact_quiz.dart';
import 'smart.dart' show RetourEcrit;

/// Texte et étiquette d'un verset, injectables pour les
/// tests. Par défaut, la Bible embarquée, texte exact.
typedef TexteVersetCours = String? Function(
    ReferenceBiblique reference, String langue);

class PageCoursBibliques extends StatefulWidget {
  const PageCoursBibliques({
    super.key,
    this.service,
    this.texteVerset,
    this.etiquetteVerset,
  });
  final ServiceCoursBibliques? service;
  final TexteVersetCours? texteVerset;
  final TexteVersetCours? etiquetteVerset;

  @override
  State<PageCoursBibliques> createState() => _PageCoursBibliquesState();
}

class _PageCoursBibliquesState extends State<PageCoursBibliques> {
  late final ServiceCoursBibliques _service =
      widget.service ?? ServiceCoursBibliquesReel();
  var _charge = false;
  var _erreur = false;
  Set<String> _terminees = const {};
  List<Map<String, dynamic>> _publies = const [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    if (!_service.connecte) {
      setState(() => _charge = true);
      return;
    }
    try {
      final terminees = await _service.leconsTerminees();
      final publies = await _service.coursPublies();
      if (!mounted) return;
      setState(() {
        _terminees = terminees;
        _publies = publies;
        _charge = true;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _erreur = true;
        _charge = true;
      });
    }
  }

  Future<void> _ouvrirLecon(LeconCours lecon) async {
    final validee = await Navigator.of(context).push<bool>(
      MaterialPageRoute(
        builder: (_) => PageLeconCoursBiblique(
          lecon: lecon,
          service: _service,
          dejaTerminee: _terminees.contains(lecon.id),
          texteVerset: widget.texteVerset,
          etiquetteVerset: widget.etiquetteVerset,
        ),
      ),
    );
    if (validee == true && mounted) {
      setState(() => _terminees = {..._terminees, lecon.id});
    }
  }

  @override
  Widget build(BuildContext context) {
    final totale = progressionTotaleCours(_terminees);
    return Scaffold(
      appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(tr('Cours bibliques'))),
      body: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
              children: [
                _BandeauExemple(),
                const SizedBox(height: 16),
                if (!_service.connecte)
                  Card(
                    color: CouleursTheme.carte(context),
                    margin: EdgeInsets.zero,
                    child: ListTile(
                      leading: Icon(LucideIcons.lock,
                          color: CouleursTheme.encre(context)),
                      title: Text(tr(
                          'Connecte-toi pour suivre ta progression sur ton compte.')),
                    ),
                  )
                else if (_erreur)
                  Card(
                    color: CouleursTheme.carte(context),
                    margin: EdgeInsets.zero,
                    child: ListTile(
                      leading: Icon(LucideIcons.circleAlert,
                          color: CouleursTheme.encre(context)),
                      title: Text(tr(
                          'Progression indisponible pour le moment. Vérifie ta connexion, puis réessaie.')),
                      trailing: TextButton(
                        onPressed: _charger,
                        child: Text(tr('Réessayer')),
                      ),
                    ),
                  )
                else ...[
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          tr('Ta progression'),
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                      ),
                      Text(
                        '${totale.terminees} / ${totale.total}',
                        style: TextStyle(
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.orTexte(context),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  LinearProgressIndicator(
                    value:
                        totale.total == 0 ? 0 : totale.terminees / totale.total,
                    color: PaletteNouvelle.or,
                    backgroundColor: CouleursTheme.pastille(context),
                    minHeight: 8,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  for (final theme in themesCoursBibliques
                      .where((t) => _publies.any((c) => c['id'] == t.id))) ...[
                    const SizedBox(height: 20),
                    _EnteteTheme(theme: theme, terminees: _terminees),
                    const SizedBox(height: 8),
                    for (var i = 0; i < theme.lecons.length; i++)
                      _TuileLecon(
                        lecon: theme.lecons[i],
                        terminee: _terminees.contains(theme.lecons[i].id),
                        debloquee: leconCoursDebloquee(theme, i, _terminees),
                        onTap: leconCoursDebloquee(theme, i, _terminees)
                            ? () => _ouvrirLecon(theme.lecons[i])
                            : null,
                      ),
                  ],
                  if (_publies.any((c) => c['type'] == 'externe')) ...[
                    const SizedBox(height: 24),
                    Text(tr('Cours externes'),
                        style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context))),
                    const SizedBox(height: 8),
                    for (final cours
                        in _publies.where((c) => c['type'] == 'externe'))
                      Card(
                        color: CouleursTheme.carte(context),
                        margin: const EdgeInsets.only(bottom: 8),
                        child: ListTile(
                          leading: const Icon(LucideIcons.externalLink),
                          title: Text('${cours['titre'] ?? ''}'),
                          subtitle: Text(
                              '${cours['source'] ?? ''} · ${cours['format'] ?? ''}\n${tr('Droit')} : ${cours['droit'] ?? ''}\n${tr('Doctrine')} : ${cours['doctrine'] ?? ''}'),
                          isThreeLine: true,
                          trailing: const Icon(LucideIcons.chevronRight),
                          onTap: () async {
                            final lien = '${cours['lien'] ?? ''}';
                            final uri = Uri.tryParse(lien);
                            if (uri != null && uri.scheme == 'https') {
                              await launchUrl(uri,
                                  mode: LaunchMode.externalApplication);
                            }
                          },
                        ),
                      ),
                  ],
                  if (_publies.isEmpty) ...[
                    const SizedBox(height: 16),
                    Text(tr(
                        'Aucun cours publié pour le moment. Le Bureau relit les cours avant publication.')),
                  ],
                ],
              ],
            ),
    );
  }
}

class _BandeauExemple extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: CouleursTheme.pastille(context),
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(12),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(LucideIcons.info,
              size: 18, color: CouleursTheme.orTexte(context)),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              tr('Contenu d’exemple à valider par la structure. '
                  'Ce n’est pas encore un enseignement officiel.'),
              style:
                  TextStyle(fontSize: 13, color: CouleursTheme.encre(context)),
            ),
          ),
        ],
      ),
    );
  }
}

class _EnteteTheme extends StatelessWidget {
  const _EnteteTheme({required this.theme, required this.terminees});
  final ThemeCours theme;
  final Set<String> terminees;

  @override
  Widget build(BuildContext context) {
    final p = progressionThemeCours(theme, terminees);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                theme.titre,
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            Text(
              '${p.terminees} / ${p.total}',
              style: TextStyle(
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.doux(context)),
            ),
          ],
        ),
        const SizedBox(height: 6),
        LinearProgressIndicator(
          value: p.total == 0 ? 0 : p.terminees / p.total,
          color: PaletteNouvelle.or,
          backgroundColor: CouleursTheme.pastille(context),
          minHeight: 6,
          borderRadius: BorderRadius.circular(3),
        ),
      ],
    );
  }
}

class _TuileLecon extends StatelessWidget {
  const _TuileLecon({
    required this.lecon,
    required this.terminee,
    required this.debloquee,
    required this.onTap,
  });
  final LeconCours lecon;
  final bool terminee;
  final bool debloquee;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        key: ValueKey('lecon-${lecon.id}'),
        leading: Icon(
          terminee
              ? LucideIcons.circleCheck
              : debloquee
                  ? LucideIcons.bookOpen
                  : LucideIcons.lock,
          color: terminee
              ? CouleursTheme.orTexte(context)
              : CouleursTheme.doux(context),
        ),
        title: Text(
          lecon.titre,
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: debloquee
                ? CouleursTheme.encre(context)
                : CouleursTheme.doux(context),
          ),
        ),
        subtitle: Text(
          terminee
              ? tr('Leçon terminée')
              : debloquee
                  ? tr('Verset et quiz de 3 questions')
                  : tr('Termine la leçon précédente pour débloquer celle-ci.'),
        ),
        trailing: debloquee
            ? Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context))
            : null,
        onTap: onTap,
      ),
    );
  }
}

/// Une leçon : verset exact, résumé d'exemple, commentaire
/// validé quand il existe, quiz de trois questions.
class PageLeconCoursBiblique extends StatefulWidget {
  const PageLeconCoursBiblique({
    super.key,
    required this.lecon,
    required this.service,
    this.dejaTerminee = false,
    this.texteVerset,
    this.etiquetteVerset,
  });
  final LeconCours lecon;
  final ServiceCoursBibliques service;
  final bool dejaTerminee;
  final TexteVersetCours? texteVerset;
  final TexteVersetCours? etiquetteVerset;

  @override
  State<PageLeconCoursBiblique> createState() => _PageLeconCoursBibliqueState();
}

class _PageLeconCoursBibliqueState extends State<PageLeconCoursBiblique> {
  var _bibleChargee = false;
  var _validationEnCours = false;
  late List<int?> _reponses =
      List<int?>.filled(widget.lecon.questions.length, null);

  String get _langue => currentLang == 'en' ? 'en' : 'fr';

  @override
  void initState() {
    super.initState();
    if (widget.texteVerset != null) {
      _bibleChargee = true;
    } else {
      BibleService.instance.load().then((_) {
        if (mounted) setState(() => _bibleChargee = true);
      });
    }
  }

  String? _texte(ReferenceBiblique reference) =>
      widget.texteVerset?.call(reference, _langue) ??
      BibleService.instance.verseText(
          _langue, reference.livre, reference.chapitre, reference.verset);

  String _etiquette(ReferenceBiblique reference) =>
      widget.etiquetteVerset?.call(reference, _langue) ??
      BibleService.instance.label(
          _langue, reference.livre, reference.chapitre, reference.verset);

  int get _bonnes => nbBonnesReponsesCours(widget.lecon, _reponses);
  bool get _quizTermine => _reponses.every((r) => r != null);

  Future<void> _valider() async {
    if (_validationEnCours) return;
    setState(() => _validationEnCours = true);
    try {
      await widget.service.validerLecon(widget.lecon.id, _bonnes);
      if (!mounted) return;
      Navigator.of(context).pop(true);
    } catch (_) {
      if (!mounted) return;
      setState(() => _validationEnCours = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(tr(
              'Validation impossible pour le moment. Vérifie ta connexion, puis réessaie.')),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final lecon = widget.lecon;
    final texte = _bibleChargee ? _texte(lecon.reference) : null;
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
          title: Text(lecon.titre)),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
            16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
        children: [
          if (lecon.exempleAValider) ...[
            _BandeauExemple(),
            const SizedBox(height: 16),
          ],
          Text(
            lecon.resume,
            style: TextStyle(
                fontSize: 14, height: 1.4, color: CouleursTheme.encre(context)),
          ),
          const SizedBox(height: 16),
          Card(
            color: PaletteNouvelle.bleuNuit,
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    _bibleChargee ? _etiquette(lecon.reference) : '',
                    style: const TextStyle(
                      color: PaletteNouvelle.surSombre,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 8),
                  if (!_bibleChargee)
                    const CircularProgressIndicator()
                  else if (texte == null || texte.isEmpty)
                    Text(
                      tr('Verset indisponible pour le moment.'),
                      style: const TextStyle(color: Colors.white),
                    )
                  else
                    Text(
                      '« $texte »',
                      style: const TextStyle(
                          color: Colors.white, fontSize: 15, height: 1.45),
                    ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          Text(
            tr('Commentaire de la structure'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            lecon.commentaireValide ??
                tr('Commentaire validé à venir, la structure ne l’a pas encore fourni.'),
            style: TextStyle(
                fontSize: 13, height: 1.4, color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 20),
          Text(
            tr('Quiz, 3 questions'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            tr('Deux bonnes réponses valident la leçon.'),
            style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
          ),
          for (var i = 0; i < lecon.questions.length; i++) ...[
            const SizedBox(height: 16),
            _QuestionQuiz(
              numero: i + 1,
              question: lecon.questions[i],
              reponse: _reponses[i],
              etiquette:
                  _bibleChargee ? _etiquette(lecon.questions[i].reference) : '',
              texteVerset:
                  _bibleChargee ? _texte(lecon.questions[i].reference) : null,
              bibleChargee: _bibleChargee,
              onRepondre: (choix) => setState(() => _reponses[i] = choix),
            ),
          ],
          if (_quizTermine) ...[
            const SizedBox(height: 20),
            Text(
              '${tr('Bonnes réponses')} : $_bonnes / ${lecon.questions.length}',
              key: const ValueKey('scoreQuizCours'),
              style: TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 10),
            if (quizCoursValide(_bonnes))
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  key: const ValueKey('validerLeconCours'),
                  onPressed: _validationEnCours ? null : _valider,
                  child: Text(widget.dejaTerminee
                      ? tr('Leçon déjà terminée, valider à nouveau')
                      : tr('Valider la leçon')),
                ),
              )
            else ...[
              Text(
                tr('Il faut deux bonnes réponses pour valider la leçon. Relis le verset, puis recommence.'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
              const SizedBox(height: 10),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  key: const ValueKey('recommencerQuizCours'),
                  onPressed: () => setState(() => _reponses =
                      List<int?>.filled(lecon.questions.length, null)),
                  child: Text(tr('Recommencer le quiz')),
                ),
              ),
            ],
          ],
        ],
      ),
    );
  }
}

class _QuestionQuiz extends StatelessWidget {
  const _QuestionQuiz({
    required this.numero,
    required this.question,
    required this.reponse,
    required this.etiquette,
    required this.onRepondre,
    this.texteVerset,
    this.bibleChargee = true,
  });
  final int numero;
  final QuestionCours question;
  final int? reponse;
  final String etiquette;
  final ValueChanged<int> onRepondre;

  /// Texte exact de la référence de la question, Bible
  /// embarquée, montré après la réponse.
  final String? texteVerset;
  final bool bibleChargee;

  @override
  Widget build(BuildContext context) {
    final repondu = reponse != null;
    final juste = reponse == question.bonneReponse;
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              '$numero. ${question.question}',
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 10),
            for (var i = 0; i < question.choix.length; i++) ...[
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  key: ValueKey('choixQuiz-$numero-$i'),
                  onPressed: repondu ? null : () => onRepondre(i),
                  style: OutlinedButton.styleFrom(
                    alignment: Alignment.centerLeft,
                    minimumSize: const Size(double.infinity, 48),
                    foregroundColor: CouleursTheme.encre(context),
                    side: BorderSide(
                      color: repondu && i == question.bonneReponse
                          ? PaletteNouvelle.or
                          : CouleursTheme.ligne(context),
                      width: repondu && i == question.bonneReponse ? 2 : 1,
                    ),
                  ),
                  child: Text(question.choix[i]),
                ),
              ),
              const SizedBox(height: 6),
            ],
            if (repondu) ...[
              Text(
                juste
                    ? '${tr('Bonne réponse.')} $etiquette'
                    : '${tr('Pas tout à fait. Relis')} $etiquette.',
                key: ValueKey('retourQuiz-$numero'),
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: juste
                      ? CouleursTheme.orTexte(context)
                      : CouleursTheme.doux(context),
                ),
              ),
              const SizedBox(height: 10),
              VersetExactQuiz.direct(
                etiquette: etiquette,
                texteDirect: texteVerset,
                chargementDirect: !bibleChargee,
              ),
            ],
          ],
        ),
      ),
    );
  }
}
