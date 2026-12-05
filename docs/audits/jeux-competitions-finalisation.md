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

## Constat confirmé — chargement « Mes compétitions »
- `_chargerMesCompetitions()` parcourt les compétitions ouvertes/en cours et attend `fetchInscriptionsCompetition(id)` dans une boucle séquentielle.
- Chaque requête retourne la liste d'inscriptions d'une épreuve; le client ne dispose pas ici d'un endpoint groupé « mes inscriptions ».
- Les erreurs par épreuve sont avalées, puis `_mesCompetitionsChargees` passe à `true` : une panne partielle peut donc être présentée comme une liste vide et ne sera pas réessayée durant la vie de cette page.
- `_chargerMesResultats()` répète aussi des appels séquentiels `fetchMesTentativesQuiz(id)` pour chaque compétition quiz.
- C'est un coût N+1 et un risque d'affichage incomplet; sa contribution exacte à la lenteur doit être mesurée. Je ne le présente pas encore comme cause unique.

## Prochaine vérification
Examiner les handlers serveur et les tests pour confirmer la portée d'accès de la route d'inscriptions (liste complète ou filtrée), puis choisir une correction sûre : endpoint groupé côté serveur si le contrat le permet, ou concurrence bornée côté client avec gestion explicite des échecs. Ne pas exposer les inscriptions d'autres membres ni modifier les règles d'homologation.

## État
Audit initial en cours. Aucun correctif fonctionnel appliqué à ce stade.
