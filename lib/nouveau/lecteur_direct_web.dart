// Lecteur de direct intégré, web, 11 déc. 2026. Cadre
// intégré avec bac à sable, même patron que link_view_web.
import 'dart:html' as html;
import 'dart:ui_web' as ui_web;

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../i18n.dart';
import 'lecteur_direct_commun.dart';

class LecteurDirect extends StatefulWidget {
  const LecteurDirect({
    super.key,
    required this.urlIntegration,
    required this.urlRepli,
    required this.titre,
  });

  final String urlIntegration;
  final String urlRepli;
  final String titre;

  @override
  State<LecteurDirect> createState() => _LecteurDirectState();
}

class _LecteurDirectState extends State<LecteurDirect> {
  late final String _viewType;
  var _autorise = false;

  @override
  void initState() {
    super.initState();
    _viewType = 'cp-direct-${DateTime.now().microsecondsSinceEpoch}';
    _autorise = integrationDirectAutorisee(widget.urlIntegration);
    if (!_autorise) return;
    final frame = html.IFrameElement()
      ..src = widget.urlIntegration
      ..title = widget.titre
      ..allowFullscreen = true
      ..allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture'
      ..setAttribute(
        'sandbox',
        'allow-scripts allow-same-origin allow-forms allow-popups allow-presentation allow-fullscreen',
      )
      ..style.border = 'none'
      ..style.width = '100%'
      ..style.height = '100%';
    ui_web.platformViewRegistry
        .registerViewFactory(_viewType, (int viewId) => frame);
  }

  @override
  Widget build(BuildContext context) {
    if (!_autorise) {
      return Center(
        child: FilledButton.icon(
          onPressed: () {
            final uri = Uri.tryParse(widget.urlRepli);
            if (uri != null) launchUrl(uri);
          },
          icon: const Icon(Icons.open_in_new, size: 18),
          label: Text(tr('Ouvrir le direct')),
        ),
      );
    }
    return HtmlElementView(viewType: _viewType);
  }
}
