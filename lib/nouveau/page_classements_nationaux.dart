import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../ux_global.dart';
import 'palette.dart';
import 'smart.dart' show RetourEcrit;

/// Palmarès national séparé par discipline.
/// Chaque épreuve conserve son propre classement homologué :
/// aucun total commun entre quiz biblique et football n'est calculé.
class PageClassementsNationaux extends StatefulWidget {
  const PageClassementsNationaux({super.key});

  @override
  State<PageClassementsNationaux> createState() =>
      _PageClassementsNationauxState();
}

class _PageClassementsNationauxState extends State<PageClassementsNationaux> {
  var _chargement = true;
  var _erreur = false;
  String _discipline = 'tous';
  String _delegationId = 'toutes';
  var _delegations = <Map<String, dynamic>>[];
  var _saisons = <Map<String, dynamic>>[];
  var _evenementsKairos = <Map<String, dynamic>>[];
  String _saisonId = 'toutes';
  String _evenementId = 'tous';
  var _quiz = <Map<String, dynamic>>[];
  var _football = <Map<String, dynamic>>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (mounted)
      setState(() {
        _chargement = true;
        _erreur = false;
      });
    try {
      final resultatsFiltres = await Future.wait([
        api.fetchCompetitionDelegations(),
        api.fetchCompetitionSaisons(),
      ]);
      final delegations = resultatsFiltres[0];
      final saisons = resultatsFiltres[1];
      var evenementsKairos = <Map<String, dynamic>>[];
      try {
        evenementsKairos = (await api.fetchEvenements())
            .where((e) => e['est_kairos'] == true)
            .toList();
      } catch (_) {
        // Le filtre événementiel est facultatif : les palmarès restent consultables.
      }
      final delegationId = delegations.any(
        (d) => d['id']?.toString() == _delegationId,
      )
          ? _delegationId
          : 'toutes';
      final saisonId = saisons.any(
        (s) => s['id']?.toString() == _saisonId,
      )
          ? _saisonId
          : 'toutes';
      final evenementId = evenementsKairos.any(
        (e) => e['id']?.toString() == _evenementId,
      )
          ? _evenementId
          : 'tous';
      final data = await api.fetchClassementsNationaux(
        saisonId: saisonId == 'toutes' ? null : saisonId,
        discipline: _discipline == 'tous' ? null : _discipline,
        delegationId: delegationId == 'toutes' ? null : delegationId,
        evenementId: evenementId == 'tous' ? null : evenementId,
      );
      final classements = data['classements'] is Map
          ? Map<String, dynamic>.from(data['classements'] as Map)
          : <String, dynamic>{};
      List<Map<String, dynamic>> lire(String cle) {
        final valeur = classements[cle];
        if (valeur is! List) return <Map<String, dynamic>>[];
        return valeur
            .whereType<Map>()
            .map((e) => Map<String, dynamic>.from(e))
            .toList();
      }

      if (!mounted) return;
      setState(() {
        _delegations = delegations;
        _saisons = saisons;
        _evenementsKairos = evenementsKairos;
        _saisonId = saisonId;
        _evenementId = evenementId;
        _delegationId = delegationId;
        _quiz = lire('quiz_biblique');
        _football = lire('football');
        _chargement = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _erreur = true;
      });
    }
  }

  List<Map<String, dynamic>> _lignes(Map<String, dynamic> epreuve) {
    final value = epreuve['classement'];
    if (value is! List) return <Map<String, dynamic>>[];
    return value
        .whereType<Map>()
        .map((e) => Map<String, dynamic>.from(e))
        .toList();
  }

  String _libelleSaison(Map<String, dynamic> saison) {
    final nom = saison['nom']?.toString() ?? 'Saison';
    final statut = switch (saison['statut']?.toString()) {
      'archivee' => 'Archivée',
      'cloturee' => 'Clôturée',
      'brouillon' => 'Brouillon',
      _ => '',
    };
    final phase = switch (saison['phase']?.toString()) {
      'preparation' => 'Préparation',
      'competitions_delegations' => 'Compétitions des délégations',
      'qualifications_nationales' => 'Qualifications nationales',
      'finales_camp_national' => 'Finales du Camp National',
      _ => '',
    };
    return [
      nom,
      if (phase.isNotEmpty) phase,
      if (statut.isNotEmpty) statut,
    ].join(' · ');
  }

  @override
  Widget build(BuildContext context) {
    final afficherQuiz = _discipline != 'football';
    final afficherFootball = _discipline != 'quiz_biblique';
    return Scaffold(
      // Lot 5, 11 déc. 2026 : corps converti au thème,
      // fond, cartes, titres et textes lisibles en sombre
      // comme en clair.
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
        title: Text(tr('Palmarès')),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, bleu nuit, lisible sur fond blanc.
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
      ),
      body: RefreshIndicator(
        onRefresh: _charger,
        child: ListView(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 32),
          children: [
            Text(
              tr('Palmarès officiel des compétitions terminées et homologuées.'),
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
            const SizedBox(height: 16),
            SegmentedButton<String>(
              segments: const [
                ButtonSegment(value: 'tous', label: Text('Toutes')),
                ButtonSegment(value: 'quiz_biblique', label: Text('Quiz')),
                ButtonSegment(value: 'football', label: Text('Football')),
              ],
              selected: {_discipline},
              onSelectionChanged: (v) {
                setState(() => _discipline = v.first);
                _charger();
              },
            ),
            const SizedBox(height: 12),
            if (_saisons.isNotEmpty)
              DropdownButtonFormField<String>(
                value: _saisonId,
                decoration: const InputDecoration(
                  labelText: 'Saison',
                  border: OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: 'toutes',
                    child: Text(tr('Toutes les saisons')),
                  ),
                  for (final saison in _saisons)
                    DropdownMenuItem(
                      value: saison['id']?.toString() ?? '',
                      child: Text(_libelleSaison(saison)),
                    ),
                ],
                onChanged: (value) {
                  if (value == null) return;
                  setState(() => _saisonId = value);
                  _charger();
                },
              ),
            if (_saisons.isNotEmpty) const SizedBox(height: 12),
            if (_evenementsKairos.isNotEmpty) ...[
              DropdownButtonFormField<String>(
                value: _evenementId,
                decoration: const InputDecoration(
                  labelText: 'Événement',
                  border: OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: 'tous',
                    child: Text(tr('Tous les événements')),
                  ),
                  for (final evenement in _evenementsKairos)
                    DropdownMenuItem(
                      value: evenement['id']?.toString() ?? '',
                      child:
                          Text(evenement['nom']?.toString() ?? 'Camp National'),
                    ),
                ],
                onChanged: (value) {
                  if (value == null) return;
                  setState(() => _evenementId = value);
                  _charger();
                },
              ),
              const SizedBox(height: 12),
            ],
            if (_delegations.isNotEmpty)
              DropdownButtonFormField<String>(
                value: _delegationId,
                decoration: const InputDecoration(
                  labelText: 'Délégation',
                  border: OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: 'toutes',
                    child: Text(tr('Toutes les délégations')),
                  ),
                  for (final delegation in _delegations)
                    DropdownMenuItem(
                      value: delegation['id']?.toString() ?? '',
                      child:
                          Text(delegation['nom']?.toString() ?? 'Délégation'),
                    ),
                ],
                onChanged: (value) {
                  if (value == null) return;
                  setState(() => _delegationId = value);
                  _charger();
                },
              ),
            const SizedBox(height: 16),
            if (_chargement)
              const Padding(
                padding: EdgeInsets.all(32),
                child: Center(child: CircularProgressIndicator()),
              ),
            if (_erreur)
              Center(
                  child: Column(children: [
                Text(tr('Impossible de charger les classements.'),
                    style: TextStyle(color: CouleursTheme.encre(context))),
                TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
              ])),
            if (!_chargement && !_erreur) ...[
              if (afficherQuiz) ...[
                _titreDiscipline('Quiz biblique'),
                if (_quiz.isEmpty)
                  _vide('Aucun classement de quiz homologué pour le moment.'),
                for (final epreuve in _quiz) _carteQuiz(epreuve),
              ],
              if (afficherFootball) ...[
                _titreDiscipline('Football'),
                if (_football.isEmpty)
                  _vide(
                      'Aucun classement de football homologué pour le moment.'),
                for (final epreuve in _football) _carteFootball(epreuve),
              ],
            ],
            const SizedBox(height: 12),
            Text(
              tr('Les résultats non homologués ne sont pas publiés. Les disciplines possèdent des classements indépendants.'),
              style:
                  TextStyle(fontSize: 12, color: CouleursTheme.doux(context)),
            ),
          ],
        ),
      ),
    );
  }

  Widget _titreDiscipline(String titre) => Padding(
        padding: const EdgeInsets.only(bottom: 10, top: 8),
        child: Text(titre,
            style: TextStyle(
              fontSize: 19,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            )),
      );

  Widget _vide(String texte) => Padding(
        padding: const EdgeInsets.only(bottom: 14),
        child:
            Text(texte, style: TextStyle(color: CouleursTheme.doux(context))),
      );

  /// En-tête d'épreuve : titre, saison et délégation, plus
  /// le nombre de participants au classement.
  Widget _enteteEpreuve(Map<String, dynamic> epreuve, int participants) =>
      Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(epreuve['titre']?.toString() ?? 'Compétition',
              style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.encre(context))),
          const SizedBox(height: 4),
          Text(
              [
                if ((epreuve['saison'] ?? '').toString().isNotEmpty)
                  epreuve['saison'].toString(),
                if ((epreuve['delegation'] ?? '').toString().isNotEmpty)
                  epreuve['delegation'].toString(),
                '$participants participant(s)',
              ].join(' · '),
              style:
                  TextStyle(fontSize: 12, color: CouleursTheme.doux(context))),
        ],
      );

  Widget _carteQuiz(Map<String, dynamic> epreuve) {
    final lignes = _lignes(epreuve);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          _enteteEpreuve(epreuve, lignes.length),
          Divider(height: 22, color: CouleursTheme.ligne(context)),
          if (lignes.isEmpty)
            Text(tr('Aucun résultat enregistré.'),
                style: TextStyle(color: CouleursTheme.doux(context)))
          else
            for (final ligne in lignes)
              ListTile(
                dense: true,
                contentPadding: EdgeInsets.zero,
                leading: CircleAvatar(
                  radius: 16,
                  backgroundColor: CouleursTheme.pastille(context),
                  foregroundColor: CouleursTheme.encre(context),
                  child: Text('${ligne['rang'] ?? '-'}',
                      style: const TextStyle(fontSize: 12)),
                ),
                title: Text(ligne['nom_complet']?.toString() ?? 'Participant',
                    style: TextStyle(color: CouleursTheme.encre(context))),
                trailing: Text(
                  '${ligne['score'] ?? 0} / ${ligne['total'] ?? 0}',
                  style: TextStyle(
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context)),
                ),
              ),
        ]),
      ),
    );
  }

  Widget _carteFootball(Map<String, dynamic> epreuve) {
    final lignes = _lignes(epreuve);
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          _enteteEpreuve(epreuve, lignes.length),
          Divider(height: 22, color: CouleursTheme.ligne(context)),
          if (lignes.isEmpty)
            Text(tr('Aucun résultat homologué enregistré.'),
                style: TextStyle(color: CouleursTheme.doux(context)))
          else
            for (final ligne in lignes)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 5),
                child: Row(children: [
                  CircleAvatar(
                    radius: 15,
                    backgroundColor: CouleursTheme.pastille(context),
                    foregroundColor: CouleursTheme.encre(context),
                    child: Text('${ligne['rang'] ?? '-'}',
                        style: const TextStyle(fontSize: 12)),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                      child: Text(
                    ligne['nom']?.toString() ?? 'Équipe',
                    style: TextStyle(
                        fontWeight: FontWeight.w600,
                        color: CouleursTheme.encre(context)),
                  )),
                  Text('${ligne['points'] ?? 0} pts',
                      style: TextStyle(
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.encre(context))),
                ]),
              ),
        ]),
      ),
    );
  }
}
