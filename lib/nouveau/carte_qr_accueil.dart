// Scan de carte hors ligne, lot D, 11 déc. 2026, maquette
// scan-carte-hors-ligne validée. Logique pure et stockage
// local, sans widget : cache d'accueil téléchargé en ligne,
// vérification du QR signé sans réseau, file des présences
// en attente de synchronisation.
//
// Le QR signé porte matricule, nom, établissement et
// validité. La photo et la cotisation du mois viennent du
// cache, rafraîchi à chaque passage en ligne. Une carte
// révoquée connue du cache est rejetée, une cotisation en
// retard donne un rappel doux, jamais un blocage d'entrée.
import 'dart:convert';
import 'dart:math';

import 'package:shared_preferences/shared_preferences.dart';

import 'ed25519_verif.dart';

const _cleCache = 'accueil_cache_carte_v1';
const _cleFile = 'accueil_file_presences_v1';

/// Charge utile du QR signé, format CP1 du serveur.
class ChargeCarteQr {
  const ChargeCarteQr({
    required this.matricule,
    required this.nom,
    required this.etablissement,
    required this.valideJusqua,
  });
  final String matricule;
  final String nom;
  final String etablissement;
  final String valideJusqua;
}

enum RefusScan {
  formatInconnu,
  signatureInvalide,
  carteExpiree,
  carteRevoquee,
  cacheAbsent,
}

class ResultatScan {
  const ResultatScan({this.charge, this.membreCache, this.refus});
  final ChargeCarteQr? charge;
  final MembreCacheAccueil? membreCache;
  final RefusScan? refus;
  bool get accepte => refus == null && charge != null;
}

class MembreCacheAccueil {
  const MembreCacheAccueil({
    required this.matricule,
    required this.nom,
    required this.etablissement,
    this.etablissementId,
    this.photo,
    required this.valideJusqua,
    required this.cotisationAJour,
  });
  final String matricule;
  final String nom;
  final String etablissement;
  final String? etablissementId;
  final String? photo;
  final String valideJusqua;

  /// Lot E : null pour un visiteur d'une autre cellule, sa
  /// cotisation reste dans sa cellule, présence seulement.
  final bool? cotisationAJour;

  factory MembreCacheAccueil.fromJson(Map<String, dynamic> j) =>
      MembreCacheAccueil(
        matricule: (j['matricule'] ?? '').toString(),
        nom: (j['nom_complet'] ?? '').toString(),
        etablissement: (j['etablissement'] ?? '').toString(),
        etablissementId: j['etablissement_id']?.toString(),
        photo: (j['photo'] as String?)?.isEmpty == true
            ? null
            : j['photo'] as String?,
        valideJusqua: (j['valide_jusqua'] ?? '').toString(),
        cotisationAJour: j['cotisation_a_jour'] is bool
            ? j['cotisation_a_jour'] as bool
            : null,
      );
}

class EvenementAccueil {
  const EvenementAccueil({
    required this.id,
    required this.nom,
    required this.type,
    this.dateDebut,
    this.lieu = '',
    this.etablissementId,
  });
  final String id;
  final String nom;
  final String type;
  final String? dateDebut;
  final String lieu;

  /// Cellule hôte, lot E, null pour un camp communautaire.
  final String? etablissementId;

  factory EvenementAccueil.fromJson(Map<String, dynamic> j) => EvenementAccueil(
        id: (j['id'] ?? '').toString(),
        nom: (j['nom'] ?? '').toString(),
        type: (j['type'] ?? '').toString(),
        dateDebut: j['date_debut']?.toString(),
        lieu: (j['lieu'] ?? '').toString(),
        etablissementId: j['etablissement_id']?.toString(),
      );
}

/// Cache d'accueil complet, tel que GET /accueil/cache le
/// sert, gardé sur l'appareil pour les entrées sans réseau.
class CacheAccueil {
  const CacheAccueil({
    required this.clePublique,
    required this.genereLe,
    required this.membres,
    required this.revoques,
    required this.evenements,
    this.agentEtablissementId,
  });
  final String clePublique;
  final String genereLe;
  final String? agentEtablissementId;
  final List<MembreCacheAccueil> membres;
  final Set<String> revoques;
  final List<EvenementAccueil> evenements;

  factory CacheAccueil.fromJson(Map<String, dynamic> j) => CacheAccueil(
        clePublique: (j['cle_publique'] ?? '').toString(),
        genereLe: (j['genere_le'] ?? '').toString(),
        agentEtablissementId: j['agent_etablissement_id']?.toString(),
        membres: [
          for (final m in (j['membres'] as List?) ?? const [])
            if (m is Map<String, dynamic>) MembreCacheAccueil.fromJson(m),
        ],
        revoques: {
          for (final r in (j['revoques'] as List?) ?? const []) r.toString(),
        },
        evenements: [
          for (final e in (j['evenements'] as List?) ?? const [])
            if (e is Map<String, dynamic>) EvenementAccueil.fromJson(e),
        ],
      );

  MembreCacheAccueil? membreParMatricule(String matricule) {
    for (final m in membres) {
      if (m.matricule == matricule) return m;
    }
    return null;
  }
}

List<int>? _base64urlDecode(String texte) {
  try {
    return base64Url.decode(base64Url.normalize(texte));
  } catch (_) {
    return null;
  }
}

/// Vérification hors ligne d'un QR scanné : format, signature
/// Ed25519 sous la clé publique du cache, validité au jour du
/// scan, révocation connue. Aucun réseau, fausse carte
/// rejetée sur place.
ResultatScan verifierScanCarte(
  String texte,
  CacheAccueil? cache, {
  required DateTime maintenant,
}) {
  if (cache == null || cache.clePublique.isEmpty) {
    return const ResultatScan(refus: RefusScan.cacheAbsent);
  }
  final parties = texte.trim().split('.');
  if (parties.length != 3 || parties[0] != 'CP1') {
    return const ResultatScan(refus: RefusScan.formatInconnu);
  }
  final cle = _base64urlDecode(cache.clePublique);
  final signature = _base64urlDecode(parties[2]);
  final corpsOctets = _base64urlDecode(parties[1]);
  if (cle == null || signature == null || corpsOctets == null) {
    return const ResultatScan(refus: RefusScan.formatInconnu);
  }
  final bonne = verifierSignatureEd25519(
    clePublique: cle,
    message: utf8.encode('${parties[0]}.${parties[1]}'),
    signature: signature,
  );
  if (!bonne) return const ResultatScan(refus: RefusScan.signatureInvalide);
  Map<String, dynamic> j;
  try {
    j = jsonDecode(utf8.decode(corpsOctets)) as Map<String, dynamic>;
  } catch (_) {
    return const ResultatScan(refus: RefusScan.formatInconnu);
  }
  final charge = ChargeCarteQr(
    matricule: (j['m'] ?? '').toString(),
    nom: (j['n'] ?? '').toString(),
    etablissement: (j['e'] ?? '').toString(),
    valideJusqua: (j['v'] ?? '').toString(),
  );
  if (charge.matricule.isEmpty || charge.valideJusqua.isEmpty) {
    return const ResultatScan(refus: RefusScan.formatInconnu);
  }
  if (cache.revoques.contains(charge.matricule)) {
    return ResultatScan(charge: charge, refus: RefusScan.carteRevoquee);
  }
  final jour = maintenant.toIso8601String().substring(0, 10);
  if (charge.valideJusqua.compareTo(jour) < 0) {
    return ResultatScan(charge: charge, refus: RefusScan.carteExpiree);
  }
  return ResultatScan(
    charge: charge,
    membreCache: cache.membreParMatricule(charge.matricule),
  );
}

/// Présence scannée, en attente ou synchronisée. Jour, heure
/// de l'appareil, événement, lieu et agent voyagent avec elle
/// jusqu'au serveur, qui pose son heure de réception.
class PresenceAccueilLocale {
  const PresenceAccueilLocale({
    required this.idLocal,
    required this.matricule,
    required this.nom,
    required this.evenementId,
    required this.evenementNom,
    required this.lieu,
    required this.appareil,
    required this.agent,
    required this.scanneLe,
  });
  final String idLocal;
  final String matricule;
  final String nom;
  final String evenementId;
  final String evenementNom;
  final String lieu;
  final String appareil;
  final String agent;
  final DateTime scanneLe;

  Map<String, dynamic> toJson() => {
        'id_local': idLocal,
        'matricule': matricule,
        'nom': nom,
        'evenement_id': evenementId,
        'evenement_nom': evenementNom,
        'lieu': lieu,
        'appareil': appareil,
        'agent': agent,
        'scanne_le': scanneLe.toUtc().toIso8601String(),
      };

  factory PresenceAccueilLocale.fromJson(Map<String, dynamic> j) =>
      PresenceAccueilLocale(
        idLocal: (j['id_local'] ?? '').toString(),
        matricule: (j['matricule'] ?? '').toString(),
        nom: (j['nom'] ?? '').toString(),
        evenementId: (j['evenement_id'] ?? '').toString(),
        evenementNom: (j['evenement_nom'] ?? '').toString(),
        lieu: (j['lieu'] ?? '').toString(),
        appareil: (j['appareil'] ?? '').toString(),
        agent: (j['agent'] ?? '').toString(),
        scanneLe: DateTime.tryParse((j['scanne_le'] ?? '').toString()) ??
            DateTime.now(),
      );

  /// Corps envoyé à POST /accueil/presences.
  Map<String, dynamic> versServeur() => {
        'id_local': idLocal,
        'matricule': matricule,
        'evenement_id': evenementId,
        'lieu': lieu,
        'appareil': appareil,
        'scanne_le': scanneLe.toUtc().toIso8601String(),
      };
}

/// Identifiant local d'une présence, uuid version 4, clé
/// d'idempotence de la synchronisation.
String nouvelIdLocal([Random? hasard]) {
  final r = hasard ?? Random.secure();
  final octets = List<int>.generate(16, (_) => r.nextInt(256));
  octets[6] = (octets[6] & 0x0f) | 0x40;
  octets[8] = (octets[8] & 0x3f) | 0x80;
  String hex(int debut, int fin) => octets
      .sublist(debut, fin)
      .map((o) => o.toRadixString(16).padLeft(2, '0'))
      .join();
  return '${hex(0, 4)}-${hex(4, 6)}-${hex(6, 8)}-${hex(8, 10)}-${hex(10, 16)}';
}

/// Doublon du jour : même matricule, même événement, même
/// jour local déjà dans la file ou déjà scanné dans la
/// session. Avertissement seulement, l'agent décide.
bool presenceDejaScannee(
  List<PresenceAccueilLocale> file,
  String matricule,
  String evenementId,
  DateTime maintenant,
) {
  bool memeJour(DateTime a, DateTime b) =>
      a.year == b.year && a.month == b.month && a.day == b.day;
  return file.any((p) =>
      p.matricule == matricule &&
      p.evenementId == evenementId &&
      memeJour(p.scanneLe.toLocal(), maintenant.toLocal()));
}

/// Stockage local du cache et de la file, SharedPreferences,
/// survit à la fermeture de l'application hors ligne.
class StockageAccueil {
  Future<void> enregistrerCache(Map<String, dynamic> json) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_cleCache, jsonEncode(json));
  }

  Future<CacheAccueil?> lireCache() async {
    final prefs = await SharedPreferences.getInstance();
    final brut = prefs.getString(_cleCache);
    if (brut == null || brut.isEmpty) return null;
    try {
      return CacheAccueil.fromJson(jsonDecode(brut) as Map<String, dynamic>);
    } catch (_) {
      return null;
    }
  }

  Future<List<PresenceAccueilLocale>> lireFile() async {
    final prefs = await SharedPreferences.getInstance();
    final brut = prefs.getString(_cleFile);
    if (brut == null || brut.isEmpty) return [];
    try {
      final liste = jsonDecode(brut) as List;
      return [
        for (final e in liste)
          if (e is Map<String, dynamic>) PresenceAccueilLocale.fromJson(e),
      ];
    } catch (_) {
      return [];
    }
  }

  Future<void> enregistrerFile(List<PresenceAccueilLocale> file) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(
        _cleFile, jsonEncode([for (final p in file) p.toJson()]));
  }
}
