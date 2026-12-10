import 'dart:html' as html;
import 'dart:typed_data';
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';

// Visualiseur PDF intégré, web, carte 121, 10 nov. 2026 : le
// navigateur affiche le PDF dans un cadre intégré, avec ses
// propres contrôles, zoom et téléchargement. Le PDF ne quitte
// jamais l'appareil : il est servi par une adresse locale
// temporaire, libérée quand la page se ferme.
// Lot 8, diagnostic 10 déc. 2026 : sans état d'erreur propre,
// l'erreur du navigateur s'affichait dans le cadre, sans
// message de l'application. Un fichier qui ne commence pas
// par %PDF- est rejeté avant l'affichage, avec un message et
// un bouton de téléchargement. Une erreur de chargement du
// cadre donne le même état.
class PdfDocumentView extends StatefulWidget {
  const PdfDocumentView({
    super.key,
    required this.bytes,
    this.onRendered,
    this.onError,
  });

  final Uint8List bytes;

  // Appelée quand le cadre a chargé le document. Le nombre de
  // pages n'est pas connu du navigateur, 1 est rapporté.
  final void Function(int pages)? onRendered;

  final void Function(String message)? onError;

  @override
  State<PdfDocumentView> createState() => _PdfDocumentViewState();
}

class _PdfDocumentViewState extends State<PdfDocumentView> {
  late final String _viewType;
  late final String _url;
  bool _charge = false;
  String? _erreur;

  static const _messageErreur =
      'Ce document ne s’affiche pas. Téléchargez-le pour le lire.';

  bool get _estPdf {
    const entete = [0x25, 0x50, 0x44, 0x46, 0x2D]; // %PDF-
    if (widget.bytes.length < entete.length) return false;
    for (var i = 0; i < entete.length; i++) {
      if (widget.bytes[i] != entete[i]) return false;
    }
    return true;
  }

  void _signalerErreur(String message) {
    if (!mounted || _erreur != null) return;
    setState(() => _erreur = message);
    widget.onError?.call(message);
  }

  @override
  void initState() {
    super.initState();
    _viewType = 'cp-pdf-${DateTime.now().microsecondsSinceEpoch}';
    _url = html.Url.createObjectUrlFromBlob(
      html.Blob([widget.bytes], 'application/pdf'),
    );
    if (!_estPdf) {
      _erreur = _messageErreur;
      return;
    }
    final frame = html.IFrameElement()
      ..src = _url
      ..style.border = 'none'
      ..style.width = '100%'
      ..style.height = '100%';
    frame.onLoad.listen((_) {
      if (!mounted) return;
      setState(() => _charge = true);
      widget.onRendered?.call(1);
    });
    frame.onError.listen((_) => _signalerErreur(_messageErreur));
    ui_web.platformViewRegistry.registerViewFactory(
      _viewType,
      (int viewId) => frame,
    );
  }

  @override
  void dispose() {
    html.Url.revokeObjectUrl(_url);
    super.dispose();
  }

  void _telecharger() {
    html.AnchorElement(href: _url)
      ..download = 'document.pdf'
      ..click();
  }

  @override
  Widget build(BuildContext context) {
    if (_erreur != null) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.picture_as_pdf_outlined, size: 40),
              const SizedBox(height: 12),
              Text(_erreur!, textAlign: TextAlign.center),
              const SizedBox(height: 16),
              FilledButton.icon(
                onPressed: _telecharger,
                icon: const Icon(Icons.download_outlined),
                label: const Text('Télécharger le PDF'),
              ),
            ],
          ),
        ),
      );
    }
    return Stack(
      fit: StackFit.expand,
      children: [
        HtmlElementView(viewType: _viewType),
        if (!_charge) const Center(child: CircularProgressIndicator()),
      ],
    );
  }
}
