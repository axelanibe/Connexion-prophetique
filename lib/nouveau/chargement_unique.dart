// Chargement unique, 24 déc. 2026 : un seul écran pour le
// démarrage, la connexion, l'inscription et l'envoi. Fond
// blanc pur, colombe seule animée, aucun halo, aucun anneau.
// La progression avance sur des étapes réelles terminées,
// jamais sur un minuteur. Le même visuel vit côté web dans
// website/chargement.css, avant le premier rendu Flutter.
import 'package:flutter/material.dart';

import 'palette.dart';

/// Écran de chargement unique de l'application.
class EcranChargementUnique extends StatefulWidget {
  const EcranChargementUnique({
    super.key,
    required this.message,
    required this.etape,
    required this.total,
  });

  /// Message court de l'étape en cours, déjà traduit.
  final String message;

  /// Étapes réelles terminées, de 0 à [total].
  final int etape;

  /// Nombre total d'étapes réelles du parcours.
  final int total;

  @override
  State<EcranChargementUnique> createState() => _EcranChargementUniqueState();
}

class _EcranChargementUniqueState extends State<EcranChargementUnique>
    with SingleTickerProviderStateMixin {
  late final AnimationController _pulsation;

  @override
  void initState() {
    super.initState();
    _pulsation = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 900),
    )..repeat(reverse: true);
  }

  @override
  void dispose() {
    _pulsation.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final total = widget.total < 1 ? 1 : widget.total;
    final etape = widget.etape.clamp(0, total);
    // 100 pour cent seulement quand la dernière étape réelle
    // est terminée, jamais avant.
    final fraction = etape / total;
    final reduit = MediaQuery.disableAnimationsOf(context);
    return Scaffold(
      key: const ValueKey('chargementUnique'),
      backgroundColor: PaletteNouvelle.blanc,
      body: SafeArea(
        child: Center(
          child: Semantics(
            liveRegion: true,
            label: widget.message,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                AnimatedBuilder(
                  animation: _pulsation,
                  builder: (context, child) {
                    if (reduit) return child!;
                    final t = Curves.easeInOut.transform(_pulsation.value);
                    return Opacity(
                      opacity: 0.82 + 0.18 * t,
                      child: Transform.scale(
                        scale: 0.96 + 0.08 * t,
                        child: child,
                      ),
                    );
                  },
                  child: Image.asset(
                    'assets/cp_monogram.png',
                    width: 168,
                    height: 168,
                    fit: BoxFit.contain,
                    filterQuality: FilterQuality.high,
                    semanticLabel: 'CONNEXION PROPHÉTIQUE',
                  ),
                ),
                const SizedBox(height: 28),
                SizedBox(
                  width: 220,
                  child: TweenAnimationBuilder<double>(
                    tween: Tween<double>(end: fraction),
                    duration: reduit
                        ? Duration.zero
                        : const Duration(milliseconds: 300),
                    builder: (context, valeur, _) => ClipRRect(
                      borderRadius: BorderRadius.circular(3),
                      child: LinearProgressIndicator(
                        value: valeur,
                        minHeight: 6,
                        backgroundColor: PaletteNouvelle.bleuPale,
                        color: PaletteNouvelle.bleu,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Text(
                  widget.message,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: PaletteNouvelle.bleuFonce,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
