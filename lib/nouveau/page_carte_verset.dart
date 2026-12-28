// Carte image du verset, lot design, 28 nov. 2026.
// Maquette design : la Prière du jour en belle carte plein
// écran, verset en Cinzel sur fond bleu nuit, référence en
// or, partage en un toucher. Le partage réutilise la
// capture PNG de la tranche T20, rien n'est réinventé.
// Le texte du verset vient de la Bible, jamais recopié
// en dur. Sans image de fond : aucune image d'aube n'est
// livrée dans l'application, le dégradé bleu nuit de la
// maquette porte le verset, comme la carte de partage T20.
import 'package:flutter/material.dart';

import 'page_accueil.dart' show VersetPriere;
import 'palette.dart';
import 'partage_verset.dart';
import '../i18n.dart';

class PageCarteVerset extends StatefulWidget {
  const PageCarteVerset(
      {super.key, required this.verset, this.onPartagerStory});
  final VersetPriere verset;

  /// Partage en story, création préremplie avec le verset
  /// exact. Null, bouton story absent.
  final VoidCallback? onPartagerStory;

  @override
  State<PageCarteVerset> createState() => _PageCarteVersetState();
}

class _PageCarteVersetState extends State<PageCarteVerset> {
  final _cleFrontiere = GlobalKey();
  var _occupe = false;

  Future<void> _partagerWhatsApp() async {
    final ok = await partagerVersetWhatsApp(widget.verset);
    if (!ok && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('WhatsApp indisponible sur cet appareil.'))),
      );
    }
  }

  Future<void> _partager() async {
    if (_occupe) return;
    setState(() => _occupe = true);
    final ok = await partagerImageVersetCapturee(
      context,
      widget.verset,
      _cleFrontiere,
    );
    if (!mounted) return;
    setState(() => _occupe = false);
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
            content: Text(tr('Impossible de partager l’image du verset.'))),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final verset = widget.verset;
    return Scaffold(
      backgroundColor: PaletteNouvelle.bleuNuit,
      body: SafeArea(
        child: Container(
          width: double.infinity,
          height: double.infinity,
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
              colors: [
                Color(0xFF0B152B),
                Color(0xFF16283F),
                Color(0xFF0B152B),
              ],
            ),
          ),
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 8, 24, 20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton(
                    onPressed: () => Navigator.pop(context),
                    style: TextButton.styleFrom(
                      backgroundColor: Colors.black.withValues(alpha: 0.35),
                      foregroundColor: const Color(0xFFFFF9EA),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 14,
                        vertical: 8,
                      ),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(999),
                      ),
                    ),
                    child: Text(tr('Retour')),
                  ),
                ),
                Expanded(
                  child: RepaintBoundary(
                    key: _cleFrontiere,
                    child: Container(
                      width: double.infinity,
                      decoration: const BoxDecoration(
                        gradient: LinearGradient(
                          begin: Alignment.topCenter,
                          end: Alignment.bottomCenter,
                          colors: [
                            Color(0xFF0B152B),
                            Color(0xFF16283F),
                            Color(0xFF0B152B),
                          ],
                        ),
                      ),
                      padding: const EdgeInsets.fromLTRB(4, 0, 4, 0),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const SizedBox(height: 12),
                          Text(
                            tr('PRIÈRE DU JOUR'),
                            style: TextStyle(
                              color: PaletteNouvelle.surSombre,
                              fontSize: 12,
                              fontWeight: FontWeight.w800,
                              letterSpacing: 2,
                            ),
                          ),
                          const SizedBox(height: 12),
                          // Lot 7, diagnostic 10 déc. 2026 : verset
                          // long sans défilement, 26 px, coupé et
                          // recouvrant le bouton Partager. Le verset
                          // défile dans l'espace restant, taille
                          // réduite quand il est long.
                          Expanded(
                            child: SingleChildScrollView(
                              child: Text(
                                '« ${verset.texte} »',
                                style: TextStyle(
                                  fontFamily: 'Cinzel',
                                  color: const Color(0xFFFFF9EA),
                                  fontSize: verset.texte.length > 160 ? 20 : 26,
                                  fontWeight: FontWeight.w600,
                                  height: 1.5,
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(height: 16),
                          Text(
                            verset.reference.toUpperCase(),
                            style: const TextStyle(
                              color: PaletteNouvelle.surSombre,
                              fontSize: 14,
                              fontWeight: FontWeight.w800,
                              letterSpacing: 1,
                            ),
                          ),
                          const SizedBox(height: 24),
                          const Text(
                            'CONNEXION PROPHÉTIQUE',
                            style: TextStyle(
                              fontFamily: 'Cinzel',
                              color: Color(0xFFFFF9EA),
                              fontSize: 11,
                              fontWeight: FontWeight.w700,
                              letterSpacing: 2,
                            ),
                          ),
                          const SizedBox(height: 16),
                        ],
                      ),
                    ),
                  ),
                ),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _occupe ? null : _partager,
                    style: FilledButton.styleFrom(
                      backgroundColor: PaletteNouvelle.or,
                      foregroundColor: Colors.white,
                      padding: const EdgeInsets.symmetric(vertical: 14),
                    ),
                    icon: const Icon(Icons.share_outlined, size: 18),
                    label: Text(
                      tr('Partager'),
                      style: TextStyle(fontWeight: FontWeight.w700),
                    ),
                  ),
                ),
                const SizedBox(height: 8),
                Row(children: [
                  if (widget.onPartagerStory != null) ...[
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: widget.onPartagerStory,
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.white,
                          side: const BorderSide(color: Colors.white54),
                          padding: const EdgeInsets.symmetric(vertical: 12),
                        ),
                        icon: const Icon(Icons.auto_stories_outlined, size: 18),
                        label: Text(tr('Partager en story')),
                      ),
                    ),
                    const SizedBox(width: 8),
                  ],
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _partagerWhatsApp,
                      style: OutlinedButton.styleFrom(
                        foregroundColor: Colors.white,
                        side: const BorderSide(color: Colors.white54),
                        padding: const EdgeInsets.symmetric(vertical: 12),
                      ),
                      icon: const Icon(Icons.message_outlined, size: 18),
                      label: Text(tr('Partager sur WhatsApp')),
                    ),
                  ),
                ]),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
