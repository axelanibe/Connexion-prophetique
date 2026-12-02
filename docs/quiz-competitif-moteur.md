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
Le module server-production/src/quiz_competitions.js ne dépend pas de la base ni du réseau et peut être testé isolément. La prochaine étape est l'intégration API : banque de questions privée, publication, ouverture/fermeture des sessions, tentatives horodatées et restitution des corrections uniquement après soumission. Les réponses correctes ne doivent jamais être incluses dans les payloads envoyés aux participants avant la clôture de leur tentative.

Cette tranche ne crée aucune table et ne modifie aucune donnée en base.
