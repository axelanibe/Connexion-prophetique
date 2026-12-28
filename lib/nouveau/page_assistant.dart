// Nouvel Assistant, tranche T5, 26 nov. 2026.
// Chatbox local, sans serveur. Bouton flottant Assistant CP,
// feuille en bas immersive avec poignée, toucher ou glisser
// vers le bas pour fermer. En-tête compact, avatar bleu nuit,
// Assistant CP, pastille IA telle que dans la maquette, statut
// En ligne avec point vert pulsant, réinitialiser et fermer.
// Horodatage discret, bulle d'accueil courte gris perle, grille
// 2x3 Sujets fréquents : une fois une carte touchée, les six
// cartes disparaissent en fondu, puis tout le bloc se retire,
// il ne reste que le message et la réponse, simplement, et le
// bouton réinitialiser ramène les six cartes. Indicateur de
// frappe à trois points, bulles utilisateur bleu nuit à droite,
// barre de saisie arrondie blanche avec micro et envoi bleu
// nuit, mention Échanges confidentiels. La pastille IA reste
// telle que validée : si Axel choisit le chatbox, elle sera
// retirée plus tard, pas dans cette tranche.
//
// Chatbox intelligent, options A et B, 3 déc. 2026 : les
// réponses aux questions libres passent par le modèle avec
// score, en français et en anglais, fautes de frappe
// tolérées, clarification par pastilles quand c'est ambigu,
// suite de conversation, réponses branchées sur les données
// réelles de la feuille (cotisation, carte, activités,
// actualités), verset par référence exacte, et bouton
// d'action sous la réponse (Régler, Voir, Voir ma carte).
// Rien d'inventé, rien n'est envoyé dehors, sauf la demande
// de prière privée, comme avant.
//
// Lot 4, 11 déc. 2026 nuit, maquette validée : douze sujets
// fréquents, actions vers les écrans existants, Camps, Mon
// profil, Mes paiements, Bible, et réponse inconnue honnête
// avec Parler à la structure et Sujets fréquents.
import 'dart:ui';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../bible.dart';
import '../i18n.dart';
import '../messagerie.dart';
import 'garde_ios_paiements.dart';
import 'grille.dart';
import 'modeles_assistant.dart';
import 'modeles_messagerie.dart';
import 'page_accueil.dart' show ActiviteAVenir;
import 'page_bible.dart';
import 'page_camps.dart';
import 'page_cotisations.dart';
import 'page_profil.dart';
import 'page_conversation_messagerie.dart';
import 'palette.dart';
import 'service_assistant.dart';
import 'service_t14.dart';
import 'service_t9.dart';
import 'service_messagerie.dart';
import 'veille_reseau.dart';
import 'smart.dart' show RetourEcrit;

/// Gris perle des bulles de l'assistant, maquette.
const _grisPerle = Color(0xFFF1F2F6);

/// Mois en français, même liste que la carte cotisation de
/// l'accueil, pour la bulle de rappel.
const _mois = [
  'janvier',
  'février',
  'mars',
  'avril',
  'mai',
  'juin',
  'juillet',
  'août',
  'septembre',
  'octobre',
  'novembre',
  'décembre',
];

/// Dates d'une activité pour le rappel : « 22 au 28 août
/// 2027 », une seule date sinon, « dates à confirmer » sans
/// date serveur.
String _datesRappel(ActiviteAVenir a) {
  final debut = a.dateDebut;
  if (debut == null) return tr('dates à confirmer');
  final fin = a.dateFin;
  if (fin == null || _memeJour(debut, fin)) return _dateRappel(debut);
  if (debut.year == fin.year && debut.month == fin.month) {
    return '${debut.day} au ${fin.day} '
        '${tr(_mois[debut.month - 1])} ${debut.year}';
  }
  return '${_dateRappel(debut)} – ${_dateRappel(fin)}';
}

String _dateRappel(DateTime d) =>
    '${d.day} ${tr(_mois[d.month - 1])} ${d.year}';

bool _memeJour(DateTime a, DateTime b) =>
    a.year == b.year && a.month == b.month && a.day == b.day;

/// Ligne d'une activité pour le rappel : « • KAIROS 2027,
/// 22 au 28 août 2027, Bonoua ».
String _ligneRappel(ActiviteAVenir a) {
  final lieu = a.lieu.trim();
  return '• ${a.titre}, ${_datesRappel(a)}'
      '${lieu.isEmpty ? '' : ', $lieu'}';
}

/// Ouvre la feuille Assistant. Le bouton flottant sert à la
/// rouvrir quand elle est fermée.
Future<void> ouvrirAssistant(
  BuildContext context, {
  required ServiceAssistant service,
  String? prenomMembre,
  ServiceMessagerie? serviceMessagerie,
  String? monMembreId,
  String? role,
  EtatCarteAssistant etatCarte = EtatCarteAssistant.inconnu,
  List<String> actualites = const [],
  VoidCallback? onVoirCarte,
}) {
  return showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: CouleursTheme.carte(context),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
    ),
    builder: (_) => FractionallySizedBox(
      heightFactor: 0.85,
      child: FeuilleAssistant(
        service: service,
        prenomMembre: prenomMembre,
        serviceMessagerie: serviceMessagerie,
        monMembreId: monMembreId,
        role: role,
        etatCarte: etatCarte,
        actualites: actualites,
        onVoirCarte: onVoirCarte,
      ),
    ),
  );
}

/// Bouton flottant Assistant CP, pastille ronde 52 px,
/// étincelle or, sans libellé, lot D 12 déc. 2026. La
/// grande pilule CP assistant prenait trop de place sur
/// l'accueil. Le nom reste en infobulle et en sémantique.
/// Pastille de connexion gardée. Verre dépoli, 8 déc.
/// 2026 : fond translucide à 80 pour cent et flou, lisible
/// sur les cartes claires et sombres. La coquille le montre
/// que sur l'accueil, sans destination ouverte, et le
/// masque au défilement, fondu 300 ms, comportement gardé.
const _svgAssistant =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>';

class BoutonFlottantAssistant extends StatelessWidget {
  const BoutonFlottantAssistant(
      {super.key, required this.onPressed, this.enLigne});
  final VoidCallback onPressed;

  /// État de connexion lu par la pastille. Sans lui, la
  /// veille partagée sert : vert quand le réseau est présent,
  /// rouge quand il est perdu. Paramètre pour les tests.
  final ValueListenable<bool>? enLigne;

  @override
  Widget build(BuildContext context) {
    final source = enLigne ?? VeilleReseau.partage.enLigne;
    return ValueListenableBuilder<bool>(
      valueListenable: source,
      builder: (context, enLigne, _) {
        return Tooltip(
          message: tr('Assistant CP'),
          child: Stack(
            clipBehavior: Clip.none,
            children: [
              Material(
                color: Colors.transparent,
                child: InkWell(
                  onTap: onPressed,
                  customBorder: const CircleBorder(),
                  child: ClipOval(
                    child: BackdropFilter(
                      filter: ImageFilter.blur(sigmaX: 8, sigmaY: 8),
                      child: Container(
                        key: const ValueKey('fabAssistant'),
                        width: 52,
                        height: 52,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: CouleursTheme.fond(context)
                              .withValues(alpha: 0.8),
                          shape: BoxShape.circle,
                          border: Border.all(
                            color: CouleursTheme.ligne(context),
                          ),
                        ),
                        child: SvgPicture.string(
                          _svgAssistant,
                          width: 24,
                          height: 24,
                          colorFilter: const ColorFilter.mode(
                            PaletteNouvelle.or,
                            BlendMode.srcIn,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              Positioned(
                top: 1,
                right: 1,
                child: Container(
                  key: const ValueKey('pastilleAssistant'),
                  width: 8,
                  height: 8,
                  decoration: BoxDecoration(
                    color: enLigne ? Colors.green : PaletteNouvelle.rougeBadge,
                    shape: BoxShape.circle,
                  ),
                ),
              ),
            ],
          ),
        );
      },
    );
  }
}

/// Ouvre l'Assistant depuis une page poussée du lot : le
/// service partagé suffit, le prénom est absent ici, la
/// feuille salue sans prénom.
void ouvrirAssistantLot(BuildContext context) {
  ouvrirAssistant(
    context,
    service: ServiceAssistantApi(api),
  );
}

class FeuilleAssistant extends StatefulWidget {
  const FeuilleAssistant({
    super.key,
    required this.service,
    this.prenomMembre,
    this.onFermer,
    this.delaiReponse = const Duration(milliseconds: 600),
    this.serviceMessagerie,
    this.monMembreId,
    this.role,
    this.cotisationChargee = false,
    this.cotisationPayee = false,
    this.cotisationEnAttente = false,
    this.activites = const [],
    this.onPayerCotisation,
    this.onVoirActivite,
    this.etatCarte = EtatCarteAssistant.inconnu,
    this.actualites = const [],
    this.onVoirCarte,
  });
  final ServiceAssistant service;

  /// Prénom du membre pour la bulle d'accueil, absent tant que
  /// la coquille ne le fournit pas.
  final String? prenomMembre;

  /// Fermeture, fournie par l'appelant en test, sinon la feuille
  /// se referme elle-même.
  final VoidCallback? onFermer;

  /// Délai avant la réponse, pour les tests seulement.
  final Duration delaiReponse;

  /// Service Messagerie pour ouvrir le fil aide, fourni par
  /// l'appelant en test, sinon ServiceMessagerieApi(api).
  final ServiceMessagerie? serviceMessagerie;

  /// Identifiant membre et rôle, pour la page de conversation
  /// du fil aide. Sans eux, lus dans le jeton par l'api globale.
  final String? monMembreId;
  final String? role;

  /// Rappel, 2 déc. 2026 : état de la cotisation du mois et
  /// activités à venir, fournis par la racine seulement quand
  /// le chatbox s'ouvre par le bouton flottant. Les pages qui
  /// ouvrent par ouvrirAssistantLot() n'en ont pas, la bulle
  /// reste silencieuse.
  final bool cotisationChargee;
  final bool cotisationPayee;
  final bool cotisationEnAttente;
  final List<ActiviteAVenir> activites;
  final VoidCallback? onPayerCotisation;

  /// Rappel, 2 déc. 2026 : ouvre l'onglet Camps sur
  /// l'événement cité, depuis le bouton « Voir » de la bulle
  /// de rappel. Absent pour les feuilles ouvertes par
  /// ouvrirAssistantLot(), la bulle n'a alors pas de bouton.
  final ValueChanged<ActiviteAVenir>? onVoirActivite;

  /// Chatbox intelligent, 3 déc. 2026 : état de la carte et
  /// titres des actualités, pour les réponses branchées sur
  /// les données réelles. Inconnus tant que la racine ne les
  /// fournit pas : la réponse reste alors générique, jamais
  /// inventée. Ouvre la page Carte depuis le bouton
  /// « Voir ma carte », absent tant que la racine ne le
  /// fournit pas.
  final EtatCarteAssistant etatCarte;
  final List<String> actualites;
  final VoidCallback? onVoirCarte;

  @override
  State<FeuilleAssistant> createState() => _FeuilleAssistantState();
}

class _FeuilleAssistantState extends State<FeuilleAssistant> {
  final _messages = <MessageAssistant>[];
  final _saisie = TextEditingController();
  final _defilement = ScrollController();
  bool _sujetsVisibles = true;
  bool _sujetsRetires = false;
  bool _enTrainDEcrire = false;
  bool _attendSujetPriere = false;

  /// Chatbox intelligent, 3 déc. 2026 : dernier sujet
  /// répondu, pour la suite de conversation ; sujets
  /// ambigus en attente de choix ; référence de chapitre
  /// en attente de son numéro de verset.
  SujetAssistant? _dernierSujet;
  List<SujetAssistant> _clarificationEnCours = const [];
  ReferenceVersetDemandee? _versetEnAttente;

  /// Clé de l'historique, suffixée par le membre quand il est
  /// connu : widget.monMembreId, sinon l'identifiant lu dans
  /// le jeton par l'api globale.
  String get _cleHistorique =>
      cleHistoriqueAssistant(widget.monMembreId ?? api.membreId);

  /// Données réelles déjà connues de la feuille, pour les
  /// réponses branchées sur les données : cotisation, carte,
  /// activités à venir, actualités. Jamais inventées.
  DonneesAssistant get _donnees => DonneesAssistant(
        cotisationChargee: widget.cotisationChargee,
        cotisationPayee: widget.cotisationPayee,
        cotisationEnAttente: widget.cotisationEnAttente,
        etatCarte: widget.etatCarte,
        activites: widget.activites
            .map((a) => ActiviteConnue(
                  titre: a.titre,
                  evenementId: a.evenementId,
                  dateDebut: a.dateDebut,
                  dateFin: a.dateFin,
                  lieu: a.lieu,
                  terminee: a.terminee,
                ))
            .toList(),
        actualites: widget.actualites,
      );

  @override
  void initState() {
    super.initState();
    _chargerHistorique();
  }

  /// Historique local, 2 déc. 2026 : rechargé à l'ouverture,
  /// grille des sujets masquée quand il n'est pas vide. JSON
  /// corrompu ou illisible : on repart vide, sans planter.
  Future<void> _chargerHistorique() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final brut = prefs.getString(_cleHistorique);
      if (brut == null || brut.isEmpty) return;
      final charges = decoderHistoriqueAssistant(brut);
      if (charges.isEmpty || !mounted) return;
      setState(() {
        _messages.addAll(gardeIosPaiementsActive
            ? charges.map((m) => !m.estUtilisateur && m.texte.contains('FCFA')
                ? MessageAssistant(
                    texte: tr(texteAccesCompteIos),
                    estUtilisateur: false,
                    creeLe: m.creeLe,
                    persistant: m.persistant,
                  )
                : m)
            : charges);
        _sujetsVisibles = false;
        _sujetsRetires = true;
      });
      _defilerBas();
    } catch (_) {
      // Historique illisible : repart vide.
    }
  }

  /// Sauvegarde locale, 50 derniers messages persistants au
  /// plus. Jamais d'écriture serveur, jamais de route nouvelle.
  Future<void> _sauvegarderHistorique() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(
          _cleHistorique, encoderHistoriqueAssistant(_messages));
    } catch (_) {
      // Sauvegarde locale en échec : la séance continue.
    }
  }

  @override
  void dispose() {
    _saisie.dispose();
    _defilement.dispose();
    super.dispose();
  }

  String get _accueil {
    final prenom = widget.prenomMembre?.trim();
    if (prenom != null && prenom.isNotEmpty) {
      return 'Shalom $prenom, je suis l’assistant CP. '
          'Choisis un sujet ou écris ta question.';
    }
    return tr('Shalom, je suis l’assistant CP. '
        'Choisis un sujet ou écris ta question.');
  }

  String get _horodatage {
    final maintenant = DateTime.now();
    final h = maintenant.hour.toString().padLeft(2, '0');
    final m = maintenant.minute.toString().padLeft(2, '0');
    return 'Aujourd’hui • $h:$m';
  }

  /// Bulle de rappel, 2 déc. 2026 : recalculée à neuf à chaque
  /// ouverture, sans persistance. Cotisation du mois si elle
  /// n'est pas réglée, 1 000 FCFA, bouton Régler sauf en
  /// attente, jamais deux demandes pour le même mois. Camps
  /// et retraites à venir, titre, dates ou « dates à
  /// confirmer », lieu si renseigné. Tarif jamais mentionné,
  /// pas de compte à rebours, pas de « dans X jours ».
  /// Silence total quand la cotisation est payée, ou son état
  /// inconnu, et qu'aucune activité ne vient. Les activités
  /// citées sont rendues avec la bulle, une par une, pour
  /// leur bouton « Voir ».
  ({String? cotisation, bool avecBouton, List<ActiviteAVenir> activites})?
      get _rappel {
    String? cotisation;
    var avecBouton = false;
    if (widget.cotisationChargee && !widget.cotisationPayee) {
      final maintenant = DateTime.now();
      final mois = tr(_mois[maintenant.month - 1]);
      final moisMajuscule = mois[0].toUpperCase() + mois.substring(1);
      if (widget.cotisationEnAttente) {
        cotisation = '${tr('Cotisation de')} $moisMajuscule '
            '${maintenant.year} : ${tr('En attente')}';
      } else if (gardeIosPaiementsActive) {
        cotisation = '${tr('Cotisation de')} $moisMajuscule '
            '${maintenant.year} : ${tr('pas encore confirmée, rien n’est bloqué')}';
      } else {
        cotisation = '${tr('Cotisation de')} $moisMajuscule '
            '${maintenant.year} : 1 000 FCFA';
        avecBouton = widget.onPayerCotisation != null;
      }
    }
    final citees = widget.activites.where((a) => !a.terminee).toList();
    if (cotisation == null && citees.isEmpty) return null;
    return (
      cotisation: cotisation,
      avecBouton: avecBouton,
      activites: citees,
    );
  }

  void _defilerBas() {
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!_defilement.hasClients) return;
      _defilement.animateTo(
        _defilement.position.maxScrollExtent,
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeOut,
      );
    });
  }

  void _ajouterMessage(String texte, bool estUtilisateur,
      {bool persistant = true,
      ActionAssistant? action,
      List<ActionAssistant> actions = const []}) {
    setState(() {
      _messages.add(MessageAssistant(
        texte: texte,
        estUtilisateur: estUtilisateur,
        creeLe: DateTime.now(),
        persistant: persistant,
        action: action,
        actions: actions,
      ));
    });
    _defilerBas();
    _sauvegarderHistorique();
  }

  /// Après le choix d'un sujet, les six cartes disparaissent
  /// en fondu, puis tout le bloc des sujets se retire.
  void _retirerSujets() {
    setState(() => _sujetsVisibles = false);
  }

  Future<void> _repondre(String texte,
      {ActionAssistant? action,
      List<ActionAssistant> actions = const []}) async {
    setState(() => _enTrainDEcrire = true);
    _defilerBas();
    await Future<void>.delayed(widget.delaiReponse);
    if (!mounted) return;
    setState(() => _enTrainDEcrire = false);
    _ajouterMessage(texte, false, action: action, actions: actions);
  }

  /// Verset par référence, 3 déc. 2026 : texte exact de la
  /// Bible chargée, Louis Segond en français, King James en
  /// anglais, jamais approximatif. Référence introuvable ou
  /// Bible indisponible : on le dit, on n'invente rien.
  Future<void> _repondreVerset(ReferenceVersetDemandee ref) async {
    setState(() => _enTrainDEcrire = true);
    _defilerBas();
    await BibleService.instance.load();
    await Future<void>.delayed(widget.delaiReponse);
    if (!mounted) return;
    setState(() => _enTrainDEcrire = false);
    if (!BibleService.instance.loaded) {
      _ajouterMessage(
        tr('La Bible n’est pas disponible pour le moment, réessaie plus tard.'),
        false,
      );
      return;
    }
    final texte = BibleService.instance
        .verseText(ref.langue, ref.livre, ref.chapitre, ref.verset ?? 0);
    if (texte == null || texte.isEmpty) {
      _ajouterMessage(
        tr('Je n’ai pas trouvé cette référence dans la Bible.'),
        false,
      );
      return;
    }
    final etiquette = BibleService.instance
        .label(ref.langue, ref.livre, ref.chapitre, ref.verset ?? 0);
    _ajouterMessage('« $texte » ($etiquette)', false);
  }

  Future<void> _choisirSujet(SujetAssistant sujet) async {
    setState(() {
      _clarificationEnCours = const [];
      if (sujet.id != 'structure' && sujet.id != 'priere') {
        _dernierSujet = sujet;
      }
    });
    if (sujet.id == 'structure') {
      // Titre exclu de l'historique : c'est un déclencheur
      // vers le fil d'aide, pas un message.
      _ajouterMessage(sujet.titre, true, persistant: false);
      _retirerSujets();
      await _ouvrirFilAide(sujet);
      return;
    }
    _ajouterMessage(sujet.titre, true);
    _retirerSujets();
    if (sujet.id == 'priere') _attendSujetPriere = true;
    final reponse = reponseSujet(sujet, _donnees);
    await _repondre(reponse.texte,
        action: reponse.action, actions: reponse.actions);
  }

  /// Choix d'une pastille de clarification : comme le choix
  /// d'un sujet, avec sa réponse branchée sur les données.
  void _choisirClarification(SujetAssistant sujet) {
    setState(() => _clarificationEnCours = const []);
    _choisirSujet(sujet);
  }

  /// Fil aide, chatbox, 2 déc. 2026 : ouvre ou crée le fil
  /// continu du membre, puis pousse l'écran de conversation
  /// de la Messagerie, par-dessus la feuille. En échec, un
  /// message d'erreur s'affiche, jamais l'ancienne réponse
  /// figée vers la Messagerie.
  Future<void> _ouvrirFilAide(SujetAssistant sujet) async {
    ConversationMessagerie? conversation;
    try {
      conversation = await widget.service.ouvrirFilAide(sujet.titre);
    } catch (_) {
      conversation = null;
    }
    if (!mounted) return;
    if (conversation == null) {
      await _repondre(tr('Je n’ai pas pu ouvrir la discussion avec la '
          'structure, réessaie plus tard.'));
      return;
    }
    final fil = conversation;
    final serviceMessagerie =
        widget.serviceMessagerie ?? ServiceMessagerieApi(api);
    await Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PageConversationMessagerie(
          service: serviceMessagerie,
          conversation: fil,
          titre: tr('Aide de la structure'),
          monMembreId: widget.monMembreId ?? api.membreId,
          role: widget.role ?? api.role,
          depuisChatbox: true,
        ),
      ),
    );
  }

  Future<void> _envoyer() async {
    final texte = _saisie.text.trim();
    if (texte.isEmpty) return;
    _saisie.clear();
    if (_clarificationEnCours.isNotEmpty) {
      setState(() => _clarificationEnCours = const []);
    }
    // Texte de prière exclu de l'historique : seule la
    // confirmation de transmission est gardée.
    _ajouterMessage(texte, true, persistant: !_attendSujetPriere);
    if (_attendSujetPriere) {
      _attendSujetPriere = false;
      setState(() => _enTrainDEcrire = true);
      _defilerBas();
      try {
        await widget.service.envoyerSujetPriere(texte);
        if (!mounted) return;
        setState(() => _enTrainDEcrire = false);
        _ajouterMessage(
          tr('Ton sujet de prière a été transmis à la structure, en privé.'),
          false,
        );
      } catch (_) {
        if (!mounted) return;
        setState(() => _enTrainDEcrire = false);
        _ajouterMessage(
          tr('La transmission n’a pas abouti, réessaie plus tard.'),
          false,
        );
      }
      return;
    }
    // Un nombre seul complète une référence de chapitre en
    // attente : « Psaume 23 » puis « 1 ».
    final numeroSeul = int.tryParse(texte);
    if (numeroSeul != null && _versetEnAttente != null) {
      final enAttente = _versetEnAttente!;
      setState(() => _versetEnAttente = null);
      await _repondreVerset(ReferenceVersetDemandee(
        livre: enAttente.livre,
        nomLivre: enAttente.nomLivre,
        chapitre: enAttente.chapitre,
        verset: numeroSeul,
        langue: enAttente.langue,
      ));
      return;
    }
    setState(() => _versetEnAttente = null);
    // Verset par référence : la Bible est chargée seulement
    // quand la question contient un chiffre, pour ne pas
    // ralentir les autres questions.
    Map<String, List<String>> nomsLivres = const {};
    if (RegExp(r'\d').hasMatch(texte)) {
      setState(() => _enTrainDEcrire = true);
      _defilerBas();
      await BibleService.instance.load();
      if (!mounted) return;
      setState(() => _enTrainDEcrire = false);
      if (!BibleService.instance.loaded &&
          RegExp(r'\d+\s*[:,.]\s*\d+').hasMatch(texte)) {
        await _repondre(
          tr('La Bible n’est pas disponible pour le moment, réessaie plus tard.'),
        );
        return;
      }
      final langues = currentLang == 'en' ? ['en', 'fr'] : ['fr', 'en'];
      nomsLivres = {
        for (final langue in langues)
          langue: BibleService.instance
              .books(langue)
              .map((livre) => livre.name)
              .toList(),
      };
    }
    final resultat = repondreQuestionLibre(
      texte,
      _donnees,
      sujetPrecedent: _dernierSujet,
      nomsLivresParLangue: nomsLivres,
    );
    if (resultat.versetEnAttente != null) {
      setState(() => _versetEnAttente = resultat.versetEnAttente);
      await _repondre(resultat.texte);
      return;
    }
    if (resultat.verset != null) {
      await _repondreVerset(resultat.verset!);
      return;
    }
    if (resultat.clarification.isNotEmpty) {
      setState(() => _clarificationEnCours = resultat.clarification);
      await _repondre(resultat.texte);
      return;
    }
    final sujet = resultat.sujet;
    if (sujet?.id == 'structure') {
      await _ouvrirFilAide(sujet!);
      return;
    }
    if (sujet != null && sujet.id != 'priere') {
      setState(() => _dernierSujet = sujet);
    }
    if (sujet?.id == 'priere') _attendSujetPriere = true;
    await _repondre(resultat.texte,
        action: resultat.action, actions: resultat.actions);
  }

  /// Une action sous une réponse : le bouton disparaît dès
  /// qu'on le touche, puis l'écran s'ouvre. Sans rappel
  /// fourni par la racine, le bouton ne s'affiche pas.
  void _executerAction(int index, ActionAssistant action) {
    setState(() {
      final message = _messages[index];
      _messages[index] = MessageAssistant(
        texte: message.texte,
        estUtilisateur: message.estUtilisateur,
        creeLe: message.creeLe,
        persistant: message.persistant,
        action: message.action?.type == action.type ? null : message.action,
        actions: message.actions.where((a) => a.type != action.type).toList(),
      );
    });
    switch (action.type) {
      case TypeActionAssistant.payerCotisation:
        if (!gardeIosPaiementsActive) widget.onPayerCotisation?.call();
      case TypeActionAssistant.voirActivite:
        final activite = _activiteParId(action.evenementId);
        if (activite != null) widget.onVoirActivite?.call(activite);
      case TypeActionAssistant.voirCarte:
        widget.onVoirCarte?.call();
      case TypeActionAssistant.filAide:
        final structure =
            sujetsFrequentsAssistant.firstWhere((s) => s.id == 'structure');
        _ouvrirFilAide(structure);
      case TypeActionAssistant.sujetsFrequents:
        setState(() {
          _sujetsVisibles = true;
          _sujetsRetires = false;
        });
        WidgetsBinding.instance.addPostFrameCallback((_) {
          if (_defilement.hasClients) {
            _defilement.animateTo(0,
                duration: const Duration(milliseconds: 300),
                curve: Curves.easeOut);
          }
        });
      case TypeActionAssistant.voirCamps:
        _pousserEcran(
          tr('Camps'),
          PageCamps(activites: widget.activites, service: ServiceT9Reel()),
        );
      case TypeActionAssistant.voirProfil:
        _pousserEcran(tr('Mon profil'), const PageMonProfilNouvelle());
      case TypeActionAssistant.voirPaiements:
        _pousserEcran(
            tr('Mes paiements'), PageCotisations(service: ServiceT14Reel()));
      case TypeActionAssistant.voirBible:
        _pousserEcran(tr('Bible'), PageBibleNouvelle(lang: currentLang));
    }
  }

  /// Écran existant poussé par-dessus la feuille, lot 4 :
  /// les pages destinations sont des corps de liste, la
  /// coquille leur donne normalement leur titre.
  void _pousserEcran(String titre, Widget corps) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => Scaffold(
          appBar: AppBar(
              automaticallyImplyLeading: false,
              leadingWidth: 84,
              leading: ModalRoute.of(context)?.canPop == true
                  ? RetourEcrit(
                      onRetour: () => Navigator.of(context).maybePop())
                  : null,
              title: Text(titre)),
          body: corps,
        ),
      ),
    );
  }

  bool _actionDisponible(ActionAssistant action) {
    switch (action.type) {
      case TypeActionAssistant.payerCotisation:
        return !gardeIosPaiementsActive && widget.onPayerCotisation != null;
      case TypeActionAssistant.voirActivite:
        return widget.onVoirActivite != null &&
            _activiteParId(action.evenementId) != null;
      case TypeActionAssistant.voirCarte:
        return widget.onVoirCarte != null;
      case TypeActionAssistant.filAide:
      case TypeActionAssistant.sujetsFrequents:
      case TypeActionAssistant.voirCamps:
      case TypeActionAssistant.voirProfil:
      case TypeActionAssistant.voirPaiements:
      case TypeActionAssistant.voirBible:
        return true;
    }
  }

  ActiviteAVenir? _activiteParId(String? id) {
    if (id == null) return null;
    for (final activite in widget.activites) {
      if (activite.evenementId == id) return activite;
    }
    return null;
  }

  void _reinitialiser() {
    setState(() {
      _messages.clear();
      _sujetsVisibles = true;
      _sujetsRetires = false;
      _enTrainDEcrire = false;
      _attendSujetPriere = false;
      _dernierSujet = null;
      _clarificationEnCours = const [];
      _versetEnAttente = null;
    });
  }

  /// Nouvelle discussion : réinitialise la feuille et efface
  /// l'historique gardé sur l'appareil, après confirmation,
  /// comme « Vider le cache ».
  Future<void> _nouvelleDiscussion() async {
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Nouvelle discussion ?')),
        content: Text(tr('La conversation avec l’assistant est effacée '
            'de cet appareil.')),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx, false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            style: FilledButton.styleFrom(
                backgroundColor: const Color(0xFFB3261E)),
            onPressed: () => Navigator.pop(ctx, true),
            child: Text(tr('Nouvelle discussion')),
          ),
        ],
      ),
    );
    if (confirmer != true || !mounted) return;
    _reinitialiser();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove(_cleHistorique);
    } catch (_) {}
  }

  void _fermer() {
    if (widget.onFermer != null) {
      widget.onFermer!();
    } else {
      Navigator.of(context).maybePop();
    }
  }

  @override
  Widget build(BuildContext context) {
    final rappel = _rappel;
    // Clavier, 2 déc. 2026 : la feuille ne se réduit pas
    // d'elle-même quand le clavier s'ouvre, le champ restait
    // caché dessous. Le bas de la feuille remonte de la
    // hauteur du clavier, le champ reste visible au-dessus.
    return Padding(
      padding:
          EdgeInsets.only(bottom: MediaQuery.of(context).viewInsets.bottom),
      child: Column(
        children: [
          GestureDetector(
            key: const ValueKey('poigneeAssistant'),
            onTap: _fermer,
            behavior: HitTestBehavior.opaque,
            child: Padding(
              padding: const EdgeInsets.only(top: 10, bottom: 4),
              child: Container(
                width: 40,
                height: 4,
                decoration: BoxDecoration(
                  color: const Color(0xFFE3E7EE),
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
          ),
          _EnTete(
            onReinitialiser: _reinitialiser,
            onNouvelleDiscussion: _nouvelleDiscussion,
            onFermer: _fermer,
          ),
          Expanded(
            child: ListView(
              controller: _defilement,
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
              children: [
                Center(
                  child: Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF1F2F6),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      _horodatage,
                      style: const TextStyle(
                          color: Color(0xFF54626F), fontSize: 11),
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                _BulleAssistant(texte: _accueil),
                const SizedBox(height: 12),
                if (rappel != null) ...[
                  _BulleRappel(
                    key: const ValueKey('bulleRappel'),
                    cotisation: rappel.cotisation,
                    avecBouton: rappel.avecBouton,
                    onPayer: widget.onPayerCotisation,
                    activites: rappel.activites,
                    onVoirActivite: widget.onVoirActivite,
                  ),
                  const SizedBox(height: 12),
                ],
                if (!_sujetsRetires)
                  AnimatedOpacity(
                    opacity: _sujetsVisibles ? 1 : 0,
                    duration: const Duration(milliseconds: 300),
                    onEnd: () {
                      if (!_sujetsVisibles && mounted) {
                        setState(() => _sujetsRetires = true);
                      }
                    },
                    child: _GrilleSujets(onChoisir: _choisirSujet),
                  ),
                for (var i = 0; i < _messages.length; i++) ...[
                  const SizedBox(height: 10),
                  if (_messages[i].estUtilisateur)
                    _BulleUtilisateur(texte: _messages[i].texte)
                  else
                    _BulleAssistant(texte: _messages[i].texte),
                  if (_messages[i]
                      .toutesActions
                      .where(_actionDisponible)
                      .isNotEmpty) ...[
                    const SizedBox(height: 8),
                    Padding(
                      padding: const EdgeInsets.only(left: 38),
                      child: Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          for (final action in _messages[i]
                              .toutesActions
                              .where(_actionDisponible))
                            _LigneAction(
                              action: action,
                              onExecuter: () => _executerAction(i, action),
                            ),
                        ],
                      ),
                    ),
                  ],
                ],
                if (_enTrainDEcrire) ...[
                  const SizedBox(height: 10),
                  const _IndicateurFrappe(),
                ],
              ],
            ),
          ),
          if (_clarificationEnCours.isNotEmpty)
            _ChoixClarification(
              sujets: _clarificationEnCours,
              onChoisir: _choisirClarification,
            ),
          _BarreSaisie(
            controleur: _saisie,
            onEnvoyer: _envoyer,
            onMicro: () {
              ScaffoldMessenger.of(context).showSnackBar(
                SnackBar(
                  content:
                      Text(tr('La saisie vocale n’est pas encore disponible.')),
                ),
              );
            },
          ),
        ],
      ),
    );
  }
}

/// En-tête compact : avatar bleu nuit, Assistant CP, pastille
/// IA, En ligne avec point vert pulsant, réinitialiser, fermer.
class _EnTete extends StatelessWidget {
  const _EnTete({
    required this.onReinitialiser,
    required this.onNouvelleDiscussion,
    required this.onFermer,
  });
  final VoidCallback onReinitialiser;
  final VoidCallback onNouvelleDiscussion;
  final VoidCallback onFermer;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 6, 8, 10),
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: Color(0xFFF1F2F6))),
      ),
      child: Row(
        children: [
          const CircleAvatar(
            radius: 22,
            backgroundColor: PaletteNouvelle.bleuNuit,
            child: Icon(
              LucideIcons.house,
              color: PaletteNouvelle.surSombre,
              size: 20,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Flexible(
                      child: Text(
                        tr('Assistant CP'),
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: PaletteNouvelle.bleuNuit,
                          fontSize: 15,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                    ),
                    SizedBox(width: 6),
                    _PastilleIa(),
                  ],
                ),
                SizedBox(height: 2),
                Row(
                  children: [
                    _PointPulsant(),
                    SizedBox(width: 6),
                    Text(
                      tr('En ligne'),
                      style: TextStyle(
                        color: CouleursTheme.estSombre(context)
                            ? const Color(0xFF81C784)
                            : const Color(0xFF2E7D32),
                        fontSize: 12,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          IconButton(
            key: const ValueKey('nouvelleDiscussionAssistant'),
            tooltip: tr('Nouvelle discussion'),
            icon: Icon(LucideIcons.messageCirclePlus,
                color: CouleursTheme.doux(context)),
            onPressed: onNouvelleDiscussion,
          ),
          IconButton(
            key: const ValueKey('reinitialiserAssistant'),
            tooltip: tr('Réinitialiser'),
            icon:
                Icon(LucideIcons.rotateCcw, color: CouleursTheme.doux(context)),
            onPressed: onReinitialiser,
          ),
          IconButton(
            key: const ValueKey('fermerAssistant'),
            tooltip: tr('Fermer'),
            icon: const Icon(LucideIcons.x, color: PaletteNouvelle.bleuNuit),
            onPressed: onFermer,
          ),
        ],
      ),
    );
  }
}

/// Pastille IA telle que dans la maquette validée.
class _PastilleIa extends StatelessWidget {
  const _PastilleIa();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(
        // Lot 4, 11 déc. 2026 : pastille gris bleu et or
        // trait fin, plus de crème, clair et sombre.
        color: CouleursTheme.pastille(context),
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Text(
        'IA',
        style: TextStyle(
          color: CouleursTheme.orIcone(context),
          fontSize: 10,
          fontWeight: FontWeight.w800,
        ),
      ),
    );
  }
}

class _PointPulsant extends StatefulWidget {
  const _PointPulsant();

  @override
  State<_PointPulsant> createState() => _PointPulsantState();
}

class _PointPulsantState extends State<_PointPulsant>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controleur;

  @override
  void initState() {
    super.initState();
    _controleur = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controleur,
      builder: (_, __) {
        final echelle = 1 + 0.5 * _controleur.value;
        return Container(
          width: 8 * echelle,
          height: 8 * echelle,
          decoration: const BoxDecoration(
            color: Colors.green,
            shape: BoxShape.circle,
          ),
        );
      },
    );
  }
}

/// Grille 2x3 des sujets fréquents, cartes blanches avec icône.
class _GrilleSujets extends StatelessWidget {
  const _GrilleSujets({required this.onChoisir});
  final ValueChanged<SujetAssistant> onChoisir;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: EdgeInsets.only(left: 4, bottom: 10),
          child: Text(
            tr('Sujets fréquents'),
            style: TextStyle(
              color: CouleursTheme.doux(context),
              fontSize: 11,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            crossAxisSpacing: Grille.tuile,
            mainAxisSpacing: Grille.tuile,
            // 96 et non 76, tranche SVG, 30 nov. 2026 : une tuile
            // de 76 ne tient pas l'icône 32 et un titre sur 2
            // lignes, elle débordait de 16 px au téléphone, la
            // feuille ouverte depuis une barre du lot le montrait.
            // Calibrage des tuiles, 2 déc. 2026 : pastille 28 et
            // padding vertical 4, au lieu de 32 et 8, pour tenir
            // un titre sur 2 lignes jusqu'à F = 1,7, sans toucher
            // à la tuile de 96 ni à l'icône de 18.
            mainAxisExtent: 96,
          ),
          itemCount: sujetsFrequentsAssistant.length,
          itemBuilder: (_, i) {
            final sujet = sujetsFrequentsAssistant[i];
            return InkWell(
              key: ValueKey('sujet-${sujet.id}'),
              onTap: () => onChoisir(sujet),
              borderRadius: BorderRadius.circular(16),
              child: Container(
                padding: const EdgeInsets.fromLTRB(12, 4, 12, 4),
                decoration: BoxDecoration(
                  // Lot 4, 11 déc. 2026 : carte suivant le
                  // thème, plus de blanc codé en dur en sombre.
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Container(
                      width: 28,
                      height: 28,
                      decoration: BoxDecoration(
                        // Lot 4, 11 déc. 2026 : pastille gris
                        // bleu #EEF2F9 en clair, bleu nuit
                        // relevé en sombre, icône or trait fin
                        // #9A7414 en clair, or vif en sombre.
                        color: CouleursTheme.pastille(context),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Icon(
                        sujet.icone,
                        color: CouleursTheme.orIcone(context),
                        size: 18,
                      ),
                    ),
                    Text(
                      sujet.titre,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        ),
      ],
    );
  }
}

class _BulleAssistant extends StatelessWidget {
  const _BulleAssistant({required this.texte});
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const CircleAvatar(
          radius: 14,
          backgroundColor: PaletteNouvelle.bleuNuit,
          child: Icon(
            LucideIcons.house,
            color: PaletteNouvelle.surSombre,
            size: 14,
          ),
        ),
        const SizedBox(width: 10),
        Flexible(
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: _grisPerle,
              borderRadius: const BorderRadius.only(
                topLeft: Radius.circular(4),
                topRight: Radius.circular(16),
                bottomLeft: Radius.circular(16),
                bottomRight: Radius.circular(16),
              ),
              border: Border.all(color: const Color(0xFFE3E7EE)),
            ),
            child: Text(
              texte,
              style: const TextStyle(
                color: PaletteNouvelle.bleuNuit,
                fontSize: 13,
                height: 1.4,
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _BulleRappel extends StatelessWidget {
  const _BulleRappel({
    super.key,
    this.cotisation,
    required this.avecBouton,
    this.onPayer,
    this.activites = const [],
    this.onVoirActivite,
  });
  final String? cotisation;
  final bool avecBouton;
  final VoidCallback? onPayer;

  /// Activités citées, une ligne chacune, avec son bouton
  /// « Voir » quand le rappel sait où ouvrir l'événement.
  final List<ActiviteAVenir> activites;
  final ValueChanged<ActiviteAVenir>? onVoirActivite;

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const CircleAvatar(
          radius: 14,
          backgroundColor: PaletteNouvelle.bleuNuit,
          child: Icon(
            LucideIcons.house,
            color: PaletteNouvelle.surSombre,
            size: 14,
          ),
        ),
        const SizedBox(width: 10),
        Flexible(
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: BoxDecoration(
              color: _grisPerle,
              borderRadius: const BorderRadius.only(
                topLeft: Radius.circular(4),
                topRight: Radius.circular(16),
                bottomLeft: Radius.circular(16),
                bottomRight: Radius.circular(16),
              ),
              border: Border.all(color: const Color(0xFFE3E7EE)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (cotisation != null)
                  Text(
                    cotisation!,
                    style: const TextStyle(
                      color: PaletteNouvelle.bleuNuit,
                      fontSize: 13,
                      height: 1.4,
                    ),
                  ),
                if (avecBouton) ...[
                  const SizedBox(height: 10),
                  SizedBox(
                    width: double.infinity,
                    child: FilledButton(
                      key: const ValueKey('reglerCotisationRappel'),
                      onPressed: onPayer,
                      style: FilledButton.styleFrom(
                        backgroundColor: PaletteNouvelle.bleuNuit,
                        foregroundColor: Colors.white,
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(12),
                        ),
                      ),
                      child: Text(
                        tr('Régler ma cotisation'),
                        style: const TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ),
                ],
                for (var i = 0; i < activites.length; i++) ...[
                  if (cotisation != null || avecBouton || i > 0)
                    const SizedBox(height: 8),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          _ligneRappel(activites[i]),
                          style: const TextStyle(
                            color: PaletteNouvelle.bleuNuit,
                            fontSize: 13,
                            height: 1.4,
                          ),
                        ),
                      ),
                      if (onVoirActivite != null) ...[
                        const SizedBox(width: 8),
                        TextButton(
                          key: ValueKey('voirActiviteRappel-$i'),
                          onPressed: () => onVoirActivite!(activites[i]),
                          style: TextButton.styleFrom(
                            padding: const EdgeInsets.symmetric(horizontal: 8),
                            minimumSize: const Size(0, 32),
                            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                          ),
                          child: Text(
                            tr('Voir'),
                            style: const TextStyle(
                              color: PaletteNouvelle.bleuNuit,
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ),
                      ],
                    ],
                  ),
                ],
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _BulleUtilisateur extends StatelessWidget {
  const _BulleUtilisateur({required this.texte});
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.end,
      children: [
        Flexible(
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            decoration: const BoxDecoration(
              color: PaletteNouvelle.bleuNuit,
              borderRadius: BorderRadius.only(
                topLeft: Radius.circular(16),
                topRight: Radius.circular(4),
                bottomLeft: Radius.circular(16),
                bottomRight: Radius.circular(16),
              ),
            ),
            child: Text(
              texte,
              style: const TextStyle(
                color: Colors.white,
                fontSize: 13,
                height: 1.4,
              ),
            ),
          ),
        ),
      ],
    );
  }
}

/// Bouton d'action sous une réponse, 3 déc. 2026 : Régler,
/// Voir, Voir ma carte. Il disparaît dès qu'on le touche.
class _LigneAction extends StatelessWidget {
  const _LigneAction({required this.action, required this.onExecuter});
  final ActionAssistant action;
  final VoidCallback onExecuter;

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      key: ValueKey('actionAssistant-${action.type.name}'),
      onPressed: onExecuter,
      style: FilledButton.styleFrom(
        backgroundColor: PaletteNouvelle.bleuNuit,
        foregroundColor: Colors.white,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
      ),
      child: Text(
        action.libelle,
        style: const TextStyle(
          fontSize: 13,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }
}

/// Pastilles de clarification, 3 déc. 2026 : quand la
/// question est ambiguë, le membre touche le sujet voulu.
class _ChoixClarification extends StatelessWidget {
  const _ChoixClarification({
    required this.sujets,
    required this.onChoisir,
  });
  final List<SujetAssistant> sujets;
  final ValueChanged<SujetAssistant> onChoisir;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: CouleursTheme.carte(context),
      padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
      child: Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          for (final sujet in sujets)
            OutlinedButton(
              key: ValueKey('clarification-${sujet.id}'),
              onPressed: () => onChoisir(sujet),
              style: OutlinedButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context),
                side: BorderSide(color: CouleursTheme.ligne(context)),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(20),
                ),
              ),
              child: Text(
                sujet.titre,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ),
        ],
      ),
    );
  }
}

/// Indicateur de frappe à trois points.
class _IndicateurFrappe extends StatelessWidget {
  const _IndicateurFrappe();

  @override
  Widget build(BuildContext context) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const CircleAvatar(
          radius: 14,
          backgroundColor: PaletteNouvelle.bleuNuit,
          child: Icon(
            LucideIcons.house,
            color: PaletteNouvelle.surSombre,
            size: 14,
          ),
        ),
        const SizedBox(width: 10),
        Container(
          key: const ValueKey('indicateurFrappe'),
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          decoration: BoxDecoration(
            color: _grisPerle,
            borderRadius: const BorderRadius.only(
              topLeft: Radius.circular(4),
              topRight: Radius.circular(16),
              bottomLeft: Radius.circular(16),
              bottomRight: Radius.circular(16),
            ),
            border: Border.all(color: const Color(0xFFE3E7EE)),
          ),
          child: const Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              _PointFrappe(delai: 0),
              SizedBox(width: 4),
              _PointFrappe(delai: 150),
              SizedBox(width: 4),
              _PointFrappe(delai: 300),
            ],
          ),
        ),
      ],
    );
  }
}

class _PointFrappe extends StatefulWidget {
  const _PointFrappe({required this.delai});
  final int delai;

  @override
  State<_PointFrappe> createState() => _PointFrappeState();
}

class _PointFrappeState extends State<_PointFrappe>
    with SingleTickerProviderStateMixin {
  late final AnimationController _controleur;

  @override
  void initState() {
    super.initState();
    _controleur = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 1200),
    )..repeat();
    Future<void>.delayed(Duration(milliseconds: widget.delai), () {
      if (mounted) _controleur.forward();
    });
  }

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _controleur,
      builder: (_, __) {
        final t = _controleur.value;
        final decalage = t < 0.4 ? -4 * (t / 0.4) : 0.0;
        return Transform.translate(
          offset: Offset(0, decalage),
          child: Container(
            width: 6,
            height: 6,
            decoration: const BoxDecoration(
              color: PaletteNouvelle.bleuNuit,
              shape: BoxShape.circle,
            ),
          ),
        );
      },
    );
  }
}

/// Barre de saisie arrondie blanche, micro et envoi bleu nuit,
/// mention Échanges confidentiels en dessous.
class _BarreSaisie extends StatelessWidget {
  const _BarreSaisie({
    required this.controleur,
    required this.onEnvoyer,
    required this.onMicro,
  });
  final TextEditingController controleur;
  final VoidCallback onEnvoyer;
  final VoidCallback onMicro;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.fromLTRB(14, 10, 14, 24),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(28),
              border: Border.all(color: const Color(0xFFE3E7EE)),
            ),
            padding:
                const EdgeInsets.only(left: 16, right: 6, top: 6, bottom: 6),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: controleur,
                    textInputAction: TextInputAction.send,
                    onSubmitted: (_) => onEnvoyer(),
                    style: const TextStyle(color: PaletteNouvelle.bleuNuit),
                    decoration: InputDecoration(
                      hintText: tr('Écris ta question…'),
                      hintStyle: const TextStyle(color: Color(0xFF54626F)),
                      border: InputBorder.none,
                    ),
                  ),
                ),
                IconButton(
                  key: const ValueKey('microAssistant'),
                  tooltip: tr('Message vocal'),
                  icon: const Icon(LucideIcons.mic, color: Color(0xFF54626F)),
                  onPressed: onMicro,
                ),
                CircleAvatar(
                  backgroundColor: PaletteNouvelle.bleuNuit,
                  child: IconButton(
                    key: const ValueKey('boutonEnvoyerAssistant'),
                    tooltip: tr('Envoyer'),
                    icon: const Icon(LucideIcons.send,
                        color: Colors.white, size: 18),
                    onPressed: onEnvoyer,
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(LucideIcons.lock, size: 10, color: PaletteNouvelle.orFonce),
              SizedBox(width: 4),
              Text(
                tr('Échanges confidentiels'),
                style: TextStyle(color: Color(0xFF54626F), fontSize: 10),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
