// Accueil désengorgé, 18 déc. 2026. Essentiel seulement.
// Salutation selon le moment, mot valorisant qui tourne,
// recherche, stories compactes en haut, Maintenant,
// Reprendre la Bible, Prière du jour partageable en
// story et WhatsApp, Jeux, raccourcis, camp résumé.
// Photo, Actualité, En direct et Premiers pas retirés
// de l'accueil. Premiers pas, première connexion
// seulement, hors accueil. Devise gardée ailleurs.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../i18n.dart';
import '../stories.dart' show StoriesStrip;
import 'carte_quiz.dart';
import 'palette.dart';
import 'partage_verset.dart' show partagerVersetWhatsApp;
import 'smart.dart';

/// Salutation selon l'heure locale. Matin, après-midi,
/// soir, nuit. Clé française, traduite par tr().
String salutationAccueil(int heure) {
  if (heure >= 5 && heure < 12) return 'Bonjour';
  if (heure >= 12 && heure < 18) return 'Bon après-midi';
  if (heure >= 18 && heure < 23) return 'Bonsoir';
  return 'Bonne nuit';
}

/// Mots valorisants de l'accueil, à la place de Shalom et
/// de la devise. Douze phrases, rotation douce, le toucher
/// avance. Clés françaises, traduites par tr().
const List<String> motsValorisantsAccueil = [
  'Tu es un don de Dieu',
  'Tu es aimé de Dieu',
  'Dieu a un plan pour ta vie',
  'Tu as du prix aux yeux de Dieu',
  'Dieu marche avec toi',
  'Tu n’es jamais seul, Dieu est là',
  'Ta vie a un sens',
  'Dieu te relève chaque jour',
  'Tu es une bénédiction pour les autres',
  'La grâce de Dieu t’accompagne',
  'Dieu entend ta prière',
  'Avance avec confiance, Dieu te guide',
];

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
    this.onDon,
    this.onPartagerStory,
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

  /// Gardé pour compatibilité des appels. Actualité
  /// retirée de l'accueil, désengorgement validé.
  /// Jamais affichée ici, fonction gardée ailleurs.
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

  /// Gardé pour compatibilité des appels. Premiers pas
  /// retirés de l'accueil, première connexion seulement,
  /// hors accueil. Jamais affichés ici.
  final Widget? premiersPas;
  final VoidCallback? onMaCarte;

  /// Raccourci Don de l'accueil, essentiel gardé.
  final VoidCallback? onDon;

  /// Partage du verset du jour en story, création de
  /// story préremplie avec le verset exact affiché.
  final VoidCallback? onPartagerStory;
  final String nomMembre;
  final VoidCallback? onComposer;

  /// Gardés pour compatibilité des appels. En direct et
  /// Photo retirés de l'accueil, désengorgement validé.
  /// Jamais affichés ici, fonctions gardées ailleurs.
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

  /// Mot valorisant courant. Départ selon le jour de
  /// l'année, il change chaque jour sans hasard.
  int _motIndex = () {
    final now = DateTime.now();
    final jour = now.difference(DateTime(now.year)).inDays;
    return jour % motsValorisantsAccueil.length;
  }();
  Timer? _rotationMots;
  bool _mouvementReduit = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // Mouvement réduit respecté, aucune rotation auto.
    // Le toucher avance toujours, changement net.
    final reduit = mouvementReduit(context);
    if (reduit != _mouvementReduit || _rotationMots == null) {
      _mouvementReduit = reduit;
      _demarrerRotation();
    }
  }

  void _demarrerRotation() {
    _rotationMots?.cancel();
    _rotationMots = null;
    if (_mouvementReduit) return;
    _rotationMots = Timer.periodic(const Duration(seconds: 7), (_) {
      if (mounted) _motSuivant(relancer: false);
    });
  }

  void _motSuivant({bool relancer = true}) {
    setState(() => _motIndex = (_motIndex + 1) % motsValorisantsAccueil.length);
    if (relancer) _demarrerRotation();
  }

  @override
  void dispose() {
    _rotationMots?.cancel();
    super.dispose();
  }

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
    final don = _EntreeAccueil(tr('Don'), LucideIcons.handCoins, widget.onDon);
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
        don,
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
        don,
        structure,
        chaine,
        if (!_activiteVisible) camps,
      ];
    }
    return [
      chaine,
      media,
      carte,
      don,
      structure,
      if (!_repriseVisible) bible,
      if (!_activiteVisible) camps,
    ];
  }

  @override
  Widget build(BuildContext context) {
    final verset = widget.versetPriere;
    final aVenir = widget.activites.where((a) => !a.terminee).toList();
    final camp = aVenir.isEmpty ? null : aVenir.first;
    var rang = 0;
    // Ordre maquette 23 déc. 2026, salutation, recherche,
    // stories, Prière du jour, quatre tuiles, Reprendre,
    // camp résumé. Titres de sections masqués.
    return ListView(
      padding: EdgeInsets.only(
        bottom: 96 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Cascade(
          rang: rang++,
          child: Padding(
            padding: EdgeInsets.only(bottom: widget.onSearch == null ? 0 : 20),
            child: _heros(context),
          ),
        ),
        const SizedBox(height: 12),
        Cascade(
          rang: rang++,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxHeight: 84),
              child: widget.bandeStories ?? const StoriesStrip(),
            ),
          ),
        ),
        if (verset != null && !_priereMasquee) ...[
          const SizedBox(height: 12),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: _CartePriereImmersive(
                verset: verset,
                enEcoute: widget.enEcoute,
                onEcouter: widget.onEcouter,
                onPartager: () => _choisirPartageVerset(context, verset),
                onVoirCarte: widget.onVoirCarte,
                onOuvrirBible: widget.onOuvrirBible,
                amen: _amen,
                onAmen: () => setState(() => _amen = !_amen),
                onMasquer: () => setState(() => _priereMasquee = true),
              ),
            ),
          ),
        ],
        const SizedBox(height: 14),
        Cascade(
          rang: rang++,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: _carteTuiles(context),
          ),
        ),
        if (widget.repriseBible != null || verset != null) ...[
          const SizedBox(height: 12),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: _carteReprendreBible(context),
            ),
          ),
        ],
        if (camp != null) ...[
          const SizedBox(height: 14),
          Cascade(
            rang: rang++,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: _carteCampResume(context, camp),
            ),
          ),
        ],
      ],
    );
  }

  /// Quatre tuiles maquette, une carte blanche. Membre,
  /// Prière, Ma carte, Don, Jeux. Visiteur, accès réels.
  Widget _carteTuiles(BuildContext context) {
    final entrees = widget.visiteur
        ? _pool.take(4).toList()
        : <_EntreeAccueil>[
            _EntreeAccueil(
                tr('Prière'), LucideIcons.heartPulse, widget.onChainePriere),
            _EntreeAccueil(
                tr('Ma carte'), LucideIcons.idCard, widget.onMaCarte),
            _EntreeAccueil(tr('Don'), LucideIcons.handHeart, widget.onDon),
            _EntreeAccueil(tr('Jeux'), LucideIcons.gamepad2, widget.onJeux),
          ];
    return CarteSmart(
      padding: const EdgeInsets.fromLTRB(8, 12, 8, 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          for (var i = 0; i < entrees.length; i++) ...[
            if (i > 0) const SizedBox(width: 2),
            Expanded(
              child: InkWell(
                borderRadius: BorderRadius.circular(16),
                onTap: entrees[i].onTap,
                child: SizedBox(
                  height: 74,
                  child: Column(children: [
                    IconeDouce(entrees[i].icone, taille: 46),
                    const SizedBox(height: 6),
                    Text(
                      entrees[i].libelle,
                      maxLines: 1,
                      textAlign: TextAlign.center,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ]),
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }

  /// Camp résumé maquette, données réelles seulement.
  Widget _carteCampResume(BuildContext context, ActiviteAVenir camp) {
    final dates = camp.datesTexte.isNotEmpty
        ? camp.datesTexte
        : camp.dateDebut == null
            ? tr('À confirmer')
            : '${camp.dateDebut!.day}/${camp.dateDebut!.month}/${camp.dateDebut!.year}';
    return CarteSmart(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            camp.titre,
            style: TextStyle(
              fontSize: 18,
              fontWeight: FontWeight.w900,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            [dates, if (camp.lieu.isNotEmpty) camp.lieu].join(', '),
            style:
                TextStyle(fontSize: 12.5, color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 46,
            child: FilledButton(
              onPressed: camp.onTap ?? widget.onVoirCamps,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.bleu,
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(18),
                ),
              ),
              child: Text(tr('Voir le camp')),
            ),
          ),
          if (widget.campsEstAdmin && widget.onModifierCamp != null)
            Align(
              alignment: Alignment.centerRight,
              child: IconButton(
                onPressed: () => widget.onModifierCamp!(camp),
                icon: const Icon(LucideIcons.pencil, size: 17),
                tooltip: tr('Modifier le camp'),
                color: CouleursTheme.accentIcone(context),
              ),
            ),
        ],
      ),
    );
  }

  String get _dateMoment {
    final maintenant = DateTime.now();
    final heure = widget.heure ?? maintenant.hour;
    final joursFr = [
      'Lundi',
      'Mardi',
      'Mercredi',
      'Jeudi',
      'Vendredi',
      'Samedi',
      'Dimanche'
    ];
    final joursEn = [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday'
    ];
    final moisFr = [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre'
    ];
    final moisEn = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ];
    final moment = heure >= 5 && heure < 12
        ? tr('Matin')
        : heure >= 12 && heure < 18
            ? tr('Après-midi')
            : heure >= 18 && heure < 23
                ? tr('Soir')
                : tr('Nuit');
    if (isEn) {
      return '${joursEn[maintenant.weekday - 1]} ${maintenant.day} '
          '${moisEn[maintenant.month - 1]} · $moment';
    }
    return '${joursFr[maintenant.weekday - 1]} ${maintenant.day} '
        '${moisFr[maintenant.month - 1]} · $moment';
  }

  Widget _heros(BuildContext context) {
    return Stack(
      clipBehavior: Clip.none,
      children: [
        Container(
          width: double.infinity,
          clipBehavior: Clip.antiAlias,
          decoration: const BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [
                PaletteNouvelle.blanc,
                PaletteNouvelle.fondDouxMaquette,
                Color(0xFFEAF0FA),
              ],
            ),
            borderRadius: BorderRadius.vertical(bottom: Radius.circular(24)),
          ),
          child: Stack(
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(18, 12, 18, 26),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      _dateMoment,
                      style: const TextStyle(
                        color: PaletteNouvelle.bleu,
                        fontSize: 12.5,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      widget.visiteur
                          ? tr('Bienvenue')
                          : _prenom.isEmpty
                              ? tr(salutationAccueil(
                                  widget.heure ?? DateTime.now().hour))
                              : '${tr(salutationAccueil(widget.heure ?? DateTime.now().hour))}, $_prenom',
                      style: const TextStyle(
                        color: PaletteNouvelle.titreProfond,
                        fontFamily: 'Lora',
                        fontSize: 32,
                        height: 1.1,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Semantics(
                      button: true,
                      label: tr('Mot du moment, toucher pour le suivant'),
                      child: InkWell(
                        onTap: () => _motSuivant(),
                        borderRadius: BorderRadius.circular(8),
                        child: AnimatedSwitcher(
                          duration: _mouvementReduit
                              ? Duration.zero
                              : const Duration(milliseconds: 450),
                          transitionBuilder: (child, animation) =>
                              FadeTransition(opacity: animation, child: child),
                          child: Align(
                            key: ValueKey(_motIndex),
                            alignment: Alignment.centerLeft,
                            child: Text(
                              tr(motsValorisantsAccueil[_motIndex]),
                              key: const ValueKey('motValorisant'),
                              style: const TextStyle(
                                color: Color(0xFF4A5266),
                                fontSize: 14,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        if (widget.onSearch != null)
          Positioned(
            left: 16,
            right: 16,
            bottom: -21,
            child: Material(
              color: CouleursTheme.carte(context),
              elevation: 2,
              shadowColor: PaletteNouvelle.bleuProfond.withValues(alpha: 0.10),
              borderRadius: BorderRadius.circular(18),
              child: InkWell(
                borderRadius: BorderRadius.circular(18),
                onTap: widget.onSearch,
                child: Container(
                  height: 44,
                  padding: const EdgeInsets.symmetric(horizontal: 14),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(18),
                    border: Border.all(color: CouleursTheme.ligne(context)),
                  ),
                  child: Row(children: [
                    Icon(LucideIcons.search,
                        size: 22, color: PaletteNouvelle.bleu),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        tr('Rechercher un verset, un membre, un événement'),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          color: CouleursTheme.doux(context),
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ]),
                ),
              ),
            ),
          ),
      ],
    );
  }

  /// Partage du verset du jour, choix clair. Story
  /// préremplie, WhatsApp direct, ou partage existant.
  /// Verset exact affiché, aucune donnée inventée.
  Future<void> _choisirPartageVerset(
      BuildContext context, VersetPriere verset) async {
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (c) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (widget.onPartagerStory != null)
              ListTile(
                leading: const Icon(LucideIcons.circlePlus),
                title: Text(tr('Partager en story')),
                onTap: () => Navigator.of(c).pop('story'),
              ),
            ListTile(
              leading: const Icon(LucideIcons.messageCircle),
              title: Text(tr('Partager sur WhatsApp')),
              onTap: () => Navigator.of(c).pop('whatsapp'),
            ),
            if (widget.onPartager != null)
              ListTile(
                leading: const Icon(LucideIcons.share2),
                title: Text(tr('Partager')),
                onTap: () => Navigator.of(c).pop('partager'),
              ),
          ],
        ),
      ),
    );
    if (choix == null || !mounted) return;
    if (choix == 'story') {
      widget.onPartagerStory?.call();
      return;
    }
    if (choix == 'whatsapp') {
      final ok = await partagerVersetWhatsApp(verset);
      if (!ok && mounted) {
        ScaffoldMessenger.of(this.context).showSnackBar(
          SnackBar(
              content: Text(tr('WhatsApp indisponible sur cet appareil.'))),
        );
      }
      return;
    }
    widget.onPartager?.call();
  }

  Widget _carteReprendreBible(BuildContext context) {
    final reprise = widget.repriseBible;
    return CarteSmart(
      onTap: widget.onReprendreBible ?? widget.onOuvrirBible,
      child: Row(children: [
        const IconeDouce(LucideIcons.bookOpen, taille: 44),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                tr('Reprendre la Bible'),
                style: TextStyle(
                  fontSize: 15.5,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
              const SizedBox(height: 2),
              Text(
                reprise ?? widget.versetPriere?.reference ?? '',
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                    fontSize: 12.5, color: CouleursTheme.doux(context)),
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
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [
            Color(0xFF123064),
            PaletteNouvelle.bleu,
            PaletteNouvelle.titreProfond,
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
      child: Stack(
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(18, 16, 18, 18),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(children: [
                  Expanded(
                    child: Text(
                      tr('PRIÈRE DU JOUR'),
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 12,
                        fontWeight: FontWeight.w800,
                        letterSpacing: 0.96,
                      ),
                    ),
                  ),
                  Container(
                    width: 28,
                    height: 2,
                    margin: const EdgeInsets.only(right: 4),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.orLogo,
                      borderRadius: BorderRadius.circular(999),
                    ),
                  ),
                  IconButton(
                    onPressed: onMasquer,
                    icon: const Icon(LucideIcons.x,
                        size: 20, color: Colors.white),
                    tooltip: tr('Masquer'),
                  ),
                ]),
                Text(
                  verset.texte,
                  style: const TextStyle(
                    color: Colors.white,
                    fontFamily: 'Lora',
                    fontSize: 18,
                    height: 1.5,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                const SizedBox(height: 12),
                Container(
                  padding:
                      const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    verset.reference,
                    style: const TextStyle(
                      color: PaletteNouvelle.bleu,
                      fontSize: 14,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                Row(children: [
                  action(
                    enEcoute ? LucideIcons.square : LucideIcons.headphones,
                    enEcoute ? tr('Arrêter') : tr('Écouter'),
                    onEcouter,
                  ),
                  const SizedBox(width: 8),
                  action(LucideIcons.thumbsUp, tr('Amen'), onAmen, actif: amen),
                  const SizedBox(width: 8),
                  action(LucideIcons.share2, tr('Partager'), onPartager),
                ]),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
