// Bible hors ligne, lot 7, 11 déc. 2026 nuit, maquette
// validée. Architecture réelle, vérifiée dans le dépôt :
// le texte complet est déjà embarqué dans l'application,
// assets/bible.json, Louis Segond 1910 et King James dans
// le même fichier. Il n'y a donc aucun téléchargement à
// simuler. Activer une version la précharge et la vérifie
// sur l'appareil, puis la marque prête hors ligne.
// Désactiver retire seulement cette marque locale, après
// confirmation : le texte embarqué ne peut pas être
// retiré de l'application, et la lecture reste possible
// sans connexion dans tous les cas, sur téléphone. Sur le
// web, le même fichier est servi avec le site et gardé
// par le navigateur après la première ouverture.
//
// Tailles mesurées le 11 déc. 2026 sur assets/bible.json,
// 8 595 162 octets au total, sous-arbres JSON en UTF-8 :
// français 4 411 282 octets, anglais 4 246 539 octets.
import 'package:shared_preferences/shared_preferences.dart';

import 'bible.dart';

/// Taille mesurée du fichier Bible embarqué, octets.
const tailleBibleEmbarqueeOctets = 8595162;

/// Taille mesurée de chaque version dans le fichier.
const taillesBibleParLangue = {'fr': 4411282, 'en': 4246539};

/// Taille lisible, virgule en français, point en anglais.
String tailleBibleLisible(int octets, {required bool anglais}) {
  final mo = octets / (1024 * 1024);
  final texte = mo.toStringAsFixed(1);
  return anglais ? '$texte MB' : '${texte.replaceAll('.', ',')} Mo';
}

class BibleHorsLigne {
  BibleHorsLigne._();
  static final instance = BibleHorsLigne._();

  String _cle(String lang) => 'bible_hors_ligne_$lang';

  /// Version marquée prête hors ligne sur cet appareil.
  Future<bool> estActive(String lang) async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(_cle(lang)) ?? false;
  }

  /// Active une version : charge le texte embarqué et
  /// vérifie que les 66 livres répondent, sans réseau.
  /// Renvoie faux si le texte est absent, rien n'est marqué.
  Future<bool> activer(String lang) async {
    await BibleService.instance.load();
    if (BibleService.instance.books(lang).length != 66) return false;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_cle(lang), true);
    return true;
  }

  /// Retire la marque locale, après confirmation dans
  /// l'écran. Le texte embarqué reste dans l'application.
  Future<void> desactiver(String lang) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_cle(lang), false);
  }
}
