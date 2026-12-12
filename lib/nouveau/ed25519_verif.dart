// Vérification Ed25519 en Dart pur, lot D, 11 déc. 2026.
//
// L'application d'accueil vérifie la signature du QR de carte
// hors ligne, avec la seule clé publique du serveur. Aucune
// dépendance nouvelle : SHA-512 vient de package:crypto, déjà
// présent, l'arithmétique de courbe est en BigInt, quelques
// dizaines de lignes. Seule la vérification vit ici, jamais
// la signature, la clé privée ne quitte pas le serveur.
//
// Équation vérifiée, RFC 8032 : [S]B = R + [k]A, avec
// k = SHA-512(R, A, message). S hors borne, point illisible,
// clé ou R à l'identité : rejet.
import 'dart:typed_data';

import 'package:crypto/crypto.dart';

final _p = (BigInt.one << 255) - BigInt.from(19);
final _l = (BigInt.one << 252) +
    BigInt.parse('27742317777372353535851937790883648493');
final _d = (BigInt.from(-121665) * _inverse(BigInt.from(121666))) % _p;
final _i = BigInt.two.modPow((_p - BigInt.one) ~/ BigInt.from(4), _p);

BigInt _inverse(BigInt a) => a.modPow(_p - BigInt.two, _p);

class _Point {
  const _Point(this.x, this.y);
  final BigInt x;
  final BigInt y;
}

final _identite = _Point(BigInt.zero, BigInt.one);

_Point _ajouter(_Point a, _Point b) {
  final t = _d * a.x * b.x * a.y * b.y % _p;
  final x = (a.x * b.y + b.x * a.y) * _inverse(BigInt.one + t) % _p;
  final y = (a.y * b.y + a.x * b.x) * _inverse(BigInt.one - t) % _p;
  return _Point(x, y);
}

_Point _multiplier(_Point point, BigInt scalaire) {
  var resultat = _identite;
  var courant = point;
  var n = scalaire;
  while (n > BigInt.zero) {
    if (n.isOdd) resultat = _ajouter(resultat, courant);
    courant = _ajouter(courant, courant);
    n = n >> 1;
  }
  return resultat;
}

/// Point de base B, y = 4/5, x pair retrouvé par la courbe.
_Point get _base {
  final y = BigInt.from(4) * _inverse(BigInt.from(5)) % _p;
  return _depuisY(y, false)!;
}

/// x depuis y sur la courbe, signe choisi. Null si y ne donne
/// aucun point, encodage rejeté.
_Point? _depuisY(BigInt y, bool xImpair) {
  if (y >= _p) return null;
  final y2 = y * y % _p;
  final u = (y2 - BigInt.one) % _p;
  final v = (_d * y2 + BigInt.one) % _p;
  var x = u * _inverse(v) % _p;
  x = x.modPow((_p + BigInt.from(3)) ~/ BigInt.from(8), _p);
  final controle = v * x % _p * x % _p;
  if (controle == (-u) % _p) {
    x = x * _i % _p;
  } else if (controle != u) {
    return null;
  }
  if (x == BigInt.zero && xImpair) return null;
  if (x.isOdd != xImpair) x = _p - x;
  return _Point(x, y);
}

/// Point depuis son encodage 32 octets, petit boutiste, bit de
/// signe de x dans le bit haut du dernier octet.
_Point? _decoderPoint(List<int> octets) {
  if (octets.length != 32) return null;
  var y = BigInt.zero;
  for (var i = 31; i >= 0; i--) {
    y = (y << 8) | BigInt.from(octets[i] & (i == 31 ? 0x7f : 0xff));
  }
  final xImpair = (octets[31] & 0x80) != 0;
  return _depuisY(y, xImpair);
}

BigInt _entierPetitBoutiste(List<int> octets) {
  var n = BigInt.zero;
  for (var i = octets.length - 1; i >= 0; i--) {
    n = (n << 8) | BigInt.from(octets[i]);
  }
  return n;
}

/// Vrai quand la signature Ed25519 de 64 octets signe le
/// message sous la clé publique de 32 octets. Toute entrée
/// mal formée donne faux, jamais une exception.
bool verifierSignatureEd25519({
  required List<int> clePublique,
  required List<int> message,
  required List<int> signature,
}) {
  try {
    if (clePublique.length != 32 || signature.length != 64) return false;
    final a = _decoderPoint(clePublique);
    final rOctets = signature.sublist(0, 32);
    final r = _decoderPoint(rOctets);
    if (a == null || r == null) return false;
    // Clé ou R à l'identité : jamais une carte de la structure.
    if (a.x == BigInt.zero && a.y == BigInt.one) return false;
    if (r.x == BigInt.zero && r.y == BigInt.one) return false;
    final s = _entierPetitBoutiste(signature.sublist(32));
    if (s >= _l) return false;
    final empreinte = sha512
        .convert(Uint8List.fromList([...rOctets, ...clePublique, ...message]))
        .bytes;
    final k = _entierPetitBoutiste(empreinte) % _l;
    final gauche = _multiplier(_base, s);
    final droite = _ajouter(r, _multiplier(a, k));
    return gauche.x == droite.x && gauche.y == droite.y;
  } catch (_) {
    return false;
  }
}
