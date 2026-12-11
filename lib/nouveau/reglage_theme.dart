// Réglage du thème, lot design, 28 nov. 2026. Maquette
// design : bascule dans Paramètres, réglage Clair au premier
// lancement, choix persisté en local. Aucune
// écriture en base, l'état individuel reste sur l'appareil.
//
// Section Thème refaite le 1er déc. 2026 d'après l'écran
// Paramètres de la maquette Espace structure : 3 cartes
// Clair, Sombre, Automatique avec mini aperçu et coche or, plus
// un aperçu CP sous la grille qui passe en sombre. Le choix
// agit tout de suite et reste gardé, comme avant.
// Automatique : clair le jour, sombre la nuit, sombre de
// 18 h à 7 h, heure prise au moment de l'évaluation.
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../i18n.dart';
import 'palette.dart';

const _orDoux = Color(0xFFFDF8EA);
const _papier = Color(0xFFFFFFFF);
const _bleuNuit = Color(0xFF0B152B);
const _orVif = Color(0xFFD4A72C);

class ReglageTheme {
  static const cleStockage = 'theme_mode';

  final ValueNotifier<ThemeMode> mode = ValueNotifier(ThemeMode.system);

  Future<void> charger() async {
    final prefs = await SharedPreferences.getInstance();
    mode.value = _depuisTexte(prefs.getString(cleStockage));
  }

  Future<void> definir(ThemeMode nouveau) async {
    if (mode.value == nouveau) return;
    mode.value = nouveau;
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(cleStockage, _versTexte(nouveau));
  }

  static ThemeMode depuisTexte(String? texte) => _depuisTexte(texte);

  static ThemeMode _depuisTexte(String? texte) => switch (texte) {
        'clair' => ThemeMode.light,
        'sombre' => ThemeMode.dark,
        _ => ThemeMode.system,
      };

  static String versTexte(ThemeMode mode) => _versTexte(mode);

  static String _versTexte(ThemeMode mode) => switch (mode) {
        ThemeMode.light => 'clair',
        ThemeMode.dark => 'sombre',
        ThemeMode.system => 'systeme',
      };

  /// Sombre effectif : sombre choisi, ou sombre de 18 h à 7 h
  /// quand le réglage est Automatique, l'heure est prise au
  /// moment de l'évaluation.
  bool get sombreEffectif {
    if (mode.value == ThemeMode.dark) return true;
    if (mode.value == ThemeMode.light) return false;
    final heure = DateTime.now().hour;
    return heure >= 18 || heure < 7;
  }
}

/// Réglage courant, chargé au démarrage avant runApp.
final reglageTheme = ReglageTheme();

/// Section Thème de la page Paramètres, maquette Espace
/// structure : 3 cartes Clair, Sombre, Automatique, mini aperçu,
/// coche or sur l'active, puis un aperçu CP qui passe en
/// sombre. Le titre « Thème » est rendu par la page, pas ici.
/// Le choix agit tout de suite et reste gardé.
class SectionTheme extends StatelessWidget {
  const SectionTheme({super.key});

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<ThemeMode>(
      valueListenable: reglageTheme.mode,
      builder: (context, mode, _) {
        final sombre = reglageTheme.sombreEffectif;
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Lot 7, diagnostic 10 déc. 2026 : 3 cartes serrées à
            // 320 px, texte réduit par FittedBox. Deux colonnes
            // sous 360 px, Automatique en pleine largeur dessous.
            LayoutBuilder(
              builder: (context, contraintes) {
                Widget carte(
                  ThemeMode valeur,
                  String titre,
                  IconData icone,
                  _VarianteApercu variante,
                  EdgeInsetsGeometry marge,
                ) {
                  return Expanded(
                    child: Padding(
                      padding: marge,
                      child: _CarteTheme(
                        actif: mode == valeur,
                        titre: titre,
                        icone: icone,
                        variante: variante,
                        onTap: () => reglageTheme.definir(valeur),
                      ),
                    ),
                  );
                }

                const ecart = EdgeInsets.only(left: 4.5, right: 4.5);
                if (contraintes.maxWidth < 360) {
                  return Column(
                    children: [
                      Row(
                        children: [
                          carte(
                            ThemeMode.light,
                            'Clair',
                            Icons.wb_sunny_outlined,
                            _VarianteApercu.clair,
                            const EdgeInsets.only(right: 4.5),
                          ),
                          carte(
                            ThemeMode.dark,
                            'Sombre',
                            Icons.nightlight_outlined,
                            _VarianteApercu.sombre,
                            const EdgeInsets.only(left: 4.5),
                          ),
                        ],
                      ),
                      const SizedBox(height: 9),
                      Row(
                        children: [
                          carte(
                            ThemeMode.system,
                            'Automatique',
                            Icons.phone_iphone_outlined,
                            _VarianteApercu.automatique,
                            EdgeInsets.zero,
                          ),
                        ],
                      ),
                    ],
                  );
                }
                return Row(
                  children: [
                    carte(
                      ThemeMode.light,
                      'Clair',
                      Icons.wb_sunny_outlined,
                      _VarianteApercu.clair,
                      const EdgeInsets.only(right: 4.5),
                    ),
                    carte(
                      ThemeMode.dark,
                      'Sombre',
                      Icons.nightlight_outlined,
                      _VarianteApercu.sombre,
                      ecart,
                    ),
                    carte(
                      ThemeMode.system,
                      'Automatique',
                      Icons.phone_iphone_outlined,
                      _VarianteApercu.automatique,
                      const EdgeInsets.only(left: 4.5),
                    ),
                  ],
                );
              },
            ),
            const SizedBox(height: 12),
            _ApercuCp(sombre: sombre),
          ],
        );
      },
    );
  }
}

enum _VarianteApercu { clair, sombre, automatique }

/// Une carte de thème : mini aperçu en haut, libellé avec
/// icône or et coche or quand elle est active.
class _CarteTheme extends StatelessWidget {
  const _CarteTheme({
    required this.actif,
    required this.titre,
    required this.icone,
    required this.variante,
    required this.onTap,
  });
  final bool actif;
  final String titre;
  final IconData icone;
  final _VarianteApercu variante;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(14),
        child: Container(
          padding: const EdgeInsets.all(9),
          decoration: BoxDecoration(
            color: actif
                ? (sombre ? PaletteNouvelle.fondDouxSombre : _orDoux)
                : CouleursTheme.carte(context),
            border: Border.all(
              color: actif
                  ? CouleursTheme.orIcone(context)
                  : (sombre
                      ? PaletteNouvelle.ligneSombre
                      : CouleursTheme.ligne(context)),
              width: 1.5,
            ),
            borderRadius: BorderRadius.circular(14),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              _MiniApercu(variante: variante),
              const SizedBox(height: 8),
              Row(
                children: [
                  Icon(icone, size: 16, color: CouleursTheme.orIcone(context)),
                  const SizedBox(width: 6),
                  Expanded(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.centerLeft,
                      child: Text(
                        tr(titre),
                        maxLines: 1,
                        style: TextStyle(
                          fontSize: 13.4,
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context),
                        ),
                      ),
                    ),
                  ),
                  if (actif)
                    Container(
                      width: 18,
                      height: 18,
                      decoration: BoxDecoration(
                        color: CouleursTheme.orIcone(context),
                        shape: BoxShape.circle,
                      ),
                      alignment: Alignment.center,
                      child: const Icon(
                        Icons.check,
                        size: 11,
                        color: Colors.white,
                      ),
                    ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Mini aperçu d'écran dans une carte de thème, maquette :
/// barre bleu nuit avec pastille or, puis trois lignes.
/// Clair : fond clair ; Sombre : fond bleu nuit ; Automatique :
/// moitié claire, moitié sombre.
class _MiniApercu extends StatelessWidget {
  const _MiniApercu({required this.variante});
  final _VarianteApercu variante;

  @override
  Widget build(BuildContext context) {
    final sombre = variante == _VarianteApercu.sombre;
    final automatique = variante == _VarianteApercu.automatique;
    final fondCorps = sombre
        ? _bleuNuit
        : _papier;
    final couleurLigne = sombre
        ? const Color(0xFF334155)
        : const Color(0xFFCBD5E1);
    final couleurPremiere = sombre
        ? CouleursTheme.doux(context)
        : const Color(0xFF94A3B8);
    Widget ligne(double fraction, Color couleur) =>
        FractionallySizedBox(
          widthFactor: fraction,
          alignment: Alignment.centerLeft,
          child: Container(
            height: 6,
            decoration: BoxDecoration(
              color: couleur,
              borderRadius: BorderRadius.circular(99),
            ),
          ),
        );
    final corps = Container(
      decoration: BoxDecoration(
        color: automatique ? null : fondCorps,
        gradient: automatique
            ? const LinearGradient(
                colors: [_papier, _papier, _bleuNuit, _bleuNuit],
                stops: [0, 0.5, 0.5, 1],
              )
            : null,
      ),
      padding: const EdgeInsets.all(6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          ligne(0.78, automatique ? const Color(0xCC94A3B8) : couleurPremiere),
          const SizedBox(height: 4),
          ligne(1, automatique ? const Color(0xCC94A3B8) : couleurLigne),
          const SizedBox(height: 4),
          SizedBox(
            width: 44,
            child: ligne(1, _orVif),
          ),
        ],
      ),
    );
    return Container(
      height: 64,
      decoration: BoxDecoration(
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(9),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          Container(
            height: 16,
            color: _bleuNuit,
            padding: const EdgeInsets.symmetric(horizontal: 6),
            child: Row(
              children: [
                Container(
                  width: 10,
                  height: 10,
                  decoration: const BoxDecoration(
                    color: _orVif,
                    shape: BoxShape.circle,
                  ),
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Container(
                    height: 5,
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.75),
                      borderRadius: BorderRadius.circular(99),
                    ),
                  ),
                ),
              ],
            ),
          ),
          Expanded(child: corps),
        ],
      ),
    );
  }
}

/// Aperçu CP sous la grille des thèmes, texte de la maquette
/// mot pour mot. Le corps passe en sombre quand le thème
/// effectif est sombre, comme dans la maquette.
class _ApercuCp extends StatelessWidget {
  const _ApercuCp({required this.sombre});
  final bool sombre;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        border: Border.all(
          color: CouleursTheme.estSombre(context)
              ? PaletteNouvelle.ligneSombre
              : CouleursTheme.ligne(context),
        ),
        borderRadius: BorderRadius.circular(14),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            color: _bleuNuit,
            padding: const EdgeInsets.symmetric(
              horizontal: 12,
              vertical: 9,
            ),
            child: Row(
              children: [
                Container(
                  width: 28,
                  height: 28,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: _bleuNuit,
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: const Color(0xFFD4A11E),
                      width: 1.5,
                    ),
                  ),
                  child: const Text(
                    'CP',
                    style: TextStyle(
                      fontSize: 10.5,
                      fontWeight: FontWeight.w800,
                      color: Color(0xFFE5C158),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                // Lot 7, diagnostic 10 déc. 2026 : titre sans borne,
                // débordement de 48 px à 320 px dans la police de
                // test, et avec une police système agrandie.
                // Tronqué avec ellipsis.
                Flexible(
                  child: Text(
                    tr('CONNEXION PROPHÉTIQUE'),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 12.8,
                      fontWeight: FontWeight.w800,
                      color: Colors.white,
                    ),
                  ),
                ),
              ],
            ),
          ),
          Container(
            color: sombre ? PaletteNouvelle.carteSombre : _papier,
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Camp KAIROS 2027'),
                  style: TextStyle(
                    fontSize: 15.7,
                    fontWeight: FontWeight.w800,
                    color: sombre ? Colors.white : CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  tr('Inscriptions ouvertes, places limitées.'),
                  style: TextStyle(
                    fontSize: 14.7,
                    color: sombre
                        ? PaletteNouvelle.douxSombre
                        : const Color(0xFF475569),
                  ),
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 7,
                  ),
                  decoration: BoxDecoration(
                    color: _orVif,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    tr('Publier'),
                    style: TextStyle(
                      fontSize: 13.8,
                      fontWeight: FontWeight.w700,
                      color: _bleuNuit,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
