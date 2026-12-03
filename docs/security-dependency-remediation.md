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

## Détail des avis de sécurité observés dans la CI

L'audit npm du 3 décembre 2026 rapporte les plages suivantes (les plages sont celles des avis npm, pas une affirmation sur l'exploitabilité effective dans chaque configuration) :

| Paquet | Version verrouillée | Plage signalée | Sévérité | Correction proposée |
|---|---:|---|---|---:|
| `@fastify/jwt` | 9.1.0 | `<=9.1.0` | Critique | 10.2.9 |
| `fast-jwt` (transitif) | 6.3.3 ou version incluse dans le lockfile | `<=6.3.3` | Critique | Mise à niveau via `@fastify/jwt` |
| `file-type` | 20.5.0 | `13.0.0 - 21.3.1` | Modérée | 22.3.0 |
| `nodemailer` | 7.0.13 | `<=10.1.3` | Élevée | 10.6.3 |
| `zod` | 3.25.76 | `<4.6.6` | Élevée | 4.6.7 |

Avis GHSA relevés :

- `fast-jwt` : GHSA-hm7r-c7qw-ghp6, GHSA-mvf2-f6gm-w987, GHSA-rp9m-7r4c-75qg, GHSA-cjw9-ghj4-fwxf, GHSA-3j8v-cgw4-2g6q, GHSA-gmvf-9v4p-v8jc, GHSA-x937-hj6v-793p, GHSA-8wpc-h4q6-8fxv, GHSA-687g-22h4-j4w4, GHSA-5hjw-83fp-phq9.
- `file-type` : GHSA-5v7r-6r5c-r473, GHSA-j47w-4g3g-c36v.
- `nodemailer` : GHSA-c7w3-x93f-qmm8, GHSA-vvjj-xcjg-gr5g, GHSA-268h-hp4c-crq3, GHSA-wqvq-jvpq-h66f, GHSA-p6gq-j5cr-w38f, GHSA-8m3c-c648-2xjj, GHSA-wmmp-3585-3rmp, GHSA-2x7j-588g-ccc2, GHSA-cc9r-2j5m-2m83, GHSA-6vj9-mwq6-2f5v, GHSA-8vvx-rff5-p5rq, GHSA-v53p-9fqp-m79j, GHSA-r7g4-qg5f-qqm2, GHSA-39m8-27wv-hr27, GHSA-8c8m-p3m8-cjg8, GHSA-m943-m63m-w62w, GHSA-85x2-q946-cp5h, GHSA-4ffr-jq9g-5ffx, GHSA-g73g-hqqh-jr95, GHSA-4g23-2xm8-66gc.
- `zod` : GHSA-mrhx-c7xc-m3w5.

Les titres et plages précises sont conservés dans le journal de la tâche GitHub Actions `47043063987`. Le détail doit être régénéré par CI à chaque changement de lockfile, car les avis et versions corrigées peuvent évoluer.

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
