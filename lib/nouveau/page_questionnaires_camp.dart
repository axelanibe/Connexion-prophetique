// Questionnaires du camp et de la retraite, ajoutés par la structure.
// Choix parmi les questionnaires réels : quiz d'un personnage de la
// banque, ou quiz d'une compétition. Le membre les voit dans Suggéré
// pendant le camp ou la retraite.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../services.dart';
import '../ux_global.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

/// Écran admin, ouvert depuis Organiser dans l'Espace structure.
class PageQuestionnairesCamp extends StatefulWidget {
  const PageQuestionnairesCamp({super.key});

  @override
  State<PageQuestionnairesCamp> createState() => _PageQuestionnairesCampState();
}

class _PageQuestionnairesCampState extends State<PageQuestionnairesCamp> {
  var _chargement = true;
  var _action = false;
  String? _erreur;
  var _evenements = <Map<String, dynamic>>[];
  var _competitions = <Map<String, dynamic>>[];
  var _questionnaires = <Map<String, dynamic>>[];
  String? _evenementId;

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
      final evenements = await api.fetchEvenements();
      final camps = evenements
          .where((e) => e['type'] == 'camp' || e['type'] == 'retraite')
          .toList();
      final competitions = await api.fetchCompetitions();
      final quiz = competitions
          .where((c) =>
              c['discipline'] == 'quiz_biblique' &&
              ['ouverte', 'en_cours', 'terminee'].contains(c['statut']))
          .toList();
      if (!mounted) return;
      setState(() {
        _evenements = camps;
        _competitions = quiz;
        _evenementId = _evenementId ??
            (camps.isNotEmpty ? camps.first['id']?.toString() : null);
        _chargement = false;
      });
      await _chargerQuestionnaires();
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

  Future<void> _chargerQuestionnaires() async {
    final id = _evenementId;
    if (id == null || id.isEmpty) {
      if (mounted) setState(() => _questionnaires = []);
      return;
    }
    try {
      final questionnaires = await api.fetchQuestionnairesCamp(id);
      if (mounted) setState(() => _questionnaires = questionnaires);
    } catch (e) {
      if (mounted) {
        _message(e is ApiException
            ? e.message
            : tr('Chargement impossible pour le moment.'));
      }
    }
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(texte)));
  }

  Future<void> _ajouter(String type, String reference) async {
    final id = _evenementId;
    if (id == null || id.isEmpty) return;
    setState(() => _action = true);
    try {
      await api.ajouterQuestionnaireCamp(
        id,
        type: type,
        reference: reference,
      );
      _message(tr('Questionnaire ajouté.'));
      await _chargerQuestionnaires();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : tr('Ajout impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _retirer(Map<String, dynamic> questionnaire) async {
    final id = _evenementId;
    if (id == null || id.isEmpty) return;
    setState(() => _action = true);
    try {
      await api.retirerQuestionnaireCamp(
        id,
        questionnaire['id'].toString(),
      );
      _message(tr('Questionnaire retiré.'));
      await _chargerQuestionnaires();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : tr('Retrait impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _choisirAjout() async {
    final personnages =
        (isEn ? QuizService.seedQuizzesEn : QuizService.seedQuizzesFr)
            .map((q) => q.character)
            .toList();
    final choix = await showModalBottomSheet<(String, String)?>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
      ),
      builder: (feuilleContext) => DraggableScrollableSheet(
        expand: false,
        initialChildSize: 0.75,
        minChildSize: 0.4,
        maxChildSize: 0.92,
        builder: (_, controleur) => ListView(
          controller: controleur,
          padding: const EdgeInsets.fromLTRB(20, 12, 20, 24),
          children: [
            Text(
              tr('Ajouter un questionnaire'),
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 16),
            Text(
              tr('Personnages'),
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 8),
            for (final nom in personnages)
              ListTile(
                title: Text(nom),
                trailing: const Icon(Icons.add),
                onTap: () => Navigator.pop(feuilleContext, ('personnage', nom)),
              ),
            const SizedBox(height: 16),
            Text(
              tr('Compétitions'),
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 8),
            if (_competitions.isEmpty)
              Text(tr('Aucune compétition de quiz biblique.')),
            for (final competition in _competitions)
              ListTile(
                title: Text(competition['titre']?.toString() ?? ''),
                trailing: const Icon(Icons.add),
                onTap: () => Navigator.pop(
                  feuilleContext,
                  ('competition', competition['id'].toString()),
                ),
              ),
          ],
        ),
      ),
    );
    if (choix == null) return;
    await _ajouter(choix.$1, choix.$2);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text(tr('Questionnaires du camp')),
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
            if (_evenements.isEmpty)
              Card(
                elevation: 0,
                color: CouleursTheme.carte(context),
                child: ListTile(
                  title: Text(tr('Aucun camp ni retraite pour le moment.')),
                ),
              )
            else ...[
              DropdownButtonFormField<String>(
                value: _evenementId,
                decoration: InputDecoration(
                  labelText: tr('Camp ou retraite'),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
                items: _evenements
                    .map((e) => DropdownMenuItem<String>(
                          value: e['id']?.toString(),
                          // Lot 7, diagnostic 10 déc. 2026 :
                          // libellés longs sans overflow.
                          child: Text(
                            e['nom']?.toString() ?? '',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ))
                    .toList(),
                onChanged: (v) {
                  if (v == null) return;
                  setState(() => _evenementId = v);
                  _chargerQuestionnaires();
                },
              ),
              const SizedBox(height: 8),
              Text(
                tr('Proposés dans Suggéré pendant le camp ou la retraite.'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                height: 52,
                child: FilledButton.icon(
                  onPressed: _action ? null : _choisirAjout,
                  style: FilledButton.styleFrom(
                    backgroundColor: PaletteNouvelle.bleuNuit,
                    foregroundColor: Colors.white,
                  ),
                  icon: const Icon(Icons.add),
                  label: Text(tr('Ajouter un questionnaire')),
                ),
              ),
              const SizedBox(height: 16),
              if (_questionnaires.isEmpty)
                Card(
                  elevation: 0,
                  color: CouleursTheme.carte(context),
                  child: ListTile(
                    title: Text(
                      tr('Aucun questionnaire ajouté pour ce camp.'),
                    ),
                  ),
                ),
              for (final questionnaire in _questionnaires)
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
                      questionnaire['type'] == 'competition'
                          ? _titreCompetition(
                              questionnaire['reference'].toString(),
                            )
                          : questionnaire['reference'].toString(),
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                    subtitle: Text(
                      questionnaire['type'] == 'competition'
                          ? tr('Quiz biblique')
                          : tr('Personnage'),
                    ),
                    trailing: IconButton(
                      icon: const Icon(Icons.delete_outline),
                      onPressed: _action ? null : () => _retirer(questionnaire),
                    ),
                  ),
                ),
            ],
          ],
        ],
      ),
    );
  }

  String _titreCompetition(String id) {
    for (final competition in _competitions) {
      if (competition['id']?.toString() == id) {
        return competition['titre']?.toString() ?? id;
      }
    }
    return id;
  }
}
