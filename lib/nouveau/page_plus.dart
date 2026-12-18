// Page Plus, refonte smart 17 déc. 2026, maquette
// refonte-smart-maquette validée. Cinq groupes courts,
// Mon compte, Vie spirituelle, Média, Structure, Aide et
// réglages. Onze entrées membre gardées, plus Scan
// accueil pour le rôle accueil seulement, aucun doublon,
// aucune porte morte. Le groupe Échanges de la maquette
// devient Média, Messagerie et Notifications vivent déjà
// dans l'en-tête, les remettre ici serait un doublon.
// La carte de membre vit dans le tiroir, pas dans Plus.
// Cartes blanches, bleu e-System #1877F2 en accent.
import 'package:flutter/foundation.dart';
import '../app_models.dart' show Member;
import '../i18n.dart';
import 'avatar_membre.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'destinations.dart';
import 'icone_media.dart';
import 'roles_acces.dart';
import 'palette.dart';

/// Bleu e-System, refonte smart, accent seulement.
const _bleuSmart = Color(0xFF1877F2);

class _EntreePlus {
  const _EntreePlus(this.titre, this.icone, this.destination,
      {required this.sousTitre, this.iconeMedia = false});

  /// Clé française, traduite par tr() à l'affichage seulement,
  /// sinon la bascule de langue ne la retraduit pas.
  final String titre;
  final IconData icone;
  final DestinationNouvelle destination;

  /// Icône MC Média Chrétien à la place du glyphe, 11 déc.
  /// 2026. Le monogramme SVG porte sa propre tuile.
  final bool iconeMedia;

  /// Clé française du sous-titre, même règle que [titre].
  final String sousTitre;
}

class _SectionPlus {
  const _SectionPlus(this.titre, this.entrees);
  final String titre;
  final List<_EntreePlus> entrees;
}

final _sectionsPlus = [
  _SectionPlus('Mon compte', [
    _EntreePlus('Ma carte', LucideIcons.idCard, DestinationNouvelle.carte,
        sousTitre: 'Carte numérique et QR'),
    _EntreePlus('Mon profil', LucideIcons.user, DestinationNouvelle.profil,
        sousTitre: 'Voir mon profil'),
    _EntreePlus('Cotisations', LucideIcons.circleDollarSign,
        DestinationNouvelle.cotisations,
        sousTitre: '1 000 FCFA par mois'),
    _EntreePlus(
        'Abonnement', LucideIcons.creditCard, DestinationNouvelle.abonnement,
        sousTitre: 'Cotisation mensuelle et abonnement'),
    _EntreePlus('Mes présences', LucideIcons.calendarCheck,
        DestinationNouvelle.presences,
        sousTitre: 'Historique de participation aux réunions'),
    _EntreePlus(
        'Mes documents', LucideIcons.folderDown, DestinationNouvelle.documents,
        sousTitre: 'Attestations, reçus et fichiers officiels'),
    _EntreePlus('Journal personnel', LucideIcons.notebookPen,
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
  _SectionPlus('Échanges', [
    _EntreePlus(
        'Messagerie', LucideIcons.messageCircle, DestinationNouvelle.messagerie,
        sousTitre: 'Discussions et appels'),
    _EntreePlus(
        'Notifications', LucideIcons.bell, DestinationNouvelle.notifications,
        sousTitre: 'Alertes et rappels'),
  ]),
  _SectionPlus('Structure', [
    _EntreePlus('Espace structure', LucideIcons.shieldCheck,
        DestinationNouvelle.espaceStructure,
        sousTitre: 'Administration et gestion des membres'),
    _EntreePlus('Structure', LucideIcons.church, DestinationNouvelle.structure,
        sousTitre: 'Former pour mieux servir'),
    _EntreePlus('Le Bureau', LucideIcons.briefcase, DestinationNouvelle.bureau,
        sousTitre: 'Bureau de la structure'),
    _EntreePlus('Nos établissements', LucideIcons.building2,
        DestinationNouvelle.etablissements,
        sousTitre: 'Cellules et établissements'),
    _EntreePlus('Élections', LucideIcons.vote, DestinationNouvelle.elections,
        sousTitre: 'Élections de la structure'),
    _EntreePlus('Camps', LucideIcons.tent, DestinationNouvelle.camps,
        sousTitre: 'Camps et retraites'),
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
        'Opportunité', LucideIcons.lightbulb, DestinationNouvelle.opportunite,
        sousTitre: 'Opportunités'),
  ]),
  _SectionPlus('Aide et réglages', [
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

class PagePlus extends StatelessWidget {
  const PagePlus(
      {super.key,
      required this.onNaviguer,
      this.role,
      this.membre,
      this.nonLus,
      this.notificationsNonLues,
      this.onRecherche,
      this.onAssistant});
  final void Function(DestinationNouvelle destination) onNaviguer;

  /// Rôle du compte, lot C : les entrées fermées à ce rôle
  /// disparaissent, visiteur public seulement, scan réservé
  /// à l'accueil. Sans rôle, membre supposé, comme avant.
  final RoleCompte? role;
  final Member? membre;
  final ValueListenable<int>? nonLus;
  final ValueListenable<int>? notificationsNonLues;
  final VoidCallback? onRecherche;
  final VoidCallback? onAssistant;

  List<_SectionPlus> get _sectionsVisibles {
    final r = role ?? RoleCompte.membre;
    return [
      for (final section in _sectionsPlus)
        if (section.entrees.any((e) => destinationAutorisee(r, e.destination)))
          _SectionPlus(section.titre, [
            for (final e in section.entrees)
              if (destinationAutorisee(r, e.destination)) e,
          ]),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding:
          EdgeInsets.only(bottom: 8 + MediaQuery.paddingOf(context).bottom),
      children: [
        Container(
          color: CouleursTheme.carte(context),
          padding: const EdgeInsets.fromLTRB(16, 14, 16, 16),
          child: Column(children: [
            Row(children: [
              Expanded(
                  child: Text(tr('Menu'),
                      style: TextStyle(
                          fontSize: 24,
                          fontWeight: FontWeight.w800,
                          color: CouleursTheme.encre(context)))),
              if (onRecherche != null)
                Material(
                    color: PaletteNouvelle.bordure,
                    shape: const CircleBorder(),
                    child: InkWell(
                        customBorder: const CircleBorder(),
                        onTap: onRecherche,
                        child: const SizedBox(
                            width: 40,
                            height: 40,
                            child: Icon(LucideIcons.search, size: 21)))),
            ]),
            if (membre != null) ...[
              const SizedBox(height: 14),
              Material(
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(20),
                  elevation: 2,
                  shadowColor: Colors.black26,
                  child: InkWell(
                      borderRadius: BorderRadius.circular(20),
                      onTap: () => onNaviguer(DestinationNouvelle.profil),
                      child: Padding(
                          padding: const EdgeInsets.all(10),
                          child: Row(children: [
                            AvatarMembre(membre, radius: 26),
                            const SizedBox(width: 12),
                            Expanded(
                                child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                  Text(membre!.name,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(
                                          fontSize: 15,
                                          fontWeight: FontWeight.w700)),
                                  Text(
                                      '${tr('Voir mon profil')} · ${membre!.matricule}',
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: TextStyle(
                                          fontSize: 12.5,
                                          color: CouleursTheme.doux(context))),
                                ])),
                            Icon(LucideIcons.chevronRight,
                                color: CouleursTheme.doux(context)),
                          ])))),
            ],
            if (onAssistant != null) ...[
              const SizedBox(height: 8),
              Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton.icon(
                      onPressed: onAssistant,
                      icon: const Icon(LucideIcons.sparkles, size: 20),
                      label: Text(tr('Assistant CP')))),
            ],
          ]),
        ),
        for (final section in _sectionsVisibles) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 20, 16, 10),
            child: Text(
              tr(section.titre),
              style: TextStyle(
                fontSize: 17, fontWeight: FontWeight.w800, color: CouleursTheme.encre(context),
              ),
            ),
          ),
          Padding(
            padding: EdgeInsets.zero,
            child: Container(
              decoration: BoxDecoration(
                color: CouleursTheme.carte(context),
                borderRadius: BorderRadius.zero,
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
                      onTap: () => onNaviguer(section.entrees[i].destination),
                      compteur: section.entrees[i].destination ==
                              DestinationNouvelle.messagerie
                          ? nonLus
                          : section.entrees[i].destination ==
                                  DestinationNouvelle.notifications
                              ? notificationsNonLues
                              : null,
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
  const _LignePlus({required this.entree, required this.onTap, this.compteur});
  final _EntreePlus entree;
  final VoidCallback onTap;
  final ValueListenable<int>? compteur;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 11),
        child: Row(
          children: [
            if (entree.iconeMedia)
              const IconeMediaChretien(taille: 36)
            else
              Container(
                width: 40,
                height: 40,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: CouleursTheme.estSombre(context)
                      ? CouleursTheme.pastille(context)
                      : const Color(0xFFE7F0FE),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Icon(entree.icone, color: _bleuSmart, size: 18),
              ),
            const SizedBox(width: 14),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr(entree.titre),
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w600,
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
            if (compteur != null)
              ValueListenableBuilder<int>(
                  valueListenable: compteur!,
                  builder: (_, n, __) => n <= 0
                      ? const SizedBox.shrink()
                      : Container(
                          constraints:
                              const BoxConstraints(minWidth: 22, minHeight: 22),
                          padding: const EdgeInsets.symmetric(horizontal: 6),
                          decoration: BoxDecoration(
                              color: PaletteNouvelle.rougeBadge,
                              borderRadius: BorderRadius.circular(11)),
                          alignment: Alignment.center,
                          child: Text(n > 99 ? '99+' : '$n',
                              style: const TextStyle(
                                  color: Colors.white,
                                  fontSize: 11.5,
                                  fontWeight: FontWeight.w800)))),
            const SizedBox(width: 6),
            Icon(LucideIcons.chevronRight, color: CouleursTheme.doux(context)),
          ],
        ),
      ),
    );
  }
}
