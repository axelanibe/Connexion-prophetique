// Partage du verset en carte image, tranche T20.
// Comme l'ancienne version : la carte visuelle du verset
// est capturée en PNG et partagée, en plus du partage en
// texte. Le texte du verset vient de la Bible, jamais
// recopié en dur ; la version est Louis Segond 1910, comme
// la Bible de l'application.
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:share_plus/share_plus.dart';
import 'package:url_launcher/url_launcher.dart';

import 'page_accueil.dart' show VersetPriere;
import 'palette.dart';
import '../i18n.dart';

/// Partage de la carte image du verset, en un toucher :
/// la carte visuelle est capturée en PNG et partagée avec
/// son texte et sa référence. Vrai si le partage s'est
/// ouvert, faux sinon. Réutilisé par la carte plein écran
/// et par le dialogue de partage, même capture, même texte.
Future<bool> partagerImageVersetCapturee(
  BuildContext context,
  VersetPriere verset,
  GlobalKey cleFrontiere,
) async {
  final frontiere =
      cleFrontiere.currentContext?.findRenderObject() as RenderRepaintBoundary?;
  if (frontiere == null) return false;
  try {
    final image = await frontiere.toImage(pixelRatio: 3);
    final octets = await image.toByteData(format: ui.ImageByteFormat.png);
    final png = octets?.buffer.asUint8List();
    if (png == null || png.isEmpty) return false;
    await SharePlus.instance.share(
      ShareParams(
        files: [
          XFile.fromData(png, name: 'verset.png', mimeType: 'image/png'),
        ],
        text: '${verset.reference} (LSG 1910) — CONNEXION PROPHETIQUE',
      ),
    );
    return true;
  } catch (_) {
    return false;
  }
}

/// Texte WhatsApp du verset, texte exact et référence,
/// rien d'ajouté. Pure, testable sans ouvrir WhatsApp.
String texteWhatsAppVerset(VersetPriere verset) =>
    '${verset.texte}\n${verset.reference}';

/// Lien WhatsApp du verset, encodé. Pure, testable.
Uri uriWhatsAppVerset(VersetPriere verset) => Uri.parse(
      'https://wa.me/?text=${Uri.encodeComponent(texteWhatsAppVerset(verset))}',
    );

/// Partage direct sur WhatsApp, verset exact affiché.
/// Vrai si WhatsApp s'est ouvert, faux sinon. Aucun
/// numéro, le membre choisit le destinataire.
Future<bool> partagerVersetWhatsApp(VersetPriere verset) async {
  try {
    return await launchUrl(
      uriWhatsAppVerset(verset),
      mode: LaunchMode.externalApplication,
    );
  } catch (_) {
    return false;
  }
}

/// Aperçu du verset en image, avec partage et téléchargement.
/// Le contexte doit rester celui de l'écran qui appelle, pour
/// que la feuille de partage et les messages s'affichent au
/// bon endroit.
Future<void> partagerVerset(BuildContext context, VersetPriere verset) {
  return showDialog<void>(
    context: context,
    builder: (context) => _DialoguePartageVerset(verset: verset),
  );
}

class _DialoguePartageVerset extends StatefulWidget {
  const _DialoguePartageVerset({required this.verset});
  final VersetPriere verset;

  @override
  State<_DialoguePartageVerset> createState() => _DialoguePartageVersetState();
}

class _DialoguePartageVersetState extends State<_DialoguePartageVerset> {
  final _cleFrontiere = GlobalKey();
  var _occupe = false;

  void _dire(String texte) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(texte)),
    );
  }

  Future<void> _partagerImage() async {
    if (_occupe) return;
    setState(() => _occupe = true);
    try {
      final ok = await partagerImageVersetCapturee(
        context,
        widget.verset,
        _cleFrontiere,
      );
      if (!ok && mounted)
        _dire(tr('Impossible de partager l’image du verset.'));
    } finally {
      if (mounted) setState(() => _occupe = false);
    }
  }

  Future<void> _partagerTexte() async {
    await SharePlus.instance.share(
      ShareParams(
        text: '${widget.verset.texte}\n${widget.verset.reference}',
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final verset = widget.verset;
    return AlertDialog(
      contentPadding: const EdgeInsets.all(16),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          RepaintBoundary(
            key: _cleFrontiere,
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: PaletteNouvelle.surSombre, width: 1.5),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('PRIÈRE DU JOUR'),
                    style: TextStyle(
                      color: PaletteNouvelle.surSombre,
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    verset.texte,
                    style: const TextStyle(
                      fontFamily: 'Public Sans',
                      fontFamilyFallback: ['Georgia', 'serif'],
                      fontStyle: FontStyle.italic,
                      color: Colors.white,
                      fontSize: 17,
                      height: 1.4,
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    verset.reference,
                    style: const TextStyle(
                      color: PaletteNouvelle.surSombre,
                      fontSize: 13,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'CONNEXION PROPHÉTIQUE',
                    style: TextStyle(
                      fontFamily: 'Cinzel',
                      color: PaletteNouvelle.surSombre,
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      letterSpacing: 1,
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            child: FilledButton.icon(
              onPressed: _occupe ? null : _partagerImage,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.bleuNuit,
              ),
              icon: const Icon(Icons.share_outlined, size: 18),
              label: Text(tr('Partager l’image')),
            ),
          ),
          const SizedBox(height: 8),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton.icon(
              onPressed: _occupe ? null : _partagerTexte,
              icon: const Icon(Icons.text_fields_outlined, size: 18),
              label: Text(tr('Partager le texte')),
            ),
          ),
        ],
      ),
    );
  }
}
