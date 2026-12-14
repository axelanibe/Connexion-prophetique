// Mes cotisations, tranche T14, 26 nov. 2026.
// Historique des paiements du membre depuis GET /moi/paiements,
// téléchargement de la facture par paiement confirmé avec
// downloadFacture, déjà dans lib/api.dart. Aucun ajout serveur.
import 'package:flutter/material.dart';

import '../print_doc.dart';
import 'etat_vide.dart';
import 'garde_ios_paiements.dart';
import 'etats_ux.dart';
import 'modeles_t14.dart';
import 'paiement_carte.dart' show fcfa;
import 'palette.dart';
import 'service_t14.dart';
import '../i18n.dart';

class PageCotisations extends StatefulWidget {
  const PageCotisations({
    super.key,
    required this.service,
    this.onReprendreCotisation,
  });
  final ServiceT14 service;

  /// Reprise du paiement de cotisation, circuit existant.
  final VoidCallback? onReprendreCotisation;

  @override
  State<PageCotisations> createState() => _PageCotisationsState();
}

class _PageCotisationsState extends State<PageCotisations> {
  var _charge = false;
  String? _telechargementEnCours;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerPaiements();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _telecharger(PaiementMembre paiement) async {
    if (_telechargementEnCours != null) return;
    setState(() => _telechargementEnCours = paiement.reference);
    final octets = await widget.service.telechargerFacture(paiement.reference);
    if (!mounted) return;
    setState(() => _telechargementEnCours = null);
    if (octets == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Facture indisponible pour le moment.'))),
      );
      return;
    }
    await downloadBytesFile(
      'facture-${paiement.reference}.pdf',
      octets,
      'application/pdf',
    );
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(tr('Facture téléchargée.'))),
    );
  }

  Color _couleurStatut(BuildContext context, String statut) {
    // Lot 5, diagnostic 10 déc. 2026 : conversion au sombre
    // de la destination, point contesté du rapport. Les cartes
    // blanches et les textes bleu nuit restaient lisibles en
    // clair, la conversion exige les couleurs du thème. Vert
    // et rouge suivent le thème : vert foncé 5,13 pour 1 en
    // clair, vert clair 6,74 pour 1 en sombre, rouge foncé
    // 6,54 pour 1 en clair, rouge clair 5,34 pour 1 en sombre,
    // comme l'erreur du lot 3. Or du thème pour l'attente.
    switch (statut) {
      case 'confirme':
        return CouleursTheme.estSombre(context)
            ? const Color(0xFF66BB6A)
            : const Color(0xFF2E7D32);
      case 'refuse':
        return CouleursTheme.estSombre(context)
            ? const Color(0xFFE57373)
            : const Color(0xFFB3261E);
      default:
        return CouleursTheme.orTexte(context);
    }
  }

  bool get _cotisationMoisPayee {
    final maintenant = DateTime.now();
    for (final p in widget.service.paiements) {
      if (p.type != 'cotisation' || p.statut != 'confirme') continue;
      final cible = DateTime.tryParse(p.moisCible) ?? p.creeLe;
      if (cible != null &&
          cible.year == maintenant.year &&
          cible.month == maintenant.month) {
        return true;
      }
    }
    return false;
  }

  @override
  Widget build(BuildContext context) {
    final paiements = widget.service.paiements;
    if (!_charge) {
      return const SingleChildScrollView(
        padding: EdgeInsets.all(16),
        child: EtatChargement(),
      );
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        Padding(
          padding: EdgeInsets.only(bottom: 8),
          child: Text(
            tr('Mes paiements'),
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        // Rappel doux, lot 9. Rien n'est bloqué.
        if (!_cotisationMoisPayee) ...[
          Card(
            color: CouleursTheme.fondDoux(context),
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    tr('Cotisation du mois'),
                    style: TextStyle(
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    tr(gardeIosPaiementsActive
                        ? 'Elle n’est pas encore confirmée ce mois. Rien n’est bloqué, votre accès reste reconnu.'
                        : 'Elle n’est pas encore confirmée ce mois. Vous pouvez la payer quand vous voulez, rien n’est bloqué.'),
                    style: TextStyle(color: CouleursTheme.encre(context)),
                  ),
                  if (widget.onReprendreCotisation != null && !gardeIosPaiementsActive) ...[
                    const SizedBox(height: 12),
                    FilledButton(
                      onPressed: widget.onReprendreCotisation,
                      style: FilledButton.styleFrom(
                        minimumSize: const Size(48, 48),
                      ),
                      child: Text(tr('Payer ma cotisation')),
                    ),
                  ],
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
        ],
        if (paiements.isEmpty)
          EtatVide(
            icone: Icon(
              Icons.receipt_outlined,
              color: CouleursTheme.orIcone(context),
            ),
            texte: tr('Aucun paiement pour le moment.'),
            actionLabel: tr('Actualiser'),
            onAction: _charger,
          )
        else
          for (final p in paiements)
            Card(
              color: CouleursTheme.carte(context),
              margin: const EdgeInsets.only(bottom: 8),
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                p.libelle,
                                style: TextStyle(
                                  fontWeight: FontWeight.w700,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                              if (p.detail.isNotEmpty)
                                Text(
                                  p.detail,
                                  style: TextStyle(
                                      color: CouleursTheme.doux(context),
                                      fontSize: 13),
                                ),
                              if (p.dateTexte.isNotEmpty)
                                Text(
                                  p.dateTexte,
                                  style: TextStyle(
                                      color: CouleursTheme.doux(context),
                                      fontSize: 13),
                                ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 8),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.end,
                          children: [
                            if (!gardeIosPaiementsActive)
                            Text(
                              fcfa(p.montantFcfa),
                              style: TextStyle(
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(context),
                              ),
                            ),
                            Text(
                              p.libelleStatut,
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: _couleurStatut(context, p.statut),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                    if (p.statut == 'refuse') ...[
                      const SizedBox(height: 8),
                      Text(
                        tr(gardeIosPaiementsActive
                            ? 'Cette demande n’a pas été confirmée. Rien n’est bloqué, votre accès reste reconnu.'
                            : 'Ce paiement n’a pas été confirmé par le prestataire. Aucun montant n’a été encaissé pour cette demande. Vous pouvez recommencer, sans doublon.'),
                        style: TextStyle(
                          color: CouleursTheme.encre(context),
                          fontSize: 13,
                          height: 1.4,
                        ),
                      ),
                      if (p.type == 'cotisation' &&
                          widget.onReprendreCotisation != null &&
                          !gardeIosPaiementsActive) ...[
                        const SizedBox(height: 8),
                        Align(
                          alignment: Alignment.centerRight,
                          child: FilledButton(
                            onPressed: widget.onReprendreCotisation,
                            style: FilledButton.styleFrom(
                              minimumSize: const Size(48, 48),
                            ),
                            child: Text(tr('Recommencer le paiement')),
                          ),
                        ),
                      ],
                    ],
                    if (p.statut == 'confirme') ...[
                      const SizedBox(height: 4),
                      Text(
                        tr('Paiement confirmé. Votre reçu est disponible tout de suite.'),
                        style: TextStyle(
                          color: CouleursTheme.encre(context),
                          fontSize: 13,
                        ),
                      ),
                    ],
                    if (p.peutTelechargerFacture) ...[
                      const SizedBox(height: 4),
                      Align(
                        alignment: Alignment.centerRight,
                        child: _telechargementEnCours == p.reference
                            ? const SizedBox(
                                width: 20,
                                height: 20,
                                child:
                                    CircularProgressIndicator(strokeWidth: 2),
                              )
                            : TextButton.icon(
                                onPressed: () => _telecharger(p),
                                style: TextButton.styleFrom(
                                  minimumSize: const Size(48, 48),
                                ),
                                icon: const Icon(Icons.receipt_outlined),
                                label: Text(tr('Reçu')),
                              ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
      ],
    );
  }
}
