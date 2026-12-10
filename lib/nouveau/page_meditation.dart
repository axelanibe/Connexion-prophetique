// Page Méditation, salve 28 nov. 2026 : remplace l'état neutre.
// La carte du jour (méditation du jour, rotation de 7 jours,
// verset lu dans la Bible embarquée, jamais inventé). Révision 2,
// 5 déc. 2026 : une seule rangée de trois boutons, Écouter,
// Partager, Noter, le plan de lecture et « Ouvrir mon journal »
// sont retirés, ils existent déjà par leurs propres entrées
// ailleurs. Le partage ouvre une feuille de choix, partage
// système ou story. Aucune écriture serveur, journal en
// stockage local seulement.
import 'package:flutter/material.dart';

import '../audio.dart';
import '../bible.dart';
import '../meditation_journal.dart';
import 'palette.dart';
import 'service_bible.dart';
import '../i18n.dart';

class PageMeditation extends StatefulWidget {
  const PageMeditation({
    super.key,
    required this.serviceBible,
    required this.onNoter,
    required this.onPartagerEnStory,
  });
  final ServiceBible serviceBible;

  /// Ouvre le journal prérempli, onglet et champs donnés.
  final void Function({
    required int onglet,
    Map<String, dynamic>? prefill,
  }) onNoter;

  /// Ouvre la création de story préremplie avec le verset
  /// de la méditation du jour.
  final void Function({
    required String versetTexte,
    required String versetReference,
  }) onPartagerEnStory;

  @override
  State<PageMeditation> createState() => _PageMeditationState();
}

class _PageMeditationState extends State<PageMeditation> {
  var _charge = false;
  var _ecoute = false;

  DailyMeditation get _meditation => dailyMeditation();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.serviceBible.charger();
    if (!mounted) return;
    setState(() => _charge = true);
  }

  Future<void> _ecouter() async {
    final med = _meditation;
    // Le texte du verset est transmis au lecteur, sinon il ne
    // dit que « Verset N », sans lire le texte, ni la réflexion,
    // ni la prière.
    final texte = widget.serviceBible
            .texteVerset('fr', med.book, med.chapter, med.verse) ??
        '';
    final ref = BibleVerseRef(med.book, med.chapter, med.verse, texte);
    if (_ecoute) {
      await widget.serviceBible.arreterAudio();
      if (mounted) setState(() => _ecoute = false);
      return;
    }
    setState(() => _ecoute = true);
    final ok = await widget.serviceBible.ecouterVerset('fr', ref);
    if (!ok && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(audioFailureMessage())));
    }
    if (mounted) setState(() => _ecoute = false);
  }

  /// Feuille de choix du partage : partage système, comme
  /// aujourd'hui, ou story, qui ouvre la création de story
  /// préremplie avec le verset du jour. Pas de bouton séparé.
  Future<void> _choisirPartage(
    DailyMeditation med,
    String texteVerset,
    String reference,
  ) async {
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (c) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.share_outlined),
              title: Text(tr('Partager')),
              onTap: () => Navigator.of(c).pop('systeme'),
            ),
            ListTile(
              leading: const Icon(Icons.auto_stories_outlined),
              title: Text(tr('Partager en story')),
              onTap: () => Navigator.of(c).pop('story'),
            ),
          ],
        ),
      ),
    );
    if (choix == null || !mounted) return;
    if (choix == 'systeme') {
      await widget.serviceBible.partager(
        meditationShareText(med, texteVerset, reference),
      );
      return;
    }
    widget.onPartagerEnStory(
      versetTexte: texteVerset,
      versetReference: reference,
    );
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    final med = _meditation;
    final texteVerset =
        widget.serviceBible.texteVerset('fr', med.book, med.chapter, med.verse) ??
            '';
    final reference =
        '${widget.serviceBible.nomLivre('fr', med.book)} ${med.chapter}:${med.verse}';
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(
          tr('Méditation'),
          style: TextStyle(
            fontFamily: 'Cinzel',
            fontSize: 28,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('MÉDITATION DU JOUR'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 2,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
                const SizedBox(height: 12),
                if (texteVerset.isNotEmpty)
                  Text(
                    '« $texteVerset »',
                    style: TextStyle(
                      fontSize: 17,
                      height: 1.5,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                const SizedBox(height: 8),
                Text(
                  '$reference · Louis Segond',
                  style: TextStyle(
                    color: CouleursTheme.orTexte(context),
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  med.title,
                  style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  tr('RÉFLEXION'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.5,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
                const SizedBox(height: 4),
                Text(med.reflection, style: const TextStyle(height: 1.5)),
                const SizedBox(height: 12),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: CouleursTheme.fond(context),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: PaletteNouvelle.or.withValues(alpha: 0.4),
                    ),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tr('PRIÈRE'),
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 1.5,
                          color: CouleursTheme.orTexte(context),
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        med.prayer,
                        style: const TextStyle(
                          fontStyle: FontStyle.italic,
                          height: 1.5,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                Text(
                  tr('QUESTION DU JOUR'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.5,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
                const SizedBox(height: 4),
                Text(med.question, style: const TextStyle(height: 1.5)),
                const SizedBox(height: 12),
                Text(
                  tr('PETIT PAS'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.5,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
                const SizedBox(height: 4),
                Text(med.step, style: const TextStyle(height: 1.5)),
                const SizedBox(height: 16),
                // Point 9, 8 déc. 2026 : les libellés tiennent
                // sur une seule ligne, sans couper le mot.
                // Ajustement automatique vers le bas, jamais
                // de retour à la ligne dans ces trois boutons.
                SizedBox(
                  height: 48,
                  child: Row(
                    children: [
                      Expanded(
                        child: FilledButton.icon(
                          onPressed: _ecouter,
                          icon: Icon(
                            _ecoute
                                ? Icons.stop_outlined
                                : Icons.play_arrow_outlined,
                          ),
                          label: FittedBox(
                            fit: BoxFit.scaleDown,
                            child: Text(
                              _ecoute ? tr('Arrêter') : tr('Écouter'),
                              maxLines: 1,
                              softWrap: false,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: () => _choisirPartage(
                            med,
                            texteVerset,
                            reference,
                          ),
                          icon: const Icon(Icons.share_outlined),
                          label: FittedBox(
                            fit: BoxFit.scaleDown,
                            child: Text(
                              tr('Partager'),
                              maxLines: 1,
                              softWrap: false,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: () => widget.onNoter(
                            onglet: 2,
                            prefill: {
                              'type': tr('Révélation'),
                              'titre': 'Suite à $reference',
                              'description': '',
                              'horizon': tr('Court terme'),
                              'statut': tr('En attente'),
                              'confirme': '',
                            },
                          ),
                          icon: const Icon(Icons.lightbulb_outlined),
                          label: FittedBox(
                            fit: BoxFit.scaleDown,
                            child: Text(
                              tr('Noter'),
                              maxLines: 1,
                              softWrap: false,
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }
}
