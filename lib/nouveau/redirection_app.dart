// Redirection site vers application, lot du 12 déc. 2026.
// Maquette validée par Axel. Sur le web mobile, une bannière
// douce propose d'ouvrir la page demandée dans l'application,
// destination gardée. Rester sur le site est mémorisé sur
// l'appareil. Ordinateur libre, aucune redirection forcée.
// Android, intention App Links avec repli Play Store.
// iOS, lien universel https, repli honnête sans identifiant
// App Store inventé, application iOS pas encore publiée.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';

import '../i18n.dart';
import 'destinations.dart';
import 'palette.dart';

enum PlateformeRedirection { android, ios, ordinateur }

/// Plateforme de redirection, web mobile seulement.
/// Hors web, l'application native ne se redirige jamais.
PlateformeRedirection plateformeRedirection({
  bool estWeb = kIsWeb,
  TargetPlatform? plateforme,
}) {
  if (!estWeb) return PlateformeRedirection.ordinateur;
  return switch (plateforme ?? defaultTargetPlatform) {
    TargetPlatform.android => PlateformeRedirection.android,
    TargetPlatform.iOS => PlateformeRedirection.ios,
    _ => PlateformeRedirection.ordinateur,
  };
}

/// Lien profond demandé, destination de la coquille et
/// paramètre éventuel, matricule de carte ou identifiant camp.
class LienProfond {
  const LienProfond(this.destination, {this.parametre, required this.chemin});
  final DestinationNouvelle destination;
  final String? parametre;
  final String chemin;

  String get libelle => switch (destination) {
        DestinationNouvelle.camps => 'Ouvrir le camp dans l’application',
        DestinationNouvelle.mediaChretien =>
          'Ouvrir le direct dans l’application',
        DestinationNouvelle.carte => 'Ouvrir la carte dans l’application',
        DestinationNouvelle.bible => 'Ouvrir le verset dans l’application',
        _ => 'Ouvrir l’accueil dans l’application',
      };
}

/// Analyse un chemin du site. Null si inconnu, la page non
/// trouvée garde son rôle. Chemins courts partagés par les
/// liens profonds Android et iOS.
LienProfond? analyserLienProfond(String cheminBrut) {
  var chemin = cheminBrut.trim();
  if (chemin.isEmpty) chemin = '/';
  if (!chemin.startsWith('/')) chemin = '/$chemin';
  if (chemin.length > 1 && chemin.endsWith('/')) {
    chemin = chemin.substring(0, chemin.length - 1);
  }
  final segments = chemin.split('/').where((s) => s.isNotEmpty).toList();
  if (segments.isEmpty || chemin == '/index.html' || chemin == '/accueil') {
    return const LienProfond(DestinationNouvelle.accueil, chemin: '/');
  }
  return switch (segments.first) {
    'camp' || 'camps' => LienProfond(
        DestinationNouvelle.camps,
        parametre: segments.length > 1 ? segments[1] : null,
        chemin: chemin,
      ),
    'direct' ||
    'media' ||
    'media-chretien' when segments.length == 1 =>
      LienProfond(DestinationNouvelle.mediaChretien, chemin: chemin),
    'carte' when segments.length == 1 =>
      LienProfond(DestinationNouvelle.carte, chemin: chemin),
    'verify' when segments.length > 1 => LienProfond(
        DestinationNouvelle.carte,
        parametre: segments[1],
        chemin: chemin,
      ),
    'verset' ||
    'bible' when segments.length == 1 =>
      LienProfond(DestinationNouvelle.bible, chemin: chemin),
    'librairie' when segments.length == 1 =>
      LienProfond(DestinationNouvelle.librairie, chemin: chemin),
    _ => null,
  };
}

const hoteSite = 'connexionprophetique.com';
const paquetAndroid = 'ci.connexionprophetique.app';
const urlPlayStore =
    'https://play.google.com/store/apps/details?id=$paquetAndroid';

/// URL d'ouverture de l'application, destination gardée.
/// Android, intention vers le paquet réel, repli Play Store
/// si absente. iOS, lien universel https du domaine, ouvert
/// par l'application si installée et associée. Ordinateur,
/// null, aucune redirection.
String? urlOuvertureApp(PlateformeRedirection plateforme, LienProfond lien) {
  final chemin = lien.chemin == '/' ? '' : lien.chemin;
  return switch (plateforme) {
    PlateformeRedirection.android =>
      'intent://$hoteSite$chemin#Intent;scheme=https;'
          'package=$paquetAndroid;'
          'S.browser_fallback_url=${Uri.encodeComponent(urlPlayStore)};end',
    PlateformeRedirection.ios => 'https://$hoteSite$chemin',
    PlateformeRedirection.ordinateur => null,
  };
}

/// Choix Rester sur le site, mémorisé sur l'appareil.
const cleResterSurSite = 'redirection_rester_sur_site';

Future<bool> resterSurSiteMemorise() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(cleResterSurSite) ?? false;
  } catch (_) {
    return false;
  }
}

Future<void> memoriserResterSurSite() async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(cleResterSurSite, true);
  } catch (_) {}
}

/// Ouvre l'application sur la destination gardée.
/// Faux si la plateforme ne redirige pas ou si l'ouverture
/// échoue, le site reste affiché, aucun blocage.
Future<bool> ouvrirApplication(
  PlateformeRedirection plateforme,
  LienProfond lien,
) async {
  final url = urlOuvertureApp(plateforme, lien);
  if (url == null) return false;
  try {
    return await launchUrl(
      Uri.parse(url),
      mode: LaunchMode.externalApplication,
    );
  } catch (_) {
    return false;
  }
}

/// Bannière douce, web mobile seulement côté appelant.
/// Bouton or Ouvrir dans l'application, texte bleu nuit.
/// Rester sur le site ferme et mémorise, côté appelant.
class BanniereRedirectionApp extends StatelessWidget {
  const BanniereRedirectionApp({
    super.key,
    required this.lien,
    required this.onOuvrir,
    required this.onRester,
    this.sombre = false,
  });

  final LienProfond lien;
  final VoidCallback onOuvrir;
  final VoidCallback onRester;
  final bool sombre;

  @override
  Widget build(BuildContext context) {
    final fond =
        sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.grisBleu;
    final encre =
        sombre ? PaletteNouvelle.encreSombre : PaletteNouvelle.bleuNuit;
    return Container(
      key: const ValueKey('banniereRedirectionApp'),
      color: fond,
      padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(lien.libelle),
            maxLines: 2,
            style: TextStyle(
              color: encre,
              fontSize: 14,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 4,
            children: [
              FilledButton(
                key: const ValueKey('boutonOuvrirApplication'),
                onPressed: onOuvrir,
                style: FilledButton.styleFrom(
                  backgroundColor: PaletteNouvelle.or,
                  foregroundColor: PaletteNouvelle.bleuNuit,
                  minimumSize: const Size(0, 48),
                  padding: const EdgeInsets.symmetric(horizontal: 14),
                  textStyle: const TextStyle(fontWeight: FontWeight.w700),
                ),
                child: Text(tr('Ouvrir dans l’application')),
              ),
              TextButton(
                key: const ValueKey('boutonResterSurSite'),
                onPressed: onRester,
                style: TextButton.styleFrom(
                  foregroundColor: encre,
                  minimumSize: const Size(0, 48),
                  padding: const EdgeInsets.symmetric(horizontal: 8),
                ),
                child: Text(tr('Rester sur le site')),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// Bouton doré compact de l'en-tête, même action que la
/// bannière, visible même après Rester sur le site.
class BoutonOuvrirAppEntete extends StatelessWidget {
  const BoutonOuvrirAppEntete({super.key, required this.onOuvrir});
  final VoidCallback onOuvrir;

  @override
  Widget build(BuildContext context) {
    // Marge 4 px : le bouton de 48 px tient dans la barre
    // de 56 px sans être coupé, lot D 12 déc. 2026.
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: FilledButton(
        key: const ValueKey('boutonOuvrirAppEntete'),
        onPressed: onOuvrir,
        style: FilledButton.styleFrom(
          backgroundColor: PaletteNouvelle.or,
          foregroundColor: PaletteNouvelle.bleuNuit,
          minimumSize: const Size(0, 48),
          padding: const EdgeInsets.symmetric(horizontal: 12),
          textStyle: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700),
        ),
        child: Text(tr('Ouvrir l’app')),
      ),
    );
  }
}
