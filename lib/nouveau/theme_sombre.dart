// Thème sombre, lot design, 28 nov. 2026. Maquette design :
// fond bleu nuit profond, cartes bleu nuit clair, encre
// claire, or pour les titres actifs et les actions. Il ne
// s'applique qu'aux écrans convertis, par la coquille, les
// autres écrans restent clairs en attendant leur conversion.
import 'package:flutter/material.dart';

import '../ux_global.dart';
import 'palette.dart';

/// Lot 1, diagnostic 10 déc. 2026 : couleur de bouton en sombre,
/// null quand le bouton est désactivé, pour garder la couleur
/// désactivée par défaut. Même motif que _themeBoutonsLot.
WidgetStateProperty<Color?> _couleurSombre(Color couleur) =>
    WidgetStateProperty.resolveWith(
      (etats) => etats.contains(WidgetState.disabled) ? null : couleur,
    );

/// Thème sombre, lot design, 28 nov. 2026, maquette design :
/// fond bleu nuit profond, cartes bleu nuit clair, encre
/// claire, or pour les titres actifs et les actions. Il ne
/// s'applique qu'aux écrans convertis, par la coquille, les
/// autres écrans restent clairs en attendant leur conversion.
ThemeData buildThemeSombre() {
  const fond = Color(0xFF0A141F);
  const carte = Color(0xFF122335);
  const encre = Color(0xFFEDF1F5);
  // Texte secondaire : blanc en sombre, comme les titres,
// consigne d'Axel du 3 déc. 2026, comme dans Muse et Facebook.
const doux = Color(0xFFFFFFFF);
  const ligne = Color(0xFF24384E);
  const or = PaletteNouvelle.or;
  final scheme = ColorScheme(
    brightness: Brightness.dark,
    // Lot 1, diagnostic 10 déc. 2026 : primary bleu nuit sur fond
    // sombre, 1,02 pour 1, rendait invisibles les boutons sans
    // style et les indicateurs de chargement. Or sur fond sombre,
    // 8,27 pour 1. onPrimary bleu nuit sur or, 8,10 pour 1, au
    // lieu de blanc sur or, 2,24 pour 1.
    primary: or,
    onPrimary: PaletteNouvelle.bleuNuit,
    secondary: or,
    onSecondary: PaletteNouvelle.bleuNuit,
    error: const Color(0xFFB3261E),
    onError: Colors.white,
    surface: fond,
    onSurface: encre,
  );
  final textTheme = TextTheme(
    displaySmall: Ux.title(size: 28, weight: FontWeight.w900, height: 1.2, color: encre),
    titleLarge: Ux.title(size: 22, height: 1.25, color: encre),
    titleMedium: Ux.title(size: 16, height: 1.3, color: encre),
    bodyMedium: Ux.body(size: 14, height: 1.45, color: encre),
    bodySmall: Ux.body(size: 12, height: 1.4, color: doux),
    labelLarge: Ux.body(size: 14, weight: FontWeight.w700, color: encre),
  );
  // Lot 1, diagnostic 10 déc. 2026 : les thèmes de boutons ne
  // fixaient que la forme, tout bouton sans style héritait de
  // primary en sombre et devenait invisible. Couleurs explicites
  // ici, encre sur fond sombre 16,33 pour 1, encre sur carte
  // 14,04 pour 1, bleu nuit sur or 8,10 pour 1. L'état désactivé
  // rend null et garde la couleur désactivée par défaut.
  final ButtonStyle boutonsPleins = ButtonStyle(
    backgroundColor: _couleurSombre(or),
    foregroundColor: _couleurSombre(PaletteNouvelle.bleuNuit),
    shape: WidgetStateProperty.all(
      RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
    ),
  );
  final ButtonStyle boutonsContour = ButtonStyle(
    foregroundColor: _couleurSombre(encre),
    side: WidgetStateProperty.resolveWith(
      (etats) => etats.contains(WidgetState.disabled)
          ? null
          : const BorderSide(color: ligne),
    ),
    shape: WidgetStateProperty.all(
      RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
    ),
  );
  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    brightness: Brightness.dark,
    splashColor: or.withValues(alpha: 0.15),
    highlightColor: Colors.transparent,
    scaffoldBackgroundColor: fond,
    textTheme: textTheme,
    appBarTheme: AppBarTheme(
      backgroundColor: fond,
      foregroundColor: encre,
      elevation: 0,
      centerTitle: false,
      titleTextStyle: Ux.title(size: 18, color: encre),
    ),
    navigationBarTheme: NavigationBarThemeData(
      height: 68,
      backgroundColor: fond,
      indicatorColor: or,
      iconTheme: WidgetStateProperty.resolveWith((s) => IconThemeData(
          color: s.contains(WidgetState.selected) ? PaletteNouvelle.bleuNuit : doux, size: 24)),
      labelTextStyle: WidgetStateProperty.resolveWith((s) {
        final sel = s.contains(WidgetState.selected);
        return TextStyle(
            fontSize: 12,
            fontWeight: sel ? FontWeight.w700 : FontWeight.w500,
            color: sel ? or : doux);
      }),
    ),
    cardTheme: CardThemeData(
      color: carte,
      elevation: 2,
      shadowColor: Colors.black.withValues(alpha: 0.3),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(20),
        side: const BorderSide(color: ligne),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(style: boutonsPleins),
    elevatedButtonTheme: ElevatedButtonThemeData(style: boutonsPleins),
    outlinedButtonTheme: OutlinedButtonThemeData(style: boutonsContour),
    textButtonTheme: TextButtonThemeData(
      style: ButtonStyle(
        foregroundColor: _couleurSombre(encre),
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(14)),
    ),
    pageTransitionsTheme: const PageTransitionsTheme(builders: {
      TargetPlatform.android: FadeUpwardsPageTransitionsBuilder(),
      TargetPlatform.iOS: CupertinoPageTransitionsBuilder(),
      TargetPlatform.windows: FadeUpwardsPageTransitionsBuilder(),
      TargetPlatform.macOS: FadeUpwardsPageTransitionsBuilder(),
      TargetPlatform.linux: FadeUpwardsPageTransitionsBuilder(),
    }),
    dividerTheme: const DividerThemeData(color: ligne, space: 1, thickness: 1),
    tabBarTheme: const TabBarThemeData(
      labelColor: or,
      unselectedLabelColor: doux,
      indicatorColor: or,
    ),
  );
}

