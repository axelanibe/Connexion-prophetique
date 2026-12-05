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
- Le parcours « Mes compétitions » utilise désormais `GET /competitions/:id/mon-inscription`, qui exige un profil membre et filtre strictement par `competition_id` et `req.user.mid`. Il ne joint pas la table des membres et ne divulgue pas les autres inscriptions.
- La route administrative `GET /competitions/:id/inscriptions` reste inchangée pour les écrans de détail/gestion qui ont besoin de la liste complète.
- Le test d'intégration vérifie le membre retourné, les paramètres SQL [competitionId, membreId], le filtre `membre_id = $2` et l'absence de jointure avec `membres`.

## Performance — point non encore résolu
- `_chargerMesCompetitions()` utilisait une requête personnelle par compétition. Un endpoint `GET /competitions/mes-inscriptions`, filtré côté serveur par `req.user.mid`, remplace désormais cette séquence par un seul appel réseau et une seule requête SQL.
- `_chargerMesResultats()` conserve une lecture par compétition quiz, mais les exécute désormais par lots de six requêtes concurrentes au maximum pour réduire l'attente sans lancer une rafale illimitée.
- Les chargements des inscriptions et résultats distinguent désormais l'échec d'un résultat vide, affichent un état de chargement dédié et autorisent une nouvelle tentative. Les résultats partiels restent visibles lorsqu'une épreuve échoue.
- Ces éléments sont des causes plausibles de lenteur et d'affichage incomplet, mais leur contribution exacte n'a pas encore été mesurée. Ne pas les présenter comme cause unique sans mesure.

## Vérifications GitHub Actions
Pour le commit `23132fa2b364f756271c7bd98ca4eb9944e004b9`, le workflow « Jeux & Compétitions — vérifications » (run 709) est terminé :
- `npm run test:competitions` : succès.
- `flutter analyze --no-fatal-infos --no-fatal-warnings` : succès.
- « Compatibilité des versions correctives (diagnostic) » : ignoré (skipped), donc non validé.

## Suite de l'audit
- Mesurer les appels réseau et temps de chargement des parcours « Mes compétitions » et « Mes résultats ».
- Étudier un endpoint groupé strictement filtré par `req.user.mid` afin de supprimer le N+1 sans exposer les inscriptions d'autres membres.
- Corriger le traitement des erreurs/états de chargement pour distinguer liste vide, chargement partiel et échec réessayable.
- Poursuivre l'audit des parcours Jouer, Palmarès, détail d'épreuve et organisation; le présent travail ne constitue pas encore un audit complet du module.

## État
- Correctif d'accès personnel implémenté et contrôles CI ciblés réussis.
- Le N+1 du chargement des inscriptions personnelles est corrigé par un endpoint groupé. Le chargement des tentatives de quiz reste séquentiel et son traitement des erreurs doit encore être amélioré.
- PR maintenue en brouillon; aucun merge ni déploiement.
