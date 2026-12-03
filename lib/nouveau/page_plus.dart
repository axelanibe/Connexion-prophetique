// Page Plus de la nouvelle coquille, tranche T1, 26 nov. 2026.
// Entrées dans l'ordre de la maquette. Les pages elles-mêmes
// arrivent en T9, elles s'ouvrent en état neutre pour l'instant.
import '../i18n.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'destinations.dart';
import 'palette.dart';

class _EntreePlus {
  const _EntreePlus(this.titre, this.icone, this.destination, {this.sousTitre});
  /// Clé française, traduite par tr() à l'affichage seulement,
  /// sinon la bascule de langue ne la retraduit pas.
  final String titre;
  final IconData icone;
  final DestinationNouvelle destination;
  /// Clé française du sous-titre, même règle que [titre].
  final String? sousTitre;
}

final _entreesPlus = [
  _EntreePlus('Croissance spirituelle', LucideIcons.sprout, DestinationNouvelle.croissance),
  _EntreePlus('Galerie', LucideIcons.image, DestinationNouvelle.galerie),
  _EntreePlus('Mes fonctions', LucideIcons.briefcase, DestinationNouvelle.fonctions),
  _EntreePlus('Abonnement', LucideIcons.creditCard, DestinationNouvelle.abonnement),
  _EntreePlus('Espace structure', LucideIcons.shield, DestinationNouvelle.espaceStructure,
      sousTitre: 'Administrateurs'),
  _EntreePlus('Mes présences', LucideIcons.circleCheck, DestinationNouvelle.presences),
  _EntreePlus('Démarche administrative', LucideIcons.fileText, DestinationNouvelle.demarche,
      sousTitre: 'Absences, autorisations et requêtes'),
  _EntreePlus('Aide et contact', LucideIcons.helpCircle, DestinationNouvelle.aide),
  _EntreePlus('Mes documents', LucideIcons.fileDown, DestinationNouvelle.documents),
  _EntreePlus('Jeux & Compétitions', LucideIcons.trophy, DestinationNouvelle.competitions,
      sousTitre: 'Quiz bibliques et compétitions sportives'),
];

class PagePlus extends StatelessWidget {
  const PagePlus({super.key, required this.onNaviguer});
  final void Function(DestinationNouvelle destination) onNaviguer;

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.only(top: 8, bottom: 8 + MediaQuery.paddingOf(context).bottom),
      children: [
        Padding(
          padding: EdgeInsets.fromLTRB(16, 8, 16, 8),
          child: Text(
            tr('Plus'),
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        for (final e in _entreesPlus)
          ListTile(
            // Icône comme les lignes de l'Espace structure :
            // trait fin or sur pastille du thème, 36 px,
            // bordure du thème.
            leading: Container(
              width: 36,
              height: 36,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: CouleursTheme.pastille(context),
                border: Border.all(color: CouleursTheme.ligne(context)),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Icon(e.icone, color: CouleursTheme.orIcone(context), size: 18),
            ),
            title: Text(tr(e.titre)),
            subtitle: e.sousTitre == null ? null : Text(tr(e.sousTitre!)),
            trailing: const Icon(LucideIcons.chevronRight, color: Colors.grey),
            onTap: () => onNaviguer(e.destination),
          ),
      ],
    );
  }
}
