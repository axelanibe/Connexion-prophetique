// Taille du texte de toute l'application, 31 oct. 2026, lot 1 chantier 4 sur 6,
// etendue a toute l'application le 1er nov. 2026.
// Un seul réglage, conservé dans SharedPreferences comme les autres
// préférences locales (cartes masquées, langue), et synchronisé au
// compte pour le membre connecté depuis le 31 oct. 2026 (chantier 5),
// jamais envoyé pour le visiteur.
// Depuis le 1er déc. 2026, maquette Paramètres mot pour mot : les
// niveaux sont Petit, Normal, Grand, facteurs 0,9, 1,0, 1,2.
// Normal (facteur 1,0) est le défaut : qui ne touche à rien ne
// voit aucun changement. Les niveaux enregistrés avant migrent
// une fois : Normale vers Normal, Grande vers Grand, Très grande
// vers Grand. Le facteur s'applique a toute l'application :
// ConnexionProphetiqueApp (lib/main.dart) multiplie le textScaler
// du systeme par ce facteur, boutons, libelles et navigation
// compris, comme sur l'artefact. La mise à l'échelle du système
// n'est neutralisée nulle part : elle est multipliee, jamais
// remplacee, ce qui préserve l'accessibilité. Les multiplications
// explicites par textSize.factor dans les textes de lecture ont
// ete retirees le 1er nov. 2026, sinon ils auraient ete agrandis
// deux fois.
import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

class TextSize extends ChangeNotifier {
  // Petit, Normal, Grand, maquette Paramètres du 1er déc. 2026.
  static const factors = [0.9, 1.0, 1.2];

  int level = 1;

  // Appelé à chaque changement de niveau par le membre, jamais lors
  // de l'application d'un niveau venu du serveur, pour éviter toute
  // boucle de synchronisation.
  void Function()? onLevelChanged;

  double get factor => factors[level.clamp(0, factors.length - 1)];

  bool get canDecrease => level > 0;

  bool get canIncrease => level < factors.length - 1;

  Future<void> load() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final brut = prefs.getInt('text_size_level');
      if (brut == null) {
        level = 1;
        return;
      }
      if (prefs.getString('text_size_scheme') != 'v2') {
        // Migration 1er déc. 2026 : anciens niveaux Normale,
        // Grande, Très grande (1,0, 1,2, 1,4) vers Petit,
        // Normal, Grand (0,9, 1,0, 1,2). La taille affichée
        // ne change pas, sauf Très grande qui retombe sur
        // Grand. Une seule fois, marquée par le schéma v2.
        level = switch (brut) {
          0 => 1,
          1 => 2,
          _ => 2,
        };
        await prefs.setInt('text_size_level', level);
        await prefs.setString('text_size_scheme', 'v2');
        return;
      }
      level = brut.clamp(0, factors.length - 1);
    } catch (_) {
      // Sans stockage local, le niveau Normal s'applique en mémoire.
      level = 1;
    }
  }

  Future<void> setLevel(int value) async {
    final v = value.clamp(0, factors.length - 1);
    if (level == v) return;
    level = v;
    notifyListeners();
    onLevelChanged?.call();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt('text_size_level', level);
    } catch (_) {
      // L'application continue avec le nouveau niveau en mémoire.
    }
  }

  // Niveau venu du serveur : appliqué sans déclencher onLevelChanged,
  // sinon l'application renverrait aussitôt la valeur qu'elle vient
  // de recevoir. Depuis le 1er déc. 2026, le niveau est dans le
  // schéma v2 (Petit, Normal, Grand) ; un niveau écrit par une
  // ancienne version se lit dans ce schéma jusqu'à sa mise à jour,
  // la taille affichée peut alors différer d'un cran, le membre
  // la reprend en un toucher dans Paramètres.
  Future<void> applyRemoteLevel(int value) async {
    final v = value.clamp(0, factors.length - 1);
    if (level == v) return;
    level = v;
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setInt('text_size_level', level);
    } catch (_) {
      // L'application continue avec le nouveau niveau en mémoire.
    }
  }

  Future<void> decrease() => setLevel(level - 1);

  Future<void> increase() => setLevel(level + 1);
}

final textSize = TextSize();
