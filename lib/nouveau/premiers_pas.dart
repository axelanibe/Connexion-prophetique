// Premiers pas, lot 9, 11 déc. 2026, maquette validée.
// Désengorgement 18 déc. 2026, retirés de l'accueil.
// Inscription et première connexion seulement, jamais
// pour un membre établi. Checklist courte, profil,
// établissement, chaîne de prière, camp. Progression
// réelle du compte. Masquer range la carte pour ce
// compte sur cet appareil. Terminée, elle disparaît
// d'elle-même. Jamais de blocage.
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../i18n.dart';
import '../visite_guidee.dart' show visiteGuideeDejaVue;
import 'palette.dart';

/// Une étape des premiers pas, faite ou à faire.
class EtapePremiersPas {
  const EtapePremiersPas({
    required this.cle,
    required this.titre,
    required this.fait,
    required this.onOuvrir,
  });
  final String cle;
  final String titre;
  final bool fait;
  final VoidCallback? onOuvrir;
}

/// Clé locale de masquage, propre au compte. Un autre compte
/// sur le même appareil voit sa propre checklist.
String clePremiersPasMasques(String? compteId) =>
    'premiers_pas_masques_${(compteId ?? '').isEmpty ? 'local' : compteId}';

Future<bool> premiersPasMasques(String? compteId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(clePremiersPasMasques(compteId)) == true;
  } catch (_) {
    return false;
  }
}

/// Éligible aux premiers pas, inscription récente
/// seulement. Membre établi, inscription ancienne,
/// jamais. Fenêtre de sept jours après l'inscription,
/// le temps de la première connexion. Date future,
/// horloge décalée, éligible sans blocage.
bool premiersPasEligible(DateTime? inscription, {DateTime? maintenant}) {
  if (inscription == null) return false;
  final now = maintenant ?? DateTime.now();
  if (inscription.isAfter(now)) return true;
  return now.difference(inscription) <= const Duration(days: 7);
}

/// Clé locale des premiers pas déjà montrés, propre au
/// compte. Montrés une fois, à la première connexion,
/// jamais remontrés ensuite sur cet appareil.
String clePremiersPasVus(String? compteId) =>
    'premiers_pas_vus_${(compteId ?? '').isEmpty ? 'local' : compteId}';

Future<bool> premiersPasDejaVus(String? compteId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getBool(clePremiersPasVus(compteId)) == true;
  } catch (_) {
    return false;
  }
}

Future<void> marquerPremiersPasVus(String? compteId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(clePremiersPasVus(compteId), true);
  } catch (_) {}
}

Future<void> masquerPremiersPas(String? compteId) async {
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(clePremiersPasMasques(compteId), true);
  } catch (_) {}
}

/// Carte Premiers pas, hors accueil. Elle se montre
/// seulement après la visite guidée, à la première
/// connexion d'un nouveau membre. Masquée ou terminée,
/// elle ne prend aucune place.
class CartePremiersPas extends StatefulWidget {
  const CartePremiersPas({
    super.key,
    required this.etapes,
    this.compteId,
    this.visiteVue,
  });
  final List<EtapePremiersPas> etapes;
  final String? compteId;

  /// Injectable pour les tests. Null, lecture du drapeau réel.
  final bool? visiteVue;

  @override
  State<CartePremiersPas> createState() => _CartePremiersPasState();
}

class _CartePremiersPasState extends State<CartePremiersPas> {
  bool? _visible;

  @override
  void initState() {
    super.initState();
    _lire();
  }

  @override
  void didUpdateWidget(CartePremiersPas oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.compteId != widget.compteId ||
        oldWidget.visiteVue != widget.visiteVue) {
      _visible = null;
      _lire();
    }
  }

  Future<void> _lire() async {
    final visite = widget.visiteVue ?? await visiteGuideeDejaVue();
    final masque = await premiersPasMasques(widget.compteId);
    if (!mounted) return;
    setState(() => _visible = visite && !masque);
  }

  Future<void> _masquer() async {
    await masquerPremiersPas(widget.compteId);
    if (mounted) setState(() => _visible = false);
  }

  @override
  Widget build(BuildContext context) {
    final etapes = widget.etapes;
    final faites = etapes.where((e) => e.fait).length;
    if (_visible != true || etapes.isEmpty || faites >= etapes.length) {
      return const SizedBox.shrink();
    }
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 12, 8, 8),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    tr('Premiers pas'),
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                Text(
                  '$faites / ${etapes.length}',
                  style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.orTexte(context),
                  ),
                ),
                IconButton(
                  onPressed: _masquer,
                  tooltip: tr('Masquer les premiers pas'),
                  constraints:
                      const BoxConstraints(minWidth: 48, minHeight: 48),
                  icon: Icon(
                    Icons.close,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ],
            ),
            Semantics(
              label:
                  '${tr('Progression des premiers pas')} $faites ${tr('sur')} ${etapes.length}',
              child: LinearProgressIndicator(
                value: faites / etapes.length,
                minHeight: 8,
                borderRadius: BorderRadius.circular(4),
                color: PaletteNouvelle.or,
                backgroundColor: CouleursTheme.ligne(context),
              ),
            ),
            const SizedBox(height: 4),
            for (final etape in etapes)
              Semantics(
                button: !etape.fait && etape.onOuvrir != null,
                label: etape.fait
                    ? '${etape.titre}. ${tr('Terminé')}'
                    : etape.titre,
                child: InkWell(
                  onTap: etape.fait ? null : etape.onOuvrir,
                  borderRadius: BorderRadius.circular(12),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(minHeight: 48),
                    child: Row(
                      children: [
                        Icon(
                          etape.fait
                              ? Icons.check_circle
                              : Icons.radio_button_unchecked,
                          color: etape.fait
                              ? CouleursTheme.orIcone(context)
                              : CouleursTheme.doux(context),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            etape.titre,
                            style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontWeight: etape.fait
                                  ? FontWeight.w400
                                  : FontWeight.w600,
                            ),
                          ),
                        ),
                        if (!etape.fait)
                          Icon(
                            Icons.chevron_right,
                            color: CouleursTheme.doux(context),
                          ),
                      ],
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
