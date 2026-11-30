// Salutation et pied de page partagés des deux accueils,
// accueil réorganisé, 29 nov. 2026.
import 'package:flutter/material.dart';

import '../app_models.dart';
import '../bug_reports.dart';
import 'modeles_profil.dart';
import 'palette.dart';

/// Prénom usuel d'un nom complet, ordre civil ivoirien :
/// le nom de famille d'abord, les prénoms ensuite, le
/// prénom usuel est le dernier mot. Casse normalisée.
String prenomUsuel(String nomComplet) {
  final mots = nomComplet
      .split(RegExp(r'\s+'))
      .where((mot) => mot.isNotEmpty)
      .toList();
  if (mots.isEmpty) return '';
  final brut = mots.last.toLowerCase();
  return brut[0].toUpperCase() + brut.substring(1);
}

/// Salutation de l'accueil : « Bonjour, Axel », puis
/// établissement · fonction, ou Membre. Rien quand le
/// profil est vide.
class SalutationAccueil extends StatelessWidget {
  const SalutationAccueil({super.key, required this.membre});
  final Member? membre;

  @override
  Widget build(BuildContext context) {
    final m = membre;
    if (m == null) return const SizedBox.shrink();
    final prenom = prenomUsuel(m.name);
    if (prenom.isEmpty) return const SizedBox.shrink();
    final fonction = m.fonction.trim();
    final sousTitre = fonction.isEmpty || fonction == 'Aucun'
        ? 'Membre'
        : '${etablissementCarte(m)} · $fonction';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Bonjour, $prenom',
          style: const TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w800,
            color: PaletteNouvelle.bleuNuit,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          sousTitre,
          style: const TextStyle(fontSize: 13, color: Colors.black54),
        ),
      ],
    );
  }
}

/// Pied de page des accueils : version de l'application,
/// partie avant le « + » de kAppVersion.
class PiedPageAccueil extends StatelessWidget {
  const PiedPageAccueil({super.key});

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Text(
        'Version ${kAppVersion.split('+').first}',
        style: const TextStyle(fontSize: 12, color: Colors.black54),
      ),
    );
  }
}
