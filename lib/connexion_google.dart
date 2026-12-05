// Connexion Google, 5 déc. 2026 : le membre se connecte avec
// son compte Google, web et mobile, sans mot de passe.
//
// Le jeton d'identité Google est envoyé au serveur, qui le
// fait vérifier par Google avant de délivrer ses propres
// jetons. L'application ne fait jamais confiance au jeton
// elle-même, et ne stocke jamais le jeton Google.
//
// Règle décidée par Axel, sans fusion automatique : un compte
// Google dont l'e-mail correspond à un membre existant ne
// fusionne jamais silencieusement. Le serveur répond 409,
// et le membre choisit : lier avec le mot de passe de son
// compte existant, ou créer un compte séparé avec un autre
// e-mail. Sans membre existant, un compte séparé est créé.
//
// Sur le web, l'identifiant client OAuth est celui déjà
// saisi pour la sauvegarde Drive (SauvegardeDrive.clientIdWeb),
// aucun nouvel identifiant en dur. Sur téléphone, le client
// OAuth se crée dans Google Cloud Console avec le paquet
// ci.connexionprophetique.app et l'empreinte SHA-1 de la clé
// de signature de l'APK, sans rien saisir dans le code.
// Tant que l'identifiant web n'est pas saisi, la connexion
// Google affiche « À configurer » et rien ne casse.
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:google_sign_in/google_sign_in.dart';

import 'i18n.dart';
import 'magnetophone_drive.dart';

/// Compte Google choisi par le membre : e-mail vérifié par
/// Google, jeton d'identité à faire vérifier par le serveur,
/// nom affiché tel que Google le donne.
class CompteGoogle {
  const CompteGoogle({
    required this.email,
    required this.idToken,
    required this.nom,
  });
  final String email;
  final String idToken;
  final String nom;
}

/// Issue d'une réponse réussie de POST /auth/google.
enum IssueConnexionGoogle {
  /// Jetons reçus, le membre est connecté.
  connecte,
  /// Second pas 2FA à saisir, sans jeton pour l'instant.
  doubleAuthentification,
  /// Mot de passe temporaire à changer avant tout usage.
  motDePasseTemporaire,
  /// Suppression demandée, annulable seulement.
  suppressionDemandee,
}

/// Lit l'issue d'une réponse réussie de POST /auth/google,
///
/// sans jamais deviner : un champ absent vaut l'issue
/// connectée, comme après login().
IssueConnexionGoogle interpreterReponseGoogle(Map<String, dynamic> data) {
  if (data['double_authentification_requise'] == true) {
    return IssueConnexionGoogle.doubleAuthentification;
  }
  if (data['mot_de_passe_temporaire'] == true) {
    return IssueConnexionGoogle.motDePasseTemporaire;
  }
  if (data['suppression_demandee'] == true) {
    return IssueConnexionGoogle.suppressionDemandee;
  }
  return IssueConnexionGoogle.connecte;
}

class ConnexionGoogle {
  final GoogleSignIn _connexion = GoogleSignIn(
    scopes: const ['email'],
    clientId: SauvegardeDrive.clientIdWeb.isEmpty
        ? null
        : SauvegardeDrive.clientIdWeb,
  );

  /// Vrai quand la connexion Google peut être proposée : sur
  /// téléphone, le client OAuth se crée côté console sans rien
  /// saisir ici ; sur le web, il faut l'identifiant ci-dessus.
  bool get configuree => !kIsWeb || SauvegardeDrive.clientIdWeb.isNotEmpty;

  /// Ouvre le choix de compte Google, renvoie le compte choisi,
  /// null quand le membre annule. Lève une exception quand le
  /// jeton d'identité est absent.
  Future<CompteGoogle?> seConnecter() async {
    final compte = await _connexion.signIn();
    if (compte == null) return null;
    final auth = await compte.authentication;
    final jeton = auth.idToken;
    if (jeton == null || jeton.isEmpty) {
      await _connexion.signOut();
      throw StateError('Jeton Google manquant.');
    }
    return CompteGoogle(
      email: compte.email,
      idToken: jeton,
      nom: compte.displayName ?? '',
    );
  }

  /// Dissocie le compte Google de l'appareil.
  Future<void> seDeconnecter() async {
    try {
      await _connexion.signOut();
    } catch (_) {
      // Déjà dissocié : rien à faire.
    }
  }
}

/// Bouton « Se connecter avec Google », blanc à bordure, G
/// bleu nuit en pastille, même hauteur que le bouton principal.
class BoutonConnexionGoogle extends StatelessWidget {
  const BoutonConnexionGoogle({super.key, required this.enCours, this.onPressed});
  final bool enCours;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 56,
      width: double.infinity,
      child: OutlinedButton(
        key: const ValueKey('boutonGoogle'),
        style: OutlinedButton.styleFrom(
          side: const BorderSide(color: Color(0xFF0B1F3A), width: 1.5),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
        ),
        onPressed: enCours ? null : onPressed,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Container(
              width: 28,
              height: 28,
              decoration: const BoxDecoration(
                shape: BoxShape.circle,
                color: Color(0xFF0B1F3A),
              ),
              alignment: Alignment.center,
              child: const Text(
                'G',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 17,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            const SizedBox(width: 10),
            Text(
              enCours ? tr('En cours…') : tr('Se connecter avec Google'),
              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
            ),
          ],
        ),
      ),
    );
  }
}
