// Lecteur de direct intégré, téléphone, 11 déc. 2026. Vue
// web intégrée, même patron que link_view_mobile. Sur
// Windows, pas de vue web interne, repli ouvrir.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';

import '../i18n.dart';
import '../responsive.dart';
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
  WebViewController? _controller;

  @override
  void initState() {
    super.initState();
    if (isWindowsDesktop) return;
    if (!integrationDirectAutorisee(widget.urlIntegration)) return;
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF0B152B))
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (requete) {
            if (integrationDirectAutorisee(requete.url)) {
              return NavigationDecision.navigate;
            }
            final uri = Uri.tryParse(requete.url);
            if (uri != null) {
              unawaited(
                launchUrl(uri, mode: LaunchMode.externalApplication),
              );
            }
            return NavigationDecision.prevent;
          },
        ),
      )
      ..loadRequest(Uri.parse(widget.urlIntegration));
  }

  @override
  Widget build(BuildContext context) {
    final controller = _controller;
    if (controller == null) {
      return Center(
        child: FilledButton.icon(
          onPressed: () {
            final uri = Uri.tryParse(widget.urlRepli);
            if (uri != null) {
              launchUrl(uri, mode: LaunchMode.externalApplication);
            }
          },
          icon: const Icon(Icons.open_in_new, size: 18),
          label: Text(tr('Ouvrir le direct')),
        ),
      );
    }
    return WebViewWidget(controller: controller);
  }
}
