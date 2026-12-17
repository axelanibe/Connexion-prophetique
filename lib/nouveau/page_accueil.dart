// Nouvel Accueil, tranche T2, 26 nov. 2026.
// Recherche en pilule blanche, stories, Prière du jour
// (verset du jour en rotation sur 26 versets), quiz, accès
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
import 'carte_quiz.dart';
import 'grille.dart';
import 'icone_media.dart';
import 'palette.dart';

/// Refonte smart, 17 déc. 2026 : même bleu que e-System
/// Church, blanc dominant, cartes blanches à bordure fine.
/// Constantes locales, la palette commune est traitée par
/// un autre lot, à y migrer ensuite sans changer les valeurs.
const _bleuSmart = Color(0xFF1877F2);

/// Bleu de texte lisible sur blanc et sur pastille claire.
Color _bleuTexte(BuildContext context) => CouleursTheme.estSombre(context)
    ? const Color(0xFF8FBBF8)
    : const Color(0xFF0B57C4);

/// Fond de pastille bleu très clair, ligne sombre en sombre.
Color _bleuPastille(BuildContext context) => CouleursTheme.estSombre(context)
    ? CouleursTheme.ligne(context)
    : const Color(0xFFE8F1FE);

/// Verset de la Prière du jour, fourni par l'application.
/// Texte lu dans la Bible au moment de l'affichage, jamais
/// recopié en dur. Le verset tourne sur 26 versets selon le
/// jour de l'année, dans la langue de l'application ; livre,
/// chapitre et verset sont ceux du verset du jour.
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
    this.quizEstAdmin = false,
    this.onAjouterQuestionQuiz,
    this.onGererQuestionsQuiz,
    this.campsEstAdmin = false,
    this.onAjouterCamp,
    this.onModifierCamp,
    this.activites = const [],
    this.bandeStories,
    this.premiersPas,
    this.visiteur = false,
    this.onMaCarte,
  });

  /// Lot C, 11 déc. 2026 : compte visiteur Découvrir. Les
  /// tuiles Structure et Cotisations disparaissent, le reste
  /// de l'accueil public ne change pas.
  final bool visiteur;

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

  /// Checklist Premiers pas, lot 9, injectée par la racine.
  final Widget? premiersPas;

  /// Refonte smart : entrée Ma carte, entre Accès rapides
  /// et Activités à venir. Null, la rangée est absente,
  /// jamais une porte morte. La racine la branche sur la
  /// destination carte existante, celle du tiroir. Le
  /// visiteur ne la voit jamais.
  final VoidCallback? onMaCarte;

  @override
  Widget build(BuildContext context) {
    final verset = versetPriere;
    final quizActuel = quiz;
    final aVenir = activites.where((a) => !a.terminee).toList();
    // Refonte smart, 17 déc. 2026 : Maintenant, Aujourd'hui,
    // À terminer, Accès rapides, Ma carte, Activités à venir.
    // Une activité en cours vit dans Maintenant seulement,
    // retirée du bas, aucun doublon. Sans donnée, la section
    // est absente, aucun contenu inventé.
    final enCours = aVenir.where((a) => a.enCours).toList();
    final futures = aVenir.where((a) => !a.enCours).toList();
    // Point 1, 28 nov. 2026 : grille unique, largeur plafonnée
    // et centrée sur grand écran, écarts de section 16 px,
    // titre et contenu 8 px, bas de page 16 px.
    // Tablette validée le 13 déc. 2026 : colonne unique
    // centrée et large, ordre naturel sur tous les écrans.
    final grandEcran = MediaQuery.sizeOf(context).width >= 700;
    final montrerMaCarte = onMaCarte != null && !visiteur;
    return ContenuCentre(
      largeurMax: grandEcran ? 1080 : Grille.largeurMax,
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(
          grandEcran ? 10 : Grille.margePage,
          Grille.margePage,
          grandEcran ? 10 : Grille.margePage,
          Grille.basPage + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          // Recherche globale existante, Publier réservé au
          // rôle administrateur par la racine, inchangés.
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
          // Stories, icône seule, bande existante inchangée.
          bandeStories ?? const StoriesStrip(),
          if (enCours.isNotEmpty) ...[
            const SizedBox(height: Grille.section),
            _TitreSection(
              tr('Maintenant'),
              // Toutes les activités en cours, rien au bas :
              // Voir tout et l'ajout admin restent ici.
              action: futures.isEmpty ? _actionActivites(context) : null,
            ),
            const SizedBox(height: Grille.titreContenu),
            for (var i = 0; i < enCours.length; i++) ...[
              if (i > 0) const SizedBox(height: Grille.tuile),
              _CarteMaintenant(
                activite: enCours[i],
                estAdmin: campsEstAdmin,
                onModifierCamp: onModifierCamp,
              ),
            ],
          ],
          if (verset != null || quizActuel != null) ...[
            const SizedBox(height: Grille.section),
            _TitreSection(tr('Aujourd’hui')),
            const SizedBox(height: Grille.titreContenu),
            if (verset != null)
              _CartePriere(
                verset: verset,
                enEcoute: enEcoute,
                onEcouter: onEcouter,
                onPartager: onPartager,
                onVoirCarte: onVoirCarte,
                onOuvrirBible: onOuvrirBible,
              ),
            if (verset != null && quizActuel != null)
              const SizedBox(height: Grille.tuile),
            if (quizActuel != null)
              Center(
                child: ConstrainedBox(
                  constraints: BoxConstraints(
                      maxWidth: grandEcran ? 860 : double.infinity),
                  child: CarteQuizAccueil(
                    quiz: quizActuel,
                    onRepondre: onRepondre,
                    onQuestionSuivante: onQuestionSuivante,
                    dejaJoue: quizJourFait,
                    estAdmin: quizEstAdmin,
                    onAjouterQuestion: onAjouterQuestionQuiz,
                    onGererQuestions: onGererQuestionsQuiz,
                  ),
                ),
              ),
          ],
          // À terminer : Premiers pas existant, à cet
          // emplacement. La carte se masque seule quand elle
          // est finie ou fermée, aucun titre externe, jamais
          // de titre orphelin au-dessus du vide.
          if (premiersPas != null) ...[
            const SizedBox(height: Grille.section),
            premiersPas!,
          ],
          const SizedBox(height: Grille.section),
          _TitreSection(tr('Accès rapides')),
          const SizedBox(height: Grille.titreContenu),
          _AccesRapides(
            grandEcran: grandEcran,
            visiteur: visiteur,
            onStructure: onStructure,
            onChainePriere: onChainePriere,
            onCotisations: onCotisations,
            onParoleVivante: onParoleVivante,
          ),
          if (montrerMaCarte) ...[
            const SizedBox(height: Grille.section),
            _RangeeMaCarte(onMaCarte: onMaCarte!),
          ],
          if (futures.isNotEmpty) ...[
            const SizedBox(height: Grille.section),
            _TitreSection(tr('Activités à venir'),
                action: _actionActivites(context)),
            const SizedBox(height: Grille.titreContenu),
            ActivitesAVenir(
              activites: futures,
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
            style: TextButton.styleFrom(foregroundColor: _bleuTexte(context)),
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

/// Titre de section court, encre avec trait bleu smart.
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
            fontSize: 16,
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 6),
        Container(
          width: 28,
          height: 3,
          decoration: BoxDecoration(
            color: _bleuSmart,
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
/// bleue, un toucher ouvre la recherche globale existante.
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
            Icon(LucideIcons.search, color: _bleuSmart, size: 20),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                  tr('Rechercher un verset, un membre, un événement...'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                      color: CouleursTheme.encreSecondaire(context),
                      fontSize: 14)),
            ),
          ]),
        ),
      ),
    );
  }
}

/// Bouton carré Publier, à côté de la barre de recherche.
/// Maquette du 8 déc. 2026, refonte smart : carré blanc à
/// bordure bleue fine, icône stylo bleue. Il ouvre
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
        side: BorderSide(color: _bleuSmart, width: 1.2),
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
            color: _bleuSmart,
            size: 22,
          ),
        ),
      ),
    );
  }
}

/// Prière du jour, verset du jour en rotation.
/// Blanc dominant, accents bleus smart, bas blanc après le
/// trait, là où sont Écouter, Partager et Ouvrir dans la Bible.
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
            color: _bleuSmart.withValues(alpha: 0.07),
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
                    color: _bleuTexte(context),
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
                  padding:
                      const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                  decoration: BoxDecoration(
                    color: _bleuPastille(context),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    verset.reference,
                    style: TextStyle(
                      color: _bleuTexte(context),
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
                        foregroundColor: _bleuTexte(context),
                      ),
                      child: Text(
                        tr('Voir la carte du verset'),
                        style: TextStyle(
                          color: _bleuTexte(context),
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
          Container(height: 1, color: CouleursTheme.ligne(context)),
          Container(
            // Blanc dominant, le bas suit la carte partout.
            color: CouleursTheme.carte(context),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            child: Row(
              children: [
                Expanded(
                  flex: 1,
                  // Lot 7, diagnostic 10 déc. 2026 : à 320 px,
                  // Écouter demande 79 px pour 68 px, libellé
                  // dépassant. Libellé tronqué avec ellipsis.
                  child: TextButton(
                    onPressed: onEcouter,
                    style: TextButton.styleFrom(
                        padding: const EdgeInsets.symmetric(horizontal: 4)),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          enEcoute
                              ? LucideIcons.square
                              : LucideIcons.headphones,
                          size: 16,
                          color: _bleuSmart,
                        ),
                        const SizedBox(width: 4),
                        Flexible(
                          child: Text(
                            enEcoute ? tr('Arrêter') : tr('Écouter'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                                color: CouleursTheme.encre(context),
                                fontSize: 12,
                                fontWeight: FontWeight.w700),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                Expanded(
                  flex: 1,
                  child: TextButton(
                    onPressed: onPartager,
                    style: TextButton.styleFrom(
                        padding: const EdgeInsets.symmetric(horizontal: 4)),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(LucideIcons.share2, size: 16, color: _bleuSmart),
                        const SizedBox(width: 4),
                        Flexible(
                          child: Text(
                            tr('Partager'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                                color: CouleursTheme.encre(context),
                                fontSize: 12,
                                fontWeight: FontWeight.w700),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                Expanded(
                  flex: 2,
                  child: TextButton(
                    onPressed: onOuvrirBible,
                    style: TextButton.styleFrom(
                        padding: const EdgeInsets.symmetric(horizontal: 4)),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Flexible(
                          child: Text(
                            tr('Ouvrir dans la Bible'),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: TextStyle(
                                color: CouleursTheme.encre(context),
                                fontSize: 12,
                                fontWeight: FontWeight.w700),
                          ),
                        ),
                        const SizedBox(width: 4),
                        Icon(LucideIcons.arrowRight,
                            size: 16, color: _bleuSmart),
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

/// Accès rapides, T20, grille 2 colonnes, chaque tuile est
/// une carte blanche individuelle à bordure, visible sur le
/// fond blanc pur. Tuiles resserrées : hauteur 48 px, rayon
/// 14 px, icône 32 px, glyphe 18 px, marges 8 px, écart
/// icône et libellé 8 px, écarts de grille 6 px, jamais un
/// ratio.
class _AccesRapides extends StatelessWidget {
  const _AccesRapides({
    this.grandEcran = false,
    this.visiteur = false,
    this.onStructure,
    this.onChainePriere,
    this.onCotisations,
    this.onParoleVivante,
  });
  final bool grandEcran;
  final bool visiteur;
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
        _bleuPastille(context),
        _bleuSmart,
      ),
      _TuileAcces(
        // 6 déc. 2026 : la main de prière ne convenait pas,
        // retour à la chaîne par défaut, décision d'Axel.
        LucideIcons.link,
        tr('Chaîne de prière'),
        _bleuPastille(context),
        _bleuSmart,
      ),
      _TuileAcces(
        LucideIcons.circleDollarSign,
        tr('Cotisations'),
        _bleuPastille(context),
        _bleuSmart,
      ),
      _TuileAcces(
        null,
        tr('Média Chrétien'),
        _bleuPastille(context),
        _bleuSmart,
        widget: const IconeMediaChretien(taille: 32),
      ),
    ];
    final rappels = <VoidCallback?>[
      onStructure,
      onChainePriere,
      onCotisations,
      onParoleVivante,
    ];
    // Lot C, 11 déc. 2026 : le visiteur ne reçoit ni
    // Structure, tuile 0, ni Cotisations, tuile 2. Les autres
    // comptes gardent les quatre tuiles, comme avant.
    final visibles = [
      for (var i = 0; i < tuiles.length; i++)
        if (!visiteur || (i != 0 && i != 2)) i,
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
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: grandEcran && visibles.length > 2 ? 4 : 2,
        mainAxisSpacing: 6,
        crossAxisSpacing: 6,
        mainAxisExtent: grandEcran ? 56 : 48,
      ),
      itemCount: visibles.length,
      itemBuilder: (context, index) {
        final i = visibles[index];
        final tuile = tuiles[i];
        return Material(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(14),
          child: InkWell(
            borderRadius: BorderRadius.circular(14),
            onTap: rappels[i],
            child: Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: CouleursTheme.ligne(context)),
                boxShadow: [
                  BoxShadow(
                    color: _bleuSmart.withValues(alpha: 0.05),
                    blurRadius: 12,
                    offset: const Offset(0, 4),
                  ),
                ],
              ),
              child: Row(
                children: [
                  Container(
                    width: 32,
                    height: 32,
                    decoration: BoxDecoration(
                      color: tuile.fond,
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: tuile.widget ??
                        (tuile.icone == null
                            ? const SizedBox.shrink()
                            : Icon(tuile.icone!,
                                color: tuile.couleurIcone, size: 18)),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    // Titre seul, sans sous-titre depuis le 5 déc.
                    // 2026, règle du 24 nov. : pas d'explication.
                    // Un Text direct dans l'Expanded se cale sur la
                    // hauteur de la tuile comme avant, sans débordement.
                    child: Text(
                      tuile.libelle,
                      // Hauteur fixe 48 px, libellé sans garde à 320 px.
                      // Deux lignes au maximum, avec ellipsis.
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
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

/// Maintenant, refonte smart : une activité en cours, carte
/// blanche à bordure fine, pastille En cours bleue, titre et
/// lieu existants seulement. Toucher, rappel existant de
/// l'activité. Crayon administrateur gardé, comme au bas.
class _CarteMaintenant extends StatelessWidget {
  const _CarteMaintenant({
    required this.activite,
    this.estAdmin = false,
    this.onModifierCamp,
  });
  final ActiviteAVenir activite;
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  @override
  Widget build(BuildContext context) {
    final a = activite;
    return Material(
      color: CouleursTheme.carte(context),
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: a.onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: CouleursTheme.ligne(context)),
          ),
          child: Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _bleuPastille(context),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(LucideIcons.calendarDays,
                    color: _bleuSmart, size: 19),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      a.titre,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                        fontSize: 14,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                    if (a.lieu.isNotEmpty) ...[
                      const SizedBox(height: 2),
                      Text(
                        a.lieu,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: CouleursTheme.encreSecondaire(context),
                          fontSize: 12.5,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
                decoration: BoxDecoration(
                  color: _bleuPastille(context),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  tr('En cours'),
                  style: TextStyle(
                    color: _bleuTexte(context),
                    fontSize: 11.5,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              if (estAdmin && onModifierCamp != null)
                IconButton(
                  onPressed: () => onModifierCamp!(a),
                  icon: const Icon(LucideIcons.pencil, size: 18),
                  tooltip: tr('Modifier'),
                  color: _bleuSmart,
                  visualDensity: VisualDensity.compact,
                )
              else if (a.onTap != null) ...[
                const SizedBox(width: 4),
                Icon(LucideIcons.chevronRight,
                    color: CouleursTheme.encreSecondaire(context), size: 18),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

/// Ma carte, refonte smart : rangée blanche unique, icône et
/// libellé existants du tiroir, aucun nom ni QR inventé ici.
/// Affichée seulement avec un rappel, jamais au visiteur.
class _RangeeMaCarte extends StatelessWidget {
  const _RangeeMaCarte({required this.onMaCarte});
  final VoidCallback onMaCarte;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: CouleursTheme.carte(context),
      borderRadius: BorderRadius.circular(16),
      child: InkWell(
        borderRadius: BorderRadius.circular(16),
        onTap: onMaCarte,
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: CouleursTheme.ligne(context)),
          ),
          child: Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: BoxDecoration(
                  color: _bleuPastille(context),
                  borderRadius: BorderRadius.circular(12),
                ),
                child:
                    const Icon(LucideIcons.idCard, color: _bleuSmart, size: 19),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  tr('Ma carte'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    color: CouleursTheme.encre(context),
                    fontSize: 14,
                    fontWeight: FontWeight.w800,
                  ),
                ),
              ),
              Icon(LucideIcons.chevronRight,
                  color: CouleursTheme.encreSecondaire(context), size: 18),
            ],
          ),
        ),
      ),
    );
  }
}

class _TuileAcces {
  const _TuileAcces(
    this.icone,
    this.libelle,
    this.fond,
    this.couleurIcone, {
    this.widget,
  });
  final IconData? icone;
  final String libelle;
  final Color fond;
  final Color couleurIcone;
  final Widget? widget;
}
