# Maquette fonctionnelle — Jeu biblique Kairos 2027

Cette maquette décrit le parcours à intégrer aux écrans Flutter existants de Jeux & Compétitions. Elle ne remplace pas les routes/API existantes et ne modifie ni les règles de calcul ni les permissions.

## 1. Accueil de l’épreuve
- En-tête : « Camp Kairos 2027 » et thème « Le bon samaritain ».
- Carte d’épreuve : Quiz biblique, durée configurée par l’organisateur, nombre de questions publié, statut d’inscription.
- CTA selon l’état serveur : « M’inscrire », « Commencer », « Reprendre » ou « Voir mon résultat ».
- Accès secondaire : règles, historique personnel, classement national.

## 2. Écran de question
- Barre de progression « Question n / total » et temps restant selon la configuration serveur.
- Énoncé en carte centrale, lisible et accessible.
- Choix de réponse sous forme de grandes cartes tactiles; état sélectionné clairement distinct.
- Actions « Question précédente » et « Valider la réponse » selon les règles du moteur.
- Aucun indice de correction, aucune clé de réponse dans les données affichées.
- À la fin : écran de confirmation de soumission; tentative envoyée à l’API.

## 3. Résultat
- Score et total retournés par le serveur, pourcentage calculé à partir de ces valeurs.
- Statut de tentative et date de soumission.
- Détail de correction uniquement si l’API l’autorise après soumission/clôture.
- Action de contestation si disponible et permise.
- Boutons « Retour aux épreuves » et « Classement ».

## 4. Classement
- Rang, participant/délégation, score homologué et statut.
- Afficher uniquement les résultats validés/homologués par l’API.
- Ne pas calculer localement le classement et ne pas afficher de résultats non homologués comme officiels.

## 5. Principes visuels
- Reprendre la palette et les composants de l’application (cartes, typographie, boutons, mode sombre).
- Style premium, sobre et dynamique : accent or pour progression/résultat, contraste accessible.
- Mise en page adaptative téléphone/tablette; zones tactiles généreuses.
- États explicites : chargement, erreur/réessai, hors connexion, tentative expirée et soumission en cours.

## 6. Intégration technique
- Réutiliser PageDetailCompetition, PageClassementsNationaux et les méthodes quiz de api.dart.
- La clé de correction demeure côté serveur; ne jamais embarquer la banque privée dans l’application participante.
- Le contenu de la banque doit être importé côté serveur par un mécanisme d’administration sécurisé.
- Avant livraison : tests Flutter, tests API de non-divulgation, contrôle des états de tentative et revue éditoriale des références bibliques.
