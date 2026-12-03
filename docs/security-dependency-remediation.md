# Audit et plan de remédiation des dépendances Node.js

Date de l'audit : 3 décembre 2026
Périmètre : `server-production`, branche `feature/jeux-competitions-foundation`.

## État observé

L'audit npm exécuté par la CI sur le lockfile courant signale 5 vulnérabilités :
- 2 critiques : `@fastify/jwt` (dépendance directe) et `fast-jwt` (dépendance transitive).
- 2 élevées : `nodemailer` et `zod` (dépendances directes).
- 1 modérée : `file-type` (dépendance directe).

Les versions correctives proposées par npm sont des changements majeurs :
- `@fastify/jwt` : 10.2.9 (actuellement plage majeure 9, verrouillée en 9.1.0).
- `file-type` : 22.3.0 (actuellement plage majeure 20, verrouillée en 20.5.0).
- `nodemailer` : 10.6.3 (actuellement majeure 7, verrouillée en 7.0.13).
- `zod` : 4.6.7 (actuellement majeure 3, verrouillée en 3.25.76).

Aucun correctif automatique avec changement majeur n'a été appliqué. Le lockfile n'a pas été modifié artificiellement : il doit être régénéré par npm avec les versions réelles et leurs intégrités/transitives, puis testé.

## Compatibilité à vérifier

| Paquet | Utilisation observée | Vérifications avant adoption |
|---|---|---|
| `@fastify/jwt` | Enregistrement Fastify, `req.jwtVerify()`, `app.jwt.sign()`, HS256 | Compatibilité Fastify 5, validation des options JWT, login/refresh, expiration, révocation, rôles et permissions |
| `file-type` | `fileTypeFromBuffer()` pour les pièces jointes et médias | Exécution Node prise en charge, signatures MIME, uploads image/audio/vidéo/PDF, refus des fichiers falsifiés |
| `nodemailer` | `createTransport()`, `sendMail()` pour les courriels | SMTP, TLS, pièces jointes, HTML/texte, gestion des erreurs et délivrabilité |
| `zod` | Validation de requêtes via `z.object()`, `.string()`, `.enum()`, `.array()`, `.coerce()`, `.refine()`, `.transform()`, `.parse()` | Compatibilité des schémas, inférence/types, messages d'erreur, valeurs optionnelles/nullables, coercition et validation de toutes les routes |

## Séquence de remédiation requise

1. Créer une branche dédiée aux mises à niveau de sécurité ; ne pas mélanger cette opération au code fonctionnel des compétitions.
2. Régénérer `package-lock.json` avec npm, sans éditer manuellement les versions, résolutions ou intégrités.
3. Mettre à niveau un paquet majeur à la fois et conserver un commit distinct par paquet.
4. Pour chaque paquet : exécuter les tests ciblés, la suite API complète, les tests d'upload/e-mail/authentification et les tests d'intégration.
5. Exécuter `npm audit` après chaque étape et vérifier que le nombre de vulnérabilités diminue sans nouvelle vulnérabilité.
6. Effectuer un essai de démarrage et de parcours sur une préproduction restaurée/anonymisée avant de fusionner.

## Critères de clôture

- Zéro vulnérabilité critique ou élevée dans l'audit de production, ou exception documentée et approuvée avec justification et mesure compensatoire.
- Lockfile reproductible par `npm ci`.
- Tests API et régression complets verts.
- Authentification, paiements, pièces jointes et e-mails vérifiés en préproduction.
- Aucun changement de dépendance majeur directement sur `main` sans validation.

## Limites de l'environnement actuel

La CI disponible peut tester les dépendances de la branche et les migrations sur une base PostgreSQL isolée. Elle ne fournit pas ici de snapshot de préproduction, de secrets SMTP/paiement ni de données de test représentatives. Les essais correspondants doivent être exécutés dans l'environnement de préproduction autorisé.
