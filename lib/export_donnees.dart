// Export des données personnelles, lot 7, 11 déc. 2026
// nuit, maquette validée. Un seul fichier JSON, assemblé
// par le serveur sur le compte du membre connecté, profil,
// carte, cotisations, inscriptions, notes, favoris et
// progression. Partage et téléchargement par le mécanisme
// déjà en place, share_plus, web et mobile. Aucun mot de
// passe, aucun jeton : le serveur nomme ses colonnes une à
// une, et le nettoyage ci-dessous retire encore toute clé
// sensible avant l'écriture du fichier, par défense.
import 'dart:convert';
import 'dart:typed_data';

import 'package:share_plus/share_plus.dart';

import 'api.dart';

/// Nom du fichier remis au membre.
const nomFichierExport = 'mes-donnees-connexion-prophetique.json';

final _cleSensible = RegExp(
  r'(mot_de_passe|password|passwd|hash|token|jeton|secret|code_pass|empreinte|signature|totp|2fa|api_key|cle_r2)',
  caseSensitive: false,
);

/// Retire récursivement toute clé sensible, comme le
/// serveur. Fonction pure, testée sans réseau.
Object? nettoyerExportClient(Object? valeur) {
  if (valeur is List) {
    return [for (final v in valeur) nettoyerExportClient(v)];
  }
  if (valeur is Map) {
    return {
      for (final e in valeur.entries)
        if (!_cleSensible.hasMatch('${e.key}'))
          '${e.key}': nettoyerExportClient(e.value),
    };
  }
  return valeur;
}

/// Octets du fichier d'export, JSON lisible indenté.
List<int> octetsExport(Map<String, dynamic> donnees) => utf8.encode(
    const JsonEncoder.withIndent('  ').convert(nettoyerExportClient(donnees)));

/// Récupère l'export du compte et ouvre le partage du
/// système, téléchargement sur le web, envoi sur mobile.
Future<void> partagerExportDonnees() async {
  final donnees = await api.exportDonnees();
  await SharePlus.instance.share(
    ShareParams(
      files: [
        XFile.fromData(
          Uint8List.fromList(octetsExport(donnees)),
          name: nomFichierExport,
          mimeType: 'application/json',
        ),
      ],
      text: nomFichierExport,
    ),
  );
}
