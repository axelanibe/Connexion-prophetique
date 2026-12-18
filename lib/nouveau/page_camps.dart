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
        Card(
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
        ),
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
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;
  final VoidCallback? onSinscrire;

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
                width: double.infinity,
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
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;
  final VoidCallback? onSinscrire;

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
                color: PaletteNouvelle.or,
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
                width: double.infinity,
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

  Widget _sectionPlan(BuildContext context) {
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
            width: double.infinity,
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
    final a = widget.activite;
    final inscrite = widget.inscription;
    final dejaInscrit = inscrite != null;
    final badgeVisible = inscrite?.passVisible ?? false;
    final versementEnAttente = (inscrite?.versementEnAttenteMontant ?? 0) > 0;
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
        AfficheActivite(
          key: ValueKey('affiche-detail-${a.imageUrl}'),
          imageUrl: a.imageUrl,
          titre: a.titre,
          dates: _ligneDatesLieu(a),
          assetSecours:
              a.estKairos && a.imageId == '0ebba1d6-5785-4a00-8024-41807083bb70'
                  ? 'assets/affiche_kairos_2027.jpg'
                  : '',
        ),
        const SizedBox(height: 12),
        Text(
          a.titre,
          style: TextStyle(
            fontSize: 20,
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
          if (!widget.charge)
            const EtatChargement(lignes: 2)
          else if (!dejaInscrit && gardeIosPaiementsActive && a.tarifFcfa > 0)
            const RappelAccesCompteIos()
          else if (!dejaInscrit)
            SizedBox(
              width: double.infinity,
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
                width: double.infinity,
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
            _sectionPlan(context),
          ],
          if (a.evenementId.isNotEmpty &&
              a.tarifFcfa > 0 &&
              !gardeIosPaiementsActive) ...[
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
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
          ],
          if (widget.estAdmin && widget.onGererProgramme != null) ...[
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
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
          ],
        ],
      ],
    );
  }
}
