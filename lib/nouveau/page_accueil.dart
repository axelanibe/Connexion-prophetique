// Accueil refonte smart finale, 17 déc. 2026.
// Identité propre, héros bleu, recherche flottante,
// stories taille raisonnable, Maintenant selon rôle et
// moment, raccourcis uniques, un seul rappel Premiers
// pas, Reprendre la Bible, Prière immersive, Jeux
// bibliques gardés. Cotisation retirée de l'accueil,
// gardée dans Plus. Fonctions toutes gardées.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import '../stories.dart' show StoriesStrip;
import 'activites_venir.dart';
import 'carte_quiz.dart';
import 'palette.dart';
import 'smart.dart';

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

class PageAccueil extends StatefulWidget {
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
    this.nomMembre = '',
    this.onComposer,
    this.onDirect,
    this.onPhoto,
    this.repriseBible,
    this.onReprendreBible,
    this.onJeux,
    this.heure,
  });

  final bool visiteur;
  final VoidCallback? onSearch;
  final VoidCallback? onPublier;
  final VersetPriere? versetPriere;
  final bool enEcoute;
  final VoidCallback? onEcouter;
  final VoidCallback? onPartager;
  final VoidCallback? onVoirCarte;
  final VoidCallback? onOuvrirBible;
  final QuizAccueil? quiz;
  final ValueChanged<int>? onRepondre;
  final VoidCallback? onQuestionSuivante;
  final bool quizJourFait;
  final VoidCallback? onStructure;
  final VoidCallback? onChainePriere;

  /// Gardé pour compatibilité des appels. Cotisation
  /// retirée de l'accueil, sans pression, elle vit dans
  /// Plus. Jamais affichée ici.
  final VoidCallback? onCotisations;
  final VoidCallback? onParoleVivante;
  final VoidCallback? onVoirCamps;
  final bool quizEstAdmin;
  final VoidCallback? onAjouterQuestionQuiz;
  final VoidCallback? onGererQuestionsQuiz;
  final bool campsEstAdmin;
  final VoidCallback? onAjouterCamp;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;
  final List<ActiviteAVenir> activites;
  final Widget? bandeStories;
  final Widget? premiersPas;
  final VoidCallback? onMaCarte;
  final String nomMembre;
  final VoidCallback? onComposer;
  final VoidCallback? onDirect;
  final VoidCallback? onPhoto;

  /// Reprise Bible réelle, par exemple Exode 1, verset 8.
  /// Null sans lecture commencée, aucune donnée inventée.
  final String? repriseBible;
  final VoidCallback? onReprendreBible;
  final VoidCallback? onJeux;

  /// Heure du moment, tests seulement.
  final int? heure;

  @override
  State<PageAccueil> createState() => _PageAccueilState();
}

class _EntreeAccueil {
  const _EntreeAccueil(this.libelle, this.icone, this.onTap);
  final String libelle;
  final IconData icone;
  final VoidCallback? onTap;
}

class _PageAccueilState extends State<PageAccueil> {
  bool _amen = false;
  bool _priereMasquee = false;

  String get _prenom {
    final mots = widget.nomMembre
        .trim()
        .split(RegExp(r'\s+'))
        .where((m) => m.isNotEmpty)
        .toList();
    return mots.isEmpty ? '' : mots.first;
  }

  /// Carte Reprendre la Bible visible, elle est la seule
  /// entrée Bible de l'accueil. Sans elle, la tuile Bible
  /// revient dans le pool, une seule fois.
  bool get _repriseVisible =>
      widget.repriseBible != null || widget.versetPriere != null;

  /// Activité en cours ou à venir visible, elle est la
  /// seule entrée Camps de l'accueil. Sans activité, la
  /// tuile Camps revient dans le pool, une seule fois.
  bool get _activiteVisible => widget.activites.any((a) => !a.terminee);

  /// Pool unique des entrées, selon le rôle et le moment.
  /// Jeux bibliques absent, sa section est toujours là.
  /// Bible et Camps absents quand leur carte ou leur
  /// section est là. Prière et Chaîne prière, même
  /// destination, une seule des deux dans le pool.
  /// Maintenant prend la tête, Accès rapides prend la
  /// suite, aucun doublon entre les deux rangées.
  List<_EntreeAccueil> get _pool {
    final heure = widget.heure ?? DateTime.now().hour;
    final priere = _EntreeAccueil(
        tr('Prière'), LucideIcons.handHeart, widget.onChainePriere);
    final chaine = _EntreeAccueil(
        tr('Chaîne prière'), LucideIcons.link, widget.onChainePriere);
    final bible = _EntreeAccueil(tr('Bible'), LucideIcons.bookOpen,
        widget.onReprendreBible ?? widget.onOuvrirBible);
    final carte =
        _EntreeAccueil(tr('Ma carte'), LucideIcons.idCard, widget.onMaCarte);
    final media = _EntreeAccueil(
        tr('Média Chrétien'), LucideIcons.radio, widget.onParoleVivante);
    final structure =
        _EntreeAccueil(tr('Structure'), LucideIcons.church, widget.onStructure);
    final camps =
        _EntreeAccueil(tr('Camps'), LucideIcons.tent, widget.onVoirCamps);
    if (widget.visiteur) {
      return [
        media,
        chaine,
        if (!_activiteVisible) camps,
        if (!_repriseVisible) bible,
      ];
    }
    if (heure < 12) {
      return [
        priere,
        if (!_repriseVisible) bible,
        carte,
        media,
        structure,
        if (!_activiteVisible) camps,
      ];
    }
    if (heure < 18) {
      return [
        if (!_repriseVisible) bible,
        media,
        carte,
        structure,
        chaine,
        if (!_activiteVisible) camps,
      ];
    }
    return [
      chaine,
      media,
      carte,
      structure,
      if (!_repriseVisible) bible,
      if (!_activiteVisible) camps,
    ];
  }

  /// Maintenant, tête du pool selon le moment.
  List<_EntreeAccueil> get _maintenant {
    final pool = _pool;
    return pool.take(pool.length > 4 ? 3 : 2).toList();
  }

  /// Accès rapides, suite du pool, jamais un doublon de
  /// Maintenant, jamais Jeux ni Camps en section.
  List<_EntreeAccueil> get _raccourcis {
    final pool = _pool;
    return pool
        .skip(_maintenant.length)
        .where((e) => e.onTap != null)
        .take(4)
        .toList();
  }

  @override
  Widget build(BuildContext context) {
    final verset = widget.versetPriere;
    final aVenir = widget.activites.where((a) => !a.terminee).toList();
    final enCours = aVenir.where((a) => a.enCours).toList();
    final futures = aVenir.where((a) => !a.enCours).toList();
    var rang = 0;
    return ListView(
      // Marge basse large, la dernière carte reste entière
      // au-dessus de la pilule de navigation.
      padding: EdgeInsets.only(
        bottom: 96 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Cascade(
            rang: rang++,
            child: Padding(
                padding:
                    EdgeInsets.only(bottom: widget.onSearch == null ? 0 : 20),
                child: _heros(context))),
        const SizedBox(height: 10),
        Cascade(
          rang: rang++,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            // Stories compactes, sans titre orphelin. Bande
            // vide, elle se replie seule, sauf le cercle
            // Publier admin qui reste visible.
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxHeight: 132),
              child: widget.bandeStories ?? const StoriesStrip(),
            ),
          ),
        ),
        const SizedBox(height: 14),
        Cascade(
          rang: rang++,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TitreSmart(tr('Maintenant')),
                const SizedBox(height: 10),
                _rangeeEntrees(context, _maintenant),
                for (final activite in enCours) ...[
                  const SizedBox(height: 10),
                  _CarteMaintenant(
                    activite: activite,
                    estAdmin: widget.campsEstAdmin,
                    onModifierCamp: widget.onModifierCamp,
                  ),
                ],
              ],
            ),
          ),
        ),
        if (widget.repriseBible != null || verset != null) ...[
          const SizedBox(height: 18),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: _carteReprendreBible(context),
            ),
          ),
        ],
        // Un seul rappel, Premiers pas. Aucune cotisation,
        // aucun second bandeau sur l'accueil.
        if (widget.premiersPas != null) ...[
          const SizedBox(height: 18),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: widget.premiersPas!,
            ),
          ),
        ],
        if (verset != null && !_priereMasquee) ...[
          const SizedBox(height: 18),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Titre entier, hauteur de ligne large, le
                  // jambage du j n'est jamais rogné en haut.
                  Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Text(
                      tr('Aujourd’hui'),
                      maxLines: 1,
                      style: TextStyle(
                        fontSize: 17,
                        height: 1.35,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  _CartePriereImmersive(
                    verset: verset,
                    enEcoute: widget.enEcoute,
                    onEcouter: widget.onEcouter,
                    onPartager: widget.onPartager,
                    onVoirCarte: widget.onVoirCarte,
                    onOuvrirBible: widget.onOuvrirBible,
                    amen: _amen,
                    onAmen: () => setState(() => _amen = !_amen),
                    onMasquer: () => setState(() => _priereMasquee = true),
                  ),
                ],
              ),
            ),
          ),
        ],
        const SizedBox(height: 18),
        Cascade(
          rang: rang++,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TitreSmart(
                  tr('Jeux bibliques'),
                  action: widget.onJeux == null
                      ? null
                      : TextButton(
                          onPressed: widget.onJeux,
                          child: Text(tr('Jouer')),
                        ),
                ),
                const SizedBox(height: 10),
                if (widget.quiz != null)
                  CarteQuizAccueil(
                    quiz: widget.quiz!,
                    onRepondre: widget.onRepondre,
                    onQuestionSuivante: widget.onQuestionSuivante,
                    dejaJoue: widget.quizJourFait,
                    estAdmin: widget.quizEstAdmin,
                    onAjouterQuestion: widget.onAjouterQuestionQuiz,
                    onGererQuestions: widget.onGererQuestionsQuiz,
                  )
                else
                  CarteSmart(
                    onTap: widget.onJeux,
                    child: Row(children: [
                      const IconeDouce(LucideIcons.trophy),
                      const SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          tr('Quiz, duels et défis de cellule'),
                          style: TextStyle(
                            fontWeight: FontWeight.w700,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                      ),
                      Icon(LucideIcons.chevronRight,
                          color: CouleursTheme.doux(context)),
                    ]),
                  ),
              ],
            ),
          ),
        ),
        if (_raccourcis.isNotEmpty) ...[
          const SizedBox(height: 18),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  TitreSmart(tr('Accès rapides')),
                  const SizedBox(height: 10),
                  _rangeeEntrees(context, _raccourcis),
                ],
              ),
            ),
          ),
        ],
        if (futures.isNotEmpty) ...[
          const SizedBox(height: 18),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  TitreSmart(
                    tr('Activités à venir'),
                    action: _actionActivites(context),
                  ),
                  const SizedBox(height: 10),
                  ActivitesAVenir(
                    activites: futures,
                    estAdmin: widget.campsEstAdmin,
                    onModifierCamp: widget.onModifierCamp,
                  ),
                ],
              ),
            ),
          ),
        ],
      ],
    );
  }

  Widget _heros(BuildContext context) {
    // Publier une seule fois. Admin, le cercle Publier des
    // stories ouvre Story ou Témoignage, la pilule du héros
    // se retire. Membre, pas de cercle story, la pilule
    // reste son entrée Publier.
    final actions = <(IconData, String, VoidCallback?)>[
      if (!widget.visiteur &&
          !widget.campsEstAdmin &&
          widget.onComposer != null)
        (LucideIcons.penLine, tr('Publier'), widget.onComposer),
      if (!widget.visiteur && widget.onPhoto != null)
        (LucideIcons.image, tr('Photo'), widget.onPhoto),
      if (widget.onDirect != null)
        (LucideIcons.video, tr('En direct'), widget.onDirect),
      if (widget.campsEstAdmin && widget.onPublier != null)
        (LucideIcons.megaphone, tr('Actualité'), widget.onPublier),
    ];
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Container(
          width: double.infinity,
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 36),
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [
                PaletteNouvelle.bleuNuitProfond,
                PaletteNouvelle.bleuProfond,
                PaletteNouvelle.bleu,
                PaletteNouvelle.bleuDoux,
              ],
            ),
            borderRadius: BorderRadius.vertical(bottom: Radius.circular(28)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                widget.visiteur
                    ? tr('Bienvenue')
                    : _prenom.isEmpty
                        ? tr('Shalom')
                        : '${tr('Shalom')}, $_prenom',
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 24,
                  height: 1.15,
                  fontWeight: FontWeight.w900,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                tr('Former pour mieux servir'),
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.9),
                  fontSize: 13.5,
                  fontWeight: FontWeight.w600,
                ),
              ),
              if (actions.isNotEmpty) ...[
                const SizedBox(height: 12),
                // Pilules en grille deux colonnes égales,
                // Actualité alignée, jamais décentrée seule
                // sur une ligne. Contenu centré dans la pilule.
                LayoutBuilder(
                  builder: (context, contraintes) {
                    final largeur = actions.length == 1
                        ? contraintes.maxWidth
                        : (contraintes.maxWidth - 8) / 2;
                    return Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        for (final action in actions)
                          SizedBox(
                            width: largeur,
                            height: 40,
                            child: Material(
                              color: Colors.white.withValues(alpha: 0.16),
                              borderRadius: BorderRadius.circular(999),
                              child: InkWell(
                                borderRadius: BorderRadius.circular(999),
                                onTap: action.$3,
                                child: Padding(
                                  padding: const EdgeInsets.symmetric(
                                      horizontal: 12, vertical: 6),
                                  child: Row(
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      Icon(action.$1,
                                          size: 17, color: Colors.white),
                                      const SizedBox(width: 7),
                                      Flexible(
                                        child: Text(
                                          action.$2,
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: const TextStyle(
                                            color: Colors.white,
                                            fontWeight: FontWeight.w800,
                                            fontSize: 13,
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ),
                            ),
                          ),
                      ],
                    );
                  },
                ),
              ],
            ],
          ),
        ),
        if (widget.onSearch != null)
          Positioned(
            left: 16,
            right: 16,
            bottom: -20,
            child: Material(
              color: CouleursTheme.carte(context),
              elevation: 6,
              shadowColor: PaletteNouvelle.bleuProfond.withValues(alpha: 0.22),
              borderRadius: BorderRadius.circular(999),
              child: InkWell(
                borderRadius: BorderRadius.circular(999),
                onTap: widget.onSearch,
                // Recherche hauteur normale, 48 px fixes.
                child: SizedBox(
                  height: 48,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    child: Row(children: [
                      Icon(LucideIcons.search,
                          size: 18, color: CouleursTheme.accentIcone(context)),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          tr('Rechercher un verset, un membre, un événement'),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            color: CouleursTheme.doux(context),
                            fontSize: 13.5,
                          ),
                        ),
                      ),
                    ]),
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }

  /// Rangée de tuiles égales, même largeur, même hauteur,
  /// libellé réservé sur deux lignes, grille nette.
  Widget _rangeeEntrees(BuildContext context, List<_EntreeAccueil> entrees) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        for (var i = 0; i < entrees.length; i++) ...[
          if (i > 0) const SizedBox(width: 8),
          Expanded(
            child: SizedBox(
              height: 104,
              child: CarteSmart(
                onTap: entrees[i].onTap,
                padding:
                    const EdgeInsets.symmetric(horizontal: 6, vertical: 10),
                child: Column(children: [
                  IconeDouce(entrees[i].icone, taille: 42),
                  const SizedBox(height: 7),
                  SizedBox(
                    height: 30,
                    child: Text(
                      entrees[i].libelle,
                      maxLines: 2,
                      textAlign: TextAlign.center,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 12,
                        height: 1.2,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
          ),
        ],
      ],
    );
  }

  Widget _carteReprendreBible(BuildContext context) {
    final reprise = widget.repriseBible;
    return CarteSmart(
      onTap: widget.onReprendreBible ?? widget.onOuvrirBible,
      child: Row(children: [
        const IconeDouce(LucideIcons.bookOpen, taille: 48),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                tr('Reprendre la Bible'),
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w900,
                  color: CouleursTheme.encre(context),
                ),
              ),
              const SizedBox(height: 2),
              Text(
                reprise ?? widget.versetPriere?.reference ?? '',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style:
                    TextStyle(fontSize: 13, color: CouleursTheme.doux(context)),
              ),
            ],
          ),
        ),
        FilledButton(
          onPressed: widget.onReprendreBible ?? widget.onOuvrirBible,
          style: FilledButton.styleFrom(
            backgroundColor: PaletteNouvelle.bleu,
            foregroundColor: Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(999),
            ),
          ),
          child: Text(tr('Continuer')),
        ),
      ]),
    );
  }

  Widget? _actionActivites(BuildContext context) {
    final voirTout = widget.onVoirCamps == null
        ? null
        : TextButton(
            onPressed: widget.onVoirCamps,
            child: Text(tr('Voir tout')),
          );
    final ajouter = widget.onAjouterCamp;
    if (!widget.campsEstAdmin || ajouter == null) return voirTout;
    return Row(mainAxisSize: MainAxisSize.min, children: [
      IconButton(
        onPressed: ajouter,
        icon: const Icon(LucideIcons.plus),
        tooltip: tr('Ajouter un camp'),
        color: CouleursTheme.accentIcone(context),
      ),
      if (voirTout != null) voirTout,
    ]);
  }
}

/// Prière du jour immersive, héros bleu profond, texte
/// blanc lisible, actions gardées.
class _CartePriereImmersive extends StatelessWidget {
  const _CartePriereImmersive({
    required this.verset,
    required this.enEcoute,
    this.onEcouter,
    this.onPartager,
    this.onVoirCarte,
    this.onOuvrirBible,
    this.amen = false,
    this.onAmen,
    this.onMasquer,
  });
  final VersetPriere verset;
  final bool enEcoute;
  final VoidCallback? onEcouter;
  final VoidCallback? onPartager;
  final VoidCallback? onVoirCarte;
  final VoidCallback? onOuvrirBible;
  final bool amen;
  final VoidCallback? onAmen;
  final VoidCallback? onMasquer;

  @override
  Widget build(BuildContext context) {
    Widget action(IconData icone, String libelle, VoidCallback? onTap,
        {bool actif = false}) {
      return Expanded(
        child: TextButton(
          onPressed: onTap,
          style: TextButton.styleFrom(
            foregroundColor: Colors.white,
            backgroundColor: actif
                ? Colors.white.withValues(alpha: 0.24)
                : Colors.white.withValues(alpha: 0.12),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(999),
            ),
            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 10),
          ),
          child: Row(mainAxisSize: MainAxisSize.min, children: [
            Icon(icone, size: 16, color: Colors.white),
            const SizedBox(width: 5),
            Flexible(
              child: Text(
                libelle,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                    fontSize: 12.5, fontWeight: FontWeight.w800),
              ),
            ),
          ]),
        ),
      );
    }

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            PaletteNouvelle.bleuNuitProfond,
            PaletteNouvelle.bleuProfond,
            PaletteNouvelle.bleu,
          ],
        ),
        borderRadius: BorderRadius.circular(24),
        boxShadow: [
          BoxShadow(
            color: PaletteNouvelle.bleuProfond.withValues(alpha: 0.28),
            blurRadius: 24,
            offset: const Offset(0, 12),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(children: [
            Expanded(
              child: Text(
                tr('PRIÈRE DU JOUR'),
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.86),
                  fontSize: 12,
                  fontWeight: FontWeight.w900,
                  letterSpacing: 1.4,
                ),
              ),
            ),
            IconButton(
              onPressed: onMasquer,
              icon: const Icon(LucideIcons.x, size: 20, color: Colors.white),
              tooltip: tr('Masquer'),
            ),
          ]),
          Text(
            verset.texte,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 18,
              height: 1.45,
              fontStyle: FontStyle.italic,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.18),
              borderRadius: BorderRadius.circular(999),
            ),
            child: Text(
              verset.reference,
              style: const TextStyle(
                color: Colors.white,
                fontSize: 13,
                fontWeight: FontWeight.w900,
              ),
            ),
          ),
          if (onVoirCarte != null) ...[
            const SizedBox(height: 8),
            TextButton(
              onPressed: onVoirCarte,
              style: TextButton.styleFrom(foregroundColor: Colors.white),
              child: Text(tr('Voir la carte du verset')),
            ),
          ],
          const SizedBox(height: 12),
          Row(children: [
            action(
              enEcoute ? LucideIcons.square : LucideIcons.headphones,
              enEcoute ? tr('Arrêter') : tr('Écouter'),
              onEcouter,
            ),
            const SizedBox(width: 8),
            action(LucideIcons.handHeart, tr('Amen'), onAmen, actif: amen),
            const SizedBox(width: 8),
            action(LucideIcons.share2, tr('Partager'), onPartager),
            const SizedBox(width: 8),
            // Lire le verset du jour, distinct de Reprendre la Bible.
            action(LucideIcons.bookOpen, tr('Lire'), onOuvrirBible),
          ]),
        ],
      ),
    );
  }
}

/// Activité en cours dans Maintenant, lieu une seule fois.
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
    return CarteSmart(
      onTap: a.onTap,
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      child: Row(children: [
        const IconeDouce(LucideIcons.calendarDays, taille: 38),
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
                    color: CouleursTheme.doux(context),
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
            color: CouleursTheme.pastille(context),
            borderRadius: BorderRadius.circular(999),
          ),
          child: Text(
            tr('En cours'),
            style: TextStyle(
              color: CouleursTheme.accentTexte(context),
              fontSize: 11.5,
              fontWeight: FontWeight.w800,
            ),
          ),
        ),
        if (estAdmin && onModifierCamp != null)
          IconButton(
            onPressed: () => onModifierCamp!(a),
            icon: const Icon(LucideIcons.pencil, size: 17),
            tooltip: tr('Modifier le camp'),
            color: CouleursTheme.accentIcone(context),
          ),
      ]),
    );
  }
}
