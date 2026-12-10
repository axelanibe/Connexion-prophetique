// Cadran de prière 24 h, d'après la maquette validée par
// Axel, 6 déc. 2026 : anneau extérieur des 8 veilles de
// 3 heures, 24 créneaux d'une heure, aiguille en temps réel,
// heure en cours mise en évidence. Les 24 créneaux viennent
// des routes GET, POST et DELETE /chaine-priere, plusieurs
// veilleurs par heure, aucune écriture en lecture.
import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'modeles_t9.dart';
import 'palette.dart';
import '../i18n.dart';

/// Heures couvertes sur 24, pour le centre du cadran.
int heuresCouvertesCadran(List<CreneauPriere> creneaux) =>
    heuresCouvertesChaine(creneaux);

/// Heure d'un point touché dans le carré du cadran, 0 à
/// 23, 0 h en haut, sens des aiguilles. Null hors des
/// créneaux, pour ne jamais choisir une heure au hasard.
int? heureDepuisPositionCadran(Offset position, Size taille) {
  final centre = Offset(taille.width / 2, taille.height / 2);
  final delta = position - centre;
  final rayon = taille.width / 2;
  final distance = delta.distance;
  if (distance < rayon * 0.58 || distance > rayon * 0.86) return null;
  final angle = math.atan2(delta.dy, delta.dx) + math.pi / 2;
  final normalise = angle < 0 ? angle + 2 * math.pi : angle;
  return ((normalise / (2 * math.pi)) * 24).floor() % 24;
}

/// Cadran de 24 heures, 320 de côté dans la maquette, taille
/// réelle donnée par le parent. Le centre, horloge et veille
/// en cours, est posé par la page au-dessus, comme la
/// maquette. Un tic par seconde suffit à l'aiguille, la page
/// reconstruit avec l'heure courante.
class CadranPriere extends StatelessWidget {
  CadranPriere({
    super.key,
    required this.creneaux,
    required this.maintenant,
    this.heureChoisie,
    this.onChoisir,
  });
  final List<CreneauPriere> creneaux;
  final DateTime maintenant;
  final int? heureChoisie;
  final ValueChanged<int>? onChoisir;

  final _cleCadran = GlobalKey();

  @override
  Widget build(BuildContext context) {
    final couverts = heuresCouvertesCadran(creneaux);
    final sombre = CouleursTheme.estSombre(context);
    return Semantics(
      label:
          '${tr('Cadran des 24 heures de la chaîne de prière,')} $couverts ${tr('heures couvertes sur 24. Toucher un créneau pour le voir.')}',
      child: GestureDetector(
        onTapUp: (details) {
          final boite =
              _cleCadran.currentContext?.findRenderObject() as RenderBox?;
          if (boite == null) return;
          final heure = heureDepuisPositionCadran(
            boite.globalToLocal(details.globalPosition),
            boite.size,
          );
          if (heure == null) return;
          onChoisir?.call(heure);
        },
        // Lot 7, diagnostic 10 déc. 2026 : 320 de côté fixe,
        // débordement de 66 px à 320 px et 24 px à 360 px.
        // Le côté suit la largeur disponible, 320 au maximum.
        // Le peintre met déjà à l'échelle par size.width / 320
        // et les positions de toucher utilisent la taille réelle.
        child: LayoutBuilder(
          builder: (context, contraintes) {
            final cote = contraintes.maxWidth.isFinite
                ? math.min(320.0, contraintes.maxWidth)
                : 320.0;
            return SizedBox(
              key: _cleCadran,
              width: cote,
              height: cote,
              child: CustomPaint(
                size: Size(cote, cote),
                painter: _PeintreCadran(
                  creneaux: creneaux,
                  heureChoisie: heureChoisie,
                  maintenant: maintenant,
                  sombre: sombre,
                  veilles: veillesChaine,
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

/// Le cadran, à l'échelle de la maquette, 320 de côté :
/// anneau des veilles de 140 à 158, créneaux de 96 à 134,
/// aiguille jusqu'à 88. Chaque créneau porte la couleur de
/// son état : or pour couvert, vert pour l'heure en cours,
/// bleu nuit pour le créneau choisi, piste pour libre. La
/// veille en cours est dorée sur l'anneau, les autres
/// alternent deux bleus nuit.
class _PeintreCadran extends CustomPainter {
  _PeintreCadran({
    required this.creneaux,
    required this.heureChoisie,
    required this.maintenant,
    required this.sombre,
    required this.veilles,
  });
  final List<CreneauPriere> creneaux;
  final int? heureChoisie;
  final DateTime maintenant;
  final bool sombre;
  final List<VeilleChaine> veilles;

  static const _bleuNuit = PaletteNouvelle.bleuNuit;
  static const _bleuNuit2 = Color(0xFF33507C);
  static const _or = PaletteNouvelle.or;
  static const _vert = Color(0xFF1E7A46);

  double _rad(double degres) => degres * math.pi / 180;

  @override
  void paint(Canvas canvas, Size size) {
    final echelle = size.width / 320;
    final centre = Offset(size.width / 2, size.height / 2);
    final heureEnCours = maintenant.hour;
    final veilleEnCours = heureEnCours ~/ 3;

    for (var i = 0; i < veilles.length; i++) {
      final veille = veilles[i];
      final pinceau = Paint()
        ..color = i == veilleEnCours
            ? _or
            : (i % 2 == 0 ? _bleuNuit : _bleuNuit2)
        ..style = PaintingStyle.stroke
        ..strokeWidth = 18 * echelle;
      canvas.drawArc(
        Rect.fromCircle(center: centre, radius: 149 * echelle),
        _rad(veille.debut * 15 - 90 + 0.6),
        _rad(45 - 1.2),
        false,
        pinceau,
      );
      final milieu = _rad((veille.debut + 1.5) * 15 - 90);
      final position = Offset(
        centre.dx + 149 * echelle * math.cos(milieu),
        centre.dy + 149 * echelle * math.sin(milieu),
      );
      final peintre = TextPainter(
        text: TextSpan(
          text: '${veille.debut + 1}',
          style: TextStyle(
            fontSize: 10.5 * echelle,
            fontWeight: FontWeight.w800,
            color: i == veilleEnCours ? _bleuNuit : _or,
          ),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      peintre.paint(
        canvas,
        position - Offset(peintre.width / 2, peintre.height / 2),
      );
    }

    for (var heure = 0; heure < 24; heure++) {
      final creneau = creneaux.where((c) => c.heure == heure).firstOrNull;
      final estCouvert = creneau != null && !creneau.estLibre;
      final estEnCours = heure == heureEnCours;
      final estChoisi = heure == heureChoisie;
      final couleur = estChoisi
          ? _bleuNuit
          : estEnCours
              ? _vert
              : estCouvert
                  ? _or
                  : sombre
                      ? const Color(0xFF1B2C47)
                      : const Color(0xFFE7EAF1);
      final couleurTexte = estChoisi || estEnCours
          ? Colors.white
          : estCouvert
              ? const Color(0xFF231A02)
              : sombre
                  ? const Color(0xFFC7D2E4)
                  : const Color(0xFF42506A);
      final pinceau = Paint()
        ..color = couleur
        ..style = PaintingStyle.stroke
        ..strokeWidth = 38 * echelle
        ..strokeCap = StrokeCap.butt;
      canvas.drawArc(
        Rect.fromCircle(center: centre, radius: 115 * echelle),
        _rad(heure * 15 - 90 + 0.8),
        _rad(15 - 1.6),
        false,
        pinceau,
      );
      final milieu = _rad((heure + 0.5) * 15 - 90);
      final position = Offset(
        centre.dx + 115 * echelle * math.cos(milieu),
        centre.dy + 115 * echelle * math.sin(milieu),
      );
      final peintre = TextPainter(
        text: TextSpan(
          text: '$heure',
          style: TextStyle(
            fontSize: 11.5 * echelle,
            fontWeight: FontWeight.w700,
            color: couleurTexte,
          ),
        ),
        textDirection: TextDirection.ltr,
      )..layout();
      peintre.paint(
        canvas,
        position - Offset(peintre.width / 2, peintre.height / 2),
      );
    }

    final degres =
        (maintenant.hour + maintenant.minute / 60 + maintenant.second / 3600) *
            15;
    final angle = _rad(degres - 90);
    final pointe = Offset(
      centre.dx + 88 * echelle * math.cos(angle),
      centre.dy + 88 * echelle * math.sin(angle),
    );
    final aiguille = Paint()
      ..color = _or
      ..style = PaintingStyle.stroke
      ..strokeWidth = 3.5 * echelle
      ..strokeCap = StrokeCap.round;
    canvas.drawLine(centre, pointe, aiguille);
    canvas.drawCircle(pointe, 5 * echelle, Paint()..color = _or);
    canvas.drawCircle(centre, 6.5 * echelle, Paint()..color = _bleuNuit);
    canvas.drawCircle(
      centre,
      6.5 * echelle,
      Paint()
        ..color = _or
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2 * echelle,
    );
  }

  @override
  bool shouldRepaint(_PeintreCadran ancien) =>
      ancien.creneaux != creneaux ||
      ancien.heureChoisie != heureChoisie ||
      ancien.maintenant != maintenant ||
      ancien.sombre != sombre;
}
