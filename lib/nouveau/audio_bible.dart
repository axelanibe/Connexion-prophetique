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
  StreamSubscription<Duration>? _progressionSub;
  // Garde anti double tir, 6 déc. 2026 : le flux d'état peut
  // émettre completed deux fois pour un même chapitre, sans
  // elle onTermine repartirait le chapitre suivant depuis
  // le début, boucle du verset 1.
  bool _termineTire = false;
  bool _enCours = false;
  bool get enCours => _enCours;

  Future<bool> jouer(String lang, int livre, int chapitre,
      {void Function()? onTermine,
      void Function(Duration position, Duration duree)? onProgression}) async {
    await arreter();
    _termineTire = false;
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
      if (onProgression != null) {
        _progressionSub = _lecteur.positionStream.listen((position) {
          final duree = _lecteur.duration;
          if (_enCours && duree != null) {
            onProgression(position, duree);
          }
        });
      }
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
    await _finSub?.cancel();
    _finSub = null;
    await _progressionSub?.cancel();
    _progressionSub = null;
    try {
      await _lecteur.stop();
    } catch (_) {}
  }

  Future<void> liberer() async {
    _enCours = false;
    await _finSub?.cancel();
    _finSub = null;
    await _progressionSub?.cancel();
    _progressionSub = null;
    try {
      await _lecteur.dispose();
    } catch (_) {}
  }
}
