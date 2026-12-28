// Jeux : Quiz du jour, Compétitions, Matchs et Suggéré pour toi.
// Maquette reconstruite, 6 déc. 2026. Deux cartes de jeu
// seulement, plus les matchs entre membres. L'ancien nom de la
// compétition a disparu. La création et la gestion vivent dans
// l'Espace structure, admin seulement, mode organisateur.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../models.dart';
import '../ux_global.dart';
import 'lecteur_quiz.dart';
import 'page_accueil.dart' show ActiviteAVenir;
import 'page_classements_nationaux.dart';
import 'page_detail_competition.dart';
import 'page_matchs.dart';
import 'page_questionnaires_camp.dart';
import 'palette.dart';
import 'themes_jeux.dart';
import 'smart.dart' show RetourEcrit;

class PageCompetitions extends StatefulWidget {
  const PageCompetitions({
    super.key,
    this.quizJour,
    this.quizJourFait = false,
    this.onQuizJourTermine,
    this.activites = const [],
    this.organiserSeul = false,
    this.onAjouterQuestionQuiz,
    this.onGererQuestionsQuiz,
  });

  /// Session mélangée du jour, 10 questions, la même pour tous.
  final Quiz? quizJour;

  /// Quiz du jour déjà joué aujourd'hui, une seule session par jour.
  final bool quizJourFait;

  /// Appelé une fois, à la fin du Quiz du jour joué depuis Jeux.
  final void Function(int score, int total)? onQuizJourTermine;

  /// Camps et retraites, pour le contexte Suggéré.
  final List<ActiviteAVenir> activites;

  /// Mode organisateur, ouvert depuis l'Espace structure : seule
  /// la section Organiser, admin seulement, sans le jeu.
  final bool organiserSeul;

  /// Gestion des questions ajoutées au quiz du jour, admin seulement.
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
  var _delegations = <Map<String, dynamic>>[];
  var _campsNationaux = <Map<String, dynamic>>[];
  String? _saisonId;
  String? _evenementId;

  /// Suggestions et service de thèmes, vue membre.
  final _themes = ServiceThemesJeux();
  var _suggestions = <SuggestionJeux>[];

  bool get _peutOrganiser =>
      api.role == 'admin_general' ||
      api.fonctionAdmin == 'responsable_competitions' ||
      _delegations.any((d) => d['est_responsable'] == true);

  @override
  void initState() {
    super.initState();
    if (widget.organiserSeul) {
      _charger();
    } else {
      _chargerJeux();
    }
  }

  /// Contextes camp et retraite, depuis les activités de l'accueil.
  List<ContexteCamp> get _contextesCamp => [
        for (final a in widget.activites)
          if (a.type == 'camp' || a.type == 'retraite')
            ContexteCamp(
              evenementId: a.evenementId,
              titre: a.titre,
              description: a.description,
              type: a.type,
              dateDebut: a.dateDebut,
              dateFin: a.dateFin,
            ),
      ];

  /// Vue membre : suggestions locales, camp en cours en premier.
  /// Aucune donnée personnelle ne part vers le serveur ici.
  Future<void> _chargerJeux() async {
    final camp = campEnCours(_contextesCamp, DateTime.now());
    var questionnairesCamp = <SuggestionJeux>[];
    if (camp != null) {
      try {
        final lignes = await api.fetchQuestionnairesCamp(camp.evenementId);
        for (final ligne in lignes) {
          final type = ligne['type']?.toString() ?? '';
          final reference = ligne['reference']?.toString() ?? '';
          if (type == 'personnage') {
            final quiz = _themes.quizPersonnage(reference, currentLang);
            if (quiz != null) {
              questionnairesCamp.add(SuggestionJeux(
                titre: quiz.character,
                raison: '',
                quiz: quiz,
              ));
            }
          } else if (type == 'competition') {
            try {
              final competition = await api.fetchCompetition(reference);
              final titre = competition['titre']?.toString() ?? '';
              if (titre.isNotEmpty) {
                questionnairesCamp.add(SuggestionJeux(
                  titre: titre,
                  raison: '',
                  competitionId: reference,
                ));
              }
            } catch (_) {}
          }
        }
      } catch (_) {
        // Les questionnaires du camp sont facultatifs pour Suggéré.
      }
    }
    final suggestions = await _themes.suggestions(
      camp: camp,
      questionnairesCamp: questionnairesCamp,
      quizJour: widget.quizJour,
    );
    if (mounted) {
      setState(() {
        _suggestions = suggestions;
      });
    }
  }

  /// Mode organisateur : saisons, camps Kairos et délégations,
  /// pour les formulaires de création. Les compétitions ne sont
  /// plus listées ici, elles vivent dans PageListeCompetitions.
  Future<void> _charger() async {
    if (mounted)
      setState(() {
        _chargement = true;
        _erreur = false;
      });
    try {
      final saisons = await api.fetchCompetitionSaisons();
      var campsNationaux = <Map<String, dynamic>>[];
      try {
        campsNationaux = (await api.fetchEvenements())
            .where((evenement) => evenement['est_kairos'] == true)
            .toList();
      } catch (_) {
        // La liste des camps est facultative pour organiser.
      }
      final delegations = await api.fetchCompetitionDelegations();
      if (!mounted) return;
      setState(() {
        _saisons = saisons;
        _campsNationaux = campsNationaux;
        _delegations = delegations;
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

  void _message(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(texte)));
  }

  /// Suivi des finales : le camp Kairos en cours, sinon le premier,
  /// puis la synthèse des finales pour ce camp.
  void _suiviFinalesCamp() {
    if (_campsNationaux.isEmpty) return;
    final maintenant = DateTime.now();
    final enCours = _campsNationaux.where((camp) {
      final debut = DateTime.tryParse(camp['date_debut']?.toString() ?? '');
      final fin = DateTime.tryParse(camp['date_fin']?.toString() ?? '');
      if (debut == null || fin == null) return false;
      return !maintenant.isBefore(debut) && !maintenant.isAfter(fin);
    }).toList();
    final camp = enCours.isNotEmpty ? enCours.first : _campsNationaux.first;
    setState(() => _evenementId = camp['id']?.toString());
    _afficherSyntheseCampNational();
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
            width: 420,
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
                      _indicateurSynthese(
                          tr('Épreuves'), synthese['total_epreuves']),
                      _indicateurSynthese(
                          tr('Homologuées'), synthese['homologues']),
                      _indicateurSynthese(tr('En attente'),
                          synthese['en_attente_homologation']),
                      _indicateurSynthese(tr('Inscriptions aux épreuves'),
                          synthese['participants_competition']),
                      _indicateurSynthese(tr('Résultats quiz'),
                          synthese['resultats_quiz_soumis']),
                      _indicateurSynthese(tr('Tentatives quiz en cours'),
                          synthese['tentatives_quiz_en_cours']),
                      _indicateurSynthese(tr('Contestations quiz en attente'),
                          synthese['contestations_quiz_en_attente']),
                      _indicateurSynthese(tr('Matchs validés'),
                          synthese['rencontres_validees']),
                      _indicateurSynthese(tr('Matchs non résolus'),
                          synthese['rencontres_non_resolues']),
                      _indicateurSynthese(tr('Décisions de qualification'),
                          synthese['decisions_qualification']),
                    ],
                  ),
                  const SizedBox(height: 16),
                  Text(tr('Épreuves rattachées'),
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                  if (epreuves.isEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 8),
                      child: Text(tr(
                          'Aucune épreuve n’est encore rattachée à cet événement.')),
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

  Future<void> _creerCompetition() async {
    if (_saisons.isEmpty) {
      _message(tr(
          'Aucune saison disponible. Demandez à l’administration nationale d’ouvrir une saison.'));
      return;
    }
    final titre = TextEditingController();
    final description = TextEditingController();
    var saisonId = _saisons.first['id'].toString();
    var discipline = 'quiz_biblique';
    var modeFootball = 'competitif';
    String? evenementId;
    final delegationsResponsable =
        _delegations.where((d) => d['est_responsable'] == true).toList();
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
                TextField(
                    controller: titre,
                    maxLength: 160,
                    decoration: InputDecoration(labelText: tr('Titre'))),
                TextField(
                    controller: description,
                    maxLines: 3,
                    maxLength: 1000,
                    decoration: InputDecoration(labelText: tr('Description'))),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: saisonId,
                  decoration: InputDecoration(labelText: tr('Saison')),
                  items: _saisons
                      .map((s) => DropdownMenuItem(
                            value: s['id'].toString(),
                            child: Text(s['nom']?.toString() ?? ''),
                          ))
                      .toList(),
                  onChanged: (v) {
                    if (v != null) rafraichir(() => saisonId = v);
                  },
                ),
                if (api.role == 'admin_general' &&
                    _campsNationaux.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String?>(
                    value: evenementId,
                    decoration: InputDecoration(
                        labelText: tr('Rattacher au Camp National')),
                    items: [
                      DropdownMenuItem<String?>(
                        value: null,
                        child: Text(tr('Compétition indépendante')),
                      ),
                      ..._campsNationaux
                          .map((camp) => DropdownMenuItem<String?>(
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
                if (delegationsResponsable.isNotEmpty &&
                    evenementId == null) ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String?>(
                    value: delegationId,
                    decoration: InputDecoration(
                        labelText: tr('Délégation organisatrice')),
                    items: [
                      if (api.role == 'admin_general' ||
                          api.fonctionAdmin == 'responsable_competitions')
                        DropdownMenuItem<String?>(
                            value: null,
                            child: Text(tr('Compétition de structure'))),
                      ...delegationsResponsable
                          .map((d) => DropdownMenuItem<String?>(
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
                    DropdownMenuItem(
                        value: 'quiz_biblique',
                        child: Text(tr('Quiz biblique'))),
                    DropdownMenuItem(
                        value: 'football', child: Text(tr('Football'))),
                    DropdownMenuItem(value: 'autre', child: Text(tr('Autre'))),
                  ],
                  onChanged: (v) {
                    if (v != null) rafraichir(() => discipline = v);
                  },
                ),
                if (discipline == 'football') ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String>(
                    value: modeFootball,
                    decoration:
                        InputDecoration(labelText: tr('Type de football')),
                    items: [
                      DropdownMenuItem(
                          value: 'recreatif',
                          child: Text(tr('Récréatif — matchs amicaux'))),
                      DropdownMenuItem(
                          value: 'competitif',
                          child:
                              Text(tr('Compétitif — tournoi / championnat'))),
                    ],
                    onChanged: (v) {
                      if (v != null) rafraichir(() => modeFootball = v);
                    },
                  ),
                  const SizedBox(height: 6),
                  Text(
                    modeFootball == 'recreatif'
                        ? tr(
                            'Les matchs récréatifs restent hors homologation et du classement national.')
                        : tr(
                            'Le football compétitif peut suivre le parcours de validation et d’homologation.'),
                    style:
                        const TextStyle(fontSize: 12, color: Color(0xFF54626F)),
                  ),
                ],
              ],
            ),
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(dialogContext, false),
                child: Text(tr('Annuler'))),
            FilledButton(
                onPressed: () => Navigator.pop(dialogContext, true),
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
      _message(e is ApiException
          ? e.message
          : tr('Création impossible pour le moment.'));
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
                  children: _delegations
                      .map((d) => ListTile(
                            contentPadding: EdgeInsets.zero,
                            leading: const Icon(Icons.account_tree_outlined),
                            title: Text(d['nom']?.toString() ?? ''),
                            subtitle: Text(
                                '${d['niveau'] ?? ''} · ${d['code'] ?? ''}'),
                            trailing: IconButton(
                              tooltip: tr('Affecter un membre'),
                              icon: const Icon(Icons.person_add_alt_1),
                              onPressed: () {
                                Navigator.pop(dialogContext);
                                _affecterMembreDelegation(d);
                              },
                            ),
                          ))
                      .toList(),
                ),
        ),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(dialogContext),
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
          final parents = _delegations
              .where((d) =>
                  (niveau == 'regional' && d['niveau'] == 'national') ||
                  (niveau == 'local' && d['niveau'] == 'regional'))
              .toList();
          if (!parents.any((d) => d['id'].toString() == parentId))
            parentId = null;
          return AlertDialog(
            title: Text(tr('Créer une délégation')),
            content: SingleChildScrollView(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                TextField(
                    controller: code,
                    textCapitalization: TextCapitalization.characters,
                    decoration: InputDecoration(labelText: tr('Code unique'))),
                TextField(
                    controller: nom,
                    decoration:
                        InputDecoration(labelText: tr('Nom de la délégation'))),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: niveau,
                  decoration: InputDecoration(labelText: tr('Niveau')),
                  items: [
                    DropdownMenuItem(
                        value: 'national', child: Text(tr('National'))),
                    DropdownMenuItem(
                        value: 'regional', child: Text(tr('Régional'))),
                    DropdownMenuItem(value: 'local', child: Text(tr('Local'))),
                  ],
                  onChanged: (v) => rafraichir(() {
                    niveau = v ?? 'national';
                    parentId = null;
                  }),
                ),
                if (niveau != 'national') ...[
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String>(
                    value: parentId,
                    decoration:
                        InputDecoration(labelText: tr('Délégation parente')),
                    items: parents
                        .map((d) => DropdownMenuItem(
                              value: d['id'].toString(),
                              child: Text(d['nom']?.toString() ?? ''),
                            ))
                        .toList(),
                    onChanged: (v) => rafraichir(() => parentId = v),
                  ),
                ],
              ]),
            ),
            actions: [
              TextButton(
                  onPressed: () => Navigator.pop(dialogContext, false),
                  child: Text(tr('Annuler'))),
              FilledButton(
                  onPressed: () => Navigator.pop(dialogContext, true),
                  child: Text(tr('Enregistrer'))),
            ],
          );
        },
      ),
    );
    if (ok == true && mounted) {
      try {
        await api.creerDelegation(
          code: code.text.trim(),
          nom: nom.text.trim(),
          niveau: niveau,
          parentId: parentId,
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

  Future<void> _affecterMembreDelegation(
      Map<String, dynamic> delegation) async {
    try {
      final membres =
          await api.fetchAdminMembres(inclureSansEtablissement: true);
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
                items: membres
                    .map((m) => DropdownMenuItem(
                          value: m['id'].toString(),
                          child: Text(
                              '${m['nom_complet'] ?? ''} · ${m['matricule'] ?? ''}',
                              overflow: TextOverflow.ellipsis),
                        ))
                    .toList(),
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
              TextButton(
                  onPressed: () => Navigator.pop(dialogContext, false),
                  child: Text(tr('Annuler'))),
              FilledButton(
                  onPressed: membreId == null
                      ? null
                      : () => Navigator.pop(dialogContext, true),
                  child: Text(tr('Confirmer'))),
            ],
          ),
        ),
      );
      if (ok == true && membreId != null) {
        await api.affecterMembreDelegation(
          delegationId: delegation['id'].toString(),
          membreId: membreId!,
        );
        if (responsable) {
          await api.nommerResponsableDelegation(
            delegationId: delegation['id'].toString(),
            membreId: membreId!,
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
                TextField(
                    controller: nom,
                    decoration: InputDecoration(labelText: tr('Nom'))),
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
                  Text(erreurOrdre!,
                      style: const TextStyle(color: Color(0xFFB3261E))),
                ],
              ],
            ),
            actions: [
              TextButton(
                  onPressed: () => Navigator.pop(dialogContext, false),
                  child: Text(tr('Annuler'))),
              FilledButton(
                  onPressed: () {
                    if (dateDebut != null &&
                        dateFin != null &&
                        dateFin!.isBefore(dateDebut!)) {
                      actualiser(() {
                        erreurOrdre = tr(
                            'La date de fin doit être après la date de début.');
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
          nom: nom.text.trim(),
          dateDebut: debut.text.trim(),
          dateFin: fin.text.trim(),
        );
        _message(tr('Saison créée.'));
        await _charger();
      } catch (e) {
        _message(e is ApiException
            ? e.message
            : tr('Création impossible pour le moment.'));
      }
    }
    nom.dispose();
    debut.dispose();
    fin.dispose();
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
            actualiser(() {
              chargement = true;
              erreur = null;
            });
            try {
              final rows =
                  await api.fetchQualificationsCompetitionSaison(saisonId);
              if (!dialogContext.mounted) return;
              actualiser(() {
                decisions = rows;
                chargement = false;
              });
            } catch (e) {
              if (!dialogContext.mounted) return;
              actualiser(() {
                erreur = e is ApiException
                    ? e.message
                    : tr('Impossible de charger les décisions.');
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
              width: 420,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  DropdownButtonFormField<String>(
                    value: saisonId,
                    isExpanded: true,
                    decoration: InputDecoration(labelText: tr('Saison')),
                    items: _saisons
                        .map((s) => DropdownMenuItem(
                              value: s['id'].toString(),
                              child: Text(s['nom']?.toString() ?? ''),
                            ))
                        .toList(),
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
                  if (chargement)
                    const Padding(
                      padding: EdgeInsets.all(24),
                      child: CircularProgressIndicator(),
                    ),
                  if (!chargement && erreur != null)
                    Text(erreur!,
                        style: const TextStyle(color: Color(0xFFB3261E))),
                  if (!chargement && erreur == null && decisions.isEmpty)
                    Padding(
                      padding: const EdgeInsets.all(20),
                      child: Text(
                          tr('Aucune décision enregistrée pour cette saison.')),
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
                              ? tr('Quiz biblique')
                              : tr('Football');
                          final candidat = d['cible_type'] == 'membre'
                              ? d['membre']?.toString() ??
                                  d['membre_id']?.toString() ??
                                  ''
                              : d['equipe']?.toString() ??
                                  d['equipe_id']?.toString() ??
                                  '';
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
      actualiser(() {
        chargement = true;
        candidatsCharges = false;
        erreur = null;
        candidats = [];
        candidatId = null;
      });
      try {
        final competition =
            competitions.firstWhere((c) => c['id'].toString() == id);
        if (competition['discipline'] == 'quiz_biblique') {
          cibleType = 'membre';
          final tentatives = await api.fetchTentativesQuizAdministration(id);
          final uniques = <String, Map<String, dynamic>>{};
          for (final t in tentatives) {
            final membreId = t['membre_id']?.toString() ?? '';
            if (membreId.isEmpty ||
                !['soumise', 'expiree'].contains(t['statut']) ||
                t['score'] == null) continue;
            uniques.putIfAbsent(
                membreId,
                () => {
                      'id': membreId,
                      'nom': t['nom_complet']?.toString() ?? membreId
                    });
          }
          candidats = uniques.values.toList()
            ..sort(
                (a, b) => a['nom'].toString().compareTo(b['nom'].toString()));
        } else if (competition['discipline'] == 'football') {
          cibleType = 'equipe';
          // Le classement ne contient que les équipes de la compétition ;
          // seules celles ayant joué au moins une rencontre validée sont candidates.
          final classement = await api.fetchClassementFootball(id);
          candidats = classement
              .where((e) =>
                  (e['joues'] as num?)?.toInt() != null &&
                  (e['joues'] as num).toInt() > 0)
              .map((e) => {
                    'id': e['equipe_id'].toString(),
                    'nom': e['nom']?.toString() ?? e['equipe_id'].toString(),
                  })
              .toList();
        }
        if (!dialogContext.mounted || versionRequete != requeteCandidats)
          return;
        actualiser(() {
          candidatId =
              candidats.isEmpty ? null : candidats.first['id'].toString();
          chargement = false;
          candidatsCharges = true;
        });
      } catch (e) {
        if (!dialogContext.mounted || versionRequete != requeteCandidats)
          return;
        actualiser(() {
          erreur = e is ApiException
              ? e.message
              : tr('Impossible de charger les candidats.');
          chargement = false;
          candidatsCharges = true;
        });
      }
    }

    try {
      competitions = (await api.fetchCompetitions(saisonId: saisonId))
          .where((c) =>
              c['statut'] == 'terminee' &&
              c['statut_homologation'] == 'homologuee' &&
              c['compte_classement_national'] == true &&
              ['quiz_biblique', 'football'].contains(c['discipline']))
          .toList();
      if (competitions.isNotEmpty)
        competitionId = competitions.first['id'].toString();
      chargement = false;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => StatefulBuilder(
          builder: (dialogContext, actualiser) {
            if (competitionId != null &&
                !candidatsCharges &&
                !chargement &&
                erreur == null) {
              Future.microtask(() =>
                  chargerCandidats(competitionId!, dialogContext, actualiser));
            }
            return AlertDialog(
              title: Text(tr('Enregistrer une décision de qualification')),
              content: SizedBox(
                width: 420,
                child: SingleChildScrollView(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      DropdownButtonFormField<String>(
                        value: saisonId,
                        isExpanded: true,
                        decoration: InputDecoration(labelText: tr('Saison')),
                        items: _saisons
                            .map((s) => DropdownMenuItem(
                                value: s['id'].toString(),
                                child: Text(s['nom']?.toString() ?? '')))
                            .toList(),
                        onChanged: enregistrement
                            ? null
                            : (v) async {
                                if (v == null) return;
                                requeteCandidats++;
                                actualiser(() {
                                  saisonId = v;
                                  competitionId = null;
                                  competitions = [];
                                  candidats = [];
                                  candidatId = null;
                                  chargement = true;
                                  candidatsCharges = false;
                                  erreur = null;
                                });
                                try {
                                  final rows =
                                      await api.fetchCompetitions(saisonId: v);
                                  actualiser(() {
                                    competitions = rows
                                        .where((c) =>
                                            c['statut'] == 'terminee' &&
                                            c['statut_homologation'] ==
                                                'homologuee' &&
                                            c['compte_classement_national'] ==
                                                true &&
                                            ['quiz_biblique', 'football']
                                                .contains(c['discipline']))
                                        .toList();
                                    competitionId = competitions.isEmpty
                                        ? null
                                        : competitions.first['id'].toString();
                                    candidatsCharges = false;
                                    chargement = false;
                                  });
                                  if (competitionId != null)
                                    await chargerCandidats(competitionId!,
                                        dialogContext, actualiser);
                                } catch (e) {
                                  actualiser(() {
                                    erreur = e is ApiException
                                        ? e.message
                                        : tr(
                                            'Impossible de charger les compétitions.');
                                    chargement = false;
                                  });
                                }
                              },
                      ),
                      const SizedBox(height: 12),
                      if (competitions.isEmpty && !chargement)
                        Text(tr(
                            'Aucune compétition terminée et homologuée pour cette saison.')),
                      if (competitions.isNotEmpty)
                        DropdownButtonFormField<String>(
                          value: competitionId,
                          isExpanded: true,
                          decoration: InputDecoration(
                              labelText: tr('Compétition source')),
                          items: competitions
                              .map((c) => DropdownMenuItem(
                                    value: c['id'].toString(),
                                    child: Text(
                                        '${c['titre'] ?? ''} · ${c['discipline'] == 'football' ? tr('Football') : tr('Quiz biblique')}',
                                        overflow: TextOverflow.ellipsis),
                                  ))
                              .toList(),
                          onChanged: enregistrement
                              ? null
                              : (v) {
                                  if (v == null) return;
                                  actualiser(() {
                                    competitionId = v;
                                    candidats = [];
                                    candidatId = null;
                                    chargement = true;
                                    candidatsCharges = false;
                                    erreur = null;
                                  });
                                  chargerCandidats(
                                      v, dialogContext, actualiser);
                                },
                        ),
                      if (chargement)
                        const Padding(
                            padding: EdgeInsets.all(16),
                            child: CircularProgressIndicator()),
                      if (erreur != null)
                        Text(erreur!,
                            style: const TextStyle(color: Color(0xFFB3261E))),
                      if (!chargement && candidats.isNotEmpty)
                        DropdownButtonFormField<String>(
                          value: candidatId,
                          isExpanded: true,
                          decoration: InputDecoration(
                              labelText: cibleType == 'membre'
                                  ? tr('Participant')
                                  : tr('Équipe')),
                          items: candidats
                              .map((c) => DropdownMenuItem(
                                  value: c['id'].toString(),
                                  child: Text(c['nom'].toString(),
                                      overflow: TextOverflow.ellipsis)))
                              .toList(),
                          onChanged: enregistrement
                              ? null
                              : (v) => actualiser(() => candidatId = v),
                        ),
                      if (!chargement &&
                          competitionId != null &&
                          candidats.isEmpty &&
                          erreur == null)
                        Text(tr(
                            'Aucun candidat éligible trouvé pour cette compétition.')),
                      const SizedBox(height: 12),
                      DropdownButtonFormField<String>(
                        value: decision,
                        decoration: InputDecoration(labelText: tr('Décision')),
                        items: [
                          DropdownMenuItem(
                              value: 'qualifie', child: Text(tr('Qualifié'))),
                          DropdownMenuItem(
                              value: 'non_qualifie',
                              child: Text(tr('Non qualifié'))),
                          DropdownMenuItem(
                              value: 'reserve', child: Text(tr('Réserve'))),
                        ],
                        onChanged: enregistrement
                            ? null
                            : (v) {
                                if (v != null) actualiser(() => decision = v);
                              },
                      ),
                      const SizedBox(height: 12),
                      TextField(
                          controller: motif,
                          minLines: 3,
                          maxLines: 5,
                          enabled: !enregistrement,
                          onChanged: (_) => actualiser(() {}),
                          decoration: InputDecoration(
                              labelText: tr('Motif obligatoire'),
                              hintText: tr(
                                  'Précisez la justification de la décision.'),
                              border: const OutlineInputBorder())),
                      const SizedBox(height: 8),
                      Text(
                          tr('La décision est manuelle et historisée. Aucun quota ni classement automatique n’est appliqué.'),
                          style: Theme.of(dialogContext).textTheme.bodySmall),
                    ],
                  ),
                ),
              ),
              actions: [
                TextButton(
                    onPressed: enregistrement
                        ? null
                        : () => Navigator.pop(dialogContext),
                    child: Text(tr('Annuler'))),
                FilledButton(
                  onPressed: enregistrement ||
                          chargement ||
                          competitionId == null ||
                          candidatId == null ||
                          motif.text.trim().length < 5
                      ? null
                      : () async {
                          actualiser(() => enregistrement = true);
                          try {
                            await api.enregistrerQualificationCompetitionSaison(
                              saisonId: saisonId,
                              competitionId: competitionId!,
                              cibleType: cibleType,
                              membreId:
                                  cibleType == 'membre' ? candidatId : null,
                              equipeId:
                                  cibleType == 'equipe' ? candidatId : null,
                              decision: decision,
                              motif: motif.text.trim(),
                            );
                            if (dialogContext.mounted)
                              Navigator.pop(dialogContext);
                            _message(
                                tr('Décision de qualification enregistrée.'));
                          } catch (e) {
                            actualiser(() => enregistrement = false);
                            _message(e is ApiException
                                ? e.message
                                : tr('Enregistrement impossible.'));
                          }
                        },
                  child: enregistrement
                      ? const SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(strokeWidth: 2))
                      : Text(tr('Enregistrer')),
                ),
              ],
            );
          },
        ),
      );
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : tr('Chargement des compétitions impossible.'));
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
                items: _saisons
                    .map((s) => DropdownMenuItem(
                          value: s['id'].toString(),
                          child: Text(s['nom']?.toString() ?? ''),
                        ))
                    .toList(),
                onChanged: (v) {
                  if (v == null) return;
                  final saison =
                      _saisons.firstWhere((s) => s['id'].toString() == v);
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
                  DropdownMenuItem(
                      value: 'preparation', child: Text(tr('Préparation'))),
                  DropdownMenuItem(
                      value: 'competitions_delegations',
                      child: Text(tr('Compétitions des délégations'))),
                  DropdownMenuItem(
                      value: 'qualifications_nationales',
                      child: Text(tr('Qualifications nationales'))),
                  DropdownMenuItem(
                      value: 'finales_camp_national',
                      child: Text(tr('Finales du Camp National'))),
                ],
                onChanged: (v) {
                  if (v != null) actualiser(() => phase = v);
                },
              ),
              const SizedBox(height: 8),
              Text(
                tr('La phase indique l’avancement de la saison. Elle ne détermine pas automatiquement les qualifiés.'),
                style: const TextStyle(fontSize: 12, color: Color(0xFF54626F)),
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
                child: Text(tr('Annuler'))),
            FilledButton(
                onPressed: () => Navigator.pop(ctx, true),
                child: Text(tr('Enregistrer'))),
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
    final candidates =
        _saisons.where((s) => s['statut'] != 'archivee').toList();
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
              Text(tr(
                  'L’archivage est possible uniquement si toutes les compétitions sont terminées ou annulées et si aucune homologation ne reste en attente. Les résultats homologués resteront consultables dans les archives.')),
              const SizedBox(height: 12),
              DropdownButtonFormField<String>(
                value: saisonId,
                decoration: InputDecoration(labelText: tr('Saison à archiver')),
                items: candidates
                    .map((s) => DropdownMenuItem(
                          value: s['id'].toString(),
                          child: Text(s['nom']?.toString() ?? ''),
                        ))
                    .toList(),
                onChanged: (v) {
                  if (v != null) actualiser(() => saisonId = v);
                },
              ),
            ],
          ),
          actions: [
            TextButton(
                onPressed: () => Navigator.pop(ctx, false),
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
      _message(tr(
          'Saison archivée. Ses résultats restent accessibles via le filtre des saisons.'));
      await _charger();
    } catch (e) {
      _message(e is ApiException
          ? e.message
          : tr('Archivage impossible pour le moment.'));
    } finally {
      if (mounted) setState(() => _action = false);
    }
  }

  @override

  /// Onglet affiché : 0 Jouer, 1 Compétitions, 2 Classements.
  /// L'administration ne vit plus dans ces onglets : elle est
  /// dans la section Organiser, en bas de page, pour les
  /// organisateurs et l'administration générale seulement.
  /// Accueil Jeux, maquette reconstruite : deux cartes de jeu,
  /// une carte Matchs, la note admin, puis Suggéré pour toi.
  /// En mode organisateur, seule la section Organiser.
  Widget build(BuildContext context) {
    if (widget.organiserSeul) {
      return Scaffold(
        backgroundColor: CouleursTheme.fond(context),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(tr('Jeux et Compétitions')),
          // Titre blanc du thème global sur fond blanc : illisible.
          // Style explicite, encre du thème, bleu nuit en clair.
          titleTextStyle:
              Ux.title(size: 18, color: CouleursTheme.encre(context)),
          backgroundColor: CouleursTheme.fond(context),
          foregroundColor: CouleursTheme.encre(context),
          elevation: 0,
        ),
        body: RefreshIndicator(
          onRefresh: _charger,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
            children: [
              if (_chargement)
                const Center(
                  child: Padding(
                    padding: EdgeInsets.all(28),
                    child: CircularProgressIndicator(),
                  ),
                )
              else if (_erreur)
                Center(
                  child: Column(children: [
                    Text(tr('Impossible de charger.')),
                    TextButton(
                      onPressed: _charger,
                      child: Text(tr('Réessayer')),
                    ),
                  ]),
                )
              else if (_organisateurVisible)
                ..._sectionOrganiser(),
            ],
          ),
        ),
      );
    }
    return RefreshIndicator(
      onRefresh: _chargerJeux,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 120),
        children: [
          Text(
            tr('Jeux'),
            style: TextStyle(
              fontSize: 22,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 16),
          _carteQuizJour(),
          const SizedBox(height: 12),
          _carteCompetitions(),
          const SizedBox(height: 12),
          _carteMatchs(),
          const SizedBox(height: 12),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(
                Icons.lock_outline,
                size: 17,
                color: CouleursTheme.doux(context),
              ),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  tr('Créer une compétition se fait dans l’Espace structure.'),
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
              ),
            ],
          ),
          const SizedBox(height: 20),
          _titreSection(tr('Suggéré pour toi')),
          const SizedBox(height: 8),
          if (_suggestions.isEmpty)
            Text(
              tr('Joue pour recevoir des suggestions.'),
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
          for (final suggestion in _suggestions) _carteSuggestion(suggestion),
        ],
      ),
    );
  }

  bool get _organisateurVisible =>
      _peutOrganiser || api.role == 'admin_general';

  /// Quiz du jour : carte bleu nuit, un toucher pour commencer.
  /// Une seule session par jour, puis « Reviens demain ».
  Widget _carteQuizJour() {
    final quiz = widget.quizJour;
    final fait = widget.quizJourFait || quiz == null;
    return _grandeCarte(
      gradient: const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [Color(0xFF12315E), PaletteNouvelle.bleuNuit],
      ),
      icone: Icons.schedule_outlined,
      couleurIcone: PaletteNouvelle.orLogo,
      titre: tr('Quiz du jour'),
      titreCouleur: Colors.white,
      texte: tr('10 questions, une fois par jour.'),
      texteCouleur: Colors.white.withValues(alpha: 0.85),
      action: fait ? tr('Reviens demain') : tr('Commencer'),
      actif: !fait,
      onTap: () async {
        if (quiz == null) return;
        await Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => LecteurQuiz(
            quiz: quiz,
            titre: tr('Quiz du jour'),
            boutonFin: tr('Rejouer demain'),
            onFin: () => Navigator.of(context).pop(),
            onTermine: (score, total, niveau) async {
              widget.onQuizJourTermine?.call(score, total);
              for (final nom in {
                for (final q in quiz.questions) q.character,
              }) {
                await _themes.enregistrerQuizJoue(nom);
              }
            },
          ),
        ));
        _chargerJeux();
      },
    );
  }

  /// Compétitions : carte or, Quiz biblique contre les autres membres.
  Widget _carteCompetitions() {
    return _grandeCarte(
      gradient: const LinearGradient(
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
        colors: [Color(0xFFE3B93E), PaletteNouvelle.orLogo],
      ),
      icone: Icons.emoji_events_outlined,
      couleurIcone: PaletteNouvelle.bleuNuit,
      titre: tr('Compétitions'),
      titreCouleur: PaletteNouvelle.bleuNuit,
      texte: tr('Quiz biblique contre les autres membres.'),
      texteCouleur: PaletteNouvelle.bleuNuit.withValues(alpha: 0.85),
      action: tr('Voir la liste'),
      actif: true,
      onTap: () {
        Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => const PageListeCompetitions(),
        ));
      },
    );
  }

  /// Matchs entre membres : défi, acceptation, mêmes questions,
  /// 10 niveaux. Écart à la maquette, ajout d'Axel du 6 déc.
  Widget _carteMatchs() {
    return _grandeCarte(
      fond: CouleursTheme.carte(context),
      bordure: CouleursTheme.ligne(context),
      icone: Icons.people_outline,
      couleurIcone: PaletteNouvelle.bleuNuit,
      titre: tr('Matchs'),
      titreCouleur: CouleursTheme.encre(context),
      texte: tr('Défie un membre, 10 niveaux.'),
      texteCouleur: CouleursTheme.doux(context),
      action: tr('Voir les matchs'),
      actif: true,
      onTap: () {
        Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => const PageMatchs(),
        ));
      },
    );
  }

  /// Grande carte tactile de la maquette : dégradé ou fond uni,
  /// icône en pastille, titre, texte, action en bas à droite.
  Widget _grandeCarte({
    Color? fond,
    Gradient? gradient,
    Color? bordure,
    required IconData icone,
    required Color couleurIcone,
    required String titre,
    required Color titreCouleur,
    required String texte,
    required Color texteCouleur,
    required String action,
    required bool actif,
    required VoidCallback onTap,
  }) {
    return Opacity(
      opacity: actif ? 1 : 0.6,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: actif ? onTap : null,
          borderRadius: BorderRadius.circular(20),
          child: Ink(
            decoration: BoxDecoration(
              color: gradient == null ? fond : null,
              gradient: gradient,
              borderRadius: BorderRadius.circular(20),
              border: bordure == null ? null : Border.all(color: bordure),
            ),
            child: Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(children: [
                    Container(
                      padding: const EdgeInsets.all(7),
                      decoration: BoxDecoration(
                        color: titreCouleur.withValues(alpha: 0.14),
                        shape: BoxShape.circle,
                      ),
                      child: Icon(icone, size: 21, color: couleurIcone),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        titre,
                        style: TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.w800,
                          color: titreCouleur,
                        ),
                      ),
                    ),
                  ]),
                  const SizedBox(height: 6),
                  Text(
                    texte,
                    style: TextStyle(fontSize: 14, color: texteCouleur),
                  ),
                  const SizedBox(height: 14),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.end,
                    children: [
                      Text(
                        action,
                        style: TextStyle(
                          fontSize: 14.5,
                          fontWeight: FontWeight.w800,
                          color: titreCouleur,
                        ),
                      ),
                      const SizedBox(width: 4),
                      Icon(
                        Icons.arrow_forward,
                        size: 16,
                        color: titreCouleur,
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  /// Une suggestion : titre, nombre de questions, raison en une ligne.
  /// Un toucher ouvre le questionnaire ou la compétition.
  Widget _carteSuggestion(SuggestionJeux suggestion) {
    final quiz = suggestion.quiz;
    final sousTitre = quiz == null
        ? tr('Compétition')
        : '${quiz.questions.length} ${tr('questions')}';
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        leading: Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: PaletteNouvelle.or.withValues(alpha: 0.18),
            shape: BoxShape.circle,
          ),
          child: Icon(
            quiz == null ? Icons.emoji_events_outlined : Icons.quiz_outlined,
            color: PaletteNouvelle.bleuNuit,
          ),
        ),
        title: Text(
          suggestion.titre,
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        subtitle: Text('$sousTitre · ${suggestion.raison}'),
        trailing: Icon(
          Icons.chevron_right,
          color: CouleursTheme.doux(context),
        ),
        onTap: () => _ouvrirSuggestion(suggestion),
      ),
    );
  }

  /// Ouvre une suggestion : le questionnaire, ou la compétition.
  Future<void> _ouvrirSuggestion(SuggestionJeux suggestion) async {
    final quiz = suggestion.quiz;
    if (quiz != null) {
      await Navigator.of(context).push(MaterialPageRoute(
        builder: (_) => LecteurQuiz(
          quiz: quiz,
          titre: suggestion.titre,
          boutonFin: tr('Retour aux Jeux'),
          onFin: () => Navigator.of(context).pop(),
          onTermine: (score, total, niveau) async {
            for (final nom in {
              for (final q in quiz.questions) q.character,
            }) {
              await _themes.enregistrerQuizJoue(nom);
            }
          },
        ),
      ));
      _chargerJeux();
      return;
    }
    final competitionId = suggestion.competitionId;
    if (competitionId == null) return;
    try {
      final competition = await api.fetchCompetition(competitionId);
      if (!mounted) return;
      await Navigator.of(context).push(MaterialPageRoute(
        builder: (_) => PageDetailCompetition(competition: competition),
      ));
    } catch (_) {
      _message(tr('Impossible d’ouvrir la compétition.'));
    }
  }

  Widget _titreSection(String titre) => Text(
        titre,
        style: TextStyle(
          fontSize: 18,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      );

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
      if (_peutOrganiser)
        entree(
          icone: Icons.quiz_outlined,
          libelle: tr('Questionnaires du camp'),
          action: _action
              ? null
              : () {
                  Navigator.of(context).push(MaterialPageRoute(
                    builder: (_) => const PageQuestionnairesCamp(),
                  ));
                },
        ),
      if (_peutOrganiser && widget.onAjouterQuestionQuiz != null)
        entree(
          icone: Icons.add_comment_outlined,
          libelle: tr('Ajouter une question au quiz'),
          action: widget.onAjouterQuestionQuiz,
        ),
      if (_peutOrganiser && widget.onGererQuestionsQuiz != null)
        entree(
          icone: Icons.edit_note_outlined,
          libelle: tr('Gérer les questions ajoutées'),
          action: widget.onGererQuestionsQuiz,
        ),
      if (_peutOrganiser && _campsNationaux.isNotEmpty)
        entree(
          icone: Icons.emoji_events_outlined,
          libelle: tr('Suivi des finales du Camp National'),
          action: _action ? null : _suiviFinalesCamp,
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
}

/// Date courte jj/mm/aaaa depuis un ISO, null si absente ou illisible.
String? _formaterDateCourte(String? iso) {
  if (iso == null || iso.isEmpty) return null;
  final date = DateTime.tryParse(iso);
  if (date == null) return null;
  final jour = date.day.toString().padLeft(2, '0');
  final mois = date.month.toString().padLeft(2, '0');
  return '$jour/$mois/${date.year}';
}

/// Liste des compétitions, maquette reconstruite : nom, statut,
/// dates, participants, Participer. Le serveur ne renvoie que les
/// statuts visibles, jamais de brouillon. Matchs acceptés ou en
/// cours en tête de liste, avec le Palmarès national.
class PageListeCompetitions extends StatefulWidget {
  const PageListeCompetitions({super.key});

  @override
  State<PageListeCompetitions> createState() => _PageListeCompetitionsState();
}

class _PageListeCompetitionsState extends State<PageListeCompetitions> {
  var _chargement = true;
  var _competitions = <Map<String, dynamic>>[];
  var _matchs = <Map<String, dynamic>>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (_competitions.isEmpty && _matchs.isEmpty) {
      setState(() => _chargement = true);
    }
    try {
      final competitions = await api.fetchCompetitions();
      var matchs = <Map<String, dynamic>>[];
      try {
        matchs = await api.fetchMatchs();
      } catch (_) {
        // Les matchs sont facultatifs pour la liste.
      }
      if (!mounted) return;
      setState(() {
        _competitions = competitions;
        _matchs = matchs
            .where((m) => m['statut'] == 'accepte' || m['statut'] == 'en_cours')
            .toList();
        _chargement = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _chargement = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible de charger.'))),
      );
    }
  }

  Future<void> _inscrire(Map<String, dynamic> competition) async {
    final id = competition['id']?.toString() ?? '';
    if (id.isEmpty) return;
    try {
      await api.inscrireCompetition(id);
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Vous participez.'))),
      );
      _charger();
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Inscription impossible.'))),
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
        title: Text(tr('Compétitions')),
        // Titre blanc du thème global sur fond blanc : illisible.
        // Style explicite, encre du thème, bleu nuit en clair.
        titleTextStyle: Ux.title(size: 18, color: CouleursTheme.encre(context)),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 0,
        actions: [
          TextButton(
            onPressed: () =>
                Navigator.of(context).popUntil((route) => route.isFirst),
            child: Text(tr('Accueil')),
          ),
          TextButton.icon(
            onPressed: () {
              Navigator.of(context).push(MaterialPageRoute(
                builder: (_) => const PageClassementsNationaux(),
              ));
            },
            icon: const Icon(Icons.emoji_events_outlined, size: 18),
            label: Text(tr('Palmarès')),
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: _charger,
        child: _chargement
            ? const Center(child: CircularProgressIndicator())
            : ListView(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
                children: [
                  if (_matchs.isNotEmpty) ...[
                    _titreListe(tr('Mes matchs')),
                    const SizedBox(height: 8),
                    for (final match in _matchs) _carteMatch(match),
                    const SizedBox(height: 16),
                  ],
                  if (_competitions.isEmpty)
                    Center(
                      child: Padding(
                        padding: const EdgeInsets.only(top: 32),
                        child: Text(
                          tr('Aucune compétition pour le moment.'),
                          style: TextStyle(
                            color: CouleursTheme.doux(context),
                          ),
                        ),
                      ),
                    ),
                  for (final competition in _competitions)
                    _carteCompetition(competition),
                ],
              ),
      ),
    );
  }

  Widget _titreListe(String titre) => Text(
        titre,
        style: TextStyle(
          fontSize: 18,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      );

  /// Un match accepté ou en cours, vers son écran de jeu.
  Widget _carteMatch(Map<String, dynamic> match) {
    final adversaire = match['adversaire_nom']?.toString() ?? '';
    final statut = match['statut']?.toString() ?? '';
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        leading: Container(
          padding: const EdgeInsets.all(8),
          decoration: BoxDecoration(
            color: PaletteNouvelle.or.withValues(alpha: 0.18),
            shape: BoxShape.circle,
          ),
          child: Icon(
            Icons.people_outline,
            color: PaletteNouvelle.bleuNuit,
          ),
        ),
        title: Text(
          '${tr('Match contre')} $adversaire',
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        subtitle: Text(
          statut == 'en_cours' ? tr('En cours') : tr('Accepté'),
        ),
        trailing: Icon(
          Icons.chevron_right,
          color: CouleursTheme.doux(context),
        ),
        onTap: () async {
          await Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => PageDetailMatch(
              matchId: match['id']?.toString() ?? '',
            ),
          ));
          _charger();
        },
      ),
    );
  }

  /// Carte maquette : nom, pastille de statut, dates, participants,
  /// discipline, Participer qui devient « Vous participez ».
  Widget _carteCompetition(Map<String, dynamic> c) {
    final titre = c['titre']?.toString() ?? '';
    final statut = c['statut']?.toString() ?? '';
    final discipline = c['discipline']?.toString() ?? '';
    final inscrit = c['je_suis_inscrit'] == true;
    final participants = c['participants'];
    final debut = _formaterDateCourte(c['date_debut']?.toString());
    final fin = _formaterDateCourte(c['date_fin']?.toString());
    final dates = debut == null && fin == null
        ? tr('À confirmer')
        : debut != null && fin != null
            ? '$debut – $fin'
            : debut ?? fin ?? '';
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(14),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: InkWell(
        borderRadius: BorderRadius.circular(14),
        onTap: () async {
          await Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => PageDetailCompetition(competition: c),
          ));
          _charger();
        },
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(children: [
                Expanded(
                  child: Text(
                    titre,
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                _pastilleStatut(statut),
              ]),
              const SizedBox(height: 8),
              Text(
                discipline == 'football' ? tr('Football') : tr('Quiz biblique'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
              const SizedBox(height: 4),
              Text(
                '${tr('Dates')} : $dates',
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
              Text(
                '${tr('Participants')} : ${participants ?? 0}',
                style: TextStyle(color: CouleursTheme.doux(context)),
              ),
              if (statut == 'ouverte') ...[
                const SizedBox(height: 12),
                Align(
                  alignment: Alignment.centerRight,
                  child: FilledButton(
                    onPressed: inscrit ? null : () => _inscrire(c),
                    style: FilledButton.styleFrom(
                      backgroundColor: PaletteNouvelle.bleuNuit,
                      foregroundColor: Colors.white,
                    ),
                    child: Text(
                      inscrit ? tr('Vous participez ✓') : tr('Participer'),
                    ),
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  /// Pastille de statut : Ouverte verte, En cours or, Terminée grise.
  Widget _pastilleStatut(String statut) {
    final (couleurFond, couleurTexte, libelle) = switch (statut) {
      'ouverte' => (
          CouleursTheme.estSombre(context)
              ? const Color(0xFF14301C)
              : const Color(0xFFE7F6EC),
          CouleursTheme.estSombre(context)
              ? const Color(0xFF81C784)
              : const Color(0xFF1E7A3C),
          tr('Ouverte'),
        ),
      'en_cours' => (
          CouleursTheme.estSombre(context)
              ? PaletteNouvelle.fondDouxSombre
              : PaletteNouvelle.or.withValues(alpha: 0.25),
          // Lot 5, 11 déc. 2026 : or plus foncé en clair,
          // contraste de la pastille En cours corrigé,
          // environ 5,4 pour 1 au lieu de 4,35.
          CouleursTheme.estSombre(context)
              ? PaletteNouvelle.or
              : const Color(0xFF75590D),
          tr('En cours'),
        ),
      _ => (
          CouleursTheme.pastille(context),
          CouleursTheme.doux(context),
          tr('Terminée'),
        ),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: couleurFond,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        libelle,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w700,
          color: couleurTexte,
        ),
      ),
    );
  }
}
