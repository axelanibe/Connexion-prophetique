// Page « Créer une story », 17 nov. 2026, correctif tiroir et
// création directe : toucher Publier ouvre cette page plein écran,
// sans la feuille Photo et Vidéo. Deux modes, correction de suivi
// 27 nov. 2026 : Photo ou vidéo, et Texte. Plus un audio à
// enregistrer, 60 s au plus, écoutable comme un message vocal.
// Sur téléphone, grille des photos et vidéos récentes de
// l'appareil ; sur le web, sélecteur de fichiers. Aperçu avant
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
import 'dart:ui' as ui;

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:image/image.dart' as img;
import 'package:image_picker/image_picker.dart';
import 'package:just_audio/just_audio.dart';
import 'package:video_player/video_player.dart';

import 'api.dart';
import 'galerie_story.dart';
import 'i18n.dart';
import 'magnetophone.dart';
import 'nouveau/palette.dart';

// Palette nouvelle, salve 28 nov. 2026 : l'ancienne palette
// est remplacée par celle de la maquette, bleu nuit 0B1F3A
// et or D4A72C, partout dans ce fichier.
const _nuit = PaletteNouvelle.bleuNuit;
const _or = PaletteNouvelle.or;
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

/// Fond proposé pour une story en texte, avec son nom, comme
/// dans la maquette. Le nom se lit, la couleur se voit.
class FondStoryTexte {
  const FondStoryTexte(this.nom, this.couleur);
  final String nom;
  final Color couleur;
}

const fondsStoryTexte = <FondStoryTexte>[
  FondStoryTexte('Bleu nuit', PaletteNouvelle.bleuNuit),
  FondStoryTexte('Bordeaux', Color(0xFF5B2333)),
  FondStoryTexte('Forêt', Color(0xFF1E5631)),
  FondStoryTexte('Bronze', Color(0xFFB47B17)),
  FondStoryTexte('Prune', Color(0xFF3B2E5A)),
  FondStoryTexte('Noir', Color(0xFF101418)),
];

/// Police du texte posé sur le fond, celles de l'application.
class PoliceStoryTexte {
  const PoliceStoryTexte(this.nom, this.famille);
  final String nom;
  final String famille;
}

const policesStoryTexte = <PoliceStoryTexte>[
  PoliceStoryTexte('Sans', 'Public Sans'),
  PoliceStoryTexte('Serif', 'Lora'),
  PoliceStoryTexte('Titre', 'Cinzel'),
];

/// Tailles du texte posé sur le fond : petit, moyen, grand.
const taillesStoryTexte = <double>[18, 24, 32];

/// Recadrage proposé pour une photo, ratio largeur sur hauteur.
/// Null garde le format d'origine.
class RecadrageStory {
  const RecadrageStory(this.nom, this.ratio);
  final String nom;
  final double? ratio;
}

const recadragesStory = <RecadrageStory>[
  RecadrageStory('Original', null),
  RecadrageStory('Carré', 1),
  RecadrageStory('Portrait', 4 / 5),
  RecadrageStory('Écran', 9 / 16),
];

class CreationStoryPage extends StatefulWidget {
  const CreationStoryPage(
      {super.key,
      required this.client,
      this.chargeur,
      this.surWeb,
      this.enregistreur});

  final ApiClient client;

  /// Chargeur de galerie injecté pour les tests, celui de la
  /// plateforme sinon.
  final ChargeurGalerie? chargeur;

  /// Sur le web, injecté pour les tests, kIsWeb sinon.
  final bool? surWeb;

  /// Enregistreur audio injecté pour les tests, celui de la
  /// plateforme sinon.
  final EnregistreurAudio? enregistreur;

  @override
  State<CreationStoryPage> createState() => _CreationStoryPageState();
}

class _CreationStoryPageState extends State<CreationStoryPage> {
  String _mode = 'media';
  final _texteControleur = TextEditingController();
  final _legendeControleur = TextEditingController();
  int _fondIndex = 0;
  int _policeIndex = 0;
  int _tailleIndex = 1;
  final _cleApercu = GlobalKey();
  List<ElementGalerie> _elements = [];
  bool _galerieChargee = false;
  bool _galerieAutorisee = true;
  ElementGalerie? _selectionne;
  Uint8List? _apercuOctets;
  String? _apercuNom;
  String? _apercuChemin;
  bool _apercuEstVideo = false;
  int _recadrageIndex = 0;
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

  bool get _surWeb => widget.surWeb ?? kIsWeb;
  ChargeurGalerie get _chargeur => widget.chargeur ?? creerChargeurGalerie();

  bool get _mediaChoisi =>
      _selectionne != null || _apercuOctets != null || _audio != null;
  bool get _photoChoisie =>
      _mediaChoisi && _audio == null && !_apercuEstVideo;
  double? get _ratioRecadrage =>
      _photoChoisie ? recadragesStory[_recadrageIndex].ratio : null;

  @override
  void initState() {
    super.initState();
    if (!_surWeb) _chargerGalerie();
  }

  @override
  void dispose() {
    _chronoAudio?.cancel();
    _abonnementNiveaux?.cancel();
    _libererVideo();
    _enregistreur?.liberer();
    _texteControleur.dispose();
    _legendeControleur.dispose();
    super.dispose();
  }

  Future<void> _chargerGalerie() async {
    final resultat = await _chargeur.charger();
    if (!mounted) return;
    setState(() {
      _elements = resultat.elements;
      _galerieAutorisee = resultat.autorisee;
      _galerieChargee = true;
    });
  }

  void _changerMode(String mode) {
    if (_mode == mode) return;
    setState(() {
      _mode = mode;
      _selectionne = null;
      _apercuOctets = null;
      _apercuNom = null;
      _apercuChemin = null;
      _apercuEstVideo = false;
      _recadrageIndex = 0;
      _legendeControleur.clear();
      _audio = null;
    });
    _libererVideo();
  }

  /// Retour à la galerie, ou à l'état vide sur le web.
  void _retirerMedia() {
    _libererVideo();
    setState(() {
      _selectionne = null;
      _apercuOctets = null;
      _apercuNom = null;
      _apercuChemin = null;
      _apercuEstVideo = false;
      _recadrageIndex = 0;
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
      final octets =
          _apercuOctets ?? await _selectionne?.chargerOctets();
      if (octets == null || octets.isEmpty) {
        _erreur(tr('Impossible de lire cette vidéo.'));
        return;
      }
      uri = Uri.dataFromBytes(
        octets,
        mimeType: _mimeVideo(_apercuNom ?? _selectionne?.nom ?? 'video.mp4'),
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
        _libererVideo();
        setState(() {
          _apercuOctets = octets;
          _apercuNom = fichier.name;
          _apercuChemin = null;
          _apercuEstVideo =
              ['mp4', 'mov', 'webm'].contains(extension);
          _recadrageIndex = 0;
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
      setState(() {
        _apercuOctets = octets;
        _apercuNom = fichier.name;
        _apercuChemin = fichier.path;
        _apercuEstVideo = false;
        _audio = null;
      });
    } catch (_) {
      if (mounted) _erreur(tr('Impossible de choisir le fichier.'));
    }
  }

  Future<void> _choisirElement(ElementGalerie element) async {
    _libererVideo();
    if (element.estVideo) {
      setState(() {
        _selectionne = element;
        _apercuOctets = null;
        _apercuNom = element.nom;
        _apercuChemin = null;
        _apercuEstVideo = true;
        _audio = null;
      });
      return;
    }
    final octets = await element.chargerOctets();
    if (octets == null || !mounted) return;
    setState(() {
      _selectionne = element;
      _apercuOctets = octets;
      _apercuNom = element.nom;
      _apercuChemin = null;
      _apercuEstVideo = false;
      _recadrageIndex = 0;
      _legendeControleur.clear();
      _audio = null;
    });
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
      _selectionne = null;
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
    if (_audio != null) return true;
    if (_surWeb) return _apercuOctets != null;
    return _selectionne != null;
  }

  void _erreur(String message) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
  }

  Future<void> _modifierVerset() async {
    final texteControleur = TextEditingController(text: _versetTexte ?? '');
    final referenceControleur =
        TextEditingController(text: _versetReference ?? '');
    final choix = await showDialog<String>(
      context: context,
      builder: (c) => AlertDialog(
        title: Text(tr('Verset de la story')),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: texteControleur,
              maxLines: 3,
              maxLength: 500,
              decoration: InputDecoration(
                labelText: tr('Texte du verset'),
                border: const OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: referenceControleur,
              maxLength: 80,
              decoration: InputDecoration(
                labelText: tr('Référence'),
                hintText: tr('Exemple : Psaume 23, 1'),
                border: const OutlineInputBorder(),
              ),
            ),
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
      ),
    );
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
      _versetReference = reference.isEmpty ? null : reference;
    });
  }

  Future<void> _publier() async {
    if (!_peutPublier || _publicationEnCours) return;
    // Le clavier se ferme avant la capture, sinon le curseur
    // du champ resterait dans l'image publiée.
    FocusScope.of(context).unfocus();
    await Future<void>.delayed(const Duration(milliseconds: 100));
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
      } else if (_audio != null) {
        final audio = _audio!;
        if (audio.octets.length > _tailleMaxAudio) throw Exception('trop lourd');
        await widget.client.publierStory(
          bytes: audio.octets,
          filename: 'story-audio.${extensionDepuisMime(audio.mime)}',
          type: 'audio',
          versetTexte: versetTexte,
          versetReference: versetReference,
        );
      } else if (_surWeb) {
        final octets = await _octetsMediaWeb();
        final limite = _apercuEstVideo ? _tailleMaxVideo : _tailleMaxPhoto;
        if (octets.length > limite) throw Exception('trop lourd');
        await widget.client.publierStory(
          bytes: octets,
          filename: _apercuNom ?? 'story',
          type: _apercuEstVideo ? 'video' : 'photo',
          versetTexte: versetTexte,
          versetReference: versetReference,
        );
      } else {
        final element = _selectionne!;
        if (element.estVideo && element.duree > _dureeMaxVideo) {
          throw Exception('trop lourd');
        }
        final octetsBruts = await element.chargerOctets();
        if (octetsBruts == null) throw Exception('lecture');
        final Uint8List octets;
        if (element.estVideo) {
          octets = octetsBruts;
        } else if (_legendeControleur.text.trim().isNotEmpty) {
          final capture = await _capturerApercu();
          if (capture == null) throw Exception('capture');
          octets = await _encoderJpeg(capture);
        } else if (_ratioRecadrage != null) {
          octets = recadrerPhotoStory(octetsBruts, _ratioRecadrage!);
        } else {
          octets = await compresserPhotoStory(octetsBruts);
        }
        final limite = element.estVideo ? _tailleMaxVideo : _tailleMaxPhoto;
        if (octets.length > limite) throw Exception('trop lourd');
        await widget.client.publierStory(
          bytes: octets,
          filename: element.nom,
          type: element.estVideo ? 'video' : 'photo',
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

  /// Octets du média sur le web : légende posée sur la photo,
  /// donc capture de l'aperçu encodée en JPEG, sinon photo
  /// recadrée ou telle quelle, vidéo telle quelle.
  Future<Uint8List> _octetsMediaWeb() async {
    final octets = _apercuOctets!;
    if (_apercuEstVideo) return octets;
    if (_legendeControleur.text.trim().isNotEmpty) {
      final capture = await _capturerApercu();
      if (capture == null) throw Exception('capture');
      return _encoderJpeg(capture);
    }
    if (_ratioRecadrage != null) {
      return recadrerPhotoStory(octets, _ratioRecadrage!);
    }
    return octets;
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
        backgroundColor: _nuit,
        foregroundColor: Colors.white,
        title: Text(tr('Créer une story')),
        leading: IconButton(
          icon: const Icon(Icons.close),
          onPressed: () => Navigator.of(context).pop(),
        ),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
            child: Row(
              children: [
                _CarteMode(icone: Icons.perm_media_outlined, libelle: tr('Photo ou vidéo'), actif: _mode == 'media', onTap: () => _changerMode('media')),
                const SizedBox(width: 12),
                _CarteMode(icone: Icons.text_fields_outlined, libelle: tr('Texte'), actif: _mode == 'texte', onTap: () => _changerMode('texte')),
              ],
            ),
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
      bottomNavigationBar: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              SizedBox(
                width: double.infinity,
                height: 48,
                child: ElevatedButton(
                  onPressed: _peutPublier ? _publier : null,
                  style: ElevatedButton.styleFrom(backgroundColor: _or, foregroundColor: _nuit),
                  child: _publicationEnCours
                      ? const SizedBox(width: 22, height: 22, child: CircularProgressIndicator(color: _nuit, strokeWidth: 2.5))
                      : Text(tr('Publier la story'), style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 16)),
                ),
              ),
              if (!_peutPublier)
                Padding(
                  padding: const EdgeInsets.only(top: 8),
                  child: Text(
                    _mode == 'texte'
                        ? tr('Écris un texte pour publier.')
                        : tr('Choisis une photo, une vidéo ou un audio pour publier.'),
                    style: const TextStyle(color: _grisTexte, fontSize: 12),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }

  /// Aperçu plein écran vivant : le texte se tape dessus, la
  /// photo choisie le remplit, l'audio s'y enregistre et s'y
  /// écoute. Publier reste visible en bas, sans faire défiler.
  Widget _apercu() {
    return RepaintBoundary(
      key: _cleApercu,
      child: Container(
        width: double.infinity,
        height: double.infinity,
        color: _mode == 'texte' ? fondsStoryTexte[_fondIndex].couleur : _nuit,
        child: _mode == 'texte' ? _apercuTexte() : _apercuMedia(),
      ),
    );
  }

  Widget _apercuTexte() {
    final fond = fondsStoryTexte[_fondIndex];
    final couleurTexte = fond.couleur.computeLuminance() > 0.5 ? _nuit : Colors.white;
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        children: [
          Expanded(
            child: TextField(
              controller: _texteControleur,
              expands: true,
              maxLines: null,
              maxLength: 280,
              textAlign: TextAlign.center,
              textAlignVertical: TextAlignVertical.center,
              style: TextStyle(
                color: couleurTexte,
                fontSize: taillesStoryTexte[_tailleIndex],
                fontWeight: FontWeight.w700,
                fontFamily: policesStoryTexte[_policeIndex].famille,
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
    if (_audio != null) return _apercuAudio();
    if (_enregistrement) return _apercuEnregistrement();
    if (_selectionne != null || _apercuOctets != null) {
      return _apercuEstVideo ? _apercuVideo() : _apercuPhoto();
    }
    if (_surWeb) {
      // État vide discret, sans texte répété : une icône
      // seulement, le choix se fait par le bouton en dessous.
      return const Center(
        child: Icon(Icons.photo_outlined, color: Colors.white24, size: 48),
      );
    }
    if (!_galerieChargee) {
      return const Center(child: CircularProgressIndicator(color: _or));
    }
    if (!_galerieAutorisee) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                tr('Autorise l’accès aux photos pour afficher ta galerie.'),
                textAlign: TextAlign.center,
                style: const TextStyle(color: Colors.white, fontSize: 15),
              ),
              const SizedBox(height: 12),
              OutlinedButton(
                onPressed: () {
                  setState(() => _galerieChargee = false);
                  _chargerGalerie();
                },
                style: OutlinedButton.styleFrom(foregroundColor: Colors.white),
                child: Text(tr('Réessayer')),
              ),
            ],
          ),
        ),
      );
    }
    if (_elements.isEmpty) {
      return Center(
        child: Text(
          tr('Aucune photo ou vidéo.'),
          style: const TextStyle(color: Colors.white, fontSize: 15),
        ),
      );
    }
    return GridView.builder(
      padding: EdgeInsets.zero,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 3, mainAxisSpacing: 4, crossAxisSpacing: 4),
      itemCount: _elements.length,
      itemBuilder: (context, index) {
        final element = _elements[index];
        final actif = _selectionne == element;
        return GestureDetector(
          onTap: () => _choisirElement(element),
          child: Container(
            decoration: BoxDecoration(
              border: Border.all(color: actif ? _or : Colors.transparent, width: 3),
            ),
            child: Stack(
              fit: StackFit.expand,
              children: [
                Image.memory(element.vignette, fit: BoxFit.cover),
                if (element.estVideo)
                  const Align(
                    alignment: Alignment.bottomRight,
                    child: Padding(
                      padding: EdgeInsets.all(4),
                      child: Icon(Icons.play_circle_fill, color: Colors.white, size: 20),
                    ),
                  ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _apercuPhoto() {
    final ratio = _ratioRecadrage;
    final image = Image.memory(_apercuOctets!, fit: BoxFit.cover);
    return Stack(
      fit: StackFit.expand,
      children: [
        if (ratio == null)
          SizedBox.expand(child: image)
        else
          Center(child: AspectRatio(aspectRatio: ratio, child: image)),
        // Légende posée sur la photo, comme le texte sur le fond.
        Positioned.fill(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: TextField(
              controller: _legendeControleur,
              expands: true,
              maxLines: null,
              maxLength: 140,
              textAlign: TextAlign.center,
              textAlignVertical: TextAlignVertical.center,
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
    final duree = _selectionne?.duree;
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
        else if (_selectionne != null)
          Image.memory(_selectionne!.vignette, fit: BoxFit.cover)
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
              duree != null && duree > Duration.zero
                  ? _dureeTexte(duree)
                  : (_apercuNom ?? ''),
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

  /// Commandes sous l'aperçu, en rangées défilantes : rien ne
  /// déborde, Publier reste visible en bas.
  Widget _commandes() {
    if (_mode == 'texte') {
      return Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _rangee([
            for (var i = 0; i < fondsStoryTexte.length; i++)
              _Puce(
                libelle: fondsStoryTexte[i].nom,
                point: fondsStoryTexte[i].couleur,
                actif: _fondIndex == i,
                onTap: () => setState(() => _fondIndex = i),
              ),
          ]),
          const SizedBox(height: 8),
          _rangee([
            for (var i = 0; i < policesStoryTexte.length; i++)
              _Puce(
                libelle: policesStoryTexte[i].nom,
                actif: _policeIndex == i,
                onTap: () => setState(() => _policeIndex = i),
              ),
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
            _Puce(
              libelle: _versetTexte == null
                  ? tr('Ajouter un verset')
                  : tr('Modifier le verset'),
              actif: _versetTexte != null,
              onTap: _modifierVerset,
            ),
          ]),
        ],
      );
    }
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _rangee([
          OutlinedButton.icon(
            onPressed: _basculerEnregistrement,
            icon: Icon(
              _enregistrement ? Icons.stop_circle_outlined : Icons.mic_outlined,
            ),
            label: Text(
              _enregistrement
                  ? tr('Arrêter (${_dureeTexte(_dureeAudio)})')
                  : tr('Enregistrer un audio'),
            ),
          ),
          if (_surWeb && _apercuOctets == null && _audio == null)
            OutlinedButton.icon(
              onPressed: _choisirFichier,
              icon: const Icon(Icons.photo_library_outlined),
              label: Text(tr('Choisir dans la galerie')),
            ),
          if (_audio != null)
            TextButton.icon(
              onPressed: () => setState(() => _audio = null),
              icon: const Icon(Icons.delete_outlined),
              label: Text(tr('Retirer l’audio')),
            ),
          if (_selectionne != null || _apercuOctets != null)
            TextButton.icon(
              onPressed: _retirerMedia,
              icon: const Icon(Icons.refresh_outlined),
              label: Text(tr('Changer')),
            ),
          _Puce(
            libelle: _versetTexte == null
                ? tr('Ajouter un verset')
                : tr('Modifier le verset'),
            actif: _versetTexte != null,
            onTap: _modifierVerset,
          ),
        ]),
        if (_photoChoisie) ...[
          const SizedBox(height: 8),
          _rangee([
            for (var i = 0; i < recadragesStory.length; i++)
              _Puce(
                libelle: recadragesStory[i].nom,
                actif: _recadrageIndex == i,
                onTap: () => setState(() => _recadrageIndex = i),
              ),
          ]),
        ],
        if (_surWeb) ...[
          const SizedBox(height: 8),
          Text(
            tr('Photo 5 Mo au plus, vidéo 25 Mo et 60 s au plus.'),
            style: const TextStyle(color: _grisTexte, fontSize: 12),
          ),
        ],
      ],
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

class _CarteMode extends StatelessWidget {
  const _CarteMode({required this.icone, required this.libelle, required this.actif, required this.onTap});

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
          height: 76,
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            color: actif ? _or.withValues(alpha: 0.15) : Colors.white,
            border: Border.all(color: actif ? _or : const Color(0xFFE4E7EF), width: actif ? 2 : 1),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(icone, color: actif ? _nuit : _grisTexte, size: 26),
              const SizedBox(height: 4),
              Text(libelle, style: TextStyle(color: actif ? _nuit : _grisTexte, fontWeight: FontWeight.w700)),
            ],
          ),
        ),
      ),
    );
  }
}
