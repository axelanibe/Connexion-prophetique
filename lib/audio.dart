// Lecture audio de CONNEXION PROPHÉTIQUE.
// Enseignements : lecteur intégré just_audio (lecture, pause, reprise,
// avance et retour de 10 secondes, barre de progression, durée).
// Bible audio : synthèse vocale de l'appareil seulement (flutter_tts),
// jamais une voix clonée ni un enregistrement studio. La synthèse
// choisit en priorité une voix d'homme dans la langue du texte quand
// l'appareil en propose une, sinon la meilleure voix disponible de
// l'appareil. Mention reprise de la version web, affichée par l'appelant.
//
// Correctif 27 oct. 2026, écoute du chapitre qui ne fonctionnait pas
// toujours, cas Genèse 1 en King James : le bouton affichait Arrêter
// mais aucun son ne sortait, alors que le verset du jour parlait.
// Causes établies :
// 1) Genèse 1 entier fait 4 057 caractères, au-delà de la limite de
//    la synthèse Android (environ 4 000), donc l'ancien envoi d'un
//    chapitre entier échouait en silence, sans fin ni erreur, et le
//    bouton restait bloqué sur Arrêter. La lecture se fait donc
//    verset par verset, chaque verset faisant au maximum 251
//    caractères pour Genèse 1.
// 2) Si la tablette n'a aucune voix anglaise installée, ou si la
//    voix d'homme choisie n'existe pas pour en-US, la synthèse
//    échoue aussi en silence. On vérifie donc la disponibilité de
//    la langue, on choisit la voix dans l'ordre exact, on retente
//    une fois sans voix imposée, et si rien ne démarre, on renvoie
//    false avec une raison claire, jamais un état Arrêter sans son.
// 3) L'ancien délai d'attente de fin (15 + longueur/8 secondes)
//    laissait le bouton sur Arrêter longtemps sans son. On détecte
//    désormais le démarrage réel : si aucun son ne démarre dans les
//    4 secondes, c'est un échec immédiat, pas une attente.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:just_audio/just_audio.dart';

import 'i18n.dart';

export 'package:just_audio/just_audio.dart' show AudioPlayer, PlayerState, ProcessingState;

/// Synthèse vocale partagée de la Bible, une seule instance pour
/// l'application : la Prière du jour comme la page Bible.
///
/// Message d'échec audio selon la raison renvoyée par VerseTts :
/// aucune voix de la langue installée, ou échec de la synthèse.
/// Jamais un bouton Arrêter sans son et sans explication.
final verseTts = VerseTts();

String audioFailureMessage() {
  if (verseTts.lastErrorKey == 'no_voice_en') return tr('Aucune voix anglaise n’est installée sur cet appareil. Installez une voix anglaise dans les paramètres de synthèse vocale, puis réessayez.');
  if (verseTts.lastErrorKey == 'no_voice_fr') return tr('Aucune voix française n’est installée sur cet appareil. Installez une voix française dans les paramètres de synthèse vocale, puis réessayez.');
  return tr('La synthèse vocale de votre appareil est indisponible. Vérifiez le volume et la voix installée, puis réessayez.');
}

/// Réglages Bible audio, recommandés le 27 oct. 2026 et appliqués
/// ici, verset du jour comme chapitre, même voix, même débit :
/// débit 0,5, retour à l'ancien réglage le 27 oct. 2026, à la
/// demande d'Axel, après un passage à 0,95 ; voix
/// calme et naturelle, sans lenteur excessive ; hauteur 1,0,
/// voix naturelle, sans modification artificielle de la tonalité ;
/// pauses 0,2 à 0,6 seconde selon la ponctuation, voir
/// _speakWithPauses. Avant, le verset lisait à 0,5 et le chapitre
/// à 0,9 par défaut, d'où deux lectures différentes.
const double kBibleSpeechRate = 0.5;

// Audio Bible haute qualité, 28 oct. 2026 : fichiers MP3 générés avec
// une voix de production, hébergés sur le site statique, en français
// seulement pour commencer. L'application les lit en ligne avec
// just_audio, déjà utilisé pour les enseignements. Si le fichier
// n'est pas encore déposé sur le site, la lecture échoue proprement
// et l'appelant garde la voix de l'appareil, jamais un écran vide.
const String kBibleHqBaseUrl =
    'https://connexion-prophetique-site.onrender.com/audio/bible/';

String? bibleHqChapterUrl(int book, int chapter, String lang) {
  if (lang != 'fr') return null;
  if (book == 18 && chapter == 23) return '${kBibleHqBaseUrl}psaume-23-fr.mp3';
  if (book == 42 && chapter == 3) return '${kBibleHqBaseUrl}jean-3-fr.mp3';
  return null;
}

String bibleHqVerseUrl(int index) =>
    '${kBibleHqBaseUrl}verset-fr-${index.toString().padLeft(2, '0')}.mp3';

// Lecture en ligne avec mise en cache progressive, 8 nov. 2026 :
// une réécoute ne retélécharge pas l'audio. Sur le web, pas de
// cache fichier : lecture directe comme avant. Parole Vivante,
// 8 déc. 2026 : l'en-tête cross-origin de l'API bloque le
// fichier sans mode anonyme, setWebCrossOrigin avant setUrl.
// Mode anonyme seulement pour les fichiers de l'API, 8 déc.
// 2026 : wordproaudio.net ne renvoie aucun en-tête CORS, le
// mode anonyme bloque la lecture pro de la Bible, le
// chargement simple sans CORS lit sans en-tête.
Future<void> playStreamingUrl(AudioPlayer player, String url,
    {bool anonyme = false}) async {
  if (kIsWeb) {
    if (anonyme) {
      await player.setWebCrossOrigin(WebCrossOrigin.anonymous);
    }
    await player.setUrl(url, preload: false);
    return;
  }
  // Lot 11 : flux progressif, aucun préchargement complet.
  // Débit de la source gardé, aucun transcodage 64 kbps
  // côté serveur, limite au rapport.
  await player.setAudioSource(LockCachingAudioSource(Uri.parse(url)),
      preload: false);
}

class HighQualityBibleAudio {
  HighQualityBibleAudio() : _player = AudioPlayer();
  final AudioPlayer _player;
  StreamSubscription<PlayerState>? _finSub;
  bool _playing = false;
  bool get playing => _playing;
  bool _paused = false;
  bool get paused => _paused;

  // Vitesse de la carte Écouter, carte 56, 6 nov. 2026 : verrouillée
  // à 0,9, comme la lecture du chapitre par la voix de l'appareil.
  static const double hqSpeed = 0.9;

  Future<bool> playUrl(String url, {void Function()? onDone}) async {
    try {
      await _player.stop();
      await playStreamingUrl(_player, url);
      await _player.setSpeed(hqSpeed);
      await _player.play();
      _playing = true;
      _paused = false;
      if (onDone != null) {
        // Correctif audio en boucle, 13 nov. 2026 : l'ancien
        // écouteur est annulé avant d'en ajouter un nouveau,
        // sinon ils s'accumulent et tirent tous onDone à la fin.
        await _finSub?.cancel();
        _finSub = _player.playerStateStream.listen((s) {
          if (s.processingState == ProcessingState.completed && _playing) {
            _playing = false;
            _paused = false;
            onDone();
          }
        });
      }
      return true;
    } catch (_) {
      _playing = false;
      _paused = false;
      return false;
    }
  }

  Future<void> pause() async {
    if (!_playing || _paused) return;
    try {
      await _player.pause();
      _paused = true;
    } catch (_) {}
  }

  Future<void> resume() async {
    if (!_playing || !_paused) return;
    try {
      await _player.play();
      _paused = false;
    } catch (_) {}
  }

  Future<void> stop() async {
    _playing = false;
    _paused = false;
    await _finSub?.cancel();
    _finSub = null;
    try {
      await _player.stop();
    } catch (_) {}
  }

  Future<void> dispose() async {
    _playing = false;
    _paused = false;
    await _finSub?.cancel();
    _finSub = null;
    try {
      await _player.dispose();
    } catch (_) {}
  }
}

// Carte 97, 8 nov. 2026 : instance partagée du lecteur haute
// qualité, comme verseTts pour la synthèse vocale. La page Bible
// l'utilise, et les autres lecteurs (enseignements, méditation,
// verset) l'arrêtent quand ils démarrent, pour ne jamais jouer
// deux audios en même temps.
final bibleHqAudio = HighQualityBibleAudio();

// Demande d'arrêt de l'audio du chapitre, carte 97 : posée par la
// page Bible sur sa méthode d'arrêt, appelée quand on quitte
// l'onglet Bible ou quand un autre lecteur démarre. Sans elle,
// la page Bible, gardée vivante dans la pile des onglets, ne
// saurait pas qu'il faut arrêter.
VoidCallback? onRequestStopChapterAudio;

/// Son de démarrage du minuteur de prière, carte 85, 7 nov. 2026 :
/// cloche de 2 secondes, `assets/audio/cloche-priere.wav`, jouée par
/// just_audio, déjà utilisé pour les enseignements. Renvoie false si
/// la lecture échoue, pour que l'appelant passe au repli vocal.
/// Le son se joue sur le toucher du bouton Commencer, donc avec le
/// geste de l'utilisateur : le navigateur ne le bloque pas, sur le
/// web comme sur Android. Un démarrage automatique, sans geste,
/// serait bloqué par le navigateur : ce cas ne se présente pas ici.
class PrayerStartSound {
  PrayerStartSound() : _player = AudioPlayer();
  final AudioPlayer _player;

  Future<bool> play() async {
    try {
      await _player.stop();
      await _player.setAsset('assets/audio/cloche-priere.wav');
      await _player.setVolume(1.0);
      await _player.play();
      return true;
    } catch (_) {
      return false;
    }
  }

  Future<void> stop() async {
    try {
      await _player.stop();
    } catch (_) {}
  }

  Future<void> dispose() async {
    try {
      await _player.dispose();
    } catch (_) {}
  }
}

const double kBiblePitch = 1.0;

/// Phrases à parler : une très courte phrase, citation
/// « Verset N. » ou « Psaume 23. », est fusionnée avec sa
/// voisine, jamais parlée seule. Sur Safari iOS, la fin
/// d'une courte énonciation arrive en retard ou pas du tout,
/// l'état interne reste « en cours » et la phrase suivante
/// est ignorée : le texte est sauté et seule la citation se
/// fait entendre. Une phrase plus longue déclenche sa fin
/// normalement. La prosodie marque déjà la ponctuation, la
/// pause gardée est celle de la dernière partie fusionnée.
List<(String, double)> phrasesAParler(String text) {
  final decoupees = _splitPhrasesTop(text);
  final out = <(String, double)>[];
  for (var i = 0; i < decoupees.length; i++) {
    final phrase = decoupees[i];
    final courte = phrase.$1.trim().length < 20;
    if (courte && out.isNotEmpty) {
      final precedente = out.removeLast();
      out.add(('${precedente.$1}${phrase.$1}', phrase.$2));
    } else if (courte && i + 1 < decoupees.length) {
      final suivante = decoupees[i + 1];
      out.add(('${phrase.$1}${suivante.$1}', suivante.$2));
      i++;
    } else {
      out.add(phrase);
    }
  }
  return out;
}

/// Découpe un texte en phrases, avec la pause recommandée après
/// chacune : 0,25 s après une virgule, un point-virgule ou deux
/// points, 0,6 s après un point, un point d'interrogation, un
/// point d'exclamation ou un saut de paragraphe. La synthèse de
/// l'appareil marque déjà ses propres pauses à la ponctuation,
/// ces délais s'ajoutent, ils ne remplacent pas sa prosodie.
List<(String, double)> _splitPhrasesTop(String text) {
  final out = <(String, double)>[];
  final buf = StringBuffer();
  for (var i = 0; i < text.length; i++) {
    final ch = text[i];
    buf.write(ch);
    if (ch == ',' || ch == ';' || ch == ':') {
      out.add((buf.toString(), 0.25));
      buf.clear();
    } else if (ch == '.' || ch == '?' || ch == '!' || ch == '\n') {
      out.add((buf.toString(), 0.6));
      buf.clear();
    }
  }
  if (buf.isNotEmpty) out.add((buf.toString(), 0.0));
  return out;
}

class VerseTts {
  VerseTts() : _tts = FlutterTts();
  final FlutterTts _tts;
  bool _speaking = false;
  bool _stopped = false;
  Completer<void>? _done;
  bool get speaking => _speaking;

  /// Raison du dernier échec, lue par l'appelant pour le message :
  /// '' (pas d'échec), 'no_voice_en', 'no_voice_fr', 'speak_failed'.
  String lastErrorKey = '';

  String _normLocale(String s) => s.replaceAll('_', '-').toLowerCase();

  Future<bool> _languageAvailable(String locale) async {
    try {
      final r = await _tts.isLanguageAvailable(locale);
      if (r is bool) return r;
      if (r is num) return r >= 0;
      if (r is String) return r.toLowerCase() != 'false' && r != '-2' && r != '-1';
      return true; // Réponse inconnue : on ne bloque pas la lecture.
    } catch (_) {
      return true;
    }
  }

  /// Voix choisie dans l'ordre : homme + locale exacte, puis
  /// n'importe quelle voix + locale exacte, puis homme + langue,
  /// puis n'importe quelle voix + langue. Null = voix par défaut
  /// de l'appareil pour cette langue.
  Future<Map<String, String>?> _pickVoice(String lang, String locale) async {
    try {
      final voices = await _tts.getVoices;
      if (voices is! List || voices.isEmpty) return null;
      final norm = _normLocale(locale);
      bool isLang(Map v) => _normLocale((v['locale'] ?? '').toString()).startsWith(lang);
      bool isExact(Map v) => _normLocale((v['locale'] ?? '').toString()) == norm;
      bool isMale(Map v) {
        final name = (v['name'] ?? '').toString().toLowerCase();
        return name.contains('male') || name.contains('homme') || name.contains('masculin') || name.contains('#male');
      }

      Map<String, String>? asVoice(Map v) =>
          {'name': (v['name'] ?? '').toString(), 'locale': (v['locale'] ?? '').toString()};
      final inLang = voices.whereType<Map>().where(isLang).toList();
      for (final test in <bool Function(Map)>[
        (v) => isExact(v) && isMale(v),
        isExact,
        (v) => isMale(v),
        (_) => true,
      ]) {
        for (final v in inLang) {
          if (test(v) && (v['name'] ?? '').toString().isNotEmpty) return asVoice(v);
        }
      }
      return null;
    } catch (_) {
      return null;
    }
  }

  /// Précharge la liste des voix, au démarrage : sur le web,
  /// la liste est vide tant que le navigateur ne l'a pas
  /// chargée, et une lecture immédiate échouerait avec
  /// no_voice. Sans effet sur téléphone, la liste y est
  /// déjà disponible. Ne joue aucun son.
  Future<void> prechargerVoix() async {
    try {
      await _tts.getVoices;
    } catch (_) {}
  }

  /// Locale disponible et voix choisie pour la langue. Sur le
  /// web, les deux sont vides tant que le navigateur n'a pas
  /// chargé les voix : l'appelant retente une fois après un
  /// délai avant d'abandonner.
  Future<({String? locale, Map<String, String>? voix})> _resoudreVoix(
      String lang) async {
    final locales =
        lang == 'en' ? const ['en-US', 'en-GB', 'en'] : const ['fr-FR', 'fr'];
    String? effectiveLocale;
    for (final loc in locales) {
      if (await _languageAvailable(loc)) {
        effectiveLocale = loc;
        break;
      }
    }
    final voice = effectiveLocale == null
        ? null
        : await _pickVoice(lang, effectiveLocale);
    return (locale: effectiveLocale, voix: voice);
  }

  bool _failed = false;

  /// Lit une phrase, avec une retentative. Sur le web, la
  /// synthèse partage une seule énonciation et ignore en silence
  /// l'appel quand son état interne est encore « en cours », par
  /// exemple quand la fin d'une courte phrase arrive en retard
  /// sur Safari iOS. Sans retentative, la phrase est sautée et
  /// la lecture ne dit plus que « Verset 1, Verset 2 », sans
  /// texte. On réinitialise donc la synthèse puis on retente
  /// une fois avant de déclarer la phrase en échec.
  Future<bool> _speakOne(String text) async {
    if (_stopped) return false;
    var ok = await _speakOnce(text);
    if (!ok && !_stopped) {
      try {
        await _tts.stop();
      } catch (_) {}
      // Sur le web, la fin d'une courte phrase arrive en retard
      // sur Safari : on laisse le temps à l'annulation de
      // libérer l'état interne avant de retenter, sinon la
      // retentative est ignorée comme la première tentative.
      await Future.delayed(
          Duration(milliseconds: kIsWeb ? 800 : 250));
      if (_stopped) return false;
      ok = await _speakOnce(text);
    }
    return ok;
  }

  /// Une tentative de lecture d'une phrase, avec détection du
  /// démarrage réel et de la fin réelle.
  Future<bool> _speakOnce(String text) async {
    if (_stopped) return false;
    _failed = false;
    final started = Completer<bool>();
    final done = Completer<void>();
    _done = done;
    _tts.setStartHandler(() {
      if (!started.isCompleted) started.complete(true);
    });
    _tts.setCompletionHandler(() {
      if (!done.isCompleted) done.complete();
    });
    _tts.setErrorHandler((_) {
      _failed = true;
      if (!started.isCompleted) started.complete(false);
      if (!done.isCompleted) done.complete();
    });
    _tts.setCancelHandler(() {
      if (!done.isCompleted) done.complete();
    });
    try {
      await _tts.speak(text);
    } catch (_) {
      _failed = true;
      if (!started.isCompleted) started.complete(false);
      if (!done.isCompleted) done.complete();
      return false;
    }
    // Démarrage réel : si aucun son ne démarre dans les 4 secondes,
    // c'est un échec immédiat, on ne laisse pas le bouton sur
    // Arrêter en silence pendant le délai de fin.
    bool didStart = false;
    try {
      didStart = await started.future.timeout(const Duration(seconds: 4));
    } catch (_) {
      didStart = false;
    }
    if (!didStart || _failed) {
      try {
        await _tts.stop();
      } catch (_) {}
      return false;
    }
    // Fin réelle, avec un délai large : un verset de 250 caractères
    // à rythme posé prend moins de 30 secondes, la marge couvre
    // les appareils lents sans bloquer indéfiniment.
    try {
      await done.future.timeout(Duration(seconds: 30 + (text.length ~/ 4)));
    } catch (_) {}
    if (!_stopped && !_failed && kIsWeb) {
      // Sur le web, réinitialiser la synthèse après chaque
      // phrase, pour que la suivante ne soit pas ignorée
      // parce que l'état interne est encore « en cours ».
      try {
        await _tts.stop();
      } catch (_) {}
    }
    return !_stopped && !_failed;
  }

  Future<bool> speak(String text, String lang, {double rate = kBibleSpeechRate}) async {
    return speakVerses(<String>[text], lang, rate: rate);
  }

  /// Lit un texte phrase par phrase, avec les pauses recommandées
  /// entre les phrases. Renvoie false si une phrase échoue, même
  /// pas la première : une phrase en échec n'est jamais ignorée
  /// en silence, sinon tout le texte du verset est sauté et
  /// seule la citation « Verset N » se fait entendre.
  Future<bool> _speakWithPauses(String text) async {
    final phrases = phrasesAParler(text);
    for (final phrase in phrases) {
      if (_stopped || phrase.$1.trim().isEmpty) continue;
      final ok = await _speakOne(phrase.$1);
      if (_stopped) return false;
      if (!ok) return false;
      if (phrase.$2 > 0 && !_stopped) {
        await Future.delayed(Duration(milliseconds: (phrase.$2 * 1000).round()));
      }
    }
    return true;
  }

  /// Lit les textes dans l'ordre, un par un. Renvoie true si la
  /// lecture est allée au bout, false si elle a été arrêtée, si
  /// aucune voix de la langue n'est disponible, ou si la synthèse
  /// a échoué. Dans ce dernier cas, lastErrorKey dit pourquoi.

  Future<bool> speakVerses(List<String> texts, String lang,
      {double rate = kBibleSpeechRate,
      int debut = 1,
      void Function(int verset)? onVersetLu}) async {
    _stopped = false;
    _speaking = true;
    lastErrorKey = '';
    try {
      await _tts.stop();
      // Résolution de la voix : locale disponible puis voix
      // choisie. Sur le web, les deux sont vides tant que le
      // navigateur n'a pas chargé les voix : on attend une
      // seconde et on retente une fois avant d'abandonner,
      // au lieu de déclarer no_voice aussitôt.
      var resolution = await _resoudreVoix(lang);
      if (resolution.locale == null && resolution.voix == null) {
        await Future.delayed(const Duration(seconds: 1));
        if (_stopped) return false;
        resolution = await _resoudreVoix(lang);
      }
      final effectiveLocale = resolution.locale;
      final voice = resolution.voix;
      if (effectiveLocale == null && voice == null) {
        // Aucune locale disponible et aucune voix de la langue :
        // on ne lance pas une lecture silencieuse.
        lastErrorKey = lang == 'en' ? 'no_voice_en' : 'no_voice_fr';
        return false;
      }
      final locale = effectiveLocale ?? (lang == 'en' ? 'en-US' : 'fr-FR');
      Future<void> apply({required bool useVoice}) async {
        await _tts.setLanguage(locale);
        await _tts.setSpeechRate(rate);
        await _tts.setPitch(kBiblePitch);
        if (useVoice && voice != null) {
          try {
            await _tts.setVoice(voice);
          } catch (_) {}
        }
      }

      await apply(useVoice: true);
      var succeeded = 0;
      var retriedWithoutVoice = false;
      for (var vi = 0; vi < texts.length; vi++) {
        final text = texts[vi];
        if (_stopped || text.trim().isEmpty) continue;
        // Verset lu par la voix du téléphone, pour le suivi
        // visuel : surlignage et défilement dans la lecture.
        // debut décale le numéro quand la lecture reprend en
        // cours de chapitre, après un tampon épuisé.
        onVersetLu?.call(debut + vi);
        var ok = await _speakWithPauses(text);
        if (_stopped) return false;
        if (!ok && vi == 0 && !retriedWithoutVoice) {
          // Premier verset en échec : la voix imposée est peut-être
          // celle qui casse la synthèse en silence. On retente une
          // fois avec la voix par défaut de l'appareil, avant de
          // déclarer l'échec. C'est le repli demandé pour la
          // tablette sans voix d'homme anglaise.
          retriedWithoutVoice = true;
          await apply(useVoice: false);
          ok = await _speakWithPauses(text);
          if (_stopped) return false;
        }
        if (ok) succeeded++;
      }
      if (succeeded == 0) {
        lastErrorKey = 'speak_failed';
        return false;
      }
      return !_stopped;
    } catch (_) {
      lastErrorKey = 'speak_failed';
      return false;
    } finally {
      _speaking = false;
      _done = null;
    }
  }

  Future<void> stop() async {
    _stopped = true;
    _speaking = false;
    if (_done != null && !_done!.isCompleted) _done!.complete();
    try {
      await _tts.stop();
    } catch (_) {}
  }
}
