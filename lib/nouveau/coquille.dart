// Coquille refonte smart, 17 déc. 2026.
// En-tête blanc, bordure fine, monogramme CP bleu #1877F2,
// encre #050505, badges messagerie et notifications quand
// leurs compteurs sont fournis, photo vers Mon profil.
// Une seule barre basse libellée Accueil, Bible, Camps,
// Connexion, Plus pour un membre. Librairie vit dans Plus.
// Assistant flottant sur Accueil seulement, jamais doublé
// dans la barre basse.
// Branchée dans lib/main.dart à la bascule T11, par la racine
// lib/nouveau/racine.dart, qui fournit toutes les pages.
import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../app_models.dart' show Member;
import 'destinations.dart';
import 'etats_ux.dart';
import 'modeles_t15.dart';
import 'page_neutre.dart';
import 'page_parametres.dart';
import 'page_plus.dart';
import 'roles_acces.dart';
import 'palette.dart';
import 'redirection_app.dart';
import 'reglage_theme.dart';
import 'theme_sombre.dart';
import 'tiroir.dart';
import 'veille_reseau.dart';
import '../appel_en_cours.dart';
import '../i18n.dart';

// Marge basse de la coquille, point 17, 28 nov. 2026 : 120 px
// pour que le bas de chaque liste reste au-dessus du bouton
// flottant Assistant. Elle vit DANS le contenu défilant, via
// la marge MediaQuery du corps, jamais hors de lui : hors du
// défilement, elle peignait une bande opaque au-dessus de la
// barre du bas. Les listes la reprennent en bas, soit par
// leur marge par défaut, soit par MediaQuery.paddingOf.
const double margeBasseCoquille = 120.0;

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
    this.onDestinationRefusee,
  });

  /// Rôle du compte, lot C : visiteur, membre, accueil ou
  /// structure, lu dans le jeton par la racine. Sans rôle,
  /// comportement d'avant, membre supposé, comptes existants
  /// jamais cassés. Le serveur reste la seule autorité.
  final String? roleCompte;

  /// Page Scan accueil, lot D, rôle accueil seulement.
  final Widget? scanAccueil;

  /// Destination fermée à ce rôle, lot C : la racine montre
  /// l'invitation douce à devenir membre, sans blocage.
  final void Function(DestinationNouvelle destination)? onDestinationRefusee;
  final Member? membre;

  /// État de la carte, T15, pour la carte du tiroir. Sans
  /// lui, la carte du tiroir s'affiche comme avant.
  final EtatCarte? etatCarte;

  /// Nombre de messages non lus, même source que l'ancienne
  /// bulle (MessagerieLectureService.instance.nonLusNotifier).
  /// Pastille rouge affichée seulement si supérieur à 0.
  final ValueListenable<int>? nonLus;

  /// Nombre de notifications non lues. Pastille rouge
  /// affichée seulement si supérieur à 0. Sans source, la
  /// cloche reste sans pastille, aucun nombre inventé.
  final ValueListenable<int>? notificationsNonLues;
  final VoidCallback? onMessagerie;
  final VoidCallback? onRecherche;
  final VoidCallback? onAssistant;
  final VoidCallback? onDeconnexion;
  final VoidCallback? onSupprimerCompte;

  /// Après une fusion de comptes, lot C comptes : la racine
  /// recharge le profil du compte gardé.
  final Future<void> Function(BuildContext context)? onCompteFusionne;

  /// Page Accueil fournie par l'application, tranche T2.
  /// Sans elle, l'onglet Accueil reste en état neutre.
  /// L'application la construit avec ses données et ses
  /// rappels, à la bascule T11.
  final Widget? accueil;

  /// Page Connexion fournie par l'application, tranche T3.
  /// La page porte sa propre bande avec retour, donc pas
  /// d'en-tête coquille. La barre basse unique reste visible.
  /// Sans elle, l'onglet reste en état neutre.
  final Widget? connexion;

  /// Page Messagerie fournie par l'application, tranche T4.
  /// Ouverte par la bulle de l'en-tête ou par la destination
  /// Messagerie, elle porte ses propres onglets Appels et
  /// Discussions. Sans elle, la destination reste neutre.
  final Widget? messagerie;

  /// Page Bible fournie par l'application, tranche T6.
  /// Sans elle, l'onglet Bible reste en état neutre.
  final Widget? bible;

  /// Page Librairie fournie par l'application, tranche T7.
  /// Ouverte depuis le menu Plus depuis le 11 déc. 2026.
  /// Sans elle, la destination reste en état neutre.
  final Widget? librairie;

  /// Page Mon profil fournie par l'application, tranche T8.
  /// Ouverte par la photo de l'en-tête et par la carte du
  /// tiroir. Sans elle, la destination reste en état neutre.
  final Widget? profil;

  /// Page Ma carte fournie par l'application, tranche T8.
  /// Sans elle, la destination reste en état neutre.
  final Widget? carte;

  /// Pages nouvelles et retenues, tranche T9. Sans elles, les
  /// destinations restent en état neutre.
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

  /// Destinations sans page dédiée pour l'instant, T11 :
  /// notifications, journal, méditation, à propos, présences,
  /// aide, cotisations, Parole vivante (T13). Sans elles,
  /// l'état neutre, titre seulement, aucun contenu inventé.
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

  /// Page Camps, tranche T20.
  final Widget? camps;

  /// Pages des 9 points, 28 nov. 2026.
  final Widget? donEntraide;
  final Widget? demarche;
  final Widget? resultatsScolaires;

  /// Bouton flottant, T11 : l'Assistant, présent sur toutes
  /// les pages de la coquille.
  final Widget? boutonFlottant;

  /// Veille réseau, tranche T10. Sans elle, l'instance partagée
  /// sert : une seule écoute pour la coquille et les pages.
  final VeilleReseau? veille;

  @override
  State<NouvelleCoquille> createState() => NouvelleCoquilleState();
}

/// État public, T11 : la racine pilote la navigation (retour à
/// l'accueil depuis la bande Connexion, ouverture de la Bible
/// depuis la Prière du jour, tuiles de l'accueil) par la clé.
class NouvelleCoquilleState extends State<NouvelleCoquille>
    with WidgetsBindingObserver {
  int _onglet = 0;
  DestinationNouvelle? _destination;
  late final VeilleReseau _veille;

  /// Bouton Assistant visible, sauf pendant le défilement :
  /// caché dès qu'un défilement commence, montré à nouveau
  /// 300 ms après sa fin.
  bool _boutonVisible = true;
  Timer? _minuteurBouton;

  /// Minuteur de bascule horaire, lot E, 4 déc. 2026 : en
  /// Automatique, le sombre effectif change à 7 h et 18 h
  /// sans que le réglage change. Le minuteur reconstruit la
  /// coquille à la prochaine bascule, puis se reprogramme.
  /// Sans lui, le thème ne changeait qu'à la prochaine
  /// navigation ou interaction.
  Timer? _minuteurTheme;

  /// Redirection site vers application, 12 déc. 2026.
  /// Web mobile seulement, ordinateur libre. La bannière
  /// disparaît si Rester sur le site a été mémorisé, le
  /// bouton de l'en-tête reste.
  final _plateformeRedirection = plateformeRedirection();
  LienProfond? get _lienRedirection =>
      analyserLienProfond(Uri.base.path) ??
      const LienProfond(DestinationNouvelle.accueil, chemin: '/');
  bool _banniereRedirectionVisible = false;

  bool get _redirectionMobile =>
      _plateformeRedirection != PlateformeRedirection.ordinateur;

  Future<void> _chargerRedirection() async {
    if (!_redirectionMobile) return;
    final rester = await resterSurSiteMemorise();
    if (mounted && !rester) {
      setState(() => _banniereRedirectionVisible = true);
    }
  }

  void _ouvrirApplicationRedirection() {
    final lien = _lienRedirection;
    if (lien != null) ouvrirApplication(_plateformeRedirection, lien);
  }

  void _resterSurSite() {
    setState(() => _banniereRedirectionVisible = false);
    memoriserResterSurSite();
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

  /// Retour à l'accueil, quel que soit l'onglet ou la destination.
  void allerAccueil() {
    setState(() {
      _onglet = 0;
      _destination = null;
      _montrerBouton();
    });
  }

  /// Ouverture d'un onglet, 0 Accueil, 1 Bible, 2 Camps,
  /// 3 Connexion, 4 Plus. La Bible se reconstruit à chaque arrivée.
  void allerOnglet(int index) {
    setState(() {
      _onglet = index.clamp(0, _onglets.length - 1);
      _destination = null;
      _montrerBouton();
      if (_onglets[index] == DestinationNouvelle.bible) _cleBible++;
    });
  }

  /// Ouverture d'une destination du tiroir ou de la page Plus.
  void ouvrirDestination(DestinationNouvelle destination) {
    _ouvrir(destination);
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
    _chargerRedirection();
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

  /// Reprise de l'application : l'heure a pu passer une
  /// bascule (7 h ou 18 h) pendant la pause, le thème
  /// Automatique est réévalué, lot E, 4 déc. 2026.
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state == AppLifecycleState.resumed && mounted) {
      setState(() {});
    }
  }

  /// Défilement : le bouton Assistant se cache dès que le
  /// défilement commence, et revient 300 ms après sa fin.
  /// La navigation montre le bouton tout de suite, pour ne
  /// jamais le laisser caché sur une page qui n'a pas défilé.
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

  /// Toast transitoire à la perte du réseau seulement, jamais
  /// de bandeau, jamais sur 401 ou 429 : la veille ne lit que
  /// l'état du réseau, pas les réponses HTTP.
  void _surChangementLigne() {
    // Lot 8, maquette validée : bandeau hors ligne
    // persistant, à la place du toast transitoire.
    if (mounted) setState(() {});
  }

  /// Clé de la page Bible, tranche T6 : chaque arrivée sur
  /// l'onglet Bible reconstruit la page, donc aucun onglet
  /// actif, aucune liste, remise à zéro à chaque arrivée.
  int _cleBible = 0;

  RoleCompte get _role => RoleCompte.depuis(widget.roleCompte);

  /// Onglets selon le rôle, lot C : le visiteur n'a pas
  /// l'onglet Connexion, mur des membres.
  List<DestinationNouvelle> get _onglets => ongletsPourRole(_role);

  // Icônes des onglets, null pour Camps : tente et croix en
  // trait fin, dessinée par IconeCamps, aucune icône Lucide
  // ne porte les deux.
  static const _iconesParOnglet = <DestinationNouvelle, IconData?>{
    DestinationNouvelle.accueil: LucideIcons.home,
    DestinationNouvelle.bible: LucideIcons.bookOpen,
    DestinationNouvelle.camps: null,
    DestinationNouvelle.connexion: LucideIcons.users,
    DestinationNouvelle.plus: LucideIcons.ellipsis,
  };

  List<IconData?> get _iconesOnglets =>
      [for (final o in _onglets) _iconesParOnglet[o]];

  void _allerAccueil() {
    setState(() {
      _onglet = 0;
      _destination = null;
      _montrerBouton();
    });
  }

  void _ouvrir(DestinationNouvelle destination) {
    // Lot C : destination fermée à ce rôle, jamais ouverte,
    // la racine montre l'invitation douce. Le serveur refuse
    // aussi, l'affichage ne fait que suivre.
    if (!destinationAutorisee(_role, destination)) {
      widget.onDestinationRefusee?.call(destination);
      return;
    }
    setState(() {
      _destination = destination;
      _montrerBouton();
    });
  }

  void _choisirOnglet(int index) {
    setState(() {
      _onglet = index;
      _destination = null;
      _montrerBouton();
      if (_onglets[index] == DestinationNouvelle.bible) _cleBible++;
    });
  }

  Widget _pagePour(DestinationNouvelle destination) {
    return switch (destination) {
      DestinationNouvelle.parametres => PageParametres(
          onSupprimerCompte: widget.onSupprimerCompte,
          onCompteFusionne: widget.onCompteFusionne,
        ),
      DestinationNouvelle.plus => PagePlus(
          onNaviguer: _ouvrir,
          role: _role,
          membre: widget.membre,
          nonLus: widget.nonLus,
          notificationsNonLues: widget.notificationsNonLues,
          onRecherche: widget.onRecherche,
          onAssistant: widget.onAssistant),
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
      _ => PageNeutre(tr(destination.titre)),
    };
  }

  Widget get _corps {
    final destination = _destination;
    if (destination != null) return _pagePour(destination);
    final onglet = _onglets[_onglet];
    if (onglet == DestinationNouvelle.plus)
      return PagePlus(
          onNaviguer: _ouvrir,
          role: _role,
          membre: widget.membre,
          nonLus: widget.nonLus,
          notificationsNonLues: widget.notificationsNonLues,
          onRecherche: widget.onRecherche,
          onAssistant: widget.onAssistant);
    if (onglet == DestinationNouvelle.accueil && widget.accueil != null) {
      return widget.accueil!;
    }
    if (onglet == DestinationNouvelle.bible && widget.bible != null) {
      return KeyedSubtree(
        key: ValueKey('bible$_cleBible'),
        child: widget.bible!,
      );
    }
    if (onglet == DestinationNouvelle.connexion && widget.connexion != null) {
      return widget.connexion!;
    }
    if (onglet == DestinationNouvelle.camps && widget.camps != null) {
      return widget.camps!;
    }
    return PageNeutre(tr(onglet.titre));
  }

  /// Connexion sans en-tête coquille, tranche T3 : la page
  /// porte sa propre bande avec retour. Refonte smart, la
  /// barre basse unique reste visible sous Connexion.
  bool get _pleinEcranConnexion =>
      _destination == null &&
      _onglets[_onglet] == DestinationNouvelle.connexion &&
      widget.connexion != null;

  /// Plein écran Parole vivante, tranche T13 : même règle que
  /// Connexion, la page porte sa propre bande avec retour et
  /// sa propre barre d'onglets, plus le mini-lecteur flottant.
  bool get _pleinEcranParole =>
      (_destination == DestinationNouvelle.paroleVivante &&
          widget.paroleVivante != null) ||
      (_destination == DestinationNouvelle.mediaChretien &&
          widget.mediaChretien != null);

  /// Écrans convertis au mode sombre, lot design : l'accueil
  /// et les pages du lot, paramètres, chaîne de prière et
  /// opportunité, plus Connexion, Messagerie et Bible, première
  /// tranche, et Structure, dont les couleurs suivent le thème
  /// depuis le calibrage. Librairie et Plus convertis le
  /// 3 déc. 2026, Plus aussi comme destination, depuis le
  /// tiroir. Fonctions, Abonnement, présences,
  /// démarches, documents, Jeux et camps convertis lot E,
  /// 4 déc. 2026. Lot 5, diagnostic 10 déc. 2026 : les
  /// 17 destinations restantes sont converties, profil,
  /// carte, journal, encadrement, méditation, à propos,
  /// croissance, espace structure, aide, notifications,
  /// établissements, bureau, cotisations, parole vivante,
  /// élections, don et entraide, résultats scolaires. Le
  /// bureau n'a pas de page propre, il rend PageNeutre,
  /// déjà aux couleurs du thème. Les pages poussées par
  /// Navigator, fiche établissement, bureau depuis À propos,
  /// détail depuis les notifications, gardent le thème clair.
  bool get _destinationConvertie {
    final destination = _destination;
    if (destination != null) {
      return destination == DestinationNouvelle.parametres ||
          destination == DestinationNouvelle.chainePriere ||
          destination == DestinationNouvelle.opportunite ||
          destination == DestinationNouvelle.structure ||
          destination == DestinationNouvelle.messagerie ||
          destination == DestinationNouvelle.plus ||
          destination == DestinationNouvelle.fonctions ||
          destination == DestinationNouvelle.abonnement ||
          destination == DestinationNouvelle.presences ||
          destination == DestinationNouvelle.demarche ||
          destination == DestinationNouvelle.documents ||
          destination == DestinationNouvelle.competitions ||
          destination == DestinationNouvelle.camps ||
          destination == DestinationNouvelle.librairie ||
          destination == DestinationNouvelle.profil ||
          destination == DestinationNouvelle.carte ||
          destination == DestinationNouvelle.journal ||
          destination == DestinationNouvelle.suivi ||
          destination == DestinationNouvelle.meditation ||
          destination == DestinationNouvelle.aPropos ||
          destination == DestinationNouvelle.croissance ||
          destination == DestinationNouvelle.espaceStructure ||
          destination == DestinationNouvelle.aide ||
          destination == DestinationNouvelle.notifications ||
          destination == DestinationNouvelle.etablissements ||
          destination == DestinationNouvelle.bureau ||
          destination == DestinationNouvelle.cotisations ||
          destination == DestinationNouvelle.paroleVivante ||
          destination == DestinationNouvelle.mediaChretien ||
          destination == DestinationNouvelle.elections ||
          destination == DestinationNouvelle.donEntraide ||
          destination == DestinationNouvelle.resultatsScolaires;
    }
    final onglet = _onglets[_onglet];
    return onglet == DestinationNouvelle.accueil ||
        onglet == DestinationNouvelle.bible ||
        onglet == DestinationNouvelle.camps ||
        onglet == DestinationNouvelle.connexion ||
        onglet == DestinationNouvelle.plus;
  }

  @override
  Widget build(BuildContext context) {
    final surPage = _destination != null;
    final pleinEcran = _pleinEcranConnexion || _pleinEcranParole;
    // Retour système, tranche T10 : les destinations ne passent
    // pas par le navigateur, le bouton retour du téléphone doit
    // donc revenir en arrière au lieu de quitter. Une destination
    // ouverte revient à l'onglet, un onglet autre que l'accueil
    // revient à l'accueil, sur l'accueil le retour quitte.
    // Transitions standard seulement, MaterialPageRoute partout.
    return PopScope(
      canPop: _destination == null && _onglet == 0,
      onPopInvokedWithResult: (aPop, _) {
        if (aPop) return;
        if (_destination != null) {
          setState(() => _destination = null);
        } else if (_onglet != 0) {
          _allerAccueil();
        }
      },
      child: ValueListenableBuilder<ThemeMode>(
        valueListenable: reglageTheme.mode,
        builder: (context, _, __) {
          final sombre = reglageTheme.sombreEffectif;
          final sombrePage = sombre && _destinationConvertie;
          final corpsBrut = sombrePage
              ? Theme(data: buildThemeSombre(), child: _corps)
              : _corps;
          final corps = Column(
            children: [
              if (_banniereRedirectionVisible && _lienRedirection != null)
                BanniereRedirectionApp(
                  lien: _lienRedirection!,
                  sombre: sombre,
                  onOuvrir: _ouvrirApplicationRedirection,
                  onRester: _resterSurSite,
                ),
              BandeauHorsLigne(veille: _veille),
              Expanded(child: corpsBrut),
            ],
          );
          final tiroir = TiroirNouveau(
            membre: widget.membre,
            onNaviguer: _ouvrir,
            onDeconnexion: widget.onDeconnexion,
            etatCarte: widget.etatCarte,
            role: _role,
          );
          return Scaffold(
            backgroundColor: sombrePage
                ? PaletteNouvelle.fondSombre
                : PaletteNouvelle.surface,
            drawer: sombre
                ? Theme(data: buildThemeSombre(), child: tiroir)
                : tiroir,
            appBar: pleinEcran
                ? null
                : AppBar(
                    backgroundColor: sombre
                        ? PaletteNouvelle.fondSombre
                        : PaletteNouvelle.blanc,
                    foregroundColor: sombre
                        ? PaletteNouvelle.encreSombre
                        : PaletteNouvelle.encre,
                    elevation: 0,
                    scrolledUnderElevation: 0,
                    shape: Border(
                      bottom: BorderSide(
                        color: sombre
                            ? PaletteNouvelle.ligneSombre
                            : PaletteNouvelle.bordure,
                      ),
                    ),
                    // En-tête allégé, lot D 12 déc. 2026 : pas
                    // d'écart ajouté entre le hamburger et le
                    // monogramme, le nom long ne vit que dès
                    // 430 px. En mobile, CP seul, les actions et
                    // le bouton Ouvrir l'app gardent leur place.
                    titleSpacing: 12,
                    leadingWidth: surPage ? 48 : 12,
                    // Discussions porte son propre retour dans sa
                    // bande : la coquille ne montre pas un second
                    // chevron, le hamburger reste à la place.
                    leading: surPage &&
                            _destination != DestinationNouvelle.messagerie
                        ? IconButton(
                            icon: Icon(LucideIcons.chevronLeft,
                                color: sombre
                                    ? PaletteNouvelle.encreSombre
                                    : PaletteNouvelle.encre),
                            onPressed: () =>
                                setState(() => _destination = null),
                          )
                        : null,
                    title: Semantics(
                      button: true,
                      label: 'CONNEXION PROPHÉTIQUE',
                      child: GestureDetector(
                        onTap: _allerAccueil,
                        child: Text(
                          'connexion prophétique',
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            fontSize: MediaQuery.sizeOf(context).width < 360
                                ? 16
                                : 19,
                            fontWeight: FontWeight.w800,
                            letterSpacing: -0.7,
                            color: PaletteNouvelle.bleu,
                          ),
                        ),
                      ),
                    ),
                    actions: [
                      const SizedBox(width: 0),
                      if (widget.onRecherche != null)
                        _BoutonEnteteRond(
                          tooltip: tr('Rechercher'),
                          icone: LucideIcons.search,
                          sombre: sombre,
                          onTap: widget.onRecherche!,
                        ),
                      // Lot C : ni messagerie ni cloche pour le
                      // visiteur, aucune notification de membre.
                      if (!_role.estVisiteur) const SizedBox(width: 8),
                      if (!_role.estVisiteur)
                        _BoutonMessagerie(
                          nonLus: widget.nonLus,
                          couleur: sombre
                              ? PaletteNouvelle.encreSombre
                              : PaletteNouvelle.encre,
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
                          nonLues: widget.notificationsNonLues,
                          couleur: sombre
                              ? PaletteNouvelle.encreSombre
                              : PaletteNouvelle.encre,
                          onTap: () =>
                              _ouvrir(DestinationNouvelle.notifications),
                        ),
                      const SizedBox(width: 12),
                    ],
                  ),
            // Point 17, 28 nov. 2026 : la marge basse vit dans le
            // contenu défilant, pas hors de lui. La marge MediaQuery
            // du corps porte les 120 px : chaque liste les reprend
            // en bas, le texte reste visible pendant tout le
            // défilement et ne disparaît que derrière la barre du
            // bas elle-même. Parole vivante est plein écran, sans
            // barre ni bouton flottant, elle n'en a pas besoin.
            // Le NotificationListener cache le bouton Assistant
            // pendant le défilement, il le montre 300 ms après.
            body: Stack(
              fit: StackFit.expand,
              children: [
                NotificationListener<ScrollNotification>(
                  onNotification: _surDefilement,
                  child: _pleinEcranParole
                      ? corps
                      : MediaQuery(
                          data: MediaQuery.of(context).copyWith(
                            padding: MediaQuery.of(context).padding.copyWith(
                                  bottom:
                                      MediaQuery.of(context).padding.bottom +
                                          margeBasseCoquille,
                                ),
                          ),
                          child: corps,
                        ),
                ),
                const FenetreAppelReduit(),
              ],
            ),
            // Le bouton flottant Assistant ne vit que sur
            // l'accueil, sans destination ouverte : ailleurs il
            // recouvrait le contenu, lignes du Plus, bouton
            // Commencer du quiz, compte à rebours du camp.
            // Une destination ouverte le masque, Messagerie
            // comprise, où il doublonnait le bouton Nouvelle
            // discussion, lot A, 4 déc. 2026. Sur Parole vivante
            // il est masqué : il recouvrirait le mini-lecteur,
            // tranche T13. Sur l'accueil, il s'efface en fondu
            // pendant le défilement et n'intercepte plus les
            // touchers quand il est caché.
            floatingActionButton: null,
            // Une seule barre basse. Connexion la garde. Seules
            // Parole vivante et Média Chrétien, plein écran avec
            // leur propre lecture, la masquent.
            bottomNavigationBar: _pleinEcranParole
                ? null
                : _BarreBasseFacebook(
                    onglets: _onglets,
                    icones: _iconesOnglets,
                    actif: _onglet.clamp(0, _onglets.length - 1),
                    sombre: sombre,
                    nonLus: widget.nonLus,
                    notificationsNonLues: widget.notificationsNonLues,
                    onTap: _choisirOnglet,
                  ),
          );
        },
      ),
    );
  }
}

class _BoutonEnteteRond extends StatelessWidget {
  const _BoutonEnteteRond(
      {required this.tooltip,
      required this.icone,
      required this.sombre,
      required this.onTap});
  final String tooltip;
  final IconData icone;
  final bool sombre;
  final VoidCallback onTap;
  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(left: 8),
        child: Material(
          color: sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.bordure,
          shape: const CircleBorder(),
          child: InkWell(
              customBorder: const CircleBorder(),
              onTap: onTap,
              child: SizedBox(
                  width: 40,
                  height: 40,
                  child: Icon(icone,
                      size: 21,
                      color: sombre
                          ? PaletteNouvelle.encreSombre
                          : PaletteNouvelle.encre))),
        ),
      );
}

class _BarreBasseFacebook extends StatelessWidget {
  const _BarreBasseFacebook(
      {required this.onglets,
      required this.icones,
      required this.actif,
      required this.sombre,
      required this.onTap,
      this.nonLus,
      this.notificationsNonLues});
  final List<DestinationNouvelle> onglets;
  final List<IconData?> icones;
  final int actif;
  final bool sombre;
  final ValueChanged<int> onTap;
  final ValueListenable<int>? nonLus;
  final ValueListenable<int>? notificationsNonLues;
  @override
  Widget build(BuildContext context) {
    Widget barre(int badgePlus) => Container(
          key: const ValueKey('barreBasseUnique'),
          decoration: BoxDecoration(
              color:
                  sombre ? PaletteNouvelle.carteSombre : PaletteNouvelle.blanc,
              border: Border(
                  top: BorderSide(
                      color: sombre
                          ? PaletteNouvelle.ligneSombre
                          : PaletteNouvelle.bordureForte))),
          child: SafeArea(
              top: false,
              child: SizedBox(
                  height: 51,
                  child: Row(children: [
                    for (var i = 0; i < onglets.length; i++)
                      Expanded(
                          child: Semantics(
                              button: true,
                              selected: i == actif,
                              label: tr(onglets[i].titre),
                              child: InkWell(
                                  onTap: () => onTap(i),
                                  child: Stack(
                                      alignment: Alignment.center,
                                      children: [
                                        if (i == actif)
                                          Positioned(
                                              top: 0,
                                              left: 12,
                                              right: 12,
                                              child: Container(
                                                  height: 3,
                                                  decoration: const BoxDecoration(
                                                      color:
                                                          PaletteNouvelle.bleu,
                                                      borderRadius:
                                                          BorderRadius.vertical(
                                                              bottom: Radius
                                                                  .circular(
                                                                      3))))),
                                        IconTheme(
                                            data: IconThemeData(
                                                size: 27,
                                                color: i == actif
                                                    ? PaletteNouvelle.bleu
                                                    : (sombre
                                                        ? PaletteNouvelle
                                                            .encreSombre
                                                        : PaletteNouvelle
                                                            .gris)),
                                            child: icones[i] == null
                                                ? const IconeCamps(
                                                    key: ValueKey(
                                                        'iconeCampsBarreBas'))
                                                : Icon(icones[i])),
                                        if (onglets[i] == DestinationNouvelle.plus && badgePlus > 0)
                                          Positioned(
                                              top: 5,
                                              right: 18,
                                              child: Container(
                                                  key: const ValueKey(
                                                      'badgePlus'),
                                                  constraints: const BoxConstraints(
                                                      minWidth: 18,
                                                      minHeight: 18),
                                                  padding: const EdgeInsets.symmetric(
                                                      horizontal: 4),
                                                  decoration: BoxDecoration(
                                                      color: PaletteNouvelle
                                                          .rougeBadge,
                                                      borderRadius:
                                                          BorderRadius.circular(
                                                              9),
                                                      border: Border.all(
                                                          color: Colors.white,
                                                          width: 2)),
                                                  alignment: Alignment.center,
                                                  child: ExcludeSemantics(
                                                      child: Text(badgePlus > 99 ? '99+' : '$badgePlus',
                                                          style: const TextStyle(
                                                              color: Colors.white,
                                                              fontSize: 11,
                                                              fontWeight: FontWeight.w800))))),
                                      ])))),
                  ]))),
        );
    final a = nonLus;
    final b = notificationsNonLues;
    if (a == null && b == null) return barre(0);
    if (a != null && b != null)
      return ValueListenableBuilder<int>(
          valueListenable: a,
          builder: (_, x, __) => ValueListenableBuilder<int>(
              valueListenable: b, builder: (_, y, __) => barre(x + y)));
    final source = a ?? b!;
    return ValueListenableBuilder<int>(
        valueListenable: source, builder: (_, x, __) => barre(x));
  }
}

/// Icône Camps de la barre du bas : tente et croix,
/// trait fin cohérent avec
/// les icônes Lucide voisines. La couleur vient du thème
/// d'icônes de la barre, actif ou inactif, clair ou sombre,
/// comme les autres onglets.
class IconeCamps extends StatelessWidget {
  const IconeCamps({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = IconTheme.of(context);
    return CustomPaint(
      size: Size.square(theme.size ?? 24),
      painter: _PeintreIconeCamps(theme.color ?? PaletteNouvelle.encre),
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
    // Croix au sommet.
    canvas.drawLine(point(12, 2.5), point(12, 8), trait);
    canvas.drawLine(point(9.5, 5), point(14.5, 5), trait);
    // Toit de la tente et sol.
    final tente = Path()
      ..moveTo(12 * echelle, 9 * echelle)
      ..lineTo(3 * echelle, 20.5 * echelle)
      ..lineTo(21 * echelle, 20.5 * echelle)
      ..close();
    canvas.drawPath(tente, trait);
    // Porte de la tente.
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

/// Bulle Messenger exacte de la maquette, correctif global
/// 27 nov. 2026 : bulle pleine avec éclair, récupérée telle
/// quelle du fichier svg-exact-messagerie-maquette.svg. La
/// tuile Témoignages garde la bulle contour Lucide, les deux
/// icônes ne se confondent plus.
const _svgMessagerie =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.25.35.25.57l.05 1.78c.02.57.61.94 1.13.71l1.98-.87c.17-.08.36-.09.54-.03.88.25 1.8.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6.02 7.46-3.17 5.03c-.47.74-1.48.92-2.25.42l-2.36-1.9a.6.6 0 0 0-.75 0l-3.3 2.64c-.42.34-.97-.18-.71-.66l3.17-5.03c.47-.74 1.48-.92 2.25-.42l2.36 1.9c.22.18.53.18.75 0l3.3-2.64c.42-.34.97.18.71.66Z"/></svg>';

/// Bulle messagerie : vrai nombre de non lus, pastille
/// rouge masquée à 0, 99+ au-delà de 99.
class _BoutonMessagerie extends StatelessWidget {
  const _BoutonMessagerie({
    required this.onTap,
    this.nonLus,
    this.couleur = PaletteNouvelle.encre,
  });
  final VoidCallback onTap;
  final ValueListenable<int>? nonLus;

  /// Couleur de la bulle, encre en clair et en sombre.
  /// Le dessin de la bulle ne change jamais.
  final Color couleur;

  @override
  Widget build(BuildContext context) {
    final bouton = IconButton(
      tooltip: tr('Messagerie'),
      padding: const EdgeInsets.all(6),
      constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
      style: IconButton.styleFrom(
          backgroundColor: PaletteNouvelle.bordure,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap),
      iconSize: 22,
      icon: SvgPicture.string(
        _svgMessagerie,
        width: 22,
        height: 22,
        colorFilter: ColorFilter.mode(
          couleur,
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

/// Pastille de compteur de l'en-tête. Elle reste dans la
/// cible du bouton, ne capte aucun toucher et ne recouvre
/// pas le bouton voisin.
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
            borderRadius: BorderRadius.circular(9),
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

/// Cloche notifications, même pastille que la messagerie.
/// Sans compteur fourni, aucun nombre inventé.
class _BoutonNotifications extends StatelessWidget {
  const _BoutonNotifications({
    required this.onTap,
    required this.couleur,
    this.nonLues,
  });

  final VoidCallback onTap;
  final Color couleur;
  final ValueListenable<int>? nonLues;

  @override
  Widget build(BuildContext context) {
    final bouton = IconButton(
      tooltip: tr('Notifications'),
      padding: const EdgeInsets.all(6),
      constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
      style: IconButton.styleFrom(
          backgroundColor: PaletteNouvelle.bordure,
          tapTargetSize: MaterialTapTargetSize.shrinkWrap),
      icon: Icon(LucideIcons.bell, color: couleur, size: 22),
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
