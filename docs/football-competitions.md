# Football compétitif — équipes, rencontres et classement

## Fonctionnalités API
- `GET /competitions/:id/football/equipes` : liste des équipes et effectifs.
- `POST /competitions/:id/football/equipes` : création d'une équipe par un gestionnaire autorisé.
- `GET /competitions/:id/football/equipes/:equipeId/joueurs` : consultation de l'effectif.
- `POST /competitions/:id/football/equipes/:equipeId/joueurs` : rattachement d'un membre à une équipe avec numéro et poste.
- `GET /competitions/:id/football/matchs` : calendrier et états des rencontres.
- `POST /competitions/:id/football/matchs` : programmation d'une rencontre entre deux équipes de la compétition.
- `PATCH /competitions/:id/football/matchs/:matchId/score` : soumission du score par un gestionnaire.
- `POST /admin/competitions/:id/football/matchs/:matchId/valider` : validation du score par l'administration générale.
- `GET /competitions/:id/football/classement` : classement calculé sur les seules rencontres validées.

## Règles métier
- Une équipe possède un nom et un code facultatif.
- Un membre ne peut être actif que dans une seule équipe de la même compétition.
- Un numéro de maillot ne peut être attribué deux fois dans une même équipe.
- Une rencontre oppose deux équipes distinctes de la compétition.
- Le score est borné de 0 à 99 pour chaque équipe.
- Un score soumis n'alimente pas le classement avant validation par l'administration générale.
- Barème du classement : victoire 3 points, nul 1 point, défaite 0 ; départage par différence de buts, buts marqués puis nom d'équipe.
- Les résultats validés sont conservés dans le périmètre de la compétition ; aucun classement ne lit les scores encore soumis.

## État de validation
Les tests ciblés des règles pures quiz et football ont été exécutés localement avec Node.js : 9 réussis. Les routes Fastify, les migrations PostgreSQL et l'analyse Flutter nécessitent encore l'exécution CI et une base de test.

- `POST /admin/competitions/:id/football/matchs/:matchId/contester` : contestation motivée d'un score soumis par l'administration générale ; le gestionnaire peut alors corriger et resoumettre le résultat.

Les clés étrangères composites en base empêchent d'associer un joueur ou une rencontre à une équipe d'une autre compétition. Les codes d'équipe sont uniques par compétition. Une contestation conserve le score soumis et son motif dans le calendrier, mais ce résultat reste exclu du classement jusqu'à une nouvelle validation.
