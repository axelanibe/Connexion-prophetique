// Mes cotisations, tranche T14, 26 nov. 2026.
// Historique des paiements du membre depuis GET /moi/paiements,
// téléchargement de la facture par paiement confirmé avec
// downloadFacture, déjà dans lib/api.dart. Aucun ajout serveur.
import 'package:flutter/material.dart';

import '../print_doc.dart';
import 'modeles_t14.dart';
import 'paiement_carte.dart' show fcfa;
import 'palette.dart';
import 'service_t14.dart';
import '../i18n.dart';

class PageCotisations extends StatefulWidget {
  const PageCotisations({super.key, required this.service});
  final ServiceT14 service;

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

  @override
  Widget build(BuildContext context) {
    final paiements = widget.service.paiements;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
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
        if (paiements.isEmpty)
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: ListTile(
              title: Text(tr('Aucun paiement pour le moment.')),
            ),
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
                                icon: const Icon(Icons.receipt_outlined),
                                label: Text(tr('Facture')),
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
