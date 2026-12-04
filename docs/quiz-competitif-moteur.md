# Tranche Quiz compétitif — moteur de correction

Cette tranche pose les règles métier pures du quiz avant le branchement des routes et des écrans.

## Formats pris en charge
- **QCM** : de 2 à 8 options, une réponse correcte identifiée côté serveur.
- **Vrai / faux** : réponse booléenne.
- **Réponse courte** : plusieurs formulations acceptées, comparées après normalisation Unicode, accents, casse et espaces.

## Calcul des points
- Les points par question sont des entiers de 1 à 100.
- La pénalité est un entier de 0 à 100 et n'est appliquée que si l'option de correction avec pénalité est activée.
- Une réponse absente ou incorrecte ne rapporte aucun point, ou applique la pénalité configurée.
- Le score et le total sont calculés à partir du référentiel de questions côté serveur. Tout score envoyé par le client est ignoré.

## Sécurité et prochaine intégration
Le module server-production/src/quiz_competitions.js ne dépend pas de la base ni du réseau et peut être testé isolément. La prochaine étape est l'intégration API : banque de questions privée, publication, ouverture/fermeture des sessions, tentatives horodatées et restitution des corrections uniquement après soumission. Les réponses correctes ne doivent jamais être incluses dans les payloads envoyés aux participants avant la clôture de leur tentative. La route d'administration qui retourne les clés de correction exige le droit `competitions.modifier` ; un droit de lecture seul ne suffit pas.

Cette tranche ne crée aucune table et ne modifie aucune donnée en base.


## API intégrée sur la branche de développement
- `GET /competitions/:id/quiz/questions` : questions publiées sans clé de correction, réservé aux membres inscrits.
- `POST /competitions/:id/quiz/questions` : création et validation d'une question par un gestionnaire autorisé.
- `GET /competitions/:id/quiz/administration/questions` : revue privée du questionnaire et des réponses attendues, réservée aux gestionnaires du périmètre.
- `PATCH /competitions/:id/quiz/questions/:questionId/publication` : publication ou retrait d'une question.
- `PATCH /competitions/:id/quiz/configuration` : durée de 1 à 180 minutes.
- `POST /competitions/:id/quiz/demarrer` : ouverture ou reprise de la tentative active d'un membre inscrit.
- `POST /competitions/:id/quiz/tentatives/:tentativeId/soumettre` : correction et calcul du score côté serveur.
- `GET /competitions/:id/quiz/mes-tentatives` : historique personnel des tentatives.

Les tentatives sont horodatées en base. Une tentative expirée est clôturée et ne peut pas être soumise. Le questionnaire, ses réponses et sa durée sont verrouillés dès qu'une première tentative existe, afin d'éviter de modifier les règles en cours de compétition. Les réponses correctes ne sont jamais incluses dans la réponse API destinée aux participants. La route privée d'administration exige `competitions.modifier`.

L'interface Flutter reliée aux cartes de compétition permet au gestionnaire d'ajouter un QCM à deux choix, de consulter les réponses attendues et de publier ou dépublier les questions avant le démarrage de la première tentative.

## État de validation
Le workflow ciblé Jeux & Compétitions exécute les tests du moteur quiz, du moteur football et les tests de non-divulgation des clés de correction. Les routes Fastify et la migration PostgreSQL ne sont pas encore validées par une base de test. Le jeu de tests global de l'API reste distinct et nécessite un environnement PostgreSQL de test.


## Contestation et correction des résultats

- Les réponses soumises sont conservées côté serveur dans le dossier privé de la tentative ; elles ne sont pas exposées aux autres participants.
- Un participant peut contester une tentative soumise avec un motif obligatoire. Une seule contestation est possible par tentative.
- Les gestionnaires habilités peuvent consulter les réponses, le détail de correction et les contestations dans l'espace d'administration.
- L'administration générale accepte ou refuse la contestation avec un motif de décision.
- Une acceptation exige un score corrigé explicite, borné par le total des points. Le score corrigé est retenu dans l'historique du participant et dans le calcul du palmarès national ; le score initial est conservé pour la traçabilité.
- Les tentatives et les décisions restent historisées ; aucune réponse correcte n'est ajoutée aux réponses API destinées aux participants.
