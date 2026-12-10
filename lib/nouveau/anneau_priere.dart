// Anneau de prière, lot design, 28 nov. 2026. Maquette
// design : un cercle de 24 heures, les heures couvertes
// visibles, la sienne en or, toucher un créneau libre pour
// le prendre. Les 24 créneaux d'une heure viennent des
// routes existantes GET, POST et DELETE /chaine-priere,
// aucune table nouvelle, aucune écriture en lecture.
import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'modeles_t9.dart';
import 'palette.dart';
import '../i18n.dart';

/// Heures couvertes sur 24, pour le centre de l'anneau.
int heuresCouvertesAnneau(List<CreneauPriere> creneaux) =>
    creneaux.where((c) => !c.estLibre).length;

/// Heure d'un point touché dans le carré de l'anneau, 0 à
/// 23, 0 h en haut, sens des aiguilles. Null hors de
/// l'anneau, pour ne jamais choisir une heure au hasard.
int? heureDepuisPosition(Offset position, Size taille) {
  final centre = Offset(taille.width / 2, taille.height / 2);
  final delta = position - centre;
  final rayon = taille.width / 2;
  final distance = delta.distance;
  if (distance < rayon * 0.70 || distance > rayon * 0.93) return null;
  final angle = math.atan2(delta.dy, delta.dx) + math.pi / 2;
  final normalise = angle < 0 ? angle + 2 * math.pi : angle;
  return ((normalise / (2 * math.pi)) * 24).floor() % 24;
}

class AnneauPriere extends StatelessWidget {
  AnneauPriere({
    super.key,
    required this.creneaux,
    required this.onChoisir,
    this.heureChoisie,
  });
  final List<CreneauPriere> creneaux;
  final ValueChanged<int> onChoisir;
  final int? heureChoisie;

  final _cleAnneau = GlobalKey();

  CreneauPriere? _creneau(int heure) =>
      creneaux.where((c) => c.heure == heure).firstOrNull;

  @override
  Widget build(BuildContext context) {
    final couverts = heuresCouvertesAnneau(creneaux);
    final sombre = CouleursTheme.estSombre(context);
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Semantics(
          label:
              '${tr('Anneau des 24 heures de la chaîne de prière,')} $couverts ${tr('heures couvertes sur 24. Toucher une heure libre pour la choisir.')}',
          child: GestureDetector(
            onTapUp: (details) {
              final boite = _cleAnneau.currentContext?.findRenderObject()
                  as RenderBox?;
              if (boite == null) return;
              final heure = heureDepuisPosition(
                boite.globalToLocal(details.globalPosition),
                boite.size,
              );
              if (heure == null) return;
              final creneau = _creneau(heure);
              if (creneau != null && creneau.estLibre) onChoisir(heure);
            },
            child: SizedBox(
              key: _cleAnneau,
              width: 238,
              height: 238,
              child: Stack(
                alignment: Alignment.center,
                children: [
                  CustomPaint(
                    size: const Size(238, 238),
                    painter: _PeintreAnneau(
                      creneaux: creneaux,
                      heureChoisie: heureChoisie,
                      sombre: sombre,
                    ),
                  ),
                  Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        '$couverts h',
                        style: const TextStyle(
                          fontFamily: 'Cinzel',
                          fontSize: 21,
                          fontWeight: FontWeight.w700,
                          color: PaletteNouvelle.or,
                        ),
                      ),
                      Text(
                        tr('couvertes sur 24 h'),
                        style: TextStyle(
                          fontSize: 11,
                          color: sombre
                              ? PaletteNouvelle.douxSombre
                              : const Color(0xFF5A6874),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: 8),
        // Lot 7, diagnostic 10 déc. 2026 : 3 légendes et 2 fois
        // 16 px, 280 px à 320 px, sans Flexible ni Wrap. Les
        // légendes passent à la ligne si besoin.
        Wrap(
          alignment: WrapAlignment.center,
          spacing: 16,
          runSpacing: 4,
          children: [
            _LegendeAnneau(
              couleur: PaletteNouvelle.or,
              texte: tr('Ton créneau'),
            ),
            _LegendeAnneau(
              couleur: PaletteNouvelle.acierCouvert,
              texte: tr('Couvert'),
            ),
            _LegendeAnneau(
              couleur: sombre
                  ? PaletteNouvelle.anneauFondSombre
                  : CouleursTheme.ligne(context),
              texte: tr('Libre'),
            ),
          ],
        ),
      ],
    );
  }
}

class _LegendeAnneau extends StatelessWidget {
  const _LegendeAnneau({required this.couleur, required this.texte});
  final Color couleur;
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 11,
          height: 11,
          decoration: BoxDecoration(
            color: couleur,
            border: Border.all(color: CouleursTheme.ligne(context)),
            borderRadius: BorderRadius.circular(3),
          ),
        ),
        const SizedBox(width: 4),
        Text(
          texte,
          style: TextStyle(
            fontSize: 12,
            color: CouleursTheme.doux(context),
          ),
        ),
      ],
    );
  }
}

/// 24 arcs d'une heure, 0 h en haut, sens des aiguilles.
/// Chaque arc porte la couleur de son état : or pour mon
/// créneau, acier pour couvert, fond de piste pour libre.
/// L'heure choisie, libre, se dessine en or foncé.
class _PeintreAnneau extends CustomPainter {
  _PeintreAnneau({
    required this.creneaux,
    required this.heureChoisie,
    required this.sombre,
  });
  final List<CreneauPriere> creneaux;
  final int? heureChoisie;
  final bool sombre;

  @override
  void paint(Canvas canvas, Size size) {
    final centre = Offset(size.width / 2, size.height / 2);
    final rayon = size.width / 2 - 22;
    const epaisseur = 15.0;
    final piste = Paint()
      ..color = sombre
          ? PaletteNouvelle.anneauFondSombre
          : const Color(0xFFDCE2E9)
      ..style = PaintingStyle.stroke
      ..strokeWidth = epaisseur;
    canvas.drawCircle(centre, rayon, piste);
    for (var heure = 0; heure < 24; heure++) {
      final creneau =
          creneaux.where((c) => c.heure == heure).firstOrNull;
      if (creneau == null) continue;
      final debut = (heure / 24) * 2 * math.pi - math.pi / 2 + 0.03;
      final fin = ((heure + 1) / 24) * 2 * math.pi - math.pi / 2 - 0.03;
      final couleur = creneau.estMien
          ? PaletteNouvelle.or
          : !creneau.estLibre
              ? PaletteNouvelle.acierCouvert
              : heureChoisie == heure
                  ? PaletteNouvelle.orFonce
                  : null;
      if (couleur == null) continue;
      final pinceau = Paint()
        ..color = couleur
        ..style = PaintingStyle.stroke
        ..strokeWidth = epaisseur
        ..strokeCap = StrokeCap.butt;
      canvas.drawArc(
        Rect.fromCircle(center: centre, radius: rayon),
        debut,
        fin - debut,
        false,
        pinceau,
      );
    }
    final styleEtiquette = TextStyle(
      fontSize: 10,
      color: sombre
          ? PaletteNouvelle.douxSombre
          : const Color(0xFF5A6874),
    );
    for (final (angle, texte) in [
      (-math.pi / 2, tr('0 h')),
      (0.0, tr('6 h')),
      (math.pi / 2, tr('12 h')),
      (math.pi, tr('18 h')),
    ]) {
      final peintre = TextPainter(
        text: TextSpan(text: texte, style: styleEtiquette),
        textDirection: TextDirection.ltr,
      )..layout();
      final position = Offset(
        centre.dx + (rayon + 13) * math.cos(angle) - peintre.width / 2,
        centre.dy + (rayon + 13) * math.sin(angle) - peintre.height / 2,
      );
      peintre.paint(canvas, position);
    }
  }

  @override
  bool shouldRepaint(_PeintreAnneau ancien) =>
      ancien.creneaux != creneaux ||
      ancien.heureChoisie != heureChoisie ||
      ancien.sombre != sombre;
}
