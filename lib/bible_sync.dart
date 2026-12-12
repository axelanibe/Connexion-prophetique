// Favoris, surlignages et taille de texte synchronisés au compte,
// 31 oct. 2026, lot 1 chantier 5 sur 6. Lot 6, 11 déc. 2026
// nuit : progression du plan de lecture et dernier chapitre lu
// suivent aussi le compte, file locale hors ligne, reprise au
// retour du réseau, état discret avec Réessayer.
//
// Le local reste la source d'usage : tout fonctionne hors ligne et
// pour le visiteur, exactement comme avant. Pour un membre connecté,
// chaque changement local est marqué d'un horodatage, les retraits
// deviennent des marques de suppression datées, et la synchronisation
// échange l'ensemble avec le serveur : par élément, le dernier
// changement l'emporte, donc un retrait se propage au lieu de
// réapparaître depuis un autre appareil. Le serveur ne conserve que
// des références de versets (livre, chapitre, verset, langue),
// jamais le texte du verset. Silencieux : aucun nouvel écran, aucun
// message, un échec réseau ne bloque jamais la lecture.
import 'dart:async';
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'api.dart';
import 'bible.dart';
import 'nouveau/veille_reseau.dart';
import 'text_size.dart';

/// État discret de la synchronisation du compte, lot 6 :
/// à jour, en attente dans la file locale, en cours, ou en
/// erreur avec Réessayer. Jamais bloquant pour la lecture.
enum EtatSyncCompte { aJour, enAttente, synchronisation, erreur }

class BibleSync {
  BibleSync._({this.envoyeurPourTest, this.connectePourTest});
  static final instance = BibleSync._();

  /// Tests seulement : envoi et connexion injectés, la file
  /// locale et la fusion restent le vrai code.
  @visibleForTesting
  factory BibleSync.pourTest({
    required Future<Map<String, dynamic>> Function(Map<String, dynamic>)
        envoyeur,
    required bool Function() connecte,
  }) =>
      BibleSync._(envoyeurPourTest: envoyeur, connectePourTest: connecte);

  final Future<Map<String, dynamic>> Function(Map<String, dynamic>)?
      envoyeurPourTest;
  final bool Function()? connectePourTest;

  /// État visible dans Paramètres, section Mes données.
  final ValueNotifier<EtatSyncCompte> etat =
      ValueNotifier(EtatSyncCompte.aJour);

  bool get _connecte => connectePourTest?.call() ?? api.isConnected;
  bool get _enLigne =>
      connectePourTest != null || VeilleReseau.partage.enLigne.value;

  static const _langs = ['fr', 'en'];
  static const _metaKey = 'bible_sync_temps';
  static const _dirtyKey = 'bible_sync_dirty';

  bool _syncing = false;
  bool _syncedThisSession = false;
  Timer? _debounce;

  String _favKey(String lang) => 'bible_favorites_$lang';
  String _hlKey(String lang) => 'bible_highlights_$lang';
  String _favDelKey(String lang) => 'bible_favorites_deleted_$lang';
  String _hlDelKey(String lang) => 'bible_highlights_deleted_$lang';
  String _encode(BibleVerseRef r) => '${r.book}:${r.chapter}:${r.verse}';

  var _veilleBranchee = false;

  void attach() {
    textSize.onLevelChanged = () {
      unawaited(noteTextSizeChanged());
    };
    if (!_veilleBranchee) {
      _veilleBranchee = true;
      // Retour du réseau : la file locale repart toute seule.
      VeilleReseau.partage.ajouterReprise(() {
        unawaited(syncIfNeeded());
      });
    }
    unawaited(_etatInitial());
  }

  Future<void> _etatInitial() async {
    if (await _isDirty()) etat.value = EtatSyncCompte.enAttente;
    // Première ouverture connectée : migration des données
    // locales existantes et reprise de l'autre appareil.
    await syncIfNeeded();
  }

  /// Réessayer après une erreur, bouton de Paramètres.
  Future<bool> reessayer() => sync();

  Future<Map<String, int>> _meta() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final raw = prefs.getString(_metaKey);
      if (raw == null || raw.isEmpty) return {};
      final decoded = jsonDecode(raw);
      if (decoded is! Map) return {};
      final out = <String, int>{};
      decoded.forEach((k, v) {
        if (v is int) out[k.toString()] = v;
      });
      return out;
    } catch (_) {
      return {};
    }
  }

  Future<void> _saveMeta(Map<String, int> meta) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString(_metaKey, jsonEncode(meta));
    } catch (_) {}
  }

  Future<void> _setDirty() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_dirtyKey, true);
    } catch (_) {}
  }

  Future<bool> _isDirty() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      return prefs.getBool(_dirtyKey) ?? false;
    } catch (_) {
      return false;
    }
  }

  Future<void> _noteRef(String kind, String delKey, String lang,
      BibleVerseRef r, bool removed) async {
    final meta = await _meta();
    final key = '$kind:$lang:${_encode(r)}';
    final now = DateTime.now().millisecondsSinceEpoch;
    try {
      final prefs = await SharedPreferences.getInstance();
      final dels = prefs.getStringList(delKey) ?? <String>[];
      dels.removeWhere((d) => d.startsWith('${_encode(r)}:'));
      if (removed) {
        meta.remove(key);
        dels.add('${_encode(r)}:$now');
      } else {
        meta[key] = now;
      }
      await prefs.setStringList(delKey, dels);
    } catch (_) {}
    await _saveMeta(meta);
    await _setDirty();
  }

  Future<void> noteFavoriteChanged(
      String lang, BibleVerseRef r, bool removed) async {
    await _noteRef('f', _favDelKey(lang), lang, r, removed);
    pushDebounced();
  }

  Future<void> noteHighlightChanged(
      String lang, BibleVerseRef r, bool removed) async {
    await _noteRef('h', _hlDelKey(lang), lang, r, removed);
    pushDebounced();
  }

  /// Jour du plan marqué lu ou retiré, lot 6 : marque datée
  /// dans la file locale, envoi différé, hors ligne compris.
  Future<void> notePlanChanged(int jour, bool removed) async {
    if (jour < 1 || jour > 365) return;
    final meta = await _meta();
    final now = DateTime.now().millisecondsSinceEpoch;
    try {
      final prefs = await SharedPreferences.getInstance();
      final dels = prefs.getStringList('plan_annee_supprimes') ?? <String>[];
      dels.removeWhere((d) => d.startsWith('$jour:'));
      if (removed) {
        meta.remove('plan:$jour');
        dels.add('$jour:$now');
      } else {
        meta['plan:$jour'] = now;
      }
      await prefs.setStringList('plan_annee_supprimes', dels);
    } catch (_) {}
    await _saveMeta(meta);
    await _setDirty();
    pushDebounced();
  }

  /// Dernier chapitre lu, lot 6 : une référence par langue,
  /// datée, retrouvée sur les autres appareils.
  Future<void> noteLastReadChanged(String lang, BibleVerseRef r) async {
    if (!_langs.contains(lang)) return;
    final meta = await _meta();
    meta['dernier:$lang'] = DateTime.now().millisecondsSinceEpoch;
    await _saveMeta(meta);
    await _setDirty();
    pushDebounced();
  }

  Future<void> noteTextSizeChanged() async {
    final meta = await _meta();
    meta['taille'] = DateTime.now().millisecondsSinceEpoch;
    await _saveMeta(meta);
    await _setDirty();
    pushDebounced();
  }

  void pushDebounced() {
    if (!_connecte) {
      etat.value = EtatSyncCompte.enAttente;
      return;
    }
    if (!_enLigne) etat.value = EtatSyncCompte.enAttente;
    _debounce?.cancel();
    _debounce = Timer(const Duration(seconds: 2), () {
      unawaited(sync());
    });
  }

  Future<bool> syncIfNeeded() async {
    if (!_connecte) return false;
    if (_syncedThisSession && !(await _isDirty())) return false;
    return sync();
  }

  Future<bool> sync() async {
    if (!_connecte || _syncing) return false;
    if (!_enLigne) {
      etat.value = EtatSyncCompte.enAttente;
      return false;
    }
    _syncing = true;
    etat.value = EtatSyncCompte.synchronisation;
    try {
      final payload = await _buildPayload();
      final data = envoyeurPourTest != null
          ? await envoyeurPourTest!(payload)
          : await api.pushBibleSync(payload);
      final changed = await _applyServerState(data);
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_dirtyKey, false);
      _syncedThisSession = true;
      etat.value = EtatSyncCompte.aJour;
      return changed;
    } catch (_) {
      // La file locale garde tout, Réessayer repart d'ici,
      // même si l'échec est celui de la première migration.
      await _setDirty();
      etat.value = EtatSyncCompte.erreur;
      return false;
    } finally {
      _syncing = false;
    }
  }

  Map<String, dynamic> _item(
      String kind, String lang, BibleVerseRef r, int stamp) {
    return {
      'livre': r.book,
      'chapitre': r.chapter,
      'verset': r.verse,
      'langue': lang,
      'modifie_le': DateTime.fromMillisecondsSinceEpoch(stamp, isUtc: true)
          .toIso8601String(),
      'supprime': false,
    };
  }

  Map<String, dynamic>? _tombstone(String lang, String d) {
    final parts = d.split(':');
    if (parts.length != 4) return null;
    final book = int.tryParse(parts[0]);
    final chapter = int.tryParse(parts[1]);
    final verse = int.tryParse(parts[2]);
    final stamp = int.tryParse(parts[3]);
    if (book == null || chapter == null || verse == null || stamp == null)
      return null;
    return {
      'livre': book,
      'chapitre': chapter,
      'verset': verse,
      'langue': lang,
      'modifie_le': DateTime.fromMillisecondsSinceEpoch(stamp, isUtc: true)
          .toIso8601String(),
      'supprime': true,
    };
  }

  Future<Map<String, dynamic>> _buildPayload() async {
    final meta = await _meta();
    final prefs = await SharedPreferences.getInstance();
    final now = DateTime.now().millisecondsSinceEpoch;
    var stamped = false;
    final favs = <Map<String, dynamic>>[];
    final hls = <Map<String, dynamic>>[];
    for (final lang in _langs) {
      for (final r in await BibleService.instance.favorites(lang)) {
        final key = 'f:$lang:${_encode(r)}';
        var stamp = meta[key];
        if (stamp == null) {
          // Première synchronisation d'un compte existant : ses favoris
          // déjà accumulés partent avec l'instant présent, sans rien
          // effacer côté serveur, qui ne contient encore rien d'eux.
          stamp = now;
          meta[key] = stamp;
          stamped = true;
        }
        favs.add(_item('f', lang, r, stamp));
      }
      for (final r in await BibleService.instance.highlights(lang)) {
        final key = 'h:$lang:${_encode(r)}';
        var stamp = meta[key];
        if (stamp == null) {
          stamp = now;
          meta[key] = stamp;
          stamped = true;
        }
        hls.add(_item('h', lang, r, stamp));
      }
      for (final d
          in prefs.getStringList(_favDelKey(lang)) ?? const <String>[]) {
        final t = _tombstone(lang, d);
        if (t != null) favs.add(t);
      }
      for (final d
          in prefs.getStringList(_hlDelKey(lang)) ?? const <String>[]) {
        final t = _tombstone(lang, d);
        if (t != null) hls.add(t);
      }
    }
    // Plan de lecture, lot 6 : jours lus locaux, dédoublonnés,
    // migration sans perte des jours déjà marqués avant la
    // synchronisation, marques de retrait datées.
    final plan = <Map<String, dynamic>>[];
    final joursLus = <int>{
      for (final v in prefs.getStringList('plan_annee') ?? const <String>[])
        if (int.tryParse(v) != null) int.parse(v),
    }.where((j) => j >= 1 && j <= 365);
    for (final jour in joursLus) {
      final key = 'plan:$jour';
      var stamp = meta[key];
      if (stamp == null) {
        stamp = now;
        meta[key] = stamp;
        stamped = true;
      }
      plan.add({
        'jour': jour,
        'modifie_le': DateTime.fromMillisecondsSinceEpoch(stamp, isUtc: true)
            .toIso8601String(),
        'supprime': false,
      });
    }
    for (final d
        in prefs.getStringList('plan_annee_supprimes') ?? const <String>[]) {
      final parts = d.split(':');
      if (parts.length != 2) continue;
      final jour = int.tryParse(parts[0]);
      final stamp = int.tryParse(parts[1]);
      if (jour == null || stamp == null || jour < 1 || jour > 365) continue;
      plan.add({
        'jour': jour,
        'modifie_le': DateTime.fromMillisecondsSinceEpoch(stamp, isUtc: true)
            .toIso8601String(),
        'supprime': true,
      });
    }
    // Dernier chapitre lu, lot 6 : reprise locale existante
    // migrée telle quelle, une référence par langue.
    final dernier = <Map<String, dynamic>>[];
    for (final lang in _langs) {
      final brut = prefs.getString('bible_last_$lang');
      if (brut == null) continue;
      final parts = brut.split(':');
      if (parts.length != 3) continue;
      final livre = int.tryParse(parts[0]);
      final chapitre = int.tryParse(parts[1]);
      final verset = int.tryParse(parts[2]);
      if (livre == null || chapitre == null || verset == null) continue;
      final key = 'dernier:$lang';
      var stamp = meta[key];
      if (stamp == null) {
        stamp = now;
        meta[key] = stamp;
        stamped = true;
      }
      dernier.add({
        'livre': livre,
        'chapitre': chapitre,
        'verset': verset,
        'langue': lang,
        'modifie_le': DateTime.fromMillisecondsSinceEpoch(stamp, isUtc: true)
            .toIso8601String(),
        'supprime': false,
      });
    }
    var tailleStamp = meta['taille'];
    if (tailleStamp == null) {
      tailleStamp = now;
      meta['taille'] = tailleStamp;
      stamped = true;
    }
    if (stamped) await _saveMeta(meta);
    return {
      'favoris': favs,
      'surlignages': hls,
      'plan_lecture': plan,
      'dernier_chapitre': dernier,
      'taille_texte': {
        'niveau': textSize.level,
        'modifie_le':
            DateTime.fromMillisecondsSinceEpoch(tailleStamp, isUtc: true)
                .toIso8601String(),
      },
    };
  }

  Future<bool> _applyServerState(Map<String, dynamic> data) async {
    final prefs = await SharedPreferences.getInstance();
    final meta = await _meta();
    var changed = false;

    void apply(dynamic raw, String kind, Map<String, List<String>> actives,
        Map<String, List<String>> dels) {
      if (raw is! List) return;
      for (final e in raw) {
        if (e is! Map) continue;
        final book = e['livre'] is int
            ? e['livre'] as int
            : int.tryParse('${e['livre']}');
        final chapter = e['chapitre'] is int
            ? e['chapitre'] as int
            : int.tryParse('${e['chapitre']}');
        final verse = e['verset'] is int
            ? e['verset'] as int
            : int.tryParse('${e['verset']}');
        final lang = '${e['langue']}';
        final epoch =
            DateTime.tryParse('${e['modifie_le']}')?.millisecondsSinceEpoch;
        if (book == null ||
            chapter == null ||
            verse == null ||
            !_langs.contains(lang) ||
            epoch == null) continue;
        final ref = '$book:$chapter:$verse';
        final key = '$kind:$lang:$ref';
        if (e['supprime'] == true) {
          (dels[lang] ??= []).add('$ref:$epoch');
          meta.remove(key);
        } else {
          (actives[lang] ??= []).add(ref);
          meta[key] = epoch;
        }
      }
    }

    final favActives = <String, List<String>>{};
    final favDels = <String, List<String>>{};
    final hlActives = <String, List<String>>{};
    final hlDels = <String, List<String>>{};
    apply(data['favoris'], 'f', favActives, favDels);
    apply(data['surlignages'], 'h', hlActives, hlDels);

    Future<void> write(String kind, Map<String, List<String>> actives,
        Map<String, List<String>> dels) async {
      for (final lang in _langs) {
        final actKey = kind == 'f' ? _favKey(lang) : _hlKey(lang);
        final delKey = kind == 'f' ? _favDelKey(lang) : _hlDelKey(lang);
        final oldActive = prefs.getStringList(actKey) ?? <String>[];
        final oldDel = prefs.getStringList(delKey) ?? <String>[];
        final newActive = actives[lang] ?? <String>[];
        final newDel = dels[lang] ?? <String>[];
        if (oldActive.join(',') != newActive.join(',') ||
            oldDel.join(',') != newDel.join(',')) {
          changed = true;
        }
        await prefs.setStringList(actKey, newActive);
        await prefs.setStringList(delKey, newDel);
      }
    }

    await write('f', favActives, favDels);
    await write('h', hlActives, hlDels);

    // Plan de lecture fusionné, lot 6.
    final planRaw = data['plan_lecture'];
    if (planRaw is List) {
      final actifs = <String>[];
      final retraits = <String>[];
      for (final e in planRaw) {
        if (e is! Map) continue;
        final jour =
            e['jour'] is int ? e['jour'] as int : int.tryParse('${e['jour']}');
        final epoch =
            DateTime.tryParse('${e['modifie_le']}')?.millisecondsSinceEpoch;
        if (jour == null || jour < 1 || jour > 365 || epoch == null) continue;
        if (e['supprime'] == true) {
          retraits.add('$jour:$epoch');
          meta.remove('plan:$jour');
        } else {
          actifs.add('$jour');
          meta['plan:$jour'] = epoch;
        }
      }
      final oldActifs = prefs.getStringList('plan_annee') ?? <String>[];
      if (oldActifs.join(',') != actifs.join(',')) changed = true;
      await prefs.setStringList('plan_annee', actifs);
      await prefs.setStringList('plan_annee_supprimes', retraits);
    }

    // Dernier chapitre fusionné, lot 6 : l'état serveur est
    // déjà le dernier changement l'emporte, par langue.
    final dernierRaw = data['dernier_chapitre'];
    if (dernierRaw is List) {
      for (final e in dernierRaw) {
        if (e is! Map || e['supprime'] == true) continue;
        final book = e['livre'] is int
            ? e['livre'] as int
            : int.tryParse('${e['livre']}');
        final chapter = e['chapitre'] is int
            ? e['chapitre'] as int
            : int.tryParse('${e['chapitre']}');
        final verse = e['verset'] is int
            ? e['verset'] as int
            : int.tryParse('${e['verset']}');
        final lang = '${e['langue']}';
        final epoch =
            DateTime.tryParse('${e['modifie_le']}')?.millisecondsSinceEpoch;
        if (book == null ||
            chapter == null ||
            verse == null ||
            !_langs.contains(lang) ||
            epoch == null) {
          continue;
        }
        final ref = '$book:$chapter:$verse';
        if (prefs.getString('bible_last_$lang') != ref) changed = true;
        await prefs.setString('bible_last_$lang', ref);
        meta['dernier:$lang'] = epoch;
      }
    }
    await _saveMeta(meta);

    // Taille de texte : le dernier choix enregistré l'emporte.
    final taille = data['taille_texte'];
    if (taille is Map) {
      final niveau = taille['niveau'] is int
          ? taille['niveau'] as int
          : int.tryParse('${taille['niveau']}');
      final epoch =
          DateTime.tryParse('${taille['modifie_le']}')?.millisecondsSinceEpoch;
      final localEpoch = meta['taille'];
      if (niveau != null &&
          epoch != null &&
          (localEpoch == null || epoch > localEpoch)) {
        if (textSize.level != niveau) {
          await textSize.applyRemoteLevel(niveau);
          changed = true;
        }
        final m2 = await _meta();
        m2['taille'] = epoch;
        await _saveMeta(m2);
      }
    }
    return changed;
  }
}
