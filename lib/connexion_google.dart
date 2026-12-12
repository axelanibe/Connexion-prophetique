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
// Refonte 12 déc. 2026, maquette validée : le client web
// public ci-dessous sert de serverClientId sur téléphone,
// pour que Google émette l'identité pour la structure et
// non pour une autre application. Sur le web, il sert
// d'identifiant client. Ce n'est pas un secret.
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

/// Client web public de la structure, 12 déc. 2026.
const String kGoogleServerClientId =
    '699524469293-mvch5r5s9vbqda7uqgtsgedpijeirag7.apps.googleusercontent.com';

class ConnexionGoogle {
  final GoogleSignIn _connexion = GoogleSignIn(
    scopes: const ['email'],
    clientId: SauvegardeDrive.clientIdWeb.isEmpty
        ? kGoogleServerClientId
        : SauvegardeDrive.clientIdWeb,
    serverClientId: kGoogleServerClientId,
  );

  /// Toujours proposée : l'identifiant web public est connu.
  bool get configuree => true;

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
      throw StateError(tr('Google n’a pas pu confirmer votre compte. Réessayez, ou continuez par e-mail.'));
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

/// Bouton « Continuer avec Google », premier bouton de
/// l'écran Bienvenue, maquette du 12 déc. 2026. Clair :
/// blanc pur, bordure et texte bleu nuit, G or foncé.
/// Sombre : surface bleu nuit, texte blanc, G or. L'or
/// reste sous les 10 pour cent, règle 60-30-10.
class BoutonConnexionGoogle extends StatelessWidget {
  const BoutonConnexionGoogle({super.key, required this.enCours, this.onPressed});
  final bool enCours;
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    final sombre = Theme.of(context).brightness == Brightness.dark;
    final encre = sombre ? Colors.white : const Color(0xFF0B152B);
    return SizedBox(
      height: 56,
      width: double.infinity,
      child: OutlinedButton(
        key: const ValueKey('boutonGoogle'),
        style: OutlinedButton.styleFrom(
          backgroundColor:
              sombre ? const Color(0xFF122335) : Colors.white,
          foregroundColor: encre,
          side: BorderSide(
              color: sombre ? const Color(0xFFD4A72C) : encre,
              width: 1.5),
          shape:
              RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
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
                color: Color(0xFF0B152B),
              ),
              alignment: Alignment.center,
              child: const Text(
                'G',
                style: TextStyle(
                  color: Color(0xFFD4A72C),
                  fontSize: 17,
                  fontWeight: FontWeight.w800,
                ),
              ),
            ),
            const SizedBox(width: 10),
            Flexible(
              child: Text(
                enCours ? tr('En cours…') : tr('Continuer avec Google'),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style:
                    const TextStyle(fontSize: 16, fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
