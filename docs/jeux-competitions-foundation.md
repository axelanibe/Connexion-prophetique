# Jeux & Compétitions — fondation API (lot 1)

Cette tranche branche les premières fonctions de gestion du module dans l'API Fastify existante. Elle est isolée dans une branche de travail et une pull request brouillon ; elle n'a pas été fusionnée ni déployée.

Le lot 1 couvre la fondation seule : saisons, compétitions, inscriptions, délégations et homologation. Le lot 4 ajoute les classements nationaux : palmarès par discipline à partir des compétitions terminées et homologuées. Le quiz, le football et les qualifications vivent dans des PR suivantes.

## Fichiers ajoutés ou modifiés

- `server-production/migrations/20261202_jeux_competitions.sql` : migration PostgreSQL additive de la fondation.
- `server-production/migrations/20261203_competitions_delegations.sql` : migration de référence pour le référentiel hiérarchique des délégations.
- `server-production/migrations/20261205_competitions_phases_saison.sql` : migration de la phase annuelle des saisons.
- `server-production/server.js` : migration de démarrage idempotente des tables de la fondation et des délégations ; le serveur ne lit pas automatiquement les fichiers SQL du dossier `migrations`.
- `server-production/src/competitions.js` : règles métier pures, validations de compétition et contrôle de hiérarchie des délégations.
- `server-production/src/routes_competitions.js` : point d'entrée des routes de la fondation.
- `server-production/src/routes_competitions_core.js` : API des saisons, compétitions, inscriptions, délégations, homologation et palmarès national.
- `server-production/src/competition_route_helpers.js` : contexte commun, garde-fous d'archivage et contrôle du périmètre.
- `server-production/src/classements_nationaux.js` : calcul du meilleur résultat individuel en quiz et gestion des ex æquo.
- `server-production/tests/classements_nationaux.test.js` : tests du palmarès quiz.
- `server-production/tests/competitions.test.js` : tests unitaires.
- `server-production/tests/competitions_routes.integration.test.js` : tests d'intégration des routes de la fondation.
- `server-production/tests/competitions_routes_security.test.js` : contrôles statiques de sécurité des routes.
- `server-production/tests/competitions_migrations.integration.test.js` : application et rejeu des migrations.
- `lib/api.dart` : méthodes client pour les saisons, compétitions, inscriptions, délégations, homologation et palmarès nationaux.
- `lib/nouveau/page_competitions.dart` : écran membre, consultation, filtres, inscription, création, accès au palmarès national et interface d'administration des délégations.
- `lib/nouveau/page_detail_competition.dart` : détail d'une compétition, inscriptions, circuit de soumission/décision d'homologation et indication du palmarès national.
- `lib/nouveau/page_classements_nationaux.dart` : affichage mobile des classements officiels séparés par discipline.
- `lib/nouveau/destinations.dart`, `page_plus.dart`, `coquille.dart`, `racine.dart` : intégration de l'entrée dans la navigation « Plus ».
- `docs/jeux-competitions-foundation.md` : cette documentation.

## Routes

| Méthode | Route | Accès |
|---|---|---|
| GET | `/competitions/saisons` | Utilisateur authentifié |
| POST | `/competitions/saisons` | Administrateur général |
| PATCH | `/competitions/saisons/:id/statut` | Administrateur général |
| PATCH | `/competitions/saisons/:id/phase` | Administrateur général |
| GET | `/competitions` | Utilisateur authentifié |
| GET | `/competitions/:id` | Utilisateur authentifié |
| POST | `/competitions` | Responsable nommé dans le périmètre |
| POST | `/competitions/:id/inscriptions` | Membre authentifié |
| GET | `/competitions/:id/inscriptions` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/statut` | Responsable nommé dans le périmètre |
| POST | `/competitions/:id/soumettre-homologation` | Responsable nommé dans le périmètre |
| POST | `/admin/competitions/:id/homologation` | Administrateur général |
| GET | `/classements-nationaux` | Utilisateur authentifié ; filtre facultatif par saison et discipline |
| GET | `/competitions/evenements/:id/synthese` | Utilisateur authentifié, nomination de lecture sur l'événement |
| GET | `/delegations` | Utilisateur authentifié |
| POST | `/admin/delegations` | Administrateur général |
| POST | `/admin/delegations/:id/membres` | Administrateur général |
| POST | `/admin/delegations/:id/responsables` | Administrateur général |
| POST | `/delegations/:id/competitions` | Responsable actif de la délégation |

## Périmètres et permissions

La fonction `responsable_competitions` est ajoutée au catalogue serveur avec les permissions :
- `competitions.lire`
- `competitions.creer`
- `competitions.modifier`
- `competitions.inscrire`

Cette fonction doit être attribuée par une nomination existante, à portée structure, établissement ou activité. Les gardes réutilisent le système de nominations ; elles n'accordent pas de pouvoir au-delà de la portée attribuée. L'homologation nationale et la publication du classement restent réservées à l'administration générale.

Les établissements ne sont pas assimilés automatiquement à des délégations nationales. Un référentiel séparé est créé avec les niveaux national > régional > local. Les parents doivent respecter strictement cette hiérarchie. Un membre ne peut avoir qu'un rattachement actif à la fois ; les anciennes affectations sont conservées dans l'historique. Les nominations de responsables sont spécifiques à une délégation et deviennent inopérantes dès que le membre n'y est plus rattaché.

## Modèle initial

- `competition_saisons` : saisons nationales / annuelles, avec phase de progression.
- `competitions` : épreuves locales ou nationales, discipline et portée.
- `competition_inscriptions` : inscriptions individuelles.
- `competition_homologations` : historique des décisions.
- `competition_journal` : traçabilité des actions.

Disciplines initiales : `quiz_biblique`, `football`, `autre`. La discipline est une donnée de l'épreuve ; les épreuves propres au quiz et au football arrivent dans les tranches suivantes.

## Règle de classement national

Une compétition n'alimente le classement national que si :
1. son statut est `terminee` ;
2. son homologation est `homologuee` ;
3. le drapeau `compte_classement_national` est activé.

La contrainte SQL interdit d'activer ce drapeau avant la fin et l'homologation. Les décisions sont historisées séparément.

## Palmarès national par discipline

La route `GET /classements-nationaux` renvoie des ensembles indépendants par discipline. Ce lot sert le quiz biblique : résultats individuels par compétition homologuée. L'ensemble `football` reste vide jusqu'au lot football, qui apportera le classement des équipes par compétition homologuée.

Les filtres facultatifs sont `saison_id`, `discipline` (`quiz_biblique` ou `football`), `delegation_id` et `evenement_id` (Camp National uniquement). Seules les compétitions terminées, homologuées et activées pour le classement national sont retenues.

Il n'existe volontairement aucun score global combinant quiz et football. Les résultats sont présentés par discipline et par épreuve : aucune pondération interdisciplinaire n'a été inventée.

Les classements de quiz retiennent le meilleur résultat soumis de chaque participant ; les égalités de score partagent le même rang.

## Limites restantes

- Le palmarès national est organisé par compétition et par discipline ; aucun classement agrégé entre plusieurs compétitions de délégations n'est calculé.
- L'écran de détail permet au responsable de démarrer/clôturer son épreuve et de soumettre le dossier terminé ; l'administrateur général peut homologuer ou refuser avec motif.
- Le cycle annuel est modélisé en quatre phases administrables : préparation, compétitions des délégations, qualifications nationales et finales du Camp National. La phase décrit l'avancement de la saison ; elle ne qualifie aucun participant à elle seule.
- Le Camp National est la finale annuelle du parcours. Les critères de qualification, les quotas par délégation, les éventuels repêchages et les règles de départage restent à formaliser avant toute sélection automatique. Les compétitions homologuées sont la seule source autorisée pour les résultats officiels, mais aucun barème de points ni cumul interdisciplinaire n'est activé sans règle approuvée.
- Le référentiel des délégations est distinct des établissements ; aucun établissement n'est converti automatiquement en délégation.

## Rattachement des finales au Camp National

- Le Camp National reste un événement géré par le module Événements : ses inscriptions, paiements, badges, programme et présences ne sont pas dupliqués dans Jeux & Compétitions.
- Une épreuve organisée pendant le Camp peut être rattachée à l'événement existant par `competitions.portee = 'activite'` et `competitions.evenement_id`. Le lien réutilise l'identifiant de l'événement Camp déjà enregistré.
- Chaque discipline finale reste une compétition distincte (par exemple quiz biblique ou football) et conserve ses propres inscriptions sportives, son homologation et son palmarès. L'inscription au Camp ne vaut pas inscription automatique à une épreuve.
- La phase `finales_camp_national` décrit le calendrier annuel ; elle ne crée pas les épreuves, ne modifie pas les inscriptions au Camp et ne change aucun résultat homologué.
- L'archive de saison conserve les liens vers l'événement Camp et les résultats. Aucune donnée d'inscription, de paiement ou de présence du Camp n'est supprimée ni copiée.

## Archives des saisons

- L'administration générale peut archiver une saison depuis l'écran Jeux & Compétitions.
- L'action utilise la route existante `PATCH /competitions/saisons/:id/statut` avec le statut `archivee` ; elle ne supprime aucune compétition, inscription, homologation ni trace d'audit.
- Les compétitions terminées restent consultables en sélectionnant leur saison dans le filtre de l'écran. Les résultats homologués restent accessibles dans le palmarès national filtré par saison.
- L'archivage est une opération administrative explicite. Il ne modifie pas rétroactivement les classements homologués.
- L'archivage est bloqué tant que des compétitions ne sont pas terminées ou annulées, ou qu'une homologation est en attente (hors compétitions annulées).

## Vérifications et déploiement

- Les tests ciblés : règles des compétitions, routes de la fondation, contrôles de sécurité des routes, palmarès national et migrations PostgreSQL.
- La migration des délégations garantit au niveau PostgreSQL la hiérarchie national > régional > local et l'unicité d'un rattachement actif par membre.
- La CI applique puis rejoue les migrations sur PostgreSQL 16 afin de vérifier leur caractère rejouable et les contraintes principales.
- La migration de démarrage doit encore être vérifiée sur une base PostgreSQL de test restaurée depuis une sauvegarde de production anonymisée.
- Vérifier les droits de nomination et les scénarios d'homologation sur un environnement de préproduction.
- Aucune migration manuelle en production, aucun déploiement et aucune fusion sur `main` n'ont été effectués.

## État

Pull request brouillon : [#19 — Jeux & Compétitions](https://github.com/axelanibe/Connexion-prophetique/pull/19).

## Palmarès national et contrôles de cohérence

- Le palmarès ne retient que les compétitions terminées, homologuées par l'administration générale et explicitement incluses dans le classement national.
- Les résultats restent séparés par discipline et par compétition. L'écran permet de filtrer par saison, discipline et délégation.
- Aucun total cumulé entre plusieurs compétitions ni entre disciplines n'est calculé automatiquement. Un barème de cumul devra être validé officiellement avant son activation.
- Les filtres saison, discipline et délégation sont transmis à PostgreSQL avec des paramètres liés.

## Consolidation des finales du Camp National

- La synthèse administrative affiche, par épreuve et pour l'événement, le nombre d'épreuves, les homologations et les inscriptions aux épreuves.
- Ces compteurs servent au suivi opérationnel ; ils ne déterminent pas l'admissibilité ni le classement des candidats.
- Les inscriptions, paiements, badges et présences au Camp restent gérés exclusivement par le module Événements.

## Tranches suivantes

- Quiz biblique : questions, tentatives chronométrées, contestations et corrections.
- Football : équipes, effectifs, rencontres, feuilles de match, événements et scores.
- Qualifications nationales : registre des décisions manuelles de l'administration générale.
