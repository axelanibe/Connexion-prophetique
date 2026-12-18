import 'dart:async';

import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'link_embed.dart';
import 'responsive.dart';
import 'i18n.dart';
import 'nouveau/smart.dart' show RetourEcrit;
// Bleu nuit de la charte, sans import de main.dart pour eviter un cycle.

/// Lecture d'un lien dans l'application, sur telephone : la video
/// ou la page s'affiche ici, avec la fleche retour vers l'onglet.
/// Le lecteur audio de l'application continue pour les fichiers audio.
/// Sur Windows, pas de vue web interne : le lien d'origine s'ouvre
/// dans le navigateur externe, 30 oct. 2026.
class LinkViewPage extends StatefulWidget {
  const LinkViewPage({super.key, required this.title, required this.url});
  final String title;
  final String url;

  @override
  State<LinkViewPage> createState() => _LinkViewPageState();
}

class _LinkViewPageState extends State<LinkViewPage> {
  WebViewController? _controller;
  bool _openFailed = false;

  @override
  void initState() {
    super.initState();
    if (isWindowsDesktop) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _openExternally());
      return;
    }
    final cible = embedUrl(widget.url);
    // MO-7, 22 nov. 2026 : liste blanche d'hôtes. Un lien hors
    // liste ne s'ouvre jamais dans la WebView, il part vers le
    // navigateur externe, pour qu'une page compromise côté
    // serveur ne s'affiche pas dans l'application.
    if (!hoteWebViewAutorise(cible)) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _openExternally());
      return;
    }
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setBackgroundColor(const Color(0xFF084FAE))
      ..setNavigationDelegate(
        NavigationDelegate(
          onNavigationRequest: (requete) {
            if (hoteWebViewAutorise(requete.url)) {
              return NavigationDecision.navigate;
            }
            unawaited(
              launchUrl(
                Uri.parse(requete.url),
                mode: LaunchMode.externalApplication,
              ),
            );
            return NavigationDecision.prevent;
          },
        ),
      )
      ..loadRequest(Uri.parse(cible));
  }

  Future<void> _openExternally() async {
    final ok = await launchUrl(
      Uri.parse(widget.url),
      mode: LaunchMode.externalApplication,
    );
    if (!mounted) return;
    if (ok) {
      Navigator.of(context).maybePop();
    } else {
      setState(() => _openFailed = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        backgroundColor: const Color(0xFF084FAE),
        foregroundColor: Colors.white,
        title: Text(widget.title, maxLines: 1, overflow: TextOverflow.ellipsis),
      ),
      body: isWindowsDesktop || _controller == null
          ? Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Text(
                      'Ce lien s’ouvre dans votre navigateur.',
                      textAlign: TextAlign.center,
                    ),
                    const SizedBox(height: 16),
                    if (_openFailed) ...[
                      Text(
                        tr('L’ouverture a échoué. Réessayez.'),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 16),
                    ],
                    FilledButton(
                      onPressed: _openExternally,
                      child: Text(tr('Ouvrir dans le navigateur')),
                    ),
                  ],
                ),
              ),
            )
          : WebViewWidget(controller: _controller!),
    );
  }
}
