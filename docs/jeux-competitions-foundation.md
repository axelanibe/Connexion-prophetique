# Jeux & Compétitions — fondation API (lot 1)

Cette tranche branche les premières fonctions de gestion du module dans l'API Fastify existante. Elle est isolée dans une branche de travail et une pull request brouillon ; elle n'a pas été fusionnée ni déployée.

Le lot 1 couvre la fondation seule : saisons, compétitions, inscriptions, délégations et homologation. Le lot 2 ajoute le quiz biblique : questions, tentatives chronométrées, contestations et corrections. Le lot 3 ajoute le football : équipes, effectifs, rencontres, feuilles de match, événements de match, scores et classement d'une compétition, en mode récréatif ou compétitif. Le lot 4 ajoute les classements nationaux : palmarès par discipline à partir des compétitions terminées et homologuées. Le lot 5 ajoute les qualifications nationales : registre des décisions manuelles de l'administration générale.

## Fichiers ajoutés ou modifiés

- `server-production/migrations/20261202_jeux_competitions.sql` : migration PostgreSQL additive de la fondation.
- `server-production/migrations/20261203_competitions_delegations.sql` : migration de référence pour le référentiel hiérarchique des délégations.
- `server-production/migrations/20261205_competitions_phases_saison.sql` : migration de la phase annuelle des saisons.
- `server-production/migrations/20261204_competitions_football.sql` : tables football, équipes, effectifs, rencontres, feuilles de match et événements (lot 3).
- `server-production/migrations/20261206_competitions_football_modes.sql` : mode football récréatif ou compétitif (lot 3).
- `server-production/server.js` : migration de démarrage idempotente des tables de la fondation et des délégations ; le serveur ne lit pas automatiquement les fichiers SQL du dossier `migrations`.
- `server-production/src/competitions.js` : règles métier pures, validations de compétition et contrôle de hiérarchie des délégations.
- `server-production/src/routes_competitions.js` : point d'entrée des routes de la fondation, du quiz et du football.
- `server-production/src/routes_competitions_quiz.js` : API du quiz biblique (questions, tentatives, contestations).
- `server-production/src/quiz_competitions.js` : validation des questions et correction côté serveur.
- `server-production/migrations/20261207_competitions_quiz_review.sql` : migration des tentatives et des contestations du quiz.
- `server-production/tests/quiz_competitions.test.js` : tests du moteur de quiz.
- `docs/quiz-competitif-moteur.md` : documentation du moteur de quiz.
- `server-production/src/football_competitions.js` : validation des équipes, effectifs, rencontres et calcul du classement football (lot 3).
- `server-production/src/routes_competitions_football.js` : API football, équipes, matchs, feuilles, événements et scores (lot 3).
- `server-production/src/routes_competitions_core.js` : API des saisons, compétitions, inscriptions, délégations, homologation et palmarès national.
- `server-production/src/competition_route_helpers.js` : contexte commun, garde-fous d'archivage et contrôle du périmètre.
- `server-production/src/classements_nationaux.js` : calcul du meilleur résultat individuel en quiz et gestion des ex æquo.
- `server-production/tests/classements_nationaux.test.js` : tests du palmarès quiz.
- `server-production/tests/competitions.test.js` : tests unitaires.
- `server-production/tests/football_competitions.test.js` : tests unitaires football (lot 3).
- `server-production/tests/competitions_routes.integration.test.js` : tests d'intégration des routes de la fondation.
- `server-production/tests/competitions_routes_security.test.js` : contrôles statiques de sécurité des routes.
- `server-production/tests/competitions_migrations.integration.test.js` : application et rejeu des migrations.
- `lib/api.dart` : méthodes client pour les saisons, compétitions, inscriptions, délégations, homologation, football et palmarès nationaux.
- `docs/football-competitions.md` : documentation du football (lot 3).
- `lib/nouveau/page_competitions.dart` : écran membre, consultation, filtres, inscription, création, choix du type de football, accès au palmarès national et interface d'administration des délégations.
- `lib/nouveau/page_detail_competition.dart` : détail d'une compétition, inscriptions, circuit de soumission/décision d'homologation, football (équipes, rencontres, feuilles, événements, scores, classement) et indication du palmarès national.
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

## Routes du football (lot 3)

| Méthode | Route | Accès |
|---|---|---|
| GET | `/competitions/:id/football/equipes` | Utilisateur authentifié |
| POST | `/competitions/:id/football/equipes` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/football/equipes/:equipeId` | Responsable nommé dans le périmètre |
| GET | `/competitions/:id/football/equipes/:equipeId/joueurs` | Utilisateur authentifié |
| POST | `/competitions/:id/football/equipes/:equipeId/joueurs` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId` | Responsable nommé dans le périmètre |
| DELETE | `/competitions/:id/football/equipes/:equipeId/joueurs/:joueurId` | Responsable nommé dans le périmètre |
| GET | `/competitions/:id/football/matchs` | Utilisateur authentifié |
| POST | `/competitions/:id/football/matchs` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/football/matchs/:matchId` | Responsable nommé dans le périmètre |
| GET | `/competitions/:id/football/matchs/:matchId/feuille` | Utilisateur authentifié |
| PUT | `/competitions/:id/football/matchs/:matchId/equipes/:equipeId/feuille` | Responsable nommé dans le périmètre |
| GET | `/competitions/:id/football/matchs/:matchId/evenements` | Utilisateur authentifié |
| POST | `/competitions/:id/football/matchs/:matchId/evenements` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/football/matchs/:matchId/score` | Responsable nommé dans le périmètre |
| POST | `/competitions/:id/football/matchs/:matchId/confirmer-amical` | Responsable nommé dans le périmètre |
| POST | `/admin/competitions/:id/football/matchs/:matchId/valider` | Administrateur général |
| POST | `/admin/competitions/:id/football/matchs/:matchId/contester` | Administrateur général |
| GET | `/competitions/:id/football/joueurs/:joueurId/statistiques` | Utilisateur authentifié |
| GET | `/competitions/:id/football/classement` | Utilisateur authentifié |

Le football gère les équipes, les effectifs, le calendrier, la saisie des scores, leur contestation et leur validation administrative. Seuls les scores de rencontres validées alimentent le classement d'une compétition de football. Le mode récréatif reste hors homologation : une finale du Camp National ne peut pas être récréative, et une rencontre récréative ne peut pas être homologuée.

## Périmètres et permissions

La fonction `responsable_competitions` est ajoutée au catalogue serveur avec les permissions :
- `competitions.lire`
- `competitions.creer`
- `competitions.modifier`
- `competitions.inscrire`
- `competitions.football.gerer`

Cette fonction doit être attribuée par une nomination existante, à portée structure, établissement ou activité. Les gardes réutilisent le système de nominations ; elles n'accordent pas de pouvoir au-delà de la portée attribuée. L'homologation nationale et la publication du classement restent réservées à l'administration générale.

Les établissements ne sont pas assimilés automatiquement à des délégations nationales. Un référentiel séparé est créé avec les niveaux national > régional > local. Les parents doivent respecter strictement cette hiérarchie. Un membre ne peut avoir qu'un rattachement actif à la fois ; les anciennes affectations sont conservées dans l'historique. Les nominations de responsables sont spécifiques à une délégation et deviennent inopérantes dès que le membre n'y est plus rattaché.

## Modèle initial

- `competition_saisons` : saisons nationales / annuelles, avec phase de progression.
- `competitions` : épreuves locales ou nationales, discipline et portée.
- `competition_inscriptions` : inscriptions individuelles.
- `competition_homologations` : historique des décisions.
- `competition_journal` : traçabilité des actions.
- `competition_football_equipes`, `competition_football_joueurs`, `competition_football_matchs`, `competition_football_feuilles_match`, `competition_football_evenements` : équipes, effectifs, rencontres, feuilles de match et événements (lot 3).

Disciplines initiales : `quiz_biblique`, `football`, `autre`. La discipline est une donnée de l'épreuve ; les épreuves propres au football arrivent dans les tranches suivantes.

## Quiz biblique

- Le quiz accepte les formats QCM, vrai/faux et réponse courte. Les réponses correctes sont conservées côté serveur ; les tentatives sont chronométrées et corrigées par l'API. L'écran Flutter affiche le temps restant à partir de l'échéance serveur ; le serveur reste l'autorité en cas d'expiration.
- Le questionnaire et sa durée sont verrouillés dès la première tentative.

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
- L'administration du questionnaire permet d'ajouter, modifier, publier/dépublier et supprimer une question avant la première tentative. Le questionnaire est verrouillé dès qu'une tentative commence ; les contestations motivées et les décisions administratives de correction sont enregistrées avec leur motif.
- Le cycle annuel est modélisé en quatre phases administrables : préparation, compétitions des délégations, qualifications nationales et finales du Camp National. La phase décrit l'avancement de la saison ; elle ne qualifie aucun participant à elle seule.
- Le Camp National est la finale annuelle du parcours. Les critères de qualification, les quotas par délégation, les éventuels repêchages et les règles de départage restent à formaliser avant toute sélection automatique. Les compétitions homologuées sont la seule source autorisée pour les résultats officiels, mais aucun barème de points ni cumul interdisciplinaire n'est activé sans règle approuvée.
- Le référentiel des délégations est distinct des établissements ; aucun établissement n'est converti automatiquement en délégation.

## Rattachement des finales au Camp National

- Le Camp National reste un événement géré par le module Événements : ses inscriptions, paiements, badges, programme et présences ne sont pas dupliqués dans Jeux & Compétitions.
- Une épreuve organisée pendant le Camp peut être rattachée à l'événement existant par `competitions.portee = 'activite'` et `competitions.evenement_id`. Le lien réutilise l'identifiant de l'événement Camp déjà enregistré.
- Chaque discipline finale reste une compétition distincte (par exemple quiz biblique ou football) et conserve ses propres inscriptions sportives, son homologation et son palmarès. L'inscription au Camp ne vaut pas inscription automatique à une épreuve.
- Le registre `competition_qualifications` conserve les décisions explicites de l'administration générale (`qualifie`, `non_qualifie`, `reserve`), leur motif, leur auteur et leur date, en les rattachant à une compétition terminée et homologuée. Les décisions sont manuelles : aucun quota, critère sportif, repêchage, départage ou sélection automatique n'est appliqué. Les règles et l'écran d'administration restent à finaliser avec l'organisation.
- La phase `finales_camp_national` décrit le calendrier annuel ; elle ne crée pas les épreuves, ne modifie pas les inscriptions au Camp et ne change aucun résultat homologué.
- L'archive de saison conserve les liens vers l'événement Camp et les résultats. Aucune donnée d'inscription, de paiement ou de présence du Camp n'est supprimée ni copiée.

## Archives des saisons

- L'administration générale peut archiver une saison depuis l'écran Jeux & Compétitions.
- L'action utilise la route existante `PATCH /competitions/saisons/:id/statut` avec le statut `archivee` ; elle ne supprime aucune compétition, inscription, tentative, homologation ni trace d'audit.
- Les compétitions terminées restent consultables en sélectionnant leur saison dans le filtre de l'écran. Les résultats homologués restent accessibles dans le palmarès national filtré par saison.
- L'archivage est une opération administrative explicite. Il ne modifie pas rétroactivement les classements homologués.
- L'archivage est bloqué tant que des compétitions ne sont pas terminées ou annulées, qu'une homologation est en attente, ou qu'une rencontre de football n'a pas été validée (hors compétitions annulées).
- L'archivage est bloqué tant qu'une tentative de quiz est en cours ou qu'une contestation de quiz attend une décision.
- La soumission d'une tentative de quiz est refusée si sa saison est archivée. Les résultats et historiques restent consultables en lecture seule.

## Vérifications et déploiement

- Les tests ciblés du lot 1 : règles des compétitions, routes de la fondation, contrôles de sécurité des routes et migrations PostgreSQL.
- Les tests ciblés du lot 2 : moteur de quiz, routes du quiz, contrôles de sécurité des routes du quiz et migration de révision du quiz.
- Les tests ciblés du lot 3 : règles du football, routes football, contrôles de sécurité des routes football et migrations football.
- Les tests ciblés du lot 4 : règles du palmarès national, route des classements nationaux et contrôles de sécurité du palmarès.
- Les tests ciblés du lot 5 : décisions manuelles de qualification, routes des qualifications, contrôles de sécurité des routes des qualifications et migration des qualifications.
- La migration des délégations garantit au niveau PostgreSQL la hiérarchie national > régional > local et l'unicité d'un rattachement actif par membre.
- La CI applique puis rejoue les migrations sur PostgreSQL 16 afin de vérifier leur caractère rejouable et les contraintes principales.
- La migration de démarrage doit encore être vérifiée sur une base PostgreSQL de test restaurée depuis une sauvegarde de production anonymisée.
- Vérifier les droits de nomination et les scénarios d'homologation sur un environnement de préproduction.
- Aucune migration manuelle en production, aucun déploiement et aucune fusion sur `main` n'ont été effectués.

## État

Pull request brouillon : [#19 — Jeux & Compétitions](https://github.com/axelanibe/Connexion-prophetique/pull/19).

## Administration des questions du quiz

- `PATCH /competitions/:id/quiz/questions/:questionId` permet de modifier le type, l'énoncé, les options, les réponses attendues, le barème et l'ordre.
- `DELETE /competitions/:id/quiz/questions/:questionId` supprime une question du questionnaire de la compétition.
- Ces deux opérations, comme la publication/dépublication, sont réservées au responsable autorisé dans le périmètre de la compétition et sont historisées dans le journal d'audit.
- Les opérations sont refusées dès qu'une première tentative existe ; le verrouillage est exposé à l'interface d'administration pour éviter de proposer des actions impossibles.

## Palmarès national et contrôles de cohérence

- Le palmarès ne retient que les compétitions terminées, homologuées par l'administration générale et explicitement incluses dans le classement national.
- Les résultats restent séparés par discipline et par compétition. L'écran permet de filtrer par saison, discipline et délégation.
- Aucun total cumulé entre plusieurs compétitions ni entre disciplines n'est calculé automatiquement. Un barème de cumul devra être validé officiellement avant son activation.
- Les filtres saison, discipline et délégation sont transmis à PostgreSQL avec des paramètres liés.

## Consolidation des finales du Camp National

- La synthèse administrative affiche, par épreuve et pour l'événement, le nombre d'épreuves, les homologations, les inscriptions aux épreuves, les résultats de quiz soumis, les tentatives encore en cours, les contestations en attente, les rencontres validées, les rencontres non résolues et les décisions de qualification enregistrées.
- Ces compteurs servent au suivi opérationnel ; ils ne déterminent pas l'admissibilité ni le classement des candidats.
- Les inscriptions, paiements, badges et présences au Camp restent gérés exclusivement par le module Événements.

## Registre des qualifications nationales

- `GET /competitions/saisons/:id/qualifications` expose à l'administration générale l'historique des décisions d'une saison.
- `POST /competitions/saisons/:id/qualifications` ajoute une décision motivée pour un membre ayant un résultat de quiz enregistré ou une équipe ayant au moins une rencontre validée.
- La compétition source doit être terminée, homologuée et activée pour le classement national ; le football récréatif est exclu.
- Chaque décision est historisée : une nouvelle décision ne réécrit pas les décisions antérieures.
- Ce registre ne calcule pas les candidats, ne départage pas les ex æquo et ne remplace pas la validation officielle des critères de qualification.

## Tranches suivantes

- Les tranches quiz biblique, football, classements nationaux et qualifications nationales sont livrées.
