// Audio de la Bible, 6 déc. 2026.
// 66 livres : audio professionnel WordProject, Louis Segond 1910
// en français, King James en anglais, lecture en direct chapitre
// par chapitre, avec enchaînement automatique du chapitre suivant.
// Téléchargement par chapitre pour écouter hors ligne. Hors ligne
// et sans chapitre téléchargé, la voix du téléphone lit le texte.
// Hénoch : pas d'audio professionnel, voix du téléphone seulement.
//
// Adresses vérifiées le 6 déc. 2026, HTTP 200, audio/mpeg :
// français, Genèse 1 et Apocalypse 22 ; anglais, Genèse 1.
// L'application lit en direct, sans tout télécharger : 1 189
// chapitres feraient plusieurs gigas. Un chapitre téléchargé se
// joue depuis le fichier local, sur téléphone comme sur le web
// (IndexedDB), par le stockage déjà utilisé pour Parole vivante.
import 'dart:async';
import 'dart:typed_data';

import 'package:connectivity_plus/connectivity_plus.dart';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;

import '../audio.dart';
import 'stockage_audio.dart';
import 'stockage_audio_types.dart';

/// Adresse du chapitre en audio professionnel WordProject.
/// Français (Louis Segond 1910) : langue 7. Anglais (King James) :
/// langue 1. Livre 0 à 65, chapitre 1 et plus. Null hors de ces
/// bornes.
String? wordProjectAudioUrl(String lang, int livre, int chapitre) {
  final langue = lang == 'fr' ? 7 : lang == 'en' ? 1 : null;
  if (langue == null || livre < 0 || livre > 65 || chapitre < 1) {
    return null;
  }
  return 'https://www.wordproaudio.net/bibles/app/audio/'
      '$langue/${livre + 1}/$chapitre.mp3';
}

/// Identifiant de stockage d'un chapitre téléchargé, par langue,
/// livre et chapitre. Même magasin que Parole vivante, identifiant
/// distinct, préfixe bible.
String idChapitreAudio(String lang, int livre, int chapitre) =>
    'bible_${lang}_${livre}_$chapitre';

/// Téléchargements audio de la Bible, un fichier par chapitre.
/// Le téléchargement se fait depuis l'adresse WordProject et ne
/// part jamais vers le serveur de la structure.
class TelechargementsAudioBible {
  TelechargementsAudioBible({StockageAudioLocal? stockage})
      : _stockage = stockage ?? creerStockageAudio();
  final StockageAudioLocal _stockage;

  Future<bool> estTelecharge(
      String lang, int livre, int chapitre) async {
    try {
      final octets = await _stockage.lire(
          idChapitreAudio(lang, livre, chapitre), 'mp3');
      return octets != null && octets.isNotEmpty;
    } catch (_) {
      return false;
    }
  }

  /// Télécharge le chapitre. Faux quand l'adresse est inconnue,
  /// quand le réseau est absent ou quand le fichier ne vient pas.
  Future<bool> telecharger(
      String lang, int livre, int chapitre) async {
    final url = wordProjectAudioUrl(lang, livre, chapitre);
    if (url == null) return false;
    try {
      final reponse = await http.get(Uri.parse(url));
      if (reponse.statusCode != 200 || reponse.bodyBytes.isEmpty) {
        return false;
      }
      await _stockage.ecrire(
          idChapitreAudio(lang, livre, chapitre),
          'mp3',
          Uint8List.fromList(reponse.bodyBytes));
      return true;
    } catch (_) {
      return false;
    }
  }

  Future<void> supprimer(
      String lang, int livre, int chapitre) async {
    try {
      await _stockage.supprimer(
          idChapitreAudio(lang, livre, chapitre), 'mp3');
    } catch (_) {}
  }

  /// Chemin local du chapitre téléchargé, sur téléphone
  /// seulement, null sur le web où la lecture passe par une
  /// adresse blob.
  Future<String?> cheminLocal(
      String lang, int livre, int chapitre) async {
    try {
      return await _stockage.cheminLocal(
          idChapitreAudio(lang, livre, chapitre), 'mp3');
    } catch (_) {
      return null;
    }
  }

  /// Adresse blob du chapitre téléchargé, sur le web seulement,
  /// null sur téléphone où la lecture passe par le chemin.
  Future<String?> urlBlob(
      String lang, int livre, int chapitre) async {
    try {
      return await _stockage.urlBlob(
          idChapitreAudio(lang, livre, chapitre), 'mp3', 'audio/mpeg');
    } catch (_) {
      return null;
    }
  }
}

/// Verset estimé dans le chapitre depuis la progression de
/// l'audio professionnel : 0 sans durée ni total, sinon le
/// verset proportionnel, borné entre 1 et total. Estimé
/// seulement, jamais exact, le mp3 n'a pas d'horodatage
/// par verset.
int versetEstimeAudio(Duration position, Duration duree, int total) {
  if (total <= 0) return 0;
  if (duree.inMicroseconds <= 0) return 0;
  final estime =
      (position.inMicroseconds / duree.inMicroseconds * total).floor() + 1;
  return estime.clamp(1, total);
}

/// Durée estimée d'un verset en audio professionnel, 8 secondes,
/// calibrée le 7 déc. 2026 sur trois chapitres français mesurés
/// (Genèse 1 : 11,25 s par verset, Psaume 23 : 6,93 s,
/// Jean 3 : 7,51 s). Sert quand la durée du flux est inconnue
/// en direct, le suivi reste étiqueté estimé.
const int kSecondesParVersetAudioPro = 8;

/// Durée estimée d'un chapitre en audio professionnel depuis son
/// nombre de versets, quand le lecteur ne connaît pas la durée
/// du flux en direct.
Duration dureeEstimeeAudio(int totalVersets) =>
    Duration(seconds: totalVersets * kSecondesParVersetAudioPro);

/// Lecteur du chapitre en audio professionnel : fichier
/// téléchargé d'abord, sinon lecture en direct quand le réseau
/// est là. Renvoie false quand rien ne peut jouer, pour que
/// l'appelant passe à la voix du téléphone. Un seul audio à la
/// fois : la synthèse vocale s'arrête quand ce lecteur démarre.
class LecteurChapitreBible {
  LecteurChapitreBible(
      {AudioPlayer? lecteur,
      TelechargementsAudioBible? telechargements})
      : _lecteur = lecteur ?? AudioPlayer(),
        _telechargements =
            telechargements ?? TelechargementsAudioBible();
  final AudioPlayer _lecteur;
  final TelechargementsAudioBible _telechargements;
  StreamSubscription<PlayerState>? _finSub;
  StreamSubscription<Duration?>? _dureeSub;
  StreamSubscription<Duration>? _tamponSub;
  // Minuteur local du suivi du verset estimé, 8 déc. 2026 :
  // positionStream ne démarre jamais sans durée connue, le
  // flux MP3 en direct n'a pas d'en-tête Xing, donc le verset
  // estimé restait à 0 et l'indicateur absent. Le minuteur
  // avance le verset depuis la position du lecteur, ou depuis
  // le temps écoulé quand la position ne bouge pas, avec la
  // durée effective, réelle ou estimée, 8 s par verset.
  Timer? _minuteurProgression;
  DateTime? _debutLecture;
  Duration _positionDepart = Duration.zero;
  // Garde anti double tir, 6 déc. 2026 : le flux d'état peut
  // émettre completed deux fois pour un même chapitre, sans
  // elle onTermine repartirait le chapitre suivant depuis
  // le début, boucle du verset 1.
  bool _termineTire = false;
  bool _enCours = false;
  bool get enCours => _enCours;
  // Suivi du tampon, 7 déc. 2026 : durée connue dès qu'elle
  // arrive, sinon durée estimée depuis le nombre de versets.
  // Le tampon épuisé, position figée alors que la lecture
  // tourne, tire onTamponEpuise une seule fois pour que
  // l'appelant bascule en voix du téléphone.
  Duration? _dureeConnue;
  Duration _tampon = Duration.zero;
  Timer? _vigilanceTampon;
  Duration _dernierePosition = Duration.zero;
  DateTime? _dernierAvancement;
  bool _tamponEpuiseTire = false;

  /// Durée effective du chapitre en cours : durée réelle dès
  /// qu'elle est connue, sinon durée estimée depuis le nombre
  /// de versets, sinon zéro.
  Duration _dureeEffective(int? totalVersets) {
    final connue = _dureeConnue ?? _lecteur.duration;
    if (connue != null && connue.inMicroseconds > 0) return connue;
    if (totalVersets != null && totalVersets > 0) {
      return dureeEstimeeAudio(totalVersets);
    }
    return Duration.zero;
  }

  void _emettreTampon(
      void Function(Duration position, Duration tampon, Duration duree)?
          onTampon,
      int? totalVersets) {
    if (onTampon == null) return;
    onTampon(
        _lecteur.position, _tampon, _dureeEffective(totalVersets));
  }

  /// Minuteur du verset estimé : toutes les secondes, la
  /// position du lecteur ou le temps écoulé depuis le
  /// démarrage, avec la durée effective, réelle ou estimée.
  /// Remplace positionStream, muet sans durée connue.
  void _demarrerMinuteurProgression(
      void Function(Duration position, Duration duree)? onProgression,
      int? totalVersets) {
    _minuteurProgression?.cancel();
    if (onProgression == null) return;
    _debutLecture = DateTime.now();
    _positionDepart = _lecteur.position;
    _minuteurProgression = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!_enCours || !_lecteur.playing) return;
      final duree = _dureeEffective(totalVersets);
      if (duree <= Duration.zero) return;
      final lue = _lecteur.position;
      final ecoulee =
          DateTime.now().difference(_debutLecture ?? DateTime.now());
      final position =
          lue > _positionDepart ? lue : _positionDepart + ecoulee;
      onProgression(position, duree);
    });
  }

  /// Vigilance du tampon : la position ne bouge plus alors que
  /// la lecture tourne, le tampon est épuisé, connexion perdue.
  /// Seuil 10 secondes au démarrage, 6 secondes ensuite.
  void _demarrerVigilanceTampon(void Function()? onTamponEpuise) {
    _vigilanceTampon?.cancel();
    if (onTamponEpuise == null) return;
    _vigilanceTampon =
        Timer.periodic(const Duration(seconds: 2), (_) {
      if (!_enCours || _tamponEpuiseTire) return;
      if (!_lecteur.playing) return;
      final maintenant = DateTime.now();
      final position = _lecteur.position;
      if (position != _dernierePosition) {
        _dernierePosition = position;
        _dernierAvancement = maintenant;
        return;
      }
      final dernier = _dernierAvancement;
      if (dernier == null) return;
      final seuil = position == Duration.zero ? 10 : 6;
      if (maintenant.difference(dernier).inSeconds >= seuil) {
        _tamponEpuiseTire = true;
        onTamponEpuise();
      }
    });
  }

  Future<bool> jouer(String lang, int livre, int chapitre,
      {void Function()? onTermine,
      void Function(Duration position, Duration duree)? onProgression,
      void Function(Duration position, Duration tampon, Duration duree)?
          onTampon,
      void Function()? onTamponEpuise,
      int? totalVersets}) async {
    await arreter();
    _termineTire = false;
    _dureeConnue = null;
    _tampon = Duration.zero;
    _dernierePosition = Duration.zero;
    _dernierAvancement = DateTime.now();
    _tamponEpuiseTire = false;
    try {
      final chemin = await _telechargements.cheminLocal(
          lang, livre, chapitre);
      if (chemin != null) {
        await _lecteur.setFilePath(chemin);
      } else {
        final blob = await _telechargements.urlBlob(
            lang, livre, chapitre);
        if (blob != null) {
          await _lecteur.setUrl(blob);
        } else {
          final connectivite =
              await Connectivity().checkConnectivity();
          if (connectivite.contains(ConnectivityResult.none)) {
            return false;
          }
          final url = wordProjectAudioUrl(lang, livre, chapitre);
          if (url == null) return false;
          await playStreamingUrl(_lecteur, url);
        }
      }
      await _lecteur.play();
      _enCours = true;
      _demarrerMinuteurProgression(onProgression, totalVersets);
      if (onTampon != null) {
        _dureeSub = _lecteur.durationStream.listen((duree) {
          if (duree != null && duree.inMicroseconds > 0) {
            _dureeConnue = duree;
          }
          _emettreTampon(onTampon, totalVersets);
        });
        _tamponSub = _lecteur.bufferedPositionStream.listen((tampon) {
          _tampon = tampon;
          _emettreTampon(onTampon, totalVersets);
        });
      }
      _demarrerVigilanceTampon(onTamponEpuise);
      if (onTermine != null) {
        await _finSub?.cancel();
        _finSub = _lecteur.playerStateStream.listen((etat) {
          if (etat.processingState == ProcessingState.completed &&
              _enCours &&
              !_termineTire) {
            _termineTire = true;
            _enCours = false;
            onTermine();
          }
        });
      }
      return true;
    } catch (_) {
      _enCours = false;
      return false;
    }
  }

  Future<void> pause() async {
    if (!_enCours) return;
    try {
      await _lecteur.pause();
    } catch (_) {}
  }

  Future<void> reprendre() async {
    if (!_enCours) return;
    try {
      await _lecteur.play();
    } catch (_) {}
  }

  Future<void> arreter() async {
    _enCours = false;
    _vigilanceTampon?.cancel();
    _vigilanceTampon = null;
    _minuteurProgression?.cancel();
    _minuteurProgression = null;
    _debutLecture = null;
    await _finSub?.cancel();
    _finSub = null;
    await _dureeSub?.cancel();
    _dureeSub = null;
    await _tamponSub?.cancel();
    _tamponSub = null;
    try {
      await _lecteur.stop();
    } catch (_) {}
  }

  Future<void> liberer() async {
    _enCours = false;
    _vigilanceTampon?.cancel();
    _vigilanceTampon = null;
    _minuteurProgression?.cancel();
    _minuteurProgression = null;
    _debutLecture = null;
    await _finSub?.cancel();
    _finSub = null;
    await _dureeSub?.cancel();
    _dureeSub = null;
    await _tamponSub?.cancel();
    _tamponSub = null;
    try {
      await _lecteur.dispose();
    } catch (_) {}
  }
}
