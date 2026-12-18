// Onglet Connexion, désengorgement validé, 18 déc. 2026.
// Réseau social retiré de la surface : aucun fil, aucune
// publication sociale, aucun statut ni story, aucun
// compositeur Partager. Les écrans, les routes serveur et
// les données existantes ne sont pas supprimés.
// Connexion héberge seulement, en groupes courts, la
// prière, les témoignages validés, les membres et les
// cellules, l'encadrement, le Bureau, la croissance et
// les fonctions. Chaque entrée ouvre un écran réel.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import 'destinations.dart';
import 'modeles_connexion.dart';
import 'page_decouvrir.dart';
import 'palette.dart';
import 'smart.dart';

class PageConnexion extends StatelessWidget {
  const PageConnexion({
    super.key,
    required this.service,
    this.onRetour,
    this.onNaviguer,
    @Deprecated('Compositeur social retiré le 18 déc. 2026')
    this.onChoisirMedia,
    @Deprecated('Compositeur social retiré le 18 déc. 2026')
    this.onChoisirVerset,
    @Deprecated('Fil social retiré le 18 déc. 2026') this.filtreInitial,
  });

  /// Service existant, gardé pour Découvrir des membres.
  /// Aucun appel au fil social depuis cette page.
  final ServiceConnexion service;

  /// Retour vers l'accueil, fourni par la racine.
  final VoidCallback? onRetour;

  /// Navigation vers les destinations réelles de la
  /// coquille, chaîne de prière, témoignages validés,
  /// établissements, encadrement, Bureau, croissance,
  /// fonctions. Fourni par la racine en production.
  final void Function(DestinationNouvelle destination)? onNaviguer;

  /// Ancien compositeur, paramètres gardés pour ne pas
  /// casser les anciens appels. Ils ne sont plus utilisés.
  final Future<MediaChoisi?> Function(bool estVideo)? onChoisirMedia;
  final Future<VersetChoisi?> Function()? onChoisirVerset;
  final FiltreConnexion? filtreInitial;

  void _ouvrirDecouvrir(BuildContext context) {
    Navigator.of(context).push(
      MaterialPageRoute<void>(
        builder: (_) => PageDecouvrir(service: service),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final groupes = <_GroupeConnexion>[
      _GroupeConnexion(tr('Prière et témoignages'), [
        _EntreeConnexion(
          titre: tr('Chaîne de prière'),
          sousTitre: tr('Prier ensemble'),
          icone: LucideIcons.link,
          onTap: () => onNaviguer?.call(DestinationNouvelle.chainePriere),
        ),
        _EntreeConnexion(
          titre: tr('Témoignages validés'),
          sousTitre: tr('Témoignages approuvés par le Bureau'),
          icone: LucideIcons.messageCircleHeart,
          onTap: () => onNaviguer?.call(DestinationNouvelle.temoignages),
        ),
      ]),
      _GroupeConnexion(tr('Membres et cellules'), [
        _EntreeConnexion(
          titre: tr('Découvrir des membres'),
          sousTitre: tr('Membres de la structure'),
          icone: LucideIcons.users,
          onTap: () => _ouvrirDecouvrir(context),
        ),
        _EntreeConnexion(
          titre: tr('Cellules et établissements'),
          sousTitre: tr('Nos cellules, nos établissements'),
          icone: Icons.apartment_outlined,
          onTap: () => onNaviguer?.call(DestinationNouvelle.etablissements),
        ),
      ]),
      _GroupeConnexion(tr('Accompagnement'), [
        _EntreeConnexion(
          titre: tr('Encadrement'),
          sousTitre: tr('Encadrement spirituel'),
          icone: LucideIcons.heartHandshake,
          onTap: () => onNaviguer?.call(DestinationNouvelle.suivi),
        ),
        _EntreeConnexion(
          titre: tr('Croissance spirituelle'),
          sousTitre: tr('Méditations, enseignements et suivi'),
          icone: LucideIcons.sprout,
          onTap: () => onNaviguer?.call(DestinationNouvelle.croissance),
        ),
        _EntreeConnexion(
          titre: tr('Mes fonctions'),
          sousTitre: tr('Responsabilités et affectations actives'),
          icone: Icons.work_outline_rounded,
          onTap: () => onNaviguer?.call(DestinationNouvelle.fonctions),
        ),
      ]),
      _GroupeConnexion(tr('Structure'), [
        _EntreeConnexion(
          titre: tr('Le Bureau'),
          sousTitre: tr('Bureau de la structure'),
          icone: Icons.work_outline_rounded,
          onTap: () => onNaviguer?.call(DestinationNouvelle.bureau),
        ),
      ]),
    ];

    var rang = 0;
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      body: SafeArea(
        bottom: false,
        child: ListView(
          padding: EdgeInsets.fromLTRB(
            16,
            16,
            16,
            16 + MediaQuery.paddingOf(context).bottom,
          ),
          children: [
            Cascade(
              rang: rang++,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Connexion'),
                    style: TextStyle(
                      fontSize: 26,
                      fontWeight: FontWeight.w900,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    tr('Prière, membres, cellules et accompagnement'),
                    style: TextStyle(
                      fontSize: 14,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ),
            ),
            for (final groupe in groupes) ...[
              const SizedBox(height: 22),
              Cascade(
                rang: rang++,
                child: TitreSmart(groupe.titre),
              ),
              const SizedBox(height: 10),
              Cascade(
                rang: rang++,
                child: CarteSmart(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: [
                      for (var i = 0; i < groupe.entrees.length; i++) ...[
                        if (i > 0)
                          Divider(
                            height: 1,
                            indent: 68,
                            color: CouleursTheme.ligne(context),
                          ),
                        _LigneConnexion(entree: groupe.entrees[i]),
                      ],
                    ],
                  ),
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}

class _GroupeConnexion {
  const _GroupeConnexion(this.titre, this.entrees);
  final String titre;
  final List<_EntreeConnexion> entrees;
}

class _EntreeConnexion {
  const _EntreeConnexion({
    required this.titre,
    required this.sousTitre,
    required this.icone,
    required this.onTap,
  });
  final String titre;
  final String sousTitre;
  final IconData icone;
  final VoidCallback onTap;
}

class _LigneConnexion extends StatelessWidget {
  const _LigneConnexion({required this.entree});
  final _EntreeConnexion entree;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: entree.onTap,
      borderRadius: BorderRadius.circular(20),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
        child: Row(
          children: [
            IconeDouce(entree.icone),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    entree.titre,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 1),
                  Text(
                    entree.sousTitre,
                    style: TextStyle(
                      fontSize: 13,
                      color: CouleursTheme.doux(context),
                    ),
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
