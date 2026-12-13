// Nouvelle Messagerie, tranche T4, 26 nov. 2026.
// Écran d'une conversation : en-tête avec la présence de
// l'autre membre, mention « Échanges modérés par la structure »,
// messages en bulles, message vocal écoutable, appel manqué en
// ligne rouge, barre d'écriture blanche, champ
// « Écrire un message » blanc bordé, bouton d'envoi bleu nuit,
// trombone pour une pièce jointe, micro pour un message vocal.
// Les réponses désactivées masquent la saisie, comme le canal
// d'annonces de la structure.
import '../i18n.dart';
import 'dart:async';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../app_models.dart';
import '../appels.dart';
import '../magnetophone.dart';
import '../messagerie.dart' hide motifsSignalement;
import '../push_notifications.dart';
import 'avatar_membre.dart';
import 'modeles_connexion.dart';
import 'modeles_messagerie.dart';
import 'palette.dart';
import 'relais_appels.dart';
import 'veille_reseau.dart';

/// Réponses rapides de la structure, chatbox, 2 déc. 2026 :
/// 6 au plus, en dur, côté structure seulement. Un toucher
/// insère le texte dans le champ, sans l'envoyer seul.
const reponsesRapidesStructure = [
  'Merci, c’est noté',
  'Je transmets au Bureau',
  'Pouvez-vous préciser ?',
  'C’est réglé',
  'Je reviens vers vous',
  'Merci pour votre patience',
];

/// Réponses rapides du membre, chatbox, 2 déc. 2026 :
/// 3 au plus, en dur, côté membre seulement, fil aide non
/// résolu. Un toucher insère le texte dans le champ, sans
/// l'envoyer seul, comme côté structure.
const reponsesRapidesMembre = [
  'Merci',
  'C’est réglé',
  'J’ai une autre question',
];

/// Rôles qui répondent dans le fil aide, administrateur
/// général et administrateurs d'établissement.
bool estRepondantStructure(String? role) =>
    role == 'admin_general' || role == 'admin_etablissement';

class PageConversationMessagerie extends StatefulWidget {
  const PageConversationMessagerie({
    super.key,
    required this.service,
    required this.conversation,
    required this.titre,
    this.monMembreId,
    this.onOuvrirAppelEnCours,
    this.depuisChatbox = false,
    this.role,
    this.delaiRechargement = const Duration(seconds: 5),
  });
  final ServiceMessagerie service;
  final ConversationMessagerie conversation;
  final String titre;
  final String? monMembreId;

  /// Ouvre l'écran d'appel sortant, injecté pour les tests :
  /// sans lui, l'ouvreur réel pousse EcranAppelEnCours.
  final OuvrirAppelEnCours? onOuvrirAppelEnCours;

  /// Fil ouvert depuis le chatbox Assistant : vocal et appel
  /// masqués, le chatbox reste écrit, sans doublon.
  final bool depuisChatbox;

  /// Rôle de l'utilisateur courant, lu dans le jeton : les
  /// réponses rapides ne s'affichent que pour un répondant
  /// de la structure, admin_general ou admin_etablissement.
  final String? role;

  /// Rechargement des messages quand le fil est ouvert,
  /// 15 secondes, lecture seule, sans écriture en base.
  final Duration delaiRechargement;

  @override
  State<PageConversationMessagerie> createState() =>
      _PageConversationMessagerieState();
}

class _PageConversationMessagerieState
    extends State<PageConversationMessagerie> {
  final _texte = TextEditingController();
  List<MessageMessagerie> _messages = [];

  /// Dernières lectures des participants actifs, 10 déc. 2026,
  /// reçus de lecture niveau 1 : identifiant du membre vers sa
  /// dernière lecture, pour les coches des messages propres.
  /// Rechargées à chaque chargement, silencieux ou non, pour que
  /// les coches se mettent à jour quand l'autre lit pendant que
  /// le fil est ouvert.
  Map<String, DateTime?> _lectures = {};
  bool _chargement = true;
  bool _envoiEnCours = false;
  bool _enLigne = false;
  String? _erreur;

  /// Enregistrement vocal en cours, 28 nov. 2026 : le micro
  /// n'est demandé qu'au toucher du bouton, jamais avant.
  final EnregistreurAudio _enregistreur = EnregistreurAudioRecord();
  var _enregistrementEnCours = false;
  var _dureeEnregistrement = Duration.zero;
  Timer? _minuteurEnregistrement;

  /// Appel sortant en cours de lancement, un seul à la fois.
  var _appelEnCours = false;

  /// Sondage de l'appel entrant toutes les 3 secondes, T21,
  /// miroir de l'ancien _verifierAppelActif.
  Timer? _minuteurAppel;

  /// Rechargement des messages toutes les 15 secondes quand
  /// le fil est ouvert, chatbox, 2 déc. 2026 : lecture seule,
  /// sans écriture en base, annulé à la fermeture.
  Timer? _minuteurRechargement;
  StreamSubscription<Map<String, String>>? _abonnementPush;

  /// Appel entrant déjà ouvert, pour ne pas le rouvrir.
  String? _appelEntrantOuvertId;

  @override
  void initState() {
    super.initState();
    VeilleReseau.partage.ajouterReprise(_recharger);
    MessagerieLectureService.instance
        .ouvrirConversation(widget.conversation.id);
    _abonnementPush = PushNotifications.instance.onForeground.listen((data) {
      if (data['type'] == 'nouveau_message' &&
          (data['lien_id'] ?? data['conversation_id']) ==
              widget.conversation.id) {
        _recharger();
      }
    });
    _charger();
    _minuteurAppel = Timer.periodic(
      delaiVerificationAppelEntrant,
      (_) => _verifierAppelActif(),
    );
    _minuteurRechargement = Timer.periodic(
      widget.delaiRechargement,
      (_) => _recharger(),
    );
  }

  @override
  void dispose() {
    _minuteurAppel?.cancel();
    _minuteurRechargement?.cancel();
    _abonnementPush?.cancel();
    MessagerieLectureService.instance
        .fermerConversation(widget.conversation.id);
    _minuteurEnregistrement?.cancel();
    VeilleReseau.partage.retirerReprise(_recharger);
    _texte.dispose();
    _enregistreur.annuler();
    _enregistreur.liberer();
    super.dispose();
  }

  /// Rechargement à la reprise du réseau, tranche T10 : sans
  /// vider les messages, sans marquer de nouveau comme lu,
  /// la discussion déjà affichée reste en place.
  Future<void> _recharger() => _charger(silencieux: true);

  Future<void> _charger({bool silencieux = false}) async {
    final contenuDejaLa = _messages.isNotEmpty;
    if (!silencieux || !contenuDejaLa) {
      setState(() {
        _chargement = true;
        _erreur = null;
      });
    }
    try {
      final messages =
          await widget.service.chargerMessages(widget.conversation.id);
      final lectures =
          await widget.service.chargerLectures(widget.conversation.id);
      var enLigne = false;
      if (widget.conversation.type == 'directe') {
        final presence =
            await widget.service.chargerPresence([widget.conversation]);
        enLigne = presence[widget.conversation.id] ?? false;
      }
      // Ouverture et nouveau message pendant lecture, marquage
      // serveur immédiat. Ancien code silencieux laissait badge.
      await widget.service.marquerLue(widget.conversation.id);
      if (!mounted) return;
      setState(() {
        _messages = messages;
        _lectures = lectures;
        _enLigne = enLigne;
        _chargement = false;
        _erreur = null;
      });
      _verifierAppelActif();
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        // Les messages déjà affichés restent en place,
        // l'écran d'erreur ne sort que quand il n'y a rien.
        if (!contenuDejaLa) {
          _erreur =
              tr('La discussion ne peut pas être chargée pour le moment.');
        }
      });
    }
  }

  Future<void> _envoyer() async {
    final texte = _texte.text.trim();
    if (texte.isEmpty || _envoiEnCours) return;
    setState(() => _envoiEnCours = true);
    try {
      final message = await widget.service.envoyerMessage(
        widget.conversation.id,
        texte,
      );
      if (!mounted) return;
      setState(() {
        _messages = [..._messages, message];
        _texte.clear();
        _envoiEnCours = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _envoiEnCours = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Le message n’a pas pu être envoyé.'))),
      );
    }
  }

  /// Réponse rapide, chatbox, 2 déc. 2026 : un toucher insère
  /// le texte dans le champ d'envoi, sans l'envoyer seul.
  void _insererReponseRapide(String texte) {
    _texte.text = texte;
    _texte.selection = TextSelection.collapsed(offset: texte.length);
  }

  /// Message vocal, 28 nov. 2026 : toucher le micro pour
  /// enregistrer, toucher le carré pour arrêter et envoyer.
  /// 5 minutes au plus côté serveur, comme les stories.
  Future<void> _demarrerEnregistrement() async {
    if (_envoiEnCours || _enregistrementEnCours) return;
    final ok = await _enregistreur.demarrer();
    if (!mounted) return;
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
            content: Text(_enregistreur is EnregistreurAudioRecord &&
                    _enregistreur.derniereErreur != null
                ? _enregistreur.derniereErreur!
                : tr('Enregistrement impossible.'))),
      );
      return;
    }
    setState(() {
      _enregistrementEnCours = true;
      _dureeEnregistrement = Duration.zero;
    });
    _minuteurEnregistrement = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() {
        _dureeEnregistrement += const Duration(seconds: 1);
      });
      if (_dureeEnregistrement.inSeconds >= 300) _arreterEtEnvoyerVocal();
    });
  }

  Future<void> _arreterEtEnvoyerVocal() async {
    if (!_enregistrementEnCours) return;
    _minuteurEnregistrement?.cancel();
    final son = await _enregistreur.arreter();
    if (!mounted) return;
    setState(() => _enregistrementEnCours = false);
    if (son == null) return;
    final dureeSecondes = (son.dureeMs / 1000).round().clamp(1, 300);
    final extension = son.mime.contains('mp4') || son.mime.contains('m4a')
        ? 'm4a'
        : son.mime.contains('mpeg')
            ? 'mp3'
            : son.mime.contains('ogg')
                ? 'ogg'
                : son.mime.contains('wav')
                    ? 'wav'
                    : 'webm';
    setState(() => _envoiEnCours = true);
    try {
      final message = await widget.service.envoyerMessageVocal(
        widget.conversation.id,
        octets: son.octets,
        nomFichier: 'vocal.$extension',
        dureeSecondes: dureeSecondes,
      );
      if (!mounted) return;
      setState(() {
        _messages = [..._messages, message];
        _envoiEnCours = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _envoiEnCours = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Le message vocal n’a pas pu être envoyé.'))),
      );
    }
  }

  Future<void> _annulerEnregistrement() async {
    if (!_enregistrementEnCours) return;
    _minuteurEnregistrement?.cancel();
    await _enregistreur.annuler();
    if (mounted) setState(() => _enregistrementEnCours = false);
  }

  /// Pièce jointe, 28 nov. 2026 : image, PDF ou Word, 10 Mo
  /// au plus, comme côté serveur.
  Future<void> _choisirFichier() async {
    if (_envoiEnCours || _enregistrementEnCours) return;
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const [
        'jpg',
        'jpeg',
        'png',
        'webp',
        'pdf',
        'doc',
        'docx'
      ],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible de lire ce fichier.'))),
      );
      return;
    }
    if (octets.length > 10 * 1024 * 1024) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Fichier trop lourd, 10 Mo maximum.'))),
      );
      return;
    }
    setState(() => _envoiEnCours = true);
    try {
      final message = await widget.service.envoyerMessageFichier(
        widget.conversation.id,
        octets: octets,
        nomFichier: fichier.name,
      );
      if (!mounted) return;
      setState(() {
        _messages = [..._messages, message];
        _envoiEnCours = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() => _envoiEnCours = false);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('La pièce jointe n’a pas pu être envoyée.'))),
      );
    }
  }

  Future<void> _signaler() async {
    final motif = await showModalBottomSheet<String>(
      context: context,
      builder: (_) => _FeuilleMotifs(titre: tr('Signaler cette discussion')),
    );
    if (motif == null || !mounted) return;
    try {
      await widget.service.signaler(
        cibleType: 'conversation',
        cibleId: widget.conversation.id,
        motif: motif,
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
            content:
                Text(tr('Signalement envoyé. La structure va l’examiner.'))),
      );
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Le signalement n’a pas pu être envoyé.'))),
      );
    }
  }

  /// Appeler l'autre membre de cette conversation directe, T21,
  /// miroir de l'ancien _appeler : un seul appel actif à la fois,
  /// micro et caméra demandés avant d'ouvrir l'écran, pour que
  /// les fenêtres système ne mangent pas les 30 secondes de
  /// sonnerie. L'écran s'ouvre aussitôt, la création se fait en
  /// arrière-plan, l'écran attend son identifiant.
  Future<void> _appeler(String type) async {
    if (_appelEnCours) return;
    final autorise = await autorisationsAppel(video: type == 'video');
    if (!autorise) {
      if (!mounted) return;
      await expliquerAutorisationsRefusees(context, video: type == 'video');
      return;
    }
    if (!mounted) return;
    setState(() => _appelEnCours = true);
    final creation = widget.service.appeler(widget.conversation.id, type: type);
    setState(() => _appelEnCours = false);
    if (!mounted) {
      // Écran non ouvert : la création en échec ne doit pas
      // rester sans écouteur d'erreur.
      unawaited(creation.catchError((_) => <String, dynamic>{}));
      return;
    }
    final ouvrir = widget.onOuvrirAppelEnCours ?? ouvrirAppelEnCoursParDefaut;
    ouvrir(
      context,
      ecranAppelEnCours(
        typeAppel: type,
        autreNom: widget.titre,
        autrePhoto: photoDataUrlProvider(widget.conversation.autrePhoto),
        appelFutur: creation,
      ),
    );
  }

  /// Appel entrant, T21, miroir de l'ancien _verifierAppelActif :
  /// vérifié toutes les 3 secondes par son propre minuteur, et
  /// au chargement. Conversations directes seulement, jamais les
  /// groupes. L'écran entrant ne s'ouvre qu'une fois par appel.
  Future<void> _verifierAppelActif() async {
    if (!mounted) return;
    if (widget.conversation.type != 'directe') return;
    if (_appelEntrantOuvertId != null) return;
    try {
      final appel = await widget.service.appelActif(widget.conversation.id);
      if (!mounted || appel == null) return;
      if ((appel['statut'] ?? '').toString() != 'sonne') return;
      if ((appel['appelant_id'] ?? '').toString() == widget.monMembreId) {
        return;
      }
      final id = (appel['id'] ?? '').toString();
      if (id.isEmpty) return;
      _appelEntrantOuvertId = id;
      final autreNom = (appel['appelant_nom'] ?? '').toString();
      await ouvrirAppelEntrant(
        context,
        donnees: {
          'appel_id': id,
          'appelant_nom': autreNom.isEmpty ? widget.titre : autreNom,
          'type_appel': (appel['type'] ?? 'audio').toString(),
          'conversation_id': widget.conversation.id,
        },
        monMembreId: widget.monMembreId,
      );
      _appelEntrantOuvertId = null;
    } catch (_) {
      // Le prochain tour réessaiera, sans rien afficher.
    }
  }

  String _initiales(String nom) {
    final mots =
        nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty).toList();
    if (mots.isEmpty) return '?';
    if (mots.length == 1) return mots.first[0].toUpperCase();
    return (mots.first[0] + mots[1][0]).toUpperCase();
  }

  @override
  Widget build(BuildContext context) {
    final conversation = widget.conversation;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 1,
        leading: IconButton(
          tooltip: tr('Retour'),
          icon: const Icon(LucideIcons.chevronLeft,
              color: PaletteNouvelle.bleuNuit),
          onPressed: () => Navigator.of(context).pop(),
        ),
        title: Row(
          children: [
            Stack(
              clipBehavior: Clip.none,
              children: [
                AvatarPhoto(widget.titre,
                    photoDataUrl: conversation.autrePhoto,
                    initiales: _initiales(widget.titre),
                    radius: 18),
                if (_enLigne)
                  Positioned(
                    right: 0,
                    bottom: 0,
                    child: Container(
                      width: 10,
                      height: 10,
                      decoration: BoxDecoration(
                        color: Colors.green,
                        shape: BoxShape.circle,
                        border: Border.all(color: Colors.white, width: 2),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    widget.titre,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                        color: PaletteNouvelle.bleuNuit,
                        fontSize: 16,
                        fontWeight: FontWeight.w800),
                  ),
                  if (_enLigne)
                    Text(
                      tr('En ligne'),
                      style: TextStyle(
                          color: Colors.green,
                          fontSize: 12,
                          fontWeight: FontWeight.w600),
                    ),
                ],
              ),
            ),
          ],
        ),
        actions: [
          if (conversation.type == 'directe' && !widget.depuisChatbox) ...[
            IconButton(
              tooltip: tr('Appel vocal'),
              icon: const Icon(LucideIcons.phone,
                  color: PaletteNouvelle.bleuNuit),
              onPressed: _appelEnCours ? null : () => _appeler('audio'),
            ),
            // Lot 7, diagnostic 10 déc. 2026 : avatar, nom et
            // actions serrés à 320 px. L'appel vidéo est retiré
            // de la barre sous 360 px, l'appel vocal reste.
            if (MediaQuery.sizeOf(context).width >= 360)
              IconButton(
                tooltip: tr('Appel vidéo'),
                icon: const Icon(LucideIcons.video,
                    color: PaletteNouvelle.bleuNuit),
                onPressed: _appelEnCours ? null : () => _appeler('video'),
              ),
          ],
          IconButton(
            tooltip: tr('Signaler'),
            icon: const Icon(LucideIcons.flag, color: PaletteNouvelle.bleuNuit),
            onPressed: _signaler,
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            Container(
              width: double.infinity,
              color: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Icon(Icons.shield_outlined,
                      size: 14, color: const Color(0xFF54626F)),
                  SizedBox(width: 6),
                  Flexible(
                    child: Text(
                      // Fil aide, chatbox, 2 déc. 2026 : la mention
                      // complète, avec l'absence de chiffrement de
                      // bout en bout en version 1. Les autres fils
                      // gardent la mention courte.
                      conversation.estAide
                          ? tr(
                              'Échanges modérés par la structure, pas de chiffrement de bout en bout en version 1')
                          : tr('Échanges modérés par la structure'),
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                          color: Color(0xFF54626F), fontSize: 12),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: _chargement
                  ? const Center(
                      child: CircularProgressIndicator(
                          color: PaletteNouvelle.bleuNuit))
                  : _erreur != null
                      ? Center(
                          child: Padding(
                            padding: const EdgeInsets.all(24),
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Text(_erreur!, textAlign: TextAlign.center),
                                const SizedBox(height: 12),
                                FilledButton(
                                  style: FilledButton.styleFrom(
                                      backgroundColor:
                                          PaletteNouvelle.bleuNuit),
                                  onPressed: _charger,
                                  child: Text(tr('Réessayer')),
                                ),
                              ],
                            ),
                          ),
                        )
                      : _messages.isEmpty
                          ? Center(
                              child: Text(tr('Aucun message pour le moment.')))
                          : ListView.builder(
                              padding:
                                  const EdgeInsets.fromLTRB(12, 12, 12, 12),
                              itemCount: _messages.length,
                              itemBuilder: (_, i) {
                                final message = _messages[i];
                                return _BulleMessage(
                                  message: message,
                                  monMembreId: widget.monMembreId,
                                  lu: messageLuParTous(
                                    creeLe: message.createdAt,
                                    lectures: _lectures,
                                    monMembreId: widget.monMembreId,
                                  ),
                                );
                              },
                            ),
            ),
            if (conversation.reponsesDesactivees)
              Container(
                width: double.infinity,
                color: Colors.white,
                padding: const EdgeInsets.all(12),
                child: Text(
                  tr('Les réponses sont désactivées dans cette discussion.'),
                  textAlign: TextAlign.center,
                  style:
                      const TextStyle(color: Color(0xFF54626F), fontSize: 13),
                ),
              )
            else
              Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (estRepondantStructure(widget.role))
                    _ReponsesRapides(
                      reponses: reponsesRapidesStructure,
                      onChoisir: _insererReponseRapide,
                    ),
                  if (conversation.estAide &&
                      !estRepondantStructure(widget.role) &&
                      !conversation.aideResolue)
                    _ReponsesRapides(
                      reponses: reponsesRapidesMembre,
                      onChoisir: _insererReponseRapide,
                    ),
                  _BarreEcriture(
                    controleur: _texte,
                    enCours: _envoiEnCours,
                    onEnvoyer: _envoyer,
                    enregistrementEnCours: _enregistrementEnCours,
                    dureeEnregistrement: _dureeEnregistrement,
                    onMicro: _demarrerEnregistrement,
                    onArreterVocal: _arreterEtEnvoyerVocal,
                    onAnnulerVocal: _annulerEnregistrement,
                    onFichier: _choisirFichier,
                    vocalAutorise: !widget.depuisChatbox,
                  ),
                ],
              ),
          ],
        ),
      ),
    );
  }
}

class _BulleMessage extends StatelessWidget {
  const _BulleMessage({
    required this.message,
    required this.monMembreId,
    this.lu = false,
  });
  final MessageMessagerie message;
  final String? monMembreId;

  /// Vrai quand le message est lu par tous les autres
  /// participants, 10 déc. 2026, reçus de lecture niveau 1 :
  /// deux coches bleues, sinon une coche grise. Seulement sur
  /// mes messages, jamais sur ceux des autres, jamais sur un
  /// message supprimé.
  final bool lu;

  @override
  Widget build(BuildContext context) {
    if (message.type == 'appel_manque') {
      final manque = monMembreId == null || message.senderId != monMembreId;
      return Padding(
        padding: const EdgeInsets.symmetric(vertical: 6),
        child: Center(
          child: Text(
            manque ? tr('Appel manqué') : tr('Appel sans réponse'),
            style: TextStyle(
              color:
                  manque ? PaletteNouvelle.rougeBadge : const Color(0xFF54626F),
              fontSize: 13,
              fontWeight: manque ? FontWeight.w700 : FontWeight.w400,
            ),
          ),
        ),
      );
    }
    final mien = monMembreId != null && message.senderId == monMembreId;
    final estVocal = message.type == 'audio';
    final estFichier = message.type == 'image' || message.type == 'file';
    final contenu = estVocal
        ? (message.audioUrl != null && message.audioUrl!.isNotEmpty
            ? LecteurAudio(
                chargerSource: () async =>
                    AudioSource.uri(Uri.parse(message.audioUrl!)),
                duree: Duration(seconds: message.dureeSecondes ?? 0),
                couleur: mien ? Colors.white : PaletteNouvelle.bleuNuit,
                couleurTexte: mien ? Colors.white : PaletteNouvelle.bleuNuit,
              )
            : Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(LucideIcons.mic,
                      size: 18,
                      color: mien ? Colors.white : PaletteNouvelle.bleuNuit),
                  const SizedBox(width: 6),
                  Flexible(
                    child: Text(
                      message.content.isNotEmpty
                          ? message.content
                          : tr('Message vocal'),
                      style: TextStyle(
                          color:
                              mien ? Colors.white : PaletteNouvelle.bleuNuit),
                    ),
                  ),
                ],
              ))
        : estFichier
            ? _ContenuFichier(message: message, mien: mien)
            : Text(
                message.content,
                style: TextStyle(
                    color: mien ? Colors.white : PaletteNouvelle.bleuNuit),
              );
    return Align(
      alignment: mien ? Alignment.centerRight : Alignment.centerLeft,
      child: Container(
        constraints:
            BoxConstraints(maxWidth: MediaQuery.of(context).size.width * 0.75),
        margin: const EdgeInsets.only(bottom: 8),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(
          color: mien ? PaletteNouvelle.bleuNuit : Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: mien ? null : Border.all(color: const Color(0xFFE3E7EE)),
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            contenu,
            if (mien && !message.supprime)
              Align(
                alignment: Alignment.centerRight,
                child: Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: Icon(
                    lu ? Icons.done_all : Icons.done,
                    size: 14,
                    color:
                        lu ? const Color(0xFF53BDEB) : const Color(0xFF9AA5B1),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// Pièce jointe d'un message : l'image s'affiche, le reste
/// montre le nom du fichier et sa taille.
class _ContenuFichier extends StatelessWidget {
  const _ContenuFichier({required this.message, required this.mien});
  final MessageMessagerie message;
  final bool mien;

  @override
  Widget build(BuildContext context) {
    final couleurTexte = mien ? Colors.white : PaletteNouvelle.bleuNuit;
    final estImage = message.type == 'image' &&
        message.fichierUrl != null &&
        message.fichierUrl!.isNotEmpty;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (estImage)
          ClipRRect(
            borderRadius: BorderRadius.circular(12),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxHeight: 220),
              child: Image.network(
                message.fichierUrl!,
                fit: BoxFit.cover,
                errorBuilder: (c, e, s) => const SizedBox.shrink(),
              ),
            ),
          ),
        if (estImage) const SizedBox(height: 6),
        Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              estImage ? LucideIcons.image : LucideIcons.fileText,
              size: 18,
              color: couleurTexte,
            ),
            const SizedBox(width: 6),
            Flexible(
              child: Text(
                [
                  message.content.isNotEmpty ? message.content : tr('Fichier'),
                  if (message.tailleOctets != null)
                    _tailleLisible(message.tailleOctets!),
                ].join(' · '),
                style: TextStyle(color: couleurTexte),
              ),
            ),
          ],
        ),
      ],
    );
  }
}

String _tailleLisible(int octets) {
  if (octets < 1024) return '$octets o';
  if (octets < 1024 * 1024) return '${(octets / 1024).round()} Ko';
  final mo = octets / (1024 * 1024);
  return '${mo.toStringAsFixed(mo < 10 ? 1 : 0)} Mo';
}

/// Réponses rapides, 2 déc. 2026 : une rangée défilante
/// au-dessus de la barre d'écriture, un toucher insère le
/// texte, sans l'envoyer seul. La liste affichée dépend du
/// rôle : celle de la structure ou celle du membre.
class _ReponsesRapides extends StatelessWidget {
  const _ReponsesRapides({required this.reponses, required this.onChoisir});
  final List<String> reponses;
  final ValueChanged<String> onChoisir;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: Colors.white,
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 4),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            for (var i = 0; i < reponses.length; i++)
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ActionChip(
                  key: ValueKey('reponseRapide-$i'),
                  label: Text(
                    tr(reponses[i]),
                    style: const TextStyle(
                      color: PaletteNouvelle.bleuNuit,
                      fontSize: 12,
                    ),
                  ),
                  backgroundColor: Colors.white,
                  side: const BorderSide(color: Color(0xFFD5DAE3)),
                  onPressed: () => onChoisir(tr(reponses[i])),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// Barre d'écriture blanche : champ blanc bordé, trombone
/// pour une pièce jointe, micro pour un message vocal, bouton
/// d'envoi bleu nuit. Pendant l'enregistrement, le carré rouge
/// arrête et envoie, la croix annule.
class _BarreEcriture extends StatelessWidget {
  const _BarreEcriture(
      {required this.controleur,
      required this.enCours,
      required this.onEnvoyer,
      required this.enregistrementEnCours,
      required this.dureeEnregistrement,
      required this.onMicro,
      required this.onArreterVocal,
      required this.onAnnulerVocal,
      required this.onFichier,
      this.vocalAutorise = true});
  final TextEditingController controleur;
  final bool enCours;
  final VoidCallback onEnvoyer;
  final bool enregistrementEnCours;
  final Duration dureeEnregistrement;
  final VoidCallback onMicro;
  final VoidCallback onArreterVocal;
  final VoidCallback onAnnulerVocal;
  final VoidCallback onFichier;

  /// Faux quand le fil est ouvert depuis le chatbox : le vocal
  /// reste dans la Messagerie, le chatbox reste écrit.
  final bool vocalAutorise;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: CouleursTheme.carte(context),
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
      child: Row(
        children: [
          if (enregistrementEnCours) ...[
            IconButton(
              key: const ValueKey('boutonAnnulerVocal'),
              tooltip: tr('Annuler'),
              icon: const Icon(LucideIcons.x,
                  color: PaletteNouvelle.bleuNuit, size: 20),
              onPressed: onAnnulerVocal,
            ),
            Expanded(
              child: Row(
                children: [
                  Container(
                    width: 10,
                    height: 10,
                    decoration: const BoxDecoration(
                      color: Colors.red,
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    formaterDureeMagnetophone(dureeEnregistrement),
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ],
              ),
            ),
            IconButton(
              key: const ValueKey('boutonArreterVocal'),
              tooltip: tr('Arrêter et envoyer'),
              style: IconButton.styleFrom(backgroundColor: Colors.red),
              icon:
                  const Icon(LucideIcons.square, color: Colors.white, size: 20),
              onPressed: onArreterVocal,
            ),
          ] else ...[
            IconButton(
              key: const ValueKey('boutonPieceJointe'),
              tooltip: tr('Pièce jointe'),
              icon: Icon(LucideIcons.paperclip,
                  color: CouleursTheme.encre(context), size: 20),
              onPressed: enCours ? null : onFichier,
            ),
            Expanded(
              child: TextField(
                controller: controleur,
                textInputAction: TextInputAction.send,
                onSubmitted: (_) => onEnvoyer(),
                style: TextStyle(color: CouleursTheme.encre(context)),
                decoration: InputDecoration(
                  hintText: tr('Écrire un message'),
                  hintStyle: TextStyle(color: CouleursTheme.doux(context)),
                  filled: true,
                  fillColor: CouleursTheme.fond(context),
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24),
                    borderSide: BorderSide(color: CouleursTheme.ligne(context)),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24),
                    borderSide: BorderSide(color: CouleursTheme.ligne(context)),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(24),
                    borderSide:
                        BorderSide(color: CouleursTheme.orTexte(context)),
                  ),
                  contentPadding:
                      const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                ),
              ),
            ),
            const SizedBox(width: 8),
            if (vocalAutorise)
              IconButton(
                key: const ValueKey('boutonMicroVocal'),
                tooltip: tr('Message vocal'),
                icon: const Icon(LucideIcons.mic,
                    color: PaletteNouvelle.bleuNuit, size: 20),
                onPressed: enCours ? null : onMicro,
              ),
            IconButton(
              key: const ValueKey('boutonEnvoyerMessage'),
              tooltip: tr('Envoyer'),
              style: IconButton.styleFrom(
                  backgroundColor: PaletteNouvelle.bleuNuit),
              icon: const Icon(LucideIcons.send, color: Colors.white, size: 20),
              onPressed: enCours ? null : onEnvoyer,
            ),
          ],
        ],
      ),
    );
  }
}

/// Feuille de signalement : un motif, sans masquage immédiat,
/// la structure examine ensuite. Même liste que Connexion.
class _FeuilleMotifs extends StatelessWidget {
  const _FeuilleMotifs({required this.titre});
  final String titre;

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: Text(titre,
                style: const TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w800,
                    color: PaletteNouvelle.bleuNuit)),
          ),
          for (final (code, libelle) in motifsSignalement)
            ListTile(
              title: Text(libelle),
              onTap: () => Navigator.of(context).pop(code),
            ),
          const SizedBox(height: 8),
        ],
      ),
    );
  }
}
