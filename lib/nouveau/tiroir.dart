// Tiroir de la nouvelle coquille, tranche T1, 26 nov. 2026.
// Plat et blanc façon Facebook, 70 % de largeur, 272 px au plus.
// En haut la carte de membre visuelle, puis la recherche qui
// filtre les entrées localement, sans appel serveur, puis les
// groupes Mon espace et Au quotidien, puis Paramètres, À propos
// et Se déconnecter. Les données du membre viennent de la session.
import 'dart:math' as math;

import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../app_models.dart' show Member;
import 'avatar_membre.dart';
import 'destinations.dart';
import 'icones_exactes.dart';
import 'modeles_t15.dart';
import 'palette.dart';
import 'roles_acces.dart';

/// Pastille dorée « En attente de validation », T15, sur la
/// carte du tiroir.
class BadgeCarteEnAttente extends StatelessWidget {
  const BadgeCarteEnAttente({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: PaletteNouvelle.or,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(LucideIcons.clock,
              size: 14, color: PaletteNouvelle.bleuNuit),
          SizedBox(width: 6),
          Flexible(
            child: Text(
              tr('En attente de validation'),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                color: PaletteNouvelle.bleuNuit,
                fontSize: 12,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _Entree {
  const _Entree(this.titre, this.icone, this.destination, {this.iconeWidget});
  /// Clé française, traduite par tr() à l'affichage seulement,
  /// sinon la bascule de langue ne la retraduit pas.
  final String titre;
  final IconData? icone;
  final DestinationNouvelle destination;

  /// Icône exacte de la maquette, prioritaire sur [icone].
  final Widget? iconeWidget;
}

// 9 déc. 2026, décision d'Axel : Mon profil sort du tiroir,
// Ma carte prend sa place et ouvre la carte de membre. Mon
// profil reste atteint par la photo de l'en-tête.
final _entreesMonEspace = [
  _Entree('Ma carte', LucideIcons.idCard, DestinationNouvelle.carte),
  _Entree('Journal personnel', LucideIcons.bookOpen, DestinationNouvelle.journal),
  _Entree(
    'Opportunité',
    LucideIcons.search,
    DestinationNouvelle.opportunite,
    iconeWidget:
        const IconeLoupeHorloge(taille: 18),
  ),
  _Entree('Encadrement', LucideIcons.heart, DestinationNouvelle.suivi),
  _Entree('Démarche administrative', LucideIcons.fileText, DestinationNouvelle.demarche),
  _Entree('Mes résultats scolaires', LucideIcons.graduationCap, DestinationNouvelle.resultatsScolaires),
];

final _entreesQuotidien = [
  _Entree('Méditation', LucideIcons.sun, DestinationNouvelle.meditation),
  _Entree(
    'Chaîne de prière',
    // 6 déc. 2026 : la main de prière ne convenait pas,
    // retour à la chaîne par défaut, décision d'Axel.
    LucideIcons.link,
    DestinationNouvelle.chainePriere,
  ),
  _Entree('Élections', LucideIcons.vote, DestinationNouvelle.elections),
  _Entree('Don et entraide', LucideIcons.heartHandshake, DestinationNouvelle.donEntraide),
];

final _entreesBas = [
  _Entree('Paramètres', LucideIcons.settings, DestinationNouvelle.parametres),
  _Entree('À propos', LucideIcons.info, DestinationNouvelle.aPropos),
];

class TiroirNouveau extends StatefulWidget {
  const TiroirNouveau({
    super.key,
    required this.membre,
    required this.onNaviguer,
    this.onDeconnexion,
    this.etatCarte,
    this.role,
  });

  /// Rôle du compte, lot C : entrées filtrées, visiteur
  /// public seulement, aucune carte de membre affichée.
  final RoleCompte? role;
  final Member? membre;
  final void Function(DestinationNouvelle destination) onNaviguer;
  final VoidCallback? onDeconnexion;

  /// État de la carte, T15. Sans lui, la carte s'affiche
  /// comme avant, sans verrou ni badge.
  final EtatCarte? etatCarte;

  @override
  State<TiroirNouveau> createState() => _TiroirNouveauState();
}

class _TiroirNouveauState extends State<TiroirNouveau> {
  String _recherche = '';

  RoleCompte get _role => widget.role ?? RoleCompte.membre;

  List<_Entree> _autorisees(List<_Entree> entrees) => [
        for (final e in entrees)
          if (destinationAutorisee(_role, e.destination)) e,
      ];

  List<_Entree> get _filtrees {
    final toutes = _autorisees(
        [..._entreesMonEspace, ..._entreesQuotidien, ..._entreesBas]);
    final q = _recherche.trim().toLowerCase();
    if (q.isEmpty) return toutes;
    return toutes.where((e) => tr(e.titre).toLowerCase().contains(q)).toList();
  }

  void _aller(DestinationNouvelle destination) {
    Navigator.of(context).pop();
    widget.onNaviguer(destination);
  }

  @override
  Widget build(BuildContext context) {
    final largeur = MediaQuery.sizeOf(context).width;
    final filtrees = _filtrees;
    final rechercheActive = _recherche.trim().isNotEmpty;
    return Drawer(
      width: math.min(largeur * 0.7, 272),
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(),
      child: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
          // Lot C : pas de carte de membre pour un visiteur,
          // il n'en a pas. L'invitation vit sur l'accueil.
          if (!_role.estVisiteur)
            _CarteMembre(
              membre: widget.membre,
              onTap: () => _aller(DestinationNouvelle.carte),
              etatCarte: widget.etatCarte,
            ),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 12, 12, 4),
            child: TextField(
              decoration: InputDecoration(
                hintText: tr('Rechercher…'),
                prefixIcon: Icon(LucideIcons.search,
                    color: CouleursTheme.doux(context)),
                filled: true,
                fillColor: CouleursTheme.fond(context),
                contentPadding: const EdgeInsets.symmetric(vertical: 0, horizontal: 12),
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(20),
                  borderSide: BorderSide.none,
                ),
              ),
              onChanged: (v) => setState(() => _recherche = v),
            ),
          ),
          if (rechercheActive)
            ...filtrees.map((e) => _TuileEntree(e, onTap: () => _aller(e.destination)))
          else ...[
            if (_autorisees(_entreesMonEspace).isNotEmpty) ...[
              _TitreGroupe(tr('Mon espace')),
              ..._autorisees(_entreesMonEspace)
                  .map((e) => _TuileEntree(e, onTap: () => _aller(e.destination))),
            ],
            if (_autorisees(_entreesQuotidien).isNotEmpty) ...[
              _TitreGroupe(tr('Au quotidien')),
              ..._autorisees(_entreesQuotidien)
                  .map((e) => _TuileEntree(e, onTap: () => _aller(e.destination))),
            ],
            const Divider(height: 1),
            ..._autorisees(_entreesBas)
                .map((e) => _TuileEntree(e, onTap: () => _aller(e.destination))),
          ],
          const Divider(height: 1),
          ListTile(
            leading: Icon(LucideIcons.logOut,
                color: CouleursTheme.encre(context)),
            title: Text(tr('Se déconnecter')),
            onTap: () {
              Navigator.of(context).pop();
              widget.onDeconnexion?.call();
            },
          ),
          ],
        ),
      ),
    );
  }
}

class _TitreGroupe extends StatelessWidget {
  const _TitreGroupe(this.titre);
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 4),
      child: Text(
        titre,
        style: TextStyle(
          fontSize: 13,
          fontWeight: FontWeight.w700,
          color: CouleursTheme.doux(context),
        ),
      ),
    );
  }
}

class _TuileEntree extends StatelessWidget {
  const _TuileEntree(this.entree, {required this.onTap});
  final _Entree entree;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return ListTile(
      // Icône comme les lignes du menu Plus : pastille du
      // thème, 36 px, bordure du thème, icône 18 px en or
      // d'icône du thème. La pastille fixe claire et la
      // couleur bronze fixe ne suivaient pas le thème
      // sombre, la pastille restait claire et l'icône
      // sombre quand celles du Plus passaient au sombre
      // et à l'or vif, 5 déc. 2026.
      leading: Container(
        width: 36,
        height: 36,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: CouleursTheme.pastille(context),
          border: Border.all(color: CouleursTheme.ligne(context)),
          borderRadius: BorderRadius.circular(10),
        ),
        child: entree.iconeWidget ??
            (entree.icone == null
                ? const SizedBox.shrink()
                : Icon(entree.icone!,
                    color: CouleursTheme.orIcone(context), size: 18)),
      ),
      // Point 8, 8 déc. 2026 : le libellé tient sur une seule
      // ligne, sans couper le mot. Police 14 px et ajustement
      // automatique vers le bas quand le tiroir est étroit.
      // « Démarche administrative » coupait en deux lignes.
      // L'ajustement ne grossit jamais, il réduit seulement.
      title: FittedBox(
        fit: BoxFit.scaleDown,
        alignment: Alignment.centerLeft,
        child: Text(
          tr(entree.titre),
          maxLines: 1,
          softWrap: false,
          style: TextStyle(
            fontSize: 14,
            color: CouleursTheme.encre(context),
          ),
        ),
      ),
      onTap: onTap,
    );
  }
}

/// Carte de membre visuelle en haut du tiroir, bleu nuit et or.
/// Toucher vers Ma carte, visuel seul, jamais vers Mon profil,
/// correction d'Axel du 26 nov. 12 h 46. Établissement sans
/// valeur : « à confirmer ».
/// T15 : verrouillée, la carte s'assombrit avec un cadenas doré ;
/// en attente de validation, elle porte la pastille dorée.
class _CarteMembre extends StatelessWidget {
  const _CarteMembre({
    required this.membre,
    required this.onTap,
    this.etatCarte,
  });
  final Member? membre;
  final VoidCallback onTap;
  final EtatCarte? etatCarte;

  @override
  Widget build(BuildContext context) {
    final m = membre;
    final etat = etatCarte;
    return InkWell(
      onTap: onTap,
      child: Stack(
        children: [
          Container(
            color: PaletteNouvelle.bleuNuit,
            padding: const EdgeInsets.fromLTRB(16, 48, 16, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    AvatarMembre(m, radius: 24),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            m?.name ?? '',
                            // Lot 7, diagnostic 10 déc. 2026 : tiroir
                            // de 224 px, nom tronqué à 320 px. Deux
                            // lignes au maximum, avec ellipsis.
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                              color: Colors.white,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            m?.matricule ?? '',
                            style: const TextStyle(
                                fontSize: 13, color: PaletteNouvelle.or),
                          ),
                        ],
                      ),
                    ),
                    if (m != null &&
                        m.matricule.isNotEmpty &&
                        etat != EtatCarte.verrouillee)
                      DecoratedBox(
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(6),
                          border: Border.all(
                            color:
                                PaletteNouvelle.or.withValues(alpha: 0.55),
                            width: 0.75,
                          ),
                        ),
                        child: ClipRRect(
                          borderRadius: BorderRadius.circular(6),
                          child: Padding(
                            padding: const EdgeInsets.all(2),
                            child: QrImageView(
                              data: m.matricule,
                              size: 44,
                              padding: EdgeInsets.zero,
                              backgroundColor: Colors.white,
                              eyeStyle: const QrEyeStyle(
                                eyeShape: QrEyeShape.square,
                                color: Colors.black,
                              ),
                              dataModuleStyle: const QrDataModuleStyle(
                                dataModuleShape: QrDataModuleShape.square,
                                color: Colors.black,
                              ),
                              gapless: true,
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  m == null || m.etab.isEmpty ? tr('à confirmer') : m.etab,
                  style: const TextStyle(fontSize: 13, color: Colors.white70),
                ),
                const SizedBox(height: 2),
                Text(
                  m == null ? '' : 'Membre depuis ${m.anneeAffichee}',
                  style: const TextStyle(fontSize: 13, color: Colors.white70),
                ),
                const SizedBox(height: 8),
                if (etat != EtatCarte.verrouillee)
                  Text(
                    tr('Ma carte'),
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: PaletteNouvelle.or,
                    ),
                  ),
              ],
            ),
          ),
          if (etat == EtatCarte.verrouillee)
            Positioned.fill(
              child: IgnorePointer(
                child: Container(
                  color: Colors.black.withValues(alpha: 0.55),
                  // Cadenas et libellé ancrés en bas à gauche,
                  // à la place de « Ma carte » : ils ne recouvrent
                  // plus le matricule, lot B, 4 déc. 2026.
                  child: Align(
                    alignment: Alignment.bottomLeft,
                    child: Padding(
                      padding: const EdgeInsets.only(left: 16, bottom: 12),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Icon(LucideIcons.lock,
                              color: PaletteNouvelle.or, size: 16),
                          const SizedBox(width: 6),
                          Text(
                            tr('Carte verrouillée'),
                            style: TextStyle(
                              color: PaletteNouvelle.or,
                              fontSize: 13,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          if (etat == EtatCarte.enAttente)
            const Positioned(
              top: 34,
              left: 0,
              right: 0,
              child: IgnorePointer(
                child: Center(child: BadgeCarteEnAttente()),
              ),
            ),
        ],
      ),
    );
  }
}
