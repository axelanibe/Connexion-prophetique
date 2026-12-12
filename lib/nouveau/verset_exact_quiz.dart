// Verset exact après chaque réponse de quiz, 11 déc. 2026.
// Le texte vient de la Bible embarquée, Louis Segond 1910 en
// français, King James en anglais, mot pour mot, jamais
// recopié ni inventé. La référence de la question est parsée
// contre les noms de livres de BibleService, sans accents.
// Référence introuvable : la référence et l'explication sont
// montrées, avec un signalement honnête, sans texte inventé.
import 'package:flutter/material.dart';

import '../bible.dart';
import '../i18n.dart';
import 'palette.dart';

/// Verset résolu : étiquette au format Genèse 2:8 et texte exact.
class VersetResoluQuiz {
  const VersetResoluQuiz({required this.etiquette, required this.texte});
  final String etiquette;
  final String texte;
}

/// Fournisseur de texte injectable, pour les tests. Par défaut,
/// la Bible embarquée via BibleService.
typedef FournisseurVersetQuiz = Future<VersetResoluQuiz?> Function(
    String reference, String langue);

String _sansAccents(String s) {
  const map = {
    'à': 'a',
    'á': 'a',
    'â': 'a',
    'ä': 'a',
    'ã': 'a',
    'å': 'a',
    'è': 'e',
    'é': 'e',
    'ê': 'e',
    'ë': 'e',
    'ì': 'i',
    'í': 'i',
    'î': 'i',
    'ï': 'i',
    'ò': 'o',
    'ó': 'o',
    'ô': 'o',
    'ö': 'o',
    'ù': 'u',
    'ú': 'u',
    'û': 'u',
    'ü': 'u',
    'ç': 'c',
    'ÿ': 'y',
    'æ': 'ae',
    'œ': 'oe',
  };
  final buf = StringBuffer();
  for (final ch in s.toLowerCase().runes) {
    final c = String.fromCharCode(ch);
    buf.write(map[c] ?? c);
  }
  return buf
      .toString()
      .replaceAll(RegExp(r"['’\-]"), ' ')
      .replaceAll(RegExp(r'\s+'), ' ')
      .trim();
}

/// Parse « Genèse 2:8 », « Genesis 2:8 », « 1 Samuel 16:13 »,
/// « Genèse 2, 8 » et les plages « Genèse 2:8-10 », premier
/// verset gardé. [nomsLivres] vient de BibleService.books.
/// Retourne (index du livre, chapitre, verset) ou null.
(int, int, int)? parserReferenceQuiz(
    String reference, List<String> nomsLivres) {
  final m =
      RegExp(r'^(.+?)\s+(\d+)\s*[:.,]\s*(\d+)').firstMatch(reference.trim());
  if (m == null) return null;
  final nom = _sansAccents(m.group(1)!);
  final chapitre = int.parse(m.group(2)!);
  final verset = int.parse(m.group(3)!);
  for (var i = 0; i < nomsLivres.length; i++) {
    final livre = _sansAccents(nomsLivres[i]);
    // Singulier accepté : Psaume pour Psaumes, Psalm pour Psalms.
    final singulier =
        livre.endsWith('s') ? livre.substring(0, livre.length - 1) : livre;
    if (nom == livre || nom == singulier) return (i, chapitre, verset);
  }
  return null;
}

/// Résolution par défaut : charge la Bible si besoin, parse la
/// référence dans la langue demandée puis dans l'autre langue,
/// et lit le texte exact dans la langue demandée.
Future<VersetResoluQuiz?> resoudreVersetQuiz(
    String reference, String langue) async {
  final bible = BibleService.instance;
  if (!bible.loaded) await bible.load();
  if (!bible.loaded) return null;
  final autre = langue == 'en' ? 'fr' : 'en';
  for (final langueNoms in [langue, autre]) {
    final noms = bible.books(langueNoms).map((b) => b.name).toList();
    final parse = parserReferenceQuiz(reference, noms);
    if (parse == null) continue;
    final (livre, chapitre, verset) = parse;
    final texte = bible.verseText(langue, livre, chapitre, verset);
    if (texte == null || texte.isEmpty) return null;
    return VersetResoluQuiz(
      etiquette: bible.label(langue, livre, chapitre, verset),
      texte: texte,
    );
  }
  return null;
}

/// Bloc verset exact réutilisable, clair et sombre, or en
/// accent, texte sélectionnable. Deux entrées : par référence
/// à parser, ou directe quand le texte est déjà résolu, cas
/// du quiz des cours bibliques.
class VersetExactQuiz extends StatefulWidget {
  const VersetExactQuiz({
    super.key,
    required this.reference,
    this.explication = '',
    this.langue,
    this.fournisseur,
  })  : texteDirect = null,
        modeDirect = false,
        chargementDirect = false;

  const VersetExactQuiz.direct({
    super.key,
    required String etiquette,
    required this.texteDirect,
    this.chargementDirect = false,
    this.explication = '',
  })  : reference = etiquette,
        langue = null,
        fournisseur = null,
        modeDirect = true;

  /// Référence de la question, par exemple Genèse 2:8. En mode
  /// direct, étiquette déjà résolue.
  final String reference;

  /// Explication courte existante de la question, si elle existe.
  final String explication;
  final String? langue;
  final FournisseurVersetQuiz? fournisseur;
  final String? texteDirect;
  final bool modeDirect;
  final bool chargementDirect;

  @override
  State<VersetExactQuiz> createState() => _VersetExactQuizState();
}

class _VersetExactQuizState extends State<VersetExactQuiz> {
  VersetResoluQuiz? _resolu;
  var _chargement = true;

  String get _langue => widget.langue ?? (currentLang == 'en' ? 'en' : 'fr');

  @override
  void initState() {
    super.initState();
    if (!widget.modeDirect) _resoudre();
  }

  @override
  void didUpdateWidget(covariant VersetExactQuiz oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (!widget.modeDirect &&
        (oldWidget.reference != widget.reference ||
            oldWidget.langue != widget.langue)) {
      _resoudre();
    }
  }

  Future<void> _resoudre() async {
    setState(() => _chargement = true);
    VersetResoluQuiz? resolu;
    try {
      resolu = await (widget.fournisseur ?? resoudreVersetQuiz)(
          widget.reference, _langue);
    } catch (_) {
      resolu = null;
    }
    if (!mounted) return;
    setState(() {
      _resolu = resolu;
      _chargement = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final chargement =
        widget.modeDirect ? widget.chargementDirect : _chargement;
    final texte = widget.modeDirect ? widget.texteDirect : _resolu?.texte;
    final etiquette = widget.modeDirect
        ? widget.reference
        : (_resolu?.etiquette ?? widget.reference);
    final trouve = !chargement && texte != null && texte.isNotEmpty;
    return Container(
      key: const ValueKey('versetExactQuiz'),
      width: double.infinity,
      decoration: BoxDecoration(
        color: CouleursTheme.fondDoux(context),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(14),
        child: IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Container(width: 3, color: PaletteNouvelle.or),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tr('Verset exact'),
                        style: TextStyle(
                          fontSize: 11,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 1.6,
                          color: CouleursTheme.orTexte(context),
                        ),
                      ),
                      const SizedBox(height: 6),
                      if (etiquette.isNotEmpty)
                        Text(
                          etiquette,
                          style: TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                      const SizedBox(height: 4),
                      if (chargement)
                        Row(children: [
                          SizedBox(
                            width: 16,
                            height: 16,
                            child: CircularProgressIndicator(
                              strokeWidth: 2,
                              color: CouleursTheme.orTexte(context),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Text(
                              tr('Chargement du verset…'),
                              style: TextStyle(
                                  fontSize: 13,
                                  color: CouleursTheme.doux(context)),
                            ),
                          ),
                        ])
                      else if (trouve)
                        SelectableText(
                          '« $texte »',
                          style: TextStyle(
                            fontSize: 15,
                            height: 1.45,
                            color: CouleursTheme.encre(context),
                          ),
                        )
                      else
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Icon(Icons.info_outline,
                                size: 18,
                                color: CouleursTheme.orTexte(context)),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Text(
                                tr('Verset exact introuvable dans la Bible embarquée.'),
                                style: TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w600,
                                  color: CouleursTheme.doux(context),
                                ),
                              ),
                            ),
                          ],
                        ),
                      if (widget.explication.isNotEmpty) ...[
                        const SizedBox(height: 8),
                        Text(
                          widget.explication,
                          style: TextStyle(
                            fontSize: 13,
                            height: 1.4,
                            color: CouleursTheme.doux(context),
                          ),
                        ),
                      ],
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
