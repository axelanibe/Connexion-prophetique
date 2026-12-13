// Sonnerie et tonalité d'appel, étape 2, 20 nov. 2026.
// Sonnerie en boucle côté appelé pendant la sonnerie, tonalité
// d'attente en boucle côté appelant, avec just_audio, déjà utilisé
// pour les enseignements. Les deux sons s'arrêtent quand l'appel
// est décroché, refusé ou expiré. L'interface permet de tester
// les écrans avec un faux lecteur, sans audio ni plateforme.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:just_audio/just_audio.dart';

/// Sonnerie de l'appelé, deux bips 880 Hz en boucle.
const assetSonnerieAppel = 'assets/audio/sonnerie-appel.wav';

/// Tonalité d'attente de l'appelant, lot 4, 5 déc. 2026 : le
/// spot voix off du camp, choisi par Axel, en boucle. Il
/// remplace la tonalité 440 Hz, le fichier reste déclaré pour
/// ne rien casser d'autre.
const assetTonaliteAppel =
    'assets/audio/annonce-camp-national-2027-voix-off.mp3';

/// Lecteur de sonnerie d'appel, en boucle jusqu'à l'arrêt.
abstract class LecteurSonnerieAppel {
  /// Joue l'asset en boucle. Ne lève jamais : un échec audio ne
  /// doit pas empêcher l'appel de sonner visuellement.
  Future<void> jouerEnBoucle(String asset);

  /// Arrête le son, s'il joue.
  Future<void> arreter();

  /// Libère le lecteur.
  Future<void> liberer();
}

/// Implémentation réelle, just_audio.
class LecteurSonnerieJustAudio implements LecteurSonnerieAppel {
  AudioPlayer? _lecteur;

  @override
  Future<void> jouerEnBoucle(String asset) async {
    try {
      // Appel sortant, 13 déc. 2026 : l'ouverture du micro
      // WebRTC prend le focus audio. Avec les interruptions
      // automatiques de just_audio, la tonalité se mettait en
      // pause aussitôt, aucun son côté appelant. Le lecteur
      // d'appel ne doit pas se mettre en pause pour le micro
      // de ce même appel, et WebRTC garde la session audio.
      _lecteur ??= AudioPlayer(
        handleInterruptions: false,
        handleAudioSessionActivation: false,
      );
      await _lecteur!.stop();
      await _lecteur!.setAsset(asset);
      await _lecteur!.setLoopMode(LoopMode.all);
      await _lecteur!.setVolume(1.0);
      // Ne jamais attendre play() en boucle : son Future ne se
      // termine qu'à la pause ou à la fin. Avant, l'appelant
      // attendait ici pour toujours, donc le haut-parleur
      // n'était jamais réappliqué après l'ouverture du micro
      // et le son restait sur l'écouteur, inaudible.
      unawaited(
        _lecteur!.play().catchError((Object e) {
          debugPrint('Sonnerie appel : lecture impossible ($asset) : $e');
        }),
      );
    } catch (e) {
      // Journalisée, 20 nov. 2026 : avant, l'échec était avalé en
      // silence et une tonalité inaudible restait un mystère.
      // Sans geste de l'utilisateur, le navigateur peut bloquer
      // la lecture sur le web : l'appel sonne quand même à l'écran.
      debugPrint('Sonnerie appel : lecture impossible ($asset) : $e');
    }
  }

  @override
  Future<void> arreter() async {
    try {
      await _lecteur?.stop();
    } catch (_) {}
  }

  @override
  Future<void> liberer() async {
    try {
      await _lecteur?.dispose();
    } catch (_) {}
    _lecteur = null;
  }
}
