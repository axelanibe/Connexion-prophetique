# Jeux & Compétitions — fondation API

Cette tranche branche les premières fonctions de gestion du module dans l'API Fastify existante. Elle est isolée dans une branche de travail et une pull request brouillon ; elle n'a pas été fusionnée ni déployée.

## Fichiers ajoutés ou modifiés

- `server-production/migrations/20261202_jeux_competitions.sql` : migration PostgreSQL additive et transactionnelle, incluant la fonction `responsable_competitions`.
- `server-production/src/competitions.js` : règles métier pures et validations.
- `server-production/src/routes_competitions.js` : routes API initiales.
- `server-production/server.js` : enregistrement du module, extension additive du contrôle de nomination pour accepter un contexte établissement, et création idempotente des tables au démarrage selon la convention du serveur.
- `server-production/tests/competitions.test.js` : tests unitaires.
- `lib/api.dart` : méthodes client pour les saisons, compétitions, inscriptions et homologations.
- `lib/nouveau/page_competitions.dart` : premier écran membre, consultation, filtres, inscription et création réservée aux responsables.
- `lib/nouveau/destinations.dart`, `page_plus.dart`, `coquille.dart`, `racine.dart` : intégration de l'entrée dans la navigation « Plus ».
- `docs/jeux-competitions-foundation.md` : cette documentation.

## Routes initiales

| Méthode | Route | Accès |
|---|---|---|
| GET | `/competitions/saisons` | Utilisateur authentifié |
| POST | `/competitions/saisons` | Administrateur général |
| PATCH | `/competitions/saisons/:id/statut` | Administrateur général |
| GET | `/competitions` | Utilisateur authentifié |
| GET | `/competitions/:id` | Utilisateur authentifié |
| POST | `/competitions` | Responsable nommé dans le périmètre |
| POST | `/competitions/:id/inscriptions` | Membre authentifié |
| GET | `/competitions/:id/inscriptions` | Responsable nommé dans le périmètre |
| PATCH | `/competitions/:id/statut` | Responsable nommé dans le périmètre |
| POST | `/competitions/:id/soumettre-homologation` | Responsable nommé dans le périmètre |
| POST | `/admin/competitions/:id/homologation` | Administrateur général |

## Périmètres et permissions

La fonction `responsable_competitions` est ajoutée au catalogue serveur avec les permissions :
- `competitions.lire`
- `competitions.creer`
- `competitions.modifier`
- `competitions.inscrire`
- `competitions.football.gerer`

Cette fonction doit être attribuée par une nomination existante, à portée structure, établissement ou activité. Les gardes réutilisent le système de nominations ; elles n'accordent pas de pouvoir au-delà de la portée attribuée. L'homologation nationale et la publication du classement restent réservées à l'administration générale.

Les établissements ne sont pas assimilés automatiquement à des délégations nationales. Le périmètre établissement est utilisé uniquement comme périmètre technique existant, dans l'attente de la validation de la hiérarchie nationale des délégations.

## Modèle initial

- `competition_saisons` : saisons nationales / annuelles.
- `competitions` : épreuves locales ou nationales, discipline et portée.
- `competition_inscriptions` : inscriptions individuelles.
- `competition_homologations` : historique des décisions.
- `competition_journal` : traçabilité des actions.

Disciplines initiales : `quiz_biblique`, `football`, `autre`.

## Règle de classement national

Une compétition n'alimente le classement national que si :
1. son statut est `terminee` ;
2. son homologation est `homologuee` ;
3. le drapeau `compte_classement_national` est activé.

La contrainte SQL interdit d'activer ce drapeau avant la fin et l'homologation. Les décisions sont historisées séparément.

## Limites de cette tranche

- Les questions, questionnaires, tentatives et corrections du quiz ne sont pas encore implémentés.
- Le premier écran mobile est branché à l'API : liste, filtres, inscription, création d'une compétition ouverte pour un responsable nommé et création d'une saison par l'administrateur général.
- Le module complet de football (équipes, effectifs, matchs, compositions, événements, feuilles de match et statistiques) reste à développer.
- Le calcul et la publication des classements individuels, équipes et délégations restent à développer.
- Les scores reçus du client ne sont pas considérés comme autoritaires.
- Les délégations ne sont pas encore une entité métier distincte ; leur correspondance doit être validée avant le classement national.
- Le premier formulaire mobile crée uniquement des compétitions de portée structure ; le rattachement explicite aux délégations et les responsables de délégation constituent la prochaine tranche.

## Vérifications et déploiement

- Les tests ont été ajoutés au script `npm test`, mais leur exécution n'est pas encore confirmée.
- La migration doit être testée sur une base PostgreSQL de test restaurée depuis une sauvegarde.
- Vérifier la relance idempotente, les contraintes, les droits de nominations et les scénarios d'homologation.
- Aucune migration manuelle en production, aucun déploiement et aucune fusion sur `main` n'ont été effectués.

## État

Pull request brouillon : [#19 — Jeux & Compétitions](https://github.com/axelanibe/Connexion-prophetique/pull/19).
