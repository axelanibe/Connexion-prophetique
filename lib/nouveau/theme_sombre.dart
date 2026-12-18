// Thème sombre, refonte smart du 17 déc. 2026. Surfaces
// sombres conservées, accent bleu e-System #0B5ED7. Il ne
// s'applique qu'aux écrans convertis, par la coquille.
import 'package:flutter/material.dart';

import '../ux_global.dart';
import 'smart.dart' show TransitionPageDouce;
import 'palette.dart';

/// Lot 1, diagnostic 10 déc. 2026 : couleur de bouton en sombre,
/// null quand le bouton est désactivé, pour garder la couleur
/// désactivée par défaut. Même motif que _themeBoutonsLot.
WidgetStateProperty<Color?> _couleurSombre(Color couleur) =>
    WidgetStateProperty.resolveWith(
      (etats) => etats.contains(WidgetState.disabled) ? null : couleur,
    );

/// Thème sombre, refonte smart du 17 déc. 2026. Surfaces
/// sombres conservées, accent bleu e-System #0B5ED7.
ThemeData buildThemeSombre() {
  const fond = PaletteNouvelle.fondSombre;
  const carte = PaletteNouvelle.carteSombre;
  const encre = PaletteNouvelle.encreSombre;
  // Texte secondaire : blanc en sombre, comme les titres,
// consigne d'Axel du 3 déc. 2026, comme dans Muse et Facebook.
  const doux = PaletteNouvelle.douxSombre;
  const ligne = PaletteNouvelle.ligneSombre;
  const bleu = PaletteNouvelle.bleuDoux;
  final scheme = ColorScheme(
    brightness: Brightness.dark,
    primary: bleu,
    onPrimary: Colors.white,
    secondary: bleu,
    onSecondary: Colors.white,
    error: const Color(0xFFB3261E),
    onError: Colors.white,
    surface: fond,
    onSurface: encre,
  );
  final textTheme = TextTheme(
    displaySmall:
        Ux.title(size: 28, weight: FontWeight.w900, height: 1.2, color: encre),
    titleLarge: Ux.title(size: 22, height: 1.25, color: encre),
    titleMedium: Ux.title(size: 16, height: 1.3, color: encre),
    bodyMedium: Ux.body(size: 14, height: 1.45, color: encre),
    bodySmall: Ux.body(size: 12, height: 1.4, color: doux),
    labelLarge: Ux.body(size: 14, weight: FontWeight.w700, color: encre),
  );
  // Boutons pleins bleus, texte blanc. L'état désactivé rend
  // null et garde la couleur désactivée par défaut.
  final ButtonStyle boutonsPleins = ButtonStyle(
    backgroundColor: _couleurSombre(bleu),
    foregroundColor: _couleurSombre(Colors.white),
    textStyle: WidgetStateProperty.all(
        const TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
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
    splashColor: bleu.withValues(alpha: 0.15),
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
      indicatorColor: bleu,
      iconTheme: WidgetStateProperty.resolveWith((s) => IconThemeData(
          color: s.contains(WidgetState.selected) ? Colors.white : doux,
          size: 24)),
      labelTextStyle: WidgetStateProperty.resolveWith((s) {
        final sel = s.contains(WidgetState.selected);
        return TextStyle(
            fontSize: 12,
            fontWeight: sel ? FontWeight.w700 : FontWeight.w500,
            color: sel ? encre : doux);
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
      TargetPlatform.android: TransitionPageDouce(),
      TargetPlatform.iOS: TransitionPageDouce(),
      TargetPlatform.windows: TransitionPageDouce(),
      TargetPlatform.macOS: TransitionPageDouce(),
      TargetPlatform.linux: TransitionPageDouce(),
    }),
    dividerTheme: const DividerThemeData(color: ligne, space: 1, thickness: 1),
    tabBarTheme: TabBarThemeData(
      labelColor: Colors.white,
      unselectedLabelColor: doux,
      dividerColor: Colors.transparent,
      indicator: BoxDecoration(
        color: PaletteNouvelle.bleu,
        borderRadius: BorderRadius.circular(999),
      ),
      indicatorSize: TabBarIndicatorSize.tab,
    ),
    scrollbarTheme: ScrollbarThemeData(
      thumbColor: WidgetStateProperty.all(
        PaletteNouvelle.bleuDoux.withValues(alpha: 0.65),
      ),
      thickness: WidgetStateProperty.all(6),
      radius: const Radius.circular(999),
    ),
  );
}
