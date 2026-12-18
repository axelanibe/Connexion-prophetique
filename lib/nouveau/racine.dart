// Racine de la nouvelle application, tranche T11, 26 nov. 2026.
// Remplace l'AppShell : la nouvelle coquille avec toutes les
// pages branchées sur les vrais services. Le membre vient de
// l'état de l'application (main.dart) ; les services se
// chargent seuls, chacun sur ses routes. Les activités de
// l'accueil passent par CacheContenus, lecture locale d'abord,
// puis réseau, jamais de chargeur de camps séparé.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../appel_en_cours.dart';
import '../app_models.dart';
import '../audio.dart';
import '../bible.dart';
import '../creation_story.dart';
import '../i18n.dart';
import '../models.dart';
import '../messagerie.dart';
import '../push_notifications.dart';
import '../services.dart';
import 'activites_venir.dart';
import 'cache_contenus.dart';
import 'carte_quiz.dart';
import 'coquille.dart';
import 'destinations.dart';
import 'lecture_livre.dart';
import 'modeles_connexion.dart';
import 'modeles_messagerie.dart';
import 'modeles_t18.dart';
import 'page_a_propos.dart';
import 'page_abonnement.dart';
import 'page_accueil.dart';
import 'page_aide_contact.dart';
import 'page_assistant.dart';
import 'page_bible.dart';
import 'page_camps.dart';
import 'page_carte.dart';
import 'page_carte_verset.dart';
import 'page_chaine_priere.dart';
import 'page_chronogramme.dart';
import 'page_connexion.dart';
import 'page_detail_connexion.dart';
import 'page_notifications_connexion.dart';
import 'page_profil_connexion.dart';
import 'page_cotisations.dart';
import 'page_demarche.dart';
import 'page_don_entraide.dart';
import 'page_croissance.dart';
import 'page_resultats_scolaires.dart';
import 'page_mes_presences.dart';
import 'page_documents.dart';
import 'page_fonctions.dart';
import 'page_journal.dart';
import 'page_librairie.dart';
import 'page_meditation.dart';
import 'palette.dart';
import 'redirection_app.dart';
import 'page_messagerie.dart';
import 'page_opportunite.dart';
import 'page_media_chretien.dart';
import 'modeles_media.dart';
import 'page_parole.dart';
import 'page_scan_accueil.dart';
import 'roles_acces.dart';
import 'premiers_pas.dart';
import 'page_profil.dart';
import 'page_election_membre.dart';
import 'page_jeux_bibliques.dart';
import 'page_espace_admin.dart';
import 'page_etablissements.dart';
import 'page_structure.dart';
import 'page_conversation_messagerie.dart';
import 'page_encadrement.dart';
import 'paiement_carte.dart';
import 'partage_verset.dart';
import 'quiz_admin.dart';
import 'quiz_ajoutes.dart';
import 'recherche_globale.dart';
import 'relais_appels.dart';
import 'service_assistant.dart';
import 'service_bible.dart';
import 'service_connexion.dart';
import 'service_encadrement.dart';
import 'service_librairie.dart';
import 'service_messagerie.dart';
import 'service_media.dart';
import 'service_parole.dart';
import 'service_profil.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'service_t9.dart';
import 'smart_pages.dart';
import 'veille_reseau.dart';
import 'smart.dart' show RetourEcrit;

class RacineNouvelle extends StatefulWidget {
  const RacineNouvelle({
    super.key,
    required this.membre,
    this.nonLus,
    this.onDeconnexion,
    this.onSupprimerCompte,
    this.onCompteFusionne,
  });
  final Member? membre;
  final ValueListenable<int>? nonLus;
  final VoidCallback? onDeconnexion;
  final VoidCallback? onSupprimerCompte;
  final Future<void> Function(BuildContext context)? onCompteFusionne;

  @override
  State<RacineNouvelle> createState() => _RacineNouvelleState();
}

class _RacineNouvelleState extends State<RacineNouvelle>
    with WidgetsBindingObserver {
  final _cleCoquille = GlobalKey<NouvelleCoquilleState>();
  late final ServiceConnexion _serviceConnexion;
  late final ServiceMessagerie _serviceMessagerie;
  late final ServiceLibrairie _serviceLibrairie;
  late final ServiceProfil _serviceProfil;
  late final ServiceBible _serviceBible;
  late final ServiceT9 _serviceT9;
  late final ServiceEncadrement _serviceEncadrement;
  late final ServiceAssistant _serviceAssistant;
  late final ServiceParoleVivante _serviceParole;
  late final ServiceMediaChretien _serviceMedia;
  late final ServiceT14 _serviceT14;
  late final ServiceT18 _serviceT18;
  late final CacheContenus _cache;

  var _activites = <ActiviteAVenir>[];
  var _activitesChargement = true;
  VersetPriere? _versetPriere;
  var _enEcoute = false;
  int? _bibleLivre;
  int? _bibleChapitre;
  int? _bibleVerset;
  String? _repriseBibleTexte;
  var _cleConnexion = 0;

  Quiz? _quizCourant;
  var _indexQuestion = 0;
  var _score = 0;
  int? _reponseChoisie;
  var _termine = false;

  /// Quiz du jour déjà joué aujourd'hui, une seule session par jour.
  /// La date du dernier jour joué, en local, jamais en base.
  var _quizJourFait = false;

  /// Camp ouvert depuis une carte d'Activités à venir, T20.
  String? _campOuvertId;

  /// Questions de quiz ajoutées par la structure, T20, qui
  /// entrent dans le vivier de la session mélangée.
  var _questionsAjoutees = <QuestionQuizAjoutee>[];

  /// Paiements chargés, pour l'état de la cotisation du mois.
  var _paiementsCharges = false;

  /// Invitation douce du visiteur, lot C : fermable, elle
  /// revient après 7 jours, jamais de blocage. Demande
  /// d'adhésion en attente lue sur /moi, affichée telle quelle.
  var _invitationVisible = false;
  String? _demandeStatut;

  /// Appels entrants, T21 : abonnement au flux FCM et sondage
  /// global, miroir de l'ancien AppShell. La racine vit toute
  /// la session, l'abonné manquant du nouveau code.
  StreamSubscription<Map<String, String>>? _abonnementAppelEntrant;
  StreamSubscription<Map<String, String>>? _abonnementPushAvantPlan;
  StreamSubscription<Map<String, String>>? _abonnementPushToucher;
  Timer? _minuteurAppelsEntrants;
  Timer? _minuteurBadgeMessagerie;
  final _notificationsNonLues = ValueNotifier<int>(0);
  final _pauseSondage = PauseSondage();
  final _gardeAppelEntrant = GardeAppelEntrant();

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _serviceConnexion = ServiceConnexionApi(api);
    _serviceMessagerie = ServiceMessagerieApi(api);
    _serviceLibrairie = ServiceLibrairieReel();
    _serviceProfil = ServiceProfilReel();
    _serviceBible = ServiceBibleReel();
    _serviceT9 = ServiceT9Reel();
    _serviceEncadrement = ServiceEncadrementReel();
    _serviceAssistant = ServiceAssistantApi(api);
    _serviceParole = ServiceParoleVivanteReel();
    _serviceMedia = ServiceMediaChretienReel();
    _serviceT14 = ServiceT14Reel();
    _serviceT18 = ServiceT18Reel();
    _cache = CacheContenus(api);
    _quizCourant = _sessionDuJour();
    _chargerQuizJourFait();
    _chargerVersetPriere();
    _chargerRepriseBible();
    // La langue change sans redémarrage : le verset du jour
    // est rechargé dans la nouvelle langue, au lieu de rester
    // dans l'ancienne.
    langueNotifier.addListener(_chargerVersetPriere);
    _chargerActivites();
    _chargerQuizAjoutes();
    // Lot C : un visiteur ne charge ni carte, ni paiements,
    // ni premiers pas membre, aucune cotisation en vue.
    if (!api.estVisiteur) {
      _chargerEtatCarte();
      _chargerPaiements();
      _chargerPremiersPas();
      // Premiers pas, première connexion seulement, hors
      // accueil désengorgé. Membre établi, jamais.
      WidgetsBinding.instance
          .addPostFrameCallback((_) => _montrerPremiersPas());
    }
    _chargerInvitationVisiteur();
    _ouvrirLienProfondInitial();
    VeilleReseau.partage.ajouterReprise(_chargerActivites);
    // Appel entrant en avant-plan, T21 : la notification ouvre
    // l'écran d'appel entrant, sans attendre le toucher. Le
    // sondage global couvre l'application ouverte en repli.
    _abonnementAppelEntrant = PushNotifications.instance.onAppelEntrant.listen(
      (data) => _ouvrirAppelEntrant(data),
    );
    _abonnementPushAvantPlan =
        PushNotifications.instance.onForeground.listen(_messageRecuAvantPlan);
    _abonnementPushToucher =
        PushNotifications.instance.onTap.listen(_ouvrirNotificationMessagerie);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final pending = PushNotifications.instance.takePending();
      if (pending != null) _ouvrirNotificationMessagerie(pending);
    });
    _demarrerSondageAppels();
    // Lot 4, 5 déc. 2026 : le jeton FCM n'était jamais
    // enregistré, registerIfMember n'était appelé nulle part,
    // donc aucun appel ne signalait hors Messagerie. La racine
    // vit toute la session, c'est ici que l'enregistrement a
    // lieu, au démarrage comme après une connexion.
    // Lot C : poussée et appels, membres seulement. Le
    // visiteur ne reçoit aucune notification de membre.
    if (!api.estVisiteur) {
      unawaited(PushNotifications.instance.registerIfMember());
      // Premier tour aussitôt, pas dans 10 secondes : un appel
      // arrivé juste après l'ouverture attendait sinon un tour
      // entier.
      unawaited(_verifierAppelsEntrants());
      unawaited(MessagerieLectureService.instance.chargerBadge(api));
      unawaited(_chargerBadgeNotifications());
      _minuteurBadgeMessagerie = Timer.periodic(
        const Duration(seconds: 10),
        (_) {
          unawaited(MessagerieLectureService.instance.chargerBadge(api));
          unawaited(_chargerBadgeNotifications());
        },
      );
    }
  }

  Future<void> _chargerRepriseBible() async {
    try {
      final reprise = await _serviceBible.reprise(currentLang);
      if (!mounted || reprise == null) return;
      await BibleService.instance.load();
      if (!mounted) return;
      setState(() {
        _repriseBibleTexte =
            '${BibleService.instance.bookName(currentLang, reprise.book)} '
            '${reprise.chapter}, ${tr('verset')} ${reprise.verse}';
        _bibleLivre = reprise.book;
        _bibleChapitre = reprise.chapter;
        _bibleVerset = reprise.verse;
      });
    } catch (_) {}
  }

  Future<void> _chargerBadgeNotifications() async {
    try {
      final data = await api.fetchNotifications();
      final n = data['non_lues'];
      if (mounted && n is num) _notificationsNonLues.value = n.toInt();
    } catch (_) {}
  }

  void _messageRecuAvantPlan(Map<String, String> data) {
    if (data['type'] != 'nouveau_message') return;
    final conversationId = data['lien_id'] ?? data['conversation_id'] ?? '';
    final signale = MessagerieLectureService.instance
        .signalerNouveauMessage(conversationId);
    unawaited(MessagerieLectureService.instance.chargerBadge(api));
    if (signale) {
      unawaited(PushNotifications.instance.afficherMessageAvantPlan(data));
    }
  }

  Future<void> _ouvrirNotificationMessagerie(Map<String, String> data) async {
    if (!mounted || api.estVisiteur) return;
    if (data['type'] != 'nouveau_message' &&
        data['lien_type'] != 'messagerie') {
      return;
    }
    final conversationId = data['lien_id'] ?? data['conversation_id'] ?? '';
    if (conversationId.isEmpty) {
      _ouvrirDestination(DestinationNouvelle.messagerie);
      return;
    }
    try {
      final conversations = await _serviceMessagerie.chargerConversations();
      if (!mounted) return;
      final conversation =
          conversations.where((c) => c.id == conversationId).firstOrNull;
      if (conversation == null) {
        _ouvrirDestination(DestinationNouvelle.messagerie);
        return;
      }
      final monId = await _serviceMessagerie.monMembreId();
      if (!mounted) return;
      await Navigator.of(context).push(
        MaterialPageRoute<void>(
          builder: (_) => PageConversationMessagerie(
            service: _serviceMessagerie,
            conversation: conversation,
            titre: conversation.title?.trim().isNotEmpty == true
                ? conversation.title!.trim()
                : (conversation.autreNom ?? tr('Messagerie')),
            monMembreId: monId,
            role: api.role,
          ),
        ),
      );
      unawaited(MessagerieLectureService.instance.chargerBadge(api));
    } catch (_) {
      if (mounted) _ouvrirDestination(DestinationNouvelle.messagerie);
    }
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    langueNotifier.removeListener(_chargerVersetPriere);
    _abonnementAppelEntrant?.cancel();
    _abonnementPushAvantPlan?.cancel();
    _abonnementPushToucher?.cancel();
    _minuteurAppelsEntrants?.cancel();
    _minuteurBadgeMessagerie?.cancel();
    _notificationsNonLues.dispose();
    VeilleReseau.partage.retirerReprise(_chargerActivites);
    super.dispose();
  }

  /// Sondage global des appels entrants, T21, miroir de
  /// l'ancien AppShell : 10 secondes, onglet visible ou
  /// masqué, lot 4.
  void _demarrerSondageAppels() {
    _minuteurAppelsEntrants?.cancel();
    _minuteurAppelsEntrants = Timer.periodic(
      delaiSondageAppelsEntrants,
      (_) => _verifierAppelsEntrants(),
    );
  }

  /// Retour au premier plan, T21 : le sondage repart et un
  /// tour part aussitôt, pour un appel arrivé pendant
  /// l'absence et qui sonne encore. Le jeton FCM est aussi
  /// renvoyé, pour une permission accordée entre-temps ou un
  /// enregistrement raté au démarrage, lot 4.
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (!mounted) return;
    if (state == AppLifecycleState.resumed) {
      _demarrerSondageAppels();
      unawaited(_verifierAppelsEntrants());
      unawaited(PushNotifications.instance.registerIfMember());
      unawaited(MessagerieLectureService.instance.chargerBadge(api));
    }
  }

  /// Garde anti chevauchement, lot 4 : sans elle, un tour lent
  /// (réseau faible) laissait le tour suivant partir avant son
  /// retour, les lectures se marchaient dessus.
  bool _verificationAppelsEnCours = false;

  /// Un tour de sondage : un appel en sonnerie ouvre l'écran
  /// d'appel entrant. Silencieux : le prochain tour réessaiera.
  Future<void> _verifierAppelsEntrants() async {
    if (!mounted || api.membreId == null) return;
    // WebSocket déjà connectée : les signaux d'appel arrivent
    // par la socket, le tour HTTP est sauté.
    if (etatAppelGlobal.signalisation?.connecte == true) return;
    // Recul sur 429 : pendant la pause, on saute les tours
    // sans appeler le serveur, puis on reprend à 10 s.
    if (_pauseSondage.enPause) return;
    if (_verificationAppelsEnCours) return;
    _verificationAppelsEnCours = true;
    try {
      final entrants = await api.fetchAppelsEntrants();
      if (!mounted || entrants.isEmpty) return;
      _ouvrirAppelEntrant(donneesAppelEntrantDepuisLigne(entrants.first));
    } on ApiException catch (e) {
      // 429 : pause de la durée Retry-After, plafonnée à 65 s.
      if (e.status == 429) {
        _pauseSondage.mettreEnPause(
          delaiReessai429(e.message, retryAfter: e.delaiReessai),
        );
      }
    } catch (_) {
    } finally {
      _verificationAppelsEnCours = false;
    }
  }

  /// Écran d'appel entrant, depuis une notification touchée ou
  /// reçue en avant-plan, ou depuis le sondage. Garde anti
  /// double ouverture : le même appel ne s'ouvre pas deux fois
  /// dans la minute. Sans identifiant d'appel, on ouvre la
  /// messagerie, qui vérifiera l'appel actif dans la conversation.
  void _ouvrirAppelEntrant(Map<String, String> data) {
    if (!mounted) return;
    final appelId = data['appel_id'] ?? data['lien_id'] ?? '';
    if (appelId.isEmpty) {
      _cleCoquille.currentState
          ?.ouvrirDestination(DestinationNouvelle.messagerie);
      return;
    }
    if (!_gardeAppelEntrant.accepter(appelId)) return;
    unawaited(ouvrirAppelEntrant(
      context,
      donnees: data,
      monMembreId: api.membreId,
    ));
  }

  /// État physique chargé au démarrage. La carte numérique
  /// du tiroir est active immédiatement, sans masque.
  Future<void> _chargerEtatCarte() async {
    await _serviceProfil.charger();
    if (mounted) setState(() {});
  }

  /// Questions ajoutées par la structure, T20 : lecture
  /// locale, jamais d'écriture en base.
  Future<void> _chargerQuizAjoutes() async {
    final ajoutees = await QuestionsQuizAjoutees.charger();
    if (!mounted) return;
    setState(() {
      _questionsAjoutees = ajoutees;
      // Session pas encore commencée : les questions ajoutées
      // entrent dans le tirage du jour.
      if (_indexQuestion == 0 &&
          _score == 0 &&
          _reponseChoisie == null &&
          !_termine) {
        _quizCourant = _sessionDuJour();
      }
    });
  }

  /// Paiements, T20, pour l'état de la cotisation du mois sur
  /// l'accueil : lecture seulement, jamais d'écriture.
  Future<void> _chargerPaiements() async {
    await _serviceT14.chargerPaiements();
    if (mounted) setState(() => _paiementsCharges = true);
  }

  /// Vivier du quiz : la banque dans la langue de
  /// l'application, puis les questions ajoutées par la
  /// structure, dans l'ordre. La session mélangée tire
  /// ses 10 questions dans ce vivier.
  List<Quiz> get _quizsRotation => [
        ...(isEn ? QuizService.seedQuizzesEn : QuizService.seedQuizzesFr),
        ..._questionsAjoutees.map((q) => q.versQuiz()),
      ];

  /// Session mélangée du jour, tirée dans le vivier.
  Quiz _sessionDuJour() => QuizService.sessionMelangee(
        _quizsRotation,
        DateTime.now(),
      );

  /// Quiz du jour joué aujourd'hui : la date du dernier jour joué,
  /// en local. Un nouveau jour remet le drapeau à faux.
  Future<void> _chargerQuizJourFait() async {
    final prefs = await SharedPreferences.getInstance();
    final joueLe = prefs.getString('jeux_quiz_jour_joue_le') ?? '';
    final aujourdHui = DateTime.now().toIso8601String().substring(0, 10);
    if (!mounted) return;
    setState(() => _quizJourFait = joueLe == aujourdHui);
  }

  /// Marque le quiz du jour comme joué aujourd'hui, en local.
  Future<void> _marquerQuizJourFait() async {
    final prefs = await SharedPreferences.getInstance();
    final aujourdHui = DateTime.now().toIso8601String().substring(0, 10);
    await prefs.setString('jeux_quiz_jour_joue_le', aujourdHui);
    if (!mounted) return;
    setState(() => _quizJourFait = true);
  }

  /// Fin du Quiz du jour joué depuis Jeux : une seule session par jour.
  void _quizJourTermine(int score, int total) {
    _marquerQuizJourFait();
  }

  /// État de la cotisation du mois en cours, T20 : payée si
  /// une cotisation confirmée vise le mois, en attente si
  /// une cotisation est en attente, sinon à régler.
  ({bool chargee, bool payee, bool enAttente}) get _etatCotisation {
    final maintenant = DateTime.now();
    var payee = false;
    var enAttente = false;
    for (final p in _serviceT14.paiements) {
      if (p.type != 'cotisation') continue;
      // moisCible est une chaîne, « 2026-11 » ou le premier
      // jour du mois ; sinon la date de création.
      final cible = DateTime.tryParse(p.moisCible) ?? p.creeLe;
      if (cible == null ||
          cible.year != maintenant.year ||
          cible.month != maintenant.month) {
        continue;
      }
      if (p.statut == 'confirme') payee = true;
      if (p.statut == 'en_attente') enAttente = true;
    }
    return (
      chargee: _paiementsCharges,
      payee: payee,
      enAttente: enAttente,
    );
  }

  /// Premiers pas, lot 9 : lectures réelles seulement.
  /// Un échec laisse les étapes à faire.
  Future<void> _chargerPremiersPas() async {
    try {
      await Future.wait([
        _serviceT9.chargerChaine(),
        _serviceT9.chargerGalerie(),
      ]);
    } catch (_) {}
    if (mounted) setState(() {});
  }

  /// Premiers pas à la première connexion d'un nouveau
  /// membre seulement, feuille unique hors accueil.
  /// Inscription récente, jamais vus, jamais masqués.
  /// Membre établi, rien. Marqués vus avant l'affichage,
  /// une seule fois sur cet appareil pour ce compte.
  Future<void> _montrerPremiersPas() async {
    final membre = widget.membre;
    if (!mounted || membre == null || api.estVisiteur) return;
    if (!premiersPasEligible(membre.since)) return;
    if (await premiersPasDejaVus(api.membreId)) return;
    if (await premiersPasMasques(api.membreId)) return;
    if (!mounted) return;
    await marquerPremiersPasVus(api.membreId);
    if (!mounted) return;
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (c) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 16, 16, 16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _cartePremiersPas(avantOuvrir: () => Navigator.of(c).pop()),
              const SizedBox(height: 8),
              TextButton(
                onPressed: () => Navigator.of(c).pop(),
                child: Text(tr('Plus tard')),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _cartePremiersPas({VoidCallback? avantOuvrir}) {
    final membre = widget.membre;
    final profilFait = membre != null &&
        membre.name.trim().isNotEmpty &&
        membre.telephone.trim().isNotEmpty &&
        (membre.email.trim().isNotEmpty || membre.ville.trim().isNotEmpty);
    final etabFait = membre != null &&
        membre.etab.trim().isNotEmpty &&
        membre.etab.trim() != 'Autre';
    return CartePremiersPas(
      compteId: api.membreId,
      etapes: [
        EtapePremiersPas(
          cle: 'profil',
          titre: tr('Compléter mon profil'),
          fait: profilFait,
          onOuvrir: () {
            avantOuvrir?.call();
            _ouvrirDestination(DestinationNouvelle.profil);
          },
        ),
        EtapePremiersPas(
          cle: 'etablissement',
          titre: tr('Choisir mon établissement'),
          fait: etabFait,
          onOuvrir: () {
            avantOuvrir?.call();
            _ouvrirDestination(DestinationNouvelle.etablissements);
          },
        ),
        EtapePremiersPas(
          cle: 'chaine_priere',
          titre: tr('Prendre un créneau de prière'),
          fait: _serviceT9.mesHeures.isNotEmpty,
          onOuvrir: () {
            avantOuvrir?.call();
            _ouvrirDestination(DestinationNouvelle.chainePriere);
          },
        ),
        EtapePremiersPas(
          cle: 'camp',
          titre: tr('M’inscrire à un camp'),
          fait: _serviceT9.inscriptions.isNotEmpty,
          onOuvrir: () {
            avantOuvrir?.call();
            _ouvrirDestination(DestinationNouvelle.camps);
          },
        ),
      ],
    );
  }

  /// Paiement de la cotisation du mois, T20 : après le
  /// paiement, les paiements sont relus pour l'état.
  Future<void> _payerCotisation() async {
    final reference = await payerCotisation(
      context,
      nomMembre: widget.membre?.name ?? '',
    );
    if (reference == null) return;
    await _chargerPaiements();
  }

  /// Verset du jour de la Prière du jour, en rotation sur 26
  /// versets selon le jour de l'année, dans la langue de
  /// l'application, lu dans les données Bible locales, jamais
  /// recopié en dur. Le même verset que la notification de 7 h.
  Future<void> _chargerVersetPriere() async {
    await BibleService.instance.load();
    final lang = currentLang;
    final ref = BibleService.instance.dailyVerse(lang);
    if (ref.text.isEmpty || !mounted) return;
    setState(() => _versetPriere = VersetPriere(
          texte: ref.text,
          reference: BibleService.instance
              .label(lang, ref.book, ref.chapter, ref.verse),
          livre: ref.book,
          chapitre: ref.chapter,
          verset: ref.verse,
        ));
  }

  /// Activités de l'accueil, T10 : lecture locale d'abord, puis
  /// réseau, rechargées au retour du réseau, sans jamais vider
  /// ce qui est déjà affiché en cas d'échec.
  Future<void> _chargerActivites() async {
    final locales = await _cache.lireEvenementsEnCache();
    if (locales.isNotEmpty && mounted) {
      setState(() => _activites = activitesDepuisEvenements(locales));
    }
    final lignes = await _cache.chargerEvenements();
    if (!mounted) return;
    setState(() {
      _activites = activitesDepuisEvenements(lignes);
      _activitesChargement = false;
    });
  }

  /// Ajout d'un camp depuis l'accueil, même formulaire que
  /// l'Espace structure. Après enregistrement, l'accueil
  /// recharge ses activités.
  Future<void> _ajouterCamp(BuildContext context) async {
    final ok = await formulaireCamp(context, _serviceT18);
    if (ok && mounted) await _chargerActivites();
  }

  /// Modification d'un camp depuis l'accueil ou l'onglet
  /// Camps, formulaire pré-rempli avec l'activité.
  Future<void> _modifierCamp(
    BuildContext context,
    ActiviteAVenir activite,
  ) async {
    final ok = await formulaireCamp(
      context,
      _serviceT18,
      camp: _evenementAdminDe(activite),
    );
    if (ok && mounted) await _chargerActivites();
  }

  /// Gestion du programme du camp, 8 déc. 2026 : ouvre
  /// l'écran « Appliquer le modèle », administrateurs
  /// seulement, l'écran existait sans aucun appelant.
  void _gererProgrammeCamp(
    BuildContext context,
    ActiviteAVenir activite,
  ) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PageChronogrammeAdmin(
          service: _serviceT18,
          evenementId: activite.evenementId,
          nomCamp: activite.titre,
        ),
      ),
    );
  }

  /// Activité de l'accueil vers le camp du formulaire.
  EvenementAdmin _evenementAdminDe(ActiviteAVenir a) => EvenementAdmin(
        id: a.evenementId,
        nom: a.titre,
        dateDebut: a.dateDebut,
        dateFin: a.dateFin,
        datesTexte: a.datesTexte,
        imageId: a.imageId.isEmpty ? null : a.imageId,
        lieu: a.lieu,
        tarifFcfa: a.tarifFcfa,
        inscrits: a.inscrits,
        estKairos: a.estKairos,
      );

  void _allerAccueil() => _cleCoquille.currentState?.allerAccueil();

  /// Profil ouvert depuis les notifications de la cloche.
  void _ouvrirProfilDepuisNotifications(
    BuildContext context,
    String membreId,
  ) {
    if (membreId.isEmpty) return;
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PageProfilConnexion(
          service: _serviceConnexion,
          membreId: membreId,
          onOuvrirDetail: (publication) => Navigator.of(context).push(
            MaterialPageRoute<void>(
              builder: (_) => PageDetailConnexion(
                service: _serviceConnexion,
                publication: publication,
                onOuvrirProfil: (id) =>
                    _ouvrirProfilDepuisNotifications(context, id),
              ),
            ),
          ),
        ),
      ),
    );
  }

  RoleCompte get _role => RoleCompte.depuis(api.role);

  /// Lien profond initial, 12 déc. 2026 : application ouverte
  /// depuis le site, Android App Links ou iOS Universal
  /// Links, la page demandée s'ouvre, pas seulement
  /// l'accueil. Camp avec identifiant gardé. Sur le web,
  /// la destination demandée s'ouvre aussi, bannière douce
  /// en plus côté coquille.
  void _ouvrirLienProfondInitial() {
    final route = WidgetsBinding.instance.platformDispatcher.defaultRouteName;
    final chemin = kIsWeb ? Uri.base.path : Uri.tryParse(route)?.path ?? route;
    final lien = analyserLienProfond(chemin);
    if (lien == null || lien.destination == DestinationNouvelle.accueil) {
      return;
    }
    if (lien.destination == DestinationNouvelle.camps &&
        lien.parametre != null) {
      _campOuvertId = lien.parametre;
    }
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      final coquille = _cleCoquille.currentState;
      if (coquille == null) return;
      switch (lien.destination) {
        case DestinationNouvelle.bible:
          coquille.allerOnglet(1);
        case DestinationNouvelle.camps:
          coquille.allerOnglet(2);
        default:
          coquille.ouvrirDestination(lien.destination);
      }
    });
  }

  Future<void> _chargerInvitationVisiteur() async {
    if (!_role.estVisiteur) return;
    try {
      final prefs = await SharedPreferences.getInstance();
      final fermeeLe = prefs.getInt('invitation_membre_fermee_le') ?? 0;
      final semaine = const Duration(days: 7).inMilliseconds;
      final moi = await api.fetchMoi();
      final demande = moi['demande_adhesion'];
      if (!mounted) return;
      setState(() {
        _demandeStatut =
            demande is Map ? (demande['statut'] ?? '').toString() : null;
        _invitationVisible =
            DateTime.now().millisecondsSinceEpoch - fermeeLe > semaine;
      });
    } catch (_) {
      // Hors ligne : pas d'invitation forcée, le contenu
      // public reste ouvert sans elle.
    }
  }

  Future<void> _fermerInvitation() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setInt(
        'invitation_membre_fermee_le', DateTime.now().millisecondsSinceEpoch);
    if (mounted) setState(() => _invitationVisible = false);
  }

  /// Demande d'adhésion depuis l'invitation, même compte :
  /// établissement choisi, Bureau valide, matricule ensuite.
  /// Favoris, notes et progression de l'appareil ne bougent
  /// pas, ils se synchroniseront après validation.
  Future<void> _demanderAdhesion() async {
    List<Map<String, dynamic>> etablissements;
    try {
      etablissements = await api.fetchEtablissements();
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(
                tr('Serveur injoignable. Réessayez avec une connexion.'))));
      }
      return;
    }
    if (!mounted || etablissements.isEmpty) return;
    String? choix = (etablissements.first['id'] ?? '').toString();
    final confirme = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setS) => SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(tr('Devenir membre'),
                    style: Theme.of(ctx).textTheme.titleLarge),
                const SizedBox(height: 8),
                Text(tr(
                    'Choisissez votre établissement. Le Bureau valide votre demande, votre matricule et votre carte arrivent après validation. Vos favoris et votre progression restent sur ce compte.')),
                const SizedBox(height: 16),
                DropdownButtonFormField<String>(
                  value: choix,
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Établissement'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    for (final e in etablissements)
                      DropdownMenuItem(
                        value: (e['id'] ?? '').toString(),
                        child: Text((e['nom'] ?? '').toString()),
                      ),
                  ],
                  onChanged: (v) => setS(() => choix = v),
                ),
                const SizedBox(height: 16),
                FilledButton(
                  onPressed: () => Navigator.pop(ctx, true),
                  child: Text(tr('Envoyer ma demande')),
                ),
                TextButton(
                  onPressed: () => Navigator.pop(ctx, false),
                  child: Text(tr('Plus tard')),
                ),
              ],
            ),
          ),
        ),
      ),
    );
    if (confirme != true || choix == null || choix!.isEmpty) return;
    try {
      await api.demanderAdhesion(etablissementId: choix!);
      if (!mounted) return;
      setState(() => _demandeStatut = 'en_attente');
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(tr(
              'Demande envoyée. Le Bureau la valide, vous gardez l’accès public en attendant.'))));
    } on ApiException catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text(e.message)));
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(
                tr('Serveur injoignable. Réessayez avec une connexion.'))));
      }
    }
  }

  /// Bandeau d'invitation sur l'accueil visiteur, fermable.
  Widget _bandeauInvitation() {
    final enAttente = _demandeStatut == 'en_attente';
    return Card(
      margin: const EdgeInsets.fromLTRB(16, 12, 16, 0),
      child: ListTile(
        leading: const Icon(Icons.favorite_outline),
        title: Text(enAttente
            ? tr('Demande en attente de validation')
            : tr('Bienvenue, découvrez librement')),
        subtitle: Text(enAttente
            ? tr(
                'Le Bureau valide votre demande. En attendant, tout le contenu public reste ouvert.')
            : tr(
                'Bible, Média Chrétien, camps et prière sont ouverts. Devenir membre ajoute la carte, les votes et l’encadrement.')),
        trailing: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (!enAttente)
              TextButton(
                onPressed: _demanderAdhesion,
                child: Text(tr('Devenir membre')),
              ),
            IconButton(
              tooltip: tr('Fermer'),
              icon: const Icon(Icons.close_outlined),
              onPressed: _fermerInvitation,
            ),
          ],
        ),
      ),
    );
  }

  void _allerOnglet(int index) => _cleCoquille.currentState?.allerOnglet(index);

  void _ouvrirDestination(DestinationNouvelle d) =>
      _cleCoquille.currentState?.ouvrirDestination(d);

  /// Contacter depuis l'encadrement, 9 déc. 2026 : ouvre la
  /// conversation directe avec le membre, créée si elle
  /// n'existe pas, puis pousse l'écran de conversation de
  /// la messagerie.
  Future<void> _contacterDepuisEncadrement(String membreId, String nom) async {
    final conversation =
        await _serviceMessagerie.creerConversationDirecte(membreId);
    if (!mounted) return;
    final monId = await _serviceMessagerie.monMembreId();
    if (!mounted) return;
    await Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PageConversationMessagerie(
          service: _serviceMessagerie,
          conversation: conversation,
          titre: nom,
          monMembreId: monId,
          role: api.role,
        ),
      ),
    );
  }

  /// Écouter la Prière du jour, synthèse vocale de l'appareil,
  /// même voix que la Bible. Arrêter coupe la lecture.
  Future<void> _ecouterPriere() async {
    final verset = _versetPriere;
    if (verset == null) return;
    if (_enEcoute) {
      await verseTts.stop();
      if (mounted) setState(() => _enEcoute = false);
      return;
    }
    final ok = await verseTts.speak(verset.texte, currentLang);
    if (!mounted) return;
    setState(() => _enEcoute = ok && verseTts.speaking);
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(audioFailureMessage())),
      );
    }
  }

  Future<void> _partagerPriere() async {
    final verset = _versetPriere;
    if (verset == null) return;
    await partagerVerset(context, verset);
  }

  /// Verset du jour en story, création préremplie avec
  /// le texte exact affiché, comme la méditation.
  void _partagerVersetEnStory() {
    final verset = _versetPriere;
    if (verset == null) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => CreationStoryPage(
          client: api,
          versetTexteInitial: verset.texte,
          versetReferenceInitial: verset.reference,
        ),
      ),
    );
  }

  /// Carte image du verset, plein écran, maquette design.
  void _ouvrirCarteVerset() {
    final verset = _versetPriere;
    if (verset == null) return;
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => PageCarteVerset(
          verset: verset,
          onPartagerStory: _partagerVersetEnStory,
        ),
      ),
    );
  }

  /// Quiz de l'accueil : session mélangée de 10 questions,
  /// une question après l'autre, puis le score. Le personnage
  /// affiché est celui de la question en cours, il change à
  /// chaque question. Une seule session par jour, la rotation
  /// par personnage ne s'applique plus.
  QuizAccueil get _quizAccueil {
    final quiz = _quizCourant;
    if (quiz == null) {
      return const QuizAccueil(
        personnage: '',
        indexQuestion: 1,
        nombreQuestions: 1,
        score: 0,
        question: '',
        choix: [],
        numeroQuiz: 1,
        totalQuiz: 1,
      );
    }
    final question = quiz.questions[_indexQuestion];
    return QuizAccueil(
      personnage: question.character,
      indexQuestion: _indexQuestion + 1,
      nombreQuestions: quiz.questions.length,
      score: _score,
      question: question.question,
      choix: question.choices,
      numeroQuiz: 1,
      totalQuiz: 1,
      reponseChoisie: _reponseChoisie,
      bonneReponse: _reponseChoisie == null ? null : question.correctIndex,
      referenceVerset: question.verseReference,
      explication: question.explanation,
      estDerniere: _indexQuestion + 1 >= quiz.questions.length,
      termine: _termine,
      scoreFinal: _score,
      totalFinal: quiz.questions.length,
    );
  }

  void _repondreQuiz(int index) {
    final quiz = _quizCourant;
    if (_reponseChoisie != null || quiz == null) return;
    final question = quiz.questions[_indexQuestion];
    setState(() {
      _reponseChoisie = index;
      if (index == question.correctIndex) _score++;
    });
  }

  void _questionSuivanteQuiz() {
    final quiz = _quizCourant;
    if (quiz == null) return;
    if (_indexQuestion + 1 < quiz.questions.length) {
      setState(() {
        _indexQuestion++;
        _reponseChoisie = null;
      });
    } else {
      setState(() => _termine = true);
      _marquerQuizJourFait();
    }
  }

  void _ouvrirRecherche() {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageRechercheGlobale(
          serviceConnexion: _serviceConnexion,
          role: _role,
          // Librairie vit dans Plus depuis le 11 déc. 2026,
          // la recherche ouvre sa destination directement.
          onOuvrirLivre: (_) {
            Navigator.of(context).pop();
            _ouvrirDestination(DestinationNouvelle.librairie);
          },
          onOuvrirVerset: (livre, chapitre) {
            Navigator.of(context).pop();
            setState(() {
              _bibleLivre = livre;
              _bibleChapitre = chapitre;
            });
            _allerOnglet(1);
          },
          // Connexion est le quatrième onglet depuis le
          // 11 déc. 2026, Camps au centre.
          onOuvrirActualite: () {
            Navigator.of(context).pop();
            _allerOnglet(3);
          },
          onOuvrirDestination: (d) {
            Navigator.of(context).pop();
            _ouvrirDestination(d);
          },
        ),
      ),
    );
  }

  void _ouvrirAssistant() {
    final prenom = (widget.membre?.name ?? '').split(' ').firstOrNull ?? '';
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (_) => FeuilleAssistant(
        service: _serviceAssistant,
        prenomMembre: prenom.isEmpty ? null : prenom,
        cotisationChargee: _etatCotisation.chargee,
        cotisationPayee: _etatCotisation.payee,
        cotisationEnAttente: _etatCotisation.enAttente,
        activites: _activites,
        onPayerCotisation: _payerCotisation,
        // Rappel, 2 déc. 2026 : le bouton « Voir » d'un
        // événement cité ferme la feuille, puis ouvre
        // l'onglet Camps sur cet événement, même patron que
        // les cartes d'Activités à venir de l'accueil. La
        // fiche du camp tranche elle-même, inscription,
        // badge ou versement, jamais d'inscription directe.
        onVoirActivite: (a) {
          Navigator.of(context).pop();
          setState(() => _campOuvertId = a.evenementId);
          _ouvrirDestination(DestinationNouvelle.camps);
        },
      ),
    );
  }

  /// Page d'accueil partagée membre et visiteur, lot C :
  /// mêmes actualités et activités, tuiles membre retirées
  /// pour le visiteur, invitation douce au-dessus.
  Widget _pageAccueil(BuildContext context) => PageAccueil(
        visiteur: _role.estVisiteur,
        nomMembre: widget.membre?.name ?? '',
        onComposer: _role.estVisiteur ? null : () => _allerOnglet(3),
        // Photo, Actualité, En direct retirés de l'accueil
        // désengorgé. Fonctions gardées ailleurs.
        onSearch: _ouvrirRecherche,
        versetPriere: _versetPriere,
        enEcoute: _enEcoute,
        onEcouter: _ecouterPriere,
        onPartager: _partagerPriere,
        onPartagerStory: _role.estVisiteur ? null : _partagerVersetEnStory,
        onVoirCarte: _ouvrirCarteVerset,
        onOuvrirBible: () {
          final verset = _versetPriere;
          if (verset == null) return;
          setState(() {
            _bibleLivre = verset.livre;
            _bibleChapitre = verset.chapitre;
          });
          _allerOnglet(1);
        },
        quiz: _quizAccueil,
        onRepondre: _repondreQuiz,
        onQuestionSuivante: _questionSuivanteQuiz,
        quizJourFait: _quizJourFait,
        quizEstAdmin: api.role == 'admin_general',
        onAjouterQuestionQuiz: () =>
            ajouterQuestionQuiz(context, onChange: _chargerQuizAjoutes),
        onGererQuestionsQuiz: () =>
            gererQuestionsQuiz(context, onChange: _chargerQuizAjoutes),
        onStructure: () => _ouvrirDestination(DestinationNouvelle.structure),
        onChainePriere: () =>
            _ouvrirDestination(DestinationNouvelle.chainePriere),
        onCotisations: () =>
            _ouvrirDestination(DestinationNouvelle.cotisations),
        onParoleVivante: () =>
            _ouvrirDestination(DestinationNouvelle.mediaChretien),
        onVoirCamps: () => _ouvrirDestination(DestinationNouvelle.camps),
        repriseBible: _repriseBibleTexte,
        onReprendreBible: () => _allerOnglet(1),
        onJeux: () => _ouvrirDestination(DestinationNouvelle.competitions),
        onMaCarte: _role.estVisiteur
            ? null
            : () => _ouvrirDestination(DestinationNouvelle.carte),
        onDon: () => _ouvrirDestination(DestinationNouvelle.donEntraide),
        campsEstAdmin:
            api.role == 'admin_general' || api.role == 'admin_etablissement',
        onAjouterCamp: () => _ajouterCamp(context),
        onModifierCamp: (a) => _modifierCamp(context, a),
        // Premiers pas hors accueil, première connexion.
        activites: [
          for (final a in _activites)
            a.avecTap(() {
              setState(() => _campOuvertId = a.evenementId);
              _ouvrirDestination(DestinationNouvelle.camps);
            }),
        ],
      );

  @override
  Widget build(BuildContext context) {
    return NouvelleCoquille(
      key: _cleCoquille,
      membre: widget.membre,
      roleCompte: api.role,
      scanAccueil: PageScanAccueil(
        agent: widget.membre?.matricule ?? widget.membre?.name ?? '',
      ),
      statistiques: PageStatistiquesAdmin(service: _serviceT18),
      onDestinationRefusee: (_) {
        // Lot C : destination membre touchée par un visiteur,
        // invitation douce, aucun blocage du contenu public.
        if (_role.estVisiteur) _demanderAdhesion();
      },
      nonLus: widget.nonLus,
      notificationsNonLues: _notificationsNonLues,
      onDeconnexion: widget.onDeconnexion,
      onSupprimerCompte: widget.onSupprimerCompte,
      onCompteFusionne: widget.onCompteFusionne,
      onRecherche: _ouvrirRecherche,
      onAssistant: _ouvrirAssistant,
      etatCarte: _serviceProfil.etatCarte,
      accueil: _role.estVisiteur && _invitationVisible
          ? Column(
              children: [
                _bandeauInvitation(),
                Expanded(child: _pageAccueil(context)),
              ],
            )
          : _pageAccueil(context),
      connexion: KeyedSubtree(
        key: ValueKey('connexion$_cleConnexion'),
        child: PageConnexion(
          service: _serviceConnexion,
          onRetour: _allerAccueil,
          onNaviguer: _ouvrirDestination,
        ),
      ),
      messagerie: PageMessagerie(
        service: _serviceMessagerie,
        onRetour: _allerAccueil,
        role: api.role,
      ),
      // Correctif global, 27 nov. 2026 : la cloche ouvre les
      // notifications, dont la cotisation soldée, avec son détail.
      notifications: Builder(
        builder: (context) => PageNotificationsConnexion(
          service: _serviceConnexion,
          onOuvrirCotisation: _payerCotisation,
          onReglages: () => _ouvrirDestination(DestinationNouvelle.parametres),
          onOuvrirPublication: (id) async {
            try {
              final publication = await _serviceConnexion.chargerDetail(id);
              if (!context.mounted) return;
              Navigator.of(context).push(
                MaterialPageRoute<void>(
                  builder: (_) => PageDetailConnexion(
                    service: _serviceConnexion,
                    publication: publication,
                    onOuvrirProfil: (membreId) =>
                        _ouvrirProfilDepuisNotifications(context, membreId),
                  ),
                ),
              );
            } catch (_) {
              if (!context.mounted) return;
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content:
                      Text(tr('Cette publication ne peut pas être ouverte.')),
                ),
              );
            }
          },
          onOuvrirProfil: (membreId) =>
              _ouvrirProfilDepuisNotifications(context, membreId),
        ),
      ),
      bible: PageBibleNouvelle(
        service: _serviceBible,
        lang: currentLang,
        livreInitial: _bibleLivre,
        chapitreInitial: _bibleChapitre,
        versetInitial: _bibleVerset,
      ),
      librairie: PageLibrairieNouvelle(
        service: _serviceLibrairie,
        onLireLivre: (livre) => ouvrirLivreAchete(
          context,
          livre,
          estAchete: _serviceLibrairie.estAchete(livre),
        ),
      ),
      profil: PageMonProfilNouvelle(
        service: _serviceProfil,
        onVoirCarte: () => _ouvrirDestination(DestinationNouvelle.carte),
      ),
      carte: PageCarteNouvelle(
        service: _serviceProfil,
        onPayerCartePhysique: () =>
            payerCartePhysique(context, nomMembre: widget.membre?.name ?? ''),
        onVoirPaiements: () =>
            _ouvrirDestination(DestinationNouvelle.cotisations),
        onOuvrirProfil: () => _ouvrirDestination(DestinationNouvelle.profil),
      ),
      chainePriere: PageChainePriere(service: _serviceT9),
      suivi: PageEncadrement(
        service: _serviceT9,
        encadrement: _serviceEncadrement,
        onContacter: _contacterDepuisEncadrement,
      ),
      opportunite: PageOpportunite(service: _serviceT9),
      documents: PageDocuments(
        service: _serviceT9,
        onVoirCarte: () => _ouvrirDestination(DestinationNouvelle.carte),
      ),
      croissance: PageCroissance(
        service: _serviceT9,
        onOuvrirChapitre: (livre, chapitre) {
          setState(() {
            _bibleLivre = livre;
            _bibleChapitre = chapitre;
          });
          _allerOnglet(1);
        },
      ),
      journal: const PageJournal(),
      meditation: PageMeditation(
        serviceBible: _serviceBible,
        onNoter: ({required onglet, prefill}) {
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (context) => Scaffold(
                backgroundColor: CouleursTheme.carte(context),
                appBar: AppBar(
                  automaticallyImplyLeading: false,
                  leadingWidth: 84,
                  leading: ModalRoute.of(context)?.canPop == true
                      ? RetourEcrit(
                          onRetour: () => Navigator.of(context).maybePop())
                      : null,
                  title: Text(
                    'Journal personnel',
                    style: TextStyle(color: CouleursTheme.encre(context)),
                  ),
                  backgroundColor: CouleursTheme.carte(context),
                  foregroundColor: CouleursTheme.encre(context),
                ),
                body: PageJournal(
                  initialTab: onglet,
                  prefill: prefill,
                  openForm: true,
                ),
              ),
            ),
          );
        },
        onPartagerEnStory: ({required versetTexte, required versetReference}) {
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (_) => CreationStoryPage(
                client: api,
                versetTexteInitial: versetTexte,
                versetReferenceInitial: versetReference,
              ),
            ),
          );
        },
      ),
      aide: const PageAideContact(),
      fonctions: PageFonctions(service: _serviceT9),
      abonnement: PageAbonnement(service: _serviceT9),
      aPropos: PageAPropos(
        onOuvrirBureau: () {
          Navigator.of(context).push(
            MaterialPageRoute(
              builder: (_) => PageBureau(serviceT18: _serviceT18),
            ),
          );
        },
      ),
      espaceStructure: PageEspaceStructure(
          service: _serviceT9,
          serviceT14: _serviceT14,
          serviceT18: _serviceT18,
          onOuvrirCamps: () => _ouvrirDestination(DestinationNouvelle.camps),
          onAjouterQuestionQuiz: () =>
              ajouterQuestionQuiz(context, onChange: _chargerQuizAjoutes),
          onGererQuestionsQuiz: () =>
              gererQuestionsQuiz(context, onChange: _chargerQuizAjoutes)),
      structure: PageStructure(
        service: _serviceT9,
        serviceT14: _serviceT14,
        serviceT18: _serviceT18,
        onOuvrirCamps: () => _ouvrirDestination(DestinationNouvelle.camps),
        onOuvrirEtablissements: () =>
            _ouvrirDestination(DestinationNouvelle.etablissements),
      ),
      etablissements: PageEtablissements(
        service: _serviceT18,
        onOuvrirStructure: () =>
            _ouvrirDestination(DestinationNouvelle.structure),
      ),
      cotisations: PageCotisations(
        service: _serviceT14,
        onReprendreCotisation: _payerCotisation,
      ),
      elections: PageElectionMembre(service: _serviceT18),
      competitions: PageJeuxBibliques(
        quizJour: _quizCourant,
        quizJourFait: _quizJourFait,
        onQuizJourTermine: _quizJourTermine,
      ),
      // Ancien accès Parole Vivante redirigé vers sa rubrique
      // dans Média Chrétien, sans section séparée.
      paroleVivante: PageMediaChretien(
        service: _serviceMedia,
        rubriqueInitiale: RubriqueMedia.paroleVivante,
        onRetour: _allerAccueil,
        paroleVivante: PageParoleVivante(
          service: _serviceParole,
          onRetour: _allerAccueil,
          embarque: true,
        ),
      ),
      mediaChretien: PageMediaChretien(
        service: _serviceMedia,
        onRetour: _allerAccueil,
        paroleVivante: PageParoleVivante(
          service: _serviceParole,
          onRetour: _allerAccueil,
          embarque: true,
        ),
      ),
      // Témoignages validés, désengorgement 18 déc. 2026 :
      // rubrique Média Chrétien existante, témoignages
      // approuvés seulement, retour vers l'onglet Connexion.
      temoignages: PageMediaChretien(
        service: _serviceMedia,
        rubriqueInitiale: RubriqueMedia.temoignages,
        onRetour: () => _allerOnglet(3),
        paroleVivante: PageParoleVivante(
          service: _serviceParole,
          onRetour: _allerAccueil,
          embarque: true,
        ),
      ),
      camps: PageCamps(
        activites: _activites,
        chargement: _activitesChargement,
        onReessayer: () {
          setState(() => _activitesChargement = true);
          _chargerActivites();
        },
        service: _serviceT9,
        evenementInitialId: _campOuvertId,
        onInitialConsomme: () => _campOuvertId = null,
        campsEstAdmin:
            api.role == 'admin_general' || api.role == 'admin_etablissement',
        onModifierCamp: (a) => _modifierCamp(context, a),
        onGererProgramme: (a) => _gererProgrammeCamp(context, a),
      ),
      donEntraide: const PageDonEntraide(),
      demarche: const PageDemarches(),
      presences: PageMesPresences(
        role: _role,
        onScanner: () => _ouvrirDestination(DestinationNouvelle.scanAccueil),
      ),
      resultatsScolaires: const PageMesResultatsScolaires(),
    );
  }
}
