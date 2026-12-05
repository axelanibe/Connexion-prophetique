# Jeux et Compétitions — audit et finalisation

## Cadre
- Branche de travail isolée : `audit/jeux-competitions-finalisation`
- Base : `main` après fusion de la PR #50
- Aucun merge ni déploiement sans validation explicite.
- Périmètre : module Jeux et Compétitions uniquement; préserver les fonctionnalités existantes.

## Méthode
1. Auditer les parcours Jouer, Compétitions, Palmarès, détail d'épreuve et organisation.
2. Vérifier les contrats API, autorisations, états de chargement/erreur et cas limites.
3. Corriger par lots ciblés et ajouter/adapter les tests.
4. Vérifier analyse Flutter et tests pertinents; consigner les résultats réels.
5. Garder cette PR en brouillon jusqu'à validation finale.

## Constat — « Mes compétitions » et accès aux inscriptions
- Le chargement initial parcourait les compétitions ouvertes/en cours et appelait séquentiellement la liste complète des inscriptions pour déterminer si le membre courant était inscrit.
- Cette route de liste est destinée aux responsables nommés et expose les informations des participants nécessaires à la gestion. L'utiliser dans le parcours d'un membre ordinaire créait un risque de refus 403; les erreurs étant absorbées, l'écran pouvait afficher une liste vide ou incomplète.
- Le parcours « Mes compétitions » utilise désormais `GET /competitions/mes-inscriptions`, qui exige un profil membre et filtre strictement par `req.user.mid`. La requête ne joint pas la table des membres et ne divulgue pas les autres inscriptions.
- L'endpoint individuel `GET /competitions/:id/mon-inscription` reste disponible; l'endpoint groupé évite de l'appeler une fois par épreuve.
- La route administrative `GET /competitions/:id/inscriptions` reste inchangée pour les écrans de détail/gestion qui ont besoin de la liste complète.
- Les tests d'intégration vérifient le filtrage des lectures personnelle et groupée par l'identifiant du membre connecté, ainsi que l'absence de jointure avec `membres`.

## Performance — point non encore résolu
- `_chargerMesCompetitions()` utilisait une requête personnelle par compétition. Un endpoint `GET /competitions/mes-inscriptions`, filtré côté serveur par `req.user.mid`, remplace désormais cette séquence par un seul appel réseau et une seule requête SQL.
- `_chargerMesResultats()` conserve une lecture personnelle par compétition quiz, mais les exécute désormais par lots de six requêtes concurrentes au maximum pour réduire l'attente sans lancer une rafale illimitée.
- Les chargements des inscriptions et résultats distinguent désormais l'échec d'un résultat vide, affichent un état de chargement dédié et autorisent une nouvelle tentative. Les résultats partiels restent visibles lorsqu'une épreuve échoue.
- Ces éléments sont des causes plausibles de lenteur et d'affichage incomplet, mais leur contribution exacte n'a pas encore été mesurée. Ne pas les présenter comme cause unique sans mesure.

## Vérifications GitHub Actions
Pour le commit `c6a68d26502e914d2cf432e3db08364390c72b74`, le workflow « Jeux & Compétitions — vérifications » (run 713) est terminé :
- `npm run test:competitions` : succès.
- `flutter analyze --no-fatal-infos --no-fatal-warnings` : succès.
- « Compatibilité des versions correctives (diagnostic) » : ignoré (skipped), donc non validé.

## Suite de l'audit
- Mesurer en conditions réelles les temps de chargement et le volume d'appels réseau; les optimisations de code réduisent les allers-retours mais ne remplacent pas une mesure de latence.
- Auditer les parcours Jouer, Palmarès, détail d'épreuve et organisation, y compris les permissions, les cas limites et les transitions d'état.
- Poursuivre l'audit des parcours Jouer, Palmarès, détail d'épreuve et organisation; le présent travail ne constitue pas encore un audit complet du module.

## État
- Le correctif d'accès personnel est implémenté; le run 713 a validé les tests serveur ciblés et l'analyse Flutter.
- Le N+1 des inscriptions personnelles est remplacé par un endpoint groupé. Les tentatives quiz sont chargées par lots bornés; les erreurs partielles sont visibles et réessayables.
- Le run 714, qui vérifie ces derniers changements, est en cours au moment de cette mise à jour.
- PR maintenue en brouillon; aucun merge ni déploiement.
