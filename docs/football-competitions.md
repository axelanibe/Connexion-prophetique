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

## Interface Flutter
- L'écran de détail est accessible depuis chaque carte de compétition.
- Pour le quiz, un gestionnaire peut créer un QCM à deux choix, consulter la clé de correction dans l'espace privé et publier ou retirer une question ; un participant inscrit peut démarrer et soumettre une tentative.
- Pour le football, un gestionnaire peut créer des équipes, programmer les rencontres et soumettre les scores ; l'administration générale valide les résultats.
- Les droits sont toujours contrôlés côté API ; les contrôles d'affichage Flutter ne remplacent pas les permissions serveur.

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
Le workflow ciblé Jeux & Compétitions exécute les tests quiz/football et les tests de non-divulgation des réponses. L'analyse Flutter est également vérifiée par CI. Les routes Fastify et les migrations PostgreSQL nécessitent encore une validation d'intégration sur une base PostgreSQL de test.

- `POST /admin/competitions/:id/football/matchs/:matchId/contester` : contestation motivée d'un score soumis par l'administration générale ; le gestionnaire peut alors corriger et resoumettre le résultat.

Les clés étrangères composites en base empêchent d'associer un joueur ou une rencontre à une équipe d'une autre compétition. Les codes d'équipe sont uniques par compétition. Une contestation conserve le score soumis et son motif dans le calendrier, mais ce résultat reste exclu du classement jusqu'à une nouvelle validation.


## Feuille de match
- GET /competitions/:id/football/matchs/:matchId/feuille : consultation des compositions des deux équipes.
- PUT /competitions/:id/football/matchs/:matchId/equipes/:equipeId/feuille : enregistrement des titulaires et remplaçants d'une équipe.
- La composition est construite à partir des joueurs actifs déjà inscrits dans l'effectif de l'équipe.
- Un joueur ne peut apparaître qu'une fois sur la feuille d'une rencontre ; les clés étrangères composites empêchent les mélanges entre compétitions, équipes et effectifs.
- La feuille est modifiable uniquement avant la soumission du score. Après soumission, elle passe en lecture seule.
- Aucun quota de titulaires ou de remplaçants n'est imposé tant que le règlement de la compétition ne le définit pas.
- Toute modification est journalisée.
