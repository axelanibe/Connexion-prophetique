// Page Camps, tranche T20.
// Le badge du camp vit ici, dans le détail du camp, quand le
// paiement est complet : recto et verso, retournement et
// téléchargement, sans passer par la Galerie. L'inscription
// passe par POST /evenements/:id/inscription ; pour un camp
// payant, le pass reste masqué tant que la totalité n'est
// pas payée, et la page propose alors le versement suivant.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../app_models.dart' show Member;
import 'activites_venir.dart' show AfficheActivite;
import 'badge_camp.dart';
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

  @override
  State<PageCamps> createState() => _PageCampsState();
}

class _PageCampsState extends State<PageCamps> {
  ActiviteAVenir? _selection;
  var _charge = false;
  var _occupe = false;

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

  /// Inscription au camp, 9 points, point 5 : le bouton
  /// ouvre le formulaire en 3 étapes au lieu du POST
  /// direct. Offrir ce camp reste un dialogue à part.
  Future<void> _sinscrire(ActiviteAVenir activite) async {
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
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
          onInscrit: () => widget.service.chargerGalerie(),
        ),
      ),
    );
    if (!mounted) return;
    await widget.service.chargerGalerie();
    setState(() {});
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
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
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
          _dire(
              tr('Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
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

  /// Paiement du camp en une fois, 8 déc. 2026 : le solde
  /// complet, tarif moins montant déjà payé, par
  /// POST /paiements/camp/total. Même circuit que le
  /// versement : moyens du serveur, prestataire, puis page
  /// de vérification. Une demande en attente pour le solde
  /// est renvoyée telle quelle par le serveur, sans doublon.
  Future<void> _payerTotalCamp(
    ActiviteAVenir activite,
    InscriptionBadge inscription,
  ) async {
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    setState(() => _occupe = true);
    var montant = inscription.tarifFcfa - inscription.montantPaye;
    try {
      final cree = await api.createPaiementTotalCamp(activite.evenementId);
      final reference = (cree['reference'] ?? '').toString();
      final m = cree['montant_fcfa'];
      if (m is num) montant = m.toInt();
      if (reference.isEmpty || montant <= 0) {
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
        sousTitre: tr('Payer la totalité en une fois'),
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
          _dire(
              tr('Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
        }
      } else if (method == 'mtn' && mounted) {
        _dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
      }
      if (!mounted) return;
      setState(() => _occupe = false);
      await Navigator.of(context).push(
        MaterialPageRoute(
          builder: (_) => PageVerificationPaiement(
            reference: reference,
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

  /// Don de camp, 31 oct. 2026 : formulaire nom, numéro ou
  /// e-mail, message facultatif. Le serveur résout le
  /// bénéficiaire et renvoie le montant exact, puis le paiement
  /// suit le même circuit que le versement.
  Future<void> _offrirCamp(ActiviteAVenir activite) async {
    if (_occupe) return;
    if (!api.isConnected) {
      _dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
      return;
    }
    final nomCtrl = TextEditingController();
    final contactCtrl = TextEditingController();
    final messageCtrl = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Offrir ce camp')),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Tarif : ${fcfa(activite.tarifFcfa)}',
                style: const TextStyle(fontWeight: FontWeight.w700),
              ),
              const SizedBox(height: 8),
              Text(tr('Si la personne est déjà inscrite, le don couvre son reste à payer.'),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: nomCtrl,
                decoration: InputDecoration(
                  labelText: tr('Nom du bénéficiaire'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: contactCtrl,
                keyboardType: TextInputType.phone,
                decoration: InputDecoration(
                  labelText: tr('Numéro ou e-mail du bénéficiaire'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: messageCtrl,
                maxLines: 3,
                decoration: InputDecoration(
                  labelText: tr('Message pour le bénéficiaire (facultatif)'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              Text(tr('Le bénéficiaire recevra son pass dès que la structure aura validé votre paiement.'),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Continuer vers le paiement')),
          ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    final nom = nomCtrl.text.trim();
    final contact = contactCtrl.text.trim();
    if (nom.length < 2 || contact.length < 6) {
      _dire(tr('Indiquez le nom et le numéro ou l’e-mail du bénéficiaire.'));
      return;
    }
    setState(() => _occupe = true);
    try {
      final cree = await api.createDonCamp(
        activite.evenementId,
        nom,
        contact,
        messageCtrl.text.trim(),
      );
      final reference = (cree['reference'] ?? '').toString();
      final m = cree['montant_fcfa'];
      final montant = m is num ? m.toInt() : activite.tarifFcfa;
      if (reference.isEmpty || montant <= 0) {
        if (mounted) {
          setState(() => _occupe = false);
          _dire(tr('Don impossible pour le moment. Réessaie plus tard.'));
        }
        return;
      }
      final method = await choisirMoyenPaiementFeuille(
        context,
        nomMembre: widget.service.membre?.name ?? '',
        titreProduit: activite.titre,
        sousTitre: tr('Offrir ce camp'),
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
        final ouvert = await ouvrirUrlPaiement(url);
        if (!ouvert && mounted) {
          _dire(
            tr('Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'),
          );
        }
      } else if (method == 'mtn' && mounted) {
        _dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
      }
      if (!mounted) return;
      setState(() => _occupe = false);
      await Navigator.of(context).push(
        MaterialPageRoute(
          builder: (_) => PageVerificationPaiement(
            reference: reference,
            montant: montant,
            moyen: method,
          ),
        ),
      );
      await widget.service.chargerGalerie();
      if (mounted) setState(() {});
    } on ApiException catch (e) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(e.message);
      }
    } catch (_) {
      if (mounted) {
        setState(() => _occupe = false);
        _dire(tr('Serveur injoignable. Don non enregistré.'));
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
        onPayerTotal: (inscription) =>
            _payerTotalCamp(selection, inscription),
        onOffrir: () => _offrirCamp(selection),
        onVoirProgramme: () => Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => PageChronogrammeLecture(
              evenementId: selection.evenementId,
              titre: selection.titre,
            ),
          ),
        ),
        estAdmin: widget.campsEstAdmin,
        onGererProgramme: widget.onGererProgramme,
      );
    final camps = widget.activites.where((a) => a.type != 'retraite').toList();
    final retraites =
        widget.activites.where((a) => a.type == 'retraite').toList();
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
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
        if (camps.isEmpty && retraites.isEmpty)
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: ListTile(
              title: Text(tr('Aucun camp ni retraite pour le moment.')),
            ),
          )
        else ...[
          for (final camp in camps) ...[
            _CarteCamp(
              activite: camp,
              onTap: () => setState(() => _selection = camp),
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

/// Carte d'un camp, maquette : nom, dates et lieu, bouton
/// « S'inscrire » en or. Le toucher ouvre le détail.
class _CarteCamp extends StatelessWidget {
  const _CarteCamp({
    required this.activite,
    this.onTap,
    this.estAdmin = false,
    this.onModifierCamp,
  });
  final ActiviteAVenir activite;
  final VoidCallback? onTap;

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
                  IconButton(
                    onPressed: () => onModifierCamp!(activite),
                    icon: const Icon(Icons.edit_outlined, size: 20),
                    tooltip: tr('Modifier le camp'),
                    color: CouleursTheme.doux(context),
                    padding: const EdgeInsets.all(4),
                    constraints: const BoxConstraints(
                      minWidth: 40,
                      minHeight: 40,
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 6),
            Text(
              _ligneDatesLieu(activite),
              style: TextStyle(color: CouleursTheme.doux(context), fontSize: 14),
            ),
            const SizedBox(height: 12),
            Align(
              alignment: Alignment.centerRight,
              child: FilledButton.icon(
                onPressed: onTap,
                style: FilledButton.styleFrom(
                  backgroundColor: PaletteNouvelle.or,
                  foregroundColor: PaletteNouvelle.bleuNuit,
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
class _CarteRetraite extends StatelessWidget {
  const _CarteRetraite({required this.activite, this.onTap});
  final ActiviteAVenir activite;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      borderRadius: BorderRadius.circular(20),
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: const Color(0xFF081627),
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
              style: const TextStyle(color: Colors.white70, fontSize: 14),
            ),
          ],
        ),
      ),
    );
  }
}

String _ligneDatesLieu(ActiviteAVenir a) {
  final debut = a.dateDebut;
  final dates = debut == null ? tr('Dates à confirmer') : _dateCourte(debut);
  final lieu = a.lieu.isEmpty ? tr('Lieu à confirmer') : a.lieu;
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

/// Détail d'un camp ou d'une retraite : dates, lieu,
/// description, tarif, inscrits, et l'action selon l'état
/// de l'inscription. Quand le paiement est complet, le badge
/// du camp s'affiche ici, recto et verso, avec téléchargement.
class _DetailCamp extends StatelessWidget {
  const _DetailCamp({
    required this.activite,
    required this.inscription,
    required this.membre,
    required this.charge,
    required this.occupe,
    this.onRetour,
    this.onSinscrire,
    this.onPayerVersement,
    this.onPayerTotal,
    this.onOffrir,
    this.onVoirProgramme,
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
  final ValueChanged<InscriptionBadge>? onPayerTotal;
  final VoidCallback? onOffrir;
  final VoidCallback? onVoirProgramme;
  final bool estAdmin;
  final ValueChanged<ActiviteAVenir>? onGererProgramme;

  @override
  Widget build(BuildContext context) {
    final a = activite;
    final inscrite = inscription;
    final dejaInscrit = inscrite != null;
    final badgeVisible = inscrite?.passVisible ?? false;
    final versementEnAttente = (inscrite?.versementEnAttenteMontant ?? 0) > 0;
    final reste =
        (inscrite?.tarifFcfa ?? 0) - (inscrite?.montantPaye ?? 0);
    return ListView(
      padding: EdgeInsets.fromLTRB(16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton.icon(
            onPressed: onRetour,
            icon: const Icon(LucideIcons.chevronLeft, size: 18),
            label: Text(tr('Retour aux camps')),
          ),
        ),
        if (a.imageUrl.isNotEmpty) ...[
          AfficheActivite(imageUrl: a.imageUrl),
          const SizedBox(height: 12),
        ],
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
          style: TextStyle(color: CouleursTheme.doux(context), fontSize: 14),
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
        if (a.tarifFcfa > 0) ...[
          const SizedBox(height: 12),
          Text(
            'Tarif : ${fcfa(a.tarifFcfa)}',
            style: const TextStyle(
              color: PaletteNouvelle.bleuNuit,
              fontSize: 15,
              fontWeight: FontWeight.w700,
            ),
          ),
        ],
        if (a.nombrePlaces > 0) ...[
          const SizedBox(height: 4),
          Text(
            '${a.inscrits} inscrits · ${a.nombrePlaces} places',
            style: TextStyle(color: CouleursTheme.doux(context), fontSize: 14),
          ),
        ],
        const SizedBox(height: 20),
        if (!charge)
          const Center(child: CircularProgressIndicator())
        else if (!dejaInscrit)
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton.icon(
              onPressed: occupe ? null : onSinscrire,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.or,
                foregroundColor: PaletteNouvelle.bleuNuit,
              ),
              icon: const Icon(LucideIcons.arrowRight, size: 18),
              label: Text(tr('S’inscrire')),
            ),
          )
        else if (badgeVisible) ...[
          _TitreSection(tr('Mon badge')),
          const SizedBox(height: 12),
          BadgeCamp(inscription: inscrite, membre: membre),
        ]
        else ...[
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: ListTile(
              title: Text(tr('Inscription notée.')),
              subtitle: Text(
                tr('Badge disponible après le paiement complet.'),
              ),
            ),
          ),
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            // Lot 7, diagnostic 10 déc. 2026 : « Payer le versement
            // n°X : 25 000 FCFA » déborde à 320 px. Le libellé
            // complet est gardé, il passe sur deux lignes avec
            // ellipsis au lieu de déborder. Hauteur libre, le
            // bouton grandit quand le libellé tient sur deux lignes.
            child: FilledButton(
              onPressed: occupe ? null : () => onPayerVersement?.call(inscrite),
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.orFonce,
                foregroundColor: Colors.white,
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
          if (reste > 0) ...[
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              // Lot 7, diagnostic 10 déc. 2026 : « Payer la
              // totalité en une fois · 50 000 FCFA » déborde à
              // 320 px. Libellé complet gardé, deux lignes avec
              // ellipsis, hauteur libre.
              child: OutlinedButton(
                onPressed:
                    occupe ? null : () => onPayerTotal?.call(inscrite),
                style: OutlinedButton.styleFrom(
                  foregroundColor: CouleursTheme.encre(context),
                  side: const BorderSide(
                    color: PaletteNouvelle.bleuNuit,
                  ),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    const Icon(LucideIcons.badgeCheck, size: 18),
                    const SizedBox(width: 8),
                    Flexible(
                      child: Text(
                        '${tr('Payer la totalité en une fois')} · ${fcfa(reste)}',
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
        if (a.evenementId.isNotEmpty && a.tarifFcfa > 0) ...[
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: OutlinedButton.icon(
              onPressed: occupe ? null : onOffrir,
              style: OutlinedButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context),
                side: const BorderSide(
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
              icon: const Icon(LucideIcons.gift, size: 18),
              label: Text(tr('Offrir ce camp')),
            ),
          ),
        ],
        if (dejaInscrit) ...[
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: OutlinedButton.icon(
              onPressed: onVoirProgramme,
              style: OutlinedButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context),
                side: const BorderSide(
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
              icon: const Icon(LucideIcons.calendarDays, size: 18),
              label: Text(tr('Voir le programme')),
            ),
          ),
        ],
        if (estAdmin && onGererProgramme != null) ...[
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: OutlinedButton.icon(
              onPressed: () => onGererProgramme!(a),
              style: OutlinedButton.styleFrom(
                foregroundColor: CouleursTheme.encre(context),
                side: const BorderSide(
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
              icon: const Icon(LucideIcons.calendarCog, size: 18),
              label: Text(tr('Gérer le programme')),
            ),
          ),
        ],
      ],
    );
  }
}
