# Football compétitif — équipes, rencontres et classement

## Fonctionnalités API
- `GET /competitions/:id/football/equipes` : liste des équipes et effectifs.
- `POST /competitions/:id/football/equipes` : création d'une équipe par un gestionnaire autorisé.
- `PATCH /competitions/:id/football/equipes/:equipeId` : modification du nom et du code d'une équipe.
- `GET /competitions/:id/football/equipes/:equipeId/joueurs` : consultation de l'effectif.
- `POST /competitions/:id/football/equipes/:equipeId/joueurs` : rattachement d'un membre à une équipe avec numéro et poste.
- `PATCH /competitions/:id/football/equipes/:equipeId/joueurs/:joueurId` : modification du numéro et du poste avant la première apparition du joueur.
- `DELETE /competitions/:id/football/equipes/:equipeId/joueurs/:joueurId` : retrait logique d'un joueur ; son historique est conservé et le retrait est bloqué s'il figure sur une feuille de match encore planifiée.
- `GET /competitions/:id/football/matchs` : calendrier et états des rencontres.
- `POST /competitions/:id/football/matchs` : programmation d'une rencontre entre deux équipes de la compétition.
- `PATCH /competitions/:id/football/matchs/:matchId` : modification de la journée, de la date et du lieu tant que la rencontre est planifiée.
- `PATCH /competitions/:id/football/matchs/:matchId/score` : soumission du score par un gestionnaire.
- `POST /admin/competitions/:id/football/matchs/:matchId/valider` : validation du score par l'administration générale.
- `GET /competitions/:id/football/classement` : classement calculé sur les seules rencontres validées.

## Interface Flutter
- L'écran de détail est accessible depuis chaque carte de compétition.
- Pour le quiz, un gestionnaire peut créer un QCM à deux choix, consulter la clé de correction dans l'espace privé et publier ou retirer une question ; un participant inscrit peut démarrer et soumettre une tentative.
- Pour le football, un gestionnaire peut créer et modifier les équipes, gérer les effectifs (ajout et retrait logique des joueurs), programmer et reprogrammer les rencontres planifiées, puis soumettre les scores ; l'administration générale valide les résultats.
- Les droits sont toujours contrôlés côté API ; les contrôles d'affichage Flutter ne remplacent pas les permissions serveur.

## Règles métier
- Une équipe possède un nom et un code facultatif.
- Un membre ne peut être actif que dans une seule équipe de la même compétition.
- Un numéro de maillot ne peut être attribué deux fois dans une même équipe.
- Une rencontre oppose deux équipes distinctes de la compétition.
- La journée, la date et le lieu restent modifiables par le gestionnaire tant que la rencontre est au statut `planifie` ; toute rencontre ayant un score soumis est verrouillée.
- Le score est borné de 0 à 99 pour chaque équipe.
- Un score soumis n'alimente pas le classement avant validation par l'administration générale.
- Barème du classement : victoire 3 points, nul 1 point, défaite 0 ; départage par différence de buts, buts marqués puis nom d'équipe.
- Les résultats validés sont conservés dans le périmètre de la compétition ; aucun classement ne lit les scores encore soumis.

## État de validation
Le workflow ciblé Jeux & Compétitions exécute les tests de sécurité des routes, du cycle de validation des scores et des migrations PostgreSQL sur une base de test. L'analyse Flutter est également vérifiée par CI. La suite générale du serveur reste distincte de cette validation ciblée.

- `POST /admin/competitions/:id/football/matchs/:matchId/contester` : contestation motivée d'un score soumis par l'administration générale ; le gestionnaire peut alors corriger et resoumettre le résultat.
- Le cycle du résultat est strict : `planifie` → `soumis` → `valide`, ou `soumis` → `conteste` → `soumis` → `valide`. La validation et la contestation sont réservées à l'administration générale ; chaque transition est auditée.

Les clés étrangères composites en base empêchent d'associer un joueur ou une rencontre à une équipe d'une autre compétition. Les codes d'équipe sont uniques par compétition. Une contestation conserve le score soumis et son motif dans le calendrier, mais ce résultat reste exclu du classement jusqu'à une nouvelle validation.


## Feuille de match
- GET /competitions/:id/football/matchs/:matchId/feuille : consultation des compositions des deux équipes.
- PUT /competitions/:id/football/matchs/:matchId/equipes/:equipeId/feuille : enregistrement des titulaires et remplaçants d'une équipe.
- La composition est construite à partir des joueurs actifs déjà inscrits dans l'effectif de l'équipe.
- Un joueur ne peut apparaître qu'une fois sur la feuille d'une rencontre ; les clés étrangères composites empêchent les mélanges entre compétitions, équipes et effectifs.
- La feuille est modifiable uniquement avant la soumission du score. Après soumission, elle passe en lecture seule.
- Aucun quota de titulaires ou de remplaçants n'est imposé tant que le règlement de la compétition ne le définit pas.
- Toute modification est journalisée.


## Événements et historique de match
- GET /competitions/:id/football/matchs/:matchId/evenements : historique chronologique des buts, cartons jaunes, cartons rouges et remplacements.
- POST /competitions/:id/football/matchs/:matchId/evenements : ajout d'un événement par un gestionnaire habilité.
- Chaque événement est associé à une équipe et à un ou deux joueurs présents sur la feuille de match. Un remplacement enregistre le joueur entrant et le joueur sortant.
- La minute est facultative et bornée de 0 à 180 ; un détail complémentaire est facultatif.
- Les événements ne modifient pas automatiquement le score officiel. Celui-ci suit toujours le circuit distinct de soumission puis validation administrative.
- La saisie est verrouillée après soumission du résultat ; chaque ajout est journalisé et les liens SQL empêchent les croisements de compétitions, équipes ou effectifs.


## Football récréatif et football compétitif

Les compétitions de football portent désormais un mode explicite :

- **Récréatif** : rencontres amicales, sans homologation ni palmarès national. Le gestionnaire soumet puis confirme le score ; la validation administrative nationale n'est pas proposée.
- **Compétitif** : tournois et championnats. Le gestionnaire soumet le score, l'administration générale le valide ou le conteste, et les résultats homologués peuvent alimenter le palmarès national.

Les deux modes réutilisent le calendrier, les équipes et les effectifs. Le mode est conservé sur la compétition et les anciennes compétitions ont été migrées en mode compétitif pour préserver leur comportement historique. Les finales de football rattachées au Camp National Kairos doivent être compétitives.
