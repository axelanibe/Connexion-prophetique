// Contraste cartes sombres, 27 déc. 2026.
// Photo Débora, titre et référence bleus illisibles
// sur bleu nuit. Alias or vaut bleu, jamais sur sombre.
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/palette.dart';

double _luminance(Color c) {
  double canal(double v) =>
      v <= 0.03928 ? v / 12.92 : math.pow((v + 0.055) / 1.055, 2.4).toDouble();
  return 0.2126 * canal(c.r) + 0.7152 * canal(c.g) + 0.0722 * canal(c.b);
}

double _contraste(Color a, Color b) {
  final la = _luminance(a);
  final lb = _luminance(b);
  final haut = math.max(la, lb);
  final bas = math.min(la, lb);
  return (haut + 0.05) / (bas + 0.05);
}

void main() {
  test('texte clair sur carte sombre, contraste fort', () {
    expect(
      _contraste(PaletteNouvelle.surSombre, PaletteNouvelle.bleuNuit),
      greaterThan(7),
    );
    expect(
      _contraste(Colors.white, PaletteNouvelle.or),
      greaterThan(7),
    );
    // Ancien défaut prouvé, bleu sur bleu nuit illisible.
    expect(
      _contraste(PaletteNouvelle.or, PaletteNouvelle.bleuNuit),
      lessThan(2),
    );
  });
}
