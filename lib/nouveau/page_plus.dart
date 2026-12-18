// Page Plus, refonte smart finale, 17 déc. 2026.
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
import 'avatar_membre.dart';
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
    _EntreePlus('Cotisations', LucideIcons.circleDollarSign,
        DestinationNouvelle.cotisations,
        sousTitre: '1 000 FCFA par mois'),
    _EntreePlus(
        'Abonnement', LucideIcons.creditCard, DestinationNouvelle.abonnement,
        sousTitre: 'Statut, renouvellement et historique'),
    _EntreePlus('Mes présences', LucideIcons.calendarCheck,
        DestinationNouvelle.presences,
        sousTitre: 'Historique de participation aux réunions'),
    _EntreePlus(
        'Mes documents', LucideIcons.folderDown, DestinationNouvelle.documents,
        sousTitre: 'Attestations, reçus et fichiers officiels'),
    _EntreePlus('Journal personnel', Icons.note_alt_outlined,
        DestinationNouvelle.journal,
        sousTitre: 'Notes personnelles'),
    _EntreePlus('Mes résultats scolaires', LucideIcons.graduationCap,
        DestinationNouvelle.resultatsScolaires,
        sousTitre: 'Résultats scolaires'),
  ]),
  _SectionPlus('Vie spirituelle', [
    _EntreePlus(
        'Média Chrétien', LucideIcons.radio, DestinationNouvelle.mediaChretien,
        sousTitre: 'Parole Vivante, enseignements et directs',
        iconeMedia: true),
    _EntreePlus(
        'Jeux bibliques', LucideIcons.trophy, DestinationNouvelle.competitions,
        sousTitre: 'Quiz, duels et défis de cellule'),
    _EntreePlus(
        'Chaîne de prière', LucideIcons.link, DestinationNouvelle.chainePriere,
        sousTitre: 'Prier ensemble'),
    _EntreePlus('Don et entraide', LucideIcons.handHeart,
        DestinationNouvelle.donEntraide,
        sousTitre: 'Donner et demander aide'),
    _EntreePlus('Croissance spirituelle', LucideIcons.sprout,
        DestinationNouvelle.croissance,
        sousTitre: 'Méditations, enseignements et suivi'),
    _EntreePlus('Encadrement', LucideIcons.users, DestinationNouvelle.suivi,
        sousTitre: 'Encadrement spirituel'),
    _EntreePlus(
        'Méditation', LucideIcons.bookOpen, DestinationNouvelle.meditation,
        sousTitre: 'Méditation du jour'),
  ]),
  _SectionPlus('Structure', [
    _EntreePlus('Notre structure', LucideIcons.church, DestinationNouvelle.structure,
        sousTitre: 'Former pour mieux servir'),
    _EntreePlus('Le Bureau', LucideIcons.briefcase, DestinationNouvelle.bureau,
        sousTitre: 'Bureau de la structure'),
    _EntreePlus('Nos établissements', Icons.apartment_outlined,
        DestinationNouvelle.etablissements,
        sousTitre: 'Cellules et établissements'),
    _EntreePlus('Élections', LucideIcons.vote, DestinationNouvelle.elections,
        sousTitre: 'Élections de la structure'),
    _EntreePlus(
        'Librairie', LucideIcons.shoppingBag, DestinationNouvelle.librairie,
        sousTitre: 'Livres de prière & ouvrages'),
    _EntreePlus(
        'Mes fonctions', LucideIcons.briefcase, DestinationNouvelle.fonctions,
        sousTitre: 'Responsabilités et affectations actives'),
    _EntreePlus(
        'Scan accueil', LucideIcons.scanLine, DestinationNouvelle.scanAccueil,
        sousTitre: 'Présences, scan'),
    _EntreePlus(
        'Opportunité', Icons.lightbulb_outline, DestinationNouvelle.opportunite,
        sousTitre: 'Opportunités'),
  ]),
  _SectionPlus('Aide et réglages', [
    _EntreePlus(
        'Nouveautés', LucideIcons.sparkles, DestinationNouvelle.nouveautes,
        sousTitre: 'Refonte smart et fonctions ajoutées'),
    _EntreePlus(
        'Hors ligne', LucideIcons.wifiOff, DestinationNouvelle.horsLigne,
        sousTitre: 'Bible, prière, carte et camp sans réseau'),
    _EntreePlus('Accessibilité', LucideIcons.accessibility,
        DestinationNouvelle.accessibilite,
        sousTitre: 'Gros textes, contraste, grandes touches'),
    _EntreePlus('Démarche administrative', LucideIcons.fileText,
        DestinationNouvelle.demarche,
        sousTitre: 'Absences, autorisations et requêtes'),
    _EntreePlus(
        'Aide et contact', LucideIcons.helpCircle, DestinationNouvelle.aide,
        sousTitre: 'FAQ et support technique'),
    _EntreePlus(
        'Paramètres', LucideIcons.settings, DestinationNouvelle.parametres,
        sousTitre: 'Réglages du compte'),
    _EntreePlus('À propos', LucideIcons.info, DestinationNouvelle.aPropos,
        sousTitre: 'CONNEXION PROPHÉTIQUE'),
  ]),
];

final _sectionsAdmin = [
  _SectionPlus('Administration', [
    _EntreePlus('Tableau de bord', LucideIcons.layoutDashboard,
        DestinationNouvelle.espaceStructure,
        sousTitre: 'Actions requises et chiffres du moment'),
    _EntreePlus(
        'Statistiques', LucideIcons.barChart3, DestinationNouvelle.statistiques,
        sousTitre: 'Membres, présences, cotisations par période'),
    _EntreePlus(
        'Membres et Bureau', LucideIcons.users, DestinationNouvelle.structure,
        sousTitre: 'Bureau, membres, établissements, liaison'),
    _EntreePlus('Nos établissements', Icons.apartment_outlined,
        DestinationNouvelle.etablissements,
        sousTitre: 'Cellules et établissements'),
    _EntreePlus(
        'Scan accueil', LucideIcons.scanLine, DestinationNouvelle.scanAccueil,
        sousTitre: 'Présences, scan des cartes'),
    _EntreePlus('Camps', LucideIcons.tent, DestinationNouvelle.camps,
        sousTitre: 'Inscriptions, programme, badges'),
    _EntreePlus('Élections', LucideIcons.vote, DestinationNouvelle.elections,
        sousTitre: 'Élections de la structure'),
    _EntreePlus(
        'Mes fonctions', LucideIcons.briefcase, DestinationNouvelle.fonctions,
        sousTitre: 'Responsabilités et affectations actives'),
  ]),
  _SectionPlus('Aide et réglages', [
    _EntreePlus(
        'Nouveautés', LucideIcons.sparkles, DestinationNouvelle.nouveautes,
        sousTitre: 'Refonte smart et fonctions ajoutées'),
    _EntreePlus('Accessibilité', LucideIcons.accessibility,
        DestinationNouvelle.accessibilite,
        sousTitre: 'Gros textes, contraste, grandes touches'),
    _EntreePlus(
        'Aide et contact', LucideIcons.helpCircle, DestinationNouvelle.aide,
        sousTitre: 'FAQ et support technique'),
    _EntreePlus(
        'Paramètres', LucideIcons.settings, DestinationNouvelle.parametres,
        sousTitre: 'Réglages du compte'),
    _EntreePlus('À propos', LucideIcons.info, DestinationNouvelle.aPropos,
        sousTitre: 'CONNEXION PROPHÉTIQUE'),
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
        if (membre != null) ...[
          const SizedBox(height: 14),
          Cascade(
            rang: rang++,
            child: CarteSmart(
              onTap: () => onNaviguer(DestinationNouvelle.profil),
              padding: const EdgeInsets.all(12),
              child: Row(children: [
                AvatarMembre(membre, radius: 26),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        membre!.name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.encre(context),
                        ),
                      ),
                      Text(
                        '${tr('Voir mon profil')} · ${membre!.matricule}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 12.5,
                          color: CouleursTheme.doux(context),
                        ),
                      ),
                    ],
                  ),
                ),
                Icon(LucideIcons.chevronRight,
                    color: CouleursTheme.doux(context)),
              ]),
            ),
          ),
        ],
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
        if (onAssistant != null) ...[
          const SizedBox(height: 14),
          Cascade(
            rang: rang++,
            child: CarteSmart(
              onTap: onAssistant,
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              child: Row(children: [
                const IconeDouce(LucideIcons.sparkles),
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    tr('Assistant CP'),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ),
                Icon(LucideIcons.chevronRight,
                    color: CouleursTheme.doux(context)),
              ]),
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
