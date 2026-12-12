// Page Plus de la nouvelle coquille, tranche T1, 26 nov. 2026.
// 3 sections thématiques, maquette carte du 8 déc. 2026 :
// Vie spirituelle & communauté, Mon parcours & ma structure,
// Compte & démarches. Chaque entrée porte un sous-titre.
// La carte de membre n'est pas dans Plus, elle vit dans
// le tiroir, c'est une erreur de la maquette corrigée ici.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'destinations.dart';
import 'icone_media.dart';
import 'roles_acces.dart';
import 'palette.dart';

class _EntreePlus {
  const _EntreePlus(this.titre, this.icone, this.destination,
      {required this.sousTitre, this.iconeMedia = false, this.iconeScan = false});
  /// Clé française, traduite par tr() à l'affichage seulement,
  /// sinon la bascule de langue ne la retraduit pas.
  final String titre;
  final IconData icone;
  final DestinationNouvelle destination;

  /// Icône MC Média Chrétien à la place du glyphe, 11 déc.
  /// 2026. Le monogramme SVG porte sa propre tuile.
  final bool iconeMedia;
  final bool iconeScan;
  /// Clé française du sous-titre, même règle que [titre].
  final String sousTitre;
}

class _SectionPlus {
  const _SectionPlus(this.titre, this.entrees);
  final String titre;
  final List<_EntreePlus> entrees;
}

final _sectionsPlus = [
  _SectionPlus('Vie spirituelle & communauté', [
    _EntreePlus('Croissance spirituelle', LucideIcons.sprout,
        DestinationNouvelle.croissance,
        sousTitre: 'Méditations, enseignements et suivi'),
    // Librairie déplacée de la barre du bas vers Plus,
    // maquette validée le 11 déc. 2026, Camps prend sa
    // place au centre de la barre. Une seule entrée.
    _EntreePlus('Média Chrétien', LucideIcons.radio,
        DestinationNouvelle.mediaChretien,
        sousTitre: 'Parole Vivante, enseignements et directs',
        iconeMedia: true),
    _EntreePlus('Librairie', LucideIcons.shoppingBag,
        DestinationNouvelle.librairie,
        sousTitre: 'Livres de prière & ouvrages'),
    _EntreePlus('Jeux bibliques', LucideIcons.trophy,
        DestinationNouvelle.competitions,
        sousTitre: 'Quiz, duels et défis de cellule'),
  ]),
  _SectionPlus('Mon parcours & ma structure', [
    _EntreePlus('Mes fonctions', LucideIcons.briefcase,
        DestinationNouvelle.fonctions,
        sousTitre: 'Responsabilités et affectations actives'),
    _EntreePlus('Mes présences', LucideIcons.calendarCheck,
        DestinationNouvelle.presences,
        sousTitre: 'Historique de participation aux réunions'),
    _EntreePlus('Mes documents', LucideIcons.folderDown,
        DestinationNouvelle.documents,
        sousTitre: 'Attestations, reçus et fichiers officiels'),
    _EntreePlus('Espace structure', LucideIcons.shieldCheck,
        DestinationNouvelle.espaceStructure,
        sousTitre: 'Administration et gestion des membres'),
  ]),
  _SectionPlus('Compte & démarches', [
    _EntreePlus('Abonnement', LucideIcons.creditCard,
        DestinationNouvelle.abonnement,
        sousTitre: 'Cotisations et renouvellement annuel'),
    _EntreePlus('Démarche administrative', LucideIcons.fileText,
        DestinationNouvelle.demarche,
        sousTitre: 'Absences, autorisations et requêtes'),
    _EntreePlus('Aide et contact', LucideIcons.helpCircle,
        DestinationNouvelle.aide,
        sousTitre: 'FAQ et support technique'),
    // Lot D, 11 déc. 2026 : scan de carte hors ligne, entrée
    // visible pour le rôle accueil et la structure seulement,
    // filtrée par destinationAutorisee comme le reste.
    _EntreePlus('Scan accueil', LucideIcons.scanLine,
        DestinationNouvelle.scanAccueil,
        sousTitre: 'Présences par carte, même sans connexion',
        iconeScan: true),
  ]),
];

class PagePlus extends StatelessWidget {
  const PagePlus({super.key, required this.onNaviguer, this.role});
  final void Function(DestinationNouvelle destination) onNaviguer;

  /// Rôle du compte, lot C : les entrées fermées à ce rôle
  /// disparaissent, visiteur public seulement, scan réservé
  /// à l'accueil. Sans rôle, membre supposé, comme avant.
  final RoleCompte? role;

  List<_SectionPlus> get _sectionsVisibles {
    final r = role ?? RoleCompte.membre;
    return [
      for (final section in _sectionsPlus)
        if (section.entrees
            .any((e) => destinationAutorisee(r, e.destination)))
          _SectionPlus(section.titre, [
            for (final e in section.entrees)
              if (destinationAutorisee(r, e.destination)) e,
          ]),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.only(
          top: 8, bottom: 8 + MediaQuery.paddingOf(context).bottom),
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 4),
          child: Text(
            tr('Plus'),
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 12),
          child: Text(
            tr('Services, vie communautaire et paramètres'),
            style: TextStyle(fontSize: 12, color: CouleursTheme.doux(context)),
          ),
        ),
        for (final section in _sectionsVisibles) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(17, 12, 16, 6),
            child: Text(
              tr(section.titre).toUpperCase(),
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                letterSpacing: 1.0,
                color: CouleursTheme.doux(context),
              ),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Container(
              decoration: BoxDecoration(
                color: CouleursTheme.carte(context),
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: CouleursTheme.ligne(context)),
              ),
              child: Column(
                children: [
                  for (var i = 0; i < section.entrees.length; i++) ...[
                    if (i > 0)
                      Divider(
                        height: 1,
                        indent: 56,
                        color: CouleursTheme.ligne(context),
                      ),
                    _LignePlus(
                      entree: section.entrees[i],
                      onTap: () =>
                          onNaviguer(section.entrees[i].destination),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ],
      ],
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
      borderRadius: BorderRadius.circular(16),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Row(
          children: [
            if (entree.iconeMedia)
              const IconeMediaChretien(taille: 36)
            else
              Container(
                width: 36,
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: CouleursTheme.pastille(context),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: entree.iconeScan
                    ? IconeScanAccueil(
                        taille: 20,
                        couleur: CouleursTheme.orTexte(context))
                    : Icon(entree.icone,
                        color: CouleursTheme.orTexte(context), size: 18),
              ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr(entree.titre),
                    style: TextStyle(
                      fontSize: 13.5,
                      fontWeight: FontWeight.w600,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 1),
                  Text(
                    tr(entree.sousTitre),
                    style: TextStyle(
                        fontSize: 11,
                        color: CouleursTheme.doux(context)),
                  ),
                ],
              ),
            ),
            Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
          ],
        ),
      ),
    );
  }
}
