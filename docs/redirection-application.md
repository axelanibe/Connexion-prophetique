# Redirection site vers application

Lot du 12 décembre 2026, maquette validée par Axel.

## Fait dans le code

- Web mobile, bannière douce Ouvrir dans l'application, destination gardée, camp, direct, Média, carte, verset.
- Bouton doré Ouvrir l'app dans l'en-tête, masqué à 320 px où la bannière suffit.
- Rester sur le site mémorisé sur l'appareil, bannière fermée, bouton d'en-tête gardé.
- Ordinateur libre, aucune redirection forcée.
- Android, intention vers le paquet réel ci.connexionprophetique.app, repli Play Store si application absente.
- iOS, lien universel https du domaine. Aucun identifiant App Store inventé, application iOS pas encore publiée.
- Android App Links déclarés dans AndroidManifest, autoVerify, hôtes connexionprophetique.com et www, chemins camp, camps, direct, media, carte, verify, verset, bible.
- iOS Universal Links déclarés dans Runner.entitlements, applinks des deux hôtes.
- Application ouverte depuis un lien, destination demandée ouverte, identifiant de camp gardé.

## À renseigner avant activation complète

Valeurs réelles seulement, rien inventé. Tant qu'elles manquent, aucun fichier d'association n'est servi sur le domaine, un gabarit servi casserait la vérification.

### Android, assetlinks.json

Empreinte SHA-256 du certificat de signature, Play Console, Intégrité de l'application, ou apksigner sur l'AAB signée. Fichier à servir en https://connexionprophetique.com/.well-known/assetlinks.json et sur www, type application/json, sans redirection.

```json
[{
  "relation": ["delegate_permission/common.handle_all_urls"],
  "target": {
    "namespace": "android_app",
    "package_name": "ci.connexionprophetique.app",
    "sha256_cert_fingerprints": ["EMPREINTE_SHA256_REELLE"]
  }
}]
```

### iOS, apple-app-site-association

Identifiant d'équipe Apple, compte développeur de la structure, inscription en attente au 12 décembre 2026. Fichier à servir en https://connexionprophetique.com/.well-known/apple-app-site-association, sans extension, type application/json.

```json
{
  "applinks": {
    "details": [{
      "appIDs": ["IDENTIFIANT_EQUIPE.ci.connexionprophetique.app"],
      "components": [
        {"/": "/camp/*"}, {"/": "/camps/*"}, {"/": "/direct"},
        {"/": "/media*"}, {"/": "/carte"}, {"/": "/verify/*"},
        {"/": "/verset"}, {"/": "/bible"}
      ]
    }]
  }
}
```

### App Store

Identifiant numérique de la fiche App Store, quand elle existera. Il servira au repli iOS application absente et à la bannière intelligente Safari. Aucun identifiant deviné.

## Vérification téléphone restante

- Android application installée, lien camp ouvert depuis le navigateur, camp affiché.
- Android sans application, bannière vers Play Store, destination gardée après installation à confirmer.
- iOS après publication et association, lien direct ouvert dans l'application.
- Rester sur le site, bannière absente à la visite suivante, bouton d'en-tête présent.
