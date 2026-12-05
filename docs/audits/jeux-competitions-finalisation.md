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

## Constat d'accès à vérifier/corriger
- La route GET `/competitions/:id/inscriptions` appelle `exigerPerimetre(..., 'competitions.lire', ...)` avant de retourner toutes les inscriptions de l'épreuve, avec nom complet et matricule.
- Le client l'utilise pour déterminer si l'utilisateur courant est inscrit. Or ce parcours concerne aussi un membre ordinaire; le garde-fou de périmètre est administratif et peut répondre 403. Il faut confirmer dans les tests et la définition des nominations, puis séparer une route « mon inscription » de la liste administrative plutôt que d'élargir l'accès à la liste complète.
- Ce point est potentiellement plus important que la seule latence : une erreur par compétition est actuellement avalée par le client, ce qui peut masquer l'échec et afficher une liste vide.

## Prochaine vérification
Lire les tests d'intégration et les règles de nomination pour établir le comportement attendu des membres ordinaires. Puis proposer une route minimale « mon inscription » ou un endpoint groupé strictement filtré par `req.user.mid`, avec tests d'accès; ne pas exposer les inscriptions d'autres membres ni modifier les règles d'homologation.

## État
Audit serveur/client avancé; aucun correctif fonctionnel appliqué à ce stade.
