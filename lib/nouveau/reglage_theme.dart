// Réglage du thème, lot design, 28 nov. 2026. Maquette
// design : bascule dans Paramètres, réglage du système au
// premier lancement, choix persisté en local. Aucune
// écriture en base, l'état individuel reste sur l'appareil.
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'palette.dart';

class ReglageTheme {
  static const cleStockage = 'theme_mode';

  final ValueNotifier<ThemeMode> mode = ValueNotifier(ThemeMode.system);

  Future<void> charger() async {
    final prefs = await SharedPreferences.getInstance();
    mode.value = _depuisTexte(prefs.getString(cleStockage));
  }

  Future<void> definir(ThemeMode nouveau) async {
    if (mode.value == nouveau) return;
    mode.value = nouveau;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(cleStockage, _versTexte(nouveau));
  }

  static ThemeMode depuisTexte(String? texte) => _depuisTexte(texte);

  static ThemeMode _depuisTexte(String? texte) => switch (texte) {
        'clair' => ThemeMode.light,
        'sombre' => ThemeMode.dark,
        _ => ThemeMode.system,
      };

  static String versTexte(ThemeMode mode) => _versTexte(mode);

  static String _versTexte(ThemeMode mode) => switch (mode) {
        ThemeMode.light => 'clair',
        ThemeMode.dark => 'sombre',
        ThemeMode.system => 'systeme',
      };

  /// Sombre effectif : sombre choisi, ou système sombre
  /// quand le réglage suit le téléphone.
  bool get sombreEffectif {
    if (mode.value == ThemeMode.dark) return true;
    if (mode.value == ThemeMode.light) return false;
    return ui.PlatformDispatcher.instance.platformBrightness ==
        Brightness.dark;
  }
}

/// Réglage courant, chargé au démarrage avant runApp.
final reglageTheme = ReglageTheme();

/// Section Thème de la page Paramètres : Système, Clair,
/// Sombre. Le choix agit tout de suite et reste gardé.
class SectionTheme extends StatelessWidget {
  const SectionTheme({super.key});

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<ThemeMode>(
      valueListenable: reglageTheme.mode,
      builder: (context, mode, _) {
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 4),
              child: Text(
                'Thème',
                style: TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            for (final (valeur, titre) in [
              (ThemeMode.system, 'Système'),
              (ThemeMode.light, 'Clair'),
              (ThemeMode.dark, 'Sombre'),
            ])
              RadioListTile<ThemeMode>(
                title: Text(titre),
                value: valeur,
                groupValue: mode,
                activeColor: CouleursTheme.orTexte(context),
                onChanged: (v) {
                  if (v != null) reglageTheme.definir(v);
                },
              ),
          ],
        );
      },
    );
  }
}
