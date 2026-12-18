// Pages smart finale, 17 déc. 2026 : Nouveautés,
// Accessibilité, Hors ligne, Statistiques admin par
// période. Données réelles seulement, services
// existants, aucun chiffre inventé.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../i18n.dart';
import '../text_size.dart';
import 'destinations.dart';
import 'palette.dart';
import 'service_t18.dart';
import 'smart.dart';
import 'veille_reseau.dart';

Widget _page(BuildContext context, List<Widget> enfants) {
  return ListView(
    padding: EdgeInsets.fromLTRB(
      16,
      16,
      16,
      24 + MediaQuery.paddingOf(context).bottom,
    ),
    children: [
      for (var i = 0; i < enfants.length; i++) ...[
        if (i > 0) const SizedBox(height: 14),
        Cascade(rang: i, child: enfants[i]),
      ],
    ],
  );
}

Widget _titre(BuildContext context, String titre, String sousTitre) {
  return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Text(
      titre,
      style: TextStyle(
        fontSize: 26,
        fontWeight: FontWeight.w900,
        color: CouleursTheme.encre(context),
      ),
    ),
    const SizedBox(height: 4),
    Text(
      sousTitre,
      style: TextStyle(fontSize: 14, color: CouleursTheme.doux(context)),
    ),
  ]);
}

Widget _ligne(
  BuildContext context, {
  required IconData icone,
  required String titre,
  required String sousTitre,
  Widget? fin,
  VoidCallback? onTap,
}) {
  return CarteSmart(
    onTap: onTap,
    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
    child: Row(children: [
      IconeDouce(icone),
      const SizedBox(width: 12),
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(
            titre,
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 2),
          Text(
            sousTitre,
            style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
          ),
        ]),
      ),
      if (fin != null) fin,
    ]),
  );
}

/// Nouveautés de la refonte smart finale. Lecture seule,
/// chaque entrée mène à la fonction réelle quand elle
/// existe dans l'application.
class PageNouveautes extends StatefulWidget {
  const PageNouveautes({super.key, this.onNaviguer});
  final void Function(DestinationNouvelle destination)? onNaviguer;

  @override
  State<PageNouveautes> createState() => _PageNouveautesState();
}

class _PageNouveautesState extends State<PageNouveautes> {
  @override
  void initState() {
    super.initState();
    SharedPreferences.getInstance().then(
      (prefs) => prefs.setBool('smart_nouveautes_vues', true),
    );
  }

  @override
  Widget build(BuildContext context) {
    final entrees = <(IconData, String, String, DestinationNouvelle?)>[
      (
        LucideIcons.home,
        tr('Accueil smart'),
        tr('Héros bleu, recherche flottante, Maintenant selon le moment'),
        DestinationNouvelle.accueil,
      ),
      (
        LucideIcons.bookOpen,
        tr('Bible reprise au verset'),
        tr('Version, livre, chapitre, livres repliés par famille'),
        DestinationNouvelle.bible,
      ),
      (
        LucideIcons.search,
        tr('Recherche globale'),
        tr('Verset, membre, événement, action, sans doublon'),
        null,
      ),
      (
        Icons.wifi_off_rounded,
        tr('Hors ligne'),
        tr('Bible, prière, carte et camp disponibles sans réseau'),
        DestinationNouvelle.horsLigne,
      ),
      (
        LucideIcons.bell,
        tr('Notifications avec actions'),
        tr('Ouvrir, marquer lu, régler les catégories'),
        DestinationNouvelle.notifications,
      ),
      (
        Icons.accessibility_new_rounded,
        tr('Accessibilité'),
        tr('Gros textes, contraste renforcé, grandes touches'),
        DestinationNouvelle.accessibilite,
      ),
      (
        LucideIcons.helpCircle,
        tr('Aide cherchable'),
        tr('Questions fréquentes et contact de la structure'),
        DestinationNouvelle.aide,
      ),
    ];
    return _page(context, [
      _titre(
        context,
        tr('Nouveautés'),
        tr('Refonte smart, identité propre, fonctions gardées'),
      ),
      for (final e in entrees)
        _ligne(
          context,
          icone: e.$1,
          titre: e.$2,
          sousTitre: e.$3,
          fin: e.$4 == null
              ? null
              : Icon(LucideIcons.chevronRight,
                  color: CouleursTheme.doux(context)),
          onTap: e.$4 == null || widget.onNaviguer == null
              ? null
              : () => widget.onNaviguer!(e.$4!),
        ),
    ]);
  }
}

/// Accessibilité : taille du texte existante, contraste
/// renforcé, grandes touches, mouvement réduit système.
class PageAccessibilite extends StatelessWidget {
  const PageAccessibilite({super.key});

  @override
  Widget build(BuildContext context) {
    return _page(context, [
      _titre(
        context,
        tr('Accessibilité'),
        tr('Lire et toucher plus facilement, réglages immédiats'),
      ),
      CarteSmart(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(
            tr('Taille du texte'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 12),
          ListenableBuilder(
            listenable: textSize,
            builder: (context, _) => PiluleOnglets(
              libelles: [tr('Petit'), tr('Normal'), tr('Grand')],
              actif: textSize.level,
              onChoisir: textSize.setLevel,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tr('Le réglage du téléphone reste respecté en plus'),
            style: TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
          ),
        ]),
      ),
      ValueListenableBuilder<bool>(
        valueListenable: contrasteRenforce,
        builder: (context, valeur, _) => _ligne(
          context,
          icone: LucideIcons.contrast,
          titre: tr('Contraste renforcé'),
          sousTitre: tr('Textes secondaires et bordures plus nets'),
          fin: Switch(
            value: valeur,
            onChanged: reglerContraste,
            activeColor: PaletteNouvelle.bleu,
          ),
        ),
      ),
      ValueListenableBuilder<bool>(
        valueListenable: grandesTouches,
        builder: (context, valeur, _) => _ligne(
          context,
          icone: LucideIcons.pointer,
          titre: tr('Grandes touches'),
          sousTitre: tr('Boutons et navigation plus grands'),
          fin: Switch(
            value: valeur,
            onChanged: reglerGrandesTouches,
            activeColor: PaletteNouvelle.bleu,
          ),
        ),
      ),
      _ligne(
        context,
        icone: LucideIcons.waves,
        titre: tr('Mouvement réduit'),
        sousTitre: mouvementReduit(context)
            ? tr('Activé par le téléphone, transitions nettes')
            : tr('Transitions douces, réglage du téléphone suivi'),
        fin: Icon(
          mouvementReduit(context)
              ? LucideIcons.checkCircle2
              : Icons.circle_outlined,
          color: CouleursTheme.accentIcone(context),
        ),
      ),
    ]);
  }
}

/// Hors ligne : état réseau réel, contenus disponibles,
/// porte vers les réglages Bible hors ligne existants.
class PageHorsLigne extends StatelessWidget {
  const PageHorsLigne({super.key, this.onNaviguer, this.veille});
  final void Function(DestinationNouvelle destination)? onNaviguer;
  final VeilleReseau? veille;

  @override
  Widget build(BuildContext context) {
    final veille = this.veille ?? VeilleReseau.partage;
    return _page(context, [
      _titre(
        context,
        tr('Hors ligne'),
        tr('Bible, prière, carte et camp disponibles'),
      ),
      ValueListenableBuilder<bool>(
        valueListenable: veille.enLigne,
        builder: (context, enLigne, _) => CarteSmart(
          child: Row(children: [
            IconeDouce(enLigne ? LucideIcons.wifi : Icons.wifi_off_rounded),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                enLigne
                    ? tr('En ligne, contenus à jour')
                    : tr('Mode hors ligne, contenus gardés sur l’appareil'),
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
          ]),
        ),
      ),
      _ligne(
        context,
        icone: LucideIcons.bookOpen,
        titre: tr('Bible hors ligne'),
        sousTitre: tr('Louis Segond 1910 et King James, texte déjà présent'),
        fin: Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
        onTap: onNaviguer == null
            ? null
            : () => onNaviguer!(DestinationNouvelle.bible),
      ),
      _ligne(
        context,
        icone: LucideIcons.handHeart,
        titre: tr('Prière du jour'),
        sousTitre: tr('Verset du jour lisible sans réseau'),
        fin: Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
        onTap: onNaviguer == null
            ? null
            : () => onNaviguer!(DestinationNouvelle.accueil),
      ),
      _ligne(
        context,
        icone: LucideIcons.idCard,
        titre: tr('Ma carte'),
        sousTitre: tr('Carte numérique et QR gardés sur l’appareil'),
        fin: Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
        onTap: onNaviguer == null
            ? null
            : () => onNaviguer!(DestinationNouvelle.carte),
      ),
      _ligne(
        context,
        icone: LucideIcons.tent,
        titre: tr('Camps'),
        sousTitre: tr('Programme et pass déjà chargés restent visibles'),
        fin: Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
        onTap: onNaviguer == null
            ? null
            : () => onNaviguer!(DestinationNouvelle.camps),
      ),
      _ligne(
        context,
        icone: LucideIcons.settings,
        titre: tr('Réglages hors ligne'),
        sousTitre: tr('Activer la Bible hors ligne dans Paramètres'),
        fin: Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
        onTap: onNaviguer == null
            ? null
            : () => onNaviguer!(DestinationNouvelle.parametres),
      ),
    ]);
  }
}

/// Statistiques admin par période. Chiffres réels du
/// tableau de bord existant, comptabilité du mois choisi
/// par le service existant. Aucun chiffre inventé.
class PageStatistiquesAdmin extends StatefulWidget {
  const PageStatistiquesAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageStatistiquesAdmin> createState() => _PageStatistiquesAdminState();
}

class _PageStatistiquesAdminState extends State<PageStatistiquesAdmin> {
  int _periode = 1;
  bool _charge = false;

  String get _mois {
    final maintenant = DateTime.now();
    final date = _periode == 0
        ? DateTime(maintenant.year, maintenant.month - 1)
        : maintenant;
    return '${date.year}-${date.month.toString().padLeft(2, '0')}';
  }

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerTableauDeBord();
    await widget.service.chargerComptabilite(mois: _mois);
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _choisir(int periode) async {
    setState(() {
      _periode = periode;
      _charge = false;
    });
    await widget.service.chargerComptabilite(mois: _mois);
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final chiffres = widget.service.chiffres;
    final compta = widget.service.comptabilite;
    return _page(context, [
      _titre(
        context,
        tr('Statistiques'),
        tr('Espace admin, chiffres réels de la structure'),
      ),
      PiluleOnglets(
        libelles: [
          tr('Mois précédent'),
          tr('Ce mois'),
          tr('Vue actuelle'),
        ],
        actif: _periode,
        onChoisir: _choisir,
      ),
      if (!_charge) const LinearProgressIndicator(),
      if (chiffres.isEmpty)
        _ligne(
          context,
          icone: LucideIcons.barChart3,
          titre: tr('Chiffres indisponibles'),
          sousTitre: tr('Réessayer quand le réseau revient'),
          fin: TextButton(
            onPressed: _charger,
            child: Text(tr('Réessayer')),
          ),
        )
      else
        LayoutBuilder(
          builder: (context, contraintes) {
            final colonnes = contraintes.maxWidth >= 700 ? 3 : 2;
            return GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              padding: EdgeInsets.zero,
              gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: colonnes,
                mainAxisSpacing: 10,
                crossAxisSpacing: 10,
                mainAxisExtent: 104,
              ),
              itemCount: chiffres.length,
              itemBuilder: (context, i) => CarteSmart(
                padding: const EdgeInsets.all(14),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      chiffres[i].valeur,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.w900,
                        color: CouleursTheme.accentTexte(context),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      tr(chiffres[i].libelle),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 12.5,
                        color: CouleursTheme.doux(context),
                      ),
                    ),
                  ],
                ),
              ),
            );
          },
        ),
      if (compta != null && compta.parCategorie.isNotEmpty)
        CarteSmart(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              TitreSmart('${tr('Comptabilité')} · ${compta.mois}'),
              const SizedBox(height: 10),
              for (final categorie in compta.parCategorie)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Row(children: [
                    Expanded(
                      child: Text(
                        categorie.$1,
                        style: TextStyle(
                            color: CouleursTheme.encre(context),
                            fontWeight: FontWeight.w700),
                      ),
                    ),
                    Text(
                      '${categorie.$2} FCFA',
                      style: TextStyle(
                          color: CouleursTheme.accentTexte(context),
                          fontWeight: FontWeight.w800),
                    ),
                  ]),
                ),
            ],
          ),
        ),
    ]);
  }
}
