// Page Plus, désengorgement validé, 18 déc. 2026.
// Membre réduit à huit entrées essentielles, en trois
// groupes courts. Les autres fonctions restent ouvertes
// par la recherche globale, l'onglet Connexion et
// l'accueil, aucune donnée ni écran supprimé.
// Accessibilité et Bible hors ligne vivent déjà dans
// Paramètres, aucun doublon ici.
// Membre et admin séparés : chaque espace a son menu.
// Bascule par une porte unique ici, Espace admin pour
// l'administrateur, Espace membre pour revenir.
// Hamburger retiré, aucune fonction perdue, aucun
// doublon avec l'en-tête ou la pilule. Icônes une seule
// couleur bleu doux sur fond pâle.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../app_models.dart' show Member;
import '../i18n.dart';
import 'destinations.dart';
import 'icone_media.dart';
import 'palette.dart';
import 'roles_acces.dart';
import 'smart.dart';

class _EntreePlus {
  const _EntreePlus(this.titre, this.icone, this.destination,
      {required this.sousTitre, this.iconeMedia = false});
  final String titre;
  final IconData icone;
  final DestinationNouvelle destination;
  final bool iconeMedia;
  final String sousTitre;
}

class _SectionPlus {
  const _SectionPlus(this.titre, this.entrees);
  final String titre;
  final List<_EntreePlus> entrees;
}

final _sectionsMembre = [
  _SectionPlus('Mon compte', [
    _EntreePlus('Ma carte', LucideIcons.idCard, DestinationNouvelle.carte,
        sousTitre: 'Carte numérique et QR'),
    _EntreePlus('Mon profil', LucideIcons.users, DestinationNouvelle.profil,
        sousTitre: 'Informations et photo'),
    _EntreePlus('Cotisations', LucideIcons.circleDollarSign,
        DestinationNouvelle.cotisations,
        sousTitre: '1 000 FCFA par mois'),
  ]),
  _SectionPlus('Contenus', [
    _EntreePlus('Média Chrétien', Icons.podcasts_rounded,
        DestinationNouvelle.mediaChretien,
        sousTitre: 'Parole Vivante, enseignements et directs',
        iconeMedia: true),
    _EntreePlus(
        'Librairie', LucideIcons.shoppingBag, DestinationNouvelle.librairie,
        sousTitre: 'Livres de prière & ouvrages'),
  ]),
  _SectionPlus('Aide et réglages', [
    _EntreePlus('Démarche', LucideIcons.fileText, DestinationNouvelle.demarche,
        sousTitre: 'Absences, autorisations et requêtes'),
    _EntreePlus('Aide', LucideIcons.helpCircle, DestinationNouvelle.aide,
        sousTitre: 'FAQ et support technique'),
    _EntreePlus(
        'Paramètres', LucideIcons.settings, DestinationNouvelle.parametres,
        sousTitre: 'Accessibilité et réglages du compte'),
  ]),
];

final _sectionsAdmin = [
  _SectionPlus('Administration', [
    _EntreePlus(
        'Statistiques', LucideIcons.barChart3, DestinationNouvelle.statistiques,
        sousTitre: 'Membres, présences, cotisations par période'),
    _EntreePlus(
        'Membres et Bureau', LucideIcons.users, DestinationNouvelle.structure,
        sousTitre: 'Bureau, membres, établissements, liaison'),
    _EntreePlus('Nos établissements', Icons.apartment_outlined,
        DestinationNouvelle.etablissements,
        sousTitre: 'Cellules et établissements'),
    _EntreePlus('Élections', LucideIcons.vote, DestinationNouvelle.elections,
        sousTitre: 'Élections de la structure'),
    _EntreePlus('Mes fonctions', Icons.work_outline_rounded,
        DestinationNouvelle.fonctions,
        sousTitre: 'Responsabilités et affectations actives'),
  ]),
  _SectionPlus('Aide et réglages', [
    _EntreePlus('Aide', LucideIcons.helpCircle, DestinationNouvelle.aide,
        sousTitre: 'FAQ et support technique'),
    _EntreePlus(
        'Paramètres', LucideIcons.settings, DestinationNouvelle.parametres,
        sousTitre: 'Accessibilité et réglages du compte'),
  ]),
];

class PagePlus extends StatelessWidget {
  const PagePlus({
    super.key,
    required this.onNaviguer,
    this.role,
    this.membre,
    this.nonLus,
    this.notificationsNonLues,
    this.onRecherche,
    this.onAssistant,
    this.modeAdmin = false,
    this.estAdmin = false,
    this.onBasculeEspace,
    this.onDeconnexion,
  });
  final void Function(DestinationNouvelle destination) onNaviguer;
  final RoleCompte? role;
  final Member? membre;
  final ValueListenable<int>? nonLus;
  final ValueListenable<int>? notificationsNonLues;
  final VoidCallback? onRecherche;
  final VoidCallback? onAssistant;

  /// Espace admin actif, menu admin séparé.
  final bool modeAdmin;

  /// Compte administrateur, porte de bascule visible.
  final bool estAdmin;
  final void Function(bool admin)? onBasculeEspace;
  final VoidCallback? onDeconnexion;

  List<_SectionPlus> get _sectionsVisibles {
    final r = role ?? RoleCompte.membre;
    final source = modeAdmin ? _sectionsAdmin : _sectionsMembre;
    return [
      for (final section in source)
        if (section.entrees.any((e) => destinationAutorisee(r, e.destination)))
          _SectionPlus(section.titre, [
            for (final e in section.entrees)
              if (destinationAutorisee(r, e.destination)) e,
          ]),
    ];
  }

  @override
  Widget build(BuildContext context) {
    final sections = _sectionsVisibles;
    var rang = 0;
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        16 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Cascade(
          rang: rang++,
          child: Row(children: [
            Expanded(
              child: Text(
                modeAdmin ? tr('Plus, admin') : tr('Menu'),
                style: TextStyle(
                  fontSize: 26,
                  fontWeight: FontWeight.w900,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            if (onRecherche != null)
              Material(
                color: CouleursTheme.pastille(context),
                shape: const CircleBorder(),
                child: InkWell(
                  customBorder: const CircleBorder(),
                  onTap: onRecherche,
                  child: SizedBox(
                    width: 44,
                    height: 44,
                    child: Icon(
                      LucideIcons.search,
                      size: 21,
                      color: CouleursTheme.accentIcone(context),
                    ),
                  ),
                ),
              ),
          ]),
        ),
        if (estAdmin && onBasculeEspace != null) ...[
          const SizedBox(height: 14),
          Cascade(
            rang: rang++,
            child: _PorteEspace(
              modeAdmin: modeAdmin,
              onTap: () => onBasculeEspace!(!modeAdmin),
            ),
          ),
        ],
        for (final section in sections) ...[
          const SizedBox(height: 22),
          Cascade(
            rang: rang++,
            child: TitreSmart(tr(section.titre)),
          ),
          const SizedBox(height: 10),
          Cascade(
            rang: rang++,
            child: CarteSmart(
              padding: EdgeInsets.zero,
              child: Column(
                children: [
                  for (var i = 0; i < section.entrees.length; i++) ...[
                    if (i > 0)
                      Divider(
                        height: 1,
                        indent: 68,
                        color: CouleursTheme.ligne(context),
                      ),
                    _LignePlus(
                      entree: section.entrees[i],
                      onTap: () => onNaviguer(section.entrees[i].destination),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ],
        if (onDeconnexion != null) ...[
          const SizedBox(height: 22),
          Cascade(
            rang: rang++,
            child: CarteSmart(
              onTap: onDeconnexion,
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              child: Row(children: [
                const IconeDouce(LucideIcons.logOut),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    tr('Se déconnecter'),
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
        ],
      ],
    );
  }
}

/// Porte unique de bascule membre admin, héros bleu
/// profond, libellé entier, une seule entrée.
class _PorteEspace extends StatelessWidget {
  const _PorteEspace({required this.modeAdmin, required this.onTap});
  final bool modeAdmin;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      borderRadius: BorderRadius.circular(20),
      child: InkWell(
        borderRadius: BorderRadius.circular(20),
        onTap: onTap,
        child: Container(
          key: const ValueKey('porteEspace'),
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [
                PaletteNouvelle.bleuProfond,
                PaletteNouvelle.bleu,
                PaletteNouvelle.bleuDoux,
              ],
            ),
            borderRadius: BorderRadius.circular(20),
          ),
          child: Row(children: [
            Container(
              width: 46,
              height: 46,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: Colors.white.withValues(alpha: 0.18),
                borderRadius: BorderRadius.circular(15),
              ),
              child: Icon(
                modeAdmin ? LucideIcons.home : LucideIcons.shieldCheck,
                color: Colors.white,
                size: 23,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    modeAdmin ? tr('Espace membre') : tr('Espace admin'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 16,
                      fontWeight: FontWeight.w900,
                    ),
                  ),
                  Text(
                    modeAdmin
                        ? tr('Accueil, Bible, camps, ma carte')
                        : tr('Tableau, membres, finances, scan'),
                    style: TextStyle(
                      color: Colors.white.withValues(alpha: 0.88),
                      fontSize: 13,
                    ),
                  ),
                ],
              ),
            ),
            const Icon(LucideIcons.chevronRight, color: Colors.white),
          ]),
        ),
      ),
    );
  }
}

class _LignePlus extends StatelessWidget {
  const _LignePlus({required this.entree, required this.onTap});
  final _EntreePlus entree;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(20),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
        child: Row(
          children: [
            if (entree.iconeMedia)
              const IconeMediaChretien(taille: 42)
            else
              IconeDouce(entree.icone),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr(entree.titre),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 1),
                  Text(
                    tr(entree.sousTitre),
                    style: TextStyle(
                        fontSize: 13, color: CouleursTheme.doux(context)),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 6),
            Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
          ],
        ),
      ),
    );
  }
}
