# Préproduction et validation réglementaire — Jeux & Compétitions

## 1. Répétition des migrations sur préproduction

### Conditions préalables
- Base de préproduction dédiée, restaurée depuis un snapshot anonymisé récent.
- Sauvegarde vérifiée et procédure de restauration testée.
- Version de PostgreSQL identique ou compatible avec la production.
- Application arrêtée des écritures métier pendant la fenêtre de migration.
- Variables de connexion transmises par le gestionnaire de secrets de l'environnement ; aucun secret dans GitHub, les tickets ou les journaux.

### Procédure
1. Relever la version applicative et la version PostgreSQL.
2. Capturer le nombre de lignes et les contraintes des tables existantes concernées.
3. Exécuter les migrations dans l'ordre chronologique du dossier `server-production/migrations`.
4. Rejouer la procédure de démarrage pour vérifier l'idempotence et l'absence de DDL inattendu.
5. Contrôler les contraintes, index, clés étrangères et données historiques.
6. Exécuter les tests d'intégration Jeux & Compétitions puis la suite API complète.
7. Vérifier en lecture les saisons, compétitions, inscriptions, tentatives quiz, équipes, rencontres, homologations, classements et qualifications existants.
8. Effectuer un parcours de création, clôture, archivage et consultation sur des données de test uniquement.
9. Consigner les durées, erreurs, contrôles et résultat de restauration.
10. Ne programmer la production qu'après validation écrite du responsable.

### Critères d'acceptation
- Aucune perte ou altération des données préexistantes.
- Toutes les migrations terminées et rejouables.
- Contraintes et index présents.
- Tests API complets et tests Flutter verts.
- Restauration testée et durée d'indisponibilité acceptée.

### État
Les migrations ont été exécutées deux fois avec succès dans la base PostgreSQL isolée de la CI. La répétition sur une base de préproduction représentative n'est pas encore faite : aucun snapshot ni accès préproduction n'est disponible dans cette session.

## 2. Décisions sportives à faire valider

Les éléments suivants doivent venir du règlement officiel approuvé par l'organisation. Ils restent volontairement non codés tant qu'aucune décision n'est fournie.

### Football
- Format des compétitions : groupes, élimination directe, championnat ou format mixte.
- Durée des rencontres, prolongations et tirs au but.
- Nombre de joueurs titulaires et remplaçants, modalités de remplacement.
- Barème de points et traitement des forfaits, abandons et égalités.
- Critères et ordre de départage au classement.
- Conditions d'éligibilité, transferts et doublons de joueurs.
- Délais et autorité de contestation/validation des scores.

### Quiz biblique
- Banque officielle de questions et règles de validation.
- Nombre de questions, durée et barème par type de question.
- Traitement des réponses équivalentes et fautes de saisie.
- Règles en cas d'égalité et de contestation.
- Conditions d'éligibilité et éventuelles catégories d'âge/niveau.

### Qualifications et finales nationales
- Quotas par délégation et par discipline, s'ils existent.
- Critères de qualification, repêchage et gestion des réserves.
- Autorité habilitée à approuver ou annuler une qualification.
- Règles de départage et traitement des désistements.
- Articulation exacte entre résultats homologués et sélection pour les finales.

### Gouvernance du règlement
Pour chaque décision, conserver : intitulé de la règle, valeur retenue, document source, version/date d'effet, organe approbateur et date d'approbation. Les décisions doivent être versionnées ; une modification future ne doit pas réécrire rétroactivement les saisons archivées.

## 3. État de validation

- CI ciblée : 107 tests API réussis et analyse Flutter réussie sur le commit applicatif précédent.
- Migrations : réussite automatisée sur PostgreSQL isolé, deux passages.
- Préproduction : en attente d'un environnement autorisé et d'un snapshot anonymisé.
- Règlement : en attente des documents et décisions officielles.
- Production : aucune migration, fusion ou mise en service autorisée par ce document.
