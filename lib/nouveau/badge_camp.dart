// Badge de camp, maquette validée le 6 déc. 2026.
// Porte-badge vertical, fond blanc dominant, bleu nuit et or,
// une seule face à la fois, retournement au toucher et au
// bouton, téléchargement PNG des deux faces. Le badge vit
// dans l'onglet Camps, jamais dans la Galerie : il s'affiche
// dans le détail du camp quand le paiement est complet, et
// seulement là. Contenu : nom, photo si renseignée, matricule
// et QR d'accès. Ni contact, ni groupe sanguin, jamais dans
// le QR, jamais dans les journaux. Le QR encode l'adresse de
// vérification, comme celui de la carte de membre.
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../app_models.dart' show Member, memberPhotoProvider;
import '../gallery_save.dart';
import '../i18n.dart';
import '../telechargement_image.dart';
import 'avatar_membre.dart' show initialesDe;
import 'modeles_t9.dart';
import 'page_carte.dart' show adresseVerificationCarte;
import 'palette.dart';

/// Matricule tiré d'un QR scanné : l'adresse de vérification
/// donne son dernier segment, un matricule ou un code de pass
/// passe tel quel. Le scanner envoie un matricule au serveur,
/// jamais une adresse.
String matriculeDepuisQr(String code) {
  final brut = code.trim();
  if (brut.isEmpty) return brut;
  final segment = brut.split('/').last.trim();
  if (brut.contains('/verify/') && segment.isNotEmpty) return segment;
  return brut;
}

/// Initiales du titulaire, ou CP sans nom.
String _initiales(String nom) => initialesDe(nom);

/// Mois en toutes lettres, dans la langue de l'application.
String _mois(int mois) => [
      tr('janvier'),
      tr('février'),
      tr('mars'),
      tr('avril'),
      tr('mai'),
      tr('juin'),
      tr('juillet'),
      tr('août'),
      tr('septembre'),
      tr('octobre'),
      tr('novembre'),
      tr('décembre'),
    ][mois - 1];

String _dateLongue(DateTime d) => '${d.day} ${_mois(d.month)} ${d.year}';

/// Plage du camp, maquette : « 22 au 28 août 2027 » quand les
/// deux dates sont dans le même mois, les deux dates sinon,
/// la seule date connue sinon, rien quand aucune date n'est
/// connue.
String plageDatesBadge(InscriptionBadge inscription) {
  final debut = inscription.dateDebut;
  final fin = inscription.dateFin;
  if (debut == null && fin == null) return '';
  if (debut != null && fin != null && fin != debut) {
    if (debut.year == fin.year && debut.month == fin.month) {
      return '${debut.day} au ${fin.day} ${_mois(fin.month)} ${fin.year}';
    }
    return '${_dateLongue(debut)} – ${_dateLongue(fin)}';
  }
  return _dateLongue(debut ?? fin!);
}

/// Établissement du titulaire, ou rien quand il est inconnu.
String? _etablissement(InscriptionBadge inscription, Member? membre) {
  final etab = (membre?.etab ?? '').trim();
  if (etab.isNotEmpty) return etab;
  final structure = inscription.structureAppartenance.trim();
  if (structure.isNotEmpty) return structure;
  return null;
}

/// Matricule du titulaire, ou les points quand il est inconnu :
/// rien n'est jamais inventé.
String _matriculeBadge(InscriptionBadge inscription, Member? membre) {
  final matricule = (membre?.matricule ?? '').trim();
  if (matricule.isNotEmpty) return matricule;
  final badgeId = inscription.badgeId.trim();
  if (badgeId.isNotEmpty) return badgeId;
  return '...';
}

/// Micro trame en points de la maquette : deux grilles
/// décalées, bleu nuit très clair et or très clair.
class _MotifPoints extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final bleu = Paint()..color = const Color(0x140B152B);
    final or = Paint()..color = const Color(0x24D4A72C);
    const pas = 22.0;
    for (var y = 0.0; y < size.height; y += pas) {
      for (var x = 0.0; x < size.width; x += pas) {
        canvas.drawCircle(Offset(x, y), 1, bleu);
        canvas.drawCircle(Offset(x + 11, y + 11), 1, or);
      }
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Ligne en pointillés du visa, sur le verso.
class _LignePointillee extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final peinture = Paint()
      ..color = const Color(0xFFB9C4D4)
      ..strokeWidth = 1.5;
    const pas = 6.0;
    for (var x = 0.0; x < size.width; x += pas) {
      canvas.drawLine(Offset(x, 0), Offset(x + 3, 0), peinture);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Coque d'une face du badge : fond blanc, micro trame,
/// bordure claire, coins arrondis, ombre douce.
class _FaceBadge extends StatelessWidget {
  const _FaceBadge({required this.enfant});
  final Widget enfant;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(22),
        border: Border.all(color: const Color(0xFFC9D2DE)),
        boxShadow: const [
          BoxShadow(
            color: Color(0x330B152B),
            blurRadius: 14,
            offset: Offset(0, 7),
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Stack(
        fit: StackFit.expand,
        children: [
          CustomPaint(painter: _MotifPoints()),
          enfant,
        ],
      ),
    );
  }
}

/// Fente du porte-badge, en haut de chaque face.
Widget _fente() {
  return Container(
    width: 54,
    height: 11,
    margin: const EdgeInsets.only(top: 10),
    decoration: BoxDecoration(
      color: const Color(0xFFE3E8F0),
      borderRadius: BorderRadius.circular(999),
      border: Border.all(color: const Color(0xFFB9C4D4)),
    ),
  );
}

/// Monogramme CP, rond bleu nuit à bordure or.
Widget _monogrammeCp(double taille, double police) {
  return Container(
    width: taille,
    height: taille,
    decoration: BoxDecoration(
      shape: BoxShape.circle,
      color: PaletteNouvelle.carteBleuNuit,
      border: Border.all(color: PaletteNouvelle.carteOr, width: 1.5),
    ),
    alignment: Alignment.center,
    child: Text(
      'CP',
      style: TextStyle(
        color: PaletteNouvelle.carteOr,
        fontSize: police,
        fontWeight: FontWeight.w900,
        letterSpacing: 0.5,
      ),
    ),
  );
}

/// Recto du badge, maquette : marque, bandeau du camp, photo,
/// nom, établissement, matricule en bas.
class BadgeCampRecto extends StatelessWidget {
  const BadgeCampRecto({
    super.key,
    required this.inscription,
    required this.membre,
  });
  final InscriptionBadge inscription;
  final Member? membre;

  @override
  Widget build(BuildContext context) {
    final dates = plageDatesBadge(inscription);
    final lieu = inscription.lieu.trim();
    final etablissement = _etablissement(inscription, membre);
    final nom = (membre?.name ?? '').trim();
    final photo = membre == null ? null : memberPhotoProvider(membre!);
    final sousTitre = [
      if (dates.isNotEmpty) dates,
      if (lieu.isNotEmpty) lieu,
    ].join(' · ');
    return _FaceBadge(
      enfant: Padding(
        padding: const EdgeInsets.fromLTRB(18, 0, 18, 14),
        child: Column(
          children: [
            _fente(),
            const SizedBox(height: 10),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _monogrammeCp(42, 17),
                const SizedBox(width: 10),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'CONNEXION',
                      style: TextStyle(
                        color: PaletteNouvelle.carteBleuNuit,
                        fontSize: 13,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.5,
                      ),
                    ),
                    Text(
                      'PROPHÉTIQUE',
                      style: TextStyle(
                        color: PaletteNouvelle.carteOrFonce,
                        fontSize: 13,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.5,
                      ),
                    ),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 10),
            ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: Container(
                width: double.infinity,
                padding: const EdgeInsets.fromLTRB(10, 8, 10, 7),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.9),
                  border: const Border(
                    top: BorderSide(color: PaletteNouvelle.carteOr, width: 2),
                    left: BorderSide(color: Color(0xFFE7CF7A)),
                    right: BorderSide(color: Color(0xFFE7CF7A)),
                    bottom:
                        BorderSide(color: PaletteNouvelle.carteBleuNuit, width: 2),
                  ),
                ),
                child: Column(
                  children: [
                    Text(
                      inscription.nom.toUpperCase(),
                      textAlign: TextAlign.center,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: PaletteNouvelle.carteBleuNuit,
                        fontSize: 13,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1,
                      ),
                    ),
                    if (sousTitre.isNotEmpty) ...[
                      const SizedBox(height: 3),
                      Text(
                        sousTitre,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          color: PaletteNouvelle.carteOrFonce,
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            Container(
              width: 115,
              height: 115,
              padding: const EdgeInsets.all(5),
              decoration: BoxDecoration(
                color: Colors.white,
                border: Border.all(color: PaletteNouvelle.carteOr, width: 2),
                borderRadius: BorderRadius.circular(18),
              ),
              clipBehavior: Clip.antiAlias,
              child: photo == null
                  ? Container(
                      decoration: BoxDecoration(
                        color: PaletteNouvelle.carteBleuNuit,
                        borderRadius: BorderRadius.circular(13),
                      ),
                      alignment: Alignment.center,
                      child: Text(
                        _initiales(nom),
                        style: const TextStyle(
                          color: PaletteNouvelle.carteOr,
                          fontSize: 34,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                    )
                  : ClipRRect(
                      borderRadius: BorderRadius.circular(13),
                      child: Image(
                        image: photo,
                        fit: BoxFit.cover,
                        filterQuality: FilterQuality.high,
                        errorBuilder: (_, __, ___) => Container(
                          color: PaletteNouvelle.carteBleuNuit,
                          alignment: Alignment.center,
                          child: Text(
                            _initiales(nom),
                            style: const TextStyle(
                              color: PaletteNouvelle.carteOr,
                              fontSize: 34,
                              fontWeight: FontWeight.w900,
                            ),
                          ),
                        ),
                      ),
                    ),
            ),
            const SizedBox(height: 12),
            if (nom.isNotEmpty)
              Text(
                nom,
                textAlign: TextAlign.center,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: PaletteNouvelle.carteBleuNuit,
                  fontSize: 17,
                  fontWeight: FontWeight.w900,
                ),
              ),
            if (etablissement != null) ...[
              const SizedBox(height: 3),
              Text(
                etablissement,
                textAlign: TextAlign.center,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: PaletteNouvelle.carteOrFonce,
                  fontSize: 12.5,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
            const Spacer(),
            Container(
              padding:
                  const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: const Color(0xFFEEF1F6),
                border: Border.all(color: const Color(0xFFD9DEE8)),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    tr('Matricule').toUpperCase(),
                    style: const TextStyle(
                      color: Color(0xFF54626F),
                      fontSize: 10,
                      fontWeight: FontWeight.w800,
                      letterSpacing: 2,
                    ),
                  ),
                  Flexible(
                    child: Text(
                      _matriculeBadge(inscription, membre),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: const TextStyle(
                        color: PaletteNouvelle.carteBleuNuit,
                        fontSize: 13,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.5,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Verso du badge, maquette : marque, dates, QR du pass,
/// visa Direction, pied de page. Ni contact, ni groupe
/// sanguin, ni programme : ces données ne sont pas connues.
class BadgeCampVerso extends StatelessWidget {
  const BadgeCampVerso({
    super.key,
    required this.inscription,
    required this.membre,
  });
  final InscriptionBadge inscription;
  final Member? membre;

  @override
  Widget build(BuildContext context) {
    final dates = plageDatesBadge(inscription);
    final lieu = inscription.lieu.trim();
    final ligneDates = [
      if (dates.isNotEmpty) dates,
      if (lieu.isNotEmpty) lieu,
    ].join(' · ');
    final matricule = _matriculeBadge(inscription, membre);
    final adresse = matricule == '...'
        ? ''
        : adresseVerificationCarte(matricule);
    return _FaceBadge(
      enfant: Padding(
        padding: const EdgeInsets.fromLTRB(18, 0, 18, 14),
        child: Column(
          children: [
            _fente(),
            const SizedBox(height: 10),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                _monogrammeCp(24, 10),
                const SizedBox(width: 8),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'CONNEXION',
                      style: TextStyle(
                        color: PaletteNouvelle.carteBleuNuit,
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.2,
                      ),
                    ),
                    Text(
                      'PROPHÉTIQUE',
                      style: TextStyle(
                        color: PaletteNouvelle.carteOrFonce,
                        fontSize: 11,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 1.2,
                      ),
                    ),
                  ],
                ),
              ],
            ),
            if (ligneDates.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(
                ligneDates.toUpperCase(),
                textAlign: TextAlign.center,
                style: const TextStyle(
                  color: Color(0xFF5B6B82),
                  fontSize: 10.5,
                  fontWeight: FontWeight.w700,
                  letterSpacing: 1,
                ),
              ),
            ],
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(11),
              decoration: BoxDecoration(
                color: Colors.white,
                border: Border.all(color: const Color(0xFFD9DEE8)),
                borderRadius: BorderRadius.circular(16),
              ),
              child: adresse.isEmpty
                  ? const SizedBox(
                      width: 128,
                      height: 128,
                      child: Center(child: Text('...')),
                    )
                  : QrImageView(
                      data: adresse,
                      version: QrVersions.auto,
                      size: 128,
                      backgroundColor: Colors.white,
                      semanticsLabel: adresse,
                    ),
            ),
            const SizedBox(height: 8),
            Text(
              tr('Pass d’accès au camp').toUpperCase(),
              textAlign: TextAlign.center,
              style: const TextStyle(
                color: PaletteNouvelle.carteBleuNuit,
                fontSize: 10,
                fontWeight: FontWeight.w800,
                letterSpacing: 2,
              ),
            ),
            if (adresse.isNotEmpty) ...[
              const SizedBox(height: 3),
              Text(
                adresse,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  color: Color(0xFF5B6B82),
                  fontSize: 10,
                ),
              ),
            ],
            const SizedBox(height: 12),
            Container(
              width: double.infinity,
              padding:
                  const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
              decoration: BoxDecoration(
                color: Colors.white,
                border: Border.all(color: const Color(0xFFD9DEE8)),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Visa Direction').toUpperCase(),
                    style: const TextStyle(
                      color: PaletteNouvelle.carteOrFonce,
                      fontSize: 10,
                      fontWeight: FontWeight.w800,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    width: double.infinity,
                    height: 2,
                    child: CustomPaint(painter: _LignePointillee()),
                  ),
                  const SizedBox(height: 5),
                  Text(
                    tr('Signature fournie par la structure.'),
                    style: const TextStyle(
                      color: Color(0xFF54626F),
                      fontSize: 10,
                    ),
                  ),
                ],
              ),
            ),
            const Spacer(),
            Text.rich(
              TextSpan(
                style: const TextStyle(
                  color: Color(0xFF54626F),
                  fontSize: 10,
                  height: 1.5,
                ),
                children: [
                  TextSpan(text: '${tr('Ce badge atteste l’inscription au')} '),
                  TextSpan(
                    text: inscription.nom,
                    style: const TextStyle(
                      color: Color(0xFF33445E),
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  TextSpan(
                    text:
                        '. ${tr('Port obligatoire sur le site du camp. En cas de perte, prévenir le protocole.')}',
                  ),
                ],
              ),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}

/// Exporte le badge recto et verso en un seul PNG, comme la
/// maquette : les deux faces côte à côte. Les faces sont
/// rendues hors écran dans un Overlay, puis capturées.
/// Renvoie les octets PNG, ou null quand la capture échoue.
Future<Uint8List?> exporterBadgeCampPng(
  BuildContext context, {
  required InscriptionBadge inscription,
  required Member? membre,
}) async {
  final cle = GlobalKey();
  final entree = OverlayEntry(
    builder: (_) => Positioned(
      left: -10000,
      top: 0,
      child: RepaintBoundary(
        key: cle,
        child: Material(
          color: Colors.transparent,
          child: Row(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(
                width: 340,
                child: AspectRatio(
                  aspectRatio: 86 / 138,
                  child: BadgeCampRecto(
                    inscription: inscription,
                    membre: membre,
                  ),
                ),
              ),
              const SizedBox(width: 24),
              SizedBox(
                width: 340,
                child: AspectRatio(
                  aspectRatio: 86 / 138,
                  child: BadgeCampVerso(
                    inscription: inscription,
                    membre: membre,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
  Overlay.of(context, rootOverlay: true).insert(entree);
  try {
    await Future<void>.delayed(const Duration(milliseconds: 200));
    await WidgetsBinding.instance.endOfFrame;
    final limite =
        cle.currentContext?.findRenderObject() as RenderRepaintBoundary?;
    final image = await limite?.toImage(pixelRatio: 2);
    final octets = await image?.toByteData(format: ui.ImageByteFormat.png);
    return octets?.buffer.asUint8List();
  } catch (_) {
    return null;
  } finally {
    entree.remove();
  }
}

/// Badge de camp du membre, une seule face à la fois.
/// Toucher le badge ou le bouton le retourne. Le bouton
/// Télécharger enregistre le recto et le verso en un seul PNG.
class BadgeCamp extends StatefulWidget {
  const BadgeCamp({
    super.key,
    required this.inscription,
    required this.membre,
  });
  final InscriptionBadge inscription;
  final Member? membre;

  @override
  State<BadgeCamp> createState() => _BadgeCampState();
}

class _BadgeCampState extends State<BadgeCamp> {
  var _verso = false;
  var _enCours = false;

  Future<void> _telecharger() async {
    if (_enCours) return;
    setState(() => _enCours = true);
    try {
      final png = await exporterBadgeCampPng(
        context,
        inscription: widget.inscription,
        membre: widget.membre,
      );
      if (png == null || png.isEmpty) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(tr('Impossible de télécharger le badge.')),
            ),
          );
        }
        return;
      }
      final matricule = _matriculeBadge(widget.inscription, widget.membre);
      final base = 'badge-camp-${matricule.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]+'), '-')}';
      if (await saveToGallery(png, base)) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(
              content: Text(tr('Badge enregistré dans la galerie.')),
            ),
          );
        }
      } else {
        await telechargerImage(png, '$base.png', 'image/png');
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Badge téléchargé.'))),
          );
        }
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(tr('Impossible de télécharger le badge.'))),
        );
      }
    } finally {
      if (mounted) setState(() => _enCours = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 340),
            child: AspectRatio(
              aspectRatio: 86 / 138,
              child: GestureDetector(
                onTap: () => setState(() => _verso = !_verso),
                child: AnimatedSwitcher(
                  duration: const Duration(milliseconds: 350),
                  transitionBuilder: (enfant, animation) {
                    final glissement = Tween<Offset>(
                      begin: const Offset(0, 0.02),
                      end: Offset.zero,
                    ).animate(animation);
                    return FadeTransition(
                      opacity: animation,
                      child: SlideTransition(
                        position: glissement,
                        child: enfant,
                      ),
                    );
                  },
                  child: _verso
                      ? BadgeCampVerso(
                          key: const ValueKey('verso'),
                          inscription: widget.inscription,
                          membre: widget.membre,
                        )
                      : BadgeCampRecto(
                          key: const ValueKey('recto'),
                          inscription: widget.inscription,
                          membre: widget.membre,
                        ),
                ),
              ),
            ),
          ),
        ),
        const SizedBox(height: 8),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              _verso ? tr('Verso') : tr('Recto'),
              style: TextStyle(
                color: CouleursTheme.doux(context),
                fontSize: 11,
                fontWeight: FontWeight.w800,
                letterSpacing: 2,
              ),
            ),
            const SizedBox(width: 12),
            TextButton(
              onPressed: () => setState(() => _verso = !_verso),
              child: Text(
                _verso ? tr('Voir le recto') : tr('Voir le verso'),
              ),
            ),
          ],
        ),
        Text(
          tr('Touchez le badge pour le retourner.'),
          textAlign: TextAlign.center,
          style: TextStyle(
            color: CouleursTheme.doux(context),
            fontSize: 12,
          ),
        ),
        const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton.icon(
            style: FilledButton.styleFrom(
              backgroundColor: CouleursTheme.estSombre(context)
                  ? PaletteNouvelle.carteOr
                  : PaletteNouvelle.carteBleuNuit,
              foregroundColor: CouleursTheme.estSombre(context)
                  ? PaletteNouvelle.carteBleuNuit
                  : Colors.white,
            ),
            onPressed: _enCours ? null : _telecharger,
            icon: const Icon(Icons.download_outlined),
            label: Text(tr('Télécharger')),
          ),
        ),
      ],
    );
  }
}
