// Nouvel Accueil, tranche T2, 26 nov. 2026.
// Recherche en pilule blanche, stories, Prière du jour
// (Philippiens 4, 6), quiz, accès rapides, Activités à venir.
// Ni Mon parcours ni rubrique Actualités : elle vit dans
// Connexion. La carte de membre d'exemple vit sur l'accueil,
// après Accès rapides, décision d'Axel, 9 déc. 2026 : la
// carte montrée reprend l'ancienne carte en ligne, bleu nuit
// et or, avec des données d'exemple, aucun nom réel.
// T20 : la tuile large Librairie est retirée, la maquette
// n'en a pas sur l'accueil ; les 4 tuiles suivent son design
// exact ; la carte cotisation du mois est de retour, et les
// activités ouvrent la page Camps.
// Données fournies par l'application, comme en T1, jamais
// inventées ; la carte de la Prière du jour et les sections
// sans données sont masquées. Non branché dans lib/main.dart,
// la bascule est T11.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import '../stories.dart' show StoriesStrip;
import 'activites_venir.dart';
import 'carte_membre_exemple.dart';
import 'carte_quiz.dart';
import 'grille.dart';
import 'palette.dart';

/// Verset de la Prière du jour, fourni par l'application.
/// Texte lu dans la Bible au moment de l'affichage, jamais
/// recopié en dur. Référence fixe : Philippiens 4, 6
/// (livre 49, chapitre 4, verset 6).
class VersetPriere {
  const VersetPriere({
    required this.texte,
    required this.reference,
    this.livre = 49,
    this.chapitre = 4,
    this.verset = 6,
  });
  final String texte;

  /// « Philippiens 4, 6 », dans la langue de l'application.
  final String reference;
  final int livre, chapitre, verset;
}

/// Activité à venir : un camp ou une retraite, données serveur.
/// dateDebut et dateFin nulles quand la structure ne les a pas
/// renseignées : la carte affiche alors « À confirmer ».
class ActiviteAVenir {
  const ActiviteAVenir({
    required this.titre,
    this.evenementId = '',
    this.type = '',
    this.description = '',
    this.tarifFcfa = 0,
    this.inscrits = 0,
    this.nombrePlaces = 0,
    this.dateDebut,
    this.dateFin,
    this.lieu = '',
    this.imageUrl = '',
    this.estKairos = false,
    this.datesTexte = '',
    this.imageId = '',
    this.onTap,
  });
  final String titre;

  /// Identifiant serveur de l'événement, pour l'inscription.
  final String evenementId;

  /// Type serveur, « camp » ou « retraite ».
  final String type;

  /// Description de la structure, vide si non renseignée.
  final String description;

  /// Tarif en FCFA, 0 pour un camp gratuit.
  final int tarifFcfa;

  /// Inscrits et places, 0 si non renseignés.
  final int inscrits;
  final int nombrePlaces;
  final DateTime? dateDebut, dateFin;
  final String lieu;
  final String imageUrl;

  /// Camp National Kairos, pour pré-remplir le formulaire
  /// de modification.
  final bool estKairos;

  /// Texte de dates de la structure, pour pré-remplir le
  /// formulaire de modification.
  final String datesTexte;

  /// Identifiant de l'affiche, pour la montrer dans le
  /// formulaire de modification.
  final String imageId;

  final VoidCallback? onTap;

  /// Copie avec un autre toucher, pour brancher l'ouverture
  /// de la page du camp depuis l'accueil.
  ActiviteAVenir avecTap(VoidCallback? tap) => ActiviteAVenir(
        titre: titre,
        evenementId: evenementId,
        type: type,
        description: description,
        tarifFcfa: tarifFcfa,
        inscrits: inscrits,
        nombrePlaces: nombrePlaces,
        dateDebut: dateDebut,
        dateFin: dateFin,
        lieu: lieu,
        imageUrl: imageUrl,
        estKairos: estKairos,
        datesTexte: datesTexte,
        imageId: imageId,
        onTap: tap,
      );

  /// En cours : commencée et pas encore terminée.
  bool get enCours {
    final debut = dateDebut;
    if (debut == null) return false;
    final now = DateTime.now();
    if (now.isBefore(debut)) return false;
    final fin = dateFin;
    if (fin != null && now.isAfter(fin)) return false;
    return true;
  }

  /// Terminée : date de fin passée. Jamais affichée.
  bool get terminee {
    final fin = dateFin;
    if (fin == null) return false;
    return DateTime.now().isAfter(fin);
  }
}

class PageAccueil extends StatelessWidget {
  const PageAccueil({
    super.key,
    this.onSearch,
    this.onPublier,
    this.versetPriere,
    this.enEcoute = false,
    this.onEcouter,
    this.onPartager,
    this.onVoirCarte,
    this.onOuvrirBible,
    this.quiz,
    this.onRepondre,
    this.onQuestionSuivante,
    this.quizJourFait = false,
    this.onStructure,
    this.onChainePriere,
    this.onCotisations,
    this.onParoleVivante,
    this.onVoirCamps,
    this.onVoirMaCarte,
    this.quizEstAdmin = false,
    this.onAjouterQuestionQuiz,
    this.onGererQuestionsQuiz,
    this.campsEstAdmin = false,
    this.onAjouterCamp,
    this.onModifierCamp,
    this.activites = const [],
    this.bandeStories,
  });

  /// Ouvre la recherche globale existante.
  final VoidCallback? onSearch;

  /// Ouvre l'écran Publier existant, Espace structure,
  /// Publier une actualité. Null : le bouton rond est
  /// masqué, la racine ne le passe qu'aux administrateurs.
  final VoidCallback? onPublier;

  /// Verset fixe de la Prière du jour, null sans données.
  final VersetPriere? versetPriere;

  /// Lecture en cours, Écouter devient Arrêter.
  final bool enEcoute;
  final VoidCallback? onEcouter;
  final VoidCallback? onPartager;

  /// Ouvre la carte image du verset, plein écran.
  final VoidCallback? onVoirCarte;

  /// Ouvre Philippiens 4 dans la Bible.
  final VoidCallback? onOuvrirBible;

  /// Quiz du moment, null sans quiz disponible.
  final QuizAccueil? quiz;
  final ValueChanged<int>? onRepondre;
  final VoidCallback? onQuestionSuivante;

  /// Quiz du jour déjà joué aujourd'hui, une seule session par jour.
  final bool quizJourFait;

  /// Accès rapides.
  final VoidCallback? onStructure;
  final VoidCallback? onChainePriere;
  final VoidCallback? onCotisations;
  final VoidCallback? onParoleVivante;

  /// « Voir tout » des Activités à venir, vers la page Camps.
  final VoidCallback? onVoirCamps;

  /// Ouvre la vraie carte de membre depuis la section
  /// d'exemple. Null : le bouton « Voir ma carte » est
  /// masqué, comme onPublier pour les non-administrateurs.
  final VoidCallback? onVoirMaCarte;

  /// Gestion du quiz par l'administrateur général, T20.
  final bool quizEstAdmin;
  final VoidCallback? onAjouterQuestionQuiz;
  final VoidCallback? onGererQuestionsQuiz;

  /// Gestion des camps depuis l'accueil, administrateurs
  /// seulement, même formulaire que l'Espace structure.
  /// Un membre simple ne voit ni ajout ni crayon.
  final bool campsEstAdmin;
  final VoidCallback? onAjouterCamp;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  /// Camps et retraites, la page écarte les terminées.
  final List<ActiviteAVenir> activites;

  /// Bande des stories, injectée pour les tests, la vraie
  /// bande charge seule depuis l'API sinon.
  final Widget? bandeStories;

  @override
  Widget build(BuildContext context) {
    final verset = versetPriere;
    final quizActuel = quiz;
    final aVenir = activites.where((a) => !a.terminee).toList();
    // Point 1, 28 nov. 2026 : grille unique, largeur plafonnée
    // et centrée sur grand écran, écarts de section 16 px,
    // titre et contenu 8 px, bas de page 16 px.
    return ContenuCentre(
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(
          Grille.margePage,
          Grille.margePage,
          Grille.margePage,
          Grille.basPage + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          Row(
            children: [
              Expanded(child: _BarreRecherche(onSearch: onSearch)),
              if (onPublier != null) ...[
                const SizedBox(width: 8),
                _BoutonPublier(onPublier: onPublier),
              ],
            ],
          ),
          const SizedBox(height: Grille.tuile),
          bandeStories ?? const StoriesStrip(),
          if (verset != null) ...[
            _CartePriere(
              verset: verset,
              enEcoute: enEcoute,
              onEcouter: onEcouter,
              onPartager: onPartager,
              onVoirCarte: onVoirCarte,
              onOuvrirBible: onOuvrirBible,
            ),
            const SizedBox(height: Grille.section),
          ],
          if (quizActuel != null) ...[
            CarteQuizAccueil(
              quiz: quizActuel,
              onRepondre: onRepondre,
              onQuestionSuivante: onQuestionSuivante,
              dejaJoue: quizJourFait,
              estAdmin: quizEstAdmin,
              onAjouterQuestion: onAjouterQuestionQuiz,
              onGererQuestions: onGererQuestionsQuiz,
            ),
            const SizedBox(height: Grille.section),
          ],
          _TitreSection(tr('Accès rapides')),
          const SizedBox(height: Grille.titreContenu),
          _AccesRapides(
            onStructure: onStructure,
            onChainePriere: onChainePriere,
            onCotisations: onCotisations,
            onParoleVivante: onParoleVivante,
          ),
          // Carte de membre d'exemple, 9 déc. 2026 : après
          // Accès rapides, avant Activités à venir.
          const SizedBox(height: Grille.section),
          _TitreSection(tr('Ma carte de membre')),
          const SizedBox(height: Grille.titreContenu),
          Text(
            tr('Présentez le QR code à l\'entrée des cultes, camps et retraites pour valider votre présence.'),
            style: TextStyle(
                color: CouleursTheme.doux(context), fontSize: 13.5),
          ),
          const SizedBox(height: Grille.titreContenu),
          const CarteMembreExemple(),
          const SizedBox(height: Grille.titreContenu),
          const BlocValiditeCarteExemple(),
          if (onVoirMaCarte != null) ...[
            const SizedBox(height: Grille.titreContenu),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: onVoirMaCarte,
                style: OutlinedButton.styleFrom(
                  side: const BorderSide(
                      color: PaletteNouvelle.or, width: 1.5),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12)),
                  padding: const EdgeInsets.symmetric(vertical: 12),
                ),
                child: Text(
                  tr('Voir ma carte'),
                  style: TextStyle(
                    color: CouleursTheme.encre(context),
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ),
          ],
          if (aVenir.isNotEmpty) ...[
            // Point 9, 28 nov. 2026 : l'écart entre Accès
            // rapides et Activités à venir passe de 36 px à 16 px.
            const SizedBox(height: Grille.section),
            _TitreSection(tr('Activités à venir'),
                action: _actionActivites(context)),
            const SizedBox(height: Grille.titreContenu),
            ActivitesAVenir(
              activites: aVenir,
              estAdmin: campsEstAdmin,
              onModifierCamp: onModifierCamp,
            ),
          ],
        ],
      ),
    );
  }

  /// Action de la section : « Voir tout », plus l'ajout
  /// pour un administrateur. Un membre simple ne voit que
  /// « Voir tout ».
  Widget? _actionActivites(BuildContext context) {
    final voirTout = onVoirCamps == null
        ? null
        : TextButton(
            onPressed: onVoirCamps,
            child: Text(tr('Voir tout')),
          );
    final ajouter = onAjouterCamp;
    if (!campsEstAdmin || ajouter == null) return voirTout;
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        IconButton(
          onPressed: ajouter,
          icon: const Icon(Icons.add),
          tooltip: tr('Ajouter un camp'),
          color: CouleursTheme.encre(context),
        ),
        if (voirTout != null) voirTout,
      ],
    );
  }
}

/// Titre de section, bleu nuit avec trait doré, maquette.
/// Action facultative à droite, par exemple « Voir tout ».
class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre, {this.action});
  final String titre;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final titreWidget = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          titre,
          style: TextStyle(
            color: CouleursTheme.encre(context),
            fontSize: 17,
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 6),
        Container(
          width: 28,
          height: 3,
          decoration: BoxDecoration(
            color: PaletteNouvelle.or,
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      ],
    );
    final a = action;
    if (a == null) return titreWidget;
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [Expanded(child: titreWidget), a],
    );
  }
}

/// Barre de recherche de l'accueil, pilule blanche avec loupe
/// dorée, un toucher ouvre la recherche globale existante.
class _BarreRecherche extends StatelessWidget {
  const _BarreRecherche({required this.onSearch});
  final VoidCallback? onSearch;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: CouleursTheme.carte(context),
      borderRadius: BorderRadius.circular(24),
      child: InkWell(
        borderRadius: BorderRadius.circular(24),
        onTap: onSearch,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(24),
            border: Border.all(color: CouleursTheme.ligne(context)),
          ),
          child: Row(children: [
            Icon(LucideIcons.search,
                color: CouleursTheme.orTexte(context), size: 20),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                  tr('Rechercher un verset, un membre, un événement...'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                      color: CouleursTheme.doux(context), fontSize: 14)),
            ),
          ]),
        ),
      ),
    );
  }
}

/// Bouton carré Publier, à côté de la barre de recherche.
/// Maquette du 8 déc. 2026 : carré blanc à bordure or,
/// icône stylo bleu nuit. Il remplace le + rond. Il ouvre
/// l'écran Publier existant par le rappel de la racine, sans
/// nouvel écran, même voie que l'Espace structure.
class _BoutonPublier extends StatelessWidget {
  const _BoutonPublier({required this.onPublier});
  final VoidCallback? onPublier;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        side: BorderSide(color: PaletteNouvelle.or, width: 1.5),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onPublier,
        customBorder: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        child: SizedBox(
          width: 48,
          height: 48,
          child: Icon(
            LucideIcons.penLine,
            color: CouleursTheme.encre(context),
            size: 22,
          ),
        ),
      ),
    );
  }
}

/// Prière du jour, verset fixe Philippiens 4, 6.
/// Haut blanc, crème seulement en bas, après le trait, là où
/// sont Écouter, Partager et Ouvrir dans la Bible.
class _CartePriere extends StatelessWidget {
  const _CartePriere({
    required this.verset,
    required this.enEcoute,
    this.onEcouter,
    this.onPartager,
    this.onVoirCarte,
    this.onOuvrirBible,
  });
  final VersetPriere verset;
  final bool enEcoute;
  final VoidCallback? onEcouter;
  final VoidCallback? onPartager;
  final VoidCallback? onVoirCarte;
  final VoidCallback? onOuvrirBible;

  @override
  Widget build(BuildContext context) {
    return Container(
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: CouleursTheme.ligne(context)),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.07),
            blurRadius: 16,
            offset: const Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(20, 18, 20, 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('PRIÈRE DU JOUR'),
                  style: TextStyle(
                    color: CouleursTheme.orTexte(context),
                    fontSize: 12,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.5,
                  ),
                ),
                const SizedBox(height: 10),
                Text(
                  verset.texte,
                  style: TextStyle(
                    fontFamily: 'Public Sans',
                    fontFamilyFallback: ['Georgia', 'serif'],
                    fontStyle: FontStyle.italic,
                    color: CouleursTheme.encre(context),
                    fontSize: 17,
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: PaletteNouvelle.or.withValues(alpha: 0.18),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    verset.reference,
                    style: TextStyle(
                      color: CouleursTheme.orTexte(context),
                      fontSize: 13,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
                if (onVoirCarte != null) ...[
                  const SizedBox(height: 8),
                  Align(
                    alignment: Alignment.centerLeft,
                    child: TextButton(
                      onPressed: onVoirCarte,
                      style: TextButton.styleFrom(
                        padding: EdgeInsets.zero,
                        minimumSize: const Size(0, 40),
                        tapTargetSize: MaterialTapTargetSize.padded,
                        alignment: Alignment.centerLeft,
                        foregroundColor: CouleursTheme.orTexte(context),
                      ),
                      child: Text(
                        tr('Voir la carte du verset'),
                        style: TextStyle(
                          color: CouleursTheme.orTexte(context),
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
          Container(height: 1, color: PaletteNouvelle.or.withValues(alpha: 0.35)),
          Container(
            // En sombre, le bas suit la carte, sinon il tire
            // sur le brun ; en clair, la crème est gardée.
            color: CouleursTheme.estSombre(context)
                ? CouleursTheme.carte(context)
                : CouleursTheme.fondDoux(context),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            child: Row(
              children: [
                Expanded(
                  flex: 1,
                  child: TextButton.icon(
                    onPressed: onEcouter,
                    style: TextButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 4)),
                    icon: Icon(
                      enEcoute ? LucideIcons.square : LucideIcons.headphones,
                      size: 16,
                      color: CouleursTheme.encre(context),
                    ),
                    label: Text(
                      enEcoute ? tr('Arrêter') : tr('Écouter'),
                      style: TextStyle(color: CouleursTheme.encre(context), fontSize: 12, fontWeight: FontWeight.w700),
                    ),
                  ),
                ),
                Expanded(
                  flex: 1,
                  child: TextButton.icon(
                    onPressed: onPartager,
                    style: TextButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 4)),
                    icon: Icon(LucideIcons.share2, size: 16, color: CouleursTheme.encre(context)),
                    label: Text(
                      tr('Partager'),
                      style: TextStyle(color: CouleursTheme.encre(context), fontSize: 12, fontWeight: FontWeight.w700),
                    ),
                  ),
                ),
                Expanded(
                  flex: 2,
                  child: TextButton(
                    onPressed: onOuvrirBible,
                    style: TextButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 4)),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Flexible(
                          child: Text(
                            tr('Ouvrir dans la Bible'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(color: CouleursTheme.encre(context), fontSize: 12, fontWeight: FontWeight.w700),
                          ),
                        ),
                        const SizedBox(width: 4),
                        Icon(LucideIcons.arrowRight, size: 16, color: CouleursTheme.encre(context)),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// Accès rapides, T20, design exact de la maquette : grille
/// 2 colonnes, chaque tuile est une carte blanche individuelle,
/// bordure #e3e8f0, rayon 18 px, icône 40 px à gauche sur fond
/// pastel, libellé 12,5 px gras à droite. Point 7, 8 déc.
/// 2026 : tuiles compactes, hauteur fixe 64 px, écarts 6 px,
/// jamais un ratio. La hauteur 104 px venait du sous-titre
/// sur trois lignes, retiré le 5 déc. 2026.
class _AccesRapides extends StatelessWidget {
  const _AccesRapides({
    this.onStructure,
    this.onChainePriere,
    this.onCotisations,
    this.onParoleVivante,
  });
  final VoidCallback? onStructure;
  final VoidCallback? onChainePriere;
  final VoidCallback? onCotisations;
  final VoidCallback? onParoleVivante;

  @override
  Widget build(BuildContext context) {
    final tuiles = <_TuileAcces>[
      _TuileAcces(
        LucideIcons.church,
        tr('Structure'),
        Color(0xFFE0E9F4),
        PaletteNouvelle.bleuNuit,
      ),
      _TuileAcces(
        // 6 déc. 2026 : la main de prière ne convenait pas,
        // retour à la chaîne par défaut, décision d'Axel.
        LucideIcons.link,
        tr('Chaîne de prière'),
        Color(0xFFFDF3D3),
        Color(0xFF8A6410),
      ),
      _TuileAcces(
        LucideIcons.circleDollarSign,
        tr('Cotisations'),
        Color(0xFFFDF3D3),
        Color(0xFF8A6410),
      ),
      _TuileAcces(
        LucideIcons.circlePlay,
        tr('Parole vivante'),
        Color(0xFFFDF3D3),
        Color(0xFF8A6410),
      ),
    ];
    final rappels = <VoidCallback?>[
      onStructure,
      onChainePriere,
      onCotisations,
      onParoleVivante,
    ];
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      // Sans padding explicite, la grille reprend le padding
      // du MediaQuery ambiant : la coquille y ajoute 120 px
      // en bas, margeBasseCoquille, ce qui gonflait la grille
      // et laissait 120 px de vide sous les tuiles, soit 136 px
      // jusqu'au titre Activités à venir en ligne.
      padding: EdgeInsets.zero,
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisSpacing: 6,
        crossAxisSpacing: 6,
        mainAxisExtent: 64,
      ),
      itemCount: tuiles.length,
      itemBuilder: (context, i) {
        final tuile = tuiles[i];
        return Material(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(18),
          child: InkWell(
            borderRadius: BorderRadius.circular(18),
            onTap: rappels[i],
            child: Container(
              padding: const EdgeInsets.fromLTRB(10, 10, 10, 10),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(18),
                border: Border.all(color: CouleursTheme.ligne(context)),
                boxShadow: [
                  BoxShadow(
                    color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.045),
                    blurRadius: 12,
                    offset: const Offset(0, 4),
                  ),
                ],
              ),
              child: Row(
                children: [
                  Container(
                    width: 40,
                    height: 40,
                    decoration: BoxDecoration(
                      color: tuile.fond,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: tuile.icone == null
                        ? const SizedBox.shrink()
                        : Icon(tuile.icone!,
                            color: tuile.couleurIcone, size: 20),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    // Titre seul, sans sous-titre depuis le 5 déc.
                    // 2026, règle du 24 nov. : pas d'explication.
                    // Un Text direct dans l'Expanded se cale sur la
                    // hauteur de la tuile comme avant, sans débordement.
                    child: Text(
                      tuile.libelle,
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                        fontSize: 12.5,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}

class _TuileAcces {
  const _TuileAcces(
    this.icone,
    this.libelle,
    this.fond,
    this.couleurIcone,
  );
  final IconData? icone;
  final String libelle;
  final Color fond;
  final Color couleurIcone;
}
