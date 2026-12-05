// Jeux & Compétitions : consultation et inscription aux épreuves.
// Les résultats et le classement ne sont jamais calculés sur l'appareil.
// Les droits d'organisation et l'homologation sont contrôlés par l'API.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import 'carte_quiz.dart';
import 'palette.dart';
import 'page_detail_competition.dart';
import 'page_classements_nationaux.dart';

class PageCompetitions extends StatefulWidget {
  const PageCompetitions({
    super.key,
    this.quiz,
    this.onRepondre,
    this.onQuestionSuivante,
    this.onRecommencerQuiz,
    this.quizEstAdmin = false,
    this.onAjouterQuestionQuiz,
    this.onGererQuestionsQuiz,
  });

  /// Quiz du jour de l'accueil, affiché dans l'onglet Jouer,
  /// mêmes données et mêmes rappels que la page d'accueil.
  final QuizAccueil? quiz;
  final ValueChanged<int>? onRepondre;
  final VoidCallback? onQuestionSuivante;
  final VoidCallback? onRecommencerQuiz;
  final bool quizEstAdmin;
  final VoidCallback? onAjouterQuestionQuiz;
  final VoidCallback? onGererQuestionsQuiz;

  @override
  State<PageCompetitions> createState() => _PageCompetitionsState();
}

class _PageCompetitionsState extends State<PageCompetitions> {
  var _chargement = true;
  var _erreur = false;
  var _action = false;
  var _saisons = <Map<String, dynamic>>[];
  var _competitions = <Map<String, dynamic>>[];
  var _delegations = <Map<String, dynamic>>[];
  var _evenementsLies = <Map<String, String>>[];
  var _campsNationaux = <Map<String, dynamic>>[];
  String? _saisonId;
  String? _discipline;
  String? _evenementId;

  /// Onglet affiché : 0 Jouer, 1 Compétitions, 2 Classements.
  var _onglet = 0;

  /// Mes compétitions : épreuves où je suis inscrit, chargées
  /// à la première ouverture de l'onglet Jouer, depuis les
  /// inscriptions de chaque épreuve ouverte ou en cours.
  var _mesCompetitions = <Map<String, dynamic>>[];
  var _mesCompetitionsInscrites = <Map<String, dynamic>>[];
  var _mesCompetitionsChargees = false;

  bool get _peutOrganiser =>
      api.role == 'admin_general' ||
      api.fonctionAdmin == 'responsable_competitions' ||
      _delegations.any((d) => d['est_responsable'] == true);

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (mounted) setState(() { _chargement = true; _erreur = false; });
    try {
      // Ces référentiels sont indépendants : les charger en parallèle réduit
      // le temps d'ouverture sans modifier les filtres ni les données affichées.
      final initial = await Future.wait<Object>([
        api.fetchCompetitionSaisons(),
        api.fetchEvenements().catchError((_) => <Map<String, dynamic>>[]),
        api.fetchCompetitions(saisonId: _saisonId, discipline: _discipline),
        api.fetchCompetitionDelegations(),
      ]);
      final saisons = initial[0] as List<Map<String, dynamic>>;
      final campsNationaux = (initial[1] as List<Map<String, dynamic>>)
          .where((evenement) => evenement['est_kairos'] == true)
          .toList();
      final toutesCompetitions = initial[2] as List<Map<String, dynamic>>;
      final delegations = initial[3] as List<Map<String, dynamic>>;
      final evenementsParId = <String, String>{};
      // Les camps Kairos doivent rester sélectionnables même avant
      // la création de leur première épreuve rattachée.
      for (final camp in campsNationaux) {
        final id = camp['id']?.toString() ?? '';
        if (id.isEmpty) continue;
        final nom = camp['nom']?.toString().trim() ?? '';
        evenementsParId[id] = nom.isNotEmpty
            ? nom
            : '${tr('Camp National')} · ${id.substring(0, id.length > 8 ? 8 : id.length)}';
      }
      for (final competition in toutesCompetitions) {
        if (competition['portee'] != 'activite') continue;
        final id = competition['evenement_id']?.toString() ?? '';
        if (id.isEmpty) continue;
        final nom = competition['evenement_nom']?.toString().trim() ?? '';
        evenementsParId[id] = nom.isNotEmpty
            ? nom
            : '${tr('Événement')} · ${id.substring(0, id.length > 8 ? 8 : id.length)}';
      }
      final evenements = evenementsParId.entries
          .map((entry) => {'id': entry.key, 'nom': entry.value})
          .toList()
        ..sort((a, b) => a['nom']!.compareTo(b['nom']!));
      final identifiantsEvenements =
          evenements.map((e) => e['id']!).toSet();
      final evenementSelectionne =
          _evenementId != null && identifiantsEvenements.contains(_evenementId)
              ? _evenementId
              : null;
      final competitions = evenementSelectionne == null
          ? toutesCompetitions
          : await api.fetchCompetitions(
              saisonId: _saisonId,
              discipline: _discipline,
              evenementId: evenementSelectionne,
            );
      if (!mounted) return;
      setState(() {
        _saisons = saisons;
        _competitions = competitions;
        _mesCompetitions = [];
        _mesCompetitionsInscrites = [];
        _mesCompetitionsChargees = false;
        _mesCompetitionsErreur = false;
        _mesResultats = [];
        _mesResultatsCharges = false;
        _mesResultatsErreur = false;
        _evenementsLies = evenements;
        _campsNationaux = campsNationaux;
        _evenementId = evenementSelectionne;
        _delegations = delegations;
        _chargement = false;
      });
      if (_onglet == 0) _chargerMesCompetitions();
      if (_onglet == 2) _chargerMesResultats();
    } catch (_) {
      if (!mounted) return;
      setState(() { _chargement = false; _erreur = true; });
    }
  }

  /// Mes compétitions : récupère en un seul appel les inscriptions
  /// du membre connecté, puis filtre la liste déjà chargée.
  var _mesCompetitionsEnChargement = false;
  var _mesCompetitionsErreur = false;

  Future<void> _chargerMesCompetitions({bool forcer = false}) async {
    if (_mesCompetitionsEnChargement || (_mesCompetitionsChargees && !forcer)) return;
    if (mounted) {
      setState(() {
        _mesCompetitionsEnChargement = true;
        _mesCompetitionsErreur = false;
      });
    }
    try {
      final moi = api.membreId;
      if (moi == null) {
        if (mounted) setState(() {
          _mesCompetitions = [];
          _mesCompetitionsInscrites = [];
          _mesCompetitionsChargees = true;
        });
        return;
      }
      // Un seul appel réseau, au lieu d'un appel séquentiel par compétition.
      final inscriptions = await api.fetchMesInscriptionsCompetitions();
      final idsInscrites = inscriptions
          .where((i) => i['membre_id']?.toString() == moi)
          .map((i) => i['competition_id']?.toString() ?? '')
          .where((id) => id.isNotEmpty)
          .toSet();
      final toutesMiennes = _competitions.where((c) {
        final id = c['id']?.toString() ?? '';
        return id.isNotEmpty && idsInscrites.contains(id);
      }).toList();
      final miennes = toutesMiennes.where((c) =>
          c['statut'] == 'ouverte' || c['statut'] == 'en_cours').toList();
      if (!mounted) return;
      setState(() {
        _mesCompetitions = miennes;
        _mesCompetitionsInscrites = toutesMiennes;
        _mesCompetitionsChargees = true;
      });
    } catch (_) {
      if (mounted) setState(() {
        _mesCompetitionsErreur = true;
        _mesCompetitionsChargees = false;
      });
    } finally {
      if (mounted) setState(() => _mesCompetitionsEnChargement = false);
    }
  }

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(texte)));
  }

  Future<void> _afficherSyntheseCampNational() async {
    final evenementId = _evenementId;
    if (evenementId == null || !_peutOrganiser) return;
    setState(() => _action = true);
    try {
      final data = await api.fetchSyntheseCampNational(evenementId);
      if (!mounted) return;
      final synthese = (data['synthese'] as Map?)?.cast<String, dynamic>() ??
          <String, dynamic>{};
      final epreuves = (data['epreuves'] as List?)
              ?.whereType<Map>()
              .map((e) => e.cast<String, dynamic>())
              .toList() ??
          <Map<String, dynamic>>[];
      final evenement = (data['evenement'] as Map?)?.cast<String, dynamic>() ??
          <String, dynamic>{};
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: Text(tr('Suivi des finales du Camp National')),
          content: SizedBox(
            width: 460,
            child: SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(evenement['nom']?.toString() ?? ''),
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      _indicateurSynthese(tr('Épreuves'), synthese['total_epreuves']),
                      _indicateurSynthese(tr('Homologuées'), synthese['homologues']),
                      _indicateurSynthese(tr('En attente'), synthese['en_attente_homologation']),
                      _indicateurSynthese(tr('Inscriptions aux épreuves'), synthese['participants_competition']),
                      _indicateurSynthese(tr('Résultats quiz'), synthese['resultats_quiz_soumis']),
                      _indicateurSynthese(tr('Tentatives quiz en cours'), synthese['tentatives_quiz_en_cours']),
                      _indicateurSynthese(tr('Contestations quiz en attente'), synthese['contestations_quiz_en_attente']),
                      _indicateurSynthese(tr('Matchs validés'), synthese['rencontres_validees']),
                      _indicateurSynthese(tr('Matchs non résolus'), synthese['rencontres_non_resolues']),
                      _indicateurSynthese(tr('Décisions de qualification'), synthese['decisions_qualification']),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(tr('Épreuves rattachées'),
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                  if (epreuves.isEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 8),
                      child: Text(tr('Aucune épreuve n’est encore rattachée à cet événement.')),
                    ),
                  for (final epreuve in epreuves)
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(epreuve['titre']?.toString() ?? ''),
                      subtitle: Text(
                        '${epreuve['discipline'] == 'quiz_biblique' ? tr('Quiz biblique') : epreuve['discipline'] == 'football' ? tr('Football') : tr('Autre')} · '
                        '${epreuve['statut_homologation'] == 'homologuee' ? tr('Homologuée') : epreuve['statut_homologation'] == 'en_attente' ? tr('Homologation en attente') : tr('Non homologuée')}',
                      ),
                      trailing: Text(
                        epreuve['discipline'] == 'quiz_biblique'
                            ? '${epreuve['resultats_quiz_soumis'] ?? 0} ${tr('résultats')}'
                            : epreuve['discipline'] == 'football'
                            ? '${epreuve['rencontres_validees'] ?? 0} ${tr('matchs')}'
                            : '${epreuve['participants_competition'] ?? 0} ${tr('participants')}',
                        textAlign: TextAlign.end,
                      ),
                    ),
                ],
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: Text(tr('Fermer')),
            ),
          ],
        ),
      );
    } catch (e) {
      if (mounted) {
        _message(e is ApiException
            ? e.message
            : tr('Impossible de charger la synthèse du Camp National.'));
      }
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Widget _indicateurSynthese(String titre, dynamic valeur) {
    return Chip(
      label: Text('$titre : ${valeur ?? 0}'),
      visualDensity: VisualDensity.compact,
    );
  }

  Future<void> _inscrire(Map<String, dynamic> competition) async {
    final id = competition['id']?.toString() ?? '';
    if (id.isEmpty) return;
    setState(() => _action = true);
    try {
      await api.inscrireCompetition(id);
      _message(tr('Inscription enregistrée.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Inscription impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _creerCompetition() async {
    if (_saisons.isEmpty) {
      _message(tr('Aucune saison disponible. Demandez à l’administration nationale d’ouvrir une saison.'));
      return;
    }
    final titre = TextEditingController();
    final description = TextEditingController();
    var saisonId = _saisons.first['id'].toString();
    var discipline = 'quiz_biblique';
    var modeFootball = 'competitif';
    String? evenementId;
    final delegationsResponsable = _delegations.where((d) => d['est_responsable'] == true).toList();
    String? delegationId = delegationsResponsable.isNotEmpty
        ? delegationsResponsable.first['id'].toString()
        : null;
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, rafraichir) => AlertDialog(
          title: Text(tr('Nouvelle compétition')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(controller: titre, maxLength: 160,
                  decoration: InputDecoration(labelText: tr('Titre'))),
                TextField(controller: description, maxLines: 3, maxLength: 1000,
                  decoration: InputDecoration(labelText: tr('Description'))),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: saisonId,
                  decoration: InputDecoration(labelText: tr('Saison')),
                  items: _saisons.map((s) => DropdownMenuItem(
                    value: s['id'].toString(),
                    child: Text(s['nom']?.toString() ?? ''),
                  )).toList(),
                  onChanged: (v) { if (v != null) rafraichir(() => saisonId = v); },
                ),
                if (api.role == 'admin_general' && _campsNationaux.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String?>(
                    value: evenementId,
                    decoration: InputDecoration(labelText: tr('Rattacher au Camp National')),
                    items: [
                      DropdownMenuItem<String?>(
                        value: null,
                        child: Text(tr('Compétition indépendante')),
                      ),
                      ..._campsNationaux.map((camp) => DropdownMenuItem<String?>(
                        value: camp['id']?.toString(),
                        child: Text(camp['nom']?.toString() ?? ''),
                      )),
                    ],
                    onChanged: (v) => rafraichir(() {
                      evenementId = v;
                      if (v != null) delegationId = null;
                    }),
                  ),
                ],
                if (delegationsResponsable.isNotEmpty && evenementId == null) ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String?>(
                    value: delegationId,
                    decoration: InputDecoration(labelText: tr('Délégation organisatrice')),
                    items: [
                      if (api.role == 'admin_general' || api.fonctionAdmin == 'responsable_competitions')
                        DropdownMenuItem<String?>(value: null, child: Text(tr('Compétition de structure'))),
                      ...delegationsResponsable.map((d) => DropdownMenuItem<String?>(
                        value: d['id'].toString(),
                        child: Text(d['nom']?.toString() ?? ''),
                      )),
                    ],
                    onChanged: (v) => rafraichir(() => delegationId = v),
                  ),
                ],
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: discipline,
                  decoration: InputDecoration(labelText: tr('Discipline')),
                  items: [
                    DropdownMenuItem(value: 'quiz_biblique', child: Text(tr('Quiz biblique'))),
                    DropdownMenuItem(value: 'football', child: Text(tr('Football'))),
                    DropdownMenuItem(value: 'autre', child: Text(tr('Autre'))),
                  ],
                  onChanged: (v) { if (v != null) rafraichir(() => discipline = v); },
                ),
                if (discipline == 'football') ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String>(
                    value: modeFootball,
                    decoration: InputDecoration(labelText: tr('Type de football')),
                    items: [
                      DropdownMenuItem(value: 'recreatif', child: Text(tr('Récréatif — matchs amicaux'))),
                      DropdownMenuItem(value: 'competitif', child: Text(tr('Compétitif — tournoi / championnat'))),
                    ],
                    onChanged: (v) { if (v != null) rafraichir(() => modeFootball = v); },
                  ),
                  const SizedBox(height: 6),
                  Text(
                    modeFootball == 'recreatif'
                        ? tr('Les matchs récréatifs restent hors homologation et du classement national.')
                        : tr('Le football compétitif peut suivre le parcours de validation et d’homologation.'),
                    style: const TextStyle(fontSize: 12, color: Colors.black54),
                  ),
                ],
              ],
            ),
          ),
          actions: [
            TextButton(onPressed: () => Navigator.pop(dialogContext, false),
              child: Text(tr('Annuler'))),
            FilledButton(onPressed: () => Navigator.pop(dialogContext, true),
              child: Text(tr('Créer'))),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) {
      titre.dispose();
      description.dispose();
      return;
    }
    if (titre.text.trim().length < 3) {
      _message(tr('Le titre doit contenir au moins 3 caractères.'));
      titre.dispose();
      description.dispose();
      return;
    }
    setState(() => _action = true);
    try {
      final donnees = {
        'saison_id': saisonId,
        'titre': titre.text.trim(),
        'description': description.text.trim(),
        'discipline': discipline,
        if (discipline == 'football') 'mode_football': modeFootball,
        'statut': 'ouverte',
      };
      if (evenementId != null) {
        await api.creerCompetition({
          ...donnees,
          'portee': 'activite',
          'evenement_id': evenementId,
        });
      } else if (delegationId != null) {
        await api.creerCompetitionDelegation(
          delegationId: delegationId!,
          donnees: donnees,
        );
      } else {
        await api.creerCompetition({...donnees, 'portee': 'structure'});
      }
      _message(tr('Compétition créée.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Création impossible pour le moment.'));
    } finally {
      titre.dispose();
      description.dispose();
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _gererDelegations() async {
    await showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(tr('Délégations')),
        content: SizedBox(
          width: 420,
          child: _delegations.isEmpty
              ? Text(tr('Aucune délégation créée.'))
              : ListView(
                  shrinkWrap: true,
                  children: _delegations.map((d) => ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.account_tree_outlined),
                    title: Text(d['nom']?.toString() ?? ''),
                    subtitle: Text('${d['niveau'] ?? ''} · ${d['code'] ?? ''}'),
                    trailing: IconButton(
                      tooltip: tr('Affecter un membre'),
                      icon: const Icon(Icons.person_add_alt_1),
                      onPressed: () {
                        Navigator.pop(dialogContext);
                        _affecterMembreDelegation(d);
                      },
                    ),
                  )).toList(),
                ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(dialogContext),
            child: Text(tr('Fermer'))),
          FilledButton.icon(
            onPressed: () {
              Navigator.pop(dialogContext);
              _creerDelegation();
            },
            icon: const Icon(Icons.add),
            label: Text(tr('Créer')),
          ),
        ],
      ),
    );
  }

  Future<void> _creerDelegation() async {
    final code = TextEditingController();
    final nom = TextEditingController();
    String niveau = 'national';
    String? parentId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, rafraichir) {
          final parents = _delegations.where((d) =>
            (niveau == 'regional' && d['niveau'] == 'national') ||
            (niveau == 'local' && d['niveau'] == 'regional')).toList();
          if (!parents.any((d) => d['id'].toString() == parentId)) parentId = null;
          return AlertDialog(
            title: Text(tr('Créer une délégation')),
            content: SingleChildScrollView(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                TextField(controller: code, textCapitalization: TextCapitalization.characters,
                  decoration: InputDecoration(labelText: tr('Code unique'))),
                TextField(controller: nom,
                  decoration: InputDecoration(labelText: tr('Nom de la délégation'))),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: niveau,
                  decoration: InputDecoration(labelText: tr('Niveau')),
                  items: [
                    DropdownMenuItem(value: 'national', child: Text(tr('National'))),
                    DropdownMenuItem(value: 'regional', child: Text(tr('Régional'))),
                    DropdownMenuItem(value: 'local', child: Text(tr('Local'))),
                  ],
                  onChanged: (v) => rafraichir(() { niveau = v ?? 'national'; parentId = null; }),
                ),
                if (niveau != 'national') ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String>(
                    value: parentId,
                    decoration: InputDecoration(labelText: tr('Délégation parente')),
                    items: parents.map((d) => DropdownMenuItem(
                      value: d['id'].toString(),
                      child: Text(d['nom']?.toString() ?? ''),
                    )).toList(),
                    onChanged: (v) => rafraichir(() => parentId = v),
                  ),
                ],
              ]),
            ),
            actions: [
              TextButton(onPressed: () => Navigator.pop(dialogContext, false),
                child: Text(tr('Annuler'))),
              FilledButton(onPressed: () => Navigator.pop(dialogContext, true),
                child: Text(tr('Enregistrer'))),
            ],
          );
        },
      ),
    );
    if (ok == true && mounted) {
      try {
        await api.creerDelegation(
          code: code.text.trim(), nom: nom.text.trim(),
          niveau: niveau, parentId: parentId,
        );
        _message(tr('Délégation créée.'));
        await _charger();
      } catch (e) {
        _message(e is ApiException ? e.message : tr('Création impossible.'));
      }
    }
    code.dispose();
    nom.dispose();
  }

  Future<void> _affecterMembreDelegation(Map<String, dynamic> delegation) async {
    try {
      final membres = await api.fetchAdminMembres(inclureSansEtablissement: true);
      if (!mounted) return;
      if (membres.isEmpty) {
        _message(tr('Aucun membre disponible.'));
        return;
      }
      String? membreId;
      var responsable = true;
      final ok = await showDialog<bool>(
        context: context,
        builder: (dialogContext) => StatefulBuilder(
          builder: (context, rafraichir) => AlertDialog(
            title: Text(tr('Affecter un membre')),
            content: Column(mainAxisSize: MainAxisSize.min, children: [
              Text(delegation['nom']?.toString() ?? ''),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: membreId,
                isExpanded: true,
                decoration: InputDecoration(labelText: tr('Membre')),
                items: membres.map((m) => DropdownMenuItem(
                  value: m['id'].toString(),
                  child: Text('${m['nom_complet'] ?? ''} · ${m['matricule'] ?? ''}',
                    overflow: TextOverflow.ellipsis),
                )).toList(),
                onChanged: (v) => rafraichir(() => membreId = v),
              ),
              CheckboxListTile(
                contentPadding: EdgeInsets.zero,
                value: responsable,
                onChanged: (v) => rafraichir(() => responsable = v ?? false),
                title: Text(tr('Nommer responsable des compétitions')),
                controlAffinity: ListTileControlAffinity.leading,
              ),
            ]),
            actions: [
              TextButton(onPressed: () => Navigator.pop(dialogContext, false),
                child: Text(tr('Annuler'))),
              FilledButton(onPressed: membreId == null ? null : () => Navigator.pop(dialogContext, true),
                child: Text(tr('Confirmer'))),
            ],
          ),
        ),
      );
      if (ok == true && membreId != null) {
        await api.affecterMembreDelegation(
          delegationId: delegation['id'].toString(), membreId: membreId!,
        );
        if (responsable) {
          await api.nommerResponsableDelegation(
            delegationId: delegation['id'].toString(), membreId: membreId!,
          );
        }
        _message(tr('Affectation enregistrée.'));
      }
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Affectation impossible.'));
    }
  }

  Future<void> _creerSaison() async {
    if (api.role != 'admin_general') return;
    final nom = TextEditingController();
    final debut = TextEditingController();
    final fin = TextEditingController();
    DateTime? dateDebut;
    DateTime? dateFin;
    String? erreurOrdre;
    String formater(DateTime d) =>
        '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, actualiser) {
          Future<void> choisirDate(bool estDebut) async {
            final choisie = await showDatePicker(
              context: dialogContext,
              initialDate: (estDebut ? dateDebut : dateFin) ?? DateTime.now(),
              firstDate: DateTime(2020),
              lastDate: DateTime(2100),
            );
            if (choisie == null) return;
            actualiser(() {
              if (estDebut) {
                dateDebut = choisie;
                debut.text = formater(choisie);
              } else {
                dateFin = choisie;
                fin.text = formater(choisie);
              }
              erreurOrdre = null;
            });
          }

          Widget champDate({
            required TextEditingController controleur,
            required String libelle,
            required bool estDebut,
          }) {
            return TextField(
              controller: controleur,
              readOnly: true,
              onTap: () => choisirDate(estDebut),
              decoration: InputDecoration(
                labelText: libelle,
                suffixIcon: const Icon(Icons.calendar_month_outlined),
              ),
            );
          }

          return AlertDialog(
            title: Text(tr('Nouvelle saison')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(controller: nom, decoration: InputDecoration(labelText: tr('Nom'))),
                champDate(
                  controleur: debut,
                  libelle: tr('Date de début'),
                  estDebut: true,
                ),
                champDate(
                  controleur: fin,
                  libelle: tr('Date de fin'),
                  estDebut: false,
                ),
                if (erreurOrdre != null) ...[
                  const SizedBox(height: 8),
                  Text(erreurOrdre!, style: const TextStyle(color: Colors.red)),
                ],
              ],
            ),
            actions: [
              TextButton(onPressed: () => Navigator.pop(dialogContext, false),
                child: Text(tr('Annuler'))),
              FilledButton(
                onPressed: () {
                  if (dateDebut != null && dateFin != null && dateFin!.isBefore(dateDebut!)) {
                    actualiser(() {
                      erreurOrdre = tr('La date de fin doit être après la date de début.');
                    });
                    return;
                  }
                  Navigator.pop(dialogContext, true);
                },
                child: Text(tr('Créer'))),
            ],
          );
        },
      ),
    );
    if (ok == true && mounted) {
      try {
        await api.creerCompetitionSaison(
          nom: nom.text.trim(), dateDebut: debut.text.trim(), dateFin: fin.text.trim(),
        );
        _message(tr('Saison créée.'));
        await _charger();
      } catch (e) {
        _message(e is ApiException ? e.message : tr('Création impossible pour le moment.'));
      }
    }
    nom.dispose(); debut.dispose(); fin.dispose();
  }

  String _libellePhaseSaison(String? phase) {
    switch (phase) {
      case 'competitions_delegations':
        return tr('Compétitions des délégations');
      case 'qualifications_nationales':
        return tr('Qualifications nationales');
      case 'finales_camp_national':
        return tr('Finales du Camp National');
      case 'preparation':
      default:
        return tr('Préparation');
    }
  }

  Future<void> _consulterQualifications() async {
    if (api.role != 'admin_general' || _saisons.isEmpty) return;
    var saisonId = _saisonId ?? _saisons.first['id'].toString();
    var decisions = <Map<String, dynamic>>[];
    var chargement = true;
    var premiereChargeLancee = false;
    String? erreur;
    await showDialog<void>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, actualiser) {
          Future<void> charger() async {
            actualiser(() { chargement = true; erreur = null; });
            try {
              final rows = await api.fetchQualificationsCompetitionSaison(saisonId);
              if (!dialogContext.mounted) return;
              actualiser(() { decisions = rows; chargement = false; });
            } catch (e) {
              if (!dialogContext.mounted) return;
              actualiser(() {
                erreur = e is ApiException ? e.message : tr('Impossible de charger les décisions.');
                chargement = false;
              });
            }
          }

          if (!premiereChargeLancee) {
            premiereChargeLancee = true;
            Future.microtask(charger);
          }
          return AlertDialog(
            title: Text(tr('Décisions de qualification nationale')),
            content: SizedBox(
              width: 520,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  DropdownButtonFormField<String>(
                    value: saisonId,
                    isExpanded: true,
                    decoration: InputDecoration(labelText: tr('Saison')),
                    items: _saisons.map((s) => DropdownMenuItem(
                      value: s['id'].toString(),
                      child: Text(s['nom']?.toString() ?? ''),
                    )).toList(),
                    onChanged: (v) {
                      if (v == null) return;
                      saisonId = v;
                      decisions = [];
                      chargement = true;
                      erreur = null;
                      actualiser(() {});
                      charger();
                    },
                  ),
                  const SizedBox(height: 12),
                  if (chargement) const Padding(
                    padding: EdgeInsets.all(24),
                    child: CircularProgressIndicator(),
                  ),
                  if (!chargement && erreur != null)
                    Text(erreur!, style: const TextStyle(color: Colors.red)),
                  if (!chargement && erreur == null && decisions.isEmpty)
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: Text(tr('Aucune décision enregistrée pour cette saison.')),
                    ),
                  if (!chargement && decisions.isNotEmpty)
                    Flexible(
                      child: ListView.separated(
                        shrinkWrap: true,
                        itemCount: decisions.length,
                        separatorBuilder: (_, __) => const Divider(height: 1),
                        itemBuilder: (_, index) {
                          final d = decisions[index];
                          final discipline = d['discipline'] == 'quiz_biblique'
                              ? tr('Quiz biblique') : tr('Football');
                          final candidat = d['cible_type'] == 'membre'
                              ? d['membre']?.toString() ?? d['membre_id']?.toString() ?? ''
                              : d['equipe']?.toString() ?? d['equipe_id']?.toString() ?? '';
                          final decision = switch (d['decision']) {
                            'qualifie' => tr('Qualifié'),
                            'non_qualifie' => tr('Non qualifié'),
                            'reserve' => tr('Réserve'),
                            _ => d['decision']?.toString() ?? '',
                          };
                          return ListTile(
                            contentPadding: EdgeInsets.zero,
                            title: Text('$candidat · $decision'),
                            subtitle: Text(
                              '${d['competition'] ?? ''} · $discipline\n${d['motif'] ?? ''}',
                            ),
                            isThreeLine: true,
                          );
                        },
                      ),
                    ),
                ],
              ),
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.pop(dialogContext),
                child: Text(tr('Fermer')),
              ),
            ],
          );
        },
      ),
    );
  }

  Future<void> _creerDecisionQualification() async {
    if (api.role != 'admin_general' || _saisons.isEmpty) return;
    var saisonId = _saisonId ?? _saisons.first['id'].toString();
    var competitions = <Map<String, dynamic>>[];
    var candidats = <Map<String, dynamic>>[];
    String? competitionId;
    String? candidatId;
    var cibleType = 'membre';
    var decision = 'qualifie';
    var chargement = true;
    var candidatsCharges = false;
    var enregistrement = false;
    String? erreur;
    var requeteCandidats = 0;
    final motif = TextEditingController();

    Future<void> chargerCandidats(
      String id,
      BuildContext dialogContext,
      void Function(void Function()) actualiser,
    ) async {
      final versionRequete = ++requeteCandidats;
      actualiser(() { chargement = true; candidatsCharges = false; erreur = null; candidats = []; candidatId = null; });
      try {
        final competition = competitions.firstWhere((c) => c['id'].toString() == id);
        if (competition['discipline'] == 'quiz_biblique') {
          cibleType = 'membre';
          final tentatives = await api.fetchTentativesQuizAdministration(id);
          final uniques = <String, Map<String, dynamic>>{};
          for (final t in tentatives) {
            final membreId = t['membre_id']?.toString() ?? '';
            if (membreId.isEmpty || !['soumise', 'expiree'].contains(t['statut']) || t['score'] == null) continue;
            uniques.putIfAbsent(membreId, () => {'id': membreId, 'nom': t['nom_complet']?.toString() ?? membreId});
          }
          candidats = uniques.values.toList()..sort((a, b) => a['nom'].toString().compareTo(b['nom'].toString()));
        } else if (competition['discipline'] == 'football') {
          cibleType = 'equipe';
          // Le classement ne contient que les équipes de la compétition ;
          // seules celles ayant joué au moins une rencontre validée sont candidates.
          final classement = await api.fetchClassementFootball(id);
          candidats = classement
              .where((e) => (e['joues'] as num?)?.toInt() != null && (e['joues'] as num).toInt() > 0)
              .map((e) => {
                    'id': e['equipe_id'].toString(),
                    'nom': e['nom']?.toString() ?? e['equipe_id'].toString(),
                  })
              .toList();
        }
        if (!dialogContext.mounted || versionRequete != requeteCandidats) return;
        actualiser(() { candidatId = candidats.isEmpty ? null : candidats.first['id'].toString(); chargement = false; candidatsCharges = true; });
      } catch (e) {
        if (!dialogContext.mounted || versionRequete != requeteCandidats) return;
        actualiser(() { erreur = e is ApiException ? e.message : tr('Impossible de charger les candidats.'); chargement = false; candidatsCharges = true; });
      }
    }

    try {
      competitions = (await api.fetchCompetitions(saisonId: saisonId))
        .where((c) => c['statut'] == 'terminee' && c['statut_homologation'] == 'homologuee' && c['compte_classement_national'] == true &&
          ['quiz_biblique', 'football'].contains(c['discipline'])).toList();
      if (competitions.isNotEmpty) competitionId = competitions.first['id'].toString();
      chargement = false;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => StatefulBuilder(
          builder: (dialogContext, actualiser) {
            if (competitionId != null && !candidatsCharges && !chargement && erreur == null) {
              Future.microtask(() => chargerCandidats(competitionId!, dialogContext, actualiser));
            }
            return AlertDialog(
              title: Text(tr('Enregistrer une décision de qualification')),
              content: SizedBox(
                width: 520,
                child: SingleChildScrollView(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      DropdownButtonFormField<String>(
                        value: saisonId, isExpanded: true,
                        decoration: InputDecoration(labelText: tr('Saison')),
                        items: _saisons.map((s) => DropdownMenuItem(value: s['id'].toString(), child: Text(s['nom']?.toString() ?? ''))).toList(),
                        onChanged: enregistrement ? null : (v) async {
                          if (v == null) return;
                          requeteCandidats++;
                          actualiser(() { saisonId = v; competitionId = null; competitions = []; candidats = []; candidatId = null; chargement = true; candidatsCharges = false; erreur = null; });
                          try {
                            final rows = await api.fetchCompetitions(saisonId: v);
                            actualiser(() {
                              competitions = rows.where((c) => c['statut'] == 'terminee' && c['statut_homologation'] == 'homologuee' && c['compte_classement_national'] == true &&
                                ['quiz_biblique', 'football'].contains(c['discipline'])).toList();
                              competitionId = competitions.isEmpty ? null : competitions.first['id'].toString();
                              candidatsCharges = false;
                              chargement = false;
                            });
                            if (competitionId != null) await chargerCandidats(competitionId!, dialogContext, actualiser);
                          } catch (e) {
                            actualiser(() { erreur = e is ApiException ? e.message : tr('Impossible de charger les compétitions.'); chargement = false; });
                          }
                        },
                      ),
                      const SizedBox(height: 12),
                      if (competitions.isEmpty && !chargement) Text(tr('Aucune compétition terminée et homologuée pour cette saison.')),
                      if (competitions.isNotEmpty)
                        DropdownButtonFormField<String>(
                          value: competitionId, isExpanded: true,
                          decoration: InputDecoration(labelText: tr('Compétition source')),
                          items: competitions.map((c) => DropdownMenuItem(
                            value: c['id'].toString(),
                            child: Text('${c['titre'] ?? ''} · ${c['discipline'] == 'football' ? tr('Football') : tr('Quiz biblique')}', overflow: TextOverflow.ellipsis),
                          )).toList(),
                          onChanged: enregistrement ? null : (v) {
                            if (v == null) return;
                            actualiser(() { competitionId = v; candidats = []; candidatId = null; chargement = true; candidatsCharges = false; erreur = null; });
                            chargerCandidats(v, dialogContext, actualiser);
                          },
                        ),
                      if (chargement) const Padding(padding: EdgeInsets.all(16), child: CircularProgressIndicator()),
                      if (erreur != null) Text(erreur!, style: const TextStyle(color: Colors.red)),
                      if (!chargement && candidats.isNotEmpty)
                        DropdownButtonFormField<String>(
                          value: candidatId, isExpanded: true,
                          decoration: InputDecoration(labelText: cibleType == 'membre' ? tr('Participant') : tr('Équipe')),
                          items: candidats.map((c) => DropdownMenuItem(value: c['id'].toString(), child: Text(c['nom'].toString(), overflow: TextOverflow.ellipsis))).toList(),
                          onChanged: enregistrement ? null : (v) => actualiser(() => candidatId = v),
                        ),
                      if (!chargement && competitionId != null && candidats.isEmpty && erreur == null)
                        Text(tr('Aucun candidat éligible trouvé pour cette compétition.')),
                      const SizedBox(height: 12),
                      DropdownButtonFormField<String>(
                        value: decision, decoration: InputDecoration(labelText: tr('Décision')),
                        items: [
                          DropdownMenuItem(value: 'qualifie', child: Text(tr('Qualifié'))),
                          DropdownMenuItem(value: 'non_qualifie', child: Text(tr('Non qualifié'))),
                          DropdownMenuItem(value: 'reserve', child: Text(tr('Réserve'))),
                        ],
                        onChanged: enregistrement ? null : (v) { if (v != null) actualiser(() => decision = v); },
                      ),
                      const SizedBox(height: 12),
                      TextField(controller: motif, minLines: 3, maxLines: 5, enabled: !enregistrement,
                        onChanged: (_) => actualiser(() {}),
                        decoration: InputDecoration(labelText: tr('Motif obligatoire'), hintText: tr('Précisez la justification de la décision.'), border: const OutlineInputBorder())),
                      const SizedBox(height: 8),
                      Text(tr('La décision est manuelle et historisée. Aucun quota ni classement automatique n’est appliqué.'), style: Theme.of(dialogContext).textTheme.bodySmall),
                    ],
                  ),
                ),
              ),
              actions: [
                TextButton(onPressed: enregistrement ? null : () => Navigator.pop(dialogContext), child: Text(tr('Annuler'))),
                FilledButton(
                  onPressed: enregistrement || chargement || competitionId == null || candidatId == null || motif.text.trim().length < 5 ? null : () async {
                    actualiser(() => enregistrement = true);
                    try {
                      await api.enregistrerQualificationCompetitionSaison(
                        saisonId: saisonId, competitionId: competitionId!, cibleType: cibleType,
                        membreId: cibleType == 'membre' ? candidatId : null,
                        equipeId: cibleType == 'equipe' ? candidatId : null,
                        decision: decision, motif: motif.text.trim(),
                      );
                      if (dialogContext.mounted) Navigator.pop(dialogContext);
                      _message(tr('Décision de qualification enregistrée.'));
                    } catch (e) {
                      actualiser(() => enregistrement = false);
                      _message(e is ApiException ? e.message : tr('Enregistrement impossible.'));
                    }
                  },
                  child: enregistrement ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2)) : Text(tr('Enregistrer')),
                ),
              ],
            );
          },
        ),
      );
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Chargement des compétitions impossible.'));
    } finally {
      motif.dispose();
    }
  }



  Future<void> _changerPhaseSaison() async {
    if (api.role != 'admin_general' || _saisons.isEmpty) return;
    String saisonId = _saisons.first['id'].toString();
    String phase = _saisons.first['phase']?.toString() ?? 'preparation';
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, actualiser) => AlertDialog(
          title: Text(tr('Phase de la saison')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: saisonId,
                decoration: InputDecoration(labelText: tr('Saison')),
                items: _saisons.map((s) => DropdownMenuItem(
                  value: s['id'].toString(),
                  child: Text(s['nom']?.toString() ?? ''),
                )).toList(),
                onChanged: (v) {
                  if (v == null) return;
                  final saison = _saisons.firstWhere((s) => s['id'].toString() == v);
                  actualiser(() {
                    saisonId = v;
                    phase = saison['phase']?.toString() ?? 'preparation';
                  });
                },
              ),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: phase,
                decoration: InputDecoration(labelText: tr('Phase annuelle')),
                items: [
                  DropdownMenuItem(value: 'preparation', child: Text(tr('Préparation'))),
                  DropdownMenuItem(value: 'competitions_delegations', child: Text(tr('Compétitions des délégations'))),
                  DropdownMenuItem(value: 'qualifications_nationales', child: Text(tr('Qualifications nationales'))),
                  DropdownMenuItem(value: 'finales_camp_national', child: Text(tr('Finales du Camp National'))),
                ],
                onChanged: (v) { if (v != null) actualiser(() => phase = v); },
              ),
              const SizedBox(height: 8),
              Text(
                tr('La phase indique l’avancement de la saison. Elle ne détermine pas automatiquement les qualifiés.'),
                style: const TextStyle(fontSize: 12, color: Colors.black54),
              ),
            ],
          ),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx, false), child: Text(tr('Annuler'))),
            FilledButton(onPressed: () => Navigator.pop(ctx, true), child: Text(tr('Enregistrer'))),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) return;
    setState(() => _action = true);
    try {
      await api.changerPhaseCompetitionSaison(saisonId, phase);
      _message(tr('Phase de saison mise à jour.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Modification impossible.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  Future<void> _archiverSaison() async {
    if (api.role != 'admin_general' || _saisons.isEmpty) return;
    final candidates = _saisons.where((s) => s['statut'] != 'archivee').toList();
    if (candidates.isEmpty) {
      _message(tr('Toutes les saisons sont déjà archivées.'));
      return;
    }
    String saisonId = candidates.first['id'].toString();
    final confirme = await showDialog<bool>(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, actualiser) => AlertDialog(
          title: Text(tr('Archiver une saison')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(tr('L’archivage est possible uniquement si toutes les compétitions sont terminées ou annulées et si aucune homologation ne reste en attente. Les résultats homologués resteront consultables dans les archives.')),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: saisonId,
                decoration: InputDecoration(labelText: tr('Saison à archiver')),
                items: candidates.map((s) => DropdownMenuItem(
                  value: s['id'].toString(),
                  child: Text(s['nom']?.toString() ?? ''),
                )).toList(),
                onChanged: (v) { if (v != null) actualiser(() => saisonId = v); },
              ),
            ],
          ),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler'))),
            FilledButton.icon(
              onPressed: () => Navigator.pop(ctx, true),
              icon: const Icon(Icons.archive_outlined),
              label: Text(tr('Archiver')),
            ),
          ],
        ),
      ),
    );
    if (confirme != true || !mounted) return;
    setState(() => _action = true);
    try {
      await api.changerStatutCompetitionSaison(saisonId, 'archivee');
      _message(tr('Saison archivée. Ses résultats restent accessibles via le filtre des saisons.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException ? e.message : tr('Archivage impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  @override
  /// Onglet affiché : 0 Jouer, 1 Compétitions, 2 Classements.
  /// L'administration ne vit plus dans ces onglets : elle est
  /// dans la section Organiser, en bas de page, pour les
  /// organisateurs et l'administration générale seulement.
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: _charger,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 120),
        children: [
          Text(tr('Jeux & Compétitions'),
            style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context))),
          const SizedBox(height: 4),
          Text(tr('Participe aux défis bibliques et aux compétitions de Connexion Prophétique.')),
          const SizedBox(height: 16),
          SegmentedButton<int>(
            segments: [
              ButtonSegment(value: 0, label: Text(tr('Jouer'))),
              ButtonSegment(value: 1, label: Text(tr('Compétitions'))),
              ButtonSegment(value: 2, label: Text(tr('Classements'))),
            ],
            selected: {_onglet},
            onSelectionChanged: (v) {
              setState(() => _onglet = v.first);
              if (_onglet == 0) _chargerMesCompetitions();
              if (_onglet == 2) _chargerMesResultats();
            },
          ),
          const SizedBox(height: 16),
          if (_onglet == 0) ..._contenuJouer(),
          if (_onglet == 1) ..._contenuCompetitions(),
          if (_onglet == 2) ..._contenuClassements(),
          if (_organisateurVisible) ..._sectionOrganiser(),
        ],
      ),
    );
  }

  bool get _organisateurVisible =>
      _peutOrganiser || api.role == 'admin_general';

  /// Onglet Jouer : le thème biblique du jour en héros, puis
  /// les cartes d'activité Solo et En équipe, puis mes
  /// compétitions avec leur état. Le Grand Quiz n'existe pas
  /// encore dans l'application (PR 28, non fusionnée) : il
  /// n'apparaît pas ici, aucune entrée fictive.
  List<Widget> _contenuJouer() {
    final quiz = widget.quiz;
    final miennes = _mesCompetitions;
    final enEquipe =
        miennes.where((c) => c['discipline'] == 'football').toList();
    return [
      if (quiz != null) ...[
        _herosThemeDuJour(quiz.personnage),
        const SizedBox(height: 12),
        _titreSection(tr('Solo')),
        const SizedBox(height: 8),
        CarteQuizAccueil(
          quiz: quiz,
          onRepondre: widget.onRepondre,
          onQuestionSuivante: widget.onQuestionSuivante,
          onRecommencer: widget.onRecommencerQuiz,
          estAdmin: widget.quizEstAdmin,
          onAjouterQuestion: widget.onAjouterQuestionQuiz,
          onGererQuestions: widget.onGererQuestionsQuiz,
        ),
        const SizedBox(height: 16),
      ],
      _titreSection(tr('En équipe')),
      const SizedBox(height: 8),
      if (_chargement)
        const Center(child: Padding(
          padding: EdgeInsets.all(28), child: CircularProgressIndicator()))
      else if (_erreur)
        Center(child: Column(children: [
          Text(tr('Impossible de charger les compétitions.')),
          TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
        ]))
      else if (enEquipe.isEmpty)
        Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(tr('Aucune compétition en équipe pour le moment.')),
              const SizedBox(height: 8),
              OutlinedButton.icon(
                onPressed: () {
                  setState(() {
                    _onglet = 1;
                    _discipline = 'football';
                  });
                  _charger();
                },
                icon: const Icon(Icons.sports_soccer_outlined),
                label: Text(tr('Voir les compétitions de football')),
              ),
            ],
          ),
        )
      else
        for (final c in enEquipe) _carteCompetition(c),
      const SizedBox(height: 16),
      _titreSection(tr('Mes compétitions')),
      const SizedBox(height: 8),
      if (_mesCompetitionsEnChargement)
        const Center(child: Padding(
          padding: EdgeInsets.all(20), child: CircularProgressIndicator()))
      else if (_mesCompetitionsErreur)
        Center(child: Column(children: [
          Text(tr('Impossible de charger vos inscriptions.')),
          TextButton(
            onPressed: () => _chargerMesCompetitions(forcer: true),
            child: Text(tr('Réessayer')),
          ),
        ]))
      else if (miennes.isEmpty)
        Padding(
          padding: const EdgeInsets.all(16),
          child: Text(tr('Vous n’êtes inscrit à aucune compétition pour le moment.')),
        )
      else
        for (final c in miennes) _carteCompetition(c),
    ];
  }

  /// Héros du thème du jour : le personnage du quiz du jour,
  /// fil conducteur de l'onglet Jouer. Aucun thème inventé :
  /// il vient du quiz, rien d'autre.
  Widget _herosThemeDuJour(String personnage) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: PaletteNouvelle.bleuNuit,
        borderRadius: BorderRadius.circular(22),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Thème du jour'),
            style: TextStyle(
              color: PaletteNouvelle.or,
              fontSize: 12,
              fontWeight: FontWeight.w800,
              letterSpacing: 3,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            personnage,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 22,
              fontWeight: FontWeight.w800,
            ),
          ),
        ],
      ),
    );
  }

  Widget _titreSection(String titre) => Text(
        titre,
        style: TextStyle(
          fontSize: 18,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      );

  /// Onglet Compétitions : les 3 filtres sur une seule
  /// rangée, puis la liste des épreuves avec inscription et
  /// Participer, comme avant.
  List<Widget> _contenuCompetitions() {
    final filtres = <Widget>[];
    if (_saisons.isNotEmpty) {
      filtres.add(Expanded(
        child: DropdownButtonFormField<String?>(
          value: _saisonId,
          isExpanded: true,
          decoration: InputDecoration(labelText: tr('Toutes les saisons'),
            border: const OutlineInputBorder()),
          items: [
            DropdownMenuItem<String?>(value: null, child: Text(tr('Toutes les saisons'))),
            ..._saisons.map((s) => DropdownMenuItem<String?>(
              value: s['id'].toString(), child: Text('${s['nom'] ?? ''} · ${_libellePhaseSaison(s['phase']?.toString())}'),
            )),
          ],
          onChanged: (v) { setState(() => _saisonId = v); _charger(); },
        ),
      ));
    }
    if (_evenementsLies.isNotEmpty || _evenementId != null) {
      filtres.add(Expanded(
        child: DropdownButtonFormField<String?>(
          value: _evenementId,
          isExpanded: true,
          decoration: InputDecoration(
            labelText: tr('Événement'),
            border: const OutlineInputBorder(),
          ),
          items: [
            DropdownMenuItem<String?>(
              value: null,
              child: Text(tr('Tous les événements')),
            ),
            ..._evenementsLies.map((evenement) => DropdownMenuItem<String?>(
              value: evenement['id'],
              child: Text(evenement['nom'] ?? ''),
            )),
          ],
          onChanged: (v) {
            setState(() => _evenementId = v);
            _charger();
          },
        ),
      ));
    }
    filtres.add(Expanded(
      child: DropdownButtonFormField<String?>(
        value: _discipline,
        isExpanded: true,
        decoration: InputDecoration(labelText: tr('Toutes les disciplines'),
          border: const OutlineInputBorder()),
        items: [
          DropdownMenuItem<String?>(value: null, child: Text(tr('Toutes les disciplines'))),
          DropdownMenuItem<String?>(value: 'quiz_biblique', child: Text(tr('Quiz biblique'))),
          DropdownMenuItem<String?>(value: 'football', child: Text(tr('Football'))),
          DropdownMenuItem<String?>(value: 'autre', child: Text(tr('Autre'))),
        ],
        onChanged: (v) { setState(() => _discipline = v); _charger(); },
      ),
    ));
    return [
      Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < filtres.length; i++) ...[
            if (i > 0) const SizedBox(width: 8),
            filtres[i],
          ],
        ],
      ),
      if (_evenementId != null &&
          _peutOrganiser &&
          _campsNationaux.any(
            (camp) => camp['id']?.toString() == _evenementId,
          )) ...[
        const SizedBox(height: 8),
        Align(
          alignment: Alignment.centerLeft,
          child: OutlinedButton.icon(
            onPressed: _action ? null : _afficherSyntheseCampNational,
            icon: const Icon(Icons.assessment_outlined),
            label: Text(tr('Voir la synthèse du Camp National')),
          ),
        ),
      ],
      const SizedBox(height: 16),
      if (_chargement) const Center(child: Padding(
        padding: EdgeInsets.all(28), child: CircularProgressIndicator())),
      if (_erreur) Center(child: Column(children: [
        Text(tr('Impossible de charger les compétitions.')),
        TextButton(onPressed: _charger, child: Text(tr('Réessayer'))),
      ])),
      if (!_chargement && !_erreur && _competitions.isEmpty)
        Padding(padding: const EdgeInsets.all(24),
          child: Text(tr('Aucune compétition publiée pour le moment.'),
            textAlign: TextAlign.center)),
      if (!_chargement && !_erreur)
        for (final c in _competitions) _carteCompetition(c),
    ];
  }

  /// Onglet Classements : le Palmarès national, mes
  /// résultats, et un seul point d'entrée Qualifications.
  List<Widget> _contenuClassements() {
    return [
      _titreSection(tr('Palmarès')),
      const SizedBox(height: 8),
      Card(
        margin: EdgeInsets.zero,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: const BorderSide(color: Color(0xFFE5E9F0)),
        ),
        child: ListTile(
          leading: const Icon(Icons.leaderboard_outlined, color: Color(0xFFB47B17)),
          title: Text(tr('Palmarès')),
          subtitle: Text(tr('Palmarès officiel des compétitions terminées et homologuées.')),
          trailing: const Icon(Icons.chevron_right),
          onTap: () => Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => const PageClassementsNationaux(),
          )),
        ),
      ),
      const SizedBox(height: 16),
      _titreSection(tr('Mes résultats')),
      const SizedBox(height: 8),
      if (_mesResultatsEnChargement)
        const Center(child: Padding(
          padding: EdgeInsets.all(20), child: CircularProgressIndicator()))
      else if (_mesResultatsErreur)
        Center(child: Column(children: [
          Text(tr('Certains résultats n’ont pas pu être chargés.')),
          TextButton(
            onPressed: () => _chargerMesResultats(forcer: true),
            child: Text(tr('Réessayer')),
          ),
        ])),
      if (_mesResultats.isEmpty && !_mesResultatsEnChargement && !_mesResultatsErreur)
        Padding(
          padding: const EdgeInsets.all(16),
          child: Text(tr('Aucun résultat enregistré pour le moment.')),
        )
      else
        for (final r in _mesResultats)
          Card(
            margin: const EdgeInsets.only(bottom: 8),
            elevation: 0,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: const BorderSide(color: Color(0xFFE5E9F0)),
            ),
            child: ListTile(
              title: Text(r['titre']?.toString() ?? ''),
              subtitle: Text(r['statut']?.toString() ?? ''),
              trailing: Text(
                '${r['score'] ?? '—'} / ${r['total'] ?? '—'}',
                style: const TextStyle(fontWeight: FontWeight.w800),
              ),
              onTap: () {
                final competition = _competitions.firstWhere(
                  (c) => c['id']?.toString() == r['competition_id']?.toString(),
                  orElse: () => <String, dynamic>{},
                );
                if (competition.isEmpty) return;
                Navigator.of(context).push(MaterialPageRoute(
                  builder: (_) => PageDetailCompetition(competition: competition),
                ));
              },
            ),
          ),
      if (api.role == 'admin_general') ...[
        const SizedBox(height: 16),
        _titreSection(tr('Qualifications')),
        const SizedBox(height: 8),
        Card(
          margin: EdgeInsets.zero,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: const BorderSide(color: Color(0xFFE5E9F0)),
          ),
          child: ListTile(
            leading: const Icon(Icons.fact_check_outlined, color: Color(0xFFB47B17)),
            title: Text(tr('Qualifications')),
            subtitle: Text(tr('Voir les décisions ou en enregistrer une.')),
            trailing: const Icon(Icons.chevron_right),
            onTap: _choisirQualification,
          ),
        ),
      ],
    ];
  }

  /// Mes résultats : mes tentatives de quiz dans mes
  /// compétitions, score et total, avec le statut.
  var _mesResultats = <Map<String, dynamic>>[];
  var _mesResultatsCharges = false;
  var _mesResultatsEnChargement = false;
  var _mesResultatsErreur = false;

  Future<void> _chargerMesResultats({bool forcer = false}) async {
    if (_mesResultatsEnChargement || (_mesResultatsCharges && !forcer)) return;
    if (mounted) setState(() {
      _mesResultatsEnChargement = true;
      _mesResultatsErreur = false;
    });
    try {
      await _chargerMesCompetitions();
      if (_mesCompetitionsErreur) {
        throw StateError('Impossible de charger les inscriptions personnelles.');
      }
      // Inclut aussi les compétitions terminées pour conserver l'historique du membre.
      final quiz = _mesCompetitionsInscrites
          .where((c) => c['discipline'] == 'quiz_biblique' &&
              (c['id']?.toString() ?? '').isNotEmpty)
          .toList();
      final resultats = <Map<String, dynamic>>[];
      var erreurPartielle = false;

      // Limite la concurrence à six requêtes pour réduire la latence sans
      // provoquer une rafale de connexions si le membre a beaucoup d'épreuves.
      for (var debut = 0; debut < quiz.length; debut += 6) {
        final lot = quiz.skip(debut).take(6).toList();
        final lectures = await Future.wait(lot.map((competition) async {
          final id = competition['id'].toString();
          try {
            final tentatives = await api.fetchMesTentativesQuiz(id);
            return <String, dynamic>{'competition': competition, 'tentatives': tentatives};
          } catch (_) {
            erreurPartielle = true;
            return null;
          }
        }));
        for (final lecture in lectures) {
          if (lecture == null) continue;
          final competition = lecture['competition'] as Map<String, dynamic>;
          final id = competition['id'].toString();
          final tentatives = lecture['tentatives'] as List<Map<String, dynamic>>;
          for (final tentative in tentatives) {
            resultats.add({
              'competition_id': id,
              'titre': competition['titre']?.toString() ?? '',
              'score': tentative['score'],
              'total': tentative['total'],
              'statut': tentative['statut']?.toString() ?? '',
            });
          }
        }
      }
      if (!mounted) return;
      setState(() {
        _mesResultats = resultats;
        _mesResultatsErreur = erreurPartielle;
        _mesResultatsCharges = !erreurPartielle;
      });
    } catch (_) {
      if (mounted) setState(() {
        _mesResultatsErreur = true;
        _mesResultatsCharges = false;
      });
    } finally {
      if (mounted) setState(() => _mesResultatsEnChargement = false);
    }
  }

  /// Un seul point d'entrée Qualifications : voir les
  /// décisions, ou en enregistrer une. Remplace les deux
  /// boutons icônes quasi identiques de l'ancienne page.
  Future<void> _choisirQualification() async {
    if (api.role != 'admin_general') return;
    final choix = await showDialog<String>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(tr('Qualifications')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.fact_check_outlined),
              title: Text(tr('Voir les décisions')),
              onTap: () => Navigator.pop(dialogContext, 'voir'),
            ),
            ListTile(
              leading: const Icon(Icons.playlist_add_check_circle_outlined),
              title: Text(tr('Enregistrer une qualification')),
              onTap: () => Navigator.pop(dialogContext, 'enregistrer'),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: Text(tr('Annuler')),
          ),
        ],
      ),
    );
    if (choix == 'voir') {
      await _consulterQualifications();
    } else if (choix == 'enregistrer') {
      await _creerDecisionQualification();
    }
  }

  /// Section Organiser, à part, pour les organisateurs et
  /// l'administration générale seulement : six entrées
  /// libellées, plus d'icônes seules sans libellé.
  List<Widget> _sectionOrganiser() {
    Widget entree({
      required IconData icone,
      required String libelle,
      required VoidCallback? action,
    }) {
      return Card(
        margin: const EdgeInsets.only(bottom: 8),
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(14),
          side: const BorderSide(color: Color(0xFFE5E9F0)),
        ),
        child: ListTile(
          leading: Icon(icone, color: const Color(0xFFB47B17)),
          title: Text(libelle),
          trailing: const Icon(Icons.chevron_right),
          onTap: action,
        ),
      );
    }

    final admin = api.role == 'admin_general';
    return [
      const SizedBox(height: 24),
      _titreSection(tr('Organiser')),
      const SizedBox(height: 8),
      if (_peutOrganiser)
        entree(
          icone: Icons.add_circle_outline,
          libelle: tr('Créer une compétition'),
          action: _action ? null : _creerCompetition,
        ),
      if (admin)
        entree(
          icone: Icons.calendar_month_outlined,
          libelle: tr('Créer une saison'),
          action: _action ? null : _creerSaison,
        ),
      if (admin)
        entree(
          icone: Icons.timeline_outlined,
          libelle: tr('Modifier la phase annuelle'),
          action: _action ? null : _changerPhaseSaison,
        ),
      if (admin)
        entree(
          icone: Icons.account_tree_outlined,
          libelle: tr('Gérer les délégations'),
          action: _action ? null : _gererDelegations,
        ),
      if (admin)
        entree(
          icone: Icons.fact_check_outlined,
          libelle: tr('Qualifications'),
          action: _action ? null : _choisirQualification,
        ),
      if (admin)
        entree(
          icone: Icons.archive_outlined,
          libelle: tr('Archiver une saison'),
          action: _action ? null : _archiverSaison,
        ),
    ];
  }

  Widget _carteCompetition(Map<String, dynamic> c) {
    final discipline = switch (c['discipline']) {
      'quiz_biblique' => tr('Quiz biblique'),
      'football' => tr('Football'),
      _ => tr('Autre'),
    };
    final statut = switch (c['statut']) {
      'ouverte' => tr('Inscriptions ouvertes'),
      'en_cours' => tr('En cours'),
      'terminee' => tr('Terminée'),
      _ => c['statut']?.toString() ?? '',
    };
    final ouverte = c['statut'] == 'ouverte';
    final saison = c['saison']?.toString() ?? '';
    final saisonArchivee = c['saison_statut'] == 'archivee';
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: const BorderSide(color: Color(0xFFE5E9F0)),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: () => Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => PageDetailCompetition(competition: c),
        )),
        child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Row(children: [
            const Icon(Icons.emoji_events_outlined, color: Color(0xFFB47B17)),
            const SizedBox(width: 8),
            Expanded(child: Text(discipline, style: const TextStyle(
              color: Color(0xFFB47B17), fontWeight: FontWeight.w700))),
            Text(statut, style: const TextStyle(fontSize: 12, color: Colors.black54)),
          ]),
          if (c['discipline'] == 'football') ...[
            const SizedBox(height: 4),
            Text(
              c['mode_football'] == 'recreatif'
                  ? tr('Football récréatif · hors classement national')
                  : tr('Football compétitif'),
              style: const TextStyle(fontSize: 12, color: Colors.black54),
            ),
          ],
          const SizedBox(height: 8),
          Text(c['titre']?.toString() ?? '',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700,
              color: PaletteNouvelle.bleuNuit)),
          if ((c['description'] ?? '').toString().isNotEmpty) ...[
            const SizedBox(height: 5),
            Text(c['description'].toString()),
          ],
          if ((c['delegation'] ?? '').toString().isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(c['delegation'].toString(), style: const TextStyle(color: Colors.black54)),
          ],
          if (saison.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(
              saisonArchivee ? '$saison · ${tr('Archivée')}' : saison,
              style: TextStyle(
                color: saisonArchivee ? const Color(0xFF8A5A13) : Colors.black54,
                fontWeight: saisonArchivee ? FontWeight.w600 : FontWeight.normal,
              ),
            ),
          ],
          if (ouverte) ...[
            const SizedBox(height: 12),
            Align(alignment: Alignment.centerRight,
              child: FilledButton.icon(
                onPressed: _action ? null : () => _inscrire(c),
                icon: const Icon(Icons.how_to_reg_outlined),
                label: Text(tr('Participer')),
              )),
          ],
        ]),
        ),
      ),
    );
  }
}
