// CONNEXION PROPHÉTIQUE — Client API de production.
// Serveur : https://connexion-prophetique.onrender.com
// Règles : aucune donnée n'est inventée ici. Si le serveur ne renvoie
// rien pour une liste, l'application garde ses données locales.
// Si le serveur est injoignable, l'application continue hors ligne
// avec ses données locales. Le jeton d'accès n'est jamais affiché.
// Le jeton d'accès dure 15 minutes côté serveur : le jeton de
// rafraîchissement (30 jours) est conservé sur l'appareil et sert à
// obtenir un nouvel accès sans redemander le mot de passe.

import 'dart:convert';

import 'package:flutter/foundation.dart';

import 'package:http/http.dart' as http;
import 'package:http_parser/http_parser.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'auth_session.dart';
import 'design_config.dart';
import 'nouveau/modeles_bible.dart';
import 'stockage_auth.dart';

const String kApiBaseUrl = 'https://connexion-prophetique.onrender.com';

class ApiException implements Exception {
  ApiException(this.message, {this.status, this.delaiReessai});
  final String message;
  // Code HTTP du serveur quand il a répondu, null pour les erreurs
  // sans réponse (délai, réseau) ou sans code. La synchronisation
  // s'en sert : sur 401 ou 429, le serveur répond, ce n'est pas
  // hors ligne, le bandeau ne doit pas se poser.
  final int? status;
  // Délai de réessai en secondes, lu dans l'en-tête Retry-After
  // du serveur sur une 429, 22 nov. 2026, constat B-4. Null quand
  // le serveur ne l'a pas envoyé : l'appelant retombe alors sur
  // l'analyse du texte du message, repli seulement.
  final int? delaiReessai;
  @override
  String toString() => message;
}

/// Échec d'enregistrement de la session dans le coffre de
/// l'appareil, 3 déc. 2026 : étend ApiException pour que les
/// écrans de connexion, qui montrent déjà e.message, affichent
/// ce message clair au lieu de « Serveur injoignable » ou
/// « Code refusé ». Le jeton reste en mémoire pour la séance,
/// il n'est simplement pas conservé pour la prochaine ouverture.
class EchecEnregistrementSession extends ApiException {
  EchecEnregistrementSession()
      : super('Enregistrement de la session impossible sur cet appareil.');
}

/// Pièce jointe d'une démarche administrative, point 8,
/// 28 nov. 2026 : nom et octets lus par le sélecteur de fichier.
class PieceJointeDemarche {
  const PieceJointeDemarche({required this.nom, required this.octets});
  final String nom;
  final List<int> octets;
}

class ApiClient {
  ApiClient({http.Client? client}) : _client = client ?? http.Client() {
    _authSession = AuthSession(
      refreshCall: _appelRafraichir,
      readRefresh: () async => _refreshToken,
      saveTokens: (pair) async {
        await saveToken(pair.access);
        await _saveRefresh(pair.refresh);
      },
      clearTokens: () async {
        await saveToken(null);
        await _saveRefresh(null);
      },
      onSessionLost: () => onSessionExpiree?.call(),
    );
  }

  final http.Client _client;
  String? _accessToken;
  String? _refreshToken;
  // Case « Rester connecté », 29 oct. 2026 : quand elle est décochée,
  // les jetons ne sont gardés qu'en mémoire, jamais enregistrés sur
  // l'appareil, et la prochaine ouverture complète exige une
  // reconnexion. Le mot de passe lui-même n'est jamais stocké.
  bool _persistTokens = true;

  // Lot 11, cache des listes publiques : mémoire 60
  // secondes, ETag en revalidation, disque en repli hors
  // ligne, 401 toujours remontée. Aucune donnée privée.
  final Map<String, ({DateTime le, List<Map<String, dynamic>> liste})>
      _cacheListesMemoire = {};
  static const Duration _dureeCacheListe = Duration(seconds: 60);

  // Renouvellement de session, 21 nov. 2026 : un seul
  // renouvellement à la fois, tentatives limitées avec délai et
  // gigue, respect de Retry-After, déconnexion propre seulement
  // sur 401/403 définitif. Sans file unique, chaque requête en
  // 401 postait son propre renouvellement, et le jeton à usage
  // unique tournait à chaque fois : les renouvellements suivants
  // échouaient, puis la limite de 10 par minute bloquait tout le
  // monde derrière la même adresse IP. Voir lib/auth_session.dart.
  late final AuthSession _authSession;

  /// Délais entre tentatives du renouvellement, modifiables en
  /// test pour ne pas attendre. Transmis à la session
  /// d'authentification.
  List<Duration> get delaisRenouvellement => _authSession.delais;
  set delaisRenouvellement(List<Duration> v) => _authSession.delais = v;

  /// Appelée quand la session est définitivement perdue, 401 ou
  /// 403 du renouvellement : l'application efface les jetons et
  /// renvoie vers l'écran de connexion existant, au lieu de
  /// laisser des pages vides. Branchée dans main().
  void Function()? onSessionExpiree;

  Future<void> restoreToken() async {
    // Carte 116 puis C-2, 22 nov. 2026 : les jetons vivent dans le
    // coffre du système. StockageAuth migre les anciennes clés à
    // la première lecture, canal natif puis préférences partagées,
    // et les efface de l'ancien emplacement.
    _accessToken = await StockageAuth.lire('api_access_token');
    _refreshToken = await StockageAuth.lire('api_refresh_token');
    // Une session restaurée depuis l'appareil est une session dont
    // l'utilisateur a voulu la conservation : les renouvellements
    // restent alors enregistrés. Sans jeton restauré, la prochaine
    // connexion fixera ce drapeau explicitement.
    _persistTokens = _refreshToken != null;
  }

  Future<void> saveToken(String? token, {bool? persist}) async {
    _accessToken = token;
    if (token == null) {
      await StockageAuth.effacer('api_access_token');
    } else if (persist ?? _persistTokens) {
      try {
        await StockageAuth.ecrire('api_access_token', token);
      } catch (_) {
        throw EchecEnregistrementSession();
      }
    }
  }

  Future<void> _saveRefresh(String? token, {bool? persist}) async {
    _refreshToken = token;
    if (token == null) {
      await StockageAuth.effacer('api_refresh_token');
    } else {
      if (persist ?? _persistTokens) {
        try {
          await StockageAuth.ecrire('api_refresh_token', token);
        } catch (_) {
          throw EchecEnregistrementSession();
        }
      }
    }
  }

  bool get isConnected => _accessToken != null && _accessToken!.isNotEmpty;

  /// Jeton d'accès actuel, pour le WebSocket de signalisation
  /// d'appels : depuis H-4, 22 nov. 2026, il part en premier
  /// message JSON {"type":"auth","jeton":"..."} après ouverture
  /// de la socket, jamais dans l'URL. Jamais journalisé.
  String? get jetonAcces => _accessToken;

  /// Adresse du WebSocket de signalisation d'appels, même serveur.
  String get urlSignalisationAppels =>
      '${kApiBaseUrl.replaceFirst('https://', 'wss://')}/messagerie/ws';

  /// Rôle lu dans le jeton d'accès (charge utile décodée, pas un secret).
  /// Sert à ouvrir l'espace structure quand le serveur a donné un rôle
  /// administrateur, sans code dans l'application.
  String? get role {
    final token = _accessToken;
    if (token == null) return null;
    try {
      final parts = token.split('.');
      if (parts.length != 3) return null;
      final payload =
          utf8.decode(base64Url.decode(base64Url.normalize(parts[1])));
      final data = jsonDecode(payload) as Map<String, dynamic>;
      return data['role'] as String?;
    } catch (_) {
      return null;
    }
  }

  /// Identifiant de ma fiche membre, lu dans le jeton d'accès
  /// (charge utile décodée, pas un secret). Sert à distinguer mes
  /// signaux et mes appels, sans appel réseau. Le serveur signe
  /// le jeton avec {sub, role, mid, eid, fad}.
  String? get membreId {
    final token = _accessToken;
    if (token == null) return null;
    try {
      final parts = token.split('.');
      if (parts.length != 3) return null;
      final payload =
          utf8.decode(base64Url.decode(base64Url.normalize(parts[1])));
      final data = jsonDecode(payload) as Map<String, dynamic>;
      final v = data['mid'];
      if (v == null) return null;
      final t = v.toString();
      return t.isEmpty ? null : t;
    } catch (_) {
      return null;
    }
  }

  /// Fonction clé lue dans le jeton d'accès, carte 75 : « fad »,
  /// null pour un administrateur d'établissement plein, sans
  /// fonction clé, comme pour un membre ou un général. Le serveur
  /// reste la seule autorité : cette lecture ne sert qu'à
  /// l'affichage, jamais à ouvrir ou fermer une page.
  String? get fonctionAdmin {
    final token = _accessToken;
    if (token == null) return null;
    try {
      final parts = token.split('.');
      if (parts.length != 3) return null;
      final payload =
          utf8.decode(base64Url.decode(base64Url.normalize(parts[1])));
      final data = jsonDecode(payload) as Map<String, dynamic>;
      final v = data['fad'];
      if (v == null) return null;
      final t = v.toString();
      return t.isEmpty ? null : t;
    } catch (_) {
      return null;
    }
  }

  /// Lot C, 11 déc. 2026 : compte Découvrir, contenu public
  /// seulement, aucune fiche membre. Lu dans le jeton, le
  /// serveur reste la seule autorité des permissions.
  bool get estVisiteur => role == 'visiteur';

  /// Lot D : membre chargé de l'accueil, scan de carte hors
  /// ligne. La structure garde le même droit en dépannage.
  bool get estAccueil =>
      role == 'accueil' ||
      role == 'admin_general' ||
      role == 'admin_etablissement';

  Map<String, String> get _headers => _headersWith(_accessToken);

  // Lot 11 : gzip annoncé. Brotli ne l'est pas, le client
  // natif Dart ne le décode pas. Le navigateur annonce
  // lui-même gzip et brotli.
  Map<String, String> _headersWith(String? access) => {
        'Content-Type': 'application/json',
        'Accept-Encoding': 'gzip',
        if (access != null) 'Authorization': 'Bearer $access',
      };

  ApiException _error(int status, String body, {Map<String, String>? entetes}) {
    final delai = entetes == null ? null : _retryAfter(entetes)?.inSeconds;
    try {
      final data = jsonDecode(body);
      if (data is Map && data['erreur'] is String)
        return ApiException(data['erreur'] as String,
            status: status, delaiReessai: delai);
      if (data is Map && data['message'] is String)
        return ApiException(data['message'] as String,
            status: status, delaiReessai: delai);
    } catch (_) {}
    return ApiException('Le serveur a répondu une erreur ($status).',
        status: status, delaiReessai: delai);
  }

  Future<http.Response> _sendWithRefresh(
    Future<http.Response> Function(Map<String, String> headers) send,
  ) async {
    // Sans jeton de rafraîchissement, pas de renouvellement : on
    // envoie une fois et le 401 remonte tel quel, comme avant.
    if (_refreshToken == null) return send(_headers);
    try {
      return await withAuth<http.Response>(
        _authSession,
        (access) async {
          final res = await send(_headersWith(access));
          if (res.statusCode == 401) throw UnauthorizedException(res);
          return res;
        },
        () => _accessToken,
      );
    } on UnauthorizedException catch (e) {
      // Le second essai est aussi en 401 : l'appelant reçoit
      // l'erreur standard, comme avant.
      throw _error(401, e.response.body, entetes: e.response.headers);
    }
  }

  Future<dynamic> _get(String path) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl$path'), headers: headers)
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return jsonDecode(res.body);
  }

  /// GET conditionnel, carte 160, 23 nov. 2026 : envoie
  /// If-None-Match quand un ETag est gardé en local. Renvoie null
  /// quand le serveur répond 304, sinon le corps décodé et le
  /// nouvel ETag. Une 401 remonte comme pour _get, par le
  /// renouvellement de _sendWithRefresh.
  Future<Map<String, dynamic>?> _getSiModifie(String path, String? etag) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(
            Uri.parse('$kApiBaseUrl$path'),
            headers: etag == null || etag.isEmpty
                ? headers
                : {...headers, 'If-None-Match': etag},
          )
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode == 304) return null;
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return {
      'data': jsonDecode(res.body),
      'etag': res.headers['etag'] ?? res.headers['ETag']
    };
  }

  Future<Map<String, dynamic>> _post(
      String path, Map<String, dynamic> body) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .post(Uri.parse('$kApiBaseUrl$path'),
              headers: headers, body: jsonEncode(body))
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Routes d'authentification, carte 46 : envoi direct, sans
  /// en-tête Authorization et sans rejeu après rafraîchissement.
  /// _sendWithRefresh, sur un 401, tente refreshAccess() avec
  /// l'ancien jeton puis rejoue la requête : pour /auth/connexion,
  /// un 401 « Identifiants incorrects » pouvait ainsi réauthentifier
  /// l'ancienne session et écraser les jetons, masquant l'erreur.
  /// Les routes authentifiées gardent _post et son rejeu.
  Future<Map<String, dynamic>> _postAuth(
      String path, Map<String, dynamic> body) async {
    final res = await _client
        .post(Uri.parse('$kApiBaseUrl$path'),
            headers: {'Content-Type': 'application/json'},
            body: jsonEncode(body))
        .timeout(const Duration(seconds: 30));
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  Future<Map<String, dynamic>> _delete(String path,
      [Map<String, dynamic>? body]) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .delete(Uri.parse('$kApiBaseUrl$path'),
              headers: headers, body: body == null ? null : jsonEncode(body))
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  Future<bool> checkHealth() async {
    final data = await _get('/sante');
    return data is Map && data['ok'] == true;
  }

  Future<List<Map<String, dynamic>>> _list(String path) async {
    final data = await _get(path);
    if (data is List) return data.cast<Map<String, dynamic>>();
    return const [];
  }

  String _cheminPage(String path, {int? limite, String? avant}) {
    final params = <String, String>{
      if (limite != null) 'limite': '${limite.clamp(1, 100)}',
      if (avant != null && avant.isNotEmpty) 'avant': avant,
    };
    if (params.isEmpty) return path;
    return '$path?${Uri(queryParameters: params).query}';
  }

  /// Liste publique en cache, lot 11. Première page gardée
  /// en mémoire et sur disque avec ETag. Page suivante au
  /// réseau, sans remplacer la copie de la première.
  Future<List<Map<String, dynamic>>> _listPublique(
    String path,
    String cle, {
    int? limite,
    String? avant,
  }) async {
    final chemin = _cheminPage(path, limite: limite, avant: avant);
    if (avant != null && avant.isNotEmpty) return _list(chemin);
    final enMemoire = _cacheListesMemoire[chemin];
    if (enMemoire != null &&
        DateTime.now().difference(enMemoire.le) < _dureeCacheListe) {
      return List.of(enMemoire.liste);
    }
    SharedPreferences? prefs;
    try {
      prefs = await SharedPreferences.getInstance();
    } catch (_) {}
    List<Map<String, dynamic>> enDisque() {
      try {
        final raw = prefs?.getString('${cle}_cache_json');
        if (raw == null || raw.isEmpty) return const [];
        final data = jsonDecode(raw);
        if (data is List) return data.cast<Map<String, dynamic>>();
      } catch (_) {}
      return const [];
    }

    try {
      final reponse =
          await _getSiModifie(chemin, prefs?.getString('${cle}_etag'));
      if (reponse == null) {
        final liste = enDisque();
        _cacheListesMemoire[chemin] = (le: DateTime.now(), liste: liste);
        return List.of(liste);
      }
      final donnees = reponse['data'];
      final liste = donnees is List
          ? donnees.cast<Map<String, dynamic>>()
          : const <Map<String, dynamic>>[];
      _cacheListesMemoire[chemin] = (le: DateTime.now(), liste: liste);
      try {
        await prefs?.setString('${cle}_cache_json', jsonEncode(liste));
        final etag = reponse['etag'] as String?;
        if (etag != null && etag.isNotEmpty) {
          await prefs?.setString('${cle}_etag', etag);
        }
      } catch (_) {}
      return List.of(liste);
    } on ApiException catch (e) {
      if (e.status == 401) rethrow;
      final liste = enDisque();
      if (liste.isNotEmpty) return liste;
      rethrow;
    } catch (_) {
      final liste = enDisque();
      if (liste.isNotEmpty) return liste;
      rethrow;
    }
  }

  Future<List<Map<String, dynamic>>> fetchEtablissements(
          {int? limite, String? avant}) =>
      _listPublique('/etablissements', 'etablissements',
          limite: limite, avant: avant);
  Future<Map<String, dynamic>> fetchEtablissement(String id) async {
    final data = await _get('/etablissements/$id');
    return data as Map<String, dynamic>;
  }

  /// Actualités, carte 160, 23 nov. 2026 : lecture conditionnelle
  /// avec ETag. Le serveur répond 304 sans corps quand la liste
  /// est inchangée, la copie gardée en local est alors renvoyée.
  /// En cas d'erreur autre qu'une session morte (401), la copie
  /// locale est renvoyée pour que la synchronisation continue
  /// hors ligne. Une 401 remonte toujours, pour ne pas masquer
  /// une session morte. Sans copie locale, l'erreur remonte
  /// comme avant.
  // Lot 11 : 20 par page par défaut, curseur avant.
  // La copie locale ne garde que la première page.
  Future<List<Map<String, dynamic>>> fetchActualites(
      {int limite = 20, String? avant}) async {
    if (avant != null && avant.isNotEmpty) {
      return _list(_cheminPage('/actualites', limite: limite, avant: avant));
    }
    final prefs = await SharedPreferences.getInstance();
    try {
      final reponse = await _getSiModifie(
          _cheminPage('/actualites', limite: limite),
          prefs.getString('actualites_etag'));
      if (reponse == null) return _listeActualitesEnCache(prefs);
      final donnees = reponse['data'];
      final liste = donnees is List
          ? donnees.cast<Map<String, dynamic>>()
          : const <Map<String, dynamic>>[];
      await prefs.setString('actualites_cache_json', jsonEncode(liste));
      final etag = reponse['etag'] as String?;
      if (etag != null && etag.isNotEmpty)
        await prefs.setString('actualites_etag', etag);
      return liste;
    } on ApiException catch (e) {
      if (e.status == 401) rethrow;
      final enCache = _listeActualitesEnCache(prefs);
      if (enCache.isNotEmpty) return enCache;
      rethrow;
    } catch (_) {
      final enCache = _listeActualitesEnCache(prefs);
      if (enCache.isNotEmpty) return enCache;
      rethrow;
    }
  }

  List<Map<String, dynamic>> _listeActualitesEnCache(SharedPreferences prefs) {
    try {
      final raw = prefs.getString('actualites_cache_json');
      if (raw == null || raw.isEmpty) return const [];
      final data = jsonDecode(raw);
      if (data is List) return data.cast<Map<String, dynamic>>();
    } catch (_) {}
    return const [];
  }

  Future<List<Map<String, dynamic>>> fetchEvenements(
          {int? limite, String? avant}) =>
      _listPublique('/evenements', 'evenements',
          limite: limite, avant: avant);

  /// Nom de salle Jitsi d'un événement, 22 nov. 2026 : route
  /// authentifiée, réservée aux inscrits. La liste publique
  /// des événements ne renvoie plus salle_visio.
  Future<String?> fetchSalleVisioEvenement(String evenementId) async {
    final data = await _get(
      '/evenements/${Uri.encodeComponent(evenementId)}/salle-visio',
    );
    if (data is Map<String, dynamic>) {
      final salle = (data['salle_visio'] ?? '').toString();
      return salle.isEmpty ? null : salle;
    }
    return null;
  }

  Future<List<Map<String, dynamic>>> fetchLivres(
          {int? limite, String? avant}) =>
      _listPublique('/livres', 'livres', limite: limite, avant: avant);

  /// Mes livres achetés, GET /moi/achats, tranche T7 :
  /// la route existe côté serveur, elle renvoie id, titre,
  /// auteur, description et format des livres débloqués.
  /// Sans elle, la pastille Mes achats ne peut pas se
  /// remplir sans relire les demandes locales.
  Future<List<Map<String, dynamic>>> fetchMesAchats() => _list('/moi/achats');
  Future<List<Map<String, dynamic>>> fetchEnseignements(
          {int? limite, String? avant}) =>
      _listPublique('/enseignements', 'enseignements',
          limite: limite, avant: avant);

  /// Sélections audio de Parole vivante, GET /selections-audio,
  /// tranche T13 : catalogue public en lecture seule.
  Future<List<Map<String, dynamic>>> fetchSelectionsAudio() =>
      _listPublique('/selections-audio', 'selections_audio');

  /// Documents institutionnels, 1er nov. 2026, version 1 : liste
  /// filtrée côté serveur selon l'établissement du membre.
  Future<List<Map<String, dynamic>>> fetchDocuments() => _list('/documents');

  /// Publication d'un document, structure seulement, périmètre
  /// contrôlé côté serveur. Le fichier, s'il y en a un, doit déjà
  /// être téléversé par /admin/fichiers, comme pour les livres.
  /// Version 2, 9 déc. 2026 : type, statut, signataire,
  /// visibilité, contenu rédigé, note, annexe.
  Future<Map<String, dynamic>> publishDocument(
      {required String titre,
      String? lien,
      String? fichierId,
      String? etablissementId,
      String? type,
      String? statut,
      String? signataire,
      String? visibilite,
      String? contenu,
      String? note,
      String? annexeFichierId}) async {
    final data = await _post('/admin/documents', {
      'titre': titre,
      if (lien != null && lien.isNotEmpty) 'lien': lien,
      if (fichierId != null && fichierId.isNotEmpty) 'fichier_id': fichierId,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (type != null && type.isNotEmpty) 'type': type,
      if (statut != null && statut.isNotEmpty) 'statut': statut,
      if (signataire != null && signataire.isNotEmpty)
        'signataire': signataire,
      if (visibilite != null && visibilite.isNotEmpty)
        'visibilite': visibilite,
      if (contenu != null && contenu.isNotEmpty) 'contenu': contenu,
      if (note != null && note.isNotEmpty) 'note': note,
      if (annexeFichierId != null && annexeFichierId.isNotEmpty)
        'annexe_fichier_id': annexeFichierId,
    });
    return data;
  }

  /// Mise à jour d'un document, mêmes champs que la
  /// publication, version 2, 9 déc. 2026.
  Future<Map<String, dynamic>> updateDocument(String id,
      {String? titre,
      String? lien,
      String? fichierId,
      String? type,
      String? statut,
      String? signataire,
      String? visibilite,
      String? contenu,
      String? note,
      String? annexeFichierId}) async {
    final data = await _put('/admin/documents/$id', {
      if (titre != null) 'titre': titre,
      if (lien != null) 'lien': lien,
      if (fichierId != null) 'fichier_id': fichierId,
      if (type != null) 'type': type,
      if (statut != null) 'statut': statut,
      if (signataire != null) 'signataire': signataire,
      if (visibilite != null) 'visibilite': visibilite,
      if (contenu != null) 'contenu': contenu,
      if (note != null) 'note': note,
      if (annexeFichierId != null) 'annexe_fichier_id': annexeFichierId,
    });
    return data;
  }

  /// Détail d'un document, avec son contenu, version 2.
  Future<Map<String, dynamic>> fetchDocument(String id) async {
    final data = await _get('/documents/$id');
    return data as Map<String, dynamic>;
  }

  /// Une vue sur un document, renvoie le nouveau compteur.
  Future<int> recordDocumentView(String id) async {
    final data = await _post('/documents/$id/vue', {});
    final vues = data['vues'];
    return vues is num ? vues.toInt() : 0;
  }

  /// Octets de l'annexe d'un document, accès vérifié côté
  /// serveur, comme pour le fichier principal.
  Future<List<int>> fetchDocumentAnnexe(String documentId) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/documents/$documentId/annexe'),
              headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Octets du PDF officiel d'un document rédigé, généré côté
  /// serveur. Pour un document importé, la route renvoie 404
  /// et le client télécharge le fichier d'origine.
  Future<List<int>> fetchDocumentPdf(String documentId) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/documents/$documentId/pdf'),
              headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  Future<void> deleteDocument(String id) async {
    await _delete('/admin/documents/$id');
  }

  /// Octets du fichier d'un document, accès vérifié côté serveur
  /// selon la visibilité du document, comme pour un livre acheté.
  Future<List<int>> fetchDocumentFile(String documentId) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/documents/$documentId/fichier'),
              headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Dictionnaire et personnages bibliques, 9 déc. 2026,
  /// maquette validée : contenu servi par le serveur, copie
  /// locale en JSON dans SharedPreferences, motif actualités.
  /// La lecture incrémentale prend ?depuis=, la liste complète
  /// en repli. Sans serveur et sans copie locale, l'erreur
  /// remonte et la page montre le repli local, jamais un
  /// contenu inventé. Une 401 remonte toujours, comme pour
  /// les actualités, pour ne pas masquer une session morte.
  List<MotDictionnaire> _listeMotsDictionnaireEnCache(
      SharedPreferences prefs) {
    try {
      final raw = prefs.getString('dictionnaire_mots_cache_json');
      if (raw == null || raw.isEmpty) return const [];
      final data = jsonDecode(raw);
      if (data is List) {
        return [
          for (final e in data)
            if (e is Map<String, dynamic>) MotDictionnaire.fromJson(e),
        ];
      }
    } catch (_) {}
    return const [];
  }

  List<PersonnageBiblique> _listePersonnagesBibliquesEnCache(
      SharedPreferences prefs) {
    try {
      final raw = prefs.getString('personnages_bibliques_cache_json');
      if (raw == null || raw.isEmpty) return const [];
      final data = jsonDecode(raw);
      if (data is List) {
        return [
          for (final e in data)
            if (e is Map<String, dynamic>) PersonnageBiblique.fromJson(e),
        ];
      }
    } catch (_) {}
    return const [];
  }

  Future<void> _sauverMotsDictionnaireEnCache(
      SharedPreferences prefs, List<MotDictionnaire> mots) async {
    await prefs.setString('dictionnaire_mots_cache_json',
        jsonEncode([for (final m in mots) m.toJson()]));
  }

  Future<void> _sauverPersonnagesBibliquesEnCache(
      SharedPreferences prefs, List<PersonnageBiblique> personnages) async {
    await prefs.setString('personnages_bibliques_cache_json',
        jsonEncode([for (final p in personnages) p.toJson()]));
  }

  Future<({List<MotDictionnaire> mots, bool serveur})>
      _fetchDictionnaireMotsResultat({String? depuis}) async {
    final prefs = await SharedPreferences.getInstance();
    try {
      final chemin = depuis == null || depuis.isEmpty
          ? '/dictionnaire'
          : '/dictionnaire?depuis=${Uri.encodeQueryComponent(depuis)}';
      final lignes = await _list(chemin);
      final recus = [
        for (final l in lignes) MotDictionnaire.fromJson(l),
      ];
      if (depuis == null || depuis.isEmpty) {
        await _sauverMotsDictionnaireEnCache(prefs, recus);
        return (mots: recus, serveur: true);
      }
      final parId = {
        for (final m in _listeMotsDictionnaireEnCache(prefs)) m.id: m,
      };
      for (final m in recus) {
        parId[m.id] = m;
      }
      final fusion = parId.values.toList()
        ..sort((a, b) => a.mot.toLowerCase().compareTo(b.mot.toLowerCase()));
      await _sauverMotsDictionnaireEnCache(prefs, fusion);
      return (mots: fusion, serveur: true);
    } on ApiException catch (e) {
      if (e.status == 401) rethrow;
      final enCache = _listeMotsDictionnaireEnCache(prefs);
      if (enCache.isNotEmpty) return (mots: enCache, serveur: false);
      rethrow;
    } catch (_) {
      final enCache = _listeMotsDictionnaireEnCache(prefs);
      if (enCache.isNotEmpty) return (mots: enCache, serveur: false);
      rethrow;
    }
  }

  Future<List<MotDictionnaire>> fetchDictionnaireMots(
      {String? depuis}) async {
    final resultat = await _fetchDictionnaireMotsResultat(depuis: depuis);
    return resultat.mots;
  }

  Future<({List<PersonnageBiblique> personnages, bool serveur})>
      _fetchPersonnagesBibliquesResultat({String? depuis}) async {
    final prefs = await SharedPreferences.getInstance();
    try {
      final chemin = depuis == null || depuis.isEmpty
          ? '/personnages-bibliques'
          : '/personnages-bibliques?depuis=${Uri.encodeQueryComponent(depuis)}';
      final lignes = await _list(chemin);
      final recus = [
        for (final l in lignes) PersonnageBiblique.fromJson(l),
      ];
      if (depuis == null || depuis.isEmpty) {
        await _sauverPersonnagesBibliquesEnCache(prefs, recus);
        return (personnages: recus, serveur: true);
      }
      final parId = {
        for (final p in _listePersonnagesBibliquesEnCache(prefs)) p.id: p,
      };
      for (final p in recus) {
        parId[p.id] = p;
      }
      final fusion = parId.values.toList()
        ..sort((a, b) => a.nom.toLowerCase().compareTo(b.nom.toLowerCase()));
      await _sauverPersonnagesBibliquesEnCache(prefs, fusion);
      return (personnages: fusion, serveur: true);
    } on ApiException catch (e) {
      if (e.status == 401) rethrow;
      final enCache = _listePersonnagesBibliquesEnCache(prefs);
      if (enCache.isNotEmpty) return (personnages: enCache, serveur: false);
      rethrow;
    } catch (_) {
      final enCache = _listePersonnagesBibliquesEnCache(prefs);
      if (enCache.isNotEmpty) return (personnages: enCache, serveur: false);
      rethrow;
    }
  }

  Future<List<PersonnageBiblique>> fetchPersonnagesBibliques(
      {String? depuis}) async {
    final resultat =
        await _fetchPersonnagesBibliquesResultat(depuis: depuis);
    return resultat.personnages;
  }

  /// Dernière synchronisation du dictionnaire, pour la barre
  /// de synchronisation de la maquette.
  Future<DateTime?> derniereSynchroDictionnaire() async {
    final prefs = await SharedPreferences.getInstance();
    final brut = prefs.getString('dictionnaire_derniere_synchro');
    return brut == null ? null : DateTime.tryParse(brut);
  }

  /// Synchronisation précédente, pour le badge Nouveau : une
  /// entrée créée après cette heure est nouvelle jusqu'à la
  /// synchronisation suivante. Sans synchronisation précédente,
  /// rien n'est nouveau.
  Future<DateTime?> synchroPrecedenteDictionnaire() async {
    final prefs = await SharedPreferences.getInstance();
    final brut = prefs.getString('dictionnaire_synchro_precedente');
    return brut == null ? null : DateTime.tryParse(brut);
  }

  /// Synchronisation du dictionnaire, maquette validée : lecture
  /// incrémentale depuis la dernière synchro, fusion dans la
  /// copie locale. Les horodatages ne bougent que quand le
  /// serveur a répondu pour les deux listes, sinon la prochaine
  /// synchronisation reprend depuis la même borne. Renvoie les
  /// listes fusionnées.
  Future<(List<MotDictionnaire>, List<PersonnageBiblique>)>
      synchroniserDictionnaire() async {
    final prefs = await SharedPreferences.getInstance();
    final derniere = prefs.getString('dictionnaire_derniere_synchro');
    final mots = await _fetchDictionnaireMotsResultat(depuis: derniere);
    final personnages =
        await _fetchPersonnagesBibliquesResultat(depuis: derniere);
    if (mots.serveur && personnages.serveur) {
      final maintenant = DateTime.now().toUtc();
      if (derniere != null && derniere.isNotEmpty) {
        await prefs.setString('dictionnaire_synchro_precedente', derniere);
      }
      await prefs.setString(
          'dictionnaire_derniere_synchro', maintenant.toIso8601String());
    }
    return (mots.mots, personnages.personnages);
  }

  /// Publication d'un mot, structure seulement. Publication
  /// immédiate : visible chez les membres à leur prochaine
  /// synchronisation, pas d'état En attente.
  Future<Map<String, dynamic>> publierMotDictionnaire({
    required String mot,
    required String langueOrigine,
    String? translitteration,
    String? ecritureOriginale,
    required String definition,
    String? reference,
    String? strong,
    String? livre,
  }) {
    return _post('/admin/dictionnaire', {
      'mot': mot,
      'langue_origine': langueOrigine,
      if (translitteration != null && translitteration.isNotEmpty)
        'translitteration': translitteration,
      if (ecritureOriginale != null && ecritureOriginale.isNotEmpty)
        'ecriture_originale': ecritureOriginale,
      'definition': definition,
      if (reference != null && reference.isNotEmpty) 'reference': reference,
      if (strong != null && strong.isNotEmpty) 'strong': strong,
      if (livre != null && livre.isNotEmpty) 'livre': livre,
    });
  }

  Future<Map<String, dynamic>> modifierMotDictionnaire(
    String id, {
    required String mot,
    required String langueOrigine,
    String? translitteration,
    String? ecritureOriginale,
    required String definition,
    String? reference,
    String? strong,
    String? livre,
  }) {
    return _put('/admin/dictionnaire/$id', {
      'mot': mot,
      'langue_origine': langueOrigine,
      if (translitteration != null && translitteration.isNotEmpty)
        'translitteration': translitteration,
      if (ecritureOriginale != null && ecritureOriginale.isNotEmpty)
        'ecriture_originale': ecritureOriginale,
      'definition': definition,
      if (reference != null && reference.isNotEmpty) 'reference': reference,
      if (strong != null && strong.isNotEmpty) 'strong': strong,
      if (livre != null && livre.isNotEmpty) 'livre': livre,
    });
  }

  Future<void> supprimerMotDictionnaire(String id) async {
    await _delete('/admin/dictionnaire/$id');
  }

  /// Publication d'un personnage, structure seulement.
  Future<Map<String, dynamic>> publierPersonnageBiblique({
    required String nom,
    String? periode,
    String? livrePrincipal,
    required String resume,
    String? lecon,
    Map<String, dynamic>? detail,
    String? reference,
    bool? ancienTestament,
    bool? femme,
  }) {
    return _post('/admin/personnages-bibliques', {
      'nom': nom,
      if (periode != null && periode.isNotEmpty) 'periode': periode,
      if (livrePrincipal != null && livrePrincipal.isNotEmpty)
        'livre_principal': livrePrincipal,
      'resume': resume,
      if (lecon != null && lecon.isNotEmpty) 'lecon': lecon,
      if (detail != null) 'detail': detail,
      if (reference != null && reference.isNotEmpty) 'reference': reference,
      if (ancienTestament != null) 'ancien_testament': ancienTestament,
      if (femme != null) 'femme': femme,
    });
  }

  Future<Map<String, dynamic>> modifierPersonnageBiblique(
    String id, {
    required String nom,
    String? periode,
    String? livrePrincipal,
    required String resume,
    String? lecon,
    Map<String, dynamic>? detail,
    String? reference,
    bool? ancienTestament,
    bool? femme,
  }) {
    return _put('/admin/personnages-bibliques/$id', {
      'nom': nom,
      if (periode != null && periode.isNotEmpty) 'periode': periode,
      if (livrePrincipal != null && livrePrincipal.isNotEmpty)
        'livre_principal': livrePrincipal,
      'resume': resume,
      if (lecon != null && lecon.isNotEmpty) 'lecon': lecon,
      if (detail != null) 'detail': detail,
      if (reference != null && reference.isNotEmpty) 'reference': reference,
      if (ancienTestament != null) 'ancien_testament': ancienTestament,
      if (femme != null) 'femme': femme,
    });
  }

  Future<void> supprimerPersonnageBiblique(String id) async {
    await _delete('/admin/personnages-bibliques/$id');
  }

  /// Annonces audio, 29 oct. 2026 : cartes façon Wave sur l'accueil.
  /// Table serveur séparée des enseignements, jamais réutilisée
  /// pour eux. La création et le retrait sont réservés au rôle
  /// administrateur général côté serveur.
  Future<List<Map<String, dynamic>>> fetchAnnoncesAudio() =>
      _list('/annonces-audio');

  /// Liste administrateur, 30 oct. 2026 : comme la lecture membres,
  /// plus les annonces programmées, avec leur date prévue.
  Future<List<Map<String, dynamic>>> fetchAnnoncesAudioAdmin() =>
      _list('/admin/annonces-audio');

  /// Liste administrateur des actualités, 30 oct. 2026 : comme la
  /// lecture membres, plus les actualités programmées.
  Future<List<Map<String, dynamic>>> fetchActualitesAdmin() =>
      _list('/admin/actualites');

  Future<Map<String, dynamic>> createAnnonceAudio(
      {required String titre,
      String? texte,
      String? audioId,
      String? lienAudio,
      String? etablissementId,
      DateTime? programmeeLe,
      String? categorie,
      String? audience,
      bool? epingle,
      bool? brouillon,
      bool? notifier,
      String? orateur,
      String? duree}) {
    return _post('/admin/annonces-audio', {
      'titre': titre,
      if (texte != null && texte.isNotEmpty) 'texte': texte,
      if (audioId != null && audioId.isNotEmpty) 'audio_id': audioId,
      if (lienAudio != null && lienAudio.isNotEmpty) 'lien_audio': lienAudio,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (programmeeLe != null) 'programmee_le': programmeeLe.toIso8601String(),
      if (categorie != null) 'categorie': categorie,
      if (audience != null) 'audience': audience,
      if (epingle != null) 'epingle': epingle,
      if (brouillon != null) 'brouillon': brouillon,
      if (notifier != null) 'notifier': notifier,
      if (orateur != null && orateur.isNotEmpty) 'orateur': orateur,
      if (duree != null && duree.isNotEmpty) 'duree': duree,
    });
  }

  /// Modification de la programmation d'une annonce audio, 30 oct.
  /// 2026 : une date future programme, annulerProgrammation remet
  /// la publication immédiate (nul explicite côté serveur).
  Future<void> updateAnnonceAudio(String id,
      {DateTime? programmeeLe,
      bool annulerProgrammation = false,
      bool? brouillon}) async {
    await _put('/admin/annonces-audio/$id', {
      if (annulerProgrammation)
        'programmee_le': null
      else if (programmeeLe != null)
        'programmee_le': programmeeLe.toIso8601String(),
      if (brouillon != null) 'brouillon': brouillon,
    });
  }

  Future<void> deleteAnnonceAudio(String id) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .delete(Uri.parse('$kApiBaseUrl/admin/annonces-audio/$id'),
              headers: headers)
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
  }

  /// Cartes vidéo, 30 oct. 2026 : cartes façon « Regardez la
  /// vidéo ! », téléphone seulement. Table serveur séparée,
  /// liens lus dans l'application, aucune vidéo stockée.
  /// La création, la modification et le retrait sont réservés
  /// au rôle administrateur général côté serveur.
  Future<List<Map<String, dynamic>>> fetchCartesVideo() =>
      _list('/cartes-video');

  /// Liste administrateur des cartes vidéo, 30 oct. 2026.
  Future<List<Map<String, dynamic>>> fetchCartesVideoAdmin() =>
      _list('/admin/cartes-video');

  Future<Map<String, dynamic>> createCarteVideo(
      {required String titre,
      String? explication,
      required String lienVideo,
      String? etablissementId,
      DateTime? programmeeLe,
      String? miniatureId,
      String? categorie,
      String? audience,
      bool? epingle,
      bool? brouillon,
      bool? notifier}) {
    return _post('/admin/cartes-video', {
      'titre': titre,
      if (explication != null && explication.isNotEmpty)
        'explication': explication,
      'lien_video': lienVideo,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (programmeeLe != null) 'programmee_le': programmeeLe.toIso8601String(),
      if (miniatureId != null && miniatureId.isNotEmpty)
        'miniature_id': miniatureId,
      if (categorie != null) 'categorie': categorie,
      if (audience != null) 'audience': audience,
      if (epingle != null) 'epingle': epingle,
      if (brouillon != null) 'brouillon': brouillon,
      if (notifier != null) 'notifier': notifier,
    });
  }

  Future<void> updateCarteVideo(String id,
      {String? titre,
      String? explication,
      String? lienVideo,
      String? etablissementId,
      DateTime? programmeeLe,
      String? miniatureId,
      String? categorie,
      String? audience,
      bool? epingle,
      bool? brouillon,
      bool? notifier}) async {
    await _put('/admin/cartes-video/$id', {
      if (titre != null) 'titre': titre,
      if (explication != null) 'explication': explication,
      if (lienVideo != null) 'lien_video': lienVideo,
      if (etablissementId != null) 'etablissement_id': etablissementId,
      if (programmeeLe != null)
        'programmee_le': programmeeLe.toIso8601String(),
      if (miniatureId != null) 'miniature_id': miniatureId,
      if (categorie != null) 'categorie': categorie,
      if (audience != null) 'audience': audience,
      if (epingle != null) 'epingle': epingle,
      if (brouillon != null) 'brouillon': brouillon,
      if (notifier != null) 'notifier': notifier,
    });
  }

  Future<void> deleteCarteVideo(String id) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .delete(Uri.parse('$kApiBaseUrl/admin/cartes-video/$id'),
              headers: headers)
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
  }

  Future<List<Map<String, dynamic>>> fetchBureau({String? etablissementId}) {
    final suffixe = etablissementId == null || etablissementId.isEmpty
        ? ''
        : '?etablissement_id=${Uri.encodeQueryComponent(etablissementId)}';
    return _list('/bureau$suffixe');
  }

  /// Liste complète du Bureau pour l'administrateur général, avec
  /// id, contact réel et établissement. Les membres ordinaires
  /// passent toujours par la route publique, sans id.
  Future<List<Map<String, dynamic>>> fetchBureauAdmin() =>
      _list('/admin/bureau');

  Future<Map<String, dynamic>> creerBureau(Map<String, dynamic> corps) =>
      _post('/admin/bureau', corps);

  Future<Map<String, dynamic>> modifierBureau(
      String id, Map<String, dynamic> corps) async {
    final res = await _sendWithRefresh((headers) => _client
        .patch(Uri.parse('$kApiBaseUrl/admin/bureau/$id'),
            headers: headers, body: jsonEncode(corps))
        .timeout(const Duration(seconds: 30)));
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    throw ApiException('Réponse inattendue du serveur.');
  }

  Future<void> supprimerBureau(String id) async {
    final res = await _sendWithRefresh((headers) => _client
        .delete(Uri.parse('$kApiBaseUrl/admin/bureau/$id'), headers: headers)
        .timeout(const Duration(seconds: 30)));
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
  }

  /// Import autonome des membres du Bureau, 3 nov. 2026.
  /// Analyse d'abord, sans création : le serveur lit le Word
  /// .docx ou le PDF texte et renvoie l'aperçu, avec les
  /// correspondances appliquées et les lignes rejetées.
  Future<Map<String, dynamic>> analyserBureauImport(
      List<int> bytes, String filename) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/bureau/analyser'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return req.send().timeout(const Duration(seconds: 60));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    throw ApiException('Le serveur n’a pas renvoyé d’aperçu pour ce fichier.');
  }

  /// Création des lignes validées dans l'aperçu, après le
  /// choix explicite de l'administrateur général. Aucun compte
  /// membre, aucune carte, aucun paiement n'est créé.
  Future<Map<String, dynamic>> importBureau(List<Map<String, dynamic>> lignes,
          {String? etablissementId}) =>
      _post('/admin/bureau/import', {
        'lignes': lignes,
        if (etablissementId != null && etablissementId.isNotEmpty)
          'etablissement_id': etablissementId
      });

  /// Configuration pilotée par le serveur (modèle Desjardins, 27 oct.
  /// 2026) : textes d'accueil, libellés, messages, activation des
  /// sections. En cas d'erreur, on renvoie un objet vide : l'appelant
  /// garde alors la dernière configuration locale, ou les défauts.
  Future<Map<String, dynamic>> fetchConfig() async {
    try {
      final data = await _get('/config');
      if (data is Map<String, dynamic>) return data;
    } catch (_) {}
    return const {};
  }

  /// Média Chrétien, lot A : lien Facebook de la structure,
  /// champ de configuration serveur, vide tant qu'il n'est
  /// pas renseigné. Réservé à l'administrateur général.
  Future<Map<String, dynamic>> definirLienFacebookMedia(String lien) =>
      _put('/admin/config', {'media_facebook_url': lien.trim()});

  /// Calendrier éditorial Média Chrétien, structure seulement.
  Future<Map<String, dynamic>> fetchCalendrierMedia() async {
    final data = await _get('/admin/media-chretien/calendrier');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Direct automatique Média Chrétien, 11 déc. 2026 : état
  /// détecté côté serveur avec cache, liens YouTube et
  /// Facebook, prochain direct programmé, rediffusions.
  Future<Map<String, dynamic>> fetchDirectsMedia() async {
    final data = await _get('/media-chretien/directs');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Liens YouTube et Facebook de Média Chrétien, champs de
  /// configuration serveur renseignés par défaut. Réservé à
  /// l'administrateur général. Vide rétablit le défaut.
  Future<Map<String, dynamic>> definirLiensMedia({
    required String youtube,
    required String facebook,
  }) =>
      _put('/admin/config', {
        'media_youtube_url': youtube.trim(),
        'media_facebook_url': facebook.trim(),
      });

  /// Chat du direct, lecture membres. La vue modération,
  /// messages masqués compris, est réservée à la structure
  /// côté serveur.
  Future<Map<String, dynamic>> fetchMessagesDirectMedia({
    bool moderation = false,
  }) async {
    final data = await _get(
      '/media-chretien/directs/messages${moderation ? '?moderation=1' : ''}',
    );
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Envoi au chat du direct, membre connecté.
  Future<Map<String, dynamic>> envoyerMessageDirectMedia(String texte) =>
      _post('/media-chretien/directs/messages', {'texte': texte.trim()});

  /// Masquer ou restaurer un message du chat, structure
  /// seulement, route admin.
  Future<Map<String, dynamic>> modererMessageDirectMedia(
    String id,
    bool masque,
  ) =>
      _patch('/admin/media-chretien/directs/messages/$id', {'masque': masque});

  /// Configuration design pilotée par le serveur, carte 47, 6 nov.
  /// 2026 : couleurs, titres d'accueil et ordre de la barre du bas.
  /// En cas d'erreur, on renvoie un objet vide : l'appelant garde
  /// alors la dernière configuration locale, ou les défauts.
  Future<Map<String, dynamic>> fetchDesignConfig() async {
    try {
      final data = await _get('/config/design');
      if (data is Map<String, dynamic>) return data;
    } catch (_) {}
    return const {};
  }

  /// Contrôle admin fond blanc, lot 2 du 11 déc. 2026.
  /// Réservé côté serveur à l'administrateur général, route
  /// PUT /admin/design existante. Lecture avant, envoi du
  /// seul corps fondBlancDesignPayload, une seule clé fond,
  /// puis relecture après pour vérification affichée. Aucune
  /// autre clé ne part d'ici. Les erreurs remontent, rien
  /// n'est avalé, la vérification ne peut pas être fausse.
  Future<({Map<String, dynamic> avant, Map<String, dynamic> apres})>
      appliquerFondBlancDesignServeur() async {
    final avantBrut = await _get('/config/design');
    final avant =
        avantBrut is Map<String, dynamic> ? avantBrut : <String, dynamic>{};
    await _put(
      '/admin/design',
      Map<String, dynamic>.from(fondBlancDesignPayload),
    );
    final apresBrut = await _get('/config/design');
    final apres =
        apresBrut is Map<String, dynamic> ? apresBrut : <String, dynamic>{};
    return (avant: avant, apres: apres);
  }


  /// Configuration de version pilotée par le serveur, 16 nov. 2026 :
  /// configVersion, minAppVersion et updateUrl, sur /api/config.
  /// En cas d'erreur, on renvoie un objet vide : l'appelant garde
  /// alors la dernière configuration locale, ou les défauts.
  /// ETag, carte 160, 23 nov. 2026 : sur 304, la configuration
  /// est inchangée, on renvoie vide comme sur une erreur, et
  /// l'appelant garde sa dernière configuration locale.
  Future<Map<String, dynamic>> fetchVersionConfig() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final reponse = await _getSiModifie(
          '/api/config', prefs.getString('version_config_etag'));
      if (reponse == null) return const {};
      final data = reponse['data'];
      if (data is Map<String, dynamic>) {
        final etag = reponse['etag'] as String?;
        if (etag != null && etag.isNotEmpty)
          await prefs.setString('version_config_etag', etag);
        return data;
      }
    } catch (_) {}
    return const {};
  }

  Future<Map<String, dynamic>> login(String identifiant, String motDePasse,
      {bool rememberMe = true}) async {
    _persistTokens = rememberMe;
    final data = await _postAuth('/auth/connexion', {
      'identifiant': identifiant,
      'mot_de_passe': motDePasse,
    });
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  Future<Map<String, dynamic>> register({
    required String nomComplet,
    required String motDePasse,
    required String email,
    String? telephone,
    String? etablissementId,
    String? fonction,
    String? dateNaissance,
    // Pays de résidence, cartes 64 et 127, 6 nov. 2026 : envoyé tel
    // quel, liste fermée kPaysResidence côté application. Le serveur
    // le stocke depuis la carte 127, en majuscules, carte 125.
    String? paysResidence,
    // Lot C, 11 déc. 2026 : parcours explicite, decouvrir
    // pour le compte visiteur sans matricule, membre pour la
    // demande d'adhésion validée par le Bureau.
    String? parcours,
  }) async {
    final data = await _postAuth('/auth/inscription', {
      if (parcours != null && parcours.isNotEmpty) 'parcours': parcours,
      'nom_complet': nomComplet,
      'mot_de_passe': motDePasse,
      // E-mail obligatoire, 7 déc. 2026 : toujours envoyé, le
      // serveur refuse l'inscription sans e-mail.
      'email': email,
      if (telephone != null && telephone.isNotEmpty) 'telephone': telephone,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (fonction != null && fonction.isNotEmpty) 'fonction': fonction,
      if (dateNaissance != null && dateNaissance.isNotEmpty)
        'date_naissance': dateNaissance,
      if (paysResidence != null && paysResidence.isNotEmpty)
        'pays_residence': paysResidence,
    });
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  /// Vérification d'e-mail à l'inscription, MO-25, 22 nov. 2026 :
  /// quand POST /auth/inscription renvoie 202 avec
  /// verification_requise, l'écran de vérification appelle ici
  /// avec le code à 6 chiffres. Les jetons renvoyés sont
  /// enregistrés comme après login(), et la réponse est rendue.
  Future<Map<String, dynamic>> verifierEmail(
      {required String email, required String code}) async {
    final data =
        await _postAuth('/auth/verifier-email', {'email': email, 'code': code});
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  /// Renvoi du code de vérification d'e-mail, MO-25.
  Future<void> renvoyerCodeVerification(String email) async {
    await _postAuth('/auth/renvoyer-code-verification', {'email': email});
  }

  /// Double authentification à la connexion, MO-25, 22 nov. 2026 :
  /// quand POST /auth/connexion renvoie 200 avec
  /// double_authentification_requise et un identifiant, l'écran
  /// de saisie du code appelle ici. Les jetons renvoyés sont
  /// enregistrés comme après login().
  Future<Map<String, dynamic>> connexion2fa(
      {required String identifiant, required String code}) async {
    final data = await _postAuth(
        '/auth/connexion-2fa', {'identifiant': identifiant, 'code': code});
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  /// Connexion Google, 5 déc. 2026 : envoie le jeton d'identité
  /// Google à POST /auth/google, qui le fait vérifier par
  /// Google avant de délivrer les jetons de la structure.
  /// Les jetons renvoyés sont enregistrés comme après login().
  /// Sur 409, un compte existe déjà avec cet e-mail : jamais
  /// de fusion silencieuse, le membre choisit de lier ou de
  /// créer un compte séparé. Sur 422, le nom complet Google
  /// est incomplet, à saisir avant de réessayer.
  Future<Map<String, dynamic>> connexionGoogle({
    required String idToken,
    String? nomComplet,
    String? choix,
    String? motDePasse,
    bool rememberMe = true,
  }) async {
    _persistTokens = rememberMe;
    final data = await _postAuth('/auth/google', {
      'id_token': idToken,
      if (nomComplet != null && nomComplet.isNotEmpty) 'nom_complet': nomComplet,
      if (choix != null) 'choix': choix,
      if (motDePasse != null) 'mot_de_passe': motDePasse,
    });
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  /// Double authentification, activation pour un administrateur,
  /// MO-25 : renvoie otpauth_url, à afficher en QR, et le secret
  /// le cas échéant. Routes serveur :
  /// /auth/double-authentification/activer, confirmer, desactiver.
  Future<Map<String, dynamic>> demanderActivation2fa() async {
    final data = await _post('/auth/double-authentification/activer', {});
    return data;
  }

  /// Confirmation de l'activation par le code à 6 chiffres.
  Future<void> confirmerActivation2fa(String code) async {
    await _post('/auth/double-authentification/confirmer', {'code': code});
  }

  /// Désactivation par le code à 6 chiffres.
  Future<void> desactiver2fa(String code) async {
    await _post('/auth/double-authentification/desactiver', {'code': code});
  }

  /// État réel de la double authentification côté serveur,
  /// 3 déc. 2026, pour l'interrupteur des Paramètres : vrai
  /// quand elle est active, faux sinon. Évite l'interrupteur
  /// gardé seulement sur l'appareil, qui se désynchronisait.
  Future<bool> etat2fa() async {
    final data = await _get('/auth/double-authentification/etat');
    return data is Map && data['double_authentification_active'] == true;
  }

  /// Renouvellement de session, 21 nov. 2026 : un seul
  /// renouvellement à la fois, tentatives limitées avec délai et
  /// gigue, respect de Retry-After, déconnexion propre seulement
  /// sur 401/403 définitif. Voir lib/auth_session.dart.
  Future<bool> refreshAccess() async {
    final frais = await _authSession.refresh();
    return frais != null;
  }

  /// Un appel de renouvellement : 401/403 définitif, 429/5xx/
  /// réseau transitoire avec Retry-After quand le serveur l'envoie.
  Future<TokenPair> _appelRafraichir(String refresh) async {
    http.Response res;
    try {
      res = await _client
          .post(Uri.parse('$kApiBaseUrl/auth/rafraichir'),
              headers: {'Content-Type': 'application/json'},
              body: jsonEncode({'refresh': refresh}))
          .timeout(const Duration(seconds: 30));
    } catch (e) {
      throw RefreshTransient(e);
    }
    if (res.statusCode == 401 || res.statusCode == 403) {
      throw RefreshRejected();
    }
    if (res.statusCode == 429) {
      throw RefreshTransient(null, _retryAfter(res.headers));
    }
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw RefreshTransient(null);
    }
    final data = jsonDecode(res.body) as Map<String, dynamic>;
    final access = data['access'];
    final nouveauRefresh = data['refresh'];
    if (access is! String || nouveauRefresh is! String) {
      throw RefreshTransient(null);
    }
    return (access: access, refresh: nouveauRefresh);
  }

  /// Retry-After du serveur (429), en secondes, null si absent.
  Duration? _retryAfter(Map<String, String> entetes) {
    final raw = entetes['retry-after'];
    if (raw == null) return null;
    final secondes = int.tryParse(raw.trim());
    if (secondes == null || secondes < 0) return null;
    return Duration(seconds: secondes);
  }

  /// Photo de profil du membre, 28 oct. 2026 : la photo est
  /// envoyée au serveur, pour qu'elle réapparaisse à la prochaine
  /// connexion, au lieu de disparaître avec la déconnexion, quand
  /// elle n'existait que sur le téléphone. Renvoie la photo
  /// enregistrée côté serveur, en data URL, ou null si retirée.
  Future<String?> uploadMemberPhoto(String? photoDataUrl) async {
    final data = await _post('/moi/photo', {'photo': photoDataUrl});
    final photo = data['photo'];
    return photo is String ? photo : null;
  }

  /// Signature de l'administrateur, carte 96, 8 nov. 2026 : la
  /// signature est gardée côté serveur, en base, pour suivre
  /// l'administrateur sur tous ses appareils et apparaître sur
  /// l'attestation ouverte par le membre. Renvoie la signature
  /// enregistrée côté serveur, en data URL PNG, ou null.
  Future<String?> fetchSignatureAdmin() async {
    final data = await _get('/moi/signature');
    final signature = data['signature'];
    return signature is String && signature.isNotEmpty ? signature : null;
  }

  /// Enregistre ou remplace sa propre signature côté serveur.
  /// Renvoie faux si le serveur la refuse, sans jamais lever
  /// d'exception pour l'interface, la copie locale reste alors
  /// en place et la synchronisation sera retentée à l'ouverture.
  Future<bool> saveSignatureAdmin(String signatureDataUrl) async {
    try {
      await _post('/moi/signature', {'signature': signatureDataUrl});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Supprime sa propre signature côté serveur. Renvoie faux si
  /// le serveur refuse, sans lever d'exception pour l'interface.
  Future<bool> deleteSignatureAdmin() async {
    try {
      await _delete('/moi/signature');
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Signature d'un signataire, par son matricule, pour
  /// l'affichage d'un document : le serveur ne la donne qu'à un
  /// administrateur, ou au membre à qui ce signataire a délivré
  /// une attestation. Renvoie null hors de ces cas, sans lever.
  Future<String?> fetchSignatureSignataire(String matricule) async {
    try {
      final data = await _get('/moi/signatures/$matricule');
      final signature = data['signature'];
      return signature is String && signature.isNotEmpty ? signature : null;
    } catch (_) {
      return null;
    }
  }

  /// Modification de sa propre fonction, POST /moi/fonction.
  /// La fonction est alors gardée côté serveur, comme la photo,
  /// et survit à la déconnexion. Renvoie faux si le serveur la
  /// refuse, sans jamais lever d'exception pour l'interface.
  Future<bool> updateFonction(String fonction) async {
    try {
      await _post('/moi/fonction', {'fonction': fonction});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Établissement affilié modifiable par le membre lui-même,
  /// carte 129, 11 nov. 2026 : POST /moi/etablissement, bureau
  /// national compris, le nom est résolu côté serveur. Null
  /// veut dire Autre, sans identifiant serveur, comme à
  /// l'inscription. Renvoie faux si le serveur refuse, sans
  /// jamais lever d'exception pour l'interface.
  Future<bool> updateMonEtablissement(String? etablissement) async {
    try {
      await _post('/moi/etablissement', {'etablissement': etablissement});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Lot E : même route, réponse complète. Le serveur crée
  /// une demande de transfert, il ne déplace plus directement.
  Future<Map<String, dynamic>?> demanderChangementEtablissement(
      String? etablissement,
      {String? motif}) async {
    try {
      return await _post('/moi/etablissement', {
        'etablissement': etablissement,
        if (motif != null && motif.isNotEmpty) 'motif': motif,
      });
    } catch (_) {
      return null;
    }
  }

  /// Nom complet du membre, T11, 26 nov. 2026 : POST /moi/nom,
  /// même patron que la fonction. Renvoie faux si le serveur le
  /// refuse, sans jamais lever d'exception pour l'interface.
  Future<bool> updateNom(String nomComplet) async {
    try {
      await _post('/moi/nom', {'nom_complet': nomComplet});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Ville du membre, T11, 26 nov. 2026 : POST /moi/ville, même
  /// patron que le nom. Renvoie faux si le serveur la refuse,
  /// sans jamais lever d'exception pour l'interface.
  Future<bool> updateVille(String ville) async {
    try {
      await _post('/moi/ville', {'ville': ville});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Groupe sanguin du membre, 6 déc. 2026 : POST
  /// /moi/groupe-sanguin, même patron que la ville. Chaîne
  /// vide pour effacer. Renvoie faux si le serveur le refuse,
  /// sans jamais lever d'exception pour l'interface.
  Future<bool> updateGroupeSanguin(String groupeSanguin) async {
    try {
      await _post('/moi/groupe-sanguin', {'groupe_sanguin': groupeSanguin});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Changement d'e-mail, T11, 26 nov. 2026 : le code est envoyé
  /// à la nouvelle adresse avant le changement, puis confirmé.
  /// La demande répond faux sans SMTP (503) ou sur un e-mail déjà
  /// pris (409) ; la confirmation répond faux sur un code
  /// invalide ou expiré. Jamais d'exception pour l'interface.
  Future<bool> demanderChangementEmail(String email) async {
    try {
      await _post('/moi/email/demander', {'email': email});
      return true;
    } catch (_) {
      return false;
    }
  }

  Future<bool> confirmerChangementEmail(String email, String code) async {
    try {
      await _post('/moi/email/confirmer', {'email': email, 'code': code});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Fusion de comptes, lot C comptes, 12 déc. 2026 : le
  /// compte connecté, e-mail vérifié, demande un code pour
  /// l'ancien compte sans e-mail, identifié par son numéro.
  /// La réponse du serveur est générique, elle ne dit pas si
  /// le numéro porte un compte. Les erreurs partent en
  /// ApiException, l'écran les montre telles quelles.
  Future<Map<String, dynamic>> demanderFusionComptes(String telephone) =>
      _post('/moi/fusion-comptes/demander', {'telephone': telephone});

  /// Code vérifié : le serveur rend la comparaison des deux
  /// comptes et un jeton de confirmation à usage unique.
  Future<Map<String, dynamic>> verifierFusionComptes({
    required String demandeId,
    required String code,
  }) =>
      _post('/moi/fusion-comptes/verifier', {
        'demande_id': demandeId,
        'code': code,
      });

  /// Confirmation avec le mot de passe du compte e-mail. La
  /// fusion rend les jetons du compte gardé, enregistrés
  /// comme après une connexion, l'ancien doublon est parti.
  Future<Map<String, dynamic>> confirmerFusionComptes({
    required String jetonConfirmation,
    required String motDePasse,
  }) async {
    final data = await _post('/moi/fusion-comptes/confirmer', {
      'jeton_confirmation': jetonConfirmation,
      'mot_de_passe': motDePasse,
    });
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String) {
      await _saveRefresh(data['refresh'] as String);
    }
    return data;
  }

  Future<Map<String, dynamic>> fetchMoi() async {
    final data = await _get('/moi');
    return data as Map<String, dynamic>;
  }

  /// Lot C : conversion visiteur vers membre, même compte.
  /// Demande d'adhésion avec établissement, validation du
  /// Bureau, matricule après validation seulement.
  Future<Map<String, dynamic>> demanderAdhesion({
    required String etablissementId,
    String? fonction,
  }) =>
      _post('/moi/demande-membre', {
        'etablissement_id': etablissementId,
        if (fonction != null && fonction.isNotEmpty) 'fonction': fonction,
      });

  /// Lot D : QR de carte signé par le serveur, Ed25519,
  /// vérifiable hors ligne par l'application d'accueil.
  Future<String?> fetchCarteQr() async {
    try {
      final data = await _get('/moi/carte-qr');
      if (data is Map<String, dynamic>) {
        final qr = (data['qr'] ?? '').toString();
        return qr.isEmpty ? null : qr;
      }
    } catch (_) {
      // Hors ligne ou serveur ancien : la carte garde son QR
      // d'adresse de vérification, comme avant le lot D.
    }
    return null;
  }

  /// Carte physique optionnelle, modèle Apple : lecture de
  /// la dernière demande du membre. La carte numérique et
  /// son QR ne passent pas par ici.
  Future<Map<String, dynamic>> fetchDemandeCartePhysique() async {
    final data = await _get('/moi/carte-physique');
    if (data is Map<String, dynamic>) return data;
    if (data is Map) return Map<String, dynamic>.from(data);
    return <String, dynamic>{};
  }

  /// Crée la demande de retrait au siège, ou renvoie la
  /// demande active existante. Aucun montant n'est envoyé.
  Future<Map<String, dynamic>> createDemandeCartePhysique() =>
      _post('/moi/carte-physique', {});

  /// Lot D : cache d'accueil, clé publique, membres,
  /// révocations, événements. Rôle accueil seulement, le
  /// serveur refuse les autres comptes.
  Future<Map<String, dynamic>> fetchCacheAccueil() async {
    final data = await _get('/accueil/cache');
    return data as Map<String, dynamic>;
  }

  /// Lot D : synchronisation des présences scannées hors
  /// ligne. Le serveur rend les identifiants acceptés et son
  /// heure de réception, la file locale retire les acceptés.
  Future<Map<String, dynamic>> envoyerPresencesAccueil(
          List<Map<String, dynamic>> presences) =>
      _post('/accueil/presences', {'presences': presences});

  /// Stories de 24 heures, 17 nov. 2026 : liste des stories
  /// actives, avec leurs liens signés temporaires. Sans clés R2
  /// côté serveur, la liste est vide, jamais une erreur.
  /// Réécriture 22 nov. 2026 : ne lève jamais d'erreur et ne
  /// dépasse jamais 10 secondes. La bande des stories ne peut
  /// donc jamais retenir l'accueil : en échec ou en lenteur, la
  /// liste est simplement vide et l'accueil s'affiche.
  Future<List<Map<String, dynamic>>> fetchStories() async {
    try {
      final data = await _get('/stories').timeout(const Duration(seconds: 10));
      if (data is Map<String, dynamic> && data['stories'] is List) {
        // Chaque ligne est vérifiée séparément, réécriture 22 nov.
        // 2026, expert : une ligne qui n'est pas un objet est
        // écartée, jamais toute la liste.
        final lignes = <Map<String, dynamic>>[];
        for (final ligne in data['stories'] as List) {
          if (ligne is Map<String, dynamic>) lignes.add(ligne);
        }
        return lignes;
      }
      return const [];
    } catch (_) {
      return const [];
    }
  }

  /// Publication d'une story par la structure, POST /stories en
  /// multipart (photo compressée côté application, vidéo courte
  /// telle quelle). Réservé aux administrateurs côté serveur.
  /// Verset facultatif, texte et référence, stockés sur la story
  /// pour la lecture à voix haute dans la visionneuse.
  /// Type MIME explicite du fichier, piège 415, 28 nov. 2026 :
  /// sans lui, chaque MP4 part en audio/mp4 par défaut, et le
  /// serveur le refuse quand sa marque n'est pas M4A ou M4B.
  Future<Map<String, dynamic>> publierStory(
      {required List<int> bytes,
      required String filename,
      required String type,
      String? contentType,
      String? etablissementId,
      String? versetTexte,
      String? versetReference,
      // Vrai quand le verset est déjà dans l'image, stories
      // Verset seulement : le visualiseur n'affiche alors pas
      // le texte une deuxième fois en dessous.
      bool? versetIntegre}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse(
            '$kApiBaseUrl/stories?type=$type${etablissementId == null ? '' : '&etablissement_id=$etablissementId'}'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      if (versetTexte != null && versetTexte.trim().isNotEmpty) {
        req.fields['verset_texte'] = versetTexte.trim();
      }
      if (versetReference != null && versetReference.trim().isNotEmpty) {
        req.fields['verset_reference'] = versetReference.trim();
      }
      if (versetIntegre == true) req.fields['verset_integre'] = '1';
      req.files.add(http.MultipartFile.fromBytes(
        'fichier',
        bytes,
        filename: filename,
        contentType:
            contentType == null ? null : MediaType.parse(contentType),
      ));
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Suppression d'une story par la structure, DELETE /stories/:id.
  Future<Map<String, dynamic>> supprimerStory(String id) =>
      _delete('/stories/$id');

  /// Prier avec l'auteur d'une story, POST /stories/:id/prier.
  /// Idempotent : une seule prière par membre et par story. Rend
  /// le compteur et ai_je_prie.
  Future<Map<String, dynamic>> prierStory(String id) =>
      _post('/stories/$id/prier', {});

  /// Prières d'une story, GET /stories/:id/prieres : compteur et
  /// ai_je_prie. Lecture seule, sans écriture en base. Ne lève
  /// jamais, la visionneuse montre le bouton sans compteur quand
  /// la lecture échoue.
  Future<Map<String, dynamic>> prieresStory(String id) async {
    try {
      final data = await _get('/stories/$id/prieres');
      if (data is Map<String, dynamic>) return data;
      return const {};
    } catch (_) {
      return const {};
    }
  }

  /// Réponse audio de prière privée, POST /stories/:id/reponse-audio
  /// en multipart, 30 s au plus, remise seulement à l'auteur de
  /// la story, jamais publique.
  Future<Map<String, dynamic>> repondreAudioStory({
    required String id,
    required List<int> bytes,
    required String filename,
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse('$kApiBaseUrl/stories/$id/reponse-audio'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Témoignages vidéo, 17 nov. 2026 : fil des témoignages approuvés,
  /// mes témoignages avec leur statut, et la file de modération pour
  /// le Bureau. Sans clés R2 côté serveur, les listes sont vides,
  /// jamais une erreur.
  Future<Map<String, dynamic>> fetchTemoignages() async {
    final data = await _get('/temoignages');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Publication d'un témoignage par le membre, POST /temoignages en
  /// multipart : texte seul accepté, ou texte avec une photo, une
  /// vidéo ou un audio. Le témoignage part en attente de validation
  /// par le Bureau, jamais direct.
  Future<Map<String, dynamic>> publierTemoignage(
      {List<int>? bytes, String? filename, String? texte}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req =
          http.MultipartRequest('POST', Uri.parse('$kApiBaseUrl/temoignages'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      if (texte != null) req.fields['texte'] = texte;
      if (bytes != null)
        req.files.add(http.MultipartFile.fromBytes('fichier', bytes,
            filename: filename ?? 'temoignage'));
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Modération d'un témoignage par le Bureau, PUT /temoignages/:id/moderer.
  Future<Map<String, dynamic>> modererTemoignage(String id, String statut) =>
      _put('/temoignages/$id/moderer', {'statut': statut});

  /// Suppression d'un témoignage, DELETE /temoignages/:id : son auteur,
  /// ou le Bureau dans son périmètre, le serveur vérifie.
  Future<Map<String, dynamic>> supprimerTemoignage(String id) =>
      _delete('/temoignages/$id');

  /// Mur des membres, carte 174, refonte totale tranche 2,
  /// carte 176, 24 nov. 2026 : les publications des membres,
  /// les plus récentes d'abord, avec leurs nombres de J'aime et
  /// de commentaires et mon J'aime. Lecture seule, jamais
  /// d'écriture sur un GET.
  /// Nouvelle Connexion, tranche T3, 26 nov. 2026 : catégorie,
  /// recherche (3 caractères au moins) et curseur de pagination,
  /// selon la conception du mur v2, section 3.
  Future<Map<String, dynamic>> fetchMur({
    String? categorie,
    String? q,
    String? avant,
    int limite = 20,
  }) async {
    final params = <String, String>{'limite': '$limite'};
    if (categorie != null && categorie.isNotEmpty)
      params['categorie'] = categorie;
    if (q != null && q.trim().isNotEmpty) params['q'] = q.trim();
    if (avant != null && avant.isNotEmpty) params['avant'] = avant;
    final query = Uri(queryParameters: params).query;
    final data = await _get('/mur?$query');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Détail d'une publication du mur, GET /mur/:id.
  /// La publication est sous la clé 'publication'.
  Future<Map<String, dynamic>> fetchMurDetail(String id) async {
    final data = await _get('/mur/${Uri.encodeComponent(id)}');
    if (data is Map<String, dynamic>) {
      final publication = data['publication'];
      if (publication is Map<String, dynamic>) return publication;
      return data;
    }
    return const {};
  }

  /// Photos des auteurs du fil, en lot : un seul appel pour
  /// toute la page, mise en cache côté application.
  Future<Map<String, dynamic>> fetchPhotosAuteurs(List<String> ids) async {
    if (ids.isEmpty) return const {'photos': []};
    final data = await _get(
      '/mur/auteurs-photos?ids=${ids.map(Uri.encodeComponent).join(',')}',
    );
    if (data is Map<String, dynamic>) return data;
    return const {'photos': []};
  }

  /// Photos des membres en échange, en lot, 5 déc. 2026 : un
  /// seul appel pour toute la page, mise en cache côté
  /// application. Même règle que le mur, jamais de photo dans
  /// une liste, la photo se va chercher ici, par identifiant.
  Future<Map<String, dynamic>> fetchPhotosMembresMessagerie(
      List<String> ids) async {
    if (ids.isEmpty) return const {'photos': []};
    final data = await _get(
      '/messagerie/membres-photos?ids=${ids.map(Uri.encodeComponent).join(',')}',
    );
    if (data is Map<String, dynamic>) return data;
    return const {'photos': []};
  }

  /// Publication sur le mur, POST /mur en JSON : texte seul,
  /// photo seule, ou les deux. La photo est une adresse de
  /// données, réduite côté application comme la photo de profil.
  /// Tranche T3 : catégorie obligatoire côté application, le
  /// texte aussi ; le serveur garde 'autre' par défaut pour
  /// ne pas casser l'ancienne application. Photos multiples,
  /// lot 1 Connexion 2.0 : photos remplace photo, 4 au plus.
  Future<Map<String, dynamic>> publierMur(
          {String? texte,
          String? photo,
          List<String>? photos,
          String? categorie}) =>
      _post('/mur', {
        'texte': texte ?? '',
        if (photos != null) 'photos': photos,
        if (photos == null && photo != null) 'photo': photo,
        if (categorie != null && categorie.isNotEmpty) 'categorie': categorie,
      });

  /// Modifier sa publication, lot 1 Connexion 2.0 : auteur
  /// seul, texte et catégorie seulement.
  Future<Map<String, dynamic>> modifierPublicationMur(
    String id, {
    required String texte,
    required String categorie,
  }) =>
      _put('/mur/${Uri.encodeComponent(id)}', {
        'texte': texte,
        'categorie': categorie,
      });

  /// Bloquer un membre, lot 1 Connexion 2.0 : ses publications
  /// disparaissent de mon fil, suivre, réagir et commenter
  /// sont refusés côté serveur, dans les deux sens.
  Future<Map<String, dynamic>> bloquerMembre(String membreId) =>
      _post('/mur/membres/${Uri.encodeComponent(membreId)}/bloquer', {});

  /// Débloquer un membre, lot 1 Connexion 2.0.
  Future<Map<String, dynamic>> debloquerMembre(String membreId) =>
      _delete('/mur/membres/${Uri.encodeComponent(membreId)}/bloquer');

  /// Découvrir des membres, lot 1 Connexion 2.0 : sans
  /// recherche, les membres les plus actifs ; avec recherche,
  /// par mot dès 1 caractère.
  Future<List<Map<String, dynamic>>> fetchDecouvrir({String? q}) async {
    final query = q != null && q.trim().isNotEmpty
        ? '?q=${Uri.encodeComponent(q.trim())}'
        : '';
    final data = await _get('/mur/decouvrir$query');
    final liste = data['membres'];
    if (liste is! List) return const [];
    return liste.whereType<Map<String, dynamic>>().toList();
  }

  /// Vidéo courte d'une publication, POST /mur/:id/video en
  /// multipart, sur le modèle de publierStory : 60 s au plus
  /// côté application, 25 Mo côté serveur, une seule vidéo
  /// par publication.
  Future<Map<String, dynamic>> publierVideoMur(
    String id, {
    required List<int> bytes,
    required String filename,
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse('$kApiBaseUrl/mur/${Uri.encodeComponent(id)}/video'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Retrait de la vidéo d'une publication, auteur ou structure.
  Future<Map<String, dynamic>> supprimerVideoMur(String id) =>
      _delete('/mur/${Uri.encodeComponent(id)}/video');

  /// Suivre un membre, POST /mur/suivis, idempotent.
  Future<Map<String, dynamic>> suivreMembre(String membreId) =>
      _post('/mur/suivis', {'suivi_id': membreId});

  /// Ne plus suivre un membre, DELETE /mur/suivis/:id.
  Future<Map<String, dynamic>> nePlusSuivre(String membreId) =>
      _delete('/mur/suivis/${Uri.encodeComponent(membreId)}');

  /// Profil public d'un membre du mur : sa fiche et ses
  /// publications visibles, curseur de pagination.
  Future<Map<String, dynamic>> fetchProfilMur(
    String membreId, {
    String? avant,
    int limite = 20,
  }) async {
    final params = <String, String>{'limite': '$limite'};
    if (avant != null && avant.isNotEmpty) params['avant'] = avant;
    final query = Uri(queryParameters: params).query;
    final data =
        await _get('/mur/membres/${Uri.encodeComponent(membreId)}?$query');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Abonnés d'un membre, 50 au plus : nom et établissement
  /// seulement, sans photo en liste.
  Future<List<Map<String, dynamic>>> fetchAbonnes(String membreId) async {
    final data =
        await _get('/mur/membres/${Uri.encodeComponent(membreId)}/abonnes');
    if (data is Map<String, dynamic> && data['membres'] is List) {
      return (data['membres'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  /// Abonnements d'un membre, 50 au plus, même forme.
  Future<List<Map<String, dynamic>>> fetchAbonnements(String membreId) async {
    final data =
        await _get('/mur/membres/${Uri.encodeComponent(membreId)}/abonnements');
    if (data is Map<String, dynamic> && data['membres'] is List) {
      return (data['membres'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  /// Enregistrer une publication, POST /mur/:id/enregistrer,
  /// idempotent.
  Future<Map<String, dynamic>> enregistrerPublication(String id) =>
      _post('/mur/${Uri.encodeComponent(id)}/enregistrer', {});

  /// Retirer une publication de mes enregistrements.
  Future<Map<String, dynamic>> retirerEnregistrement(String id) =>
      _delete('/mur/${Uri.encodeComponent(id)}/enregistrer');

  /// Mes publications enregistrées, les plus récentes d'abord,
  /// curseur de pagination.
  Future<Map<String, dynamic>> fetchEnregistrements(
      {String? avant, int limite = 20}) async {
    final params = <String, String>{'limite': '$limite'};
    if (avant != null && avant.isNotEmpty) params['avant'] = avant;
    final query = Uri(queryParameters: params).query;
    final data = await _get('/mur/enregistrements?$query');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Réagir à une cible, avec le type : 'jaime', 'amen' ou
  /// 'priere'. Une seule réaction par membre et par cible,
  /// changeable : un nouvel envoi remplace le type.
  Future<Map<String, dynamic>> publierAime(
    String cibleType,
    String cibleId, {
    String type = 'jaime',
  }) async {
    final data = await _post(
        '/aimes', {'cible_type': cibleType, 'cible_id': cibleId, 'type': type});
    return (data['aime'] as Map<String, dynamic>?) ?? const {};
  }

  /// Poster un commentaire, 1 à 1000 caractères, avec réponse
  /// à un niveau (parentId) et mentions (5 au plus).
  Future<Map<String, dynamic>> publierCommentaire(
    String cibleType,
    String cibleId,
    String texte, {
    String? parentId,
    List<String>? mentions,
  }) =>
      _post('/commentaires', {
        'cible_type': cibleType,
        'cible_id': cibleId,
        'texte': texte,
        if (parentId != null && parentId.isNotEmpty) 'parent_id': parentId,
        if (mentions != null && mentions.isNotEmpty) 'mentions': mentions,
      });

  /// Suppression d'une publication du mur, DELETE /mur/:id :
  /// son auteur, ou le Bureau dans son périmètre, le serveur
  /// vérifie. Les J'aime et commentaires partent avec elle.
  Future<Map<String, dynamic>> supprimerPublicationMur(String id) =>
      _delete('/mur/$id');

  /// Chaîne de prière 24 h, d'après la maquette validée par
  /// Axel, 6 déc. 2026 : la chaîne d'un jour, 24 créneaux
  /// d'une heure, le jour en AAAA-MM-JJ quand il est donné,
  /// le jour courant sinon. La lecture renvoie le jour,
  /// aujourd_hui (le jour courant côté serveur, pour savoir
  /// quel jour est passé), les créneaux avec leurs veilleurs,
  /// plusieurs par heure sous leur vrai nom, le nombre
  /// d'heures couvertes, les veilles et si l'appelant est
  /// administrateur. Un membre peut prendre plusieurs heures,
  /// le serveur refuse en 409 la double inscription à la
  /// même heure.
  Future<Map<String, dynamic>> fetchChainePriere({String? jour}) async {
    final data = await _get(
      jour == null
          ? '/chaine-priere'
          : '/chaine-priere?jour=${Uri.encodeComponent(jour)}',
    );
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// S'inscrire à une heure, POST /chaine-priere, le jour en
  /// AAAA-MM-JJ quand il est donné, le jour courant sinon.
  Future<Map<String, dynamic>> engagerCreneauPriere(
    int heure, {
    String? jour,
  }) =>
      _post('/chaine-priere', {
        'heure': heure,
        if (jour != null) 'jour': jour,
      });

  /// Se retirer d'une heure, DELETE /chaine-priere, le jour
  /// en AAAA-MM-JJ quand il est donné, le jour courant sinon.
  Future<Map<String, dynamic>> libererCreneauPriere(
    int heure, {
    String? jour,
  }) =>
      _delete('/chaine-priere', {
        'heure': heure,
        if (jour != null) 'jour': jour,
      });

  /// Mur public des requêtes d'intercession, GET
  /// /chaine-priere/requetes : les requêtes, la plus récente
  /// d'abord, avec le nom complet de leur auteur.
  Future<Map<String, dynamic>> fetchRequetesChaine() async {
    final data = await _get('/chaine-priere/requetes');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Déposer une requête sur le mur, POST
  /// /chaine-priere/requetes. Le nom vient du serveur, de la
  /// fiche du membre connecté, jamais du corps.
  Future<Map<String, dynamic>> publierRequeteChaine(
    String sujet,
    int heure,
  ) =>
      _post('/chaine-priere/requetes', {'sujet': sujet, 'heure': heure});

  /// Retirer une requête du mur, DELETE
  /// /chaine-priere/requetes/:id : son auteur, ou
  /// l'administrateur, le serveur vérifie.
  Future<Map<String, dynamic>> supprimerRequeteChaine(String id) =>
      _delete('/chaine-priere/requetes/$id');

  /// Réinitialiser la chaîne, POST
  /// /chaine-priere/reinitialiser : toutes les inscriptions
  /// et toutes les requêtes. Administrateur seulement, le
  /// serveur vérifie.
  Future<Map<String, dynamic>> reinitialiserChaine() =>
      _post('/chaine-priere/reinitialiser', {});

  /// Programme du camp et cellules, 21 nov. 2026.
  /// Le programme est visible par le campeur inscrit et par
  /// son parent validé, jamais par tous les membres.
  Future<Map<String, dynamic>> fetchChronogramme(String evenementId) async {
    final data = await _get('/evenements/$evenementId/chronogramme');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Ajouter une entrée au programme, jour par jour : jour
  /// AAAA-MM-JJ, heures HH:MM, titre, lieu et type facultatifs.
  Future<Map<String, dynamic>> creerEntreeChronogramme(
    String evenementId, {
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
  }) =>
      _post('/admin/evenements/$evenementId/chronogramme', {
        'jour': jour,
        'heure_debut': heureDebut,
        'heure_fin': heureFin,
        'titre': titre,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
        if (type != null && type.isNotEmpty) 'type': type,
      });

  /// Modifier une entrée du programme d'un camp.
  Future<Map<String, dynamic>> modifierEntreeChronogramme(
    String evenementId,
    String entreeId, {
    required String jour,
    required String heureDebut,
    required String heureFin,
    required String titre,
    String? lieu,
    String? type,
  }) =>
      _put('/admin/evenements/$evenementId/chronogramme/$entreeId', {
        'jour': jour,
        'heure_debut': heureDebut,
        'heure_fin': heureFin,
        'titre': titre,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
        if (type != null && type.isNotEmpty) 'type': type,
      });

  /// Supprimer une entrée du programme d'un camp.
  Future<Map<String, dynamic>> supprimerEntreeChronogramme(
          String evenementId, String entreeId) =>
      _delete('/admin/evenements/$evenementId/chronogramme/$entreeId');

  /// Appliquer le modèle du Word à la semaine d'un camp : le
  /// dimanche donné, AAAA-MM-JJ, devient le dimanche du modèle.
  /// Les créneaux déjà saisis sont gardés, jamais écrasés.
  Future<Map<String, dynamic>> appliquerModeleChronogramme(
          String evenementId, String dimanche) =>
      _post('/admin/evenements/$evenementId/chronogramme/modele',
          {'dimanche': dimanche});

  /// Créer un intervenant du camp, nom, rôle et couleur de
  /// badge des listes fermées. La réponse porte l'intervenant
  /// créé, avec son identifiant serveur.
  Future<Map<String, dynamic>> creerIntervenantCamp(
    String evenementId, {
    required String nom,
    required String role,
    required String couleur,
  }) =>
      _post('/admin/evenements/$evenementId/chronogramme/intervenants', {
        'nom': nom,
        'role': role,
        'couleur': couleur,
      });

  /// Modifier un intervenant du camp.
  Future<Map<String, dynamic>> modifierIntervenantCamp(
    String evenementId,
    String intervenantId, {
    required String nom,
    required String role,
    required String couleur,
  }) =>
      _put(
        '/admin/evenements/$evenementId/chronogramme/intervenants/$intervenantId',
        {'nom': nom, 'role': role, 'couleur': couleur},
      );

  /// Supprimer un intervenant du camp, ses assignations
  /// partent avec lui côté serveur.
  Future<Map<String, dynamic>> supprimerIntervenantCamp(
          String evenementId, String intervenantId) =>
      _delete(
          '/admin/evenements/$evenementId/chronogramme/intervenants/$intervenantId');

  /// Remplacer les intervenants assignés à un créneau, liste
  /// complète, vide pour libérer le créneau de tout intervenant.
  Future<Map<String, dynamic>> assignerIntervenantsCamp(
    String evenementId,
    String entreeId,
    List<String> intervenantIds,
  ) =>
      _put(
        '/admin/evenements/$evenementId/chronogramme/$entreeId/intervenants',
        {'intervenant_ids': intervenantIds},
      );

  /// Cellules d'un établissement pour une semaine, lundi
  /// AAAA-MM-JJ, semaine courante sinon. Chaque cellule porte
  /// son occurrence de la semaine et ses assignations.
  Future<Map<String, dynamic>> fetchCellules(String etablissementId,
      {String? semaine}) async {
    final data = await _get(
        '/etablissements/$etablissementId/cellules${semaine == null ? '' : '?semaine=$semaine'}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Créer une cellule : nom, jour de semaine 0 dimanche à 6
  /// samedi, heure HH:MM, lieu facultatif.
  Future<Map<String, dynamic>> creerCellule(
    String etablissementId, {
    required String nom,
    required int jourSemaine,
    required String heure,
    String? lieu,
  }) =>
      _post('/admin/etablissements/$etablissementId/cellules', {
        'nom': nom,
        'jour_semaine': jourSemaine,
        'heure': heure,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
      });

  /// Modifier une cellule, jour, heure, lieu et nom.
  Future<Map<String, dynamic>> modifierCellule(
    String celluleId, {
    required String nom,
    required int jourSemaine,
    required String heure,
    String? lieu,
  }) =>
      _put('/admin/cellules/$celluleId', {
        'nom': nom,
        'jour_semaine': jourSemaine,
        'heure': heure,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
      });

  /// Supprimer une cellule et ses assignations.
  Future<Map<String, dynamic>> supprimerCellule(String celluleId) =>
      _delete('/admin/cellules/$celluleId');

  /// Assigner une personne à une cellule, avec un rôle :
  /// Dirigeant, Louange, Prédication, Accueil, Intercession.
  Future<Map<String, dynamic>> assignerCellule(
          String celluleId, String membreId, String role) =>
      _post('/admin/cellules/$celluleId/assignations',
          {'membre_id': membreId, 'role': role});

  /// Retirer une personne assignée à une cellule.
  Future<Map<String, dynamic>> retirerAssignationCellule(
          String celluleId, String membreId) =>
      _delete('/admin/cellules/$celluleId/assignations/$membreId');

  /// Modifier une semaine d'une cellule : annulation, autre
  /// heure, autre lieu, note. La semaine est le lundi.
  Future<Map<String, dynamic>> definirExceptionCellule(
    String celluleId, {
    required String semaine,
    bool annulee = false,
    String? heure,
    String? lieu,
    String? note,
  }) =>
      _post('/admin/cellules/$celluleId/exceptions', {
        'semaine': semaine,
        'annulee': annulee,
        if (heure != null && heure.isNotEmpty) 'heure': heure,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
        if (note != null && note.isNotEmpty) 'note': note,
      });

  /// Présence au culte, tranches 2 à 5, 21 nov. 2026.
  /// Temps forts du camp : moments publiés par la structure
  /// sur la page du camp, visibles par tous les membres.
  Future<Map<String, dynamic>> fetchTempsForts(String evenementId) async {
    final data = await _get('/evenements/$evenementId/temps-forts');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Publier un temps fort : titre, texte facultatif, photo
  /// facultative par son identifiant de fichier.
  Future<Map<String, dynamic>> creerTempsFort(
    String evenementId, {
    required String titre,
    String? texte,
    String? imageId,
  }) =>
      _post('/admin/evenements/$evenementId/temps-forts', {
        'titre': titre,
        if (texte != null && texte.isNotEmpty) 'texte': texte,
        if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      });

  /// Modifier un temps fort, titre, texte et photo.
  Future<Map<String, dynamic>> modifierTempsFort(
    String evenementId,
    String tempsFortId, {
    required String titre,
    String? texte,
    String? imageId,
  }) =>
      _put('/admin/evenements/$evenementId/temps-forts/$tempsFortId', {
        'titre': titre,
        if (texte != null && texte.isNotEmpty) 'texte': texte,
        if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      });

  /// Supprimer un temps fort.
  Future<Map<String, dynamic>> supprimerTempsFort(
          String evenementId, String tempsFortId) =>
      _delete('/admin/evenements/$evenementId/temps-forts/$tempsFortId');

  /// Compte de J'aime d'une cible, avec mon J'aime ou non.
  Future<Map<String, dynamic>> fetchCompteAime(
      String cibleType, String cibleId) async {
    final data = await _get(
        '/aimes?cible_type=${Uri.encodeComponent(cibleType)}&cible_id=${Uri.encodeComponent(cibleId)}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Comptes de J'aime de plusieurs cibles d'un coup, un seul
  /// appel pour une liste de cartes.
  Future<Map<String, dynamic>> fetchComptesAimes(
      String cibleType, List<String> cibleIds) async {
    if (cibleIds.isEmpty) return const {'comptes': []};
    final data = await _get(
        '/aimes/comptes?cible_type=${Uri.encodeComponent(cibleType)}&cible_ids=${cibleIds.map(Uri.encodeComponent).join(',')}');
    if (data is Map<String, dynamic>) return data;
    return const {'comptes': []};
  }

  /// Aimer une cible, temps fort ou témoignage. Idempotent :
  /// un deuxième J'aime renvoie le compte, sans doublon.
  Future<Map<String, dynamic>> aimer(String cibleType, String cibleId) async {
    final data =
        await _post('/aimes', {'cible_type': cibleType, 'cible_id': cibleId});
    return (data['aime'] as Map<String, dynamic>?) ?? const {};
  }

  /// Retirer son J'aime d'une cible.
  Future<Map<String, dynamic>> retirerAime(
      String cibleType, String cibleId) async {
    final data = await _delete(
        '/aimes/${Uri.encodeComponent(cibleType)}/${Uri.encodeComponent(cibleId)}');
    return (data['aime'] as Map<String, dynamic>?) ?? const {};
  }

  /// Commentaires d'une cible, visibles par tous, avec mon
  /// droit de modération quand je suis de la structure.
  Future<Map<String, dynamic>> fetchCommentaires(
      String cibleType, String cibleId) async {
    final data = await _get(
        '/commentaires?cible_type=${Uri.encodeComponent(cibleType)}&cible_id=${Uri.encodeComponent(cibleId)}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Poster un commentaire, 1 à 1000 caractères.
  Future<Map<String, dynamic>> posterCommentaire(
          String cibleType, String cibleId, String texte) =>
      _post('/commentaires',
          {'cible_type': cibleType, 'cible_id': cibleId, 'texte': texte});

  /// Supprimer un commentaire, le sien ou, pour la structure,
  /// n'importe lequel.
  Future<Map<String, dynamic>> supprimerCommentaire(String commentaireId) =>
      _delete('/commentaires/$commentaireId');

  /// Mon mur : les dernières activités de la structure,
  /// enseignements, actualités et annonces, camps, témoignages.
  Future<Map<String, dynamic>> fetchMonMur() async {
    final data = await _get('/mon-mur');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Défis de prière 7 jours, 21 nov. 2026, tranches 1 à 3 de
  /// l'audit du 17 nov. : liste des défis avec ma participation
  /// et ma progression x/7. À ne pas confondre avec le défi du
  /// quiz hebdomadaire, routes /defi/*, qui est un classement
  /// par score.
  Future<Map<String, dynamic>> fetchDefisPriere() async {
    final data = await _get('/defis-priere');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Créer un défi de 7 jours, POST /defis-priere : titre,
  /// description et date de début AAAA-MM-JJ.
  Future<Map<String, dynamic>> creerDefiPriere(
          String titre, String description, String dateDebut) =>
      _post('/defis-priere', {
        'titre': titre,
        'description': description,
        'date_debut': dateDebut
      });

  /// Rejoindre un défi, POST /defis-priere/:id/rejoindre.
  Future<Map<String, dynamic>> rejoindreDefiPriere(String id) =>
      _post('/defis-priere/$id/rejoindre', {});

  /// Cocher un jour fait, 1 à 7, POST /defis-priere/:id/jour.
  /// Renvoie les jours validés et la progression x/7.
  Future<Map<String, dynamic>> validerJourDefiPriere(String id, int jour) =>
      _post('/defis-priere/$id/jour', {'jour': jour});

  /// Carnet de Promesses, 21 nov. 2026, tranches 1 à 3 de
  /// l'audit du 17 nov. : mes promesses seulement, le serveur
  /// ne renvoie jamais celles d'un autre membre.
  Future<Map<String, dynamic>> fetchPromesses() async {
    final data = await _get('/promesses');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Enregistrer une promesse, POST /promesses : référence du
  /// verset, note personnelle, texte saisi par le membre quand
  /// la Bible embarquée ne donne pas le verset.
  Future<Map<String, dynamic>> ajouterPromesse(
          String reference, String note, String texte) =>
      _post(
          '/promesses', {'reference': reference, 'note': note, 'texte': texte});

  /// Supprimer une de mes promesses, DELETE /promesses/:id.
  Future<Map<String, dynamic>> supprimerPromesse(String id) =>
      _delete('/promesses/$id');

  /// Demandes de prière avec suivi, 21 nov. 2026, tranches 1 à
  /// 3 de l'audit du 17 nov. : mes demandes seulement, avec
  /// leur statut et la note de suivi du Bureau.
  Future<Map<String, dynamic>> fetchDemandesPriere() async {
    final data = await _get('/demandes-priere');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Envoyer une demande de prière, POST /demandes-priere.
  Future<Map<String, dynamic>> envoyerDemandePriere(String texte) =>
      _post('/demandes-priere', {'texte': texte});

  /// Toutes les demandes, pour le Bureau seulement,
  /// GET /admin/demandes-priere.
  Future<Map<String, dynamic>> fetchDemandesPriereBureau() async {
    final data = await _get('/admin/demandes-priere');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Suivi d'une demande par le Bureau, PATCH
  /// /admin/demandes-priere/:id : statut et note de suivi.
  Future<Map<String, dynamic>> modifierDemandePriere(
          String id, String statut, String noteSuivi) =>
      _patch('/admin/demandes-priere/$id',
          {'statut': statut, 'note_suivi': noteSuivi});

  /// Parrainage jusqu'au baptême, 21 nov. 2026, tranches 4 et
  /// 5 de l'audit du 17 nov. : mon parrain et mes filleuls.
  Future<Map<String, dynamic>> fetchParrainages() async {
    final data = await _get('/parrainages');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Tous les parrainages, pour le Bureau seulement,
  /// GET /admin/parrainages.
  Future<Map<String, dynamic>> fetchParrainagesBureau() async {
    final data = await _get('/admin/parrainages');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Désigner un parrain pour un nouveau membre, POST
  /// /admin/parrainages, par identifiants, jamais par nom.
  Future<Map<String, dynamic>> designerParrainage(
          String parrainId, String filleulId) =>
      _post('/admin/parrainages',
          {'parrain_id': parrainId, 'filleul_id': filleulId});

  /// Marquer le baptême, ce qui clôt le parrainage, PATCH
  /// /admin/parrainages/:id, date AAAA-MM-JJ.
  Future<Map<String, dynamic>> marquerBapteme(String id, String dateBapteme) =>
      _patch('/admin/parrainages/$id', {'date_bapteme': dateBapteme});

  /// Encadrement spirituel, 9 déc. 2026 : mon responsable,
  /// mes jeunes et ma demande en cours, GET /encadrement.
  Future<Map<String, dynamic>> fetchEncadrement() async {
    final data = await _get('/encadrement');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Demander un responsable, POST /encadrement/demande.
  Future<Map<String, dynamic>> demanderResponsableEncadrement() =>
      _post('/encadrement/demande', {});

  /// Noter un échange avec un jeune, POST
  /// /encadrement/:id/contact : date du jour et note.
  Future<Map<String, dynamic>> noterContactEncadrement(
          String affectationId, String note) =>
      _post('/encadrement/$affectationId/contact', {'note': note});

  /// Tous les membres avec leur état d'encadrement, pour la
  /// structure seulement, GET /admin/encadrement.
  Future<List<Map<String, dynamic>>> fetchEncadrementAdmin() =>
      _list('/admin/encadrement');

  /// Affecter ou modifier le responsable d'un membre, POST
  /// /admin/encadrement, par identifiants, jamais par nom.
  Future<Map<String, dynamic>> affecterResponsableEncadrement(
          String jeuneId, String responsableId) =>
      _post('/admin/encadrement',
          {'jeune_id': jeuneId, 'responsable_id': responsableId});

  /// Culte en direct et replay chapitré, 21 nov. 2026,
  /// tranches 4 et 5 de l'audit du 17 nov. : tous les cultes,
  /// avec leurs chapitres.
  Future<Map<String, dynamic>> fetchCultesDirect() async {
    final data = await _get('/cultes-direct');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Un culte en direct avec ses chapitres,
  /// GET /cultes-direct/:id.
  Future<Map<String, dynamic>> fetchCulteDirect(String id) async {
    final data = await _get('/cultes-direct/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Publier un culte, POST /admin/cultes-direct : titre,
  /// date AAAA-MM-JJ, liens fournis par la structure.
  Future<Map<String, dynamic>> creerCulteDirect(
          String titre, String date, String urlDirect, String urlReplay) =>
      _post('/admin/cultes-direct', {
        'titre': titre,
        'date': date,
        'url_direct': urlDirect,
        'url_replay': urlReplay
      });

  /// Modifier un culte, PATCH /admin/cultes-direct/:id :
  /// seuls les champs donnés changent.
  Future<Map<String, dynamic>> modifierCulteDirect(
          String id, Map<String, dynamic> changements) =>
      _patch('/admin/cultes-direct/$id', changements);

  /// Ajouter un chapitre au replay, POST
  /// /admin/cultes-direct/:id/chapitres, début en secondes.
  Future<Map<String, dynamic>> ajouterChapitreCulte(
          String culteId, String titre, int debutSecondes) =>
      _post('/admin/cultes-direct/$culteId/chapitres',
          {'titre': titre, 'debut_secondes': debutSecondes});

  /// Réactions « Amen » sur méditations et enseignements, 21
  /// nov. 2026, tranche 6 de l'audit du 17 nov. : compte et
  /// mon Amen pour une cible, méditation « livre:chapitre:
  /// verset » ou enseignement par son identifiant serveur.
  Future<Map<String, dynamic>> fetchCompteAmen(
      String cibleType, String cibleId) async {
    final data = await _get(
        '/amens?cible_type=${Uri.encodeComponent(cibleType)}&cible_id=${Uri.encodeComponent(cibleId)}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Comptes de plusieurs cibles d'un coup, pour une liste de
  /// cartes : un seul appel au lieu d'un appel par carte.
  Future<Map<String, dynamic>> fetchComptesAmens(
      String cibleType, List<String> cibleIds) async {
    if (cibleIds.isEmpty) return {'comptes': []};
    final data = await _get(
        '/amens/comptes?cible_type=${Uri.encodeComponent(cibleType)}&cible_ids=${cibleIds.map(Uri.encodeComponent).join('%2C')}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Dire Amen à une cible, POST /amens : un Amen par membre,
  /// un deuxième envoi renvoie le compte, sans doublon.
  Future<Map<String, dynamic>> direAmen(String cibleType, String cibleId) =>
      _post('/amens', {'cible_type': cibleType, 'cible_id': cibleId});

  /// Retirer son Amen, DELETE /amens/:type/:id.
  Future<
      Map<String,
          dynamic>> retirerAmen(String cibleType, String cibleId) => _delete(
      '/amens/${Uri.encodeComponent(cibleType)}/${Uri.encodeComponent(cibleId)}');

  /// Entraide entre membres, 21 nov. 2026, tranche 7 de
  /// l'audit du 17 nov. : offres et demandes, visibles par tous
  /// les membres, avec le nom de l'auteur, jamais son contact.
  Future<Map<String, dynamic>> fetchEntraide({String? type}) async {
    final data = await _get(type == null
        ? '/entraide'
        : '/entraide?type=${Uri.encodeComponent(type)}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Publier une offre ou une demande d'entraide, POST
  /// /entraide : type, catégorie, titre, description.
  Future<Map<String, dynamic>> publierEntraide(
          String type, String categorie, String titre, String description) =>
      _post('/entraide', {
        'type': type,
        'categorie': categorie,
        'titre': titre,
        'description': description
      });

  /// Marquer ma publication résolue, en cours ou ouverte,
  /// PATCH /entraide/:id : l'auteur seul, 403 sinon.
  Future<Map<String, dynamic>> modifierStatutEntraide(
          String id, String statut) =>
      _patch('/entraide/$id', {'statut': statut});

  /// Demandes d'aide privées à la structure, 9 points, point 3,
  /// 28 nov. 2026 : la V2 rend l'aide privée, rien de public.
  /// La route renvoie {demandes: [...]}, comme /entraide.
  Future<List<Map<String, dynamic>>> fetchMesDemandesAide() async {
    final data = await _get('/moi/demandes-aide');
    if (data is Map<String, dynamic> && data['demandes'] is List) {
      return (data['demandes'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> demanderAide(
          String motif, String description) =>
      _post('/moi/demandes-aide', {'motif': motif, 'description': description});

  Future<List<Map<String, dynamic>>> fetchDemandesAideAdmin() async {
    final data = await _get('/admin/demandes-aide');
    if (data is Map<String, dynamic> && data['demandes'] is List) {
      return (data['demandes'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> modifierStatutDemandeAide(
    String id,
    String statut, {
    String? reponse,
  }) =>
      _patch('/admin/demandes-aide/$id', {
        'statut': statut,
        if (reponse != null) 'reponse': reponse,
      });

  /// Démarches administratives, 9 points, point 8, 28 nov. 2026.
  /// Dépôt multipart, comme le témoignage : champs texte et
  /// pièces jointes, 3 au plus, 5 Mo chacune côté serveur.
  Future<Map<String, dynamic>> creerDemandeAdministrative({
    required String type,
    required String objet,
    required String description,
    bool urgente = false,
    String? dateDebut,
    String? dateFin,
    List<PieceJointeDemarche> pieces = const [],
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse('$kApiBaseUrl/moi/demandes-administratives'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.fields['type'] = type;
      req.fields['objet'] = objet;
      req.fields['description'] = description;
      req.fields['urgente'] = urgente ? '1' : '0';
      if (dateDebut != null) req.fields['date_debut'] = dateDebut;
      if (dateFin != null) req.fields['date_fin'] = dateFin;
      for (final piece in pieces) {
        req.files.add(http.MultipartFile.fromBytes(
          'fichier',
          piece.octets,
          filename: piece.nom,
        ));
      }
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, body, entetes: res.headers);
    }
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  Future<List<Map<String, dynamic>>> fetchMesDemandesAdministratives() async {
    final data = await _get('/moi/demandes-administratives');
    if (data is Map<String, dynamic> && data['demandes'] is List) {
      return (data['demandes'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<List<Map<String, dynamic>>>
      fetchDemandesAdministrativesAdmin() async {
    final data = await _get('/admin/demandes-administratives');
    if (data is Map<String, dynamic> && data['demandes'] is List) {
      return (data['demandes'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> modifierStatutDemandeAdministrative(
    String id,
    String statut, {
    String? reponse,
  }) =>
      _patch('/admin/demandes-administratives/$id', {
        'statut': statut,
        if (reponse != null) 'reponse': reponse,
      });

  /// Octets d'une pièce jointe d'une démarche, pour son auteur
  /// ou la structure.
  Future<List<int>> telechargerPieceDemarche(
      String demandeId, String fichierId) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(
            Uri.parse(
              '$kApiBaseUrl/demandes-administratives/$demandeId/pieces/$fichierId',
            ),
            headers: headers,
          )
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Supprimer un chapitre du replay, DELETE
  /// /admin/cultes-direct/:id/chapitres/:chapitreId.
  Future<Map<String, dynamic>> supprimerChapitreCulte(
          String culteId, String chapitreId) =>
      _delete('/admin/cultes-direct/$culteId/chapitres/$chapitreId');

  /// Favoris, surlignages et taille de texte synchronisés au compte,
  /// 31 oct. 2026, lot 1 chantier 5 sur 6. Le client envoie son
  /// ensemble (actifs et marques de suppression datées) et reçoit
  /// l'ensemble fusionné côté serveur.
  Future<Map<String, dynamic>> fetchBibleSync() async {
    final data = await _get('/moi/bible-sync');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<void> updateFuseau(String fuseau, int decalageMinutes) async {
    try {
      await _post('/moi/fuseau',
          {'fuseau': fuseau, 'decalage_minutes': decalageMinutes});
    } catch (_) {}
  }

  Future<Map<String, dynamic>> pushBibleSync(Map<String, dynamic> body) =>
      _post('/moi/bible-sync', body);

  /// Export des données personnelles, lot 7, 11 déc. 2026
  /// nuit : un seul fichier JSON assemblé par le serveur,
  /// profil, carte, cotisations, inscriptions, notes,
  /// favoris et progression. Aucun mot de passe, aucun jeton.
  Future<Map<String, dynamic>> exportDonnees() async {
    final data = await _get('/moi/export-donnees');
    if (data is Map<String, dynamic>) return data;
    if (data is Map) return Map<String, dynamic>.from(data);
    return const {};
  }

  /// Notes personnelles sur les versets, lot 5, 11 déc. 2026,
  /// maquette validée. Privées sur le compte, tous appareils,
  /// distinctes des favoris : le serveur conserve la référence
  /// du verset et le texte de la note, jamais le texte du
  /// verset. Un membre ne reçoit que ses propres notes.
  Future<List<Map<String, dynamic>>> fetchNotesBible() async {
    final data = await _get('/moi/notes-bible');
    if (data is Map && data['notes'] is List) {
      return [
        for (final n in data['notes'] as List)
          if (n is Map) Map<String, dynamic>.from(n),
      ];
    }
    return const [];
  }

  /// Crée la note d'un verset, ou remplace la mienne pour ce
  /// verset et cette langue. Renvoie la note enregistrée.
  Future<Map<String, dynamic>> enregistrerNoteBible({
    required int livre,
    required int chapitre,
    required int verset,
    required String langue,
    required String texte,
  }) =>
      _post('/moi/notes-bible', {
        'livre': livre,
        'chapitre': chapitre,
        'verset': verset,
        'langue': langue,
        'texte': texte,
      });

  /// Modifie le texte d'une de mes notes, par son identifiant.
  Future<Map<String, dynamic>> modifierNoteBible(String id, String texte) =>
      _put('/moi/notes-bible/${Uri.encodeComponent(id)}', {'texte': texte});

  /// Supprime une de mes notes, définitivement.
  Future<void> supprimerNoteBible(String id) async {
    await _delete('/moi/notes-bible/${Uri.encodeComponent(id)}');
  }

  /// Progression des cours bibliques, lot 5, 11 déc. 2026
  /// nuit : leçons validées du membre connecté, sur son
  /// compte. Le serveur borne chaque lecture par le jeton,
  /// aucun identifiant de membre ne part du client.
  Future<List<Map<String, dynamic>>> fetchProgressionCoursBibliques() async {
    final data = await _get('/moi/cours-bibliques');
    if (data is Map && data['progression'] is List) {
      return [
        for (final ligne in data['progression'] as List)
          if (ligne is Map) Map<String, dynamic>.from(ligne),
      ];
    }
    return const [];
  }

  /// Valide une leçon après son quiz : le serveur revérifie
  /// le score, deux bonnes réponses au moins, et l'ordre des
  /// leçons du thème avant d'écrire.
  Future<List<Map<String, dynamic>>> fetchCatalogueCoursPublies() async {
    final data = await _get('/cours-bibliques/catalogue');
    if (data is Map && data['cours'] is List) {
      return [for (final c in data['cours'] as List) if (c is Map) Map<String, dynamic>.from(c)];
    }
    return const [];
  }

  Future<List<Map<String, dynamic>>> fetchValidationCours() async {
    final data = await _get('/admin/cours-validation');
    if (data is Map && data['cours'] is List) {
      return [for (final c in data['cours'] as List) if (c is Map) Map<String, dynamic>.from(c)];
    }
    return const [];
  }

  Future<Map<String, dynamic>> majValidationCours(
          String id, Map<String, dynamic> corps) =>
      _put('/admin/cours-validation/$id', corps);

  Future<Map<String, dynamic>> enregistrerProgressionCoursBibliques(
          String leconId, int bonnesReponses) =>
      _post('/moi/cours-bibliques/progression', {
        'lecon_id': leconId,
        'bonnes_reponses': bonnesReponses,
      });

  /// Sujet de prière envoyé directement par le serveur, 31 oct. 2026 :
  /// le membre n’a plus besoin de sa propre messagerie. La route ne
  /// conserve rien, ni le sujet, ni le nom, ni le contact.
  Future<Map<String, dynamic>> envoyerSujetPriere(String sujet) =>
      _post('/prieres', {'sujet': sujet});

  /// Jauge d'objectif de don, 31 oct. 2026, lot 1 chantier 6 sur 6.
  /// Lecture publique, agrégat seulement, jamais de donateur.
  Future<Map<String, dynamic>?> getObjectifDon() async {
    final data = await _get('/objectif-don');
    if (data is Map<String, dynamic>) return data;
    return null;
  }

  Future<Map<String, dynamic>> creerObjectifDon(
          String libelle, int cibleFcfa) =>
      _post('/admin/objectifs-don',
          {'libelle': libelle, 'cible_fcfa': cibleFcfa});

  Future<Map<String, dynamic>> modifierObjectifDon(
          String id, String libelle, int cibleFcfa) =>
      _put('/admin/objectifs-don/$id',
          {'libelle': libelle, 'cible_fcfa': cibleFcfa});

  Future<void> desactiverObjectifDon(String id) async {
    await _post('/admin/objectifs-don/$id/desactiver', {});
  }

  /// Modification de sa propre date de naissance, POST
  /// /moi/date-naissance. Null pour l'effacer. Renvoie faux si le
  /// serveur refuse, sans jamais lever d'exception pour l'interface.
  Future<bool> updateDateNaissance(String? isoDate) async {
    try {
      await _post('/moi/date-naissance', {'date_naissance': isoDate});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Annee d'adhesion modifiable par le membre lui-meme, tranche
  /// carte, 4 nov. 2026 : champ separe annee_adhesion, sans toucher
  /// a inscrit_le. Renvoie faux si le serveur refuse.
  Future<bool> updateAnneeAdhesion(int annee) async {
    try {
      await _post('/moi/annee-adhesion', {'annee_adhesion': annee});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Pays de résidence du membre, cartes 64 et 127, 6 nov. 2026.
  /// La route /moi/pays-residence existe depuis la carte 127 :
  /// en cas d'échec, l'appel renvoie faux et le pays reste gardé
  /// en local seulement, sans jamais bloquer la modification.
  Future<bool> updatePaysResidence(String pays) async {
    try {
      await _post('/moi/pays-residence', {'pays_residence': pays});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Numero de telephone modifiable par le membre lui-meme, tranche
  /// carte, 4 nov. 2026 : le serveur controle l'unicite, le nouveau
  /// numero devient l'identifiant de connexion. Renvoie faux si le
  /// serveur refuse, numero deja utilise ou injoignable.
  Future<bool> updateTelephone(String telephone) async {
    try {
      await _post('/moi/telephone', {'telephone': telephone});
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Mot de passe modifiable en session connectee, tranche carte,
  /// 4 nov. 2026 : mot de passe actuel verifie par hachage argon2id
  /// cote serveur, plus confirmation. Ne touche jamais au parcours
  /// de reinitialisation par courriel, ni au changement force
  /// POST /moi/mot-de-passe. Renvoie faux si le serveur refuse.
  Future<bool> changeMotDePasseConnecte(
      String actuel, String nouveau, String confirmation) async {
    try {
      await _post('/moi/mot-de-passe-connecte', {
        'mot_de_passe_actuel': actuel,
        'mot_de_passe': nouveau,
        'confirmation': confirmation
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  /// Anniversaires du jour et du mois, jour et mois seulement,
  /// jamais l'année ni l'âge. Périmètre serveur : l'admin général
  /// voit tout, l'admin d'établissement voit son établissement.
  Future<Map<String, dynamic>> fetchAdminAnniversaires() async {
    final data = await _get('/admin/anniversaires');
    return data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> registerForEvent(
    String evenementId, [
    Map<String, dynamic>? corps,
  ]) async {
    return _post('/evenements/$evenementId/inscription', corps ?? {});
  }

  /// Facture PDF d'un paiement confirmé, côté serveur (octets PDF).
  /// Le serveur refuse (409) avant confirmation : aucune facture n'est
  /// donc téléchargeable avant un paiement confirmé.
  Future<List<int>> downloadFacture(String reference) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/moi/paiements/$reference/facture'),
              headers: headers)
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Téléversement d'une image vers le serveur, POST /admin/fichiers?type=image.
  /// Le serveur n'accepte que JPEG, PNG et WebP, 5 Mo max, type lu dans
  /// les octets. Renvoie l'identifiant du fichier, à passer ensuite en
  /// image_id / couverture_id de la création. Réservé aux administrateurs.
  Future<String> uploadImage(String path) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=image'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(await http.MultipartFile.fromPath('fichier', path));
      return req.send().timeout(const Duration(seconds: 60));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour l’image.');
    return id;
  }

  /// Téléversement d'un livre vers le serveur, POST
  /// /admin/fichiers?type=livre. Le serveur n'accepte que PDF et
  /// EPUB, 50 Mo max, type lu dans les octets. Renvoie
  /// l'identifiant du fichier, à passer ensuite en fichier_id de
  /// la création du livre. Réservé à admin_general.
  Future<String> uploadLivre(
      {String? path, List<int>? bytes, String? filename}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=livre'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      if (path != null) {
        req.files.add(await http.MultipartFile.fromPath('fichier', path));
      } else if (bytes != null) {
        req.files.add(http.MultipartFile.fromBytes('fichier', bytes,
            filename: filename ?? 'livre.pdf'));
      } else {
        throw ApiException('Aucun fichier de livre choisi.');
      }
      return req.send().timeout(const Duration(seconds: 180));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour le livre.');
    return id;
  }

  /// Fichier d'un livre acheté, GET /livres/:id/fichier, octets
  /// PDF ou EPUB. Le serveur refuse (403) tant que l'achat n'est
  /// pas confirmé : aucun fichier n'est donc accessible avant
  /// un paiement confirmé, comme pour la facture.
  Future<List<int>> fetchLivreFile(String livreId) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/livres/$livreId/fichier'),
              headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Téléversement d'un document institutionnel, POST
  /// /admin/fichiers?type=document. Le serveur n'accepte que PDF,
  /// Word, Excel et PowerPoint, 20 Mo max, type lu dans les
  /// octets. Renvoie l'identifiant du fichier, à passer ensuite
  /// en fichier_id de la publication du document.
  Future<String> uploadDocument(
      {required List<int> bytes, required String filename}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=document'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return req.send().timeout(const Duration(seconds: 180));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour le document.');
    return id;
  }

  /// Export complet en Excel ou PDF, GET /admin/exports/:sujet.
  /// Le serveur génère le fichier avec les mêmes données et le
  /// même périmètre que les listes. Renvoie les octets.
  Future<List<int>> telechargerExport(String sujet,
      {String format = 'xlsx', String? evenementId}) async {
    final params = <String, String>{'format': format};
    if (evenementId != null && evenementId.isNotEmpty) {
      params['evenement_id'] = evenementId;
    }
    final uri = Uri.parse('$kApiBaseUrl/admin/exports/$sujet')
        .replace(queryParameters: params);
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(uri, headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Octets d'un fichier public, GET /fichiers/:id, tranche T13 :
  /// couvertures, photos et audios des enseignements. La route est
  /// publique pour ces fichiers, sans en-tête d'autorisation, comme
  /// le client les charge en URL d'image. Sert aux téléchargements
  /// hors ligne de Parole vivante.
  Future<List<int>> fetchFichierOctets(String fichierId) async {
    final res = await _client
        .get(Uri.parse('$kApiBaseUrl/fichiers/$fichierId'))
        .timeout(const Duration(seconds: 180));
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  /// Téléversement d'un audio vers le serveur, POST
  /// /admin/fichiers?type=audio. Le serveur n'accepte que MP3,
  /// M4A, AAC, OGG et WAV, 100 Mo max, type lu dans les octets.
  /// Renvoie l'identifiant du fichier, à passer ensuite en
  /// audio_id de la création de l'enseignement. Réservé à
  /// admin_general, comme la route des enseignements.
  Future<String> uploadAudio(
      {String? path, List<int>? bytes, String? filename}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=audio'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      if (path != null) {
        req.files.add(await http.MultipartFile.fromPath('fichier', path));
      } else if (bytes != null) {
        req.files.add(http.MultipartFile.fromBytes('fichier', bytes,
            filename: filename ?? 'audio.mp3'));
      } else {
        throw ApiException('Aucun fichier audio choisi.');
      }
      return req.send().timeout(const Duration(seconds: 300));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour l’audio.');
    return id;
  }

  /// Téléversement d'une capsule vidéo MP4, 29 nov. 2026, maquette :
  /// même modèle qu'uploadAudio, type video, 25 Mo côté serveur.
  /// Rend l'identifiant du fichier, à passer en lien_video sous
  /// la forme /fichiers/<id>.
  Future<String> uploadVideo(
      {String? path, List<int>? bytes, String? filename}) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=video'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      if (path != null) {
        req.files.add(await http.MultipartFile.fromPath('fichier', path));
      } else if (bytes != null) {
        req.files.add(http.MultipartFile.fromBytes('fichier', bytes,
            filename: filename ?? 'video.mp4'));
      } else {
        throw ApiException('Aucune vidéo choisie.');
      }
      return req.send().timeout(const Duration(seconds: 300));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour la vidéo.');
    return id;
  }

  Future<String> uploadImageBytes(List<int> bytes, String filename) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
          'POST', Uri.parse('$kApiBaseUrl/admin/fichiers?type=image'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return req.send().timeout(const Duration(seconds: 60));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    final id = data is Map ? (data['id'] ?? '').toString() : '';
    if (id.isEmpty)
      throw ApiException(
          'Le serveur n’a pas renvoyé d’identifiant pour l’image.');
    return id;
  }

  /// Publication d'un établissement côté serveur, POST /admin/etablissements.
  Future<Map<String, dynamic>> createEtablissement(
      {required String nom, String? imageId, String? description}) async {
    return _post('/admin/etablissements', {
      'nom': nom,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      if (description != null && description.isNotEmpty)
        'description': description,
    });
  }

  /// Renommage d'un etablissement, 1er nov. 2026 : PUT
  /// /admin/etablissements/:id, administrateur general seulement.
  Future<Map<String, dynamic>> updateEtablissement(
      {required String id, required String nom}) async {
    return _put('/admin/etablissements/$id', {'nom': nom});
  }

  // Cellules de prière, lot E, 11 déc. 2026 : chaque
  // établissement est une cellule, isolation serveur par
  // rôle et cellule, transfert et enregistrement validés
  // par le Bureau national, activation par code.
  Future<Map<String, dynamic>> fetchMaCellule() async {
    final data = await _get('/moi/cellule');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> demanderTransfertCellule({
    String? versEtablissementId,
    String? codeCellule,
    required String motif,
    String? dateEffet,
  }) =>
      _post('/moi/demande-transfert', {
        if (versEtablissementId != null)
          'vers_etablissement_id': versEtablissementId,
        if (codeCellule != null && codeCellule.isNotEmpty)
          'code_cellule': codeCellule,
        'motif': motif,
        if (dateEffet != null && dateEffet.isNotEmpty) 'date_effet': dateEffet,
      });

  Future<Map<String, dynamic>> demanderEnregistrementCellule({
    required String nom,
    required String lieu,
    required String adresse,
    required String contact,
    required List<Map<String, dynamic>> joursHeuresPriere,
  }) =>
      _post('/cellules/demande-enregistrement', {
        'nom': nom,
        'lieu': lieu,
        'adresse': adresse,
        'contact': contact,
        'jours_heures_priere': joursHeuresPriere,
      });

  Future<Map<String, dynamic>> activerCellule(String codeActivation) =>
      _post('/cellules/activer', {'code_activation': codeActivation});

  Future<Map<String, dynamic>> fetchCellulesAdmin() async {
    final data = await _get('/admin/cellules');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> fetchDemandesTransfert() async {
    final data = await _get('/admin/demandes-transfert');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> validerDemandeTransfert(String id,
          {String? dateEffet}) =>
      _post('/admin/demandes-transfert/$id/valider', {
        if (dateEffet != null && dateEffet.isNotEmpty) 'date_effet': dateEffet,
      });

  Future<Map<String, dynamic>> refuserDemandeTransfert(
          String id, String motif) =>
      _post('/admin/demandes-transfert/$id/refuser', {'motif': motif});

  Future<Map<String, dynamic>> fetchDemandesEnregistrement() async {
    final data = await _get('/admin/demandes-enregistrement');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> validerDemandeEnregistrement(String id) =>
      _post('/admin/demandes-enregistrement/$id/valider', {});

  Future<Map<String, dynamic>> refuserDemandeEnregistrement(
          String id, String motif) =>
      _post('/admin/demandes-enregistrement/$id/refuser', {'motif': motif});

  Future<Map<String, dynamic>> definirStatutCellule(String id, String statut,
          {String? motif}) =>
      _post('/admin/etablissements/$id/statut', {
        'statut': statut,
        if (motif != null && motif.isNotEmpty) 'motif': motif,
      });

  /// Publication d'une activité d'établissement côté serveur.
  /// POST /admin/etablissements/:id/activites, réservé aux administrateurs.
  Future<Map<String, dynamic>> createActivite(
      {required String etablissementId,
      required String titre,
      String? imageId}) async {
    return _post('/admin/etablissements/$etablissementId/activites', {
      'titre': titre,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
    });
  }

  /// Publication d'un enseignement côté serveur. Le serveur exige un
  /// compte administrateur et n'accepte qu'un audio_id (fichier déjà
  /// téléversé côté serveur), pas un simple lien audio : l'appelant
  /// doit donc expliquer un refus en ce sens, et conserver l'ajout
  /// en local. _post est privé à ce fichier, d'où ce relais public.
  Future<Map<String, dynamic>> createEnseignement(
      {required String titre,
      String? orateur,
      String? audioId,
      String? lienAudio,
      String? description,
      String? thematique,
      String? format,
      String? categorie,
      String? duree,
      String? dateTexte,
      String? rubrique,
      String? statutPublication,
      DateTime? programmeeLe}) async {
    return _post('/admin/enseignements', {
      'titre': titre,
      if (orateur != null && orateur.isNotEmpty) 'orateur': orateur,
      if (audioId != null && audioId.isNotEmpty) 'audio_id': audioId,
      if (lienAudio != null && lienAudio.isNotEmpty) 'lien_audio': lienAudio,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (thematique != null && thematique.isNotEmpty) 'thematique': thematique,
      if (format != null && format.isNotEmpty) 'format': format,
      if (categorie != null && categorie.isNotEmpty) 'categorie': categorie,
      if (duree != null && duree.isNotEmpty) 'duree': duree,
      if (dateTexte != null && dateTexte.isNotEmpty) 'date_texte': dateTexte,
      if (rubrique != null && rubrique.isNotEmpty) 'rubrique': rubrique,
      if (statutPublication != null && statutPublication.isNotEmpty)
        'statut_publication': statutPublication,
      if (programmeeLe != null) 'programmee_le': programmeeLe.toIso8601String(),
    });
  }

  Future<void> deleteEnseignement(String id) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .delete(Uri.parse('$kApiBaseUrl/admin/enseignements/$id'),
              headers: headers)
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
  }

  /// Publication d'un livre côté serveur, POST /admin/livres.
  /// Schéma serveur livreS (server-production/server.js) : titre et
  /// auteur requis (1 à 200 caractères), prix_fcfa entier >= 1,
  /// description et format facultatifs, publie facultatif. Le lien
  /// du fichier saisi dans l'application n'est pas transféré : le
  /// serveur attend un fichier_id (fichier téléversé) ou une
  /// couverture_id, tous deux UUID, pas un simple lien. La route
  /// est réservée au rôle admin_general (guard adminG) : un compte
  /// membre reçoit 403, et l'appelant doit alors conserver le livre
  /// en local seulement, avec un message clair, sans inventer
  /// d'identifiants administrateur. En cas de succès, le serveur
  /// renvoie la ligne créée, dont son id UUID, à enregistrer dans
  /// Book.serverId pour que la synchronisation suivante le retrouve.
  /// Publication d'un camp côté serveur, POST /admin/evenements.
  /// Schéma serveur evenementS : nom requis, type camp, lieu
  /// facultatif, tarif_fcfa entier facultatif, est_kairos facultatif,
  /// publie facultatif. Les dates structurées choisies avec le
  /// sélecteur de période sont envoyées en AAAA-MM-JJ ; sans plage
  /// choisie, seules les dates en texte libre partent, et les dates
  /// du camp s'afficheront « À confirmer » dans la grille. Le lieu,
  /// le tarif numérique et le badge Kairos, eux, sont bien transmis.
  /// Route réservée au rôle admin_general.
  Future<Map<String, dynamic>> createEvenement({
    required String nom,
    String type = 'camp',
    String? lieu,
    // Carte 109, 8 nov. 2026 : pays où se tient l'activité,
    // affiché après le lieu, « Lieu, Pays ». Facultatif.
    String? pays,
    int? tarifFcfa,
    bool estKairos = false,
    String? imageId,
    String? datesTexte,
    String? dateDebut,
    String? dateFin,
    String? description,
    // Réunion en ligne, 1er nov. 2026 : nom de salle Jitsi et
    // heure de début HH:MM, transmis tels quels au serveur.
    String? salleVisio,
    String? heureDebut,
    // Prochain culte, tranche 1, 19 nov. 2026 : établissement
    // de l'événement, null pour la grande structure. Le serveur
    // l'impose par le jeton pour un administrateur
    // d'établissement, jamais par le corps.
    String? etablissementId,
  }) async {
    return _post('/admin/evenements', {
      'type': type,
      'nom': nom,
      if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
      if (pays != null && pays.isNotEmpty) 'pays': pays,
      if (tarifFcfa != null) 'tarif_fcfa': tarifFcfa,
      'est_kairos': estKairos,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      if (datesTexte != null && datesTexte.isNotEmpty)
        'dates_texte': datesTexte,
      if (dateDebut != null && dateDebut.isNotEmpty) 'date_debut': dateDebut,
      if (dateFin != null && dateFin.isNotEmpty) 'date_fin': dateFin,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (salleVisio != null && salleVisio.isNotEmpty)
        'salle_visio': salleVisio,
      if (heureDebut != null && heureDebut.isNotEmpty)
        'heure_debut': heureDebut,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      'publie': true,
    });
  }

  /// Modification d'un camp déjà publié côté serveur, PUT
  /// /admin/evenements/:id, schéma serveur partiel. Le serveur
  /// accepte déjà cette route, c'est l'application qui ne
  /// l'utilisait pas : aucun changement serveur n'est nécessaire.
  /// Réservé au rôle admin_general. Les dates structurées ne sont
  /// envoyées que si une nouvelle plage vient d'être choisie avec
  /// le sélecteur ; sinon, seules les dates en texte libre partent
  /// et les dates structurées existantes restent inchangées.
  Future<Map<String, dynamic>> updateEvenement(
    String id, {
    String? nom,
    String? lieu,
    // Carte 109, 8 nov. 2026 : pays où se tient l'activité.
    // effacerPays envoie null, qui efface le pays côté serveur ;
    // sans lui, un pays vide est simplement omis, comme le lieu.
    String? pays,
    bool effacerPays = false,
    int? tarifFcfa,
    bool? estKairos,
    String? imageId,
    bool? publie,
    String? datesTexte,
    String? dateDebut,
    String? dateFin,
    String? description,
    // Réunion en ligne, 1er nov. 2026 : mêmes règles que les
    // autres champs, omis quand vides ou nuls (schéma partiel).
    String? salleVisio,
    String? heureDebut,
    // Prochain culte, tranche 1, 19 nov. 2026 : établissement,
    // envoyé seulement quand etablissementModifie est vrai, pour
    // pouvoir l'effacer (null) comme pour le pays. Le serveur
    // ne l'accepte que de l'administrateur général.
    String? etablissementId,
    bool etablissementModifie = false,
  }) async {
    // Champs vides omis, comme pour le lieu : le serveur exige au
    // moins un caractere pour la description, donc une description
    // vide envoyee telle quelle rejetait toute la modification
    // avec « Donnees invalides », meme si le reste etait bon.
    return _put('/admin/evenements/$id', {
      if (nom != null) 'nom': nom,
      if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
      if (effacerPays)
        'pays': null
      else if (pays != null && pays.isNotEmpty)
        'pays': pays,
      if (tarifFcfa != null) 'tarif_fcfa': tarifFcfa,
      if (estKairos != null) 'est_kairos': estKairos,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      if (publie != null) 'publie': publie,
      if (datesTexte != null && datesTexte.isNotEmpty)
        'dates_texte': datesTexte,
      if (dateDebut != null && dateDebut.isNotEmpty) 'date_debut': dateDebut,
      if (dateFin != null && dateFin.isNotEmpty) 'date_fin': dateFin,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (salleVisio != null && salleVisio.isNotEmpty)
        'salle_visio': salleVisio,
      if (heureDebut != null && heureDebut.isNotEmpty)
        'heure_debut': heureDebut,
      if (etablissementModifie) 'etablissement_id': etablissementId,
    });
  }

  /// Publication d'une actualité côté serveur, POST /admin/actualites.
  /// Titre et texte requis, etablissement_id facultatif, null pour
  /// une actualité générale. Route réservée aux administrateurs
  /// (admin_general et admin_etablissement, ce dernier seulement
  /// pour son établissement).
  Future<Map<String, dynamic>> createActualite({
    required String titre,
    required String texte,
    String? etablissementId,
    String? imageId,
    DateTime? programmeeLe,
    String? categorie,
    bool? epingle,
    bool? brouillon,
    String? audience,
    DateTime? dateEvenement,
    String? lieuEvenement,
    bool? inscriptionEnLigne,
    bool? notifier,
    String? rubrique,
    String? statutPublication,
  }) async {
    return _post('/admin/actualites', {
      'titre': titre,
      'texte': texte,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      if (programmeeLe != null) 'programmee_le': programmeeLe.toIso8601String(),
      if (categorie != null) 'categorie': categorie,
      if (epingle != null) 'epingle': epingle,
      if (brouillon != null) 'brouillon': brouillon,
      if (audience != null) 'audience': audience,
      if (dateEvenement != null)
        'date_evenement': dateEvenement.toIso8601String(),
      if (lieuEvenement != null && lieuEvenement.isNotEmpty)
        'lieu_evenement': lieuEvenement,
      if (inscriptionEnLigne != null) 'inscription_en_ligne': inscriptionEnLigne,
      if (notifier != null) 'notifier': notifier,
      if (rubrique != null && rubrique.isNotEmpty) 'rubrique': rubrique,
      if (statutPublication != null && statutPublication.isNotEmpty)
        'statut_publication': statutPublication,
    });
  }

  Future<Map<String, dynamic>> createLivre({
    required String titre,
    required String auteur,
    required int prixFcfa,
    String? description,
    String? format,
    String? categorie,
    String? couvertureId,
    String? fichierId,
  }) async {
    return _post('/admin/livres', {
      'titre': titre,
      'auteur': auteur,
      'prix_fcfa': prixFcfa,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (format != null && format.isNotEmpty) 'format': format,
      if (categorie != null && categorie.isNotEmpty) 'categorie': categorie,
      if (couvertureId != null && couvertureId.isNotEmpty)
        'couverture_id': couvertureId,
      if (fichierId != null && fichierId.isNotEmpty) 'fichier_id': fichierId,
      'publie': true,
    });
  }

  Future<Map<String, dynamic>> _put(
      String path, Map<String, dynamic> body) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .put(Uri.parse('$kApiBaseUrl$path'),
              headers: headers, body: jsonEncode(body))
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Correctif partiel, 21 nov. 2026, carte 3 : même modèle que
  /// _put, pour les routes PATCH (message, éphémère).
  Future<Map<String, dynamic>> _patch(
      String path, Map<String, dynamic> body) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .patch(Uri.parse('$kApiBaseUrl$path'),
              headers: headers, body: jsonEncode(body))
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    final data = jsonDecode(res.body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Modification d'un livre déjà publié côté serveur, PUT
  /// /admin/livres/:id, schéma serveur partiel (livreS.partial()).
  /// Ne change ni les achats déjà payés ni leurs factures, qui sont
  /// des copies d'origine côté serveur. Réservé à admin_general.
  Future<Map<String, dynamic>> updateLivre(
    String id, {
    String? titre,
    String? auteur,
    int? prixFcfa,
    String? description,
    String? format,
    String? categorie,
    String? couvertureId,
    String? fichierId,
    bool? publie,
  }) async {
    return _put('/admin/livres/$id', {
      if (titre != null) 'titre': titre,
      if (auteur != null) 'auteur': auteur,
      if (prixFcfa != null) 'prix_fcfa': prixFcfa,
      if (description != null) 'description': description,
      if (format != null) 'format': format,
      if (categorie != null) 'categorie': categorie,
      if (couvertureId != null && couvertureId.isNotEmpty)
        'couverture_id': couvertureId,
      if (fichierId != null && fichierId.isNotEmpty) 'fichier_id': fichierId,
      if (publie != null) 'publie': publie,
    });
  }

  Future<Map<String, dynamic>> updateEnseignement(
    String id, {
    String? titre,
    String? orateur,
    String? audioId,
    String? lienAudio,
    String? description,
    String? thematique,
    String? format,
    String? categorie,
    String? duree,
    String? dateTexte,
    String? rubrique,
    String? statutPublication,
    DateTime? programmeeLe,
    bool annulerProgrammation = false,
  }) async {
    return _put('/admin/enseignements/$id', {
      if (titre != null) 'titre': titre,
      if (orateur != null && orateur.isNotEmpty) 'orateur': orateur,
      if (audioId != null && audioId.isNotEmpty) 'audio_id': audioId,
      if (lienAudio != null && lienAudio.isNotEmpty) 'lien_audio': lienAudio,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (thematique != null && thematique.isNotEmpty) 'thematique': thematique,
      if (format != null && format.isNotEmpty) 'format': format,
      if (categorie != null && categorie.isNotEmpty) 'categorie': categorie,
      if (duree != null && duree.isNotEmpty) 'duree': duree,
      if (dateTexte != null && dateTexte.isNotEmpty) 'date_texte': dateTexte,
      if (rubrique != null && rubrique.isNotEmpty) 'rubrique': rubrique,
      if (statutPublication != null && statutPublication.isNotEmpty)
        'statut_publication': statutPublication,
      if (annulerProgrammation)
        'programmee_le': null
      else if (programmeeLe != null)
        'programmee_le': programmeeLe.toIso8601String(),
    });
  }

  /// Création, modification et retrait d'une sélection audio,
  /// POST, PUT et DELETE /admin/selections-audio, tranche T13.
  /// Réservé à l'administrateur général côté serveur.
  Future<Map<String, dynamic>> createSelectionAudio({
    required String titre,
    String? description,
    List<String>? audioIds,
    int? ordre,
  }) async {
    return _post('/admin/selections-audio', {
      'titre': titre,
      if (description != null && description.isNotEmpty)
        'description': description,
      if (audioIds != null) 'audio_ids': audioIds,
      if (ordre != null) 'ordre': ordre,
    });
  }

  Future<Map<String, dynamic>> updateSelectionAudio(
    String id, {
    String? titre,
    String? description,
    List<String>? audioIds,
    int? ordre,
  }) async {
    return _put('/admin/selections-audio/$id', {
      if (titre != null) 'titre': titre,
      if (description != null) 'description': description,
      if (audioIds != null) 'audio_ids': audioIds,
      if (ordre != null) 'ordre': ordre,
    });
  }

  Future<void> deleteSelectionAudio(String id) async {
    await _delete('/admin/selections-audio/$id');
  }

  Future<void> deleteActualite(String id) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .delete(Uri.parse('$kApiBaseUrl/admin/actualites/$id'),
              headers: headers)
          .timeout(const Duration(seconds: 30)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
  }

  /// Modification d'une actualite deja publiee, PUT /admin/actualites/:id.
  /// Reservee au compte administrateur general, comme sa suppression.
  /// Une date future programme, annulerProgrammation remet la
  /// publication immediate (nul explicite cote serveur).
  Future<void> updateActualite(String id,
      {String? titre,
      String? texte,
      String? imageId,
      DateTime? programmeeLe,
      bool annulerProgrammation = false,
      String? categorie,
      bool? epingle,
      bool? brouillon,
      String? audience,
      DateTime? dateEvenement,
      String? lieuEvenement,
      bool? notifier,
      String? rubrique,
      String? statutPublication}) async {
    await _put('/admin/actualites/$id', {
      if (titre != null) 'titre': titre,
      if (texte != null) 'texte': texte,
      if (imageId != null && imageId.isNotEmpty) 'image_id': imageId,
      if (annulerProgrammation)
        'programmee_le': null
      else if (programmeeLe != null)
        'programmee_le': programmeeLe.toIso8601String(),
      if (categorie != null) 'categorie': categorie,
      if (epingle != null) 'epingle': epingle,
      if (brouillon != null) 'brouillon': brouillon,
      if (audience != null) 'audience': audience,
      if (dateEvenement != null)
        'date_evenement': dateEvenement.toIso8601String(),
      if (lieuEvenement != null && lieuEvenement.isNotEmpty)
        'lieu_evenement': lieuEvenement,
      if (notifier != null) 'notifier': notifier,
      if (rubrique != null && rubrique.isNotEmpty) 'rubrique': rubrique,
      if (statutPublication != null && statutPublication.isNotEmpty)
        'statut_publication': statutPublication,
    });
  }

  Future<Map<String, dynamic>> createDon(int montantFcfa) async {
    return _post('/paiements/don', {'montant_fcfa': montantFcfa});
  }

  // Cotisation et carte, 28 oct. 2026 : mêmes règles que le don,
  // mais avec un type distinct côté serveur, pour que
  // l'administrateur voie exactement ce que le membre a payé.
  Future<Map<String, dynamic>> createCotisation(int montantFcfa) async {
    return _post('/paiements/cotisation', {'montant_fcfa': montantFcfa});
  }

  /// Paiement de la carte physique optionnelle seulement.
  /// Le serveur impose 1 000 FCFA. La carte numérique et
  /// son QR restent gratuits et actifs sans ce paiement.
  Future<Map<String, dynamic>> createCarte(int montantFcfa) async {
    return _post('/paiements/carte', {'montant_fcfa': montantFcfa});
  }

  // Moyens de paiement, T16, 26 nov. 2026 : la liste vient du
  // serveur, selon la configuration. Un moyen sans identifiants
  // n'est pas proposé comme disponible.
  Future<List<Map<String, dynamic>>> fetchMoyensPaiement() =>
      _list('/paiements/moyens');

  // Crée le paiement chez le prestataire choisi pour une demande
  // en attente, et retourne l'URL à ouvrir. Pour MTN, pas d'URL :
  // le membre autorise sur son téléphone.
  Future<Map<String, dynamic>> payerPaiement(
          String reference, String moyen) async =>
      _post('/paiements/$reference/payer', {'moyen': moyen});

  // État d'une demande, avec vérification chez le prestataire
  // quand elle est en attente.
  Future<Map<String, dynamic>> fetchEtatPaiement(String reference) async {
    final data = await _get('/paiements/$reference/etat');
    return Map<String, dynamic>.from(data as Map);
  }

  // Abonnement Plateforme, carte 83, 7 nov. 2026 : 100 000 FCFA
  // par an, montant fixe côté serveur, comme la carte. La
  // demande reste en attente tant que la structure ne l'a pas
  // validée après contrôle de son compte Wave.
  Future<Map<String, dynamic>> createAbonnementPlateforme(
      int montantFcfa) async {
    return _post('/paiements/plateforme', {'montant_fcfa': montantFcfa});
  }

  // Enseignements Plateforme, carte 83 : envoi pour validation,
  // liste de l'auteur, et lecture des enseignements en attente
  // par la structure. Tant que le serveur n'a pas ces routes,
  // l'appel échoue et l'application garde tout en local.
  Future<Map<String, dynamic>> createEnseignementPlateforme(
      Map<String, dynamic> corps) async {
    return _post('/plateforme/enseignements', corps);
  }

  Future<List<Map<String, dynamic>>> fetchMesEnseignementsPlateforme() =>
      _list('/plateforme/mes-enseignements');

  Future<Map<String, dynamic>> fetchAbonnementPlateforme() async {
    final data = await _get('/plateforme/abonnement');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  // Versement d'un camp, 31 oct. 2026 : le serveur calcule le
  // numéro et le montant exact du versement suivant, jamais
  // l'application. Une demande en attente pour ce versement est
  // renvoyée telle quelle, sans doublon.
  Future<Map<String, dynamic>> createVersementCamp(String evenementId) {
    return _post('/paiements/camp', {'evenement_id': evenementId});
  }

  // Paiement du camp en une fois, 31 oct. 2026 : le solde complet
  // en une seule demande, sans numéro de versement. Une demande
  // en attente pour le solde est renvoyée telle quelle.
  Future<Map<String, dynamic>> createPaiementTotalCamp(String evenementId) {
    return _post('/paiements/camp/total', {'evenement_id': evenementId});
  }

  // Don de camp ou de retraite, 31 oct. 2026 : le serveur résout
  // le bénéficiaire par son numéro ou son e-mail, sans jamais
  // renvoyer ses données. La réponse dit seulement si le don est
  // attaché tout de suite ou en attente.
  Future<Map<String, dynamic>> createDonCamp(
      String evenementId, String nom, String contact, String message) {
    return _post('/dons/camp', {
      'evenement_id': evenementId,
      'beneficiaire_nom': nom,
      'beneficiaire_contact': contact,
      'message': message
    });
  }

  // Plan camp pour plusieurs personnes, lot 6, 11 déc. 2026 :
  // lecture du plan de l'offrant connecté, total, confirmé,
  // reste et prochaine échéance calculés par le serveur.
  // Plan null sans inscription pour plusieurs personnes.
  Future<Map<String, dynamic>> fetchPlanCamp(String evenementId) async {
    final data = await _get('/evenements/$evenementId/plan-camp');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  // Créer ou reprendre la prochaine échéance du plan. Le
  // serveur rend une demande par personne, en attente de
  // validation, jamais payée à la création. Un second appel
  // rend les mêmes demandes, sans doublon.
  Future<Map<String, dynamic>> createEcheancePlanCamp(String evenementId) {
    return _post('/evenements/$evenementId/plan-camp/echeance', {});
  }

  // Inscriptions du membre connecté, avec la progression des
  // versements pour les camps payants : tarif, montant payé,
  // versements validés, pass visible ou non, versement en attente.
  Future<List<Map<String, dynamic>>> fetchMesInscriptions() =>
      _list('/moi/inscriptions');

  // Paiements du membre connecté, pour la synchronisation au
  // chargement : statut serveur confirmé, en attente ou refusé,
  // avec les lignes d'achat, titres et prix des livres.
  Future<List<Map<String, dynamic>>> fetchMyPayments() =>
      _list('/moi/paiements');

  // Tous les paiements des membres, périmètre serveur : en attente,
  // confirmés ou refusés, avec filtres type, établissement et période.
  Future<List<Map<String, dynamic>>> fetchAdminPayments(
      {String? statut,
      String? matricule,
      String? type,
      String? etablissementId,
      String? debut,
      String? fin}) {
    final params = <String>[];
    if (statut != null) params.add('statut=$statut');
    if (matricule != null && matricule.isNotEmpty)
      params.add('matricule=${Uri.encodeComponent(matricule)}');
    if (type != null) params.add('type=$type');
    if (etablissementId != null)
      params.add('etablissement_id=$etablissementId');
    if (debut != null) params.add('debut=$debut');
    if (fin != null) params.add('fin=$fin');
    return _list(params.isEmpty
        ? '/admin/paiements'
        : '/admin/paiements?${params.join('&')}');
  }

  // Totaux des paiements du périmètre, mêmes filtres que la liste,
  // sans le statut pour garder la ventilation par statut.
  Future<Map<String, dynamic>> fetchAdminPaymentsTotaux(
      {String? type,
      String? statut,
      String? matricule,
      String? etablissementId,
      String? debut,
      String? fin}) async {
    final params = <String>[];
    if (type != null) params.add('type=$type');
    if (statut != null) params.add('statut=$statut');
    if (matricule != null && matricule.isNotEmpty)
      params.add('matricule=${Uri.encodeComponent(matricule)}');
    if (etablissementId != null)
      params.add('etablissement_id=$etablissementId');
    if (debut != null) params.add('debut=$debut');
    if (fin != null) params.add('fin=$fin');
    final data = await _get(params.isEmpty
        ? '/admin/paiements/totaux'
        : '/admin/paiements/totaux?${params.join('&')}');
    return data as Map<String, dynamic>;
  }

  /// Signal de presence, appele a chaque synchronisation reussie.
  /// Sans corps : le serveur horodate le membre a partir du jeton.
  Future<void> heartbeat() async {
    await _post('/moi/activite', {});
  }

  /// Membres en ligne, reserve a l'administrateur general.
  Future<List<Map<String, dynamic>>> fetchOnlineMembers() =>
      _list('/admin/en-ligne');

  /// Envoi d'un rapport de bug, POST /rapports-bug, membre ou admin.
  /// Le corps est déjà nettoyé par BugReports avant l'envoi.
  Future<Map<String, dynamic>> sendBugReport(Map<String, dynamic> body) =>
      _post('/rapports-bug', body);

  // Présences, phase 1, 29 oct. 2026 : le périmètre est contrôlé par le
  // serveur, jamais ici. Les routes renvoient une erreur lisible en cas
  // de doublon ou de refus de périmètre, affichée telle quelle.
  Future<Map<String, dynamic>> scanPresence(
          {required String activiteId, required String matricule}) =>
      _post('/presences/scan',
          {'activite_id': activiteId, 'matricule': matricule});
  Future<Map<String, dynamic>> addPresenceManuel(
          {required String activiteId, required String membreId}) =>
      _post('/presences/manuel',
          {'activite_id': activiteId, 'membre_id': membreId});
  Future<Map<String, dynamic>> fetchPresencesActivite(String activiteId) async {
    final data = await _get('/presences/activite/$activiteId');
    if (data is Map<String, dynamic>) return data;
    return {'activite': <String, dynamic>{}, 'entrees': <dynamic>[]};
  }

  // Taux de présence par camp, lot 1, 31 oct. 2026 : calcul côté
  // serveur, dans le périmètre de l'appelant, comme la liste.
  Future<Map<String, dynamic>> fetchTauxPresence(String activiteId) async {
    final data = await _get('/presences/activite/$activiteId/taux');
    if (data is Map<String, dynamic>) return data;
    return {'inscrits': 0, 'presents': 0, 'taux': null};
  }

  // Présence du membre connecté sur un camp, lot 1, 31 oct. 2026 :
  // ne renvoie que sa propre ligne, jamais celle d'un autre membre.
  Future<Map<String, dynamic>> fetchMaPresence(String activiteId) async {
    final data = await _get('/moi/presences/$activiteId');
    return data;

  }

  // Prochain culte, tranche 1, 19 nov. 2026 : le membre confirme
  // lui-même sa présence au culte, une seule fois (409 si déjà
  // présent, reprise si annulée avant), et il peut l'annuler.
  Future<Map<String, dynamic>> confirmerPresenceCulte(String activiteId) async {
    final data = await _post('/moi/presences/$activiteId', {});
    return data;
  }

  Future<Map<String, dynamic>> annulerMaPresenceCulte(String activiteId) async {
    final data = await _post('/moi/presences/$activiteId/annuler', {});
    return data;
  }

  // Défi quiz hebdomadaire entre établissements, 31 oct. 2026 :
  // envoi de la participation (une seule comptée par semaine, le
  // serveur renvoie la participation existante sinon), lecture de la
  // participation de la semaine en cours, classement de la semaine.
  Future<Map<String, dynamic>> submitDefiParticipation(int score, int total) =>
      _post('/defi/participer', {'score': score, 'total': total});

  Future<Map<String, dynamic>> fetchDefiMoi() async {
    final data = await _get('/defi/moi');
    if (data is Map<String, dynamic>) return data;
    return {'semaine': '', 'participation': null};
  }

  Future<Map<String, dynamic>> fetchDefiClassement() async {
    final data = await _get('/defi/classement');
    if (data is Map<String, dynamic>) return data;
    return {
      'semaine': '',
      'classement': <dynamic>[],
      'membre': <String, dynamic>{}
    };
  }

  // Jeux bibliques, lot du 11 déc. 2026 : duels, défi de
  // cellule, mode Paliers, aide de la cellule, progression.
  // Correction et anti-triche côté serveur, réponse verrouillée.
  Future<Map<String, dynamic>> jeuxProgression() async {
    final data = await _get('/jeux/progression');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<List<Map<String, dynamic>>> jeuxDuels() async {
    final data = await _get('/jeux/duels');
    if (data is Map && data['duels'] is List) {
      return (data['duels'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> jeuxCreerDuel({
    String? adversaireId,
    required String langue,
  }) =>
      _post('/jeux/duels', {
        if (adversaireId != null && adversaireId.isNotEmpty)
          'adversaire_id': adversaireId,
        'langue': langue,
      });

  Future<Map<String, dynamic>> jeuxRejoindreDuel(String code) =>
      _post('/jeux/duels/rejoindre', {'code': code});

  Future<Map<String, dynamic>> jeuxDuel(String id) async {
    final data = await _get('/jeux/duels/$id');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> jeuxDuelAction(String id, String action) =>
      _post('/jeux/duels/$id/$action', {});

  Future<Map<String, dynamic>> jeuxDuelRepondre(
    String id, {
    required String questionId,
    required int choix,
    required int tempsMs,
  }) =>
      _post('/jeux/duels/$id/repondre', {
        'question_id': questionId,
        'choix': choix,
        'temps_ms': tempsMs,
      });

  Future<List<Map<String, dynamic>>> jeuxDefisCellule() async {
    final data = await _get('/jeux/defis-cellule');
    if (data is Map && data['defis'] is List) {
      return (data['defis'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> jeuxDefiCellule(String id) async {
    final data = await _get('/jeux/defis-cellule/$id');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> jeuxCreerDefiCellule({
    required String etablissementAdverseId,
    required String langue,
  }) =>
      _post('/jeux/defis-cellule', {
        'etablissement_adverse_id': etablissementAdverseId,
        'langue': langue,
      });

  Future<Map<String, dynamic>> jeuxDefiCelluleAction(
          String id, String action) =>
      _post('/jeux/defis-cellule/$id/$action', {});

  Future<Map<String, dynamic>> jeuxDefiCelluleParticiper(
    String id,
    List<Map<String, dynamic>> reponses,
  ) =>
      _post('/jeux/defis-cellule/$id/participer', {'reponses': reponses});

  Future<Map<String, dynamic>> jeuxDemarrerPaliers(String langue) =>
      _post('/jeux/paliers', {'langue': langue});

  Future<Map<String, dynamic>> jeuxPaliersRepondre(
    String id, {
    required String questionId,
    required int choix,
    required int tempsMs,
  }) =>
      _post('/jeux/paliers/$id/repondre', {
        'question_id': questionId,
        'choix': choix,
        'temps_ms': tempsMs,
      });

  Future<Map<String, dynamic>> jeuxPaliersAbandonner(String id) =>
      _post('/jeux/paliers/$id/abandonner', {});

  Future<Map<String, dynamic>> jeuxPaliersJoker(
    String id, {
    required String type,
    required String questionId,
  }) =>
      _post('/jeux/paliers/$id/jokers', {
        'type': type,
        'question_id': questionId,
      });

  Future<List<Map<String, dynamic>>> jeuxAidesCelluleEnAttente() async {
    final data = await _get('/jeux/aides-cellule/en-attente');
    if (data is Map && data['aides'] is List) {
      return (data['aides'] as List).cast<Map<String, dynamic>>();
    }
    return const [];
  }

  Future<Map<String, dynamic>> jeuxAideCellule(String id) async {
    final data = await _get('/jeux/aides-cellule/$id');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> jeuxAideCelluleRepondre(
          String id, int choix) =>
      _post('/jeux/aides-cellule/$id/repondre', {'choix': choix});

  Future<Map<String, dynamic>> jeuxClassement(String portee) async {
    final data = await _get('/jeux/classement?portee=$portee');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> jeuxClassementOptIn(bool actif) =>
      _post('/jeux/classement/opt-in', {'actif': actif});

  Future<Map<String, dynamic>> jeuxBloquer(String membreId) =>
      _post('/jeux/blocages', {'membre_id': membreId});

  Future<Map<String, dynamic>> jeuxSignaler(
          String membreId, String motif) =>
      _post('/jeux/signalements', {'membre_id': membreId, 'motif': motif});

  // Compétitions quiz de la structure : client API typé.
  // Football retiré le 11 déc. 2026, anciennes données gardées
  // côté serveur, aucune entrée dans l'application.
  // Les règles d'accès, les périmètres et l'homologation restent
  // exclusivement contrôlés par l'API ; le client ne calcule aucun score
  // national et ne peut pas homologuer une épreuve.
  Future<List<Map<String, dynamic>>> fetchCompetitionSaisons() =>
      _list('/competitions/saisons');

  Future<Map<String, dynamic>> creerCompetitionSaison({
    required String nom,
    required String dateDebut,
    required String dateFin,
  }) =>
      _post('/competitions/saisons', {
        'nom': nom,
        'date_debut': dateDebut,
        'date_fin': dateFin,
      });

  Future<List<Map<String, dynamic>>> fetchQualificationsCompetitionSaison(
    String saisonId,
  ) =>
      _list('/competitions/saisons/$saisonId/qualifications');

  Future<Map<String, dynamic>> enregistrerQualificationCompetitionSaison({
    required String saisonId,
    required String competitionId,
    required String cibleType,
    String? membreId,
    String? equipeId,
    required String decision,
    required String motif,
  }) =>
      _post('/competitions/saisons/$saisonId/qualifications', {
        'competition_id': competitionId,
        'cible_type': cibleType,
        if (membreId != null) 'membre_id': membreId,
        if (equipeId != null) 'equipe_id': equipeId,
        'decision': decision,
        'motif': motif,
      });

  Future<Map<String, dynamic>> changerPhaseCompetitionSaison(
    String saisonId,
    String phase,
  ) =>
      _patch('/competitions/saisons/$saisonId/phase', {'phase': phase});

  Future<Map<String, dynamic>> changerStatutCompetitionSaison(
    String saisonId,
    String statut,
  ) =>
      _patch('/competitions/saisons/$saisonId/statut', {'statut': statut});

  Future<List<Map<String, dynamic>>> fetchCompetitions({
    String? saisonId,
    String? discipline,
    String? statut,
    String? delegationId,
    String? evenementId,
  }) {
    final filtres = <String, String>{
      if (saisonId != null && saisonId.isNotEmpty) 'saison_id': saisonId,
      if (discipline != null && discipline.isNotEmpty) 'discipline': discipline,
      if (delegationId != null && delegationId.isNotEmpty) 'delegation_id': delegationId,
      if (evenementId != null && evenementId.isNotEmpty) 'evenement_id': evenementId,
      if (statut != null && statut.isNotEmpty) 'statut': statut,
    };
    final query = filtres.entries
        .map((e) =>
            '${Uri.encodeQueryComponent(e.key)}=${Uri.encodeQueryComponent(e.value)}')
        .join('&');
    return _list(query.isEmpty ? '/competitions' : '/competitions?$query');
  }

  Future<Map<String, dynamic>> fetchSyntheseCampNational(String evenementId) async {
    final data = await _get('/competitions/evenements/$evenementId/synthese');
    if (data is Map<String, dynamic>) return data;
    return <String, dynamic>{};
  }

  Future<Map<String, dynamic>> fetchCompetition(String competitionId) async {
    final data = await _get('/competitions/$competitionId');
    if (data is Map<String, dynamic>) return data;
    return <String, dynamic>{};
  }

  Future<Map<String, dynamic>> creerCompetition(
    Map<String, dynamic> donnees,
  ) =>
      _post('/competitions', donnees);

  Future<Map<String, dynamic>> inscrireCompetition(String competitionId) =>
      _post('/competitions/$competitionId/inscriptions', {});

  Future<List<Map<String, dynamic>>> fetchInscriptionsCompetition(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/inscriptions');

  Future<Map<String, dynamic>> changerStatutCompetition(
    String competitionId,
    String statut,
  ) =>
      _patch('/competitions/$competitionId/statut', {'statut': statut});

  Future<Map<String, dynamic>> supprimerCompetition(
    String competitionId,
  ) =>
      _delete('/competitions/$competitionId');

  Future<Map<String, dynamic>> soumettreHomologationCompetition(
    String competitionId,
  ) =>
      _post('/competitions/$competitionId/soumettre-homologation', {});

  Future<Map<String, dynamic>> deciderHomologationCompetition(
    String competitionId, {
    required String decision,
    String? motif,
  }) =>
      _post('/admin/competitions/$competitionId/homologation', {
        'decision': decision,
        if (motif != null && motif.isNotEmpty) 'motif': motif,
      });

  // Délégations : le référentiel national est distinct des établissements.
  // Les affectations et nominations sont réservées à l'administration générale.
  Future<List<Map<String, dynamic>>> fetchCompetitionDelegations() =>
      _list('/delegations');

  Future<Map<String, dynamic>> creerDelegation({
    required String code,
    required String nom,
    required String niveau,
    String? parentId,
  }) =>
      _post('/admin/delegations', {
        'code': code,
        'nom': nom,
        'niveau': niveau,
        if (parentId != null) 'parent_id': parentId,
      });

  Future<Map<String, dynamic>> affecterMembreDelegation({
    required String delegationId,
    required String membreId,
  }) =>
      _post('/admin/delegations/$delegationId/membres', {'membre_id': membreId});

  Future<Map<String, dynamic>> nommerResponsableDelegation({
    required String delegationId,
    required String membreId,
    String permission = 'gerer_competitions',
  }) =>
      _post('/admin/delegations/$delegationId/responsables', {
        'membre_id': membreId,
        'permission': permission,
      });

  Future<Map<String, dynamic>> creerCompetitionDelegation({
    required String delegationId,
    required Map<String, dynamic> donnees,
  }) =>
      _post('/delegations/$delegationId/competitions', donnees);

  // Quiz biblique : les réponses correctes ne sont jamais chargées
  // dans l'espace participant. La vue d'administration est distincte.
  Future<Map<String, dynamic>> fetchQuestionsQuiz(String competitionId) async {
    final data = await _get('/competitions/$competitionId/quiz/questions');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<List<Map<String, dynamic>>> fetchQuestionsQuizAdministration(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/quiz/administration/questions');

  Future<Map<String, dynamic>> creerQuestionQuiz(
    String competitionId,
    Map<String, dynamic> donnees,
  ) =>
      _post('/competitions/$competitionId/quiz/questions', donnees);

  Future<Map<String, dynamic>> modifierQuestionQuiz(
    String competitionId, {
    required String questionId,
    required Map<String, dynamic> donnees,
  }) =>
      _patch(
        '/competitions/$competitionId/quiz/questions/$questionId',
        donnees,
      );

  Future<Map<String, dynamic>> supprimerQuestionQuiz(
    String competitionId,
    String questionId,
  ) =>
      _delete('/competitions/$competitionId/quiz/questions/$questionId');

  Future<Map<String, dynamic>> publierQuestionQuiz(
    String competitionId, {
    required String questionId,
    required bool publiee,
  }) =>
      _patch(
        '/competitions/$competitionId/quiz/questions/$questionId/publication',
        {'publiee': publiee},
      );

  Future<Map<String, dynamic>> configurerDureeQuiz(
    String competitionId,
    int dureeMinutes,
  ) =>
      _patch('/competitions/$competitionId/quiz/configuration', {
        'duree_minutes': dureeMinutes,
      });

  Future<Map<String, dynamic>> demarrerQuiz(String competitionId) =>
      _post('/competitions/$competitionId/quiz/demarrer', {});

  Future<Map<String, dynamic>> soumettreTentativeQuiz(
    String competitionId, {
    required String tentativeId,
    required Map<String, dynamic> reponses,
  }) =>
      _post(
        '/competitions/$competitionId/quiz/tentatives/$tentativeId/soumettre',
        {'reponses': reponses},
      );

  Future<List<Map<String, dynamic>>> fetchMesTentativesQuiz(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/quiz/mes-tentatives');

  Future<List<Map<String, dynamic>>> fetchTentativesQuizAdministration(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/quiz/administration/tentatives');

  Future<Map<String, dynamic>> contesterTentativeQuiz(
    String competitionId, {
    required String tentativeId,
    required String motif,
  }) =>
      _post('/competitions/$competitionId/quiz/tentatives/$tentativeId/contester', {
        'motif': motif,
      });

  Future<Map<String, dynamic>> deciderContestationQuiz(
    String competitionId, {
    required String contestationId,
    required String decision,
    required String motifDecision,
    int? scoreCorrige,
  }) =>
      _post('/admin/competitions/$competitionId/quiz/contestations/$contestationId/decision', {
        'decision': decision,
        'motif_decision': motifDecision,
        if (scoreCorrige != null) 'score_corrige': scoreCorrige,
      });
  // Football : les classements affichés proviennent exclusivement
  // des scores validés par l'administration.
  Future<List<Map<String, dynamic>>> fetchEquipesFootball(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/football/equipes');

  Future<Map<String, dynamic>> creerEquipeFootball(
    String competitionId, {
    required String nom,
    String? code,
  }) =>
      _post('/competitions/$competitionId/football/equipes', {
        'nom': nom,
        if (code != null && code.isNotEmpty) 'code': code,
      });

  Future<Map<String, dynamic>> modifierEquipeFootball(
    String competitionId,
    String equipeId, {
    required String nom,
    String? code,
  }) =>
      _patch('/competitions/$competitionId/football/equipes/$equipeId', {
        'nom': nom,
        'code': code,
      });

  Future<List<Map<String, dynamic>>> fetchJoueursEquipeFootball(
    String competitionId,
    String equipeId,
  ) =>
      _list('/competitions/$competitionId/football/equipes/$equipeId/joueurs');

  Future<Map<String, dynamic>> ajouterJoueurEquipeFootball(
    String competitionId,
    String equipeId, {
    required String membreId,
    required int numero,
    String? poste,
  }) =>
      _post('/competitions/$competitionId/football/equipes/$equipeId/joueurs', {
        'membre_id': membreId,
        'numero': numero,
        if (poste != null && poste.isNotEmpty) 'poste': poste,
      });

  Future<Map<String, dynamic>> modifierJoueurEquipeFootball(
    String competitionId,
    String equipeId,
    String joueurId, {
    required int numero,
    String? poste,
  }) =>
      _patch('/competitions/$competitionId/football/equipes/$equipeId/joueurs/$joueurId', {
        'numero': numero,
        'poste': poste,
      });

  Future<Map<String, dynamic>> retirerJoueurEquipeFootball(
    String competitionId,
    String equipeId,
    String joueurId,
  ) async {
    final data = await _delete(
      '/competitions/$competitionId/football/equipes/$equipeId/joueurs/$joueurId',
    );
    return data;
  }

  Future<List<Map<String, dynamic>>> fetchMatchsFootball(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/football/matchs');

  Future<Map<String, dynamic>> creerMatchFootball(
    String competitionId, {
    required String equipeDomicileId,
    required String equipeExterieurId,
    int journee = 1,
    String? datePrevue,
    String? lieu,
  }) =>
      _post('/competitions/$competitionId/football/matchs', {
        'equipe_domicile_id': equipeDomicileId,
        'equipe_exterieur_id': equipeExterieurId,
        'journee': journee,
        if (datePrevue != null && datePrevue.isNotEmpty)
          'date_prevue': datePrevue,
        if (lieu != null && lieu.isNotEmpty) 'lieu': lieu,
      });

  Future<Map<String, dynamic>> modifierProgrammationMatchFootball(
    String competitionId,
    String matchId, {
    required int journee,
    String? datePrevue,
    String lieu = '',
  }) =>
      _patch('/competitions/$competitionId/football/matchs/$matchId', {
        'journee': journee,
        'date_prevue': datePrevue,
        'lieu': lieu,
      });

  Future<Map<String, dynamic>> fetchFeuilleMatchFootball(
    String competitionId,
    String matchId,
  ) async {
    final data = await _get('/competitions/$competitionId/football/matchs/$matchId/feuille');
    return data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> enregistrerFeuilleMatchFootball(
    String competitionId,
    String matchId,
    String equipeId, {
    required List<Map<String, String>> joueurs,
  }) =>
      _put('/competitions/$competitionId/football/matchs/$matchId/equipes/$equipeId/feuille', {
        'joueurs': joueurs,
      });

  Future<List<Map<String, dynamic>>> fetchEvenementsMatchFootball(
    String competitionId,
    String matchId,
  ) async {
    final data = await _get('/competitions/$competitionId/football/matchs/$matchId/evenements');
    return (data as List).cast<Map<String, dynamic>>();
  }

  Future<Map<String, dynamic>> ajouterEvenementMatchFootball(
    String competitionId,
    String matchId, {
    required String equipeId,
    required String type,
    required String joueurId,
    String? joueurRemplaceId,
    int? minute,
    String? detail,
  }) =>
      _post('/competitions/$competitionId/football/matchs/$matchId/evenements', {
        'equipe_id': equipeId,
        'type': type,
        'joueur_id': joueurId,
        if (joueurRemplaceId != null) 'joueur_remplace_id': joueurRemplaceId,
        if (minute != null) 'minute': minute,
        if (detail != null && detail.trim().isNotEmpty) 'detail': detail.trim(),
      });

  Future<Map<String, dynamic>> soumettreScoreFootball(
    String competitionId, {
    required String matchId,
    required int scoreDomicile,
    required int scoreExterieur,
  }) =>
      _patch('/competitions/$competitionId/football/matchs/$matchId/score', {
        'score_domicile': scoreDomicile,
        'score_exterieur': scoreExterieur,
      });

  Future<Map<String, dynamic>> validerScoreFootball(
    String competitionId,
    String matchId,
  ) =>
      _post('/admin/competitions/$competitionId/football/matchs/$matchId/valider', {});

  Future<Map<String, dynamic>> confirmerScoreAmicalFootball(
    String competitionId,
    String matchId,
  ) =>
      _post('/competitions/$competitionId/football/matchs/$matchId/confirmer-amical', {});

  Future<Map<String, dynamic>> contesterScoreFootball(
    String competitionId, {
    required String matchId,
    required String motif,
  }) =>
      _post('/admin/competitions/$competitionId/football/matchs/$matchId/contester', {
        'motif': motif,
      });

  /// Statistiques individuelles d'un joueur sur les rencontres validées.
  Future<Map<String, dynamic>> fetchStatistiquesJoueurFootball(
    String competitionId,
    String joueurId,
  ) async {
    final data = await _get(
      '/competitions/$competitionId/football/joueurs/$joueurId/statistiques',
    );
    return data as Map<String, dynamic>;
  }

  Future<List<Map<String, dynamic>>> fetchClassementFootball(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/football/classement');


  Future<Map<String, dynamic>> fetchClassementsNationaux({
    String? saisonId,
    String? discipline,
    String? delegationId,
    String? evenementId,
  }) async {
    final filtres = <String, String>{
      if (saisonId != null && saisonId.isNotEmpty) 'saison_id': saisonId,
      if (discipline != null && discipline.isNotEmpty) 'discipline': discipline,
      if (delegationId != null && delegationId.isNotEmpty)
        'delegation_id': delegationId,
      if (evenementId != null && evenementId.isNotEmpty)
        'evenement_id': evenementId,
    };
    final query = filtres.entries
        .map((e) =>
            '${Uri.encodeQueryComponent(e.key)}=${Uri.encodeQueryComponent(e.value)}')
        .join('&');
    final data = await _get(
      query.isEmpty ? '/classements-nationaux' : '/classements-nationaux?$query',
    );
    if (data is Map<String, dynamic>) return data;
    return {
      'classements': {
        'quiz_biblique': <dynamic>[],
        'football': <dynamic>[],
      },
    };
  }

  /// Matchs entre membres, 6 déc. 2026 : défi, acceptation et
  /// résultat, mêmes 10 questions pour les deux joueurs.
  Future<Map<String, dynamic>> creerMatch({
    required String defieId,
    required String langue,
    required List<int> indices,
  }) =>
      _post('/matchs', {
        'defie_id': defieId,
        'langue': langue,
        'indices': indices,
      });

  Future<List<Map<String, dynamic>>> fetchMatchs() => _list('/matchs');

  Future<Map<String, dynamic>> fetchMatch(String matchId) async {
    final data = await _get('/matchs/$matchId');
    return data is Map<String, dynamic> ? data : <String, dynamic>{};
  }

  Future<Map<String, dynamic>> accepterMatch(String matchId) =>
      _post('/matchs/$matchId/accepter', {});

  Future<Map<String, dynamic>> refuserMatch(String matchId) =>
      _post('/matchs/$matchId/refuser', {});

  Future<Map<String, dynamic>> soumettreResultatMatch(
    String matchId, {
    required int niveau,
    required int score,
  }) =>
      _post('/matchs/$matchId/resultat', {
        'niveau': niveau,
        'score': score,
      });

  /// Classement en direct du quiz d'une compétition, 5 premiers.
  Future<List<Map<String, dynamic>>> fetchClassementQuiz(
    String competitionId,
  ) =>
      _list('/competitions/$competitionId/quiz/classement');

  /// Questionnaires du camp ou de la retraite, ajoutés par la
  /// structure. Lecture pour les membres, écriture pour
  /// l'administration seulement, côté serveur.
  Future<List<Map<String, dynamic>>> fetchQuestionnairesCamp(
    String evenementId,
  ) =>
      _list('/evenements/$evenementId/questionnaires');

  Future<Map<String, dynamic>> ajouterQuestionnaireCamp(
    String evenementId, {
    required String type,
    required String reference,
  }) =>
      _post('/evenements/$evenementId/questionnaires', {
        'type': type,
        'reference': reference,
      });

  Future<void> retirerQuestionnaireCamp(
    String evenementId,
    String questionnaireId,
  ) =>
      _delete('/evenements/$evenementId/questionnaires/$questionnaireId');

  // Élections, carte 76, 7 nov. 2026 : visible seulement pendant
  // la période décidée par la structure. Hors période, le serveur
  // renvoie { election: null } : aucune tuile, aucun menu, aucune
  // trace. Pendant le vote, les membres voient les scores en
  // direct, salve 28 nov. 2026, totaux par candidat et total des
  // voix, sans jamais exposer qui a voté pour qui. Un vote par
  // membre, imposé côté serveur.
  Future<Map<String, dynamic>> fetchElectionActuelle() async {
    final data = await _get('/elections/actuelle');
    if (data is Map<String, dynamic>) return data;
    return {'election': null};
  }

  Future<Map<String, dynamic>> voterElection(
          String electionId, String candidatId) =>
      _post('/elections/$electionId/voter', {'candidat_id': candidatId});

  Future<Map<String, dynamic>> fetchResultatsElection(String electionId) async {
    final data = await _get('/elections/$electionId/resultats');
    if (data is Map<String, dynamic>) return data;
    return {
      'election': <String, dynamic>{},
      'total_voix': 0,
      'resultats': <dynamic>[]
    };
  }

  Future<List<Map<String, dynamic>>> fetchElectionsAdmin() =>
      _list('/admin/elections');

  Future<Map<String, dynamic>> fetchElectionAdmin(String id) async {
    final data = await _get('/admin/elections/$id');
    if (data is Map<String, dynamic>) return data;
    return {'candidats': <dynamic>[], 'total_voix': 0};
  }

  /// Création par l'administrateur général : les candidats sont
  /// désignés par matricule, résolus côté serveur. Les dates sont
  /// envoyées en UTC, avec décalage, comme le serveur l'exige.
  Future<Map<String, dynamic>> creerElection(
          {required String titre,
          String? description,
          String? poste,
          required DateTime debut,
          required DateTime fin,
          required List<String> matricules}) =>
      _post('/admin/elections', {
        'titre': titre,
        if (description != null && description.isNotEmpty)
          'description': description,
        if (poste != null && poste.isNotEmpty) 'poste': poste,
        'date_debut': debut.toUtc().toIso8601String(),
        'date_fin': fin.toUtc().toIso8601String(),
        'candidats': matricules.map((m) => {'matricule': m}).toList(),
      });

  Future<Map<String, dynamic>> ajouterCandidatElection(
          String electionId, String matricule) =>
      _post('/admin/elections/$electionId/candidats', {'matricule': matricule});

  Future<Map<String, dynamic>> modifierElection(
          String electionId, Map<String, dynamic> corps) =>
      _put('/admin/elections/$electionId', corps);

  Future<Map<String, dynamic>> annulerPresence(String presenceId) =>
      _post('/presences/$presenceId/annuler', {});
  Future<List<Map<String, dynamic>>> fetchPresences() => _list('/presences');

  /// Mes présences, 28 nov. 2026 : la liste de mes présences,
  /// nom et date de l'activité, méthode et statut.
  Future<List<Map<String, dynamic>>> fetchMesPresences() =>
      _list('/moi/presences');

  // Espace parent, 8 nov. 2026 : lien parent-enfant (demande puis
  // validation par un responsable), tableau de bord « Mes enfants »
  // et clôture d'activité. Le serveur ne renvoie jamais à un parent
  // que ses propres enfants liés et validés.
  Future<Map<String, dynamic>> demanderLienParentEnfant(
          String enfantMembreId) =>
      _post('/moi/liens-parent-enfant', {'enfant_membre_id': enfantMembreId});
  Future<List<Map<String, dynamic>>> fetchMesLiensParentEnfant() =>
      _list('/moi/liens-parent-enfant');
  Future<Map<String, dynamic>> retirerLienParentEnfant(String id) =>
      _delete('/moi/liens-parent-enfant/$id');
  // Carte 128, 11 nov. 2026 : recherche d'un enfant par nom ou par
  // matricule, pour demander un lien parent-enfant. Le serveur
  // renvoie au plus 10 résultats, triés par pertinence, avec nom,
  // matricule et établissement. La route par matricule seul reste
  // côté serveur, le flux actuel ne change pas.
  Future<List<Map<String, dynamic>>> chercherMembresParNomOuMatricule(
          String saisie) =>
      _list(
          '/moi/membres/recherche?q=${Uri.encodeQueryComponent(saisie.trim())}');

  Future<List<Map<String, dynamic>>> fetchLiensParentEnfantAdmin(
      {String? statut}) {
    final query = statut == null || statut.isEmpty
        ? ''
        : '?statut=${Uri.encodeQueryComponent(statut)}';
    return _list('/admin/liens-parent-enfant$query');
  }

  Future<Map<String, dynamic>> validerLienParentEnfant(String id) =>
      _post('/admin/liens-parent-enfant/$id/valider', {});
  Future<Map<String, dynamic>> rejeterLienParentEnfant(String id) =>
      _post('/admin/liens-parent-enfant/$id/rejeter', {});
  Future<List<Map<String, dynamic>>> fetchMesEnfants() => _list('/moi/enfants');
  Future<Map<String, dynamic>> cloturerActivite(String activiteId) =>
      _post('/presences/activite/$activiteId/cloturer', {});
  Future<List<Map<String, dynamic>>> fetchAdminMembres(
      {bool inclureSansEtablissement = false,
      String? etablissementId,
      bool details = false}) {
    final params = <String, String>{};
    if (inclureSansEtablissement) params['inclure_sans_etablissement'] = '1';
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    if (details) params['details'] = '1';
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/membres$query');
  }

  /// Carte d'un membre pour l'administration, 30 oct. 2026 : lecture
  /// seule, photo, validité et contact compris, périmètre contrôlé
  /// par le serveur.
  Future<Map<String, dynamic>> importMembres(
          List<Map<String, dynamic>> lignes) =>
      _post('/admin/membres/import', {'lignes': lignes});

  /// Carte 74, 7 nov. 2026 : dernière vérification avant
  /// publication. Analyse sans création : le serveur valide
  /// chaque ligne (format, établissement, fonction, périmètre,
  /// doublons base et fichier) et renvoie le statut ligne par
  /// ligne. Rien n'est créé ici, la publication repasse par
  /// importMembres, qui revalide tout côté serveur.
  Future<Map<String, dynamic>> analyserMembresImport(
          List<Map<String, dynamic>> lignes) =>
      _post('/admin/membres/analyser', {'lignes': lignes});

  Future<List<Map<String, dynamic>>> fetchAdminInscriptions(
          String evenementId) =>
      _list('/admin/inscriptions?evenement_id=$evenementId');

  /// Modifier ou retirer une inscription de camp, 9 points,
  /// point 5, 28 nov. 2026, administrateurs seulement.
  Future<Map<String, dynamic>> modifierInscriptionCamp(
          String id, Map<String, dynamic> corps) =>
      _patch('/admin/inscriptions/$id', corps);

  Future<void> retirerInscriptionCamp(String id) =>
      _delete('/admin/inscriptions/$id');

  /// Personnes hors système, correctif global 27 nov. 2026 :
  /// fiche personne sans compte application.
  Future<List<Map<String, dynamic>>> fetchPersonnesExternes() =>
      _list('/admin/personnes-externes');

  Future<Map<String, dynamic>> creerPersonneExterne(
          Map<String, dynamic> corps) =>
      _post('/admin/personnes-externes', corps);

  Future<Map<String, dynamic>> modifierPersonneExterne(
          String id, Map<String, dynamic> corps) =>
      _put('/admin/personnes-externes/$id', corps);

  Future<void> supprimerPersonneExterne(String id) =>
      _delete('/admin/personnes-externes/$id');

  /// Inscription au camp par un administrateur, correctif global
  /// 27 nov. 2026 : membre sans téléphone ou personne hors
  /// système, avec le contact du parent ou tuteur.
  Future<Map<String, dynamic>> inscrireAuCampAdmin(
          String evenementId, Map<String, dynamic> corps) =>
      _post('/admin/evenements/$evenementId/inscriptions', corps);

  /// Suivi des versements de camp, 2 nov. 2026, tranche 2 des 7
  /// propositions validées : lecture seule pour l'administration,
  /// jamais un paiement ni un rappel nouveau. Le périmètre est
  /// contrôlé côté serveur, comme pour les inscriptions.
  Future<Map<String, dynamic>> fetchSuiviVersements(String evenementId) async {
    final data = await _get(
        '/admin/suivi-versements?evenement_id=${Uri.encodeQueryComponent(evenementId)}');
    if (data is Map<String, dynamic>) return data;
    return {
      'camp': <String, dynamic>{},
      'totaux': <String, dynamic>{},
      'membres': <dynamic>[]
    };
  }

  /// Attestations, 2 nov. 2026, tranche 3 des 7 propositions
  /// validées : délivrance par l'administration seulement. Carte
  /// 120, 9 nov. 2026 : l'attestation est un vrai PDF du serveur,
  /// à télécharger, jamais une page HTML. Aucune méthode membre
  /// d'écriture n'existe ici, un membre ne lit que ses propres
  /// attestations.
  Future<List<Map<String, dynamic>>> fetchAttestations(
      {String? type, String? etablissementId}) {
    final params = <String, String>{};
    if (type != null && type.isNotEmpty) params['type'] = type;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/attestations$query');
  }

  Future<Map<String, dynamic>> createAttestation(Map<String, dynamic> corps) =>
      _post('/admin/attestations', corps);

  /// Carte 106, 9 nov. 2026 : annulation non destructive d'une
  /// attestation. La ligne reste consultable, marquée annulée,
  /// jamais supprimée. Le serveur renvoie la ligne mise à jour,
  /// 409 si elle est déjà annulée. Le périmètre est contrôlé
  /// côté serveur, comme pour la délivrance.
  Future<Map<String, dynamic>> annulerAttestation(String id) =>
      _post('/admin/attestations/$id/annuler', {});

  /// Carte 120, 9 nov. 2026 : téléchargement du vrai PDF de
  /// l'attestation, généré par le serveur à l'ouverture. Le
  /// serveur répond 404 si elle est introuvable, 403 hors
  /// périmètre. Le PDF porte la mention d'annulation quand
  /// l'attestation est annulée, la signature du signataire et le
  /// QR de vérification.
  Future<Uint8List> fetchAttestationPdf(String id,
      {bool membre = false}) async {
    final chemin =
        membre ? '/moi/attestations/$id/pdf' : '/admin/attestations/$id/pdf';
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl$chemin'), headers: headers)
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
    return res.bodyBytes;
  }

  /// Carte 121, 10 nov. 2026 : le membre ou la structure
  /// reçoit l'attestation par mail, au lieu de la télécharger.
  /// Le PDF envoyé est le même, avec sa mention d'annulation,
  /// sa signature et son QR. Le serveur répond 503 quand
  /// l'envoi est impossible, 409 sans adresse e-mail.
  Future<void> envoyerAttestationParMail(String id,
      {bool membre = false}) async {
    final chemin = membre
        ? '/moi/attestations/$id/envoyer'
        : '/admin/attestations/$id/envoyer';
    await _post(chemin, {});
  }

  /// Carte 120, 9 nov. 2026 : signature de l'attestation dans
  /// l'application, comme dans Adobe Reader. La signature est
  /// dessinée dans l'application, ou réutilisée depuis la
  /// signature déjà enregistrée par Ma signature. Le serveur
  /// renvoie la ligne mise à jour, 409 si elle est déjà annulée
  /// ou sans signature enregistrée. Le périmètre est contrôlé
  /// côté serveur, comme pour l'annulation.
  Future<Map<String, dynamic>> signerAttestation(String id,
          {String? signature, bool utiliserSignatureEnregistree = false}) =>
      _post('/admin/attestations/$id/signer', {
        'signature': signature,
        'utiliser_signature_enregistree': utiliserSignatureEnregistree
      });

  /// Carte 120, 9 nov. 2026 : suppression définitive d'une
  /// attestation. Contrairement à l'annulation, la ligne
  /// disparaît, sans régénération ni archive. Le serveur renvoie
  /// {supprime: true, reference}, 404 si elle est introuvable,
  /// 403 hors périmètre. Le périmètre est contrôlé côté serveur,
  /// comme pour l'annulation.
  Future<Map<String, dynamic>> supprimerAttestation(String id) =>
      _delete('/admin/attestations/$id');

  Future<List<Map<String, dynamic>>> fetchMesAttestations() =>
      _list('/moi/attestations');

  /// Planning des responsables, 2 nov. 2026, tranche 4 des 7
  /// propositions validées : lecture et écriture pour
  /// l'administration seulement, périmètre contrôlé côté serveur.
  /// Les conflits sont calculés par le serveur et joints à chaque
  /// ligne, jamais un blocage côté client.
  Future<List<Map<String, dynamic>>> fetchPlannings(
      {String? mois, String? etablissementId, String? membreId}) {
    final params = <String, String>{};
    if (mois != null && mois.isNotEmpty) params['mois'] = mois;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    if (membreId != null && membreId.isNotEmpty) params['membre_id'] = membreId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/plannings$query');
  }

  Future<Map<String, dynamic>> createPlanning(Map<String, dynamic> corps) =>
      _post('/admin/plannings', corps);

  Future<Map<String, dynamic>> updatePlanning(
          String id, Map<String, dynamic> corps) =>
      _put('/admin/plannings/$id', corps);

  /// Suivi des nouveaux membres, 2 nov. 2026, tranche 5 des 7
  /// propositions validées : lecture et notation d'un contact pour
  /// l'administration seulement, périmètre contrôlé côté serveur.
  /// Le statut est calculé par le serveur, jamais par le client.
  Future<List<Map<String, dynamic>>> fetchNouveauxMembres(
      {String? statut, String? etablissementId}) {
    final params = <String, String>{};
    if (statut != null && statut.isNotEmpty) params['statut'] = statut;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/nouveaux-membres$query');
  }

  Future<Map<String, dynamic>> noterContactMembre(
          String membreId, Map<String, dynamic> corps) =>
      _post('/admin/nouveaux-membres/$membreId/contacts', corps);

  /// Liste d'attente de camp, 2 nov. 2026, tranche 6 des 7
  /// propositions validées : capacité fixée par l'administration,
  /// file d'attente dans l'ordre d'arrivée. Proposer une place ne
  /// crée ni inscription ni paiement, le serveur seul contrôle
  /// la capacité, le complet et les doublons.
  Future<Map<String, dynamic>> fetchListeAttente(String evenementId) async {
    final data = await _get(
        '/admin/liste-attente?evenement_id=${Uri.encodeQueryComponent(evenementId)}');
    if (data is Map<String, dynamic>) return data;
    return {'camp': <String, dynamic>{}, 'attente': <dynamic>[]};
  }

  Future<Map<String, dynamic>> fixerCapaciteCamp(
          String evenementId, int? nombrePlaces) =>
      _put('/admin/evenements/$evenementId/capacite',
          {'nombre_places': nombrePlaces});

  Future<Map<String, dynamic>> proposerPlaceAttente(String demandeId) =>
      _post('/admin/liste-attente/$demandeId/proposer', {});

  Future<Map<String, dynamic>> rejoindreListeAttente(String evenementId) =>
      _post('/moi/evenements/$evenementId/liste-attente', {});

  /// Inventaire du matériel, 2 nov. 2026, tranche 7 des 7
  /// propositions validées : lecture et écriture pour
  /// l'administration seulement, périmètre contrôlé côté serveur.
  /// Aucune valeur financière dans cette tranche, aucune route de
  /// suppression en première version.
  Future<List<Map<String, dynamic>>> fetchMateriels(
      {String? etat, String? etablissementId}) {
    final params = <String, String>{};
    if (etat != null && etat.isNotEmpty) params['etat'] = etat;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/materiels$query');
  }

  Future<Map<String, dynamic>> createMateriel(Map<String, dynamic> corps) =>
      _post('/admin/materiels', corps);

  Future<Map<String, dynamic>> updateMateriel(
          String id, Map<String, dynamic> corps) =>
      _put('/admin/materiels/$id', corps);

  Future<Map<String, dynamic>> fetchAdminMembreDetail(String membreId) async {
    final data = await _get('/admin/membres/$membreId');
    if (data is Map<String, dynamic>) return data;
    return {'id': membreId};
  }

  /// Correction du nom d'un membre, carte 108, 8 nov. 2026 :
  /// administrateur général partout, administrateur
  /// d'établissement seulement pour les membres de son
  /// établissement, périmètre contrôlé côté serveur. Le
  /// matricule n'est jamais recalculé. La date et
  /// l'établissement acceptent null pour effacer.
  Future<Map<String, dynamic>> corrigerMembre(String membreId,
          {required String nomComplet,
          String? dateNaissance,
          String? etablissementId}) =>
      _put('/admin/membres/$membreId', {
        'nom_complet': nomComplet,
        'date_naissance': dateNaissance,
        'etablissement_id': etablissementId,
      });

  /// Certificats d'adhésion, carte 110, 8 nov. 2026 : validation
  /// de l'adhésion par le Bureau, qui émet le certificat PDF et
  /// l'envoie par e-mail au membre. Suspension, avec motif, qui
  /// révoque le certificat actif. Périmètre contrôlé côté
  /// serveur, général partout, établissement seulement pour ses
  /// membres.
  Future<Map<String, dynamic>> validerAdhesion(String membreId) =>
      _post('/admin/membres/$membreId/valider-adhesion', {});

  Future<Map<String, dynamic>> suspendreAdhesion(
          String membreId, String motif) =>
      _post('/admin/membres/$membreId/suspendre-adhesion', {'motif': motif});

  /// Téléchargement du certificat d'adhésion par le membre :
  /// le PDF archivé côté serveur, jamais régénéré. Si
  /// l'adhésion n'est pas validée, le serveur répond 403 avec
  /// le message en français, affiché tel quel par l'interface.
  Future<Uint8List> telechargerCertificatAdhesion() async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl/moi/certificat-adhesion'),
              headers: headers)
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, res.body, entetes: res.headers);
    return res.bodyBytes;
  }

  /// Carte 121, 10 nov. 2026 : le membre reçoit son certificat
  /// par mail, au lieu de le télécharger. Même émission de
  /// rattrapage que le téléchargement pour un membre validé
  /// avant cette version. Le serveur répond 409 sans adresse
  /// e-mail sur le compte, 503 quand l'envoi est impossible.
  Future<void> envoyerCertificatAdhesionParMail() async {
    await _post('/moi/certificat-adhesion/envoyer', {});
  }

  Future<List<Map<String, dynamic>>> fetchAudit() => _list('/admin/audit');

  /// Rapports journaliers d'activité, 2 nov. 2026, tranche 1 :
  /// liste par mois et par établissement, création, modification et
  /// validation. Le périmètre est contrôlé côté serveur : un
  /// administrateur d'établissement ne voit que son établissement.
  /// Un nombre de participants absent (null) laisse le serveur
  /// compter les présences scannées de l'activité liée.
  Future<List<Map<String, dynamic>>> fetchRapportsActivite(
      {String? mois, String? etablissementId}) {
    final params = <String, String>{};
    if (mois != null && mois.isNotEmpty) params['mois'] = mois;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/rapports-activite$query');
  }

  Future<Map<String, dynamic>> createRapportActivite(
          Map<String, dynamic> corps) =>
      _post('/admin/rapports-activite', corps);

  Future<Map<String, dynamic>> updateRapportActivite(
      String id, Map<String, dynamic> corps) async {
    final data = await _sendWithRefresh(
      (headers) => _client
          .put(Uri.parse('$kApiBaseUrl/admin/rapports-activite/$id'),
              headers: headers, body: jsonEncode(corps))
          .timeout(const Duration(seconds: 30)),
    );
    if (data.statusCode < 200 || data.statusCode >= 300) {
      throw _error(data.statusCode, data.body);
    }
    final decoded = jsonDecode(data.body);
    if (decoded is Map<String, dynamic>) return decoded;
    return {'data': decoded};
  }

  Future<Map<String, dynamic>> validerRapportActivite(String id) =>
      _post('/admin/rapports-activite/$id/valider', {});

  /// Comptabilité mensuelle, 2 nov. 2026, tranche 1 des 7
  /// propositions validées : synthèse pour la trésorerie, par
  /// mois et par établissement, avec totaux officiels, brouillons
  /// à part, et lignes de détail. Le périmètre est contrôlé côté
  /// serveur : un administrateur d'établissement ne voit que son
  /// établissement, jamais un autre, jamais tous.
  Future<Map<String, dynamic>> fetchComptabilite(
      {String? mois, String? etablissementId}) async {
    final params = <String, String>{};
    if (mois != null && mois.isNotEmpty) params['mois'] = mois;
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    final data = await _get('/admin/comptabilite$query');
    if (data is Map<String, dynamic>) return data;
    return {
      'mois': mois ?? '',
      'totaux': <String, dynamic>{},
      'par_categorie': <String, dynamic>{},
      'lignes': <dynamic>[],
      'brouillon_lignes': <dynamic>[]
    };
  }

  // ---------------------------------------------------------------
  // Module Comptabilité, 28 nov. 2026, lot client Flutter.
  // Contrat /compta, montants en unités mineures entières.
  // Les routes sont construites en parallèle côté serveur : si
  // une route diffère à l'arrivée, l'écart est noté dans le
  // rapport de lot, jamais deviné ici. Rejeu 401 par
  // _sendWithRefresh, comme les autres appels authentifiés.
  // ---------------------------------------------------------------

  /// Envoi multipart /compta avec rejeu 401, même modèle que
  /// uploadImage : champs texte plus un fichier en octets.
  Future<Map<String, dynamic>> _postComptaMultipart(
    String path,
    Map<String, String> champs, {
    List<int>? fichierOctets,
    String? fichierNom,
    String champFichier = 'justificatif',
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req =
          http.MultipartRequest('POST', Uri.parse('$kApiBaseUrl$path'));
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.fields.addAll(champs);
      if (fichierOctets != null) {
        req.files.add(http.MultipartFile.fromBytes(
            champFichier, fichierOctets,
            filename: fichierNom ?? 'justificatif'));
      }
      return req.send().timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, body, entetes: res.headers);
    }
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Octets d'un rapport /compta, GET avec rejeu 401, même
  /// modèle que telechargerExport.
  Future<List<int>> _getComptaOctets(String path) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(Uri.parse('$kApiBaseUrl$path'), headers: headers)
          .timeout(const Duration(seconds: 120)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  String _comptaQuery(Map<String, String?> params) {
    final remplis = <String, String>{};
    params.forEach((k, v) {
      if (v != null && v.isNotEmpty) remplis[k] = v;
    });
    if (remplis.isEmpty) return '';
    return '?${remplis.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
  }

  /// Liste /compta : le serveur enveloppe, {budgets: [...]},
  /// {comptes: [...]}, {transactions: [...], total}, jamais
  /// une liste nue. _list renverrait [] à chaque fois.
  Future<List<Map<String, dynamic>>> _listCompta(
      String path, String cle) async {
    final data = await _get(path);
    if (data is Map<String, dynamic>) {
      final inner = data[cle];
      if (inner is List) {
        return inner
            .whereType<Map>()
            .map((e) => Map<String, dynamic>.from(e))
            .toList();
      }
    }
    if (data is List) {
      return data
          .whereType<Map>()
          .map((e) => Map<String, dynamic>.from(e))
          .toList();
    }
    return const [];
  }

  Future<Map<String, dynamic>> fetchComptaTableauDeBord(
      {String? periode, String? departementId, String? deviseAffichage}) async {
    final query = _comptaQuery({
      'periode': periode,
      'departement_id': departementId,
      'devise_affichage': deviseAffichage,
    });
    final data = await _get('/compta/tableau-de-bord$query');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> fetchComptaTransactions(
      {String? recherche,
      String? type,
      String? statut,
      String? devise,
      String? departementId,
      String? periode,
      int page = 1,
      int limite = 50}) async {
    final query = _comptaQuery({
      'recherche': recherche,
      'type': type,
      'statut': statut,
      'devise': devise,
      'departement_id': departementId,
      'periode': periode,
      'page': '$page',
      'limite': '$limite',
    });
    final data = await _get('/compta/transactions$query');
    if (data is Map<String, dynamic>) return data;
    return const {'items': [], 'total': 0};
  }

  Future<Map<String, dynamic>> fetchComptaTransaction(String id) async {
    final data = await _get('/compta/transactions/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> creerComptaRecette({
    required int montantMinor,
    required String devise,
    required String categorie,
    required String dateOperation,
    String? departementId,
    String? activite,
    String? compteId,
    required String libelle,
    List<int>? justificatifOctets,
    String? justificatifNom,
  }) =>
      _postComptaMultipart('/compta/recettes', {
        'montant_minor': '$montantMinor',
        'devise': devise,
        'categorie': categorie,
        'date_operation': dateOperation,
        if (departementId != null && departementId.isNotEmpty)
          'departement_id': departementId,
        if (activite != null && activite.isNotEmpty) 'activite': activite,
        if (compteId != null && compteId.isNotEmpty) 'compte_id': compteId,
        'libelle': libelle,
      },
          fichierOctets: justificatifOctets,
          fichierNom: justificatifNom);

  Future<Map<String, dynamic>> creerComptaDepense({
    required int montantMinor,
    required String devise,
    required String categorie,
    required String dateOperation,
    String? departementId,
    String? activite,
    String? compteId,
    required String libelle,
    String? beneficiaire,
    required List<int> justificatifOctets,
    required String justificatifNom,
  }) =>
      _postComptaMultipart('/compta/depenses', {
        'montant_minor': '$montantMinor',
        'devise': devise,
        'categorie': categorie,
        'date_operation': dateOperation,
        if (departementId != null && departementId.isNotEmpty)
          'departement_id': departementId,
        if (activite != null && activite.isNotEmpty) 'activite': activite,
        if (compteId != null && compteId.isNotEmpty) 'compte_id': compteId,
        'libelle': libelle,
        if (beneficiaire != null && beneficiaire.isNotEmpty)
          'beneficiaire': beneficiaire,
      },
          fichierOctets: justificatifOctets,
          fichierNom: justificatifNom);

  Future<Map<String, dynamic>> validerComptaTransaction(
          String id, int etape) =>
      _post('/compta/transactions/$id/valider-$etape', {});

  Future<Map<String, dynamic>> rejeterComptaTransaction(
          String id, String motif) =>
      _post('/compta/transactions/$id/rejeter', {'motif': motif});

  Future<Map<String, dynamic>> payerComptaTransaction(String id) =>
      _post('/compta/transactions/$id/payer', {});

  Future<Map<String, dynamic>> creerComptaTransfert({
    required String compteSourceId,
    required String compteCibleId,
    required int montantMinor,
    required String devise,
    required String libelle,
  }) =>
      _post('/compta/transferts', {
        'compte_source_id': compteSourceId,
        'compte_cible_id': compteCibleId,
        'montant_minor': montantMinor,
        'devise': devise,
        'libelle': libelle,
      });

  Future<List<Map<String, dynamic>>> fetchComptaBudgets(
          {String? periode, String? departementId}) =>
      _listCompta(
          '/compta/budgets${_comptaQuery({
            'periode': periode,
            'departement_id': departementId,
          })}',
          'budgets');

  Future<Map<String, dynamic>> fetchComptaBudget(String id) async {
    final data = await _get('/compta/budgets/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> creerComptaBudget(
          Map<String, dynamic> corps) =>
      _post('/compta/budgets', corps);

  Future<Map<String, dynamic>> modifierComptaBudget(
          String id, Map<String, dynamic> corps) =>
      _patch('/compta/budgets/$id', corps);

  Future<List<Map<String, dynamic>>> fetchComptaDepartements() =>
      _listCompta('/compta/departements', 'departements');

  Future<Map<String, dynamic>> fetchComptaDepartement(String id) async {
    final data = await _get('/compta/departements/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<List<Map<String, dynamic>>> fetchComptaComptes() =>
      _listCompta('/compta/comptes', 'comptes');

  Future<Map<String, dynamic>> fetchComptaCompte(String id) async {
    final data = await _get('/compta/comptes/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> creerComptaCompte(
          Map<String, dynamic> corps) =>
      _post('/compta/comptes', corps);

  Future<Map<String, dynamic>> rapprocherComptaCompte(
    String compteId, {
    required List<int> csvOctets,
    required String csvNom,
  }) =>
      _postComptaMultipart('/compta/comptes/$compteId/rapprochement', {},
          fichierOctets: csvOctets,
          fichierNom: csvNom,
          champFichier: 'releve');

  Future<Map<String, dynamic>> fetchComptaRapprochement(String id) async {
    final data = await _get('/compta/rapprochements/$id');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> pointerComptaRapprochement(
          String id, Map<String, dynamic> corps) =>
      _post('/compta/rapprochements/$id/pointer', corps);

  Future<List<Map<String, dynamic>>> fetchComptaJournal(
          {String? journal, String? periode, int page = 1}) =>
      _listCompta(
          '/compta/journal${_comptaQuery({
            'journal': journal,
            'periode': periode,
            'page': '$page',
          })}',
          'ecritures');

  Future<List<Map<String, dynamic>>> fetchComptaGrandLivre(
          {String? compteCode, String? periode}) =>
      _listCompta(
          '/compta/grand-livre${_comptaQuery({
            'compte_code': compteCode,
            'periode': periode,
          })}',
          'comptes');

  Future<Map<String, dynamic>> fetchComptaBalance({String? periode}) async {
    final data =
        await _get('/compta/balance${_comptaQuery({'periode': periode})}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<List<Map<String, dynamic>>> fetchComptaPlan() =>
      _listCompta('/compta/plan', 'plan');

  Future<Map<String, dynamic>> creerComptaPlan(
          Map<String, dynamic> corps) =>
      _post('/compta/plan', corps);

  Future<Map<String, dynamic>> modifierComptaPlan(
          String id, Map<String, dynamic> corps) =>
      _patch('/compta/plan/$id', corps);

  Future<Map<String, dynamic>> creerComptaEcriture(
          Map<String, dynamic> corps) =>
      _post('/compta/ecritures', corps);

  Future<Map<String, dynamic>> extournerComptaEcriture(
          String id, String motif) =>
      _post('/compta/ecritures/$id/extourner', {'motif': motif});

  Future<Map<String, dynamic>> fetchComptaEtat(
    String nom, {
    String? exercice,
    String? periode,
    String? devise,
  }) async {
    final query = _comptaQuery({
      'exercice': exercice,
      'periode': periode,
      'devise': devise,
    });
    final data = await _get('/compta/etats/$nom$query');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<List<int>> telechargerComptaRapport(
    String type, {
    String? periode,
    String? departementId,
    String? activite,
    String? devise,
    String format = 'pdf',
  }) =>
      _getComptaOctets('/compta/rapports/$type${_comptaQuery({
            'periode': periode,
            'departement_id': departementId,
            'activite': activite,
            'devise': devise,
            'format': format,
          })}');

  /// Devises : {devise_defaut, devise_reference, taux: [...]},
  /// pas une liste. Le service construit la table.
  Future<Map<String, dynamic>> fetchComptaDevises() async {
    final data = await _get('/compta/devises');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> creerComptaTaux(
          Map<String, dynamic> corps) =>
      _post('/compta/devises/taux', corps);

  Future<Map<String, dynamic>> convertirCompta({
    required int montantMinor,
    required String deviseOrigine,
    required String deviseCible,
  }) async {
    final data = await _get('/compta/devises/convertir${_comptaQuery({
          'montant_minor': '$montantMinor',
          'depuis': deviseOrigine,
          'vers': deviseCible,
        })}');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<List<Map<String, dynamic>>> fetchComptaAudit(
          {String? periode, int page = 1}) =>
      _listCompta(
          '/compta/audit${_comptaQuery({
            'periode': periode,
            'page': '$page',
          })}',
          'audit');

  Future<Map<String, dynamic>> fetchComptaParametres() async {
    final data = await _get('/compta/parametres');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  Future<Map<String, dynamic>> modifierComptaParametres(
          Map<String, dynamic> corps) =>
      _patch('/compta/parametres', corps);

  Future<Map<String, dynamic>> cloturerComptaPeriode(String id) =>
      _post('/compta/periodes/$id/cloturer', {});

  Future<Map<String, dynamic>> creerComptaSoldesInitiaux(
          Map<String, dynamic> corps) =>
      _post('/compta/soldes-initiaux', corps);

  Future<Map<String, dynamic>> importerComptaHistorique({
    required List<int> csvOctets,
    required String csvNom,
  }) =>
      _postComptaMultipart('/compta/import-historique', {},
          fichierOctets: csvOctets, fichierNom: csvNom, champFichier: 'fichier');

  Future<List<Map<String, dynamic>>> fetchComptaRoles() =>
      _listCompta('/compta/roles', 'roles');

  Future<Map<String, dynamic>> creerComptaRole(
          Map<String, dynamic> corps) =>
      _post('/compta/roles', corps);

  Future<Map<String, dynamic>> supprimerComptaRole(String id) =>
      _delete('/compta/roles/$id');

  /// Tableau de bord administrateur, correction de suivi
  /// 27 nov. 2026 : UNE seule lecture groupée, les 6 chiffres
  /// et la comptabilité du mois en cours, au lieu des 6 lectures
  /// séquentielles qui se faisaient 429 en rafale.
  Future<Map<String, dynamic>> fetchTableauDeBord() async {
    final data = await _get('/admin/tableau-de-bord');
    if (data is Map<String, dynamic>) return data;
    return const {};
  }

  /// Département scolaire, 2 nov. 2026, tranche 2 :
  /// moyennes par trimestre, saisies par les responsables
  /// seulement. Le périmètre est contrôlé côté serveur : un
  /// administrateur d'établissement ne voit que son établissement,
  /// et un membre ne voit que ses propres moyennes, par la route
  /// /moi dédiée. Aucune méthode membre d'écriture n'existe ici.
  Future<List<Map<String, dynamic>>> fetchSuivisScolaires(
      {String? etablissementId,
      String? anneeScolaire,
      bool bureauSeulement = false}) {
    final params = <String, String>{};
    if (etablissementId != null && etablissementId.isNotEmpty)
      params['etablissement_id'] = etablissementId;
    if (anneeScolaire != null && anneeScolaire.isNotEmpty)
      params['annee_scolaire'] = anneeScolaire;
    if (bureauSeulement) params['bureau'] = '1';
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/suivis-scolaires$query');
  }

  Future<Map<String, dynamic>> createSuiviScolaire(
          Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires', corps);

  Future<Map<String, dynamic>> updateSuiviScolaire(
      String id, Map<String, dynamic> corps) async {
    final data = await _sendWithRefresh(
      (headers) => _client
          .put(Uri.parse('$kApiBaseUrl/admin/suivis-scolaires/$id'),
              headers: headers, body: jsonEncode(corps))
          .timeout(const Duration(seconds: 30)),
    );
    if (data.statusCode < 200 || data.statusCode >= 300) {
      throw _error(data.statusCode, data.body);
    }
    final decoded = jsonDecode(data.body);
    if (decoded is Map<String, dynamic>) return decoded;
    return {'data': decoded};
  }

  Future<List<Map<String, dynamic>>> fetchMesSuivisScolaires() =>
      _list('/moi/suivis-scolaires');

  /// Moyennes par matière d'un suivi, point 4, 28 nov. 2026.
  Future<List<Map<String, dynamic>>> fetchMatieresSuivi(String suiviId) =>
      _list('/admin/suivis-scolaires/$suiviId/matieres');

  Future<List<Map<String, dynamic>>> fetchMesMatieresSuivi(
          String suiviId) =>
      _list('/moi/suivis-scolaires/$suiviId/matieres');

  Future<Map<String, dynamic>> enregistrerMatiereSuivi(
          String suiviId, Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires/$suiviId/matieres', corps);

  Future<Map<String, dynamic>> retirerMatiereSuivi(
          String suiviId, String matiereId) =>
      _delete('/admin/suivis-scolaires/$suiviId/matieres/$matiereId');

  /// Absences scolaires d'un suivi, 28 nov. 2026.
  Future<List<Map<String, dynamic>>> fetchAbsencesSuivi(String suiviId) =>
      _list('/admin/suivis-scolaires/$suiviId/absences');

  Future<List<Map<String, dynamic>>> fetchMesAbsencesSuivi(
          String suiviId) =>
      _list('/moi/suivis-scolaires/$suiviId/absences');

  Future<Map<String, dynamic>> enregistrerAbsenceSuivi(
          String suiviId, Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires/$suiviId/absences', corps);

  Future<Map<String, dynamic>> retirerAbsenceSuivi(
          String suiviId, String absenceId) =>
      _delete('/admin/suivis-scolaires/$suiviId/absences/$absenceId');

  /// Notes par devoir et interrogation d'un suivi, 28 nov. 2026.
  Future<List<Map<String, dynamic>>> fetchNotesSuivi(String suiviId) =>
      _list('/admin/suivis-scolaires/$suiviId/notes');

  Future<List<Map<String, dynamic>>> fetchMesNotesSuivi(String suiviId) =>
      _list('/moi/suivis-scolaires/$suiviId/notes');

  Future<Map<String, dynamic>> enregistrerNoteSuivi(
          String suiviId, Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires/$suiviId/notes', corps);

  Future<Map<String, dynamic>> retirerNoteSuivi(
          String suiviId, String noteId) =>
      _delete('/admin/suivis-scolaires/$suiviId/notes/$noteId');

  /// Notes par matière et par trimestre, maquette Scolarité,
  /// 9 déc. 2026.
  Future<List<Map<String, dynamic>>> fetchNotesTrimestreSuivi(
    String suiviId, {
    int? trimestre,
  }) =>
      _list(
        '/admin/suivis-scolaires/$suiviId/notes-trimestre${trimestre == null ? '' : '?trimestre=$trimestre'}',
      );

  Future<List<Map<String, dynamic>>> fetchMesNotesTrimestreSuivi(
    String suiviId, {
    int? trimestre,
  }) =>
      _list(
        '/moi/suivis-scolaires/$suiviId/notes-trimestre${trimestre == null ? '' : '?trimestre=$trimestre'}',
      );

  Future<Map<String, dynamic>> enregistrerNoteTrimestre(
          String suiviId, Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires/$suiviId/notes-trimestre', corps);

  Future<Map<String, dynamic>> publierNotesTrimestre(
          String suiviId, Map<String, dynamic> corps) =>
      _post('/admin/suivis-scolaires/$suiviId/notes-trimestre/lot', corps);
  // Carte 126 tranche 6, 11 nov. 2026 : nominations actives du
  // membre, pour la rubrique « Mes responsabilités ».
  Future<List<Map<String, dynamic>>> fetchMesNominations() =>
      _list('/moi/nominations');

  // Nominations et bureaux, 21 nov. 2026 : gestion des nominations
  // par l'administrateur général, déplacement d'un bureau entier,
  // nominations d'un établissement pour sa fiche.
  Future<List<Map<String, dynamic>>> fetchNominationsAdmin(
      {String? membreId,
      String? portee,
      String? etablissementId,
      String? evenementId,
      bool? actives}) {
    final query = <String, String>{
      if (membreId != null && membreId.isNotEmpty) 'membre_id': membreId,
      if (portee != null && portee.isNotEmpty) 'portee': portee,
      if (etablissementId != null && etablissementId.isNotEmpty)
        'etablissement_id': etablissementId,
      if (evenementId != null && evenementId.isNotEmpty)
        'evenement_id': evenementId,
      if (actives != null) 'actives': actives ? 'true' : 'false',
    };
    final suffixe = query.isEmpty
        ? ''
        : '?${query.entries.map((e) => '${Uri.encodeQueryComponent(e.key)}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/admin/nominations$suffixe');
  }

  Future<Map<String, dynamic>> creerNomination(Map<String, dynamic> corps) =>
      _post('/admin/nominations', corps);

  Future<Map<String, dynamic>> modifierNomination(
          String id, Map<String, dynamic> corps) =>
      _put('/admin/nominations/$id', corps);

  Future<Map<String, dynamic>> revoquerNomination(String id) =>
      _post('/admin/nominations/$id/revoquer', {});

  Future<Map<String, dynamic>> deplacerBureau(
          {String? sourceEtablissementId,
          String? destinationEtablissementId}) =>
      _post('/admin/bureau/deplacer', {
        'source_etablissement_id': sourceEtablissementId,
        'destination_etablissement_id': destinationEtablissementId,
      });

  Future<List<Map<String, dynamic>>> fetchNominationsEtablissement(
          String etablissementId) =>
      _list(
          '/etablissements/${Uri.encodeComponent(etablissementId)}/nominations');

  /// Mot de passe temporaire, 29 oct. 2026 : généré par
  /// l'administrateur général seul, affiché une seule fois côté
  /// application, jamais stocké sur l'appareil. Le serveur renvoie
  /// le temporaire en clair une seule fois, par TLS, et ne garde
  /// que son empreinte.
  Future<Map<String, dynamic>> generateTempPassword(String membreId) async {
    return _post('/admin/membres/$membreId/mot-de-passe-temporaire', {});
  }

  /// Suppression définitive de compte, 31 oct. 2026 : administrateur
  /// général seulement, côté serveur (gardes : jamais son propre
  /// compte, jamais le dernier administrateur général).
  Future<Map<String, dynamic>> supprimerMembre(String membreId) =>
      _delete('/admin/membres/$membreId');

  /// Suppression douce de son propre compte, carte 92, 7 nov.
  /// 2026 : le membre demande lui-meme, avec son mot de passe.
  /// Le serveur desactive le compte pendant 30 jours, pour
  /// laisser le temps d'annuler, rien n'est efface tout de
  /// suite. Renvoie suppression_demandee et supprime_le.
  Future<Map<String, dynamic>> supprimerMonCompte(String motDePasse) =>
      _delete('/moi/compte', {'mot_de_passe': motDePasse});

  /// Annulation de la suppression demandee, carte 92 : reactive
  /// le compte, efface la date, seulement dans les 30 jours.
  Future<Map<String, dynamic>> annulerSuppressionCompte() =>
      _post('/moi/compte/annuler', {});

  /// Nommer ou révoquer un administrateur, 1er nov. 2026 :
  /// administrateur général seul, côté serveur. La révocation,
  /// c'est le rôle membre, sans établissement administré et sans
  /// fonction clé. Carte 75 : la nomination peut aussi donner
  /// une fonction clé, modérateur, éditeur, responsable ou
  /// trésorier, ou aucune, et dans ce cas l'administrateur garde
  /// tout ce que son rôle lui donnait déjà. Changer la fonction
  /// seule passe par la même route, avec le même rôle et le même
  /// établissement. Le serveur applique le changement au prochain
  /// jeton, au plus 15 minutes plus tard.
  Future<Map<String, dynamic>> definirRoleMembre(String membreId, String role,
          {String? etablissementId, String? fonctionAdmin}) =>
      _post('/admin/membres/$membreId/role', {
        'role': role,
        if (etablissementId != null) 'etablissement_id': etablissementId,
        if (fonctionAdmin != null) 'fonction_admin': fonctionAdmin,
      });

  /// Catalogue des fonctions clés, carte 75 : servi par le
  /// serveur, administrateur général seul. La page
  /// Administrateurs garde sa liste locale en repli si le
  /// serveur est plus ancien et ne connaît pas encore la route.
  Future<List<Map<String, dynamic>>> fetchFonctionsAdmin() =>
      _list('/admin/fonctions-admin');

  /// Fiches santé de camp, 31 oct. 2026 : lecture, enregistrement,
  /// suppression de sa propre fiche, et lecture administrateur.
  Future<Map<String, dynamic>> fetchMaFicheSante(String evenementId) async {
    final data = await _get('/moi/fiches-sante/$evenementId');
    return data as Map<String, dynamic>;
  }

  Future<void> enregistrerFicheSante(
      String evenementId, Map<String, String> champs) async {
    await _post('/moi/fiches-sante/$evenementId', champs);
  }

  Future<void> supprimerMaFicheSante(String evenementId) async {
    await _delete('/moi/fiches-sante/$evenementId');
  }

  Future<Map<String, dynamic>> fetchFichesSanteAdmin(String evenementId) async {
    final data = await _get('/admin/fiches-sante/$evenementId');
    return data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> fetchFicheSanteAdmin(
      String evenementId, String membreId) async {
    final data = await _get('/admin/fiches-sante/$evenementId/$membreId');
    return data as Map<String, dynamic>;
  }

  Future<void> supprimerFicheSanteAdmin(
      String evenementId, String membreId) async {
    await _delete('/admin/fiches-sante/$evenementId/$membreId');
  }

  /// Fiches de présence sur place, 31 oct. 2026 : personnes sans
  /// compte, créées et lues par la structure seulement.
  Future<Map<String, dynamic>> creerFichePresence(
      String evenementId, Map<String, String> corps) async {
    return _post('/admin/fiches-presence/$evenementId', corps);
  }

  Future<Map<String, dynamic>> fetchFichePresenceAdmin(
      String evenementId, String ficheId) async {
    final data = await _get('/admin/fiches-presence/$evenementId/$ficheId');
    return data as Map<String, dynamic>;
  }

  Future<void> supprimerFichePresenceAdmin(
      String evenementId, String ficheId) async {
    await _delete('/admin/fiches-presence/$evenementId/$ficheId');
  }

  /// Changement forcé après une connexion avec un temporaire.
  Future<void> changePasswordForced(String nouveau) async {
    await _post('/moi/mot-de-passe', {'mot_de_passe': nouveau});
  }

  /// Réinitialisation autonome par code e-mail, 2 nov. 2026 :
  /// demande du code, puis réinitialisation avec le code reçu.
  /// La réponse de la demande ne révèle pas si le compte existe.
  Future<void> requestPasswordResetCode(String email) async {
    await _postAuth('/auth/mot-de-passe-oublie', {'email': email});
  }

  /// Réinitialisation par code, carte 46 : le serveur renvoie
  /// désormais des jetons (connexion automatique), enregistrés
  /// ici comme après login(), avec rememberMe, sans jamais
  /// stocker le mot de passe.
  Future<Map<String, dynamic>> resetPasswordWithCode(
      String email, String code, String nouveau,
      {bool rememberMe = true}) async {
    _persistTokens = rememberMe;
    final data = await _postAuth('/auth/reinitialiser-mot-de-passe',
        {'email': email, 'code': code, 'mot_de_passe': nouveau});
    if (data['access'] is String) await saveToken(data['access'] as String);
    if (data['refresh'] is String)
      await _saveRefresh(data['refresh'] as String);
    return data;
  }

  // Cloche de notifications internes, 29 oct. 2026 : lecture seule
  // pour le membre connecté, le serveur filtre sur le jeton.
  Future<Map<String, dynamic>> fetchNotifications() async {
    final data = await _get('/notifications');
    if (data is Map<String, dynamic>) return data;
    return {'notifications': const [], 'non_lues': 0};
  }

  Future<void> markNotificationRead(String id) async {
    await _post('/notifications/$id/lue', {});
  }

  Future<void> markAllNotificationsRead() async {
    await _post('/notifications/tout-lire', {});
  }

  // Messagerie et signalement, 16 nov. 2026, lot application.
  // Contrats repris de la spécification v2 e-System (T-Msg-0),
  // adaptés à une seule structure : pas de church_id, routes
  // /messagerie/* du lot serveur, à venir. Les listes sont
  // renvoyées nues par le serveur, comme les autres routes _list.
  // Sans ces routes, chaque appel lève ApiException et les écrans
  // affichent un état d'erreur avec réessai, jamais de données
  // fictives.
  Future<List<Map<String, dynamic>>> fetchConversationsMessagerie() =>
      _list('/messagerie/conversations');

  Future<List<Map<String, dynamic>>> fetchMessagesConversation(
    String conversationId, {
    int limit = 100,
  }) =>
      _list('/messagerie/conversations/$conversationId/messages?limit=$limit');

  Future<Map<String, dynamic>> envoyerMessageConversation(
    String conversationId, {
    required String content,
  }) =>
      _post('/messagerie/conversations/$conversationId/messages', {
        'content': content,
      });

  /// Message vocal, 18 nov. 2026 : POST
  /// /messagerie/conversations/:id/messages/audio en multipart,
  /// comme une story. 503 quand R2 n'est pas configuré côté
  /// serveur, sans casser l'envoi des messages texte.
  Future<Map<String, dynamic>> envoyerMessageVocal(
    String conversationId, {
    required List<int> bytes,
    required String filename,
    required int dureeSecondes,
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse(
            '$kApiBaseUrl/messagerie/conversations/$conversationId/messages/audio?duree_secondes=$dureeSecondes'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      // Par le client injecté, pas par le client HTTP réel, pour
      // que les tests puissent fournir un client factice.
      return _client.send(req).timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  /// Pièce jointe, 28 nov. 2026 : même modèle que le vocal,
  /// POST /messagerie/conversations/:id/messages/fichier, image,
  /// PDF ou Word, 10 Mo au plus côté serveur, 503 sans R2.
  Future<Map<String, dynamic>> envoyerMessageFichier(
    String conversationId, {
    required List<int> bytes,
    required String filename,
  }) async {
    Future<http.StreamedResponse> send(String? token) async {
      final req = http.MultipartRequest(
        'POST',
        Uri.parse(
            '$kApiBaseUrl/messagerie/conversations/$conversationId/messages/fichier'),
      );
      if (token != null) req.headers['Authorization'] = 'Bearer $token';
      req.files.add(
          http.MultipartFile.fromBytes('fichier', bytes, filename: filename));
      return _client.send(req).timeout(const Duration(seconds: 120));
    }

    var res = await send(_accessToken);
    if (res.statusCode == 401 &&
        _refreshToken != null &&
        await refreshAccess()) {
      res = await send(_accessToken);
    }
    final body = await res.stream.bytesToString();
    if (res.statusCode < 200 || res.statusCode >= 300)
      throw _error(res.statusCode, body, entetes: res.headers);
    final data = jsonDecode(body);
    if (data is Map<String, dynamic>) return data;
    return {'data': data};
  }

  Future<Map<String, dynamic>> creerConversationMessagerie({
    required String type,
    String? title,
    List<String>? participantIds,
  }) =>
      _post('/messagerie/conversations', {
        'type': type,
        if (title != null && title.isNotEmpty) 'title': title,
        if (participantIds != null) 'participant_member_ids': participantIds,
      });

  /// Favori, 18 nov. 2026 : marque une conversation en favori
  /// pour moi, ou retire le favori. Renvoie le nouvel état.
  Future<bool> basculerFavoriConversation(
    String conversationId, {
    required bool favori,
  }) async {
    final data = await _post(
      '/messagerie/conversations/$conversationId/favori',
      {'favori': favori},
    );
    return data['favori'] as bool? ?? favori;
  }

  /// Messages éphémères, 21 nov. 2026, carte 3 : règle la durée
  /// en jours d'une conversation privée, 7 par défaut, null pour
  /// désactiver. Renvoie le réglage appliqué.
  Future<Map<String, dynamic>> reglerEphemereConversation(
    String conversationId, {
    int? jours,
  }) =>
      _patch('/messagerie/conversations/$conversationId/ephemere', {
        'ephemere': jours,
      });

  /// Modification d'un message texte, 21 nov. 2026, carte 3 :
  /// l'auteur seulement, 5000 caractères au plus. Renvoie le
  /// message modifié, avec edited_at.
  Future<Map<String, dynamic>> modifierMessage(
    String conversationId,
    String messageId, {
    required String content,
  }) =>
      _patch(
        '/messagerie/conversations/$conversationId/messages/$messageId',
        {'content': content},
      );

  /// Suppression d'un message pour tout le monde, 21 nov. 2026,
  /// carte 3 : l'auteur seulement, ou la structure pour la
  /// modération. Renvoie le message masqué, « Message supprimé ».
  Future<Map<String, dynamic>> supprimerMessage(
    String conversationId,
    String messageId,
  ) =>
      _delete(
        '/messagerie/conversations/$conversationId/messages/$messageId',
      );

  /// Membres de la structure pour le choix des participants : nom,
  /// matricule et établissement seulement. Sans recherche, le
  /// serveur ne renvoie que les membres avec qui l'appelant a
  /// déjà une conversation ; avec q, dès 1 caractère, recherche
  /// par mot sur le nom ou le matricule.
  Future<List<Map<String, dynamic>>> fetchMembresMessagerie({String? q}) =>
      _list(q == null || q.trim().isEmpty
          ? '/messagerie/membres'
          : '/messagerie/membres?q=${Uri.encodeQueryComponent(q.trim())}');

  // Appels audio et vidéo dans la messagerie, 16 nov. 2026.
  // Appels à deux seulement, depuis une conversation directe.
  // La signalisation passe par HTTP (persistée) et par WebSocket
  // (remise instantanée) ; le média WebRTC est direct entre les
  // deux téléphones, jamais par le serveur.
  /// Appeler l'autre membre d'une conversation directe.
  Future<Map<String, dynamic>> creerAppelConversation(
    String conversationId, {
    required String type,
  }) =>
      _post('/messagerie/conversations/$conversationId/appels', {
        'type': type,
      });

  /// Appel en sonnerie ou en cours dans une conversation, ou null.
  Future<Map<String, dynamic>> fetchAppelActifConversation(
    String conversationId,
  ) async {
    final data =
        await _get('/messagerie/conversations/$conversationId/appel_actif');
    return data as Map<String, dynamic>;
  }

  /// Appels en sonnerie où je suis l'appelé, pour le sondage global
  /// de l'accueil : un appel instantané même hors Messagerie.
  Future<List<Map<String, dynamic>>> fetchAppelsEntrants() =>
      _list('/messagerie/appels/entrants');

  /// Historique de mes appels, tranche T4, 26 nov. 2026 : les
  /// 50 derniers terminés ou expirés, du plus récent au plus
  /// ancien, avec l'autre membre et `manque` (appelé sans
  /// réponse). Lecture seule, pour le volet Appels.
  Future<List<Map<String, dynamic>>> fetchHistoriqueAppels() =>
      _list('/messagerie/appels');

  /// Présence de l'autre membre d'une conversation directe :
  /// vrai quand il a signalé son activité dans les 10 dernières
  /// minutes, comme la liste administrateur des membres en ligne.
  Future<Map<String, dynamic>> fetchPresenceConversation(
    String conversationId,
  ) async {
    final data =
        await _get('/messagerie/conversations/$conversationId/presence');
    return data as Map<String, dynamic>;
  }

  /// Marque une conversation comme lue, 10 déc. 2026, reçus de
  /// lecture niveau 1 : pose le last_read_at de l'appelant à
  /// maintenant. Appelé à l'ouverture de la conversation
  /// seulement, jamais en continu.
  Future<Map<String, dynamic>> marquerConversationLue(
    String conversationId,
  ) =>
      _post('/messagerie/conversations/$conversationId/lu', {});

  /// Détail d'une conversation avec ses participants, 10 déc.
  /// 2026, reçus de lecture niveau 1 : les participants portent
  /// leur dernière lecture, pour les coches des messages propres.
  Future<Map<String, dynamic>> fetchConversationMessagerie(
    String conversationId,
  ) async {
    final data = await _get('/messagerie/conversations/$conversationId');
    return data as Map<String, dynamic>;
  }

  /// Un appel, avec le nom de l'appelant.
  Future<Map<String, dynamic>> fetchAppel(String appelId) async {
    final data = await _get('/messagerie/appels/$appelId');
    return data as Map<String, dynamic>;
  }

  /// Signaux d'un appel, dans l'ordre chronologique.
  Future<List<Map<String, dynamic>>> fetchSignauxAppel(String appelId) =>
      _list('/messagerie/appels/$appelId/signaux');

  /// Envoyer un signal : offre, réponse, candidat ICE, acceptation,
  /// refus, annulation ou fin. Le serveur le persiste puis le
  /// relaie par WebSocket à l'autre participant.
  Future<Map<String, dynamic>> envoyerSignalAppel(
    String appelId, {
    required String type,
    Map<String, dynamic> contenu = const {},
  }) =>
      _post('/messagerie/appels/$appelId/signaux', {
        'type': type,
        'contenu': contenu,
      });

  /// Configuration ICE : STUN gratuit de Google toujours, TURN
  /// OpenRelay en plus quand le compte est configuré côté serveur.
  Future<Map<String, dynamic>> fetchConfigIce() async {
    final data = await _get('/messagerie/appels/ice');
    return data as Map<String, dynamic>;
  }

  /// Signaler un contenu. Destinataire 'etablissement' par défaut,
  /// ou 'administrateur_general' (le serveur escalade alors vers le
  /// Bureau national). Motif 'securite_enfant' : le serveur route
  /// vers le référent protection de l'enfance, hors du circuit
  /// ordinaire, quel que soit le destinataire choisi.
  Future<Map<String, dynamic>> signalerContenu({
    required String cibleType,
    required String cibleId,
    required String motif,
    String? description,
    required String destinataire,
  }) =>
      _post('/messagerie/signalements', {
        'target_type': cibleType,
        'target_id': cibleId,
        'reason': motif,
        if (description != null && description.isNotEmpty)
          'description': description,
        'escalader': destinataire == 'administrateur_general',
      });

  /// Mes signalements : statut et notes de résolution, sans détail
  /// des sanctions prises à l'égard d'un tiers.
  Future<List<Map<String, dynamic>>> fetchMesSignalements() =>
      _list('/messagerie/signalements');

  // Aide de la structure, 21 nov. 2026, carte 4 : un canal dédié
  // de clavardage avec la structure, qui reprend le moteur de la
  // Messagerie. Une demande est une conversation de type 'aide',
  // motif simple et statut suivi côté serveur. Les messages du
  // fil passent par les routes /messagerie/* existantes.

  /// Ouvrir une demande d'aide : motif simple, problème ou abus,
  /// et premier message. Renvoie la demande créée.
  Future<Map<String, dynamic>> creerDemandeAide({
    required String motif,
    required String message,
  }) =>
      _post('/aide/demandes', {'motif': motif, 'message': message});

  /// Mes fils d'aide, la plus récente d'abord, 2 déc. 2026 :
  /// le serveur ne déduplique pas à la création, le client
  /// rouvre le fil ouvert ou en cours avant de créer.
  Future<List<Map<String, dynamic>>> fetchMesFilsAide() =>
      _list('/aide/mes-demandes');

  /// File des demandes, pour le Bureau. Filtre par statut,
  /// ouvert, en cours ou résolu.
  Future<List<Map<String, dynamic>>> fetchFileAide({String? statut}) {
    final query = statut == null || statut.isEmpty
        ? ''
        : '?statut=${Uri.encodeQueryComponent(statut)}';
    return _list('/aide/demandes$query');
  }

  /// Une demande, pour le Bureau, avec ses participants. Le
  /// responsable qui l'ouvre devient participant du fil.
  Future<Map<String, dynamic>> fetchDemandeAide(String demandeId) async {
    final data = await _get('/aide/demandes/$demandeId');
    return data as Map<String, dynamic>;
  }

  /// Changer le statut d'une demande, ouvert, en cours ou résolu.
  /// Le Bureau seulement. Renvoie la demande mise à jour.
  Future<Map<String, dynamic>> changerStatutDemandeAide(
    String demandeId, {
    required String statut,
  }) =>
      _patch('/aide/demandes/$demandeId/statut', {'statut': statut});

  /// Rouvrir ma demande résolue, qui repasse en ouvert. Son
  /// auteur seulement.
  Future<Map<String, dynamic>> rouvrirDemandeAide(String demandeId) =>
      _post('/aide/demandes/$demandeId/rouvrir', {});

  /// Sanctions qui me concernent, avec leur action d'origine, pour
  /// le recours dans les 15 jours.
  Future<List<Map<String, dynamic>>> fetchMesSanctions() =>
      _list('/messagerie/mes-sanctions');

  /// Contester une sanction dans les 15 jours. Le recours est
  /// traité par une personne différente de celle qui a décidé.
  Future<Map<String, dynamic>> contesterSanction({
    required String reportId,
    required String actionId,
    required String motif,
  }) =>
      _post('/messagerie/recours', {
        'report_id': reportId,
        'moderation_action_id': actionId,
        'reason': motif,
      });

  /// File de modération, administrateurs de la structure. Le
  /// serveur délimite la file : file locale pour
  /// l'administrateur d'établissement, file nationale pour
  /// l'administrateur général. Filtres par motif et statut,
  /// tri par date côté serveur.
  Future<List<Map<String, dynamic>>> fetchSignalementsModeration({
    String? motif,
    String? statut,
  }) {
    final params = <String, String>{};
    if (motif != null && motif.isNotEmpty) params['motif'] = motif;
    if (statut != null && statut.isNotEmpty) params['statut'] = statut;
    final query = params.isEmpty
        ? ''
        : '?${params.entries.map((e) => '${e.key}=${Uri.encodeQueryComponent(e.value)}').join('&')}';
    return _list('/messagerie/moderation$query');
  }

  /// Action de modération, note motivée obligatoire. Durée en
  /// heures pour 'sourdine' et 'suspendre' (24, 168 ou 720).
  Future<Map<String, dynamic>> traiterSignalement(
    String signalementId, {
    required String action,
    int? dureeHeures,
    required String notes,
  }) =>
      _post('/messagerie/moderation/$signalementId/action', {
        'action': action,
        if (dureeHeures != null) 'duree_heures': dureeHeures,
        'note': notes,
      });

  /// Transférer un dossier en conflit d'intérêts, note obligatoire.
  /// Le serveur enregistre le transfert et remet le dossier en
  /// file pour un autre modérateur ; aucune sanction ne peut être
  /// prise par la personne qui a signalé ou qui est concernée par
  /// le contenu.
  Future<Map<String, dynamic>> transfererSignalement(
    String signalementId, {
    required String notes,
  }) =>
      _post(
        '/messagerie/moderation/$signalementId/transfert',
        {'note': notes},
      );

  // Notifications poussées Android, 2 nov. 2026 : le jeton FCM
  // n'est jamais journalisé, jamais affiché, jamais mis dans une
  // URL. Il est enregistré seulement pour un membre connecté,
  // avec les catégories activées, pour que le serveur filtre
  // avant d'envoyer. La désactivation est au mieux, sans jamais
  // bloquer la déconnexion.
  Future<void> registerPushToken(Map<String, dynamic> body) async {
    await _post('/moi/notification-token', body);
  }

  Future<void> deactivatePushToken(String token) async {
    await _post('/moi/notification-token/desactiver', {'jeton': token});
  }

  // Validation et refus explicites par la structure, après
  // contrôle de son compte Wave. La validation serveur génère
  // aussi la facture, jamais une confirmation locale seule.
  Future<Map<String, dynamic>> fetchAdminPayment(String id) async {
    final data = await _get('/admin/paiements/$id');
    return data as Map<String, dynamic>;
  }

  Future<Map<String, dynamic>> validateAdminPayment(String id,
      {String? waveTransactionId, String? moyen}) {
    final body = <String, dynamic>{};
    if (waveTransactionId != null)
      body['wave_transaction_id'] = waveTransactionId;
    if (moyen != null) body['moyen'] = moyen;
    return _post('/admin/paiements/$id/valider', body);
  }

  /// Règlement en espèces d'une cotisation, 29 oct. 2026 : depuis le
  /// scan de la carte, pour un membre sans demande en attente. Le mois
  /// est le mois en cours côté serveur, le montant reste celui imposé
  /// par la table, 1000 FCFA par mois, jamais envoyé par le client.
  Future<Map<String, dynamic>> enregistrerCotisationEspeces(String matricule) =>
      _post('/admin/cotisations', {'matricule': matricule, 'moyen': 'especes'});

  Future<Map<String, dynamic>> refuseAdminPayment(String id,
          {String? motif}) =>
      _post(
        '/admin/paiements/$id/refuser',
        motif == null || motif.trim().isEmpty
            ? {}
            : {'motif': motif.trim()},
      );

  /// Réintégration d'un paiement refusé, lot scanner 29 nov. 2026.
  Future<Map<String, dynamic>> reintegrerAdminPayment(String id) =>
      _post('/admin/paiements/$id/reintegrer', {});

  /// Validation de tous les paiements en attente, un par un côté
  /// serveur, lot scanner 29 nov. 2026.
  Future<Map<String, dynamic>> toutValiderAdmin() =>
      _post('/admin/paiements/tout-valider', {});

  /// Fiche de l'inscrit au camp, depuis le pass scanné ou le
  /// matricule, lot scanner 29 nov. 2026. Lecture seule.
  Future<Map<String, dynamic>> resoudreCampEspeces(
    String code, {
    String? evenementId,
  }) =>
      _post('/admin/paiements/camp-resoudre', {
        'code': code,
        if (evenementId != null) 'evenement_id': evenementId,
      });

  /// Encaissement espèces d'un versement de camp, lot scanner
  /// 29 nov. 2026 : le versement suivant, ou le reste à payer
  /// quand total vaut vrai. Montant calculé côté serveur.
  Future<Map<String, dynamic>> encaisserCampEspeces({
    required String code,
    String? evenementId,
    required bool total,
  }) =>
      _post('/admin/paiements/camp-especes', {
        'code': code,
        if (evenementId != null) 'evenement_id': evenementId,
        'total': total,
      });

  /// Encaissement espèces de la carte physique, 1 000 FCFA,
  /// lot scanner 29 nov. 2026.
  Future<Map<String, dynamic>> encaisserCarteEspeces(String matricule) =>
      _post('/admin/paiements/carte-especes', {'matricule': matricule});

  /// Demandes de carte physique, périmètre structure côté
  /// serveur. Sans statut, les demandes actives seulement.
  Future<List<Map<String, dynamic>>> fetchAdminDemandesCartePhysique({
    String? statut,
  }) =>
      _list(statut == null || statut.isEmpty
          ? '/admin/cartes-physiques'
          : '/admin/cartes-physiques?statut=$statut');

  /// Validation structure d'une demande physique. Le passage
  /// à prête exige un paiement confirmé, ou la confirmation
  /// explicite du règlement au siège par la structure.
  Future<Map<String, dynamic>> updateAdminDemandeCartePhysique(
    String id, {
    required String statut,
    bool reglementSiege = false,
  }) async {
    final data = await _post('/admin/cartes-physiques/$id/statut', {
      'statut': statut,
      if (reglementSiege) 'reglement_siege': true,
    });
    final demande = data['demande'];
    if (demande is Map<String, dynamic>) return demande;
    if (demande is Map) return Map<String, dynamic>.from(demande);
    return data;
  }

  /// Facture PDF d'un paiement confirmé, côté structure (reçu
  /// de caisse), lot scanner 29 nov. 2026. Le serveur refuse
  /// (409) avant confirmation.
  Future<List<int>> downloadFactureAdmin(String reference) async {
    final res = await _sendWithRefresh(
      (headers) => _client
          .get(
              Uri.parse('$kApiBaseUrl/admin/paiements/$reference/facture'),
              headers: headers)
          .timeout(const Duration(seconds: 45)),
    );
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw _error(res.statusCode, res.body, entetes: res.headers);
    }
    return res.bodyBytes;
  }

  Future<Map<String, dynamic>> createAchat(List<String> livreIds) async {
    return _post('/paiements/achat', {'livre_ids': livreIds});
  }

  /// PayPal API, 27 oct. 2026 : création d'une commande PayPal pour
  /// une demande déjà créée côté serveur. Retourne l'URL d'approbation
  /// à ouvrir dans PayPal. Si le serveur répond 503, PayPal API n'est
  /// pas configuré, et l'appelant retombe sur le lien de don.
  Future<Map<String, dynamic>> createPaypalOrder(
      String reference, String devise) async {
    return _post(
        '/paiements/paypal/creer', {'reference': reference, 'devise': devise});
  }

  /// Retour d'état PayPal pour une demande, après le retour du
  /// navigateur : si le serveur a confirmé, statut 'confirme'.
  Future<Map<String, dynamic>> paypalStatus(String reference) async {
    final data = await _get('/paiements/paypal/etat/$reference');
    return data as Map<String, dynamic>;
  }

  /// Déconnexion, H-2, 22 nov. 2026 : la révocation serveur est
  /// tentée quel que soit le format du jeton, jamais seulement
  /// quand sa longueur vaut 64. Un échec, réseau ou serveur,
  /// est journalisé sans bloquer, et les jetons sont quand même
  /// effacés localement. Le jeton lui-même n'est jamais journalisé.
  Future<void> logout() async {
    final refresh = _refreshToken;
    if (refresh != null && refresh.isNotEmpty) {
      try {
        final res = await _client
            .post(Uri.parse('$kApiBaseUrl/auth/deconnexion'),
                headers: {'Content-Type': 'application/json'},
                body: jsonEncode({'refresh': refresh}))
            .timeout(const Duration(seconds: 15));
        if (res.statusCode < 200 || res.statusCode >= 300) {
          // Révocation refusée : le jeton reste valide côté
          // serveur jusqu'à son expiration, on le signale
          // sans jamais l'écrire dans le journal.
          debugPrint(
              'Déconnexion : révocation serveur refusée (${res.statusCode}).');
        }
      } catch (_) {
        debugPrint('Déconnexion : révocation serveur injoignable.');
      }
    }
    await saveToken(null);
    await _saveRefresh(null);
  }

  /// Déconnexion de tous les appareils, MO-1, 22 nov. 2026 :
  /// révoque toutes les sessions du compte côté serveur, sauf
  /// celle de cet appareil, gardée par son jeton de
  /// rafraîchissement, point 2, 28 nov. 2026. Une erreur serveur
  /// remonte à l'appelant, qui choisit d'afficher ou non.
  Future<void> deconnecterTous() async {
    await _post('/auth/deconnecter-tous', {
      if (_refreshToken != null) 'garder_jeton': _refreshToken,
    });
  }
}

// Client partagé par toute l'application. Non final : les tests
// le remplacent par un client simulé, puis le restaurent.
ApiClient api = ApiClient();
