// Icônes Média Chrétien et Scan accueil, 12 déc. 2026.
// Dessinées dans le code, sans asset ni police d'icônes.
// Le SVG MC et le glyphe Scan arrivaient vides en ligne,
// déploiement website incomplet et cache ancien. Ici rien
// à télécharger, visible clair et sombre, toutes tailles.
import 'package:flutter/material.dart';

import '../i18n.dart';

class IconeMediaChretien extends StatelessWidget {
  const IconeMediaChretien({super.key, this.taille = 32});

  final double taille;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: tr('Média Chrétien'),
      image: true,
      child: SizedBox(
        width: taille,
        height: taille,
        child: const CustomPaint(painter: _PeintreMediaChretien()),
      ),
    );
  }
}

class _PeintreMediaChretien extends CustomPainter {
  const _PeintreMediaChretien();

  @override
  void paint(Canvas canvas, Size size) {
    final e = size.width / 64;
    final tuile = RRect.fromRectAndRadius(
      Rect.fromLTWH(3 * e, 3 * e, 58 * e, 58 * e),
      Radius.circular(14 * e),
    );
    canvas.drawRRect(
        tuile, Paint()..color = const Color(0xFF0B152B));
    canvas.drawRRect(
      tuile,
      Paint()
        ..color = const Color(0xFFD4A72C)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 3 * e,
    );
    final m = Path()
      ..moveTo(13 * e, 45 * e)
      ..lineTo(13 * e, 20 * e)
      ..lineTo(23.5 * e, 34 * e)
      ..lineTo(34 * e, 20 * e)
      ..lineTo(34 * e, 45 * e);
    canvas.drawPath(
      m,
      Paint()
        ..color = Colors.white
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6 * e
        ..strokeCap = StrokeCap.round
        ..strokeJoin = StrokeJoin.round,
    );
    // C or, ouverture à droite. Départ bas droite,
    // parcours bas, gauche, haut, arrivée haut droite.
    canvas.drawArc(
      Rect.fromCircle(
          center: Offset(44 * e, 32.5 * e), radius: 10.5 * e),
      0.85,
      4.58,
      false,
      Paint()
        ..color = const Color(0xFFD4A72C)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 6 * e
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Scan accueil, coins QR et ligne de lecture, or sur fond
/// transparent. Remplace le glyphe de police, vide en ligne.
class IconeScanAccueil extends StatelessWidget {
  const IconeScanAccueil({super.key, this.taille = 20, this.couleur});

  final double taille;
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: tr('Scan accueil'),
      image: true,
      child: SizedBox(
        width: taille,
        height: taille,
        child: CustomPaint(
          painter: _PeintreScanAccueil(
              couleur ?? const Color(0xFF8A6A12)),
        ),
      ),
    );
  }
}

class _PeintreScanAccueil extends CustomPainter {
  const _PeintreScanAccueil(this.couleur);

  final Color couleur;

  @override
  void paint(Canvas canvas, Size size) {
    final e = size.width / 24;
    final trait = Paint()
      ..color = couleur
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.2 * e
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    // Quatre coins du cadre QR.
    for (final coin in [
      [3.0, 8.0, 3.0, 3.0, 8.0, 3.0],
      [16.0, 3.0, 21.0, 3.0, 21.0, 8.0],
      [21.0, 16.0, 21.0, 21.0, 16.0, 21.0],
      [8.0, 21.0, 3.0, 21.0, 3.0, 16.0],
    ]) {
      canvas.drawPath(
        Path()
          ..moveTo(coin[0] * e, coin[1] * e)
          ..lineTo(coin[2] * e, coin[3] * e)
          ..lineTo(coin[4] * e, coin[5] * e),
        trait,
      );
    }
    // Ligne de lecture au centre.
    canvas.drawLine(
        Offset(6 * e, 12 * e), Offset(18 * e, 12 * e), trait);
  }

  @override
  bool shouldRepaint(covariant _PeintreScanAccueil oldDelegate) =>
      oldDelegate.couleur != couleur;
}
