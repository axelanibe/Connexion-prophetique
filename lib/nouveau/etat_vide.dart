// État vide partagé, lot design, 28 nov. 2026. Maquette
// design, section Densité : une icône, une ligne, une
// action. Une page sans contenu montre cet état, jamais
// une tuile vide ni un texte seul.
import 'package:flutter/material.dart';

import 'palette.dart';

class EtatVide extends StatelessWidget {
  const EtatVide({
    super.key,
    required this.icone,
    required this.texte,
    this.actionLabel,
    this.onAction,
  });
  final Widget icone;
  final String texte;
  final String? actionLabel;
  final VoidCallback? onAction;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 60,
            height: 60,
            decoration: BoxDecoration(
              color: CouleursTheme.fondDoux(context),
              shape: BoxShape.circle,
            ),
            alignment: Alignment.center,
            child: icone,
          ),
          const SizedBox(height: 8),
          Text(
            texte,
            textAlign: TextAlign.center,
            style: TextStyle(
              color: CouleursTheme.doux(context),
              fontSize: 14,
              height: 1.4,
            ),
          ),
          if (actionLabel != null && onAction != null) ...[
            const SizedBox(height: 12),
            FilledButton(
              onPressed: onAction,
              style: FilledButton.styleFrom(
                backgroundColor: sombre
                    ? PaletteNouvelle.or
                    : PaletteNouvelle.bleuNuit,
                foregroundColor:
                    sombre ? PaletteNouvelle.bleuNuit : Colors.white,
                minimumSize: const Size(48, 48),
                padding: const EdgeInsets.symmetric(horizontal: 20),
              ),
              child: Text(actionLabel!, textAlign: TextAlign.center),
            ),
          ],
        ],
      ),
    );
  }
}
