// Page Camps, tranche T20.
// Le badge du camp vit ici, dans le détail du camp, quand le
// paiement est complet : recto et verso, retournement et
// téléchargement, sans passer par la Galerie. L'inscription
// passe par POST /evenements/:id/inscription ; pour un camp
// payant, le pass reste masqué tant que la totalité n'est
// pas validée, et la page propose alors le versement suivant.
// Lot 6, 11 déc. 2026 : la carte d'un camp ou d'une retraite
// ouvre le détail, dates, lieu, tarif, onglets Détail et
// Programme. Le bouton S'inscrire ouvre directement le
// formulaire, sans intermédiaire. Le programme est le
// tableau par jour du chronogramme, visible par le campeur
// inscrit et son parent, garde serveur inchangée. Une
// inscription pour plusieurs personnes se paie en six
// échéances du plan, aucun paiement en une fois, aucun
// montant montré payé sans validation du serveur.
// Desktop, 18 déc. 2026 : à partir de 900 px de largeur
// utile, la liste montre la prochaine activité en héros
// borné, affiche et compte à rebours comme l'accueil,
// puis les autres camps et retraites en grille de deux
// colonnes. Le téléphone garde sa liste inchangée.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../app_models.dart' show Member;
import 'activites_venir.dart' show AfficheActivite, lieuPropre;
import 'badge_camp.dart';
import 'etat_vide.dart';
import 'garde_ios_paiements.dart';
import 'etats_ux.dart';
import 'modeles_t9.dart';
import 'page_accueil.dart' show ActiviteAVenir;
import 'page_chronogramme.dart';
import 'page_inscription_camp.dart';
import 'page_reglement_camp.dart';
import 'page_verification_paiement.dart';
import 'paiement_carte.dart'
    show choisirMoyenPaiementFeuille, fcfa, ouvrirUrlPaiement;
import 'palette.dart';
import 'service_t9.dart';
import '../i18n.dart';

class PageCamps extends StatefulWidget {
  const PageCamps({
    super.key,
    required this.activites,
    required this.service,
    this.evenementInitialId,
    this.onInitialConsomme,
    this.campsEstAdmin = false,
    this.onModifierCamp,
    this.onGererProgramme,
    this.chargerProgramme,
    this.chargerPlan,
    this.chargement = false,
    this.onReessayer,
  });

  /// Camps et retraites de l'accueil, avec leurs identifiants
  /// serveur, déjà triés par date, terminés écartés.
  final List<ActiviteAVenir> activites;

  /// Service T9, pour les inscriptions du membre.
  final ServiceT9 service;

  /// Événement à ouvrir directement en détail, quand on
  /// arrive depuis une carte d'Activités à venir.
  final String? evenementInitialId;

  /// Appelé une fois, après l'ouverture initiale, pour que
  /// la racine oublie l'événement demandé.
  final VoidCallback? onInitialConsomme;

  /// Crayon de modification sur chaque carte de camp,
  /// administrateurs seulement, même formulaire que
  /// l'Espace structure.
  final bool campsEstAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  /// Gestion du programme du camp, administrateurs
  /// seulement, écran « Appliquer le modèle », 8 déc.
  /// 2026 : l'écran existait mais n'était ouvert de
  /// nulle part, le bouton manquait dans le détail.
  final ValueChanged<ActiviteAVenir>? onGererProgramme;

  /// Chargements injectables pour les tests. Par défaut,
  /// lecture serveur du programme et du plan en échéances.
  final Future<Map<String, dynamic>> Function(String evenementId)?
      chargerProgramme;
  final Future<Map<String, dynamic>> Function(String evenementId)? chargerPlan;
  final bool chargement;
  final VoidCallback? onReessayer;

  @override
  State<PageCamps> createState() => _PageCampsState();
}

class _PageCampsState extends State<PageCamps> {
  ActiviteAVenir? _selection;
  var _charge = false;
  var _occupe = false;
  var _versionDetail = 0;

  /// Ouverture directe d'un événement, à l'arrivée comme
  /// quand l'identifiant change alors que la page est déjà
  /// montée : le bouton « Voir » de l'assistant reste
  /// joignable depuis l'onglet Camps lui-même.
  void _ouvrirInitial(String? id) {
    if (id == null || id.isEmpty) return;
    for (final a in widget.activites) {
      if (a.evenementId == id) _selection = a;
    }
    WidgetsBinding.instance.addPostFrameCallback(
      (_) => widget.onInitialConsomme?.call(),
    );
  }

  @override
  void initState() {
    super.initState();
    _ouvrirInitial(widget.evenementInitialId);
    _charger();
  }

  @override
  void didUpdateWidget(PageCamps oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.evenementInitialId != null &&
        widget.evenementInitialId != oldWidget.evenementInitialId) {
      _ouvrirInitial(widget.evenementInitialId);
    }
  }

  Future<void> _charger() async {
    await widget.service.chargerGalerie();
    if (mounted) setState(() => _charge = true);
  }

  InscriptionBadge? _inscriptionPour(String evenementId) {
    for (final i in widget.service.inscriptions) {
      if (i.evenementId == evenementId) return i;
    }
    return null;
  }

  void _dire(String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }

  /// Inscription au camp ou à la retraite, lot 6 : le bouton
  /// S'inscrire ouvre directement le formulaire en 3 étapes,
  /// sans passer par le détail. Offrir ce camp ouvre le même
  /// formulaire à deux personnes, soi plus un bénéficiaire.
  /// Membre connecté requis, le serveur le vérifie aussi.
  Future<void> _sinscrire(
    ActiviteAVenir activite, {
    int nombrePersonnesInitial = 1,
  }) async {
    if (_occupe) return;
    // Garde iOS native : camp payant, aucune inscription
    // qui crée une obligation. Camp gratuit inchangé.
    if (gardeIosPaiementsActive && activite.tarifFcfa > 0) return;
    if (!api.isConnected) {
      _dire(tr('Connectez-vous comme membre pour vous inscrire.'));
      return;
    }
    if (activite.evenementId.isEmpty) {
      _dire(tr('Inscription impossible pour le moment.'));
      return;
    }
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageInscriptionCamp(
          activite: activite,
          nombrePersonnesInitial: nombrePersonnesInitial,
          onInscrit: () => widget.service.chargerGalerie(),
        ),
      ),
    );
    if (!mounted) return;
    await widget.service.chargerGalerie();
    setState(() => _versionDetail++);
  }

  /// Paiement d'un versement de camp, même circuit que la
  /// carte : moyens du serveur, prestataire, puis page de
  /// vérification. La référence en attente est réutilisée
  /// telle quelle, sans doublon ; sinon le serveur crée le
  /// versement suivant.
  Future<void> _payerVersement(
    ActiviteAVenir activite,
    InscriptionBadge inscription,
  ) async {
    if (gardeIosPaiementsActive) return;
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(
          tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    String? reference = inscription.versementEnAttenteReference.isEmpty
        ? null
        : inscription.versementEnAttenteReference;
    var montant = inscription.versementEnAttenteMontant;
    try {
      if (reference == null) {
        final cree = await api.createVersementCamp(activite.evenementId);
        reference = (cree['reference'] ?? '').toString();
        if (reference.isEmpty) reference = null;
        final m = cree['montant_fcfa'];
        if (m is num) montant = m.toInt();
      }
      if (reference == null || montant <= 0) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
        }
        return;
      }
      final method = await choisirMoyenPaiementFeuille(
        context,
        nomMembre: widget.service.membre?.name ?? '',
        titreProduit: activite.titre,
        sousTitre: inscription.versementEnAttenteNumero > 0
            ? 'Versement n°${inscription.versementEnAttenteNumero}'
            : tr('Versement suivant'),
        montantFcfa: montant,
        moyens: null,
      );
      if (method == null) {
        if (mounted) setState(() => _occupe = false);
        return;
      }
      final paye = await api.payerPaiement(reference, method);
      final url = (paye['url'] ?? '').toString();
      if (url.isNotEmpty) {
        final ok = await ouvrirUrlPaiement(url);
        if (!ok && mounted) {
          _dire(tr(
              'Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
        }
      } else if (method == 'mtn' && mounted) {
        _dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
      }
      if (!mounted) return;
      setState(() => _occupe = false);
      await Navigator.of(context).push(
        MaterialPageRoute(
          builder: (_) => PageVerificationPaiement(
            reference: reference!,
            montant: montant,
            moyen: method,
          ),
        ),
      );
      await widget.service.chargerGalerie();
      if (mounted) setState(() {});
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
      }
    }
  }

  /// Payer une demande déjà créée par le serveur, moyen déjà
  /// choisi : prestataire, puis page de vérification. La
  /// demande reste en attente tant que le serveur n'a pas
  /// confirmé, aucun montant n'est montré payé avant.
  Future<void> _payerDemande({
    required String reference,
    required int montant,
    required String moyen,
  }) async {
    if (gardeIosPaiementsActive) return;
    final paye = await api.payerPaiement(reference, moyen);
    final url = (paye['url'] ?? '').toString();
    if (url.isNotEmpty) {
      final ok = await ouvrirUrlPaiement(url);
      if (!ok && mounted) {
        _dire(tr(
            'Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
      }
    } else if (moyen == 'mtn' && mounted) {
      _dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
    }
    if (!mounted) return;
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageVerificationPaiement(
          reference: reference,
          montant: montant,
          moyen: moyen,
        ),
      ),
    );
  }

  /// Échéance du plan pour plusieurs personnes, lot 6 : le
  /// serveur crée ou reprend les demandes de la prochaine
  /// échéance, une par personne, montants calculés par lui.
  /// Le moyen est choisi une fois pour le total de
  /// l'échéance, puis chaque demande suit le circuit
  /// existant, prestataire et vérification. Un arrêt en
  /// cours de route laisse les demandes en attente, le
  /// prochain appel les reprend sans doublon.
  Future<void> _payerEcheancePlan(ActiviteAVenir activite) async {
    if (gardeIosPaiementsActive) return;
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(tr('Connectez-vous comme membre pour payer une échéance.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createEcheancePlanCamp(activite.evenementId);
      final numero = (cree['echeance_numero'] as num?)?.toInt() ?? 0;
      final demandes = <Map<String, dynamic>>[
        if (cree['paiements'] is List)
          for (final p in cree['paiements'] as List)
            if (p is Map<String, dynamic>) p,
      ];
      final montantTotal = (cree['montant_total'] as num?)?.toInt() ?? 0;
      if (demandes.isEmpty || montantTotal <= 0) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
        }
        return;
      }
      final method = await choisirMoyenPaiementFeuille(
        context,
        nomMembre: widget.service.membre?.name ?? '',
        titreProduit: activite.titre,
        sousTitre:
            '${tr('Échéance')} n°$numero ${tr('sur 6')} · ${demandes.length} ${tr('demande(s), une par personne')}',
        montantFcfa: montantTotal,
        moyens: null,
      );
      if (method == null) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(tr(
              'Demandes en attente gardées. Reprenez cette échéance quand vous voulez, sans doublon.'));
        }
        return;
      }
      for (final demande in demandes) {
        if (!mounted) return;
        final reference = (demande['reference'] ?? '').toString();
        final montant = (demande['montant_fcfa'] as num?)?.toInt() ?? 0;
        if (reference.isEmpty || montant <= 0) continue;
        final beneficiaire = (demande['beneficiaire_nom'] ?? '').toString();
        _dire(
          beneficiaire.isEmpty
              ? '${tr('Échéance')} n°$numero, ${tr('pour vous')} : ${fcfa(montant)}'
              : '${tr('Échéance')} n°$numero, ${tr('pour')} $beneficiaire : ${fcfa(montant)}',
        );
        await _payerDemande(
          reference: reference,
          montant: montant,
          moyen: method,
        );
      }
      await widget.service.chargerGalerie();
      if (mounted) {
        setState(() {
          _occupe = false;
          _versionDetail++;
        });
      }
    } on ApiException catch (e) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(e.message);
      }
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final selection = _selection;
    if (selection != null)
      return _DetailCamp(
        activite: selection,
        inscription: _inscriptionPour(selection.evenementId),
        membre: widget.service.membre,
        charge: _charge,
        occupe: _occupe,
        onRetour: () => setState(() => _selection = null),
        onSinscrire: () => _sinscrire(selection),
        onPayerVersement: (inscription) =>
            _payerVersement(selection, inscription),
        onPayerEcheance: () => _payerEcheancePlan(selection),
        onOffrir: () => _sinscrire(selection, nombrePersonnesInitial: 2),
        chargerProgramme: widget.chargerProgramme,
        chargerPlan: widget.chargerPlan,
        versionDetail: _versionDetail,
        estAdmin: widget.campsEstAdmin,
        onGererProgramme: widget.onGererProgramme,
      );
    final camps = widget.activites.where((a) => a.type != 'retraite').toList();
    final retraites =
        widget.activites.where((a) => a.type == 'retraite').toList();
    return LayoutBuilder(
      builder: (context, contraintes) => contraintes.maxWidth >= 900
          ? _listeDesktop(context, camps, retraites)
          : _listeTelephone(context, camps, retraites),
    );
  }

  /// Carte du règlement, téléphone et desktop.
  Widget _carteReglement(BuildContext context) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(
        leading: Icon(
          LucideIcons.bookOpen,
          color: CouleursTheme.encre(context),
        ),
        title: Text(tr('Règlement intérieur du camp')),
        subtitle: Text(tr('À lire avant le camp.')),
        trailing: const Icon(LucideIcons.chevronRight, size: 18),
        onTap: () => Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => const PageReglementCamp(),
          ),
        ),
      ),
    );
  }

  /// Liste desktop, 900 px et plus : règlement à droite du
  /// titre, prochaine activité en héros avec affiche et
  /// compte à rebours, autres activités en deux colonnes.
  /// Aucune activité n'est montrée deux fois, aucun
  /// contenu ajouté hors des données de l'activité.
  Widget _listeDesktop(
    BuildContext context,
    List<ActiviteAVenir> camps,
    List<ActiviteAVenir> retraites,
  ) {
    final toutes = [...camps, ...retraites];
    final maintenant = DateTime.now();
    ActiviteAVenir? hero;
    for (final activite in toutes) {
      final debut = activite.dateDebut;
      if (debut == null || !debut.isAfter(maintenant)) continue;
      if (hero == null || debut.isBefore(hero.dateDebut!)) hero = activite;
    }
    hero ??= toutes.isEmpty ? null : toutes.first;
    final autresCamps = camps.where((a) => !identical(a, hero)).toList();
    final autresRetraites =
        retraites.where((a) => !identical(a, hero)).toList();
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Text(
                'Camps',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context),
                ),
              ),
            ),
            const SizedBox(width: 16),
            SizedBox(width: 420, child: _carteReglement(context)),
          ],
        ),
        const SizedBox(height: 16),
        if (widget.chargement && toutes.isEmpty)
          const Align(
            alignment: Alignment.centerLeft,
            child: SizedBox(width: 560, child: EtatChargement()),
          )
        else if (toutes.isEmpty)
          Align(
            alignment: Alignment.centerLeft,
            child: SizedBox(
              width: 560,
              child: EtatVide(
                icone: Icon(
                  LucideIcons.tent,
                  color: CouleursTheme.orIcone(context),
                ),
                texte: tr('Aucun camp ni retraite pour le moment.'),
                actionLabel: tr('Actualiser'),
                onAction: widget.onReessayer,
              ),
            ),
          )
        else ...[
          _HeroCampDesktop(
            activite: hero!,
            onTap: () => setState(() => _selection = hero),
            onSinscrire: () => _sinscrire(hero!),
            estAdmin: widget.campsEstAdmin,
            onModifierCamp: widget.onModifierCamp,
          ),
          if (autresCamps.isNotEmpty) ...[
            const SizedBox(height: 16),
            _grilleDeuxColonnes([
              for (final camp in autresCamps)
                _CarteCamp(
                  activite: camp,
                  desktop: true,
                  onTap: () => setState(() => _selection = camp),
                  onSinscrire: () => _sinscrire(camp),
                  estAdmin: widget.campsEstAdmin,
                  onModifierCamp: widget.onModifierCamp,
                ),
            ]),
          ],
          if (autresRetraites.isNotEmpty) ...[
            const SizedBox(height: 20),
            _TitreSection(tr('Retraites en cours')),
            const SizedBox(height: 12),
            _grilleDeuxColonnes([
              for (final retraite in autresRetraites)
                _CarteRetraite(
                  activite: retraite,
                  desktop: true,
                  onTap: () => setState(() => _selection = retraite),
                  onSinscrire: () => _sinscrire(retraite),
                ),
            ]),
          ],
        ],
      ],
    );
  }

  /// Liste téléphone, inchangée.
  Widget _listeTelephone(
    BuildContext context,
    List<ActiviteAVenir> camps,
    List<ActiviteAVenir> retraites,
  ) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Text(
          'Camps',
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w800,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 12),
        _carteReglement(context),
        const SizedBox(height: 12),
        if (widget.chargement && camps.isEmpty && retraites.isEmpty)
          const EtatChargement()
        else if (camps.isEmpty && retraites.isEmpty)
          EtatVide(
            icone: Icon(
              LucideIcons.tent,
              color: CouleursTheme.orIcone(context),
            ),
            texte: tr('Aucun camp ni retraite pour le moment.'),
            actionLabel: tr('Actualiser'),
            onAction: widget.onReessayer,
          )
        else ...[
          for (final camp in camps) ...[
            _CarteCamp(
              activite: camp,
              onTap: () => setState(() => _selection = camp),
              onSinscrire: () => _sinscrire(camp),
              estAdmin: widget.campsEstAdmin,
              onModifierCamp: widget.onModifierCamp,
            ),
            const SizedBox(height: 12),
          ],
          if (retraites.isNotEmpty) ...[
            _TitreSection(tr('Retraites en cours')),
            const SizedBox(height: 12),
            for (var i = 0; i < retraites.length; i++) ...[
              if (i > 0) const SizedBox(height: 12),
              _CarteRetraite(
                activite: retraites[i],
                onTap: () => setState(() => _selection = retraites[i]),
                onSinscrire: () => _sinscrire(retraites[i]),
              ),
            ],
          ],
        ],
      ],
    );
  }
}

/// Grille desktop de deux colonnes, cartes de même
/// hauteur par rangée. Une carte seule garde sa demi
/// largeur, elle ne s'étire pas sur tout l'écran.
Widget _grilleDeuxColonnes(List<Widget> cartes) {
  return Column(
    children: [
      for (var i = 0; i < cartes.length; i += 2) ...[
        if (i > 0) const SizedBox(height: 12),
        IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Expanded(child: cartes[i]),
              const SizedBox(width: 12),
              Expanded(
                child: i + 1 < cartes.length
                    ? cartes[i + 1]
                    : const SizedBox.shrink(),
              ),
            ],
          ),
        ),
      ],
    ],
  );
}

/// Héros desktop de la prochaine activité : affiche
/// bornée à gauche, informations au centre, compte à
/// rebours et inscription à droite. La hauteur suit
/// l'affiche bornée, jamais un héros immense et vide.
/// Mêmes données et mêmes touchers que la carte et le
/// détail, rien d'inventé.
class _HeroCampDesktop extends StatelessWidget {
  const _HeroCampDesktop({
    required this.activite,
    this.onTap,
    this.onSinscrire,
    this.estAdmin = false,
    this.onModifierCamp,
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;
  final VoidCallback? onSinscrire;
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  @override
  Widget build(BuildContext context) {
    final a = activite;
    final debut = a.dateDebut;
    final compteARebours =
        debut != null && debut.isAfter(DateTime.now()) ? debut : null;
    return LayoutBuilder(
      builder: (context, contraintes) {
        final large = contraintes.maxWidth >= 1100;
        final largeurAffiche = large ? 320.0 : 260.0;
        final hauteur = largeurAffiche * 1402 / 1122;
        return InkWell(
          key: const ValueKey('campDesktopHero'),
          borderRadius: BorderRadius.circular(20),
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(color: CouleursTheme.ligne(context)),
              boxShadow: [
                BoxShadow(
                  color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.06),
                  blurRadius: 16,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: SizedBox(
              height: hauteur,
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  SizedBox(
                    width: largeurAffiche,
                    child: AfficheActivite(
                      key: ValueKey('affiche-camps-desktop-${a.imageUrl}'),
                      imageUrl: a.imageUrl,
                      // Titre déjà au centre du héros, le
                      // repli de l'affiche ne le répète pas.
                      titre: '',
                      dates: _ligneDatesLieu(a),
                      assetSecours: a.estKairos &&
                              a.imageId ==
                                  '0ebba1d6-5785-4a00-8024-41807083bb70'
                          ? 'assets/affiche_kairos_2027.jpg'
                          : '',
                    ),
                  ),
                  const SizedBox(width: 20),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        if (a.type == 'retraite') ...[
                          Text(
                            'RETRAITE',
                            style: TextStyle(
                              color: CouleursTheme.orTexte(context),
                              fontSize: 11,
                              fontWeight: FontWeight.w700,
                              letterSpacing: 1,
                            ),
                          ),
                          const SizedBox(height: 4),
                        ],
                        Text(
                          a.titre,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            color: CouleursTheme.encre(context),
                            fontSize: 24,
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          _ligneDatesLieu(a),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            color: CouleursTheme.encreSecondaire(context),
                            fontSize: 15,
                          ),
                        ),
                        if (a.description.isNotEmpty) ...[
                          const SizedBox(height: 12),
                          Flexible(
                            child: Text(
                              a.description,
                              maxLines: 8,
                              overflow: TextOverflow.ellipsis,
                              style: TextStyle(
                                color: CouleursTheme.encre(context),
                                fontSize: 15,
                                height: 1.4,
                              ),
                            ),
                          ),
                        ],
                        const Spacer(),
                        if (a.tarifFcfa > 0 && !gardeIosPaiementsActive) ...[
                          Text(
                            '${tr('Tarif')} : ${fcfa(a.tarifFcfa)}',
                            style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontSize: 16,
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(height: 4),
                        ],
                        if (a.nombrePlaces > 0)
                          Text(
                            '${a.inscrits} ${tr('inscrits')} · ${a.nombrePlaces} ${tr('places')}',
                            style: TextStyle(
                              color: CouleursTheme.encreSecondaire(context),
                              fontSize: 14,
                            ),
                          ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 20),
                  SizedBox(
                    width: large ? 300 : 240,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        if (compteARebours != null)
                          _CompteAReboursCamp(cible: compteARebours)
                        else if (a.enCours)
                          Align(
                            alignment: Alignment.centerLeft,
                            child: Container(
                              padding: const EdgeInsets.symmetric(
                                  horizontal: 10, vertical: 5),
                              decoration: BoxDecoration(
                                color:
                                    PaletteNouvelle.or.withValues(alpha: 0.2),
                                borderRadius: BorderRadius.circular(20),
                              ),
                              child: Text(
                                tr('En cours'),
                                style: TextStyle(
                                  color: CouleursTheme.orTexte(context),
                                  fontSize: 12,
                                  fontWeight: FontWeight.w800,
                                ),
                              ),
                            ),
                          ),
                        const Spacer(),
                        if (estAdmin && onModifierCamp != null) ...[
                          Align(
                            alignment: Alignment.centerLeft,
                            child: Tooltip(
                              message: tr('Modifier le camp'),
                              child: TextButton.icon(
                                onPressed: () => onModifierCamp!(a),
                                icon: const Icon(Icons.edit_outlined, size: 18),
                                label: Text(tr('Modifier le camp')),
                                style: TextButton.styleFrom(
                                  foregroundColor: CouleursTheme.encre(context),
                                  minimumSize: const Size(48, 48),
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(height: 8),
                        ],
                        if (gardeIosPaiementsActive && a.tarifFcfa > 0)
                          Text(
                            tr(texteAccesCompteIos),
                            style: TextStyle(
                              color: CouleursTheme.encreSecondaire(context),
                              fontSize: 13,
                              height: 1.4,
                            ),
                          )
                        else
                          SizedBox(
                            height: 52,
                            child: FilledButton.icon(
                              onPressed: onSinscrire,
                              style: FilledButton.styleFrom(
                                backgroundColor: PaletteNouvelle.or,
                                foregroundColor: Colors.white,
                              ),
                              icon:
                                  const Icon(LucideIcons.arrowRight, size: 16),
                              label: Text(tr('S’inscrire')),
                            ),
                          ),
                      ],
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

/// Compte à rebours du héros desktop, même libellé et
/// même format que celui de l'accueil, animé chaque
/// seconde tant que la page est ouverte.
class _CompteAReboursCamp extends StatefulWidget {
  const _CompteAReboursCamp({required this.cible});
  final DateTime cible;

  @override
  State<_CompteAReboursCamp> createState() => _CompteAReboursCampState();
}

class _CompteAReboursCampState extends State<_CompteAReboursCamp> {
  Timer? _timer;
  late Duration _restant;

  @override
  void initState() {
    super.initState();
    _restant = widget.cible.difference(DateTime.now());
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted) return;
      setState(() => _restant -= const Duration(seconds: 1));
    });
  }

  @override
  void didUpdateWidget(covariant _CompteAReboursCamp oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.cible != widget.cible) {
      _restant = widget.cible.difference(DateTime.now());
    }
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final restant = _restant;
    final jours = restant.inDays;
    final heures = (restant.inHours % 24).toString().padLeft(2, '0');
    final minutes = (restant.inMinutes % 60).toString().padLeft(2, '0');
    final secondes = (restant.inSeconds % 60).toString().padLeft(2, '0');
    return Container(
      key: const ValueKey('compteAReboursCamp'),
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: CouleursTheme.fondDoux(context),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr('Prochaine activité dans'),
            style: TextStyle(
              color: CouleursTheme.orTexte(context),
              fontSize: 12,
              fontWeight: FontWeight.w800,
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            restant.isNegative
                ? tr('En cours')
                : jours > 0
                    ? '$jours j $heures h $minutes min $secondes s'
                    : '$heures h $minutes min $secondes s',
            key: const ValueKey('compteAReboursCampValeur'),
            style: TextStyle(
              color: CouleursTheme.encre(context),
              fontSize: 18,
              fontWeight: FontWeight.w800,
            ),
          ),
        ],
      ),
    );
  }
}

/// Titre de section, comme sur l'accueil.
class _TitreSection extends StatelessWidget {
  const _TitreSection(this.titre);
  final String titre;

  @override
  Widget build(BuildContext context) {
    return Column(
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
  }
}

/// Carte d'un camp, maquette : nom, dates, lieu et tarif,
/// bouton « S'inscrire » en or. Lot 6 : le toucher de la
/// carte ouvre le détail, le bouton ouvre directement le
/// formulaire d'inscription, sans intermédiaire.
class _CarteCamp extends StatelessWidget {
  const _CarteCamp({
    required this.activite,
    this.onTap,
    this.onSinscrire,
    this.estAdmin = false,
    this.onModifierCamp,
    this.desktop = false,
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;
  final VoidCallback? onSinscrire;

  /// Desktop, grille de deux colonnes : bouton borné,
  /// il ne s'étire pas sur toute la demi-largeur.
  final bool desktop;

  /// Crayon de modification, administrateurs seulement.
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onModifierCamp;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: CouleursTheme.ligne(context)),
          boxShadow: [
            BoxShadow(
              color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.06),
              blurRadius: 16,
              offset: const Offset(0, 4),
            ),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Text(
                    activite.titre,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 18,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                ),
                if (estAdmin && onModifierCamp != null)
                  Tooltip(
                    message: tr('Modifier le camp'),
                    child: TextButton.icon(
                      onPressed: () => onModifierCamp!(activite),
                      icon: const Icon(Icons.edit_outlined, size: 18),
                      label: Text(tr('Modifier le camp')),
                      style: TextButton.styleFrom(
                          foregroundColor: CouleursTheme.encre(context),
                          minimumSize: const Size(48, 48)),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              _ligneDatesLieu(activite),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  color: CouleursTheme.encreSecondaire(context), fontSize: 14),
            ),
            if (activite.tarifFcfa > 0 && !gardeIosPaiementsActive) ...[
              const SizedBox(height: 4),
              Text(
                '${tr('Tarif')} : ${fcfa(activite.tarifFcfa)}',
                style: TextStyle(
                  color: CouleursTheme.encre(context),
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
            const SizedBox(height: 12),
            if (gardeIosPaiementsActive && activite.tarifFcfa > 0)
              Text(
                tr(texteAccesCompteIos),
                style: TextStyle(
                    color: CouleursTheme.encreSecondaire(context),
                    fontSize: 13,
                    height: 1.4),
              )
            else
              SizedBox(
                width: desktop ? 260 : double.infinity,
                height: 52,
                child: FilledButton.icon(
                  onPressed: onSinscrire,
                  style: FilledButton.styleFrom(
                    backgroundColor: PaletteNouvelle.or,
                    foregroundColor: Colors.white,
                  ),
                  icon: const Icon(LucideIcons.arrowRight, size: 16),
                  label: Text(tr('S’inscrire')),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// Carte d'une retraite, comme sur l'accueil : bleu nuit.
/// Lot 6 : même chemin que le camp, carte vers le détail,
/// bouton S'inscrire direct vers le formulaire.
class _CarteRetraite extends StatelessWidget {
  const _CarteRetraite({
    required this.activite,
    this.onTap,
    this.onSinscrire,
    this.desktop = false,
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;
  final VoidCallback? onSinscrire;

  /// Desktop, grille de deux colonnes : bouton borné.
  final bool desktop;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: PaletteNouvelle.bleuNuit,
          borderRadius: BorderRadius.circular(20),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'RETRAITE',
              style: TextStyle(
                color: PaletteNouvelle.surSombre,
                fontSize: 11,
                fontWeight: FontWeight.w700,
                letterSpacing: 1,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              activite.titre,
              style: const TextStyle(
                color: Colors.white,
                fontSize: 17,
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              _ligneDatesLieu(activite),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(color: Colors.white, fontSize: 14),
            ),
            if (activite.tarifFcfa > 0 && !gardeIosPaiementsActive) ...[
              const SizedBox(height: 4),
              Text(
                '${tr('Tarif')} : ${fcfa(activite.tarifFcfa)}',
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 14,
                  fontWeight: FontWeight.w700,
                ),
              ),
            ],
            const SizedBox(height: 12),
            if (gardeIosPaiementsActive && activite.tarifFcfa > 0)
              Text(
                tr(texteAccesCompteIos),
                style:
                    TextStyle(color: Colors.white, fontSize: 13, height: 1.4),
              )
            else
              SizedBox(
                width: desktop ? 260 : double.infinity,
                height: 52,
                child: FilledButton.icon(
                  onPressed: onSinscrire,
                  style: FilledButton.styleFrom(
                    backgroundColor: PaletteNouvelle.or,
                    foregroundColor: Colors.white,
                  ),
                  icon: const Icon(LucideIcons.arrowRight, size: 16),
                  label: Text(tr('S’inscrire')),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

String _ligneDatesLieu(ActiviteAVenir a) {
  final debut = a.dateDebut;
  final fin = a.dateFin;
  final dates = debut == null
      ? tr('Dates à confirmer')
      : fin == null || fin == debut
          ? _dateCourte(debut)
          : '${_dateCourte(debut)} ${tr('au')} ${_dateCourte(fin)}';
  final lieuPropreTexte = lieuPropre(a.lieu, '');
  final lieu =
      lieuPropreTexte.isEmpty ? tr('Lieu à confirmer') : lieuPropreTexte;
  return '$dates · $lieu';
}

String _dateCourte(DateTime d) {
  final mois = [
    tr('janv.'),
    tr('févr.'),
    tr('mars'),
    tr('avr.'),
    tr('mai'),
    tr('juin'),
    tr('juil.'),
    tr('août'),
    tr('sept.'),
    tr('oct.'),
    tr('nov.'),
    tr('déc.'),
  ];
  return '${d.day} ${mois[d.month - 1]} ${d.year}';
}

/// Détail d'un camp ou d'une retraite, lot 6, 11 déc. 2026 :
/// dates, lieu, description, tarif, inscrits, puis deux
/// onglets, Détail et Programme. Le programme est le tableau
/// par jour du chronogramme, visible par le campeur inscrit
/// et son parent, garde serveur. L'édition du programme par
/// la structure reste le bouton Gérer le programme, inchangé.
/// Quand le paiement est complet, le badge du camp s'affiche
/// dans l'onglet Détail, recto et verso, avec téléchargement.
/// Une inscription pour plusieurs personnes montre son plan,
/// total, confirmé, reste et prochaine échéance, montants du
/// serveur. Aucun montant en attente n'est montré payé.
class _DetailCamp extends StatefulWidget {
  const _DetailCamp({
    required this.activite,
    required this.inscription,
    required this.membre,
    required this.charge,
    required this.occupe,
    this.onRetour,
    this.onSinscrire,
    this.onPayerVersement,
    this.onPayerEcheance,
    this.onOffrir,
    this.chargerProgramme,
    this.chargerPlan,
    this.versionDetail = 0,
    this.estAdmin = false,
    this.onGererProgramme,
  });
  final ActiviteAVenir activite;
  final InscriptionBadge? inscription;
  final Member? membre;
  final bool charge;
  final bool occupe;
  final VoidCallback? onRetour;
  final VoidCallback? onSinscrire;
  final ValueChanged<InscriptionBadge>? onPayerVersement;
  final VoidCallback? onPayerEcheance;
  final VoidCallback? onOffrir;
  final Future<Map<String, dynamic>> Function(String evenementId)?
      chargerProgramme;
  final Future<Map<String, dynamic>> Function(String evenementId)? chargerPlan;
  final int versionDetail;
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onGererProgramme;

  @override
  State<_DetailCamp> createState() => _DetailCampState();
}

class _DetailCampState extends State<_DetailCamp> {
  var _ongletProgramme = false;
  var _programmeOuvert = false;
  Map<String, dynamic>? _plan;
  var _planCharge = false;

  @override
  void initState() {
    super.initState();
    _chargerPlan();
  }

  @override
  void didUpdateWidget(_DetailCamp ancien) {
    super.didUpdateWidget(ancien);
    if (ancien.activite.evenementId != widget.activite.evenementId ||
        ancien.versionDetail != widget.versionDetail ||
        (ancien.inscription == null && widget.inscription != null)) {
      _chargerPlan();
    }
  }

  Future<void> _chargerPlan() async {
    if (widget.inscription == null || widget.activite.evenementId.isEmpty) {
      if (mounted) {
        setState(() {
          _plan = null;
          _planCharge = true;
        });
      }
      return;
    }
    try {
      final charger = widget.chargerPlan ?? api.fetchPlanCamp;
      final data = await charger(widget.activite.evenementId);
      if (!mounted) return;
      final plan = data['plan'];
      setState(() {
        _plan = plan is Map<String, dynamic> ? plan : null;
        _planCharge = true;
      });
    } catch (_) {
      // Hors ligne ou ancien serveur : le versement seul
      // existant reste proposé, sans plan inventé.
      if (mounted) {
        setState(() {
          _plan = null;
          _planCharge = true;
        });
      }
    }
  }

  int _entier(Map<String, dynamic> map, String cle) =>
      (map[cle] as num?)?.toInt() ?? 0;

  Widget _onglets(BuildContext context) {
    Widget onglet(String libelle, bool actif, VoidCallback onTap) {
      return Expanded(
        child: FilledButton(
          onPressed: onTap,
          style: FilledButton.styleFrom(
            backgroundColor:
                actif ? PaletteNouvelle.or : CouleursTheme.carte(context),
            foregroundColor:
                actif ? PaletteNouvelle.bleuNuit : CouleursTheme.encre(context),
            side: BorderSide(color: CouleursTheme.ligne(context)),
          ),
          child: Text(libelle),
        ),
      );
    }

    return Row(
      children: [
        onglet(tr('Détail'), !_ongletProgramme, () {
          setState(() => _ongletProgramme = false);
        }),
        const SizedBox(width: 8),
        onglet(tr('Programme'), _ongletProgramme, () {
          setState(() {
            _ongletProgramme = true;
            _programmeOuvert = true;
          });
        }),
      ],
    );
  }

  Widget _sectionPlan(BuildContext context, {bool desktop = false}) {
    final plan = _plan!;
    final prochaine = (plan['prochaine_echeance'] as num?)?.toInt();
    final montantProchaine = _entier(plan, 'montant_prochaine_echeance');
    final lignes = <Map<String, dynamic>>[
      if (plan['lignes'] is List)
        for (final l in plan['lignes'] as List)
          if (l is Map<String, dynamic>) l,
    ];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        _TitreSection(
          '${tr('Plan pour')} ${_entier(plan, 'nombre_personnes')} ${tr('personnes')}',
        ),
        const SizedBox(height: 12),
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (gardeIosPaiementsActive)
                  Text(
                    tr(texteAccesCompteIos),
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w700,
                      height: 1.4,
                    ),
                  )
                else ...[
                  Text(
                    '${tr('Total du plan')} : ${fcfa(_entier(plan, 'total_fcfa'))}',
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    '${tr('Confirmé')} : ${fcfa(_entier(plan, 'paye_confirme_fcfa'))}'
                    ' · ${tr('Reste à valider')} : ${fcfa(_entier(plan, 'reste_fcfa'))}',
                    style: TextStyle(
                        color: CouleursTheme.encreSecondaire(context)),
                  ),
                ],
                for (final ligne in lignes) ...[
                  const SizedBox(height: 6),
                  Text(
                    '${(ligne['nom'] ?? '').toString()}'
                    '${ligne['est_soi'] == true ? ' (${tr('vous')})' : ''}'
                    '${gardeIosPaiementsActive ? '' : ' · ${tr('reste')} ${fcfa(_entier(ligne, 'reste'))}'}'
                    '${ligne['attache'] == true || ligne['est_soi'] == true ? '' : gardeIosPaiementsActive ? ' · ${tr('en attente de compte')}' : ' · ${tr('don en attente de compte')}'}',
                    style: TextStyle(color: CouleursTheme.encre(context)),
                  ),
                ],
                const SizedBox(height: 8),
                Text(
                  tr(gardeIosPaiementsActive
                      ? 'Chaque pass lié à votre compte reste reconnu ici.'
                      : 'Chaque pass sera disponible après la validation complète. Une demande en attente n’est pas un paiement payé.'),
                  style:
                      TextStyle(color: CouleursTheme.encreSecondaire(context)),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        if (prochaine != null &&
            montantProchaine > 0 &&
            !gardeIosPaiementsActive)
          SizedBox(
            width: desktop ? 340 : double.infinity,
            child: FilledButton(
              onPressed: widget.occupe ? null : widget.onPayerEcheance,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.or,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(52),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(LucideIcons.wallet, size: 18),
                  const SizedBox(width: 8),
                  Flexible(
                    child: Text(
                      '${tr('Payer l’échéance')} n°$prochaine ${tr('sur 6')} : ${fcfa(montantProchaine)}',
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      textAlign: TextAlign.center,
                    ),
                  ),
                ],
              ),
            ),
          )
        else if (!gardeIosPaiementsActive)
          Text(
            tr('Les six échéances sont validées.'),
            style: TextStyle(
              color: CouleursTheme.encre(context),
              fontWeight: FontWeight.w700,
            ),
          ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) =>
          _detail(context, contraintes.maxWidth >= 900),
    );
  }

  /// Détail téléphone inchangé. Desktop, 900 px et plus :
  /// affiche bornée à gauche, informations et onglets à
  /// droite, actions en deux colonnes, programme pleine
  /// largeur. Mêmes fonctions, mêmes données.
  Widget _detail(BuildContext context, bool desktop) {
    final a = widget.activite;
    final inscrite = widget.inscription;
    final dejaInscrit = inscrite != null;
    final badgeVisible = inscrite?.passVisible ?? false;
    final versementEnAttente = (inscrite?.versementEnAttenteMontant ?? 0) > 0;
    final largeurBouton = desktop ? 340.0 : double.infinity;
    final affiche = AfficheActivite(
      key: ValueKey('affiche-detail-${a.imageUrl}'),
      imageUrl: a.imageUrl,
      titre: a.titre,
      dates: _ligneDatesLieu(a),
      assetSecours:
          a.estKairos && a.imageId == '0ebba1d6-5785-4a00-8024-41807083bb70'
              ? 'assets/affiche_kairos_2027.jpg'
              : '',
    );
    final infos = <Widget>[
      Text(
        a.titre,
        style: TextStyle(
          fontSize: desktop ? 24 : 20,
          fontWeight: FontWeight.w800,
          color: CouleursTheme.encre(context),
        ),
      ),
      const SizedBox(height: 8),
      Text(
        _ligneDatesLieu(a),
        maxLines: 1,
        overflow: TextOverflow.ellipsis,
        style: TextStyle(
            color: CouleursTheme.encreSecondaire(context), fontSize: 14),
      ),
      if (a.description.isNotEmpty) ...[
        const SizedBox(height: 12),
        Text(
          a.description,
          style: TextStyle(
            color: CouleursTheme.encre(context),
            fontSize: 15,
            height: 1.4,
          ),
        ),
      ],
      if (a.tarifFcfa > 0 && !gardeIosPaiementsActive) ...[
        const SizedBox(height: 12),
        Text(
          '${tr('Tarif')} : ${fcfa(a.tarifFcfa)}',
          style: TextStyle(
            color: CouleursTheme.encre(context),
            fontSize: 15,
            fontWeight: FontWeight.w700,
          ),
        ),
      ],
      if (a.nombrePlaces > 0) ...[
        const SizedBox(height: 4),
        Text(
          '${a.inscrits} ${tr('inscrits')} · ${a.nombrePlaces} ${tr('places')}',
          style: TextStyle(
              color: CouleursTheme.encreSecondaire(context), fontSize: 14),
        ),
      ],
    ];
    final principal = <Widget>[
      if (!widget.charge)
        const EtatChargement(lignes: 2)
      else if (!dejaInscrit && gardeIosPaiementsActive && a.tarifFcfa > 0)
        const RappelAccesCompteIos()
      else if (!dejaInscrit)
        SizedBox(
          width: largeurBouton,
          height: 52,
          child: FilledButton.icon(
            onPressed: widget.occupe ? null : widget.onSinscrire,
            style: FilledButton.styleFrom(
              backgroundColor: PaletteNouvelle.or,
              foregroundColor: Colors.white,
            ),
            icon: const Icon(LucideIcons.arrowRight, size: 18),
            label: Text(tr('S’inscrire')),
          ),
        )
      else if (badgeVisible) ...[
        _TitreSection(tr('Mon badge')),
        const SizedBox(height: 12),
        BadgeCamp(inscription: inscrite, membre: widget.membre),
      ] else ...[
        Card(
          color: CouleursTheme.carte(context),
          margin: EdgeInsets.zero,
          child: ListTile(
            title: Text(tr('Inscription notée.')),
            subtitle: Text(
              tr(gardeIosPaiementsActive
                  ? texteAccesCompteIos
                  : 'Badge disponible après la validation complète du paiement.'),
            ),
          ),
        ),
        if (_planCharge && _plan == null && !gardeIosPaiementsActive) ...[
          const SizedBox(height: 12),
          SizedBox(
            width: largeurBouton,
            // Lot 7, diagnostic 10 déc. 2026 : libellé long
            // gardé, deux lignes avec ellipsis à 320 px.
            child: FilledButton(
              onPressed: widget.occupe
                  ? null
                  : () => widget.onPayerVersement?.call(inscrite),
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.or,
                foregroundColor: Colors.white,
                minimumSize: const Size.fromHeight(52),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(LucideIcons.wallet, size: 18),
                  const SizedBox(width: 8),
                  Flexible(
                    child: Text(
                      versementEnAttente
                          ? 'Payer le versement n°${inscrite.versementEnAttenteNumero} : ${fcfa(inscrite.versementEnAttenteMontant)}'
                          : tr('Payer le versement suivant'),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      textAlign: TextAlign.center,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ],
      if (dejaInscrit && _plan != null) ...[
        const SizedBox(height: 20),
        _sectionPlan(context, desktop: desktop),
      ],
    ];
    final offrir =
        a.evenementId.isNotEmpty && a.tarifFcfa > 0 && !gardeIosPaiementsActive;
    final gerer = widget.estAdmin && widget.onGererProgramme != null;
    final secondaires = <Widget>[
      if (offrir)
        SizedBox(
          width: largeurBouton,
          height: 52,
          child: OutlinedButton.icon(
            onPressed: widget.occupe ? null : widget.onOffrir,
            style: OutlinedButton.styleFrom(
              foregroundColor: CouleursTheme.encre(context),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            icon: const Icon(LucideIcons.gift, size: 18),
            label: Text(tr('Offrir ce camp')),
          ),
        ),
      if (offrir && gerer) const SizedBox(height: 12),
      if (gerer)
        SizedBox(
          width: largeurBouton,
          height: 52,
          child: OutlinedButton.icon(
            onPressed: () => widget.onGererProgramme!(a),
            style: OutlinedButton.styleFrom(
              foregroundColor: CouleursTheme.encre(context),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            icon: const Icon(LucideIcons.calendarCog, size: 18),
            label: Text(tr('Gérer le programme')),
          ),
        ),
    ];
    Widget colonne(List<Widget> enfants) => Column(
          crossAxisAlignment:
              desktop ? CrossAxisAlignment.start : CrossAxisAlignment.stretch,
          children: enfants,
        );
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton(
            onPressed: widget.onRetour,
            child: Text(tr('Retour aux camps')),
          ),
        ),
        if (!desktop) ...[
          affiche,
          const SizedBox(height: 12),
          ...infos,
          const SizedBox(height: 16),
          _onglets(context),
          const SizedBox(height: 16),
          if (_ongletProgramme) ...[
            if (_programmeOuvert)
              ProgrammeCampLecture(
                evenementId: a.evenementId,
                chargerProgramme: widget.chargerProgramme,
              ),
          ] else ...[
            colonne(principal),
            if (secondaires.isNotEmpty) ...[
              const SizedBox(height: 12),
              colonne(secondaires),
            ],
          ],
        ] else ...[
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SizedBox(width: 320, child: affiche),
              const SizedBox(width: 20),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    ...infos,
                    const SizedBox(height: 16),
                    _onglets(context),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          if (_ongletProgramme) ...[
            if (_programmeOuvert)
              ProgrammeCampLecture(
                evenementId: a.evenementId,
                chargerProgramme: widget.chargerProgramme,
              ),
          ] else if (secondaires.isEmpty)
            colonne(principal)
          else
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: colonne(principal)),
                const SizedBox(width: 16),
                Expanded(child: colonne(secondaires)),
              ],
            ),
        ],
      ],
    );
  }
}
