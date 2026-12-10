import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_pdfview/flutter_pdfview.dart';
import 'package:share_plus/share_plus.dart';

import 'responsive.dart';

// Visualiseur PDF intégré, téléphone, carte 121, 10 nov. 2026 :
// le PDF s'affiche dans l'application, en largeur d'écran, avec
// défilement et zoom. Un indicateur de chargement couvre la vue
// native tant qu'elle n'a pas rendu la première page. Sur
// Windows, pas de visualiseur natif : la page appelante propose
// le téléchargement à la place, ce widget ne sert pas.
// Lot 8, diagnostic 10 déc. 2026 : sans état d'erreur propre,
// l'indicateur de chargement restait affiché si la première
// page ne rendait jamais. Une erreur de rendu affiche
// maintenant un message, avec un bouton de téléchargement
// par partage et un bouton pour réessayer.
class PdfDocumentView extends StatefulWidget {
  const PdfDocumentView({
    super.key,
    required this.bytes,
    this.onRendered,
    this.onError,
  });

  final Uint8List bytes;

  // Appelée avec le nombre de pages quand la première page est
  // rendue. Jamais appelée sur Windows, sans visualiseur.
  final void Function(int pages)? onRendered;

  // Appelée avec le message d'erreur quand le PDF ne s'affiche
  // pas, pour que la page appelante propose le téléchargement.
  final void Function(String message)? onError;

  @override
  State<PdfDocumentView> createState() => _PdfDocumentViewState();
}

class _PdfDocumentViewState extends State<PdfDocumentView> {
  bool _rendu = false;
  String? _erreur;
  var _essai = 0;

  static const _messageErreur =
      'Ce document ne s’affiche pas. Téléchargez-le pour le lire.';

  void _signalerErreur(String message) {
    if (!mounted || _rendu) return;
    setState(() => _erreur = message);
    widget.onError?.call(message);
  }

  Future<void> _telecharger() async {
    await SharePlus.instance.share(
      ShareParams(
        files: [
          XFile.fromData(
            widget.bytes,
            name: 'document.pdf',
            mimeType: 'application/pdf',
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (isWindowsDesktop) {
      return const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: Text(
            'Le visualiseur PDF n’est pas disponible sur cet appareil.',
            textAlign: TextAlign.center,
          ),
        ),
      );
    }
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
              const SizedBox(height: 8),
              TextButton(
                onPressed: () => setState(() {
                  _erreur = null;
                  _essai++;
                }),
                child: const Text('Réessayer'),
              ),
            ],
          ),
        ),
      );
    }
    return Stack(
      fit: StackFit.expand,
      children: [
        PDFView(
          key: ValueKey(_essai),
          pdfData: widget.bytes,
          fitPolicy: FitPolicy.WIDTH,
          enableSwipe: true,
          onRender: (pages) {
            if (!mounted) return;
            setState(() => _rendu = true);
            widget.onRendered?.call(pages ?? 1);
          },
          onError: (e) => _signalerErreur(_messageErreur),
          onPageError: (page, e) =>
              _signalerErreur('Page ${page ?? 1} : $_messageErreur'),
        ),
        if (!_rendu)
          const Center(child: CircularProgressIndicator()),
      ],
    );
  }
}
