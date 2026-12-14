// Garde iOS paiements, modèle Apple, 14 déc. 2026.
// Application iOS native seulement : aucun achat, aucun
// prix, aucun bouton de paiement ou de déblocage pour les
// livres payants, la cotisation, le don, le camp et la
// carte. L'accès déjà reconnu par le compte reste affiché,
// le rappel reste doux et rien n'est bloqué. Le web, même
// Safari sur iPhone, et Android gardent les paiements.
// Aucun texte ne renvoie vers un autre canal de paiement.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

import '../i18n.dart';
import 'palette.dart';

/// Vrai seulement dans l'application iOS native.
/// Hors web et plateforme iOS. Sur le web, kIsWeb vaut
/// vrai même sous Safari iPhone, la garde reste inactive.
/// Paramètres injectables pour les tests.
bool paiementsMasquesIos({
  bool estWeb = kIsWeb,
  TargetPlatform? plateforme,
}) {
  if (estWeb) return false;
  return (plateforme ?? defaultTargetPlatform) == TargetPlatform.iOS;
}

/// Garde active sur l'appareil courant.
bool get gardeIosPaiementsActive => paiementsMasquesIos();

/// Rappel doux commun, sans prix et sans renvoi ailleurs.
const texteAccesCompteIos =
    'Votre accès lié à votre compte reste reconnu ici. Rien n’est bloqué.';

/// Carte de rappel doux, accès reconnu, aucun blocage.
class RappelAccesCompteIos extends StatelessWidget {
  const RappelAccesCompteIos({super.key, this.texte = texteAccesCompteIos});
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      key: const ValueKey('rappelAccesCompteIos'),
      color: CouleursTheme.fondDoux(context),
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Text(
          tr(texte),
          style: TextStyle(color: CouleursTheme.encre(context), height: 1.4),
        ),
      ),
    );
  }
}
