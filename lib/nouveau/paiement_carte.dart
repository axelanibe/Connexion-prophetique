// Paiement de la carte physique optionnelle, T11, 26 nov. 2026.
// Modèle Apple, 14 déc. 2026 : la carte numérique et son QR
// sont gratuits et actifs immédiatement. Ce paiement ne
// concerne que la carte physique, retrait au siège, et ne
// s'affiche que sur Android et le site web.
// Feuille de paiement, T15, d'après le fichier d'Axel du
// 26 nov. 12 h 52 : récapitulatif 1 000 FCFA, quatre moyens,
// Wave, MTN MoMo, Orange Money, carte bancaire. T16 : la
// liste des moyens vient du serveur, GET /paiements/moyens,
// selon la configuration, et la création passe par
// POST /paiements/:reference/payer, qui appelle le prestataire
// choisi. Wave reste le seul qui encaisse vraiment tant que
// les autres n'ont pas leurs identifiants. Un moyen non
// disponible ne crée jamais de demande et n'affiche jamais
// un paiement comme fait. La demande est créée côté serveur
// (POST /paiements/carte, 1 000 FCFA, montant imposé par le
// serveur), puis le prestataire s'ouvre, avec le montant exact
// affiché avant l'ouverture. L'ouverture ne marque jamais
// un paiement comme payé : la structure valide après contrôle
// de son compte, ou le prestataire confirme par vérification
// côté serveur, la page de vérification montre la référence.
// Sans serveur, pas de demande locale : la structure ne
// pourrait jamais la voir, la carte n'apparaîtrait jamais.
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:url_launcher/url_launcher.dart';

import '../api.dart';
import 'garde_ios_paiements.dart';
import 'page_verification_paiement.dart';
import 'palette.dart';
import 'grille.dart';
import '../i18n.dart';

/// Montant unique de la carte physique, imposé par le serveur.
const int kMontantCarteFcfa = 1000;

/// Montant unique de la cotisation mensuelle, imposé par le
/// serveur, T20 : 1 000 FCFA pour le mois en cours.
const int kMontantCotisationFcfa = 1000;

String fcfa(int n) {
  final s = n.toString();
  final b = StringBuffer();
  for (var i = 0; i < s.length; i++) {
    final fromEnd = s.length - i;
    b.write(s[i]);
    if (fromEnd > 1 && fromEnd % 3 == 1) b.write('\u202F');
  }
  return '$b FCFA';
}

/// Ouvre la page de paiement du prestataire dans le navigateur.
Future<bool> ouvrirUrlPaiement(String url) async {
  // Garde iOS native : aucune page de paiement ne s'ouvre.
  if (gardeIosPaiementsActive) return false;
  try {
    return await launchUrl(Uri.parse(url),
        mode: LaunchMode.externalApplication);
  } catch (_) {
    return false;
  }
}

/// Moyen de paiement de la carte, T15, liste locale de repli.
/// T16 : l'identifiant est celui du serveur, 'wave', 'mtn',
/// 'orange', 'cinetpay', et la liste vient de
/// GET /paiements/moyens quand le serveur répond.
class MoyenPaiementCarte {
  const MoyenPaiementCarte({
    required this.id,
    required this.label,
    required this.icone,
    required this.disponible,
  });
  final String id;
  final String label;
  final IconData icone;
  final bool disponible;

  factory MoyenPaiementCarte.depuisServeur(Map<String, dynamic> m) {
    final id = (m['id'] ?? '').toString();
    final icone = switch (id) {
      'mtn' => LucideIcons.smartphone,
      'orange' => LucideIcons.wallet,
      'cinetpay' => LucideIcons.creditCard,
      _ => LucideIcons.waves,
    };
    return MoyenPaiementCarte(
      id: id,
      label: (m['label'] ?? id).toString(),
      icone: icone,
      disponible: m['disponible'] == true,
    );
  }

  static List<MoyenPaiementCarte> listeDepuisServeur(
      List<Map<String, dynamic>> liste) {
    return liste
        .map(MoyenPaiementCarte.depuisServeur)
        .where((m) => m.id.isNotEmpty)
        .toList();
  }
}

final moyensPaiementCarte = <MoyenPaiementCarte>[
  MoyenPaiementCarte(
      id: 'wave',
      label: 'Wave',
      icone: LucideIcons.waves,
      disponible: true),
  MoyenPaiementCarte(
      id: 'mtn',
      label: 'MTN MoMo',
      icone: LucideIcons.smartphone,
      disponible: false),
  MoyenPaiementCarte(
      id: 'orange',
      label: 'Orange Money',
      icone: LucideIcons.wallet,
      disponible: false),
  MoyenPaiementCarte(
      id: 'cinetpay',
      label: tr('Carte bancaire'),
      icone: LucideIcons.creditCard,
      disponible: false),
];

/// Feuille de paiement générique, 8 déc. 2026 : elle sert
/// tous les paiements, carte, cotisation, versement de camp,
/// don de camp et don d'entraide. Le titre du produit, le
/// sous-titre et le montant réel sont passés par l'appelant,
/// jamais figés sur la carte. Retourne l'identifiant du
/// moyen choisi quand il encaisse vraiment, null sinon.
/// Un moyen non disponible ne ferme jamais la feuille avec
/// un succès : il dit seulement qu'il arrive bientôt.
/// Sans liste fournie, la liste locale de repli, Wave seul
/// disponible.
Future<String?> choisirMoyenPaiementFeuille(
  BuildContext c, {
  required String nomMembre,
  required String titreProduit,
  required String sousTitre,
  required int montantFcfa,
  String etiquette = '',
  List<MoyenPaiementCarte>? moyens,
}) {
  // Garde iOS native : la feuille de paiement ne s'ouvre pas.
  if (gardeIosPaiementsActive) return Future<String?>.value(null);
  return showModalBottomSheet<String>(
    context: c,
    isScrollControlled: true,
    backgroundColor: CouleursTheme.carte(c),
    shape: const RoundedRectangleBorder(
      borderRadius: BorderRadius.vertical(top: Radius.circular(32)),
    ),
    builder: (_) => _FeuillePaiementCarte(
      nomMembre: nomMembre,
      titreProduit: titreProduit,
      sousTitre: sousTitre,
      montantFcfa: montantFcfa,
      etiquette: etiquette,
      moyens: moyens,
    ),
  );
}

class _FeuillePaiementCarte extends StatefulWidget {
  const _FeuillePaiementCarte({
    required this.nomMembre,
    required this.titreProduit,
    required this.sousTitre,
    required this.montantFcfa,
    this.etiquette = '',
    this.moyens,
  });
  final String nomMembre;
  final String titreProduit;
  final String sousTitre;
  final int montantFcfa;
  final String etiquette;
  final List<MoyenPaiementCarte>? moyens;

  @override
  State<_FeuillePaiementCarte> createState() => _FeuillePaiementCarteState();
}

class _FeuillePaiementCarteState extends State<_FeuillePaiementCarte> {
  // Liste du serveur, ou liste locale de repli quand le
  // serveur n'en renvoie aucune.
  late final List<MoyenPaiementCarte> _moyens =
      (widget.moyens == null || widget.moyens!.isEmpty)
          ? moyensPaiementCarte
          : widget.moyens!;
  late var _choisi = _moyens
      .firstWhere((m) => m.disponible, orElse: () => _moyens.first)
      .id;
  var _messageBientot = false;

  MoyenPaiementCarte get _moyen =>
      _moyens.firstWhere((m) => m.id == _choisi);

  void _confirmer() {
    if (_moyen.disponible) {
      Navigator.of(context).pop(_moyen.id);
      return;
    }
    setState(() => _messageBientot = true);
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          '${tr('Encaissement')} ${_moyen.label} ${tr('bientôt disponible.')} ${tr('Pour payer maintenant, payez par Wave.')}',
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(24, 12, 24, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
            Center(
              child: Container(
                width: 44,
                height: 6,
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit.withValues(alpha: 0.15),
                  borderRadius: BorderRadius.circular(3),
                ),
              ),
            ),
            const SizedBox(height: 20),
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (widget.etiquette.isNotEmpty) ...[
                        Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 10, vertical: 3),
                          decoration: BoxDecoration(
                            color:
                                PaletteNouvelle.or.withValues(alpha: 0.20),
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(
                            widget.etiquette,
                            style: TextStyle(
                              color: CouleursTheme.encre(context),
                              fontSize: 10,
                              fontWeight: FontWeight.w800,
                              letterSpacing: 1,
                            ),
                          ),
                        ),
                        const SizedBox(height: 6),
                      ],
                      Text(
                        widget.titreProduit,
                        style: TextStyle(
                          color: CouleursTheme.encre(context),
                          fontSize: 20,
                          fontWeight: FontWeight.w800,
                        ),
                      ),
                      Text(
                        widget.sousTitre,
                        style: TextStyle(color: CouleursTheme.doux(context), fontSize: 12),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  onPressed: () => Navigator.of(context).pop(),
                  icon: const Icon(LucideIcons.x),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: CouleursTheme.fond(context),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          widget.nomMembre.isEmpty
                              ? widget.titreProduit
                              : widget.nomMembre,
                          style: TextStyle(
                            color: CouleursTheme.encre(context),
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        Text(
                          widget.sousTitre,
                          style: TextStyle(color: CouleursTheme.doux(context), fontSize: 11),
                        ),
                      ],
                    ),
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 12, vertical: 4),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.or.withValues(alpha: 0.25),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      fcfa(widget.montantFcfa),
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                        fontSize: 16,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            Text(
              tr('Moyen de paiement'),
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.doux(context),
                letterSpacing: 1,
              ),
            ),
            const SizedBox(height: 8),
            GridView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                mainAxisSpacing: Grille.tuile,
                crossAxisSpacing: Grille.tuile,
                mainAxisExtent: Grille.hauteurTuileLigne,
              ),
              itemCount: _moyens.length,
              itemBuilder: (context, index) {
                final moyen = _moyens[index];
                return _TuileMoyen(
                  moyen: moyen,
                  choisi: moyen.id == _choisi,
                  onTap: () => setState(() {
                    _choisi = moyen.id;
                    _messageBientot = false;
                  }),
                );
              },
            ),
            if (_messageBientot) ...[
              const SizedBox(height: 12),
              Text(
                '${tr('Encaissement')} ${_moyen.label} ${tr('bientôt disponible.')} ${tr('Pour payer maintenant, payez par Wave.')}',
                style: TextStyle(
                  color: CouleursTheme.orTexte(context),
                  fontSize: 12,
                ),
              ),
            ],
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              // Lot 7, diagnostic 10 déc. 2026 : « Confirmer le
              // paiement • 1 000 FCFA », 281 px pour 272 px à
              // 320 px. Libellé complet gardé, il passe sur deux
              // lignes avec ellipsis au lieu de déborder.
              child: FilledButton(
                onPressed: _confirmer,
                style: FilledButton.styleFrom(
                  backgroundColor: CouleursTheme.estSombre(context)
                      ? PaletteNouvelle.or
                      : PaletteNouvelle.bleuNuit,
                  foregroundColor: CouleursTheme.estSombre(context)
                      ? PaletteNouvelle.bleuNuit
                      : Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 14),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(LucideIcons.shieldCheck,
                        color: CouleursTheme.estSombre(context)
                            ? PaletteNouvelle.bleuNuit
                            : PaletteNouvelle.or,
                        size: 18),
                    const SizedBox(width: 8),
                    Flexible(
                      child: Text(
                        'Confirmer le paiement • ${fcfa(widget.montantFcfa)}',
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
        ),
      ),
      ),
    );
  }
}

class _TuileMoyen extends StatelessWidget {
  const _TuileMoyen({
    required this.moyen,
    required this.choisi,
    required this.onTap,
  });
  final MoyenPaiementCarte moyen;
  final bool choisi;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        // Lot 7, diagnostic 10 déc. 2026 : « Orange Money »
        // tronqué à 320 px, tuile trop étroite. Marges et icône
        // réduites pour laisser la place au libellé.
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 10),
        decoration: BoxDecoration(
          color: choisi
              ? PaletteNouvelle.or.withValues(alpha: 0.10)
              : CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: choisi
                ? PaletteNouvelle.or
                : CouleursTheme.ligne(context),
            width: choisi ? 2 : 1,
          ),
        ),
        child: Row(
          children: [
            Icon(
              moyen.icone,
              color: choisi
                  ? CouleursTheme.orTexte(context)
                  : CouleursTheme.doux(context),
              size: 18,
            ),
            const SizedBox(width: 6),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Text(
                    moyen.label,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  if (!moyen.disponible)
                    Text(
                      tr('Bientôt'),
                      style: TextStyle(
                        color: CouleursTheme.orTexte(context),
                        fontSize: 10,
                      ),
                    ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Crée la demande carte côté serveur, crée le paiement chez
/// le prestataire choisi, ouvre sa page, puis la page de
/// vérification avec la référence. Retourne la référence
/// créée, null si annulé ou impossible. Seul un moyen
/// disponible passe ici ; les autres ne créent jamais de
/// demande. Pour MTN, pas de page à ouvrir : le membre
/// autorise sur son téléphone.
Future<String?> payerCartePhysique(BuildContext c,
    {String nomMembre = ''}) async {
  if (gardeIosPaiementsActive) return null;
  void dire(String m) {
    if (c.mounted) {
      ScaffoldMessenger.of(c).showSnackBar(SnackBar(content: Text(m)));
    }
  }

  if (!api.isConnected) {
    dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
    return null;
  }
  var moyens = moyensPaiementCarte;
  try {
    final lus = await api.fetchMoyensPaiement();
    final depuisServeur = MoyenPaiementCarte.listeDepuisServeur(lus);
    if (depuisServeur.isNotEmpty) moyens = depuisServeur;
  } catch (_) {
    // Sans serveur, la liste locale : Wave seul disponible.
  }
  final method = await choisirMoyenPaiementFeuille(c,
      nomMembre: nomMembre,
      titreProduit: tr('Carte physique'),
      sousTitre: tr('Carte physique optionnelle, retrait au siège.'),
      montantFcfa: kMontantCarteFcfa,
      etiquette: tr('Retrait au siège'),
      moyens: moyens);
  if (method == null) return null;
  String? reference;
  try {
    final cree = await api.createCarte(kMontantCarteFcfa);
    reference = (cree['reference'] ?? '').toString();
    if (reference.isEmpty) reference = null;
  } catch (_) {
    reference = null;
  }
  if (reference == null) {
    dire(tr('Demande impossible pour le moment. Réessaie plus tard.'));
    return null;
  }
  String? url;
  try {
    final paye = await api.payerPaiement(reference, method);
    url = (paye['url'] ?? '').toString();
    if (url.isEmpty) url = null;
  } catch (_) {
    dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
    return reference;
  }
  if (url != null) {
    final ok = await ouvrirUrlPaiement(url);
    if (!ok && c.mounted) {
      dire(tr('Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
    }
  } else if (method == 'mtn' && c.mounted) {
    dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
  }
  if (!c.mounted) return reference;
  await Navigator.of(c).push(
    MaterialPageRoute(
      builder: (_) => PageVerificationPaiement(
        reference: reference!,
        montant: kMontantCarteFcfa,
        moyen: method,
      ),
    ),
  );
  return reference;
}

/// Paiement de la cotisation du mois en cours, T20, même
/// circuit que la carte : la demande est créée côté serveur
/// (POST /paiements/cotisation, 1 000 FCFA, montant imposé
/// par le serveur), puis le prestataire s'ouvre, avec le
/// montant exact affiché avant l'ouverture. L'ouverture ne
/// marque jamais un paiement comme payé : la structure
/// valide après contrôle de son compte, ou le prestataire
/// confirme par vérification côté serveur, la page de
/// vérification montre la référence. Retourne la référence
/// créée, null si annulé ou impossible.
Future<String?> payerCotisation(BuildContext c, {String nomMembre = ''}) async {
  if (gardeIosPaiementsActive) return null;
  void dire(String m) {
    if (c.mounted) {
      ScaffoldMessenger.of(c).showSnackBar(SnackBar(content: Text(m)));
    }
  }

  if (!api.isConnected) {
    dire(tr('Serveur injoignable. Vérifiez votre connexion, puis réessayez.'));
    return null;
  }
  var moyens = moyensPaiementCarte;
  try {
    final lus = await api.fetchMoyensPaiement();
    final depuisServeur = MoyenPaiementCarte.listeDepuisServeur(lus);
    if (depuisServeur.isNotEmpty) moyens = depuisServeur;
  } catch (_) {
    // Sans serveur, la liste locale : Wave seul disponible.
  }
  final method = await choisirMoyenPaiementFeuille(c,
      nomMembre: nomMembre,
      titreProduit: tr('Cotisation'),
      sousTitre: tr('Cotisation mensuelle'),
      montantFcfa: kMontantCotisationFcfa,
      moyens: moyens);
  if (method == null) return null;
  String? reference;
  try {
    final cree = await api.createCotisation(kMontantCotisationFcfa);
    reference = (cree['reference'] ?? '').toString();
    if (reference.isEmpty) reference = null;
  } catch (_) {
    reference = null;
  }
  if (reference == null) {
    dire(tr('Demande impossible pour le moment. Réessaie plus tard.'));
    return null;
  }
  String? url;
  try {
    final paye = await api.payerPaiement(reference, method);
    url = (paye['url'] ?? '').toString();
    if (url.isEmpty) url = null;
  } catch (_) {
    dire(tr('Paiement impossible pour le moment. Réessaie plus tard.'));
    return reference;
  }
  if (url != null) {
    final ok = await ouvrirUrlPaiement(url);
    if (!ok && c.mounted) {
      dire(tr('Impossible d’ouvrir la page de paiement. Vérifiez votre connexion.'));
    }
  } else if (method == 'mtn' && c.mounted) {
    dire(tr('Validez le paiement sur votre téléphone MTN MoMo.'));
  }
  if (!c.mounted) return reference;
  await Navigator.of(c).push(
    MaterialPageRoute(
      builder: (_) => PageVerificationPaiement(
        reference: reference!,
        montant: kMontantCotisationFcfa,
        moyen: method,
      ),
    ),
  );
  return reference;
}
