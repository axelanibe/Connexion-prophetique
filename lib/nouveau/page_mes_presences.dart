// Vue membre Mes présences, 28 nov. 2026. Lecture seule :
// mes présences aux activités, cultes et camps, avec le nom
// et la date de l'activité, la méthode et le statut. Aucune
// écriture ici.
import 'package:flutter/material.dart';

import '../api.dart';
import 'grille.dart';
import 'modeles_profil.dart';
import 'palette.dart';
import 'icone_media.dart';
import 'roles_acces.dart';
import '../i18n.dart';

/// Une présence du membre, ligne de GET /moi/presences.
class PresenceMembre {
  const PresenceMembre({
    required this.activiteId,
    required this.statut,
    required this.methode,
    this.scanneLe,
    this.activiteNom,
    this.activiteDate,
    this.activiteType,
  });

  factory PresenceMembre.depuisJson(Map<String, dynamic> j) =>
      PresenceMembre(
        activiteId: (j['activite_id'] ?? '').toString(),
        statut: (j['statut'] ?? '').toString(),
        methode: (j['methode'] ?? '').toString(),
        scanneLe: j['scanne_le'] == null
            ? null
            : DateTime.tryParse(j['scanne_le'].toString()),
        activiteNom: (j['activite_nom'] as String?)?.isEmpty == true
            ? null
            : j['activite_nom'] as String?,
        activiteDate: j['activite_date'] == null
            ? null
            : DateTime.tryParse(j['activite_date'].toString()),
        activiteType: (j['activite_type'] as String?)?.isEmpty == true
            ? null
            : j['activite_type'] as String?,
      );

  final String activiteId;
  final String statut;
  final String methode;
  final DateTime? scanneLe;
  final String? activiteNom;
  final DateTime? activiteDate;
  final String? activiteType;

  String get libelleStatut =>
      statut == 'annule' ? tr('Annulée') : tr('Présent');

  String get libelleMethode {
    switch (methode) {
      case 'scan':
        return tr('Scan');
      case 'manuel':
        return tr('Saisie');
      case 'confirmation':
        return tr('Confirmation');
      default:
        return methode;
    }
  }
}

class PageMesPresences extends StatefulWidget {
  const PageMesPresences({super.key, this.role, this.onScanner});
  final RoleCompte? role;
  final VoidCallback? onScanner;

  @override
  State<PageMesPresences> createState() => _PageMesPresencesState();
}

class _PageMesPresencesState extends State<PageMesPresences> {
  var _charge = false;
  var _erreur = false;
  List<PresenceMembre> _presences = [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    try {
      final lignes = await api.fetchMesPresences();
      if (!mounted) return;
      setState(() {
        _presences = [for (final l in lignes) PresenceMembre.depuisJson(l)];
        _charge = true;
      });
    } catch (_) {
      if (mounted) {
        setState(() {
          _charge = true;
          _erreur = true;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Text(
          tr('Mes présences'),
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          tr('Mes présences aux activités, cultes et camps.'),
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        if ((widget.role ?? RoleCompte.membre).estAccueil &&
            widget.onScanner != null) ...[
          const SizedBox(height: Grille.section),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton.icon(
              key: const ValueKey('scannerCartePresences'),
              onPressed: widget.onScanner,
              style: FilledButton.styleFrom(
                backgroundColor: PaletteNouvelle.or,
                foregroundColor: PaletteNouvelle.bleuNuit,
              ),
              icon: const IconeScanAccueil(taille: 24, couleur: PaletteNouvelle.bleuNuit),
              label: Text(tr('Scanner une carte')),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            tr('Présences par carte, même sans connexion'),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
        ],
        const SizedBox(height: Grille.section),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_presences.isEmpty)
          _Vide(tr('Aucune présence.'))
        else
          for (final p in _presences)
            Card(
              color: CouleursTheme.carte(context),
              margin: const EdgeInsets.only(bottom: Grille.tuile),
              child: ListTile(
                title: Text(p.activiteNom ?? tr('Activité')),
                subtitle: Text(
                  [
                    if (p.activiteDate != null)
                      afficherDate(p.activiteDate!)
                    else if (p.scanneLe != null)
                      afficherDate(p.scanneLe!),
                    p.libelleStatut,
                    p.libelleMethode,
                  ].join(' · '),
                ),
                trailing: Icon(
                  p.statut == 'annule'
                      ? Icons.close_outlined
                      : Icons.check_outlined,
                  color: p.statut == 'annule'
                      ? CouleursTheme.doux(context)
                      : CouleursTheme.encre(context),
                ),
              ),
            ),
      ],
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Text(
        texte,
        textAlign: TextAlign.center,
        style: TextStyle(color: CouleursTheme.doux(context)),
      ),
    );
  }
}

class _Erreur extends StatelessWidget {
  const _Erreur({required this.reessayer});
  final VoidCallback reessayer;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(24),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            tr('Les présences ne peuvent pas être chargées pour le moment.'),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 12),
          FilledButton(
            onPressed: reessayer,
            child: Text(tr('Réessayer')),
          ),
        ],
      ),
    );
  }
}
