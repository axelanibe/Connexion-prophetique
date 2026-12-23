// Coquille refonte smart finale, 17 déc. 2026.
// Membre et admin séparés, principe e-System : chaque
// espace a son accueil, sa pilule de navigation et son
// menu Plus. Bascule par une porte unique dans Plus.
// Hamburger retiré. Pilule unique en verre, cinq entrées
// membre Accueil Bible Camps Connexion Plus, libellés
// visibles, aucun recouvrement du contenu. Assistant
// discret distinct, au-dessus de la pilule, jamais dans
// la barre. En-tête titre entier, CP, messages, cloche,
// avatar. Ouvrir l'application retiré. Retour écrit
// sans flèche dans les destinations.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../app_models.dart' show Member;
import '../appel_en_cours.dart';
import '../i18n.dart';
import 'avatar_membre.dart';
import 'destinations.dart';
import 'etats_ux.dart';
import 'modeles_t15.dart';
import 'page_neutre.dart';
import 'page_parametres.dart';
import 'page_plus.dart';
import 'palette.dart';
import 'reglage_theme.dart';
import 'roles_acces.dart';
import 'smart.dart';
import 'smart_pages.dart';
import 'theme_sombre.dart';
import 'veille_reseau.dart';

/// Marge basse réservée dans le contenu défilant : pilule
/// en verre plus Assistant discret, aucun recouvrement.
const double margeBasseCoquille = 28.0;

class NouvelleCoquille extends StatefulWidget {
  const NouvelleCoquille({
    super.key,
    required this.membre,
    this.nonLus,
    this.notificationsNonLues,
    this.onMessagerie,
    this.onRecherche,
    this.onAssistant,
    this.onDeconnexion,
    this.onSupprimerCompte,
    this.onCompteFusionne,
    this.accueil,
    this.connexion,
    this.messagerie,
    this.bible,
    this.librairie,
    this.profil,
    this.carte,
    this.chainePriere,
    this.suivi,
    this.opportunite,
    this.documents,
    this.croissance,
    this.fonctions,
    this.abonnement,
    this.espaceStructure,
    this.structure,
    this.etablissements,
    this.veille,
    this.boutonFlottant,
    this.notifications,
    this.journal,
    this.meditation,
    this.aPropos,
    this.presences,
    this.aide,
    this.cotisations,
    this.paroleVivante,
    this.mediaChretien,
    this.elections,
    this.competitions,
    this.camps,
    this.donEntraide,
    this.demarche,
    this.resultatsScolaires,
    this.etatCarte,
    this.roleCompte,
    this.scanAccueil,
    this.statistiques,
    this.temoignages,
    this.onDestinationRefusee,
  });

  final String? roleCompte;
  final Widget? scanAccueil;
  final Widget? statistiques;
  final Widget? temoignages;
  final void Function(DestinationNouvelle destination)? onDestinationRefusee;
  final Member? membre;
  final EtatCarte? etatCarte;
  final ValueListenable<int>? nonLus;
  final ValueListenable<int>? notificationsNonLues;
  final VoidCallback? onMessagerie;
  final VoidCallback? onRecherche;
  final VoidCallback? onAssistant;
  final VoidCallback? onDeconnexion;
  final VoidCallback? onSupprimerCompte;
  final Future<void> Function(BuildContext context)? onCompteFusionne;
  final Widget? accueil;
  final Widget? connexion;
  final Widget? messagerie;
  final Widget? bible;
  final Widget? librairie;
  final Widget? profil;
  final Widget? carte;
  final Widget? chainePriere;
  final Widget? suivi;
  final Widget? opportunite;
  final Widget? documents;
  final Widget? croissance;
  final Widget? fonctions;
  final Widget? abonnement;
  final Widget? espaceStructure;
  final Widget? structure;
  final Widget? etablissements;
  final Widget? notifications;
  final Widget? journal;
  final Widget? meditation;
  final Widget? aPropos;
  final Widget? presences;
  final Widget? aide;
  final Widget? cotisations;
  final Widget? paroleVivante;
  final Widget? mediaChretien;
  final Widget? elections;
  final Widget? competitions;
  final Widget? camps;
  final Widget? donEntraide;
  final Widget? demarche;
  final Widget? resultatsScolaires;
  final Widget? boutonFlottant;
  final VeilleReseau? veille;

  @override
  State<NouvelleCoquille> createState() => NouvelleCoquilleState();
}

/// État public : la racine pilote la navigation par la clé.
class NouvelleCoquilleState extends State<NouvelleCoquille>
    with WidgetsBindingObserver {
  int _onglet = 0;
  DestinationNouvelle? _destination;
  bool _espaceAdmin = false;
  late final VeilleReseau _veille;
  bool _boutonVisible = true;
  Timer? _minuteurBouton;
  Timer? _minuteurTheme;
  int _cleBible = 0;
  // Navigation corrigée 23 déc. 2026, maquette validée Axel.
  // Retouche icône active, zone rafraîchie au départ.
  int _cleRafraichissement = 0;

  RoleCompte get _role => RoleCompte.depuis(widget.roleCompte);
  bool get _estAdmin => _role == RoleCompte.structure;
  bool get espaceAdmin => _espaceAdmin && _estAdmin;

  List<DestinationNouvelle> get _onglets =>
      espaceAdmin ? ongletsAdmin : ongletsPourRole(_role);

  static const _iconesParOnglet = <DestinationNouvelle, IconData?>{
    DestinationNouvelle.accueil: LucideIcons.home,
    DestinationNouvelle.bible: LucideIcons.bookOpen,
    DestinationNouvelle.camps: null,
    DestinationNouvelle.connexion: LucideIcons.users,
    DestinationNouvelle.plus: LucideIcons.layoutGrid,
    DestinationNouvelle.espaceStructure: LucideIcons.layoutDashboard,
    DestinationNouvelle.structure: LucideIcons.users,
    DestinationNouvelle.scanAccueil: LucideIcons.scanLine,
  };

  String _libelleOnglet(DestinationNouvelle destination) {
    if (espaceAdmin) {
      return switch (destination) {
        DestinationNouvelle.espaceStructure => tr('Tableau'),
        DestinationNouvelle.structure => tr('Membres'),
        DestinationNouvelle.camps => tr('Camps'),
        DestinationNouvelle.scanAccueil => tr('Scan'),
        DestinationNouvelle.plus => tr('Plus'),
        _ => tr(destination.titre),
      };
    }
    return tr(destination.titre);
  }

  /// Logo touché, retour au départ de l'espace courant,
  /// zone rafraîchie, effet visible.
  void allerAccueil() {
    setState(() {
      _onglet = 0;
      _destination = null;
      _cleRafraichissement++;
      _montrerBouton();
    });
    _signalerRafraichissement();
  }

  void _signalerRafraichissement() {
    if (!mounted) return;
    final messager = ScaffoldMessenger.maybeOf(context);
    messager?.hideCurrentSnackBar();
    messager?.showSnackBar(
      SnackBar(
        content: Text(tr('Zone rafraîchie')),
        duration: const Duration(milliseconds: 900),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }

  /// Sortie admin directe vers accueil membre, maquette
  /// navigation validée Axel 23 déc. 2026.
  void sortirAdmin() => basculerEspace(false);

  void allerOnglet(int index) {
    setState(() {
      _onglet = index.clamp(0, _onglets.length - 1);
      _destination = null;
      _montrerBouton();
      if (_onglets[_onglet] == DestinationNouvelle.bible) _cleBible++;
    });
  }

  void ouvrirDestination(DestinationNouvelle destination) {
    _ouvrir(destination);
  }

  /// Bascule membre admin, porte unique dans Plus.
  void basculerEspace(bool admin) {
    if (admin && !_estAdmin) return;
    setState(() {
      _espaceAdmin = admin;
      _onglet = 0;
      _destination = null;
      _montrerBouton();
    });
  }

  @override
  void initState() {
    super.initState();
    _veille = widget.veille ?? VeilleReseau.partage;
    _veille.enLigne.addListener(_surChangementLigne);
    _veille.demarrer();
    WidgetsBinding.instance.addObserver(this);
    reglageTheme.mode.addListener(_programmerBasculeTheme);
    _programmerBasculeTheme();
    chargerAccessibilite();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    reglageTheme.mode.removeListener(_programmerBasculeTheme);
    _minuteurTheme?.cancel();
    _minuteurBouton?.cancel();
    _veille.enLigne.removeListener(_surChangementLigne);
    unawaited(_veille.arreter());
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed && mounted) {
      setState(() {});
    }
  }

  void _programmerBasculeTheme() {
    _minuteurTheme?.cancel();
    if (reglageTheme.mode.value != ThemeMode.system) return;
    final maintenant = DateTime.now();
    _minuteurTheme = Timer(
      _prochaineBascule(maintenant).difference(maintenant),
      () {
        if (!mounted) return;
        setState(() {});
        _programmerBasculeTheme();
      },
    );
  }

  static DateTime _prochaineBascule(DateTime maintenant) {
    final sept = DateTime(maintenant.year, maintenant.month, maintenant.day, 7);
    final dixHuit =
        DateTime(maintenant.year, maintenant.month, maintenant.day, 18);
    if (maintenant.isBefore(sept)) return sept;
    if (maintenant.isBefore(dixHuit)) return dixHuit;
    return sept.add(const Duration(days: 1));
  }

  bool _surDefilement(ScrollNotification notification) {
    if (notification is ScrollStartNotification ||
        notification is ScrollUpdateNotification) {
      _minuteurBouton?.cancel();
      if (_boutonVisible) setState(() => _boutonVisible = false);
    } else if (notification is ScrollEndNotification) {
      _minuteurBouton?.cancel();
      _minuteurBouton = Timer(
        const Duration(milliseconds: 300),
        () {
          if (mounted) setState(() => _boutonVisible = true);
        },
      );
    }
    return false;
  }

  void _montrerBouton() {
    _minuteurBouton?.cancel();
    _boutonVisible = true;
  }

  void _surChangementLigne() {
    if (mounted) setState(() {});
  }

  void _ouvrir(DestinationNouvelle destination) {
    if (!destinationAutorisee(_role, destination)) {
      widget.onDestinationRefusee?.call(destination);
      return;
    }
    // Onglet de l'espace courant, ouvrir l'onglet plutôt
    // qu'une destination doublée au-dessus de lui.
    final rang = _onglets.indexOf(destination);
    if (rang >= 0 && destination != DestinationNouvelle.plus) {
      allerOnglet(rang);
      return;
    }
    setState(() {
      _destination = destination;
      _montrerBouton();
    });
  }

  void _choisirOnglet(int index) {
    // Icône zone active retouchée, zone rafraîchie au
    // départ, jamais bouton mort.
    final retouche = index == _onglet && _destination == null;
    setState(() {
      _onglet = index;
      _destination = null;
      _montrerBouton();
      if (_onglets[index] == DestinationNouvelle.bible) _cleBible++;
      if (retouche) _cleRafraichissement++;
    });
    if (retouche) _signalerRafraichissement();
  }

  Widget _pagePlus() {
    return PagePlus(
      onNaviguer: _ouvrir,
      role: _role,
      membre: widget.membre,
      nonLus: widget.nonLus,
      notificationsNonLues: widget.notificationsNonLues,
      onRecherche: widget.onRecherche,
      onAssistant: widget.onAssistant,
      modeAdmin: espaceAdmin,
      estAdmin: _estAdmin,
      onBasculeEspace: basculerEspace,
      onDeconnexion: widget.onDeconnexion,
    );
  }

  Widget _pagePour(DestinationNouvelle destination) {
    return switch (destination) {
      DestinationNouvelle.parametres => PageParametres(
          onSupprimerCompte: widget.onSupprimerCompte,
          onCompteFusionne: widget.onCompteFusionne,
        ),
      DestinationNouvelle.plus => _pagePlus(),
      DestinationNouvelle.nouveautes => PageNouveautes(onNaviguer: _ouvrir),
      DestinationNouvelle.accessibilite => const PageAccessibilite(),
      DestinationNouvelle.horsLigne =>
        PageHorsLigne(onNaviguer: _ouvrir, veille: _veille),
      DestinationNouvelle.statistiques when widget.statistiques != null =>
        widget.statistiques!,
      // Le Bureau vit dans Structure, onglet Bureau par
      // défaut. Plus aucune impasse PageNeutre.
      DestinationNouvelle.bureau when widget.structure != null =>
        widget.structure!,
      DestinationNouvelle.messagerie when widget.messagerie != null =>
        widget.messagerie!,
      DestinationNouvelle.profil when widget.profil != null => widget.profil!,
      DestinationNouvelle.carte when widget.carte != null => widget.carte!,
      DestinationNouvelle.chainePriere when widget.chainePriere != null =>
        widget.chainePriere!,
      DestinationNouvelle.suivi when widget.suivi != null => widget.suivi!,
      DestinationNouvelle.opportunite when widget.opportunite != null =>
        widget.opportunite!,
      DestinationNouvelle.documents when widget.documents != null =>
        widget.documents!,
      DestinationNouvelle.croissance when widget.croissance != null =>
        widget.croissance!,
      DestinationNouvelle.fonctions when widget.fonctions != null =>
        widget.fonctions!,
      DestinationNouvelle.abonnement when widget.abonnement != null =>
        widget.abonnement!,
      DestinationNouvelle.espaceStructure when widget.espaceStructure != null =>
        widget.espaceStructure!,
      DestinationNouvelle.structure when widget.structure != null =>
        widget.structure!,
      DestinationNouvelle.etablissements when widget.etablissements != null =>
        widget.etablissements!,
      DestinationNouvelle.notifications when widget.notifications != null =>
        widget.notifications!,
      DestinationNouvelle.journal when widget.journal != null =>
        widget.journal!,
      DestinationNouvelle.meditation when widget.meditation != null =>
        widget.meditation!,
      DestinationNouvelle.aPropos when widget.aPropos != null =>
        widget.aPropos!,
      DestinationNouvelle.presences when widget.presences != null =>
        widget.presences!,
      DestinationNouvelle.aide when widget.aide != null => widget.aide!,
      DestinationNouvelle.cotisations when widget.cotisations != null =>
        widget.cotisations!,
      DestinationNouvelle.paroleVivante when widget.paroleVivante != null =>
        widget.paroleVivante!,
      DestinationNouvelle.mediaChretien when widget.mediaChretien != null =>
        widget.mediaChretien!,
      DestinationNouvelle.temoignages when widget.temoignages != null =>
        widget.temoignages!,
      DestinationNouvelle.elections when widget.elections != null =>
        widget.elections!,
      DestinationNouvelle.competitions when widget.competitions != null =>
        widget.competitions!,
      DestinationNouvelle.camps when widget.camps != null => widget.camps!,
      DestinationNouvelle.librairie when widget.librairie != null =>
        widget.librairie!,
      DestinationNouvelle.donEntraide when widget.donEntraide != null =>
        widget.donEntraide!,
      DestinationNouvelle.demarche when widget.demarche != null =>
        widget.demarche!,
      DestinationNouvelle.resultatsScolaires
          when widget.resultatsScolaires != null =>
        widget.resultatsScolaires!,
      DestinationNouvelle.scanAccueil when widget.scanAccueil != null =>
        widget.scanAccueil!,
      DestinationNouvelle.accueil when widget.accueil != null =>
        widget.accueil!,
      DestinationNouvelle.bible when widget.bible != null => widget.bible!,
      DestinationNouvelle.connexion when widget.connexion != null =>
        widget.connexion!,
      _ => PageNeutre(tr(destination.titre)),
    };
  }

  Widget get _corps {
    final destination = _destination;
    if (destination != null) return _pagePour(destination);
    final onglet = _onglets[_onglet.clamp(0, _onglets.length - 1)];
    if (onglet == DestinationNouvelle.plus) {
      return KeyedSubtree(
        key: ValueKey('plus-$_cleRafraichissement'),
        child: _pagePlus(),
      );
    }
    if (onglet == DestinationNouvelle.bible && widget.bible != null) {
      return KeyedSubtree(
        key: ValueKey('bible$_cleBible-$_cleRafraichissement'),
        child: widget.bible!,
      );
    }
    return KeyedSubtree(
      key: ValueKey('${onglet.name}-$_cleRafraichissement'),
      child: _pagePour(onglet),
    );
  }

  // Connexion garde l'en-tête global, comme les autres
  // onglets. Seule la Parole plein écran le masque.
  bool get _pleinEcranConnexion => false;

  bool get _pleinEcranParole =>
      (_destination == DestinationNouvelle.paroleVivante &&
          widget.paroleVivante != null) ||
      (_destination == DestinationNouvelle.mediaChretien &&
          widget.mediaChretien != null) ||
      (_destination == DestinationNouvelle.temoignages &&
          widget.temoignages != null);

  @override
  Widget build(BuildContext context) {
    final surPage = _destination != null;
    final pleinEcran = _pleinEcranConnexion || _pleinEcranParole;
    return PopScope(
      canPop: _destination == null && _onglet == 0 && !espaceAdmin,
      onPopInvokedWithResult: (aPop, _) {
        if (aPop) return;
        if (_destination != null) {
          setState(() => _destination = null);
        } else if (espaceAdmin) {
          sortirAdmin();
        } else if (_onglet != 0) {
          allerAccueil();
        }
      },
      child: ValueListenableBuilder<ThemeMode>(
        valueListenable: reglageTheme.mode,
        builder: (context, _, __) {
          return ValueListenableBuilder<bool>(
            valueListenable: contrasteRenforce,
            builder: (context, _, __) {
              return ValueListenableBuilder<bool>(
                valueListenable: grandesTouches,
                builder: (context, grandes, __) {
                  final sombre = reglageTheme.sombreEffectif;
                  // Thème cohérent partout, toutes les
                  // destinations suivent le même thème.
                  final themePage =
                      sombre ? buildThemeSombre() : Theme.of(context);
                  final corpsBrut = Theme(
                    data: themePage.copyWith(
                      materialTapTargetSize: grandes
                          ? MaterialTapTargetSize.padded
                          : MaterialTapTargetSize.shrinkWrap,
                    ),
                    child: TransitionDouce(
                      cle: '${espaceAdmin ? 'admin' : 'membre'}-'
                          '${_destination?.name ?? _onglets[_onglet.clamp(0, _onglets.length - 1)].name}',
                      child: _corps,
                    ),
                  );
                  final corps = Column(
                    children: [
                      BandeauHorsLigne(veille: _veille),
                      Expanded(
                        child: Center(
                          child: ConstrainedBox(
                            constraints: const BoxConstraints(maxWidth: 1280),
                            child: corpsBrut,
                          ),
                        ),
                      ),
                    ],
                  );
                  return Scaffold(
                    backgroundColor: sombre
                        ? PaletteNouvelle.fondSombre
                        : PaletteNouvelle.surface,
                    appBar: pleinEcran
                        ? null
                        : PreferredSize(
                            preferredSize:
                                const Size.fromHeight(kToolbarHeight),
                            child: ColoredBox(
                              color: sombre
                                  ? PaletteNouvelle.fondSombre
                                  : PaletteNouvelle.blanc,
                              child: Center(
                                child: ConstrainedBox(
                                  constraints:
                                      const BoxConstraints(maxWidth: 1280),
                                  child: _entete(context,
                                      sombre: sombre, surPage: surPage),
                                ),
                              ),
                            ),
                          ),
                    body: Stack(
                      fit: StackFit.expand,
                      children: [
                        NotificationListener<ScrollNotification>(
                          onNotification: _surDefilement,
                          child: _pleinEcranParole
                              ? corps
                              : MediaQuery(
                                  data: MediaQuery.of(context).copyWith(
                                    padding:
                                        MediaQuery.of(context).padding.copyWith(
                                              bottom: MediaQuery.of(context)
                                                      .padding
                                                      .bottom +
                                                  margeBasseCoquille,
                                            ),
                                  ),
                                  child: corps,
                                ),
                        ),
                        const FenetreAppelReduit(),
                      ],
                    ),
                    floatingActionButton: null,
                    bottomNavigationBar:
                        _pleinEcranParole ? null : _pilule(sombre: sombre),
                  );
                },
              );
            },
          );
        },
      ),
    );
  }

  AppBar _entete(BuildContext context,
      {required bool sombre, required bool surPage}) {
    final encre = sombre ? PaletteNouvelle.encreSombre : PaletteNouvelle.encre;
    return AppBar(
      backgroundColor:
          sombre ? PaletteNouvelle.fondSombre : PaletteNouvelle.blanc,
      foregroundColor: encre,
      elevation: 0,
      scrolledUnderElevation: 0,
      shape: Border(
        bottom: BorderSide(
          color: sombre ? PaletteNouvelle.ligneSombre : PaletteNouvelle.bordure,
        ),
      ),
      titleSpacing: (surPage || espaceAdmin) ? 0 : 12,
      leadingWidth: (surPage || espaceAdmin) ? 84 : 0,
      // Retour écrit visible toutes surfaces admin, sortie
      // directe accueil membre. Détail admin, Retour vers
      // zone plus Retour accueil membre côte à côte titre.
      leading: surPage
          ? RetourEcrit(
              onRetour: () => setState(() => _destination = null),
            )
          : espaceAdmin
              ? RetourEcrit(onRetour: sortirAdmin)
              : null,
      automaticallyImplyLeading: false,
      title: surPage
          ? Row(children: [
              Expanded(
                child: Text(
                  tr(_destination!.titre),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontSize: 17,
                    fontWeight: FontWeight.w900,
                    color: encre,
                  ),
                ),
              ),
              if (espaceAdmin)
                Flexible(
                  flex: 2,
                  child: TextButton(
                    onPressed: sortirAdmin,
                    style: TextButton.styleFrom(
                      foregroundColor: PaletteNouvelle.rouge,
                      padding: const EdgeInsets.symmetric(horizontal: 6),
                      minimumSize: const Size(0, 40),
                      tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                      textStyle: const TextStyle(
                          fontSize: 13, fontWeight: FontWeight.w800),
                    ),
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      child: Text(tr('Retour accueil membre'), maxLines: 1),
                    ),
                  ),
                ),
            ])
          : Semantics(
              button: true,
              label: 'CONNEXION PROPHÉTIQUE',
              child: GestureDetector(
                onTap: allerAccueil,
                child: Row(mainAxisSize: MainAxisSize.min, children: [
                  Image.asset(
                    'assets/cp_monogram.png',
                    width: 40,
                    height: 40,
                    fit: BoxFit.contain,
                    filterQuality: FilterQuality.high,
                    semanticLabel: 'CONNEXION PROPHÉTIQUE',
                  ),
                  const SizedBox(width: 9),
                  Flexible(
                    child: FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.centerLeft,
                      child: Text(
                        espaceAdmin
                            ? tr('Espace admin')
                            : 'CONNEXION PROPHÉTIQUE',
                        maxLines: 1,
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w900,
                          letterSpacing: 0.2,
                          color: encre,
                        ),
                      ),
                    ),
                  ),
                ]),
              ),
            ),
      actions: [
        if (widget.onAssistant != null)
          IconButton(
            tooltip: tr('Assistant'),
            padding: const EdgeInsets.all(6),
            constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
            style: IconButton.styleFrom(
              backgroundColor: PaletteNouvelle.rouge,
              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            ),
            icon: const Icon(LucideIcons.sparkles,
                color: PaletteNouvelle.blanc, size: 21),
            onPressed: widget.onAssistant,
          ),
        if (widget.onAssistant != null) const SizedBox(width: 8),
        if (!_role.estVisiteur)
          _BoutonMessagerie(
            sombre: sombre,
            nonLus: widget.nonLus,
            onTap: () {
              if (widget.onMessagerie != null) {
                widget.onMessagerie!();
              } else {
                _ouvrir(DestinationNouvelle.messagerie);
              }
            },
          ),
        if (!_role.estVisiteur) const SizedBox(width: 8),
        if (!_role.estVisiteur)
          _BoutonNotifications(
            sombre: sombre,
            nonLues: widget.notificationsNonLues,
            onTap: () => _ouvrir(DestinationNouvelle.notifications),
          ),
        if (!_role.estVisiteur) const SizedBox(width: 8),
        if (!_role.estVisiteur)
          Semantics(
            button: true,
            label: tr('Mon profil'),
            child: InkWell(
              customBorder: const CircleBorder(),
              onTap: () => _ouvrir(DestinationNouvelle.profil),
              child: AvatarMembre(widget.membre, radius: 20),
            ),
          ),
        const SizedBox(width: 12),
      ],
    );
  }

  Widget _pilule({required bool sombre}) {
    Widget construire(int badgePlus) {
      return PiluleVerre(
        entrees: [
          for (final onglet in _onglets)
            EntreePilule(
              _libelleOnglet(onglet),
              _iconesParOnglet[onglet],
              badge: onglet == DestinationNouvelle.plus ? badgePlus : 0,
            ),
        ],
        actif: _destination == null
            ? _onglet.clamp(0, _onglets.length - 1)
            : _onglets.length - 1,
        onChoisir: _choisirOnglet,
        iconePersonnalisee: (rang, couleur) =>
            _onglets[rang] == DestinationNouvelle.camps
                ? IconeCamps(
                    key: const ValueKey('iconeCampsBarreBas'),
                    couleur: couleur,
                  )
                : null,
      );
    }

    final a = widget.nonLus;
    final b = widget.notificationsNonLues;
    if (a == null && b == null) return construire(0);
    if (a != null && b != null) {
      return ValueListenableBuilder<int>(
        valueListenable: a,
        builder: (_, x, __) => ValueListenableBuilder<int>(
          valueListenable: b,
          builder: (_, y, __) => construire(x + y),
        ),
      );
    }
    final source = a ?? b!;
    return ValueListenableBuilder<int>(
      valueListenable: source,
      builder: (_, x, __) => construire(x),
    );
  }
}

/// Icône Camps, tente et croix, trait fin.
class IconeCamps extends StatelessWidget {
  const IconeCamps({super.key, this.couleur});
  final Color? couleur;

  @override
  Widget build(BuildContext context) {
    final theme = IconTheme.of(context);
    return CustomPaint(
      size: Size.square(theme.size ?? 24),
      painter: _PeintreIconeCamps(
        couleur ?? theme.color ?? PaletteNouvelle.encre,
      ),
    );
  }
}

class _PeintreIconeCamps extends CustomPainter {
  const _PeintreIconeCamps(this.couleur);
  final Color couleur;

  @override
  void paint(Canvas canvas, Size size) {
    final echelle = size.width / 24;
    final trait = Paint()
      ..color = couleur
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.7 * echelle
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    Offset point(double x, double y) => Offset(x * echelle, y * echelle);
    canvas.drawLine(point(12, 2.5), point(12, 8), trait);
    canvas.drawLine(point(9.5, 5), point(14.5, 5), trait);
    final tente = Path()
      ..moveTo(12 * echelle, 9 * echelle)
      ..lineTo(3 * echelle, 20.5 * echelle)
      ..lineTo(21 * echelle, 20.5 * echelle)
      ..close();
    canvas.drawPath(tente, trait);
    final porte = Path()
      ..moveTo(12 * echelle, 14.5 * echelle)
      ..lineTo(8.8 * echelle, 20.5 * echelle)
      ..moveTo(12 * echelle, 14.5 * echelle)
      ..lineTo(15.2 * echelle, 20.5 * echelle);
    canvas.drawPath(porte, trait);
  }

  @override
  bool shouldRepaint(_PeintreIconeCamps ancien) => ancien.couleur != couleur;
}

/// Bulle messagerie, dessin gardé, couleur encre thème.
const _svgMessagerie =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.25.35.25.57l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.08.36-.09.54-.03.88.25 1.8.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6.02 7.46-3.17 5.03c-.47.74-1.48.92-2.25.42l-2.36-1.9a.6.6 0 0 0-.75 0l-3.3 2.64c-.42.34-.97-.18-.71-.66l3.17-5.03c.47-.74 1.48-.92 2.25-.42l2.36 1.9c.22.18.53.18.75 0l3.3-2.64c.42-.34.97.18.71.66Z"/></svg>';

class _BoutonMessagerie extends StatelessWidget {
  const _BoutonMessagerie({
    required this.onTap,
    this.sombre = false,
    this.nonLus,
  });
  final VoidCallback onTap;
  final bool sombre;
  final ValueListenable<int>? nonLus;

  @override
  Widget build(BuildContext context) {
    final bouton = IconButton(
      tooltip: tr('Messagerie'),
      padding: const EdgeInsets.all(6),
      constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
      style: IconButton.styleFrom(
        backgroundColor:
            sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.bleuPale,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
      iconSize: 22,
      icon: SvgPicture.string(
        _svgMessagerie,
        width: 22,
        height: 22,
        colorFilter: ColorFilter.mode(
          sombre ? PaletteNouvelle.encreSombre : PaletteNouvelle.encre,
          BlendMode.srcIn,
        ),
      ),
      onPressed: onTap,
    );
    final source = nonLus;
    if (source == null) return bouton;
    return ValueListenableBuilder<int>(
      valueListenable: source,
      builder: (context, n, _) {
        if (n <= 0) return bouton;
        return Stack(
          clipBehavior: Clip.none,
          children: [
            bouton,
            _PastilleBadge(
              nombre: n,
              cle: const ValueKey('badgeMessagerie'),
            ),
          ],
        );
      },
    );
  }
}

class _PastilleBadge extends StatelessWidget {
  const _PastilleBadge({required this.nombre, required this.cle});
  final int nombre;
  final Key cle;

  @override
  Widget build(BuildContext context) {
    return Positioned(
      right: 0,
      top: 2,
      child: IgnorePointer(
        child: Container(
          key: cle,
          constraints: const BoxConstraints(minWidth: 18, minHeight: 18),
          padding: const EdgeInsets.symmetric(horizontal: 4),
          decoration: BoxDecoration(
            color: PaletteNouvelle.rougeBadge,
            borderRadius: BorderRadius.circular(999),
            border: Border.all(color: PaletteNouvelle.blanc, width: 1.5),
          ),
          alignment: Alignment.center,
          child: Text(
            nombre > 99 ? '99+' : '$nombre',
            style: const TextStyle(
              color: Colors.white,
              fontSize: 11,
              fontWeight: FontWeight.w800,
            ),
          ),
        ),
      ),
    );
  }
}

class _BoutonNotifications extends StatelessWidget {
  const _BoutonNotifications({
    required this.onTap,
    this.sombre = false,
    this.nonLues,
  });
  final VoidCallback onTap;
  final bool sombre;
  final ValueListenable<int>? nonLues;

  @override
  Widget build(BuildContext context) {
    final bouton = IconButton(
      tooltip: tr('Notifications'),
      padding: const EdgeInsets.all(6),
      constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
      style: IconButton.styleFrom(
        backgroundColor:
            sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.bleuPale,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
      icon: Icon(
        LucideIcons.bell,
        color: sombre ? PaletteNouvelle.encreSombre : PaletteNouvelle.encre,
        size: 22,
      ),
      onPressed: onTap,
    );
    final source = nonLues;
    if (source == null) return bouton;
    return ValueListenableBuilder<int>(
      valueListenable: source,
      builder: (context, n, _) {
        if (n <= 0) return bouton;
        return Stack(
          clipBehavior: Clip.none,
          children: [
            bouton,
            _PastilleBadge(
              nombre: n,
              cle: const ValueKey('badgeNotifications'),
            ),
          ],
        );
      },
    );
  }
}
