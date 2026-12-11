// Page À propos, tranche T18, 27 nov. 2026.
// Structure Dorik et Squarespace, contenu exact de la vitrine
// (website/vitrine.html), rien inventé. Les valeurs viennent
// de l'objet statutaire seulement. L'équipe renvoie vers la
// page Le Bureau, sans noms en dur, sans photo ni bio.
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'palette.dart';
import '../i18n.dart';

/// Page À propos de CONNEXION PROPHÉTIQUE.
class PageAPropos extends StatelessWidget {
  const PageAPropos({super.key, this.onOuvrirBureau});

  /// Ouverture de la page Le Bureau, pour la section équipe.
  final VoidCallback? onOuvrirBureau;

  static String get _vision =>
      tr('Former pour mieux servir, depuis 2019 en Côte d’Ivoire.');
  static String get _mission => tr('Une association chrétienne, créée en 2019 en Côte d’Ivoire, pour la jeunesse et les communautés qui en ont le plus besoin.');
  static String get _objet => tr('Notre objet, tel que défini dans nos statuts : amener la jeunesse à Dieu, créer des jeunes entrepreneurs, amener la jeunesse à prendre conscience du potentiel qu’elle possède, resserrer les liens amicaux entre les membres, et protéger les valeurs de la nation. Siège : Bingerville, Côte d’Ivoire.');

  /// Les 4 axes de la vitrine, avec leur ligne.
  static List<(String, String)> get _axes => [
    (
      tr('Formation spirituelle'),
      tr('Enseignements, prière et lecture de la Bible, pour grandir dans la foi.'),
    ),
    (
      tr('Lutte contre les grossesses en milieu scolaire'),
      tr('Agir contre les grossesses en milieu scolaire et accompagner les élèves.'),
    ),
    (
      tr('Réinsertion des jeunes en dépendance'),
      tr('Accompagner les jeunes en dépendance vers une vie nouvelle.'),
    ),
    (
      tr('Scolarisation d’enfants défavorisés'),
      tr('Aider des enfants défavorisés à aller à l’école et à y rester.'),
    ),
  ];

  /// Les valeurs, celles de l'objet statutaire seulement.
  static List<String> get _valeurs => [
    tr('Foi'),
    tr('Entrepreneuriat'),
    tr('Fraternité'),
    tr('Valeurs de la nation'),
  ];

  /// Chiffres de la vitrine.
  static List<(String, String)> get _chiffres => [
    ('200+', tr('membres actifs')),
    ('8', tr('camps et formations')),
    ('3', tr('établissements partenaires')),
    ('2019', tr('année de création')),
  ];

  @override
  Widget build(BuildContext context) {
    return ListView(
      // Correctif global, 27 nov. 2026 : marge basse de 120 px,
      // le bouton Assistant recouvrait la dernière ligne.
      padding: const EdgeInsets.fromLTRB(20, 24, 20, 120),
      children: [
        Text(tr('À propos'),
          style: TextStyle(
            fontFamily: 'Cinzel',
            fontSize: 28,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 8),
        Text(tr('Notre vision'),
          style: TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w700,
            letterSpacing: 1.2,
            color: CouleursTheme.orTexte(context),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          _vision,
          style: TextStyle(
            fontFamily: 'Cinzel',
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        Text(
          _mission,
          style: TextStyle(fontSize: 16, height: 1.5),
        ),
        const SizedBox(height: 28),
        _TitreSection(tr('Notre histoire')),
        const SizedBox(height: 8),
        Text(
          _objet,
          style: TextStyle(fontSize: 15, height: 1.6),
        ),
        const SizedBox(height: 28),
        _TitreSection(tr('Nos axes')),
        const SizedBox(height: 12),
        for (final (titre, ligne) in _axes) ...[
          _CarteAxe(titre: titre, ligne: ligne),
          const SizedBox(height: 10),
        ],
        const SizedBox(height: 28),
        _TitreSection(tr('Nos valeurs')),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final valeur in _valeurs)
              Chip(
                label: Text(valeur),
                backgroundColor: CouleursTheme.carte(context),
                side: const BorderSide(color: PaletteNouvelle.or),
                labelStyle: TextStyle(
                  color: CouleursTheme.encre(context),
                  fontWeight: FontWeight.w600,
                ),
              ),
          ],
        ),
        const SizedBox(height: 28),
        _TitreSection(tr('Tableau de Bord')),
        const SizedBox(height: 12),
        LayoutBuilder(
          builder: (context, contraintes) {
            final largeur = (contraintes.maxWidth - 10) / 2;
            return Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                for (final (nombre, libelle) in _chiffres)
                  SizedBox(
                    width: largeur,
                    child: Card(
                      elevation: 0,
                      color: CouleursTheme.carte(context),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                        side: BorderSide(color: CouleursTheme.ligne(context)),
                      ),
                      child: Padding(
                        padding: const EdgeInsets.all(12),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text(
                              nombre,
                              style: TextStyle(
                                fontFamily: 'Cinzel',
                                fontSize: 24,
                                fontWeight: FontWeight.w700,
                                color: CouleursTheme.encre(context),
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              libelle,
                              style: TextStyle(
                                fontSize: 13,
                                color: CouleursTheme.doux(context),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
              ],
            );
          },
        ),
        const SizedBox(height: 28),
        _TitreSection(tr('Notre équipe')),
        const SizedBox(height: 8),
        Text(tr('Le Bureau de la structure, avec ses responsables.'),
          style: TextStyle(fontSize: 15, height: 1.5),
        ),
        const SizedBox(height: 12),
        OutlinedButton.icon(
          onPressed: onOuvrirBureau,
          icon: const Icon(Icons.group_outlined),
          label: Text(tr('Voir le Bureau')),
        ),
        const SizedBox(height: 28),
        _TitreSection(tr('Nous contacter')),
        const SizedBox(height: 12),
        Card(
          elevation: 0,
          color: CouleursTheme.carte(context),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: CouleursTheme.ligne(context)),
          ),
          child: Column(
            children: [
              ListTile(
                leading: Icon(
                  Icons.phone_outlined,
                  color: CouleursTheme.encre(context),
                ),
                title: const Text('+225 07 87 40 63 87'),
                subtitle: Text(tr('Secrétariat et Appels, Côte d’Ivoire')),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => launchUrl(
                  Uri.parse('tel:+2250787406387'),
                ),
              ),
              const Divider(height: 1),
              ListTile(
                leading: Icon(
                  Icons.mail_outlined,
                  color: CouleursTheme.encre(context),
                ),
                // Correctif global, 27 nov. 2026 : 14 px, l'e-mail
                // se coupait en deux lignes à 16 px.
                title: const Text(
                  'support@connexionprophetique.com',
                  style: TextStyle(fontSize: 14),
                ),
                subtitle: Text(tr('Courrier électronique')),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => launchUrl(
                  Uri.parse('mailto:support@connexionprophetique.com'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

/// Titre de section, sans barre dorée : la barre se lisait
/// comme un tiret au début du titre, salve 28 nov. 2026.
class _TitreSection extends StatelessWidget {
  const _TitreSection(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Text(
      texte,
      style: TextStyle(
        fontFamily: 'Cinzel',
        fontSize: 18,
        fontWeight: FontWeight.w700,
        color: CouleursTheme.encre(context),
      ),
    );
  }
}

class _CarteAxe extends StatelessWidget {
  const _CarteAxe({required this.titre, required this.ligne});
  final String titre;
  final String ligne;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              titre,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 4),
            Text(
              ligne,
              style: const TextStyle(fontSize: 14, height: 1.5),
            ),
          ],
        ),
      ),
    );
  }
}
