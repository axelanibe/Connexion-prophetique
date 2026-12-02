# Jeux & Compétitions — fondation technique

Cette tranche ajoute uniquement le socle de données et les règles métier pures. Elle ne branche pas encore les routes HTTP et ne modifie pas le schéma de production.

## Fichiers

- `migrations/20261202_jeux_competitions.sql` : migration PostgreSQL additive et transactionnelle.
- `src/competitions.js` : validation des saisons, compétitions, scores et éligibilité au classement national.
- `tests/competitions.test.js` : tests unitaires Node.js intégrés au script `npm test` existant.

## Modèle initial

- `competition_saisons` : saisons nationales / annuelles.
- `competitions` : épreuves locales ou nationales, discipline et portée.
- `competition_inscriptions` : inscriptions individuelles.
- `competition_homologations` : historique des décisions.
- `competition_journal` : traçabilité des actions.

La portée est explicitement l'une des suivantes : structure, établissement ou activité. La migration n'assimile pas les établissements existants à des délégations nationales.

## Règle de classement

Une compétition n'est éligible au classement national que si :
1. son statut est `terminee` ;
2. son homologation est `homologuee` ;
3. le drapeau `compte_classement_national` est activé.

La contrainte SQL empêche d'activer ce drapeau avant la fin et l'homologation. L'historique des décisions d'homologation est conservé séparément.

## Sécurité et compatibilité

- Aucun score reçu du client ne doit être considéré comme autoritaire.
- Les routes devront utiliser le système de nominations et les permissions serveur déjà présents.
- Les rôles locaux ne doivent pas pouvoir homologuer nationalement.
- Les tables existantes ne sont ni supprimées ni renommées.
- La migration n'est pas appelée automatiquement par le serveur à ce stade.

## Vérifications avant toute intégration

1. Exécuter les tests dans l'environnement Node du dépôt : `npm test`.
2. Appliquer la migration sur une base PostgreSQL de test restaurée depuis une sauvegarde.
3. Vérifier le schéma, les contraintes et la relance idempotente de la migration.
4. Définir avec précision la correspondance entre établissements et délégations.
5. Définir les nominations et portées autorisées pour créer, administrer et homologuer.
6. Seulement ensuite, brancher les routes API et les écrans Flutter.

## État

Fondation déposée sur la branche `feature/jeux-competitions-foundation`. Aucune exécution de migration, aucun déploiement et aucun changement sur `main`.
