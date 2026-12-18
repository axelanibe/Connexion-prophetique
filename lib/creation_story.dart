// Page « Créer une story », 17 nov. 2026, correctif tiroir et
// création directe : toucher Publier ouvre cette page plein écran,
// sans la feuille Photo et Vidéo. Quatre segments, maquette story
// 28 nov. 2026 : Texte, Photo/Vidéo, Audio, Verset. L'audio
// s'enregistre, 60 s au plus, écoutable comme un message vocal.
// Sur téléphone comme sur le web, sélecteur système,
// sans accès large à la galerie. Aperçu avant
// publication, puis même publication que la feuille (photo max
// 5 Mo, vidéo max 25 Mo et 60 s, compression photo 1280 px
// qualité 80). Publication par la structure seulement, mêmes
// routes serveur, aucune modification serveur. Musique, Collage
// et Boomerang ne sont pas dans cette tranche.
//
// Refonte 28 nov. 2026, maquette story : le texte se tape
// directement sur l'aperçu plein écran vivant, plus de champ
// séparé ni d'aperçu qui répète le texte. Fonds nommés, choix
// de la police et de la taille du texte posé sur le fond. La
// photo choisie remplit l'écran en aperçu réel, avec sa légende
// posée dessus, et se recadre avant publication. La vidéo se
// lit dans l'aperçu avant publication. L'audio montre sa forme
// d'onde et sa durée pendant l'enregistrement, s'écoute avant
// publication, et part en AAC dans MP4 quand l'encodeur est
// accepté. Un verset facultatif, texte et référence, peut être
// joint à la story, pour la lecture à voix haute.
import 'dart:async';
import 'dart:math' as math;
import 'dart:ui' as ui;

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:image/image.dart' as img;
import 'package:image_picker/image_picker.dart';
import 'package:just_audio/just_audio.dart';
import 'package:video_player/video_player.dart';

import 'creation_story_video_stub.dart'
    if (dart.library.io) 'creation_story_video_io.dart' as story_video;

import 'api.dart';
import 'bible.dart';
import 'i18n.dart';
import 'magnetophone.dart';
import 'nouveau/modeles_assistant.dart';
import 'nouveau/palette.dart';

// Palette nouvelle, salve 28 nov. 2026 : l'ancienne palette
// est remplacée par celle de la maquette, bleu nuit 0B1F3A
// et or D4A72C, partout dans ce fichier.
const _nuit = PaletteNouvelle.carteBleuNuit;
const _or = PaletteNouvelle.carteOr;
const _grisTexte = Color(0xFF5E687C);

const _tailleMaxPhoto = 5 * 1024 * 1024;
const _tailleMaxVideo = 25 * 1024 * 1024;
const _tailleMaxAudio = 10 * 1024 * 1024;
const _dureeMaxVideo = Duration(seconds: 60);
const _dureeMaxAudio = Duration(seconds: 60);

/// Compression d'une photo pour une story : largeur 1280 px au
/// plus, JPEG qualité 80, comme le sélecteur image_picker.
/// Publique pour les tests.
Future<Uint8List> compresserPhotoStory(Uint8List octets) async {
  final image = img.decodeImage(octets);
  if (image == null) return octets;
  final redim = image.width > 1280 ? img.copyResize(image, width: 1280) : image;
  return Uint8List.fromList(img.encodeJpg(redim, quality: 80));
}

/// Recadrage centré d'une photo au ratio voulu, largeur sur
/// hauteur. Le recadrage de l'aperçu et celui de la publication
/// sont le même, un seul centre. Publique pour les tests.
Uint8List recadrerPhotoStory(Uint8List octets, double ratio) {
  final image = img.decodeImage(octets);
  if (image == null) return octets;
  final ratioImage = image.width / image.height;
  if ((ratioImage - ratio).abs() < 0.01) return octets;
  int largeur;
  int hauteur;
  if (ratioImage > ratio) {
    hauteur = image.height;
    largeur = (hauteur * ratio).round();
  } else {
    largeur = image.width;
    hauteur = (largeur / ratio).round();
  }
  final recadree = img.copyCrop(
    image,
    x: (image.width - largeur) ~/ 2,
    y: (image.height - hauteur) ~/ 2,
    width: largeur,
    height: hauteur,
  );
  return Uint8List.fromList(img.encodeJpg(recadree, quality: 80));
}

/// Recadrage d'une photo sur une zone en pixels, bords
/// ramenés dans l'image. Publique pour les tests.
Uint8List recadrerPhotoStoryZone(Uint8List octets, Rect zone) {
  final image = img.decodeImage(octets);
  if (image == null) return octets;
  final x = zone.left.round().clamp(0, image.width - 1);
  final y = zone.top.round().clamp(0, image.height - 1);
  final largeur = zone.width.round().clamp(1, image.width - x);
  final hauteur = zone.height.round().clamp(1, image.height - y);
  if (x == 0 && y == 0 && largeur == image.width && hauteur == image.height) {
    return octets;
  }
  final recadree = img.copyCrop(
    image,
    x: x,
    y: y,
    width: largeur,
    height: hauteur,
  );
  return Uint8List.fromList(img.encodeJpg(recadree, quality: 80));
}

/// Zone de la photo visible dans l'aperçu, en pixels de
/// l'image d'origine, après pincement. Null quand l'aperçu
/// montre toute la photo : rien à recadrer. La photo remplit
/// la boîte (BoxFit.cover), la transformation du pincement
/// est une échelle uniforme plus une translation.
Rect? calculerZoneRecadrageStory({
  required Size tailleBoite,
  required Size tailleImage,
  required Matrix4 transformation,
}) {
  if (tailleBoite.isEmpty || tailleImage.isEmpty) return null;
  final echelle = math.max(
    tailleBoite.width / tailleImage.width,
    tailleBoite.height / tailleImage.height,
  );
  final largeurAffichee = tailleImage.width * echelle;
  final hauteurAffichee = tailleImage.height * echelle;
  final decalageX = (tailleBoite.width - largeurAffichee) / 2;
  final decalageY = (tailleBoite.height - hauteurAffichee) / 2;
  final zoom = transformation.getMaxScaleOnAxis();
  if (zoom <= 0) return null;
  final translation = transformation.getTranslation();
  var gauche = -translation.x / zoom;
  var haut = -translation.y / zoom;
  var droite = gauche + tailleBoite.width / zoom;
  var bas = haut + tailleBoite.height / zoom;
  gauche = math.max(gauche, decalageX);
  haut = math.max(haut, decalageY);
  droite = math.min(droite, decalageX + largeurAffichee);
  bas = math.min(bas, decalageY + hauteurAffichee);
  if (droite <= gauche || bas <= haut) return null;
  final x = (gauche - decalageX) / echelle;
  final y = (haut - decalageY) / echelle;
  final largeur = (droite - gauche) / echelle;
  final hauteur = (bas - haut) / echelle;
  if (x <= 1 &&
      y <= 1 &&
      largeur >= tailleImage.width - 2 &&
      hauteur >= tailleImage.height - 2) {
    return null;
  }
  return Rect.fromLTWH(x, y, largeur, hauteur);
}

/// Fond proposé pour une story en texte, avec son nom, comme
/// dans la maquette. Le nom se lit, la couleur se voit.
class FondStoryTexte {
  const FondStoryTexte(this.nom, this.couleur);
  final String nom;
  final Color couleur;
}

const fondsStoryTexte = <FondStoryTexte>[
  FondStoryTexte('Bleu nuit', PaletteNouvelle.carteBleuNuit),
  FondStoryTexte('Or', PaletteNouvelle.carteOr),
  FondStoryTexte('Bordeaux', Color(0xFF5B2333)),
  FondStoryTexte('Forêt', Color(0xFF1E5631)),
  FondStoryTexte('Océan', Color(0xFF0D4A5F)),
  FondStoryTexte('Prune', Color(0xFF3B2E5A)),
];

/// Police du texte posé sur le fond, celles de l'application.
/// Manuscrit n'a pas de police manuscrite embarquée, c'est
/// Lora en italique, distincte des trois autres.
class PoliceStoryTexte {
  const PoliceStoryTexte(this.nom, this.famille, {this.style = FontStyle.normal});
  final String nom;
  final String famille;
  final FontStyle style;
}

const policesStoryTexte = <PoliceStoryTexte>[
  PoliceStoryTexte('Sans', 'Public Sans'),
  PoliceStoryTexte('Serif', 'Lora'),
  PoliceStoryTexte('Titre', 'Cinzel'),
  PoliceStoryTexte('Manuscrit', 'Lora', style: FontStyle.italic),
];

/// Tailles du texte posé sur le fond : petit, moyen, grand.
const taillesStoryTexte = <double>[18, 24, 32];

/// Contraste WCAG entre deux couleurs, 1 pour deux couleurs
/// identiques, 21 pour noir sur blanc. Publique pour les tests.
double contrasteWCAG(Color a, Color b) {
  final clair = math.max(a.computeLuminance(), b.computeLuminance());
  final sombre = math.min(a.computeLuminance(), b.computeLuminance());
  return (clair + 0.05) / (sombre + 0.05);
}

/// Couleur de texte la plus lisible sur un fond : blanc ou
/// bleu nuit, celle dont le contraste est le meilleur.
/// Publique pour les tests.
Color texteLisibleSur(Color fond) {
  final blanc = contrasteWCAG(Colors.white, fond);
  final nuit = contrasteWCAG(_nuit, fond);
  return blanc >= nuit ? Colors.white : _nuit;
}

/// Harmonie, 5 déc. 2026, révision 2 : un accord prêt, fond,
/// police et couleur de texte d'un coup, contraste vérifié.
/// Nuit 18,2, Aube 10,3, Forêt 9,7, Océan 16,5, tous au-dessus
/// de 4,5. La couleur du texte vient de texteLisibleSur.
class HarmonieStory {
  const HarmonieStory(this.nom, this.fond, this.policeIndex);
  final String nom;
  final Color fond;
  final int policeIndex;
}

const harmoniesStory = <HarmonieStory>[
  HarmonieStory('Nuit', Color(0xFF0B152B), 0),
  HarmonieStory('Aube', Color(0xFFE5BE72), 1),
  HarmonieStory('Forêt', Color(0xFF104E2C), 2),
  HarmonieStory('Océan', Color(0xFF062230), 3),
];

/// État d'une référence tapée dans la feuille du verset.
enum EtatReferenceVerset { trouve, introuvable, incomplet, indisponible, vide }

/// Résultat de la recherche d'un verset par sa référence.
class VersetResolu {
  const VersetResolu(this.etat, {this.texte, this.reference});
  final EtatReferenceVerset etat;

  /// Texte exact de la Bible, jamais inventé.
  final String? texte;

  /// Libellé canonique, par exemple « Psaumes 23:1 ».
  final String? reference;
}

/// Cherche un verset par sa référence tapée, « Jean 3:16 »,
/// « Psaume 23, 1 », « John 3:16 ». Le texte vient seulement
/// de BibleService, Louis Segond 1910 en français, King James
/// en anglais, jamais d'une saisie recopiée. Publique pour
/// les tests. Incomplet : chapitre seul, sans verset, le
/// champ texte attend, sans message d'erreur. Sans chiffre,
/// rien à chercher : la saisie est encore en cours.
Future<VersetResolu> resoudreVersetStory(
  String saisie, {
  String langue = 'fr',
}) async {
  final propre = saisie.trim();
  if (propre.isEmpty || !RegExp(r'\d').hasMatch(propre)) {
    return const VersetResolu(EtatReferenceVerset.vide);
  }
  await BibleService.instance.load();
  if (!BibleService.instance.loaded) {
    return const VersetResolu(EtatReferenceVerset.indisponible);
  }
  final langues = langue == 'en' ? ['en', 'fr'] : ['fr', 'en'];
  ReferenceVersetDemandee? ref;
  for (final l in langues) {
    final noms = BibleService.instance
        .books(l)
        .map((b) => b.name)
        .toList();
    ref = analyserReferenceVerset(propre, noms, langue: l);
    if (ref != null) break;
  }
  if (ref == null) {
    return const VersetResolu(EtatReferenceVerset.introuvable);
  }
  if (ref.verset == null) {
    return const VersetResolu(EtatReferenceVerset.incomplet);
  }
  final texte = BibleService.instance.verseText(
    ref.langue,
    ref.livre,
    ref.chapitre,
    ref.verset!,
  );
  if (texte == null || texte.isEmpty) {
    return const VersetResolu(EtatReferenceVerset.introuvable);
  }
  return VersetResolu(
    EtatReferenceVerset.trouve,
    texte: texte,
    reference: BibleService.instance.label(
      ref.langue,
      ref.livre,
      ref.chapitre,
      ref.verset!,
    ),
  );
}

class CreationStoryPage extends StatefulWidget {
  const CreationStoryPage(
      {super.key,
      required this.client,
      this.surWeb,
      this.enregistreur,
      this.versetTexteInitial,
      this.versetReferenceInitial});

  final ApiClient client;

  /// Sur le web, injecté pour les tests, kIsWeb sinon.
  final bool? surWeb;

  /// Enregistreur audio injecté pour les tests, celui de la
  /// plateforme sinon.
  final EnregistreurAudio? enregistreur;

  /// Verset prérempli, depuis la méditation du jour : la page
  /// démarre alors en mode Verset, avec le verset affiché.
  final String? versetTexteInitial;
  final String? versetReferenceInitial;

  @override
  State<CreationStoryPage> createState() => _CreationStoryPageState();
}

class _CreationStoryPageState extends State<CreationStoryPage> {
  String _mode = 'media';
  final _texteControleur = TextEditingController();
  final _legendeControleur = TextEditingController();
  final _clePhoto = GlobalKey();
  final _controleurRecadrage = TransformationController();
  int _policeIndex = 0;
  int _tailleIndex = 1;
  final _cleApercu = GlobalKey();
  Uint8List? _apercuOctets;
  String? _apercuNom;
  String? _apercuChemin;
  bool _apercuEstVideo = false;
  VideoPlayerController? _controleurVideo;
  bool _videoPrete = false;
  bool _videoEnCours = false;
  bool _publicationEnCours = false;
  EnregistreurAudio? _enregistreur;
  SonEnregistre? _audio;
  bool _enregistrement = false;
  Timer? _chronoAudio;
  final _chrono = Stopwatch();
  Duration _dureeAudio = Duration.zero;
  List<double> _niveauxDirect = [];
  StreamSubscription<double>? _abonnementNiveaux;
  String? _versetTexte;
  String? _versetReference;

  /// Fond de l'aperçu en mode Texte ou Verset, pastille CP,
  /// teinte de la bande, couleur exacte ou harmonie. -1 quand
  /// le fond n'est pas une des six pastilles.
  Color _couleurFond = PaletteNouvelle.carteBleuNuit;
  int _fondIndex = 0;

  /// Panneau ouvert, un seul à la fois : 'couleur' ou
  /// 'police', null quand aucun n'est ouvert.
  String? _panneau;

  @override
  void initState() {
    super.initState();
    final texteInitial = widget.versetTexteInitial;
    final referenceInitiale = widget.versetReferenceInitial;
    if (texteInitial != null && texteInitial.trim().isNotEmpty) {
      _versetTexte = texteInitial;
      _versetReference = referenceInitiale;
      _mode = 'verset';
    }
  }

  bool get _surWeb => widget.surWeb ?? kIsWeb;

  bool get _mediaChoisi => _apercuOctets != null || _audio != null;
  bool get _photoChoisie =>
      _mediaChoisi && _audio == null && !_apercuEstVideo;

  @override
  void dispose() {
    _chronoAudio?.cancel();
    _abonnementNiveaux?.cancel();
    _controleurRecadrage.dispose();
    _libererVideo();
    _enregistreur?.liberer();
    _texteControleur.dispose();
    _legendeControleur.dispose();
    super.dispose();
  }

  void _changerMode(String mode) {
    if (_mode == mode) return;
    setState(() {
      _mode = mode;
      _apercuOctets = null;
      _apercuNom = null;
      _apercuChemin = null;
      _apercuEstVideo = false;
      _legendeControleur.clear();
      _audio = null;
    });
    _controleurRecadrage.value = Matrix4.identity();
    _libererVideo();
  }

  /// Retour à l'état vide.
  void _retirerMedia() {
    _libererVideo();
    _controleurRecadrage.value = Matrix4.identity();
    setState(() {
      _apercuOctets = null;
      _apercuNom = null;
      _apercuChemin = null;
      _apercuEstVideo = false;
      _legendeControleur.clear();
    });
  }

  void _libererVideo() {
    _controleurVideo?.removeListener(_surveillerVideo);
    _controleurVideo?.dispose();
    _controleurVideo = null;
    _videoPrete = false;
    _videoEnCours = false;
  }

  /// Vérifie la durée réelle du fichier avant publication.
  /// Le serveur contrôle déjà le type et le poids ; la durée
  /// est lue ici par le décodeur vidéo, et non déduite du nom.
  Future<bool> _videoRespecteDuree(
    Uint8List octets,
    String nom, {
    String? chemin,
  }) async {
    final controleur =
        story_video.creerControleurVideoStory(octets, nom, chemin);
    try {
      await controleur.initialize();
      final duree = controleur.value.duration;
      return duree > Duration.zero && duree <= _dureeMaxVideo;
    } catch (_) {
      return false;
    } finally {
      await controleur.dispose();
    }
  }

  void _surveillerVideo() {
    final controleur = _controleurVideo;
    if (controleur == null || !mounted) return;
    final enCours = controleur.value.isPlaying;
    if (enCours != _videoEnCours) setState(() => _videoEnCours = enCours);
  }

  String _mimeVideo(String nom) {
    final extension = nom.split('.').last.toLowerCase();
    return switch (extension) {
      'mov' => 'video/quicktime',
      'webm' => 'video/webm',
      _ => 'video/mp4',
    };
  }

  /// Lecture de la vidéo dans l'aperçu, avant publication. Sur
  /// le web, adresse de données depuis les octets ; sur
  /// téléphone, fichier choisi quand son chemin est connu,
  /// sinon adresse de données depuis les octets de la galerie.
  Future<void> _basculerVideo() async {
    final controleurExistant = _controleurVideo;
    if (controleurExistant != null) {
      if (controleurExistant.value.isPlaying) {
        await controleurExistant.pause();
      } else {
        await controleurExistant.play();
      }
      if (mounted) setState(() {});
      return;
    }
    Uri uri;
    if (_apercuChemin != null) {
      uri = Uri.file(_apercuChemin!);
    } else {
      final octets = _apercuOctets;
      if (octets == null || octets.isEmpty) {
        _erreur(tr('Impossible de lire cette vidéo.'));
        return;
      }
      uri = Uri.dataFromBytes(
        octets,
        mimeType: _mimeVideo(_apercuNom ?? 'video.mp4'),
      );
    }
    final controleur = VideoPlayerController.networkUrl(uri);
    setState(() => _controleurVideo = controleur);
    try {
      await controleur.initialize();
      if (!mounted) return;
      controleur.addListener(_surveillerVideo);
      setState(() => _videoPrete = true);
      await controleur.play();
    } catch (_) {
      if (!mounted) return;
      setState(() => _videoPrete = false);
      _erreur(tr('Impossible de lire cette vidéo.'));
    }
  }

  Future<void> _choisirFichier() async {
    // Sélecteur de fichier, réécriture 22 nov. 2026, preuve
    // d'Axel : sur le web, ImagePicker ne renvoie pas le fichier,
    // aucun aperçu et Publier reste désactivé. Sur le web, on
    // passe par FilePicker avec withData, octets lus directement,
    // jamais un chemin, et des extensions explicites que le
    // serveur accepte. Sur téléphone, ImagePicker reste, il
    // fonctionne en natif.
    try {
      if (_surWeb) {
        final result = await FilePicker.platform.pickFiles(
          type: FileType.custom,
          allowedExtensions: const [
            'jpg',
            'jpeg',
            'png',
            'webp',
            'mp4',
            'mov',
            'webm'
          ],
          withData: true,
        );
        if (result == null || result.files.isEmpty || !mounted) return;
        final fichier = result.files.single;
        final octets = fichier.bytes;
        if (octets == null || octets.isEmpty) {
          _erreur(tr('Impossible de lire ce fichier.'));
          return;
        }
        final extension =
            fichier.name.split('.').last.toLowerCase();
        final estVideo = ['mp4', 'mov', 'webm'].contains(extension);
        if (estVideo) {
          if (octets.length > _tailleMaxVideo) {
            _erreur(tr('Vidéo trop volumineuse (25 Mo maximum).'));
            return;
          }
          final dureeValide = await _videoRespecteDuree(octets, fichier.name);
          if (!mounted) return;
          if (!dureeValide) {
            _erreur(tr('Vidéo invalide ou trop longue (60 secondes maximum).'));
            return;
          }
        }
        _libererVideo();
        _controleurRecadrage.value = Matrix4.identity();
        setState(() {
          _apercuOctets = octets;
          _apercuNom = fichier.name;
          _apercuChemin = null;
          _apercuEstVideo = estVideo;
          _legendeControleur.clear();
          _audio = null;
        });
        return;
      }
      final picker = ImagePicker();
      final XFile? fichier =
          await picker.pickMedia(maxWidth: 1280, imageQuality: 80);
      if (fichier == null || !mounted) return;
      final octets = await fichier.readAsBytes();
      _libererVideo();
      // pickMedia renvoie une photo ou une vidéo : l'extension
      // décide, comme sur le web, sinon une vidéo partirait
      // comme une photo à la publication.
      final extension = fichier.name.split('.').last.toLowerCase();
      final estVideo = ['mp4', 'mov', 'webm'].contains(extension);
      if (estVideo) {
        if (octets.length > _tailleMaxVideo) {
          _erreur(tr('Vidéo trop volumineuse (25 Mo maximum).'));
          return;
        }
        final dureeValide = await _videoRespecteDuree(
          octets,
          fichier.name,
          chemin: fichier.path,
        );
        if (!mounted) return;
        if (!dureeValide) {
          _erreur(tr('Vidéo invalide ou trop longue (60 secondes maximum).'));
          return;
        }
      }
      setState(() {
        _apercuOctets = octets;
        _apercuNom = fichier.name;
        _apercuChemin = fichier.path;
        _apercuEstVideo = estVideo;
        _audio = null;
      });
    } catch (_) {
      if (mounted) _erreur(tr('Impossible de choisir le fichier.'));
    }
  }

  /// Enregistrement audio, 60 s au plus, comme un message
  /// vocal. L'arrêt à 60 s est automatique. La forme d'onde et
  /// la durée s'affichent pendant l'enregistrement, puis la
  /// réécoute avant publication. Un échec affiche un message
  /// clair, jamais un silence.
  Future<void> _basculerEnregistrement() async {
    if (_enregistrement) {
      await _arreterEnregistrement();
      return;
    }
    final enregistreur =
        widget.enregistreur ?? EnregistreurAudioRecord();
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
      _erreur(concret ??
          tr('Microphone indisponible. Autorise le micro puis réessaie.'));
      return;
    }
    _niveauxDirect = [];
    _abonnementNiveaux = enregistreur.niveaux.listen((niveau) {
      _niveauxDirect.add(niveau);
      if (_niveauxDirect.length > 600) {
        _niveauxDirect.removeRange(0, _niveauxDirect.length - 600);
      }
      if (mounted) setState(() {});
    });
    _chrono.reset();
    _chrono.start();
    _chronoAudio = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      if (_chrono.elapsed >= _dureeMaxAudio) {
        _arreterEnregistrement();
        return;
      }
      setState(() => _dureeAudio = _chrono.elapsed);
    });
    _libererVideo();
    setState(() {
      _enregistrement = true;
      _dureeAudio = Duration.zero;
      _audio = null;
      _apercuOctets = null;
      _apercuNom = null;
      _apercuChemin = null;
      _apercuEstVideo = false;
    });
  }

  Future<void> _arreterEnregistrement() async {
    _chronoAudio?.cancel();
    _chronoAudio = null;
    _chrono.stop();
    final son = await _enregistreur?.arreter();
    _abonnementNiveaux?.cancel();
    _abonnementNiveaux = null;
    if (!mounted) return;
    setState(() {
      _enregistrement = false;
      _dureeAudio = Duration.zero;
      _niveauxDirect = [];
      if (son != null) _audio = son;
    });
    if (son == null) {
      _erreur(tr('Enregistrement impossible. Réessaie.'));
    }
  }

  bool get _peutPublier {
    if (_publicationEnCours) return false;
    if (_mode == 'texte') return _texteControleur.text.trim().isNotEmpty;
    if (_mode == 'verset') return (_versetTexte ?? '').trim().isNotEmpty;
    if (_mode == 'audio') return _audio != null;
    if (_audio != null) return true;
    return _apercuOctets != null;
  }

  void _erreur(String message) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
  }

  /// Feuille du verset, révision 2 : la référence d'abord,
  /// le texte se remplit tout seul dès qu'une référence
  /// complète est saisie, Louis Segond 1910 en français,
  /// King James en anglais, jamais de texte inventé. Le
  /// champ texte est en lecture seule quand il vient de la
  /// Bible. Référence introuvable : état clair, champ vide,
  /// la saisie manuelle reste possible. Chapitre seul, sans
  /// verset : le champ attend, sans message d'erreur.
  Future<void> _modifierVerset() async {
    final texteControleur = TextEditingController(text: _versetTexte ?? '');
    final referenceControleur =
        TextEditingController(text: _versetReference ?? '');
    var texteAuto = false;
    var introuvable = false;
    var indisponible = false;
    String? referenceCanonique;
    Timer? delai;
    var dialogueOuvert = true;
    final choix = await showDialog<String>(
      context: context,
      builder: (c) => StatefulBuilder(
        builder: (c, rafraichirDialogue) {
          void rafraichir() {
            if (dialogueOuvert) rafraichirDialogue(() {});
          }

          return AlertDialog(
            title: Text(tr('Verset de la story')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: referenceControleur,
                  maxLength: 80,
                  decoration: InputDecoration(
                    labelText: tr('Référence'),
                    hintText: tr('Exemple : Psaume 23, 1'),
                    border: const OutlineInputBorder(),
                  ),
                  onChanged: (saisie) {
                    delai?.cancel();
                    if (saisie.trim().isEmpty) {
                      if (texteAuto) texteControleur.clear();
                      texteAuto = false;
                      referenceCanonique = null;
                      introuvable = false;
                      indisponible = false;
                      rafraichir();
                      return;
                    }
                    delai = Timer(const Duration(milliseconds: 400), () async {
                      final res = await resoudreVersetStory(
                        saisie,
                        langue: currentLang,
                      );
                      if (!dialogueOuvert) return;
                      switch (res.etat) {
                        case EtatReferenceVerset.trouve:
                          texteControleur.text = res.texte!;
                          texteAuto = true;
                          referenceCanonique = res.reference;
                          introuvable = false;
                          indisponible = false;
                        case EtatReferenceVerset.introuvable:
                          texteControleur.clear();
                          texteAuto = false;
                          referenceCanonique = null;
                          introuvable = true;
                          indisponible = false;
                        case EtatReferenceVerset.incomplet:
                        case EtatReferenceVerset.vide:
                          introuvable = false;
                          indisponible = false;
                        case EtatReferenceVerset.indisponible:
                          introuvable = false;
                          indisponible = true;
                      }
                      rafraichir();
                    });
                  },
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: texteControleur,
                  maxLines: 3,
                  maxLength: 500,
                  readOnly: texteAuto,
                  decoration: InputDecoration(
                    labelText: tr('Texte du verset'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                if (introuvable) ...[
                  const SizedBox(height: 8),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      tr('Référence introuvable dans la Bible'),
                      style: TextStyle(
                        color: CouleursTheme.estSombre(context)
                            ? const Color(0xFFE57373)
                            : const Color(0xFFB3261E),
                        fontSize: 13,
                      ),
                    ),
                  ),
                ],
                if (indisponible) ...[
                  const SizedBox(height: 8),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: Text(
                      tr('La Bible n’est pas disponible pour le moment, réessaie plus tard.'),
                      style: TextStyle(
                        color: CouleursTheme.estSombre(context)
                            ? const Color(0xFFE57373)
                            : const Color(0xFFB3261E),
                        fontSize: 13,
                      ),
                    ),
                  ),
                ],
              ],
            ),
            actions: [
              if (_versetTexte != null)
                TextButton(
                  onPressed: () => Navigator.of(c).pop('retirer'),
                  child: Text(tr('Retirer')),
                ),
              TextButton(
                onPressed: () => Navigator.of(c).pop(),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(c).pop('ok'),
                child: Text(tr('Enregistrer')),
              ),
            ],
          );
        },
      ),
    );
    dialogueOuvert = false;
    delai?.cancel();
    Future.delayed(
      const Duration(milliseconds: 400),
      () {
        texteControleur.dispose();
        referenceControleur.dispose();
      },
    );
    if (choix == null || !mounted) return;
    if (choix == 'retirer') {
      setState(() {
        _versetTexte = null;
        _versetReference = null;
      });
      return;
    }
    if (choix != 'ok') return;
    final texte = texteControleur.text.trim();
    final reference = referenceControleur.text.trim();
    setState(() {
      _versetTexte = texte.isEmpty ? null : texte;
      _versetReference = reference.isEmpty
          ? null
          : (texteAuto && referenceCanonique != null
              ? referenceCanonique
              : reference);
    });
  }

  /// Fond choisi depuis une pastille CP, la bande de teintes,
  /// la couleur exacte ou une harmonie.
  void _choisirFond(Color couleur, int indexPastille) {
    setState(() {
      _couleurFond = couleur;
      _fondIndex = indexPastille;
    });
  }

  /// Harmonie : fond, police et couleur de texte d'un coup,
  /// la couleur du texte s'adapte toute seule au fond.
  void _appliquerHarmonie(HarmonieStory harmonie) {
    setState(() {
      _couleurFond = harmonie.fond;
      _policeIndex = harmonie.policeIndex;
      _fondIndex = fondsStoryTexte.indexWhere(
        (f) => f.couleur == harmonie.fond,
      );
    });
  }

  /// Bascule un panneau, un seul ouvert à la fois.
  void _basculerPanneau(String panneau) {
    setState(() => _panneau = _panneau == panneau ? null : panneau);
  }

  /// Couleur exacte, sélecteur natif : trois curseurs rouge,
  /// vert, bleu, avec aperçu et code hexadécimal.
  Future<void> _choisirCouleurExacte() async {
    var rouge = _couleurFond.r * 255;
    var vert = _couleurFond.g * 255;
    var bleu = _couleurFond.b * 255;
    final appliquer = await showDialog<bool>(
      context: context,
      builder: (c) => StatefulBuilder(
        builder: (c, rafraichirDialogue) {
          final couleur = Color.fromARGB(
            255,
            rouge.round().clamp(0, 255),
            vert.round().clamp(0, 255),
            bleu.round().clamp(0, 255),
          );
          final hexa =
              '#${(couleur.r * 255).round().toRadixString(16).padLeft(2, '0')}'
              '${(couleur.g * 255).round().toRadixString(16).padLeft(2, '0')}'
              '${(couleur.b * 255).round().toRadixString(16).padLeft(2, '0')}'
                  .toUpperCase();
          return AlertDialog(
            title: Text(tr('Couleur exacte')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  height: 48,
                  decoration: BoxDecoration(
                    color: couleur,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFFE4E7EF)),
                  ),
                  child: Center(
                    child: Text(
                      hexa,
                      style: TextStyle(
                        color: texteLisibleSur(couleur),
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                _curseurCouleur(
                  tr('Rouge'),
                  rouge,
                  Colors.red,
                  (v) => rafraichirDialogue(() => rouge = v),
                ),
                _curseurCouleur(
                  tr('Vert'),
                  vert,
                  Colors.green,
                  (v) => rafraichirDialogue(() => vert = v),
                ),
                _curseurCouleur(
                  tr('Bleu'),
                  bleu,
                  Colors.blue,
                  (v) => rafraichirDialogue(() => bleu = v),
                ),
              ],
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(c).pop(false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(c).pop(true),
                child: Text(tr('Appliquer')),
              ),
            ],
          );
        },
      ),
    );
    if (appliquer != true || !mounted) return;
    _choisirFond(
      Color.fromARGB(
        255,
        rouge.round().clamp(0, 255),
        vert.round().clamp(0, 255),
        bleu.round().clamp(0, 255),
      ),
      -1,
    );
  }

  Widget _curseurCouleur(
    String libelle,
    double valeur,
    Color couleur,
    ValueChanged<double> onChanged,
  ) {
    return Row(
      children: [
        SizedBox(
          width: 52,
          child: Text(libelle, style: const TextStyle(fontSize: 13)),
        ),
        Expanded(
          child: Slider(
            value: valeur,
            min: 0,
            max: 255,
            divisions: 255,
            activeColor: couleur,
            onChanged: onChanged,
          ),
        ),
        SizedBox(
          width: 32,
          child: Text(
            valeur.round().toString(),
            textAlign: TextAlign.right,
            style: const TextStyle(fontSize: 13),
          ),
        ),
      ],
    );
  }

  Future<void> _publier() async {
    if (!_peutPublier || _publicationEnCours) return;
    // Le clavier se ferme avant la capture, sinon le curseur
    // du champ resterait dans l'image publiée. Le délai laisse
    // aussi le temps au clavier de se refermer, pour que la
    // taille de l'aperçu soit celle du recadrage par pincement.
    FocusScope.of(context).unfocus();
    await Future<void>.delayed(const Duration(milliseconds: 300));
    if (!mounted) return;
    setState(() => _publicationEnCours = true);
    try {
      final versetTexte = _versetTexte;
      final versetReference = _versetReference;
      if (_mode == 'texte') {
        final octets = await _capturerApercu();
        if (octets == null) throw Exception('capture');
        await widget.client.publierStory(
          bytes: octets,
          filename: 'story-texte.png',
          type: 'photo',
          versetTexte: versetTexte,
          versetReference: versetReference,
        );
      } else if (_mode == 'verset') {
        final octets = await _capturerApercu();
        if (octets == null) throw Exception('capture');
        // Le verset est dans l'image : le marqueur dit au
        // visualiseur de ne pas le réafficher en dessous,
        // sinon le texte sort deux fois.
        await widget.client.publierStory(
          bytes: octets,
          filename: 'story-verset.png',
          type: 'photo',
          versetTexte: versetTexte,
          versetReference: versetReference,
          versetIntegre: true,
        );
      } else if (_audio != null) {
        final audio = _audio!;
        if (audio.octets.length > _tailleMaxAudio) throw Exception('trop lourd');
        await widget.client.publierStory(
          bytes: audio.octets,
          filename: 'story-audio.${extensionDepuisMime(audio.mime)}',
          type: 'audio',
          contentType: audio.mime,
          versetTexte: versetTexte,
          versetReference: versetReference,
        );
      } else {
        // Média choisi par le sélecteur système, téléphone
        // comme web : les octets viennent du sélecteur, déjà
        // redimensionnés sur téléphone par pickMedia.
        final octets = await _octetsMedia();
        final limite = _apercuEstVideo ? _tailleMaxVideo : _tailleMaxPhoto;
        if (octets.length > limite) throw Exception('trop lourd');
        await widget.client.publierStory(
          bytes: octets,
          filename: _apercuNom ?? 'story',
          type: _apercuEstVideo ? 'video' : 'photo',
          versetTexte: versetTexte,
          versetReference: versetReference,
        );
      }
      if (!mounted) return;
      Navigator.of(context).pop(true);
    } catch (e) {
      if (!mounted) return;
      setState(() => _publicationEnCours = false);
      // Étape 2 : quand le serveur répond avec un message, par
      // exemple « Les stories sont désactivées pour le moment. »
      // quand les clés R2 manquent, on affiche son message, pas le
      // message générique. ApiException porte déjà le message du
      // serveur, extrait de 'erreur' ou 'message' par le client.
      if (e is ApiException) {
        _erreur(e.message);
      } else {
        _erreur(e.toString().contains('trop lourd') ? tr('Trop lourd pour une story.') : tr('Impossible de publier la story.'));
      }
    }
  }

  /// Octets du média choisi : légende posée sur la photo,
  /// donc capture de l'aperçu encodée en JPEG, sinon photo
  /// recadrée au pincement ou telle quelle, vidéo telle quelle.
  Future<Uint8List> _octetsMedia() async {
    final octets = _apercuOctets!;
    if (_apercuEstVideo) return octets;
    if (_legendeControleur.text.trim().isNotEmpty) {
      final capture = await _capturerApercu();
      if (capture == null) throw Exception('capture');
      return _encoderJpeg(capture);
    }
    final zone = _zoneRecadragePhoto(octets);
    if (zone == null) return octets;
    return recadrerPhotoStoryZone(octets, zone);
  }

  /// Zone de recadrage par pincement, en pixels de la photo,
  /// ou null quand toute la photo est visible.
  Rect? _zoneRecadragePhoto(Uint8List octets) {
    final tailleBoite = _clePhoto.currentContext?.size;
    if (tailleBoite == null) return null;
    final image = img.decodeImage(octets);
    if (image == null) return null;
    return calculerZoneRecadrageStory(
      tailleBoite: tailleBoite,
      tailleImage: Size(image.width.toDouble(), image.height.toDouble()),
      transformation: _controleurRecadrage.value,
    );
  }

  Future<Uint8List> _encoderJpeg(Uint8List png) async {
    final image = img.decodeImage(png);
    if (image == null) throw Exception('capture');
    return Uint8List.fromList(img.encodeJpg(image, quality: 80));
  }

  Future<Uint8List?> _capturerApercu() async {
    final boundary = _cleApercu.currentContext?.findRenderObject() as RenderRepaintBoundary?;
    if (boundary == null) return null;
    final image = await boundary.toImage(pixelRatio: 2.0);
    final donnees = await image.toByteData(format: ui.ImageByteFormat.png);
    return donnees?.buffer.asUint8List();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        backgroundColor: _nuit,
        foregroundColor: Colors.white,
        // Lot 7, diagnostic 10 déc. 2026 : à 320 px, il ne reste
        // que 78 px pour le titre, il est tronqué. Titre court
        // sous 360 px.
        title: Text(
          MediaQuery.sizeOf(context).width < 360
              ? tr('Story')
              : tr('Créer une story'),
        ),
        leading: IconButton(
          icon: const Icon(Icons.close),
          onPressed: () => Navigator.of(context).pop(),
        ),
        actions: [
          Tooltip(
            message: tr('Police'),
            child: _BoutonRondStory(
              onTap: () => _basculerPanneau('police'),
              actif: _panneau == 'police',
              child: const Text(
                'Aa',
                style: TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w800,
                  fontSize: 15,
                ),
              ),
            ),
          ),
          const SizedBox(width: 8),
          Tooltip(
            message: tr('Couleur'),
            child: _BoutonRondStory(
              onTap: () => _basculerPanneau('couleur'),
              actif: _panneau == 'couleur',
              child: Container(
                width: 20,
                height: 20,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: _couleurFond,
                  border: Border.all(color: Colors.white, width: 2),
                ),
              ),
            ),
          ),
          const SizedBox(width: 8),
          Padding(
            padding: const EdgeInsets.only(right: 8),
            child: FilledButton(
              onPressed: _peutPublier ? _publier : null,
              style: FilledButton.styleFrom(
                backgroundColor: _or,
                foregroundColor: _nuit,
                disabledBackgroundColor: _or.withValues(alpha: 0.4),
                disabledForegroundColor: _nuit.withValues(alpha: 0.5),
              ),
              child: _publicationEnCours
                  ? const SizedBox(
                      width: 18,
                      height: 18,
                      child: CircularProgressIndicator(
                        color: _nuit,
                        strokeWidth: 2.5,
                      ),
                    )
                  : Text(
                      tr('Publier'),
                      style: const TextStyle(fontWeight: FontWeight.w800),
                    ),
            ),
          ),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
            child: Row(
              children: [
                _SegmentStory(
                  icone: Icons.text_fields_outlined,
                  libelle: tr('Texte'),
                  actif: _mode == 'texte',
                  onTap: () => _changerMode('texte'),
                ),
                const SizedBox(width: 8),
                _SegmentStory(
                  icone: Icons.perm_media_outlined,
                  // Lot 7, diagnostic 10 déc. 2026 : « Photo/Vidéo »
                  // coupé par ellipsis à 320 px, 66 px par segment.
                  // Libellé court sous 360 px.
                  libelle: MediaQuery.sizeOf(context).width < 360
                      ? tr('Photo')
                      : tr('Photo/Vidéo'),
                  actif: _mode == 'media',
                  onTap: () => _changerMode('media'),
                ),
                const SizedBox(width: 8),
                _SegmentStory(
                  icone: Icons.mic_outlined,
                  libelle: tr('Audio'),
                  actif: _mode == 'audio',
                  onTap: () => _changerMode('audio'),
                ),
                const SizedBox(width: 8),
                _SegmentStory(
                  icone: Icons.menu_book_outlined,
                  libelle: tr('Verset'),
                  actif: _mode == 'verset',
                  onTap: () => _changerMode('verset'),
                ),
              ],
            ),
          ),
          if (_panneau != null)
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 4),
              child: _panneauEdition(),
            ),
          Expanded(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: ClipRRect(
                borderRadius: BorderRadius.circular(16),
                child: _apercu(),
              ),
            ),
          ),
          const SizedBox(height: 12),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: _commandes(),
          ),
          const SizedBox(height: 12),
        ],
      ),
    );
  }

  /// Panneau discret, un seul ouvert à la fois, comme les
  /// ronds Aa et palette de l'éditeur de statut WhatsApp.
  Widget _panneauEdition() {
    if (_panneau == 'police') {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          _rangee([
            for (var i = 0; i < policesStoryTexte.length; i++)
              _Puce(
                libelle: policesStoryTexte[i].nom,
                actif: _policeIndex == i,
                onTap: () => setState(() => _policeIndex = i),
              ),
          ]),
          const SizedBox(height: 12),
        ],
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        _rangee([
          for (var i = 0; i < fondsStoryTexte.length; i++)
            _Puce(
              libelle: fondsStoryTexte[i].nom,
              point: fondsStoryTexte[i].couleur,
              actif: _fondIndex == i,
              onTap: () =>
                  _choisirFond(fondsStoryTexte[i].couleur, i),
            ),
        ]),
        const SizedBox(height: 8),
        _bandeTeintes(),
        const SizedBox(height: 8),
        Row(
          children: [
            OutlinedButton.icon(
              onPressed: _choisirCouleurExacte,
              icon: const Icon(Icons.colorize_outlined, size: 18),
              label: Text(tr('Couleur exacte')),
            ),
            const SizedBox(width: 8),
            // Lot 7, diagnostic 10 déc. 2026 : bouton 150 px et
            // pastille 290 px, 450 px pour 288 px à 320 px.
            // La pastille prend la place restante et tronque.
            Flexible(child: _pastilleLisibilite()),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          tr('Harmonies'),
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 12,
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 4),
        _rangee([
          for (final harmonie in harmoniesStory)
            _Puce(
              libelle: harmonie.nom,
              point: harmonie.fond,
              actif: _couleurFond == harmonie.fond,
              onTap: () => _appliquerHarmonie(harmonie),
            ),
        ]),
        const SizedBox(height: 12),
      ],
    );
  }

  /// Bande dégradée de douze teintes, toucher pour choisir
  /// la couleur du fond.
  Widget _bandeTeintes() {
    final teintes = List<Color>.generate(
      12,
      (i) => HSLColor.fromAHSL(1, i * 30, 0.65, 0.5).toColor(),
    );
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur = contraintes.maxWidth;
        return GestureDetector(
          onTapDown: (details) =>
              _choisirTeinteBande(details.localPosition.dx, largeur),
          onHorizontalDragUpdate: (details) =>
              _choisirTeinteBande(details.localPosition.dx, largeur),
          child: Container(
            height: 28,
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(14),
              gradient: LinearGradient(colors: [...teintes, teintes.first]),
            ),
          ),
        );
      },
    );
  }

  void _choisirTeinteBande(double x, double largeur) {
    if (largeur <= 0) return;
    final teinte = (x / largeur).clamp(0.0, 1.0) * 360;
    _choisirFond(
      HSLColor.fromAHSL(1, teinte, 0.65, 0.5).toColor(),
      -1,
    );
  }

  /// Pastille de lisibilité, contraste WCAG en direct. Le
  /// texte, blanc ou bleu nuit, s'adapte tout seul au fond
  /// pour garder le meilleur contraste. Sous 4,5, le conseil
  /// est de choisir une harmonie.
  Widget _pastilleLisibilite() {
    final couleurTexte = texteLisibleSur(_couleurFond);
    final contraste = contrasteWCAG(couleurTexte, _couleurFond);
    final valeur =
        contraste.toStringAsFixed(1).replaceAll('.', ',');
    final lisible = contraste >= 4.5;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: lisible
            ? const Color(0xFFE6F4EA)
            : const Color(0xFFFDECEA),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: lisible
            ? const Color(0xFF1E7D32)
            : const Color(0xFFB3261E),
        ),
      ),
      child: Text(
        lisible
            ? '${tr('Lisible')}, ${tr('Contraste')} $valeur'
            : '${tr('Peu lisible')}, ${tr('Contraste')} $valeur, ${tr('choisis une harmonie')}',
        // Lot 7, diagnostic 10 déc. 2026 : pastille longue,
        // tronquée avec ellipsis dans le Flexible parent.
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: TextStyle(
          color: lisible
            ? const Color(0xFF1E7D32)
            : const Color(0xFFB3261E),
          fontSize: 12,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }

  /// Aperçu plein écran vivant : le texte se tape dessus, la
  /// photo choisie le remplit, l'audio s'y enregistre et s'y
  /// écoute. Publier est dans la barre d'outils, en haut.
  Widget _apercu() {
    return RepaintBoundary(
      key: _cleApercu,
      child: Container(
        width: double.infinity,
        height: double.infinity,
        color: _mode == 'texte' || _mode == 'verset' ? _couleurFond : _nuit,
        child: switch (_mode) {
          'texte' => _apercuTexte(),
          'audio' => _enregistrement
              ? _apercuEnregistrement()
              : _audio != null
                  ? _apercuAudio()
                  : _apercuAudioVide(),
          'verset' => _apercuVerset(),
          _ => _apercuMedia(),
        },
      ),
    );
  }

  /// Segment Verset : le verset en grand sur le fond, avec sa
  /// référence, comme dans la maquette. L'aperçu est tactile :
  /// toucher le verset joint ouvre la feuille pour le modifier,
  /// c'est la seule entrée en mode Verset.
  Widget _apercuVerset() {
    final couleurTexte = texteLisibleSur(_couleurFond);
    if (_versetTexte == null) {
      return Center(
        child: OutlinedButton.icon(
          onPressed: _modifierVerset,
          icon: const Icon(Icons.menu_book_outlined, color: Colors.white),
          label: Text(
            tr('Ajouter un verset'),
            style: const TextStyle(color: Colors.white),
          ),
          style: OutlinedButton.styleFrom(
            side: const BorderSide(color: Colors.white54),
          ),
        ),
      );
    }
    return GestureDetector(
      onTap: _modifierVerset,
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              '« ${_versetTexte!.trim()} »',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: couleurTexte,
                fontSize: taillesStoryTexte[_tailleIndex],
                fontWeight: FontWeight.w700,
                fontFamily: policesStoryTexte[_policeIndex].famille,
                fontStyle: policesStoryTexte[_policeIndex].style,
              ),
            ),
            if (_versetReference != null) ...[
              const SizedBox(height: 12),
              Text(
                _versetReference!.trim(),
                textAlign: TextAlign.center,
                style: const TextStyle(
                  color: _or,
                  fontSize: 16,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }

  /// Segment Audio, avant l'enregistrement : le micro attend.
  Widget _apercuAudioVide() {
    return const Padding(
      padding: EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(Icons.mic_outlined, color: _or, size: 48),
          SizedBox(height: 16),
          Text(
            'Touche le micro pour enregistrer.',
            textAlign: TextAlign.center,
            style: TextStyle(color: Colors.white, fontSize: 15),
          ),
        ],
      ),
    );
  }

  Widget _apercuTexte() {
    final couleurTexte = texteLisibleSur(_couleurFond);
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          Expanded(
            child: TextField(
              controller: _texteControleur,
              expands: true,
              maxLines: null,
              maxLength: 140,
              textAlign: TextAlign.center,
              textAlignVertical: TextAlignVertical.center,
              style: TextStyle(
                color: couleurTexte,
                fontSize: taillesStoryTexte[_tailleIndex],
                fontWeight: FontWeight.w700,
                fontFamily: policesStoryTexte[_policeIndex].famille,
                fontStyle: policesStoryTexte[_policeIndex].style,
              ),
              decoration: InputDecoration(
                hintText: tr('Écris ta story'),
                hintStyle: TextStyle(
                  color: couleurTexte.withValues(alpha: 0.6),
                  fontSize: taillesStoryTexte[_tailleIndex],
                  fontWeight: FontWeight.w700,
                ),
                border: InputBorder.none,
                counterText: '',
              ),
              onChanged: (_) => setState(() {}),
            ),
          ),
          if (_versetTexte != null) ...[
            const SizedBox(height: 16),
            _blocVersetApercu(couleurTexte),
          ],
        ],
      ),
    );
  }

  /// Verset posé sur l'aperçu, texte et référence.
  Widget _blocVersetApercu(Color couleurTexte) {
    return Column(
      children: [
        Text(
          '« ${_versetTexte!.trim()} »',
          textAlign: TextAlign.center,
          style: TextStyle(
            color: couleurTexte,
            fontSize: 15,
            fontStyle: FontStyle.italic,
            fontWeight: FontWeight.w600,
          ),
        ),
        if (_versetReference != null) ...[
          const SizedBox(height: 4),
          Text(
            _versetReference!.trim(),
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: _or,
              fontSize: 13,
              fontWeight: FontWeight.w800,
            ),
          ),
        ],
      ],
    );
  }

  Widget _apercuMedia() {
    if (_apercuOctets != null) {
      return _apercuEstVideo ? _apercuVideo() : _apercuPhoto();
    }
    // État vide discret, sans texte répété : une icône
    // seulement, le choix se fait par le bouton en dessous.
    return const Center(
      child: Icon(Icons.photo_outlined, color: Colors.white24, size: 48),
    );
  }

  Widget _apercuPhoto() {
    final image = Image.memory(_apercuOctets!, fit: BoxFit.cover);
    return Stack(
      fit: StackFit.expand,
      children: [
        // Recadrage par pincement, maquette story : la photo se
        // zoome et se déplace sous les doigts, la zone visible
        // est celle qui part à la publication.
        InteractiveViewer(
          key: _clePhoto,
          transformationController: _controleurRecadrage,
          minScale: 1,
          maxScale: 4,
          child: SizedBox.expand(child: image),
        ),
        // Légende posée sur la photo, en bas : le reste de la
        // photo reste libre pour le pincement.
        Positioned(
          left: 24,
          right: 24,
          bottom: 96,
          child: TextField(
            controller: _legendeControleur,
            maxLines: 3,
            maxLength: 140,
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 22,
              fontWeight: FontWeight.w700,
              shadows: [Shadow(blurRadius: 6, color: Colors.black54)],
            ),
            decoration: InputDecoration(
              hintText: tr('Ajoute une légende'),
              hintStyle: TextStyle(
                color: Colors.white.withValues(alpha: 0.7),
                fontSize: 22,
                fontWeight: FontWeight.w700,
              ),
              border: InputBorder.none,
              counterText: '',
            ),
            onChanged: (_) => setState(() {}),
          ),
        ),
        if (_versetTexte != null)
          Positioned(
            left: 16,
            right: 16,
            bottom: 16,
            child: _blocVersetApercu(Colors.white),
          ),
      ],
    );
  }

  Widget _apercuVideo() {
    final controleur = _controleurVideo;
    return Stack(
      fit: StackFit.expand,
      children: [
        if (controleur != null && _videoPrete)
          Center(
            child: AspectRatio(
              aspectRatio: controleur.value.aspectRatio,
              child: VideoPlayer(controleur),
            ),
          )
        else
          const Center(
            child: Icon(Icons.play_circle_outlined, color: _or, size: 64),
          ),
        Center(
          child: IconButton(
            icon: Icon(
              controleur != null && _videoEnCours
                  ? Icons.pause_circle
                  : Icons.play_circle,
              size: 64,
            ),
            color: Colors.white,
            tooltip: tr('Lire la vidéo'),
            onPressed: _basculerVideo,
          ),
        ),
        Positioned(
          right: 12,
          bottom: 12,
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(4)),
            child: Text(
              _apercuNom ?? '',
              style: const TextStyle(color: Colors.white, fontSize: 12),
            ),
          ),
        ),
        if (_versetTexte != null)
          Positioned(
            left: 16,
            right: 16,
            bottom: 16,
            child: _blocVersetApercu(Colors.white),
          ),
      ],
    );
  }

  /// Audio enregistré : réécoute avant publication, comme un
  /// message vocal.
  Widget _apercuAudio() {
    final audio = _audio!;
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Icon(Icons.mic_outlined, color: _or, size: 48),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(12),
            ),
            child: LecteurAudio(
              chargerSource: () async => AudioSource.uri(
                Uri.dataFromBytes(audio.octets, mimeType: audio.mime),
              ),
              duree: Duration(milliseconds: audio.dureeMs),
              couleur: _nuit,
              couleurTexte: _grisTexte,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tr('Écoute avant de publier.'),
            style: TextStyle(color: Colors.white.withValues(alpha: 0.75), fontSize: 13),
          ),
          if (_versetTexte != null) ...[
            const SizedBox(height: 16),
            _blocVersetApercu(Colors.white),
          ],
        ],
      ),
    );
  }

  /// Enregistrement en cours : forme d'onde et durée, en direct.
  Widget _apercuEnregistrement() {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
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
                tr('Enregistrement'),
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w700,
                  fontSize: 15,
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            _dureeTexte(_dureeAudio),
            style: const TextStyle(
              color: Colors.white,
              fontSize: 40,
              fontWeight: FontWeight.w800,
              fontFeatures: [FontFeature.tabularFigures()],
            ),
          ),
          const SizedBox(height: 12),
          FormeOnde(
            niveaux: _niveauxDirect,
            couleur: _or,
            hauteur: 48,
          ),
          const SizedBox(height: 12),
          Text(
            tr('Parle, on t’écoute.'),
            style: TextStyle(color: Colors.white.withValues(alpha: 0.75), fontSize: 13),
          ),
        ],
      ),
    );
  }

  /// Commandes sous l'aperçu, par segment : tailles pour
  /// Texte et Verset, micro pour Audio, choix du média et aide
  /// au pincement pour Photo/Vidéo. Le verset se joint par une
  /// seule pastille « + Verset », dans les modes autres que
  /// Verset, où l'aperçu tactile est la seule entrée. Les
  /// pastilles de couleurs et de polices du bas sont remplacées
  /// par les deux boutons discrets de la barre du haut, Aa et
  /// pastille, révision 2.
  Widget _commandes() {
    if (_mode == 'texte' || _mode == 'verset') {
      return Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _rangee([
            _Puce(
              libelle: tr('Petit'),
              actif: _tailleIndex == 0,
              onTap: () => setState(() => _tailleIndex = 0),
            ),
            _Puce(
              libelle: tr('Moyen'),
              actif: _tailleIndex == 1,
              onTap: () => setState(() => _tailleIndex = 1),
            ),
            _Puce(
              libelle: tr('Grand'),
              actif: _tailleIndex == 2,
              onTap: () => setState(() => _tailleIndex = 2),
            ),
            if (_mode == 'texte') _puceVerset(),
          ]),
        ],
      );
    }
    if (_mode == 'audio') {
      return Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _rangee([
            OutlinedButton.icon(
              onPressed: _basculerEnregistrement,
              icon: Icon(
                _enregistrement
                    ? Icons.stop_circle_outlined
                    : Icons.mic_outlined,
              ),
              label: Text(
                _enregistrement
                    ? tr('Arrêter') + ' (${_dureeTexte(_dureeAudio)})'
                    : _audio == null
                        ? tr('Enregistrer un audio')
                        : tr('Réenregistrer'),
              ),
            ),
            if (_audio != null)
              TextButton.icon(
                onPressed: () => setState(() => _audio = null),
                icon: const Icon(Icons.delete_outlined),
                label: Text(tr('Retirer l’audio')),
              ),
            _puceVerset(),
          ]),
          const SizedBox(height: 8),
          Text(
            tr('Audio 60 s au plus.'),
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
          ),
        ],
      );
    }
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _rangee([
          if (_apercuOctets == null && _audio == null)
            OutlinedButton.icon(
              onPressed: _choisirFichier,
              icon: const Icon(Icons.photo_library_outlined),
              label: Text(tr('Choisir dans la galerie')),
            ),
          if (_apercuOctets != null)
            TextButton.icon(
              onPressed: _retirerMedia,
              icon: const Icon(Icons.refresh_outlined),
              label: Text(tr('Changer')),
            ),
          _puceVerset(),
        ]),
        if (_photoChoisie) ...[
          const SizedBox(height: 8),
          Text(
            tr('Pince la photo pour recadrer.'),
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
          ),
        ],
        // Limites valables partout, téléphone comme web.
        const SizedBox(height: 8),
        Text(
          tr('Photo 5 Mo au plus, vidéo 25 Mo et 60 s au plus.'),
          style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
        ),
      ],
    );
  }

  /// Pastille unique vers le verset, hors mode Verset : « + Verset »
  /// quand aucun verset n'est joint, « Verset : <référence> » sinon.
  Widget _puceVerset() {
    return _Puce(
      libelle: _versetReference == null
          ? tr('+ Verset')
          : '${tr('Verset :')} ${_versetReference!}',
      actif: _versetTexte != null,
      onTap: _modifierVerset,
    );
  }

  Widget _rangee(List<Widget> enfants) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          for (var i = 0; i < enfants.length; i++) ...[
            if (i > 0) const SizedBox(width: 8),
            enfants[i],
          ],
        ],
      ),
    );
  }

  String _dureeTexte(Duration duree) {
    final minutes = duree.inMinutes;
    final secondes = duree.inSeconds % 60;
    return '$minutes:${secondes.toString().padLeft(2, '0')}';
  }
}

class _BoutonRondStory extends StatelessWidget {
  const _BoutonRondStory({
    required this.onTap,
    required this.actif,
    required this.child,
  });

  final VoidCallback onTap;
  final bool actif;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      customBorder: const CircleBorder(),
      child: Container(
        width: 36,
        height: 36,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: Colors.white.withValues(alpha: actif ? 0.3 : 0.15),
          border: Border.all(
            color: actif ? _or : Colors.white54,
            width: actif ? 2 : 1,
          ),
        ),
        child: Center(child: child),
      ),
    );
  }
}

class _Puce extends StatelessWidget {
  const _Puce({
    required this.libelle,
    required this.actif,
    required this.onTap,
    this.point,
  });

  final String libelle;
  final bool actif;
  final VoidCallback onTap;
  final Color? point;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(20),
          color: actif ? _or.withValues(alpha: 0.2) : Colors.white,
          border: Border.all(color: actif ? _or : const Color(0xFFE4E7EF), width: actif ? 2 : 1),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (point != null) ...[
              Container(
                width: 14,
                height: 14,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: point,
                  border: Border.all(color: const Color(0xFFE4E7EF)),
                ),
              ),
              const SizedBox(width: 6),
            ],
            Text(
              libelle,
              style: TextStyle(
                color: actif ? _nuit : _grisTexte,
                fontWeight: FontWeight.w700,
                fontSize: 13,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SegmentStory extends StatelessWidget {
  const _SegmentStory(
      {required this.icone,
      required this.libelle,
      required this.actif,
      required this.onTap});

  final IconData icone;
  final String libelle;
  final bool actif;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          height: 64,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            color: actif ? _or.withValues(alpha: 0.15) : Colors.white,
            border: Border.all(
                color: actif ? _or : const Color(0xFFE4E7EF),
                width: actif ? 2 : 1),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(icone, color: actif ? _nuit : _grisTexte, size: 22),
              const SizedBox(height: 2),
              Text(
                libelle,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  color: actif ? _nuit : _grisTexte,
                  fontWeight: FontWeight.w700,
                  fontSize: 11,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
