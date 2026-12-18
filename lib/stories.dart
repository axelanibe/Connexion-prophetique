// Stories de 24 heures, 17 nov. 2026, décision de Muse sur
// délégation d'Axel : la structure seule publie en V1, les
// membres voient, en tête de l'accueil. Médias sur R2, liens
// signés temporaires du serveur, jamais d'adresse brute.
// Suppression automatique après 24 heures, sans trace.
// Vignette d'abord : la bande montre la photo compressée ou
// une icône vidéo, la pleine taille ne s'ouvre qu'au toucher.
// Sans clés R2 côté serveur, la liste est vide et la bande
// reste cachée, sans erreur visible.

import 'dart:async';

import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:just_audio/just_audio.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:video_player/video_player.dart';

import 'api.dart';
import 'audio.dart';
import 'creation_story.dart';
import 'i18n.dart';
import 'magnetophone.dart';
import 'nouveau/palette.dart';
import 'temoignages.dart';

// Palette de l'application, mêmes valeurs que HomeWeb.
const _nuit = Color(0xFF14233C);
const _or = Color(0xFF0B5ED7);
const _grisTexte = Color(0xFF5E687C);

/// Durée d'affichage d'une photo dans le lecteur : 5 secondes,
/// puis passage à la suivante. Une vidéo joue jusqu'à sa fin.
const dureeStoryPhoto = Duration(seconds: 5);

class Story {
  Story({
    required this.id,
    required this.type,
    required this.url,
    this.auteurNom = '',
    this.etablissementNom = '',
    this.expireLe,
    this.versetTexte = '',
    this.versetReference = '',
    this.versetIntegre = false,
  });

  factory Story.fromJson(Map<String, dynamic> j) => Story(
        id: (j['id'] ?? '').toString(),
        type: (j['type'] ?? 'photo').toString(),
        url: (j['url'] ?? '').toString(),
        auteurNom: (j['auteur_nom'] ?? '').toString(),
        etablissementNom: (j['etablissement_nom'] ?? '').toString(),
        expireLe: j['expire_le'] == null
            ? null
            : DateTime.tryParse(j['expire_le'].toString()),
        versetTexte: (j['verset_texte'] ?? '').toString(),
        versetReference: (j['verset_reference'] ?? '').toString(),
        versetIntegre: j['verset_integre'] == true,
      );

  final String id;
  final String type;
  final String url;
  final String auteurNom;
  final String etablissementNom;
  final DateTime? expireLe;

  /// Verset joint à la story, texte et référence, pour la
  /// lecture à voix haute. Vides quand la story n'en a pas.
  final String versetTexte;
  final String versetReference;

  /// Vrai quand le verset est déjà dans l'image, stories
  /// Verset seulement : le visualiseur n'affiche alors pas
  /// le texte une deuxième fois en dessous. Faux pour les
  /// stories Texte, Photo et Audio, et pour les anciennes
  /// stories publiées avant le marqueur.
  final bool versetIntegre;

  /// Vrai quand un verset est joint à la story.
  bool get aVerset => versetTexte.trim().isNotEmpty;

  bool get estVideo => type == 'video';

  bool get estAudio => type == 'audio';

  /// Expirée : ne doit plus s'afficher, le serveur la purge.
  bool get expiree => expireLe != null && !expireLe!.isAfter(DateTime.now());

  /// Prénom de l'auteur, pour le libellé sous le cercle.
  String get prenomAuteur =>
      auteurNom.isEmpty ? '' : auteurNom.split(' ').first;
}

/// Compteur de prières lu dans la réponse du serveur, GET
/// /stories/:id/prieres ou POST /stories/:id/prier. Null quand
/// la réponse ne le donne pas.
int? compteurPrieresDepuis(Map<String, dynamic> data) {
  final valeur = data['compteur'] ?? data['prieres'] ?? data['nombre'];
  return (valeur as num?)?.toInt();
}

/// Vrai quand le serveur dit que le membre a déjà prié pour
/// cette story.
bool aiJePrieDepuis(Map<String, dynamic> data) {
  final valeur = data['ai_je_prie'] ?? data['aiJePrie'];
  return valeur == true;
}

/// Durée maximale d'une réponse audio de prière privée : 30 s.
const dureeMaxReponseAudioStory = Duration(seconds: 30);

/// Réponse audio de prière valable pour l'envoi : des octets,
/// une durée réelle, 30 s au plus. Le minuteur de la feuille
/// arrête à 30 s, ce garde-fou refuse un son trop long quand
/// même.
bool reponseAudioStoryValide(SonEnregistre son) =>
    son.octets.isNotEmpty &&
    son.dureeMs > 0 &&
    son.dureeMs <= dureeMaxReponseAudioStory.inMilliseconds;

/// La bande ne s'affiche que s'il y a des stories à voir ou
/// un bouton de publication pour la structure. Sans story et
/// sans droit de publication, l'accueil ne change pas.
bool storiesBandeVisible(
        {required bool peutPublier, required List<Story> stories}) =>
    peutPublier || stories.isNotEmpty;

/// Regroupe les stories par auteur, réécriture 22 nov. 2026 :
/// la bande montre un seul cercle par auteur, jamais deux
/// cercles pour le même auteur. Les stories d'un auteur sont
/// regroupées, la plus récente en premier. Un auteur sans nom
/// ne se regroupe pas avec les autres, chaque story garde son
/// cercle.
List<List<Story>> grouperStoriesParAuteur(List<Story> stories) {
  final groupes = <String, List<Story>>{};
  final ordre = <String>[];
  for (final story in stories) {
    final cle =
        story.auteurNom.isEmpty ? 'id:${story.id}' : 'nom:${story.auteurNom}';
    final groupe = groupes.putIfAbsent(cle, () {
      ordre.add(cle);
      return <Story>[];
    });
    groupe.add(story);
  }
  return ordre.map((cle) => groupes[cle]!).toList();
}

/// Bande des stories en tête de l'accueil, membres connectés
/// seulement. Elle charge ses données elle-même, sans passer
/// par l'état de l'accueil : une story publiée ailleurs
/// apparaît au prochain retour sur l'accueil.
class StoriesStrip extends StatefulWidget {
  const StoriesStrip(
      {super.key, this.client, this.peutPublier, this.apresPublication});

  /// Client injecté pour les tests, le client global sinon.
  final ApiClient? client;

  /// Droit de publication injecté pour les tests, le rôle du
  /// jeton sinon (administrateur général ou d'établissement).
  final bool? peutPublier;

  /// Rappel après une publication réussie, pour que l'accueil
  /// revienne en haut : sans lui, l'en-tête et la pilule
  /// restaient masquées après le retour, faute d'un nouveau
  /// défilement. La bande ne connaît pas le défilement de
  /// l'accueil, c'est l'accueil qui le lui passe.
  final VoidCallback? apresPublication;

  @override
  State<StoriesStrip> createState() => _StoriesStripState();
}

class _StoriesStripState extends State<StoriesStrip> {
  List<Story> _stories = [];
  bool _charge = false;

  /// Numéro de la recharge en cours : une recharge plus
  /// ancienne qui revient après une plus récente est ignorée,
  /// pour ne jamais écraser la liste avec des données périmées.
  int _generationChargement = 0;

  ApiClient get _client => widget.client ?? api;

  bool get _peutPublier =>
      widget.peutPublier ??
      (_client.role == 'admin_general' ||
          _client.role == 'admin_etablissement');

  @override
  void initState() {
    super.initState();
    // Réécriture 22 nov. 2026 : le premier chargement attend la
    // première image de l'accueil. Les stories ne retiennent donc
    // jamais l'affichage de l'accueil, même si la liste est lente.
    WidgetsBinding.instance.addPostFrameCallback((_) => _charger());
  }

  Future<void> _charger() async {
    final generation = ++_generationChargement;
    try {
      final lignes = await _client.fetchStories();
      if (!mounted || generation != _generationChargement) return;
      // Réécriture 22 nov. 2026, expert : chaque story est lue
      // séparément, dans son propre try/catch. Une seule story mal
      // formée est écartée, jamais toute la liste : une story
      // invalide ne rend plus l'application inutilisable.
      final stories = <Story>[];
      final vus = <String>{};
      for (final ligne in lignes) {
        try {
          final story = Story.fromJson(ligne);
          if (story.id.isEmpty || story.url.isEmpty || story.expiree) continue;
          // Même enregistrement renvoyé deux fois : on ne
          // l'affiche qu'une fois.
          if (!vus.add(story.id)) continue;
          stories.add(story);
        } catch (_) {
          continue;
        }
      }
      setState(() {
        _stories = stories;
        _charge = true;
      });
    } catch (_) {
      // Stories désactivées ou hors ligne : la bande reste
      // cachée, sans erreur visible, comme décidé. La liste
      // gardée est l'ancienne, jamais vidée par l'erreur.
      if (mounted && generation == _generationChargement)
        setState(() => _charge = true);
    }
  }

  // Menu Publier façon Facebook, 21 nov. 2026 : toucher Publier
  // ouvre une feuille du bas avec deux choix, Story ou
  // Témoignage. La story ouvre la page comme avant, le
  // témoignage ouvre le compositeur unique.
  Future<void> _publier() async {
    if (!_peutPublier) return;
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (c) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              leading: const Icon(Icons.auto_stories_outlined, color: _nuit),
              title: Text(tr('Story')),
              onTap: () => Navigator.of(c).pop('story'),
            ),
            ListTile(
              leading: const Icon(Icons.ondemand_video_outlined, color: _nuit),
              title: Text(tr('Témoignage')),
              onTap: () => Navigator.of(c).pop('temoignage'),
            ),
          ],
        ),
      ),
    );
    if (choix == null || !mounted) return;
    if (choix == 'temoignage') {
      final publie = await Navigator.of(context).push<bool>(
        MaterialPageRoute(
            builder: (_) => CreationTemoignagePage(client: _client)),
      );
      if (publie == true && mounted) {
        await _charger();
        widget.apresPublication?.call();
      }
      return;
    }
    final publie = await Navigator.of(context).push<bool>(
      MaterialPageRoute(builder: (_) => CreationStoryPage(client: _client)),
    );
    if (publie != true || !mounted) return;
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(tr('Story publiée.'))));
    await _charger();
    widget.apresPublication?.call();
  }

  Future<void> _ouvrir(int index) async {
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) =>
            StoryViewerPage(stories: _stories, index: index, client: _client),
      ),
    );
    if (mounted) await _charger();
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge ||
        !storiesBandeVisible(peutPublier: _peutPublier, stories: _stories)) {
      return const SizedBox.shrink();
    }
    // Un seul cercle par auteur, réécriture 22 nov. 2026 : les
    // stories d'un même auteur sont regroupées, jamais deux
    // cercles pour le même auteur. Le cercle montre sa story la
    // plus récente, le lecteur s'ouvre dessus et défile ensuite
    // dans toutes les stories.
    final groupes = grouperStoriesParAuteur(_stories);
    // Bande compacte en haut de l'accueil, sous la
    // recherche. Cartes 68 sur 96, Publier gardé.
    return SizedBox(
      height: 104,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.fromLTRB(0, 4, 0, 4),
        itemCount: groupes.length + (_peutPublier ? 1 : 0),
        separatorBuilder: (_, __) => const SizedBox(width: 8),
        itemBuilder: (context, index) {
          if (_peutPublier && index == 0)
            return _CerclePublier(onTap: _publier);
          final groupe = groupes[index - (_peutPublier ? 1 : 0)];
          final story = groupe.first;
          return _CercleStory(
              story: story, onTap: () => _ouvrir(_stories.indexOf(story)));
        },
      ),
    );
  }
}

class _CerclePublier extends StatelessWidget {
  const _CerclePublier({required this.onTap});
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Semantics(
      button: true,
      label: tr('Publier une story ou un témoignage'),
      child: GestureDetector(
          onTap: onTap,
          child: Container(
              width: 68,
              height: 96,
              decoration: BoxDecoration(
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(18),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                  boxShadow: [
                    BoxShadow(
                        color: Colors.black.withValues(alpha: 0.08),
                        blurRadius: 4,
                        offset: const Offset(0, 1))
                  ]),
              clipBehavior: Clip.antiAlias,
              child: Stack(children: [
                Positioned(
                    left: 0,
                    right: 0,
                    top: 0,
                    bottom: 30,
                    child: Container(
                        color: const Color(0xFFE2EBF8),
                        alignment: Alignment.center,
                        child: const Icon(LucideIcons.camera,
                            size: 26, color: Color(0xFF084FAE)))),
                Positioned(
                    left: 0,
                    right: 0,
                    bottom: 20,
                    child: Center(
                        child: Container(
                            width: 28,
                            height: 28,
                            decoration: BoxDecoration(
                                color: const Color(0xFF0B5ED7),
                                shape: BoxShape.circle,
                                border:
                                    Border.all(color: Colors.white, width: 4)),
                            child: const Icon(LucideIcons.plus,
                                color: Colors.white, size: 18)))),
                Positioned(
                    left: 8,
                    right: 8,
                    bottom: 5,
                    child: Text(tr('Publier'),
                        maxLines: 2,
                        textAlign: TextAlign.center,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                            fontSize: 11.5,
                            fontWeight: FontWeight.w700,
                            color: CouleursTheme.encre(context)))),
              ]))));
}

class _CercleStory extends StatelessWidget {
  const _CercleStory({required this.story, required this.onTap});
  final Story story;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) {
    final nom = story.prenomAuteur.isEmpty ? tr('Story') : story.prenomAuteur;
    final initiales = nom
        .trim()
        .split(RegExp(r'\s+'))
        .where((m) => m.isNotEmpty)
        .take(2)
        .map((m) => m[0].toUpperCase())
        .join();
    return GestureDetector(
        onTap: onTap,
        child: Container(
            width: 68,
            height: 96,
            decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(18),
                boxShadow: [
                  BoxShadow(
                      color: Colors.black.withValues(alpha: 0.08),
                      blurRadius: 4,
                      offset: const Offset(0, 1))
                ]),
            clipBehavior: Clip.antiAlias,
            child: Stack(fit: StackFit.expand, children: [
              if (story.estVideo)
                Container(
                    decoration: const BoxDecoration(
                        gradient: LinearGradient(
                            begin: Alignment.topLeft,
                            end: Alignment.bottomRight,
                            colors: [Color(0xFF0B3D91), Color(0xFF0B5ED7)])),
                    child: const Icon(Icons.play_arrow,
                        color: Colors.white, size: 46))
              else if (story.estAudio)
                Container(
                    decoration: const BoxDecoration(
                        gradient: LinearGradient(
                            begin: Alignment.topLeft,
                            end: Alignment.bottomRight,
                            colors: [Color(0xFF0B5ED7), Color(0xFF5AA2F5)])),
                    child: const Icon(Icons.mic_outlined,
                        color: Colors.white, size: 42))
              else
                CachedNetworkImage(
                    imageUrl: story.url,
                    memCacheWidth: 312,
                    memCacheHeight: 516,
                    fit: BoxFit.cover,
                    placeholder: (_, __) =>
                        Container(color: const Color(0xFF0B5ED7)),
                    errorWidget: (_, __, ___) => Container(
                        color: const Color(0xFF0B5ED7),
                        child: const Icon(Icons.photo_outlined,
                            color: Colors.white, size: 36))),
              Positioned(
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 48,
                  child: Container(
                      decoration: BoxDecoration(
                          gradient: LinearGradient(
                              begin: Alignment.topCenter,
                              end: Alignment.bottomCenter,
                              colors: [
                        Colors.transparent,
                        Colors.black.withValues(alpha: 0.55)
                      ])))),
              Positioned(
                  left: 10,
                  top: 10,
                  child: Container(
                      width: 32,
                      height: 32,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                          color: const Color(0xFFE2EBF8),
                          shape: BoxShape.circle,
                          border: Border.all(
                              color: const Color(0xFF0B5ED7), width: 3)),
                      child: Text(initiales,
                          style: const TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w800,
                              color: Color(0xFF084FAE))))),
              Positioned(
                  left: 8,
                  right: 6,
                  bottom: 7,
                  child: Text(nom,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                          color: Colors.white,
                          fontSize: 11.5,
                          fontWeight: FontWeight.w700,
                          shadows: [
                            Shadow(color: Colors.black54, blurRadius: 4)
                          ]))),
            ])));
  }
}

/// Lecteur plein écran : photo 5 secondes, vidéo et audio
/// jusqu'à leur fin, toucher à droite pour avancer, à gauche
/// pour revenir.
/// La suppression est réservée à la structure, le serveur
/// vérifie le périmètre (un administrateur d'établissement ne
/// supprime que ses stories).
class StoryViewerPage extends StatefulWidget {
  const StoryViewerPage(
      {super.key,
      required this.stories,
      required this.index,
      required this.client,
      this.enregistreurReponse});
  final List<Story> stories;
  final int index;
  final ApiClient client;

  /// Enregistreur de la réponse audio injecté pour les tests,
  /// celui de la plateforme sinon.
  final EnregistreurAudio? enregistreurReponse;

  @override
  State<StoryViewerPage> createState() => _StoryViewerPageState();
}

class _StoryViewerPageState extends State<StoryViewerPage> {
  late final PageController _controleur;
  late int _courant;

  /// Progression de la story courante, 0 à 1, nourrie par la
  /// vue : animation de 5 s pour une photo, position de lecture
  /// pour une vidéo ou un audio.
  final _progression = ValueNotifier<double>(0);

  /// Vrai pendant la lecture du verset ou la réponse audio : la
  /// story courante se met en pause, puis reprend.
  bool _pause = false;

  /// Lecture du verset en cours, pour le bouton Écouter.
  bool _lectureVerset = false;

  /// Prières de la story courante : compteur et déjà prié.
  int? _compteurPrieres;
  bool _aiJePrie = false;

  /// Numéro de la lecture des prières en cours : une lecture
  /// plus ancienne qui revient après un changement de story est
  /// ignorée.
  int _generationPrieres = 0;

  bool get _peutSupprimer =>
      widget.client.role == 'admin_general' ||
      widget.client.role == 'admin_etablissement';

  Story get _storyCourante => widget.stories[_courant];

  @override
  void initState() {
    super.initState();
    _courant = widget.index.clamp(0, widget.stories.length - 1);
    _controleur = PageController(initialPage: _courant);
    _chargerPrieres();
  }

  @override
  void dispose() {
    _progression.dispose();
    _controleur.dispose();
    super.dispose();
  }

  void _allerA(int index) {
    if (index < 0 || index >= widget.stories.length) {
      Navigator.of(context).pop();
      return;
    }
    _controleur.animateToPage(index,
        duration: const Duration(milliseconds: 250), curve: Curves.easeOut);
  }

  void _surChangementPage(int index) {
    setState(() {
      _courant = index;
      _progression.value = 0;
      _compteurPrieres = null;
      _aiJePrie = false;
    });
    _chargerPrieres();
  }

  /// Prières de la story courante : état local d'abord, une
  /// seule prière par membre et par story, puis lecture du
  /// compteur côté serveur. Une lecture seule, sans écriture
  /// en base.
  Future<void> _chargerPrieres() async {
    final generation = ++_generationPrieres;
    final story = _storyCourante;
    final prefs = await SharedPreferences.getInstance();
    final local = prefs.getBool('story_prie_${story.id}') ?? false;
    final data = await widget.client.prieresStory(story.id);
    if (!mounted || generation != _generationPrieres) return;
    final aiJePrie = local || aiJePrieDepuis(data);
    if (aiJePrie && !local) {
      unawaited(prefs.setBool('story_prie_${story.id}', true));
    }
    setState(() {
      _aiJePrie = aiJePrie;
      _compteurPrieres = compteurPrieresDepuis(data);
    });
  }

  /// Prier avec l'auteur, une seule fois par membre et par
  /// story. L'état local bloque le deuxième appui, le serveur
  /// est idempotent. Le compteur vient de sa réponse.
  Future<void> _prier() async {
    if (_aiJePrie) return;
    final story = _storyCourante;
    try {
      final data = await widget.client.prierStory(story.id);
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool('story_prie_${story.id}', true);
      if (!mounted) return;
      setState(() {
        _aiJePrie = true;
        _compteurPrieres =
            compteurPrieresDepuis(data) ?? ((_compteurPrieres ?? 0) + 1);
      });
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Impossible d’enregistrer ta prière.'))));
    }
  }

  /// Verset lu à voix haute, synthèse de l'appareil, le verset
  /// reste affiché pendant la lecture. La story se met en pause
  /// et reprend à la fin. Un deuxième appui arrête la lecture.
  Future<void> _ecouterVerset() async {
    final story = _storyCourante;
    if (!story.aVerset) return;
    if (_lectureVerset) {
      await verseTts.stop();
      return;
    }
    setState(() {
      _lectureVerset = true;
      _pause = true;
    });
    final texte = story.versetReference.trim().isEmpty
        ? story.versetTexte
        : '${story.versetTexte} ${story.versetReference}';
    final ok = await verseTts.speak(texte, isEn ? 'en' : 'fr');
    if (!mounted) return;
    setState(() {
      _lectureVerset = false;
      _pause = false;
    });
    if (!ok) {
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(audioFailureMessage())));
    }
  }

  /// Réponse audio de prière privée, 30 s au plus, remise
  /// seulement à l'auteur. La story se met en pause pendant
  /// l'enregistrement et reprend à la fermeture.
  Future<void> _repondreAudio() async {
    setState(() => _pause = true);
    final envoye = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (c) => _FeuilleReponseAudio(
        storyId: _storyCourante.id,
        client: widget.client,
        enregistreur: widget.enregistreurReponse,
      ),
    );
    if (!mounted) return;
    setState(() => _pause = false);
    if (envoye == true) {
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Réponse envoyée à l’auteur.'))));
    }
  }

  Future<void> _supprimer() async {
    final story = widget.stories[_courant];
    final confirmer = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        title: Text(tr('Supprimer cette story ?')),
        content: Text(tr('La story disparaîtra pour tous les membres.')),
        actions: [
          TextButton(
              onPressed: () => Navigator.of(c).pop(false),
              child: Text(tr('Annuler'))),
          TextButton(
              onPressed: () => Navigator.of(c).pop(true),
              child: Text(tr('Supprimer'))),
        ],
      ),
    );
    if (confirmer != true || !mounted) return;
    try {
      await widget.client.supprimerStory(story.id);
      if (!mounted) return;
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(tr('Story supprimée.'))));
      Navigator.of(context).pop();
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Impossible de supprimer la story.'))));
    }
  }

  @override
  Widget build(BuildContext context) {
    final story = _storyCourante;
    return Scaffold(
      backgroundColor: Colors.black,
      body: SafeArea(
        child: Stack(
          children: [
            PageView.builder(
              controller: _controleur,
              itemCount: widget.stories.length,
              onPageChanged: _surChangementPage,
              itemBuilder: (context, index) => _StoryVue(
                key: ValueKey(
                    '${widget.stories[index].id}:${index == _courant}:${_pause}'),
                story: widget.stories[index],
                actif: index == _courant,
                pause: _pause,
                onTermine: () => _allerA(index + 1),
                onProgression: (v) {
                  if (index == _courant) _progression.value = v;
                },
              ),
            ),
            // Toucher à gauche pour revenir, à droite pour avancer.
            Row(
              children: [
                Expanded(
                    child: GestureDetector(
                        onTap: () => _allerA(_courant - 1),
                        child: Container(color: Colors.transparent))),
                Expanded(
                    child: GestureDetector(
                        onTap: () => _allerA(_courant + 1),
                        child: Container(color: Colors.transparent))),
              ],
            ),
            Positioned(
              top: 8,
              left: 12,
              right: 12,
              child: Row(
                children: [
                  // Segments de progression : vus, en cours animé,
                  // à venir.
                  Expanded(
                    child: ValueListenableBuilder<double>(
                      valueListenable: _progression,
                      builder: (_, progression, __) => Row(
                        children: [
                          for (var i = 0; i < widget.stories.length; i++) ...[
                            if (i > 0) const SizedBox(width: 4),
                            Expanded(
                              child: _SegmentProgression(
                                remplissage: i < _courant
                                    ? 1
                                    : i == _courant
                                        ? progression
                                        : 0,
                              ),
                            ),
                          ],
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  if (_peutSupprimer)
                    IconButton(
                      onPressed: _supprimer,
                      icon:
                          const Icon(Icons.delete_outline, color: Colors.white),
                    ),
                  IconButton(
                    onPressed: () => Navigator.of(context).pop(),
                    icon: const Icon(Icons.close, color: Colors.white),
                  ),
                ],
              ),
            ),
            Positioned(
              top: 44,
              left: 16,
              // Lot 7, diagnostic 10 déc. 2026 : nom sans borne
              // de largeur, il passait sous les boutons fermer
              // et supprimer. Largeur bornée, ellipsis.
              right: 110,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    story.prenomAuteur.isEmpty
                        ? tr('Story')
                        : story.prenomAuteur,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                        color: Colors.white,
                        fontSize: 15,
                        fontWeight: FontWeight.w700),
                  ),
                  if (story.etablissementNom.isNotEmpty)
                    Text(
                      story.etablissementNom,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                          color: Colors.white.withValues(alpha: 0.75),
                          fontSize: 12),
                    ),
                ],
              ),
            ),
            // Verset et actions, en bas : écouter le verset, prier
            // avec l'auteur, répondre en audio. Pas de sélecteur
            // de réactions, seulement ces trois boutons.
            Positioned(
              left: 16,
              right: 16,
              bottom: 16,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (story.aVerset) ...[
                    // Verset déjà dans l'image, story Verset :
                    // pas de deuxième affichage du texte ni de
                    // la référence, l'image les porte déjà.
                    // Écouter garde la référence stockée.
                    if (!story.versetIntegre) ...[
                      Text(
                        '« ${story.versetTexte.trim()} »',
                        textAlign: TextAlign.center,
                        // Lot 7, diagnostic 10 déc. 2026 : verset
                        // sans limite de lignes, un verset long
                        // recouvrait le nom et les segments.
                        // Trois lignes au maximum, avec ellipsis.
                        maxLines: 3,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 17,
                          fontWeight: FontWeight.w700,
                          shadows: [
                            Shadow(blurRadius: 6, color: Colors.black54)
                          ],
                        ),
                      ),
                      if (story.versetReference.trim().isNotEmpty) ...[
                        const SizedBox(height: 4),
                        Text(
                          story.versetReference.trim().toUpperCase(),
                          textAlign: TextAlign.center,
                          style: const TextStyle(
                            color: _or,
                            fontSize: 12,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 1,
                          ),
                        ),
                      ],
                      const SizedBox(height: 12),
                    ],
                    FilledButton.icon(
                      onPressed: _ecouterVerset,
                      icon: Icon(_lectureVerset ? Icons.stop : Icons.volume_up),
                      label: Text(_lectureVerset
                          ? tr('Arrêter la lecture')
                          : tr('Écouter le verset')),
                      style: FilledButton.styleFrom(
                        backgroundColor: _or,
                        foregroundColor: _nuit,
                      ),
                    ),
                    const SizedBox(height: 12),
                  ],
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: _aiJePrie ? null : _prier,
                          icon: const Icon(Icons.favorite_outline, size: 20),
                          label: Text(
                            // Lot 7, diagnostic 10 déc. 2026 :
                            // « Prier avec l'auteur », 170 px pour
                            // 140 px à 320 px, coupé par ellipsis.
                            // Libellé court sous 360 px, compteur
                            // gardé. Libellé complet au-delà.
                            _aiJePrie
                                ? tr('Tu as prié') +
                                    (_compteurPrieres == null
                                        ? ''
                                        : ' · $_compteurPrieres')
                                : (MediaQuery.sizeOf(context).width < 360
                                        ? tr('Prier')
                                        : tr('Prier avec l’auteur')) +
                                    (_compteurPrieres == null
                                        ? ''
                                        : ' · $_compteurPrieres'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: Colors.white,
                            side: const BorderSide(color: Colors.white70),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: _repondreAudio,
                          icon: const Icon(Icons.mic_outlined, size: 20),
                          label: Text(
                            // Lot 7, diagnostic 10 déc. 2026 :
                            // « Répondre en audio » coupé à 320 px
                            // comme « Prier avec l'auteur ».
                            // Libellé court sous 360 px, complet
                            // au-delà.
                            MediaQuery.sizeOf(context).width < 360
                                ? tr('Répondre')
                                : tr('Répondre en audio'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: Colors.white,
                            side: const BorderSide(color: Colors.white70),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Un segment de la barre de progression : fond atténué, partie
/// lue en blanc plein, largeur selon le remplissage, 0 à 1.
class _SegmentProgression extends StatelessWidget {
  const _SegmentProgression({required this.remplissage});
  final double remplissage;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 3,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(2),
        color: Colors.white.withValues(alpha: 0.3),
      ),
      child: Align(
        alignment: Alignment.centerLeft,
        child: FractionallySizedBox(
          widthFactor: remplissage.clamp(0.0, 1.0),
          child: Container(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(2),
              color: Colors.white,
            ),
          ),
        ),
      ),
    );
  }
}

/// Une story dans le lecteur : photo 5 secondes, vidéo lue
/// jusqu'à sa fin, puis passage à la suivante. Seule la story
/// courante joue et avance, les voisines attendent. En pause,
/// pendant la lecture du verset ou la réponse audio, rien ne
/// joue et rien n'avance.
class _StoryVue extends StatefulWidget {
  const _StoryVue({
    super.key,
    required this.story,
    required this.onTermine,
    this.onProgression,
    this.actif = true,
    this.pause = false,
  });
  final Story story;
  final VoidCallback onTermine;

  /// Progression 0 à 1, pour la barre du lecteur.
  final ValueChanged<double>? onProgression;

  /// Vrai pour la story affichée, faux pour les voisines.
  final bool actif;

  /// Vrai pendant la lecture du verset ou la réponse audio.
  final bool pause;

  @override
  State<_StoryVue> createState() => _StoryVueState();
}

class _StoryVueState extends State<_StoryVue>
    with SingleTickerProviderStateMixin {
  Timer? _minuteur;
  Timer? _minuteurInitVideo;
  AnimationController? _animationPhoto;
  VideoPlayerController? _controleurVideo;
  bool _erreurVideo = false;

  /// Avance après une vidéo en échec : le lecteur ne reste
  /// jamais bloqué sur l'indicateur, il montre l'erreur puis
  /// passe à la story suivante.
  void _avancerApresErreur() {
    _minuteur?.cancel();
    _minuteur = Timer(const Duration(seconds: 2), () {
      if (mounted) widget.onTermine();
    });
  }

  @override
  void initState() {
    super.initState();
    if (widget.actif && !widget.pause) _demarrer();
  }

  void _demarrer() {
    if (widget.story.estVideo) {
      // Délai d'initialisation, réécriture 22 nov. 2026 : une
      // vidéo dont l'adresse ne répond pas ne bloque jamais le
      // lecteur sur l'indicateur. Passé ce délai, on montre
      // l'erreur et on avance.
      _minuteurInitVideo = Timer(const Duration(seconds: 8), () {
        if (!mounted) return;
        if (_controleurVideo?.value.isInitialized != true) {
          setState(() => _erreurVideo = true);
          _avancerApresErreur();
        }
      });
      _controleurVideo =
          VideoPlayerController.networkUrl(Uri.parse(widget.story.url))
            ..initialize().then((_) {
              if (!mounted) return;
              _minuteurInitVideo?.cancel();
              setState(() {});
              _controleurVideo!.play();
              _controleurVideo!.addListener(_surveillerVideo);
            }).catchError((_) {
              if (!mounted) return;
              _minuteurInitVideo?.cancel();
              setState(() => _erreurVideo = true);
              _avancerApresErreur();
            });
    } else if (widget.story.estAudio) {
      // Sécurité : un audio ne dépasse jamais 60 s, le
      // lecteur avance seul à sa fin, ce minuteur ne sert
      // qu'en cas d'échec de lecture.
      _minuteur = Timer(const Duration(seconds: 70), () {
        if (mounted) widget.onTermine();
      });
    } else {
      // Photo : la progression anime le segment, puis avance.
      _animationPhoto = AnimationController(
        vsync: this,
        duration: dureeStoryPhoto,
      )
        ..addListener(() => widget.onProgression?.call(_animationPhoto!.value))
        ..addStatusListener((etat) {
          if (etat == AnimationStatus.completed && mounted) {
            widget.onTermine();
          }
        })
        ..forward();
    }
  }

  void _surveillerVideo() {
    final controleur = _controleurVideo;
    if (controleur == null || !controleur.value.isInitialized) return;
    final duree = controleur.value.duration;
    if (duree != Duration.zero) {
      widget.onProgression?.call(
          (controleur.value.position.inMilliseconds / duree.inMilliseconds)
              .clamp(0.0, 1.0));
    }
    if (controleur.value.position >= duree && duree != Duration.zero) {
      controleur.removeListener(_surveillerVideo);
      widget.onTermine();
    }
  }

  @override
  void dispose() {
    _minuteur?.cancel();
    _minuteurInitVideo?.cancel();
    _animationPhoto?.dispose();
    _controleurVideo?.removeListener(_surveillerVideo);
    _controleurVideo?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (widget.story.estAudio) {
      if (widget.story.url.isEmpty) {
        return const Center(
          child: Icon(Icons.mic_off_outlined, color: Colors.white54, size: 48),
        );
      }
      return Center(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.mic_outlined, color: Colors.white, size: 48),
              const SizedBox(height: 16),
              LecteurAudio(
                chargerSource: () async =>
                    AudioSource.uri(Uri.parse(widget.story.url)),
                duree: Duration.zero,
                couleur: Colors.white,
                couleurTexte: Colors.white70,
                lectureAuto: widget.actif && !widget.pause,
                onTermine: widget.onTermine,
                onPosition: (position, total) {
                  if (total > Duration.zero) {
                    widget.onProgression?.call(
                        (position.inMilliseconds / total.inMilliseconds)
                            .clamp(0.0, 1.0));
                  }
                },
              ),
            ],
          ),
        ),
      );
    }
    if (widget.story.estVideo) {
      final controleur = _controleurVideo;
      if (_erreurVideo) {
        return const Center(
          child: Icon(Icons.videocam_off_outlined,
              color: Colors.white54, size: 48),
        );
      }
      if (controleur == null || !controleur.value.isInitialized) {
        return const Center(
            child: CircularProgressIndicator(color: Colors.white));
      }
      return Center(
        child: AspectRatio(
          aspectRatio: controleur.value.aspectRatio,
          child: VideoPlayer(controleur),
        ),
      );
    }
    // Adresse absente, réécriture 22 nov. 2026 : on montre
    // l'erreur tout de suite, sans essayer de charger une adresse
    // vide qui ne répondrait jamais.
    if (widget.story.url.isEmpty) {
      return const Center(
        child:
            Icon(Icons.broken_image_outlined, color: Colors.white54, size: 48),
      );
    }
    return Image.network(
      widget.story.url,
      fit: BoxFit.contain,
      loadingBuilder: (_, enfant, progression) => progression == null
          ? enfant
          : const Center(child: CircularProgressIndicator(color: Colors.white)),
      errorBuilder: (_, __, ___) => const Center(
        child:
            Icon(Icons.broken_image_outlined, color: Colors.white54, size: 48),
      ),
    );
  }
}

/// Réponse audio de prière privée, 30 s au plus, remise
/// seulement à l'auteur de la story, jamais publique.
/// Enregistrement avec forme d'onde et durée, réécoute avant
/// envoi, arrêt automatique à 30 s.
class _FeuilleReponseAudio extends StatefulWidget {
  const _FeuilleReponseAudio({
    required this.storyId,
    required this.client,
    this.enregistreur,
  });

  final String storyId;
  final ApiClient client;
  final EnregistreurAudio? enregistreur;

  @override
  State<_FeuilleReponseAudio> createState() => _FeuilleReponseAudioState();
}

class _FeuilleReponseAudioState extends State<_FeuilleReponseAudio> {
  EnregistreurAudio? _enregistreur;
  SonEnregistre? _son;
  bool _enregistrement = false;
  bool _envoiEnCours = false;
  Timer? _chrono;
  final _chronoMesure = Stopwatch();
  Duration _duree = Duration.zero;
  List<double> _niveaux = [];
  StreamSubscription<double>? _abonnementNiveaux;
  String? _message;

  @override
  void dispose() {
    _chrono?.cancel();
    _abonnementNiveaux?.cancel();
    _enregistreur?.liberer();
    super.dispose();
  }

  Future<void> _basculerEnregistrement() async {
    if (_enregistrement) {
      await _arreter();
      return;
    }
    final enregistreur = widget.enregistreur ?? EnregistreurAudioRecord();
    _enregistreur = enregistreur;
    bool demarre;
    try {
      demarre = await enregistreur.demarrer();
    } catch (_) {
      demarre = false;
    }
    if (!demarre || !mounted) {
      final concret = enregistreur is EnregistreurAudioRecord
          ? enregistreur.derniereErreur
          : null;
      setState(() => _message = concret ??
          tr('Microphone indisponible. Autorise le micro puis réessaie.'));
      return;
    }
    _niveaux = [];
    _abonnementNiveaux = enregistreur.niveaux.listen((niveau) {
      _niveaux.add(niveau);
      if (_niveaux.length > 600) {
        _niveaux.removeRange(0, _niveaux.length - 600);
      }
      if (mounted) setState(() {});
    });
    _chronoMesure.reset();
    _chronoMesure.start();
    _chrono = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      if (_chronoMesure.elapsed >= dureeMaxReponseAudioStory) {
        _arreter();
        return;
      }
      setState(() => _duree = _chronoMesure.elapsed);
    });
    setState(() {
      _enregistrement = true;
      _duree = Duration.zero;
      _son = null;
      _message = null;
    });
  }

  Future<void> _arreter() async {
    _chrono?.cancel();
    _chrono = null;
    _chronoMesure.stop();
    final son = await _enregistreur?.arreter();
    _abonnementNiveaux?.cancel();
    _abonnementNiveaux = null;
    if (!mounted) return;
    setState(() {
      _enregistrement = false;
      _duree = Duration.zero;
      _niveaux = [];
      if (son != null) _son = son;
    });
    if (son == null) {
      setState(() => _message = tr('Enregistrement impossible. Réessaie.'));
    }
  }

  Future<void> _envoyer() async {
    final son = _son;
    if (son == null || _envoiEnCours) return;
    if (!reponseAudioStoryValide(son)) {
      setState(() => _message =
          tr('Ta réponse dépasse 30 s. Enregistre une réponse plus courte.'));
      return;
    }
    setState(() {
      _envoiEnCours = true;
      _message = null;
    });
    try {
      await widget.client.repondreAudioStory(
        id: widget.storyId,
        bytes: son.octets,
        filename: 'reponse-audio.${extensionDepuisMime(son.mime)}',
      );
      if (!mounted) return;
      Navigator.of(context).pop(true);
    } catch (e) {
      if (!mounted) return;
      setState(() => _envoiEnCours = false);
      setState(() => _message = e is ApiException
          ? e.message
          : tr('Impossible d’envoyer ta réponse.'));
    }
  }

  @override
  Widget build(BuildContext context) {
    final son = _son;
    return SafeArea(
      child: Padding(
        padding: EdgeInsets.only(
          left: 20,
          right: 20,
          top: 16,
          bottom: MediaQuery.of(context).viewInsets.bottom + 20,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              tr('Répondre en audio'),
              style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 17),
            ),
            const SizedBox(height: 4),
            Text(
              tr('30 s au plus. Seul l’auteur l’entendra.'),
              style: const TextStyle(color: _grisTexte, fontSize: 13),
            ),
            const SizedBox(height: 16),
            if (_enregistrement) ...[
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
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
                    formaterDureeMagnetophone(_duree),
                    style: const TextStyle(
                      fontSize: 28,
                      fontWeight: FontWeight.w800,
                      fontFeatures: [FontFeature.tabularFigures()],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              FormeOnde(niveaux: _niveaux, couleur: _nuit, hauteur: 48),
              const SizedBox(height: 16),
            ] else if (son != null) ...[
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: const Color(0xFFFFFFFF),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFDCE2E9)),
                ),
                child: LecteurAudio(
                  chargerSource: () async => AudioSource.uri(
                    Uri.dataFromBytes(son.octets, mimeType: son.mime),
                  ),
                  duree: Duration(milliseconds: son.dureeMs),
                  couleur: _nuit,
                  couleurTexte: _grisTexte,
                ),
              ),
              const SizedBox(height: 8),
              TextButton.icon(
                onPressed: () => setState(() => _son = null),
                icon: const Icon(Icons.delete_outlined),
                label: Text(tr('Retirer l’audio')),
              ),
            ],
            Row(
              children: [
                Expanded(
                  child: SizedBox(
                    height: 48,
                    child: OutlinedButton.icon(
                      onPressed: _envoiEnCours ? null : _basculerEnregistrement,
                      icon: Icon(_enregistrement
                          ? Icons.stop_circle_outlined
                          : Icons.mic_outlined),
                      label: Text(
                          _enregistrement ? tr('Arrêter') : tr('Enregistrer')),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: SizedBox(
                    height: 48,
                    child: ElevatedButton(
                      onPressed:
                          son != null && !_envoiEnCours ? _envoyer : null,
                      style: ElevatedButton.styleFrom(
                        backgroundColor: _or,
                        foregroundColor: _nuit,
                      ),
                      child: _envoiEnCours
                          ? const SizedBox(
                              width: 22,
                              height: 22,
                              child: CircularProgressIndicator(
                                color: _nuit,
                                strokeWidth: 2.5,
                              ),
                            )
                          : Text(
                              tr('Envoyer'),
                              style:
                                  const TextStyle(fontWeight: FontWeight.w800),
                            ),
                    ),
                  ),
                ),
              ],
            ),
            if (_message != null) ...[
              const SizedBox(height: 12),
              Text(
                _message!,
                textAlign: TextAlign.center,
                style: const TextStyle(color: Color(0xFFB3261E), fontSize: 13),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
