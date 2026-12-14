// Vérification du paiement de la carte, T11, 26 nov. 2026.
// La demande créée côté serveur porte sa référence : le membre
// la communique à la structure, qui valide après contrôle de
// son compte. Un lien ou une capture seul ne marque jamais un
// paiement comme payé. Actualiser relit les paiements du membre
// et montre la confirmation quand la structure a validé.
import 'package:flutter/material.dart';

import '../api.dart';
import '../print_doc.dart';
import 'etats_ux.dart';
import 'garde_ios_paiements.dart';
import 'paiement_carte.dart';
import 'palette.dart';
import '../i18n.dart';

class PageVerificationPaiement extends StatefulWidget {
  const PageVerificationPaiement({
    super.key,
    required this.reference,
    required this.montant,
    required this.moyen,
  });
  final String reference;
  final int montant;
  final String moyen;

  @override
  State<PageVerificationPaiement> createState() =>
      _PageVerificationPaiementState();
}

class _PageVerificationPaiementState extends State<PageVerificationPaiement> {
  var _confirme = false;
  var _refuse = false;
  var _actualisation = false;
  var _recuEnCours = false;

  /// Reçu immédiat, lot 9, dès la confirmation serveur.
  Future<void> _telechargerRecu() async {
    if (_recuEnCours) return;
    setState(() => _recuEnCours = true);
    try {
      final octets = await api.downloadFacture(widget.reference);
      await downloadBytesFile(
        'recu-${widget.reference}.pdf',
        octets,
        'application/pdf',
      );
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(messageErreurHumain(e))),
        );
      }
    } finally {
      if (mounted) setState(() => _recuEnCours = false);
    }
  }

  Future<void> _actualiser() async {
    if (_actualisation) return;
    setState(() => _actualisation = true);
    try {
      try {
        // T16 : vérifie chez le prestataire quand la demande
        // est en attente, avant de relire les paiements.
        await api.fetchEtatPaiement(widget.reference);
      } catch (_) {
        // La vérification attendra : la lecture ci-dessous
        // montre l'état actuel.
      }
      final paiements = await api.fetchMyPayments();
      final trouve = paiements.any((p) =>
          (p['reference'] ?? '').toString() == widget.reference &&
          (p['statut'] ?? '').toString() == 'confirme');
      final refuse = paiements.any((p) =>
          (p['reference'] ?? '').toString() == widget.reference &&
          (p['statut'] ?? '').toString() == 'refuse');
      if (mounted) {
        setState(() {
          _confirme = trouve;
          _refuse = refuse && !trouve;
        });
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
              content: Text(
                  tr('Vérification impossible pour le moment. Réessaie plus tard.'))),
        );
      }
    } finally {
      if (mounted) setState(() => _actualisation = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        title: Text(tr(gardeIosPaiementsActive ? 'Vérifier ma demande' : 'Vérifier mon paiement')),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(tr(gardeIosPaiementsActive
                          ? 'Demande liée à votre compte'
                          : 'Création de carte de membre (paiement unique)'),
                      style:
                          TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                  const SizedBox(height: 8),
                  Text('${tr('Référence :')} ${widget.reference}',
                      style: const TextStyle(
                          fontSize: 17, fontWeight: FontWeight.w700)),
                  if (!gardeIosPaiementsActive) ...[
                    const SizedBox(height: 4),
                    Text('Montant : ${fcfa(widget.montant)}'),
                    const SizedBox(height: 4),
                    Text('Moyen : ${widget.moyen}'),
                  ],
                  const SizedBox(height: 8),
                  Text(
                    _confirme
                        ? tr('Paiement confirmé. Votre reçu est disponible tout de suite.')
                        : _refuse
                            ? tr('Paiement non confirmé.')
                            : tr('En attente de confirmation.'),
                    style: TextStyle(
                        color: _confirme
                            ? const Color(0xFF2E7D32)
                            : _refuse
                                ? const Color(0xFFB3261E)
                                : PaletteNouvelle.orFonce,
                        fontWeight: FontWeight.w700),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          if (_refuse)
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: Text(
                  tr('Ce paiement n’a pas été confirmé par le prestataire. Aucun montant n’a été encaissé pour cette demande. Revenez en arrière et recommencez, sans doublon.'),
                ),
              ),
            )
          else if (!_confirme)
            Card(
              child: Padding(
                padding: EdgeInsets.all(16),
                child: Text(
                    tr('Ce paiement n’est pas encore confirmé. Un lien ou une capture seul ne suffit jamais à le marquer comme payé. La structure le vérifie après contrôle de son compte, puis le valide. Communiquez-lui cette référence. Aucun reçu téléchargeable avant confirmation.')),
              ),
            ),
          if (_confirme) ...[
            const SizedBox(height: 12),
            SizedBox(
              width: double.infinity,
              height: 52,
              child: OutlinedButton.icon(
                onPressed: _recuEnCours ? null : _telechargerRecu,
                icon: const Icon(Icons.receipt_outlined),
                label: Text(tr('Télécharger mon reçu')),
              ),
            ),
          ],
          const SizedBox(height: 12),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton(
              style: FilledButton.styleFrom(
                  backgroundColor: PaletteNouvelle.bleuNuit),
              onPressed: _actualisation
                  ? null
                  : _confirme || _refuse
                      ? () => Navigator.of(context).pop()
                      : _actualiser,
              child: Text(_actualisation
                  ? tr('Vérification…')
                  : _confirme
                      ? tr('Continuer')
                      : _refuse
                          ? tr('Recommencer le paiement')
                          : tr('Actualiser')),
            ),
          ),
        ],
      ),
    );
  }
}
