// Système design smart finale, 17 déc. 2026.
// Maquette refonte-smart-maquette : pilule unique en
// verre, icônes une seule couleur bleu doux sur fond
// pâle, Retour écrit sans flèche, onglets internes en
// pilule, transitions douces, cascade, mouvement réduit
// respecté partout. Accessibilité : contraste renforcé
// et grandes touches, réglages locaux persistés.
import 'dart:ui' as ui;

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../i18n.dart';
import 'palette.dart';

/// Contraste renforcé, page Accessibilité. Lu par
/// CouleursTheme, la coquille écoute et reconstruit.
final contrasteRenforce = ValueNotifier<bool>(false);

/// Grandes touches, page Accessibilité. Cibles au moins
/// 56 px dans la coquille et les composants smart.
final grandesTouches = ValueNotifier<bool>(false);

bool _accessibiliteChargee = false;

/// Charge les réglages d'accessibilité une fois.
Future<void> chargerAccessibilite() async {
  if (_accessibiliteChargee) return;
  _accessibiliteChargee = true;
  try {
    final prefs = await SharedPreferences.getInstance();
    contrasteRenforce.value = prefs.getBool('smart_contraste') ?? false;
    grandesTouches.value = prefs.getBool('smart_grandes_touches') ?? false;
  } catch (_) {
    // Sans stockage, réglages en mémoire seulement.
  }
}

Future<void> reglerContraste(bool valeur) async {
  contrasteRenforce.value = valeur;
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('smart_contraste', valeur);
  } catch (_) {}
}

Future<void> reglerGrandesTouches(bool valeur) async {
  grandesTouches.value = valeur;
  try {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool('smart_grandes_touches', valeur);
  } catch (_) {}
}

/// Hauteur de touche selon le réglage d'accessibilité.
double get hauteurTouche => grandesTouches.value ? 56 : 48;

/// Mouvement réduit demandé par le système.
bool mouvementReduit(BuildContext context) =>
    MediaQuery.disableAnimationsOf(context);

/// Durée douce, zéro en mouvement réduit.
Duration dureeDouce(BuildContext context,
        [Duration normale = const Duration(milliseconds: 280)]) =>
    mouvementReduit(context) ? Duration.zero : normale;

/// Retour écrit, sans flèche, partout dans les
/// destinations. Cible pleine, libellé toujours visible.
class RetourEcrit extends StatelessWidget {
  const RetourEcrit({super.key, required this.onRetour, this.libelle});
  final VoidCallback onRetour;
  final String? libelle;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: libelle ?? tr('Retour'),
      child: TextButton(
        onPressed: onRetour,
        style: TextButton.styleFrom(
          foregroundColor: CouleursTheme.accentTexte(context),
          minimumSize: Size(0, hauteurTouche),
          padding: const EdgeInsets.symmetric(horizontal: 10),
          textStyle: const TextStyle(fontSize: 15, fontWeight: FontWeight.w800),
        ),
        child: Text(libelle ?? tr('Retour'), maxLines: 1),
      ),
    );
  }
}

/// Icône modernisée, une seule couleur bleu doux sur
/// fond pâle arrondi. Même rendu partout, jamais de
/// couleur par fonction.
class IconeDouce extends StatelessWidget {
  const IconeDouce(this.icone, {super.key, this.taille = 42});
  final IconData icone;
  final double taille;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: taille,
      height: taille,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: CouleursTheme.pastille(context),
        borderRadius: BorderRadius.circular(taille * 0.34),
      ),
      child: Icon(icone,
          size: taille * 0.52, color: CouleursTheme.accentIcone(context)),
    );
  }
}

/// Carte smart : blanche, bordure fine, rayon doux,
/// ombre bleutée légère. Contenu inchangé.
class CarteSmart extends StatelessWidget {
  const CarteSmart({super.key, required this.child, this.padding, this.onTap});
  final Widget child;
  final EdgeInsetsGeometry? padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final contenu = Material(
      color: CouleursTheme.carte(context),
      borderRadius: BorderRadius.circular(20),
      clipBehavior: Clip.antiAlias,
      child: Container(
        padding: padding ?? const EdgeInsets.all(16),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: CouleursTheme.ligne(context)),
        ),
        child: child,
      ),
    );
    if (onTap == null) return contenu;
    return Material(
      color: Colors.transparent,
      borderRadius: BorderRadius.circular(20),
      child: InkWell(
        borderRadius: BorderRadius.circular(20),
        onTap: onTap,
        child: contenu,
      ),
    );
  }
}

/// Titre de section court, chiffres et icônes d'abord.
class TitreSmart extends StatelessWidget {
  const TitreSmart(this.titre, {super.key, this.action});
  final String titre;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final texte = Text(
      titre,
      style: TextStyle(
        fontSize: 17,
        fontWeight: FontWeight.w800,
        color: CouleursTheme.encre(context),
      ),
    );
    if (action == null) return texte;
    return Row(children: [Expanded(child: texte), action!]);
  }
}

/// Onglets internes modernisés, pilule unique. Un seul
/// conteneur, actif bleu plein texte blanc, libellés
/// visibles, défilement horizontal si trop de choix.
class PiluleOnglets extends StatelessWidget {
  const PiluleOnglets({
    super.key,
    required this.libelles,
    required this.actif,
    required this.onChoisir,
    this.icones,
  });
  final List<String> libelles;
  final List<IconData?>? icones;
  final int actif;
  final ValueChanged<int> onChoisir;

  @override
  Widget build(BuildContext context) {
    return Container(
      key: const ValueKey('piluleOnglets'),
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: CouleursTheme.pastille(context),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            for (var i = 0; i < libelles.length; i++)
              Padding(
                padding: EdgeInsets.only(left: i == 0 ? 0 : 4),
                child: Semantics(
                  button: true,
                  selected: i == actif,
                  label: libelles[i],
                  child: InkWell(
                    borderRadius: BorderRadius.circular(999),
                    onTap: () => onChoisir(i),
                    child: AnimatedContainer(
                      duration: dureeDouce(context),
                      curve: Curves.easeOutCubic,
                      constraints: BoxConstraints(minHeight: hauteurTouche - 8),
                      padding: const EdgeInsets.symmetric(
                          horizontal: 14, vertical: 8),
                      decoration: BoxDecoration(
                        color: i == actif
                            ? PaletteNouvelle.bleu
                            : Colors.transparent,
                        borderRadius: BorderRadius.circular(999),
                      ),
                      child: Row(mainAxisSize: MainAxisSize.min, children: [
                        if (icones != null && icones![i] != null) ...[
                          Icon(icones![i],
                              size: 17,
                              color: i == actif
                                  ? Colors.white
                                  : CouleursTheme.accentIcone(context)),
                          const SizedBox(width: 6),
                        ],
                        Text(
                          libelles[i],
                          maxLines: 1,
                          style: TextStyle(
                            fontSize: 13.5,
                            fontWeight: FontWeight.w800,
                            color: i == actif
                                ? Colors.white
                                : CouleursTheme.encre(context),
                          ),
                        ),
                      ]),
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

/// Transition douce entre écrans internes : glissement
/// léger et fondu. Mouvement réduit, changement net.
class TransitionDouce extends StatelessWidget {
  const TransitionDouce({super.key, required this.cle, required this.child});
  final Object cle;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (mouvementReduit(context)) {
      return KeyedSubtree(key: ValueKey(cle), child: child);
    }
    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 300),
      switchInCurve: Curves.easeOutCubic,
      switchOutCurve: Curves.easeInCubic,
      transitionBuilder: (enfant, animation) {
        final glissement = Tween<Offset>(
          begin: const Offset(0.04, 0),
          end: Offset.zero,
        ).animate(animation);
        return FadeTransition(
          opacity: animation,
          child: SlideTransition(position: glissement, child: enfant),
        );
      },
      child: KeyedSubtree(key: ValueKey(cle), child: child),
    );
  }
}

/// Entrée en cascade d'une section, retard selon le rang.
/// Mouvement réduit, affichage immédiat.
class Cascade extends StatefulWidget {
  const Cascade({super.key, required this.rang, required this.child});
  final int rang;
  final Widget child;

  @override
  State<Cascade> createState() => _CascadeState();
}

class _CascadeState extends State<Cascade> with SingleTickerProviderStateMixin {
  late final AnimationController _controleur;

  @override
  void initState() {
    super.initState();
    final delai = 60 * widget.rang.clamp(0, 8);
    _controleur = AnimationController(
      vsync: this,
      duration: Duration(milliseconds: 420 + delai),
    )..forward();
  }

  @override
  void dispose() {
    _controleur.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (mouvementReduit(context)) return widget.child;
    final delai = 60 * widget.rang.clamp(0, 8);
    final total = 420 + delai;
    final courbe = CurvedAnimation(
      parent: _controleur,
      curve: Interval(delai / total, 1, curve: Curves.easeOutCubic),
    );
    return FadeTransition(
      opacity: courbe,
      child: SlideTransition(
        position: Tween<Offset>(
          begin: const Offset(0, 0.05),
          end: Offset.zero,
        ).animate(courbe),
        child: widget.child,
      ),
    );
  }
}

/// Feuille douce, coins hauts arrondis, poignée visible.
/// Glissement bas vers haut, mouvement réduit respecté
/// par le navigateur de feuilles de Flutter.
Future<T?> montrerFeuilleDouce<T>(
  BuildContext context, {
  required WidgetBuilder builder,
}) {
  return showModalBottomSheet<T>(
    context: context,
    isScrollControlled: true,
    backgroundColor: CouleursTheme.carte(context),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
    ),
    builder: (context) => SafeArea(
      top: false,
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        const SizedBox(height: 10),
        Container(
          width: 44,
          height: 5,
          decoration: BoxDecoration(
            color: CouleursTheme.ligne(context),
            borderRadius: BorderRadius.circular(999),
          ),
        ),
        Flexible(child: Builder(builder: builder)),
      ]),
    ),
  );
}

/// Une entrée de la pilule de navigation.
class EntreePilule {
  const EntreePilule(this.libelle, this.icone, {this.badge = 0});
  final String libelle;
  final IconData? icone;
  final int badge;
}

/// Pilule unique en verre, navigation basse membre et
/// admin. Libellés toujours visibles, actif en pastille
/// bleue douce, aucun recouvrement, le contenu réserve
/// sa marge basse dans la coquille.
class PiluleVerre extends StatelessWidget {
  const PiluleVerre({
    super.key,
    required this.entrees,
    required this.actif,
    required this.onChoisir,
    this.iconePersonnalisee,
  });
  final List<EntreePilule> entrees;
  final int actif;
  final ValueChanged<int> onChoisir;

  /// Icône dessinée, Camps tente et croix, par rang.
  final Widget? Function(int rang, Color couleur)? iconePersonnalisee;

  @override
  Widget build(BuildContext context) {
    final sombre = CouleursTheme.estSombre(context);
    final fond = (sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.blanc)
        .withValues(alpha: 0.88);
    return SafeArea(
      top: false,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(12, 6, 12, 10),
        child: Center(
          heightFactor: 1,
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 720),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(30),
              child: BackdropFilter(
                filter: ui.ImageFilter.blur(sigmaX: 18, sigmaY: 18),
                child: Container(
                  key: const ValueKey('piluleVerre'),
                  padding: const EdgeInsets.all(6),
                  decoration: BoxDecoration(
                    color: fond,
                    borderRadius: BorderRadius.circular(30),
                    border: Border.all(color: CouleursTheme.ligne(context)),
                    boxShadow: [
                      BoxShadow(
                        color:
                            PaletteNouvelle.bleuProfond.withValues(alpha: 0.16),
                        blurRadius: 24,
                        offset: const Offset(0, 10),
                      ),
                    ],
                  ),
                  child: Row(
                    children: [
                      for (var i = 0; i < entrees.length; i++)
                        Expanded(child: _entree(context, i)),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _entree(BuildContext context, int i) {
    final sombre = CouleursTheme.estSombre(context);
    final entree = entrees[i];
    final choisi = i == actif;
    final couleur = choisi
        ? (sombre ? PaletteNouvelle.bleuDouxSombre : PaletteNouvelle.bleu)
        : CouleursTheme.encre(context).withValues(alpha: 0.72);
    final personnalisee = iconePersonnalisee?.call(i, couleur);
    return Semantics(
      button: true,
      selected: choisi,
      label: entree.libelle,
      child: InkWell(
        borderRadius: BorderRadius.circular(24),
        onTap: () => onChoisir(i),
        child: AnimatedContainer(
          duration: dureeDouce(context),
          curve: Curves.easeOutCubic,
          constraints: BoxConstraints(minHeight: hauteurTouche + 8),
          padding: const EdgeInsets.symmetric(vertical: 7, horizontal: 2),
          decoration: BoxDecoration(
            color:
                choisi ? CouleursTheme.pastille(context) : Colors.transparent,
            borderRadius: BorderRadius.circular(24),
          ),
          child: Stack(
            alignment: Alignment.center,
            children: [
              Column(mainAxisSize: MainAxisSize.min, children: [
                IconTheme(
                  data: IconThemeData(size: 23, color: couleur),
                  child:
                      personnalisee ?? Icon(entree.icone ?? LucideIcons.circle),
                ),
                const SizedBox(height: 3),
                ExcludeSemantics(
                  child: Text(
                    entree.libelle,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 11.5,
                      fontWeight: choisi ? FontWeight.w800 : FontWeight.w600,
                      color: choisi
                          ? CouleursTheme.accentTexte(context)
                          : CouleursTheme.encre(context)
                              .withValues(alpha: 0.78),
                    ),
                  ),
                ),
              ]),
              if (entree.badge > 0)
                Positioned(
                  top: 0,
                  right: 2,
                  child: Container(
                    constraints:
                        const BoxConstraints(minWidth: 18, minHeight: 18),
                    padding: const EdgeInsets.symmetric(horizontal: 4),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.rougeBadge,
                      borderRadius: BorderRadius.circular(999),
                      border: Border.all(color: Colors.white, width: 1.5),
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      entree.badge > 99 ? '99+' : '${entree.badge}',
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 10.5,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Transition de page douce, glissement léger et fondu.
/// Mouvement réduit système, changement net sans animation.
class TransitionPageDouce extends PageTransitionsBuilder {
  const TransitionPageDouce();

  @override
  Widget buildTransitions<T>(
    PageRoute<T> route,
    BuildContext context,
    Animation<double> animation,
    Animation<double> secondaryAnimation,
    Widget child,
  ) {
    if (MediaQuery.disableAnimationsOf(context)) return child;
    final courbe = CurvedAnimation(
      parent: animation,
      curve: Curves.easeOutCubic,
      reverseCurve: Curves.easeInCubic,
    );
    return FadeTransition(
      opacity: courbe,
      child: SlideTransition(
        position: Tween<Offset>(
          begin: const Offset(0.04, 0),
          end: Offset.zero,
        ).animate(courbe),
        child: child,
      ),
    );
  }
}
