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
- La route administrative `GET /competitions/:id/inscriptions` reste inchangée. Dans le détail, la liste complète (noms et matricules) n'est chargée et affichée qu'aux gestionnaires habilités; un membre ordinaire ne déclenche plus cette route protégée, qui pouvait provoquer un 403 et interrompre le chargement de son écran.
- Les tests d'intégration vérifient le filtrage des lectures personnelle et groupée par l'identifiant du membre connecté, ainsi que l'absence de jointure avec `membres`.

## Performance — point non encore résolu
- `_chargerMesCompetitions()` utilisait une requête personnelle par compétition. `GET /competitions/mes-inscriptions` remplace désormais cette séquence par un seul appel réseau et une seule requête SQL, strictement filtrée par `req.user.mid`; seuls les statuts `inscrit` et `confirme` sont conservés.
- L'endpoint personnel inclut les compétitions ouvertes, en cours et terminées. La liste « Mes compétitions » reste limitée aux épreuves ouvertes/en cours, tandis que « Mes résultats » conserve l'historique des épreuves terminées.
- `_chargerMesResultats()` conserve une lecture personnelle par compétition quiz, mais les exécute désormais par lots de six requêtes concurrentes au maximum pour réduire l'attente sans lancer une rafale illimitée.
- Dans le détail football, la recherche de l'équipe personnelle ne télécharge plus les effectifs équipe par équipe : `GET /competitions/:id/football/mon-equipe` renvoie l'équipe du membre et son effectif en un seul aller-retour, filtré par `req.user.mid` et soutenu par l'index unique des joueurs actifs `(competition_id, membre_id)`.
- Le chargement initial des saisons, événements, compétitions et délégations est parallélisé; dans le détail quiz, les questions et tentatives personnelles sont également lues en parallèle.
- Les statuts `inscrit` et `confirme` sont désormais acceptés par les routes quiz de lecture des questions et de démarrage d'une tentative; des tests d'intégration couvrent les deux parcours pour un membre confirmé.
- Les chargements des inscriptions et résultats distinguent désormais l'échec d'un résultat vide, affichent un état de chargement dédié et autorisent une nouvelle tentative. Les résultats partiels restent visibles lorsqu'une épreuve échoue.
- Ces éléments sont des causes plausibles de lenteur et d'affichage incomplet, mais leur contribution exacte n'a pas encore été mesurée. Ne pas les présenter comme cause unique sans mesure.

## Vérifications GitHub Actions
Pour le commit `a1e4cea11326aa39340e5364201d2c4a20ca0c11`, le workflow « Jeux & Compétitions — vérifications » (run 728) est terminé :
- `npm run test:competitions` : 114 tests réussis, 0 échec.
- `flutter analyze --no-fatal-infos --no-fatal-warnings` : aucun problème détecté.
- `flutter test` : 775 tests réussis.
- « Compatibilité des versions correctives (diagnostic) » : ignoré (skipped), donc non validé.

## Sécurité des dépendances — suivi distinct requis
- L'audit npm non bloquant relève `@fastify/jwt` 9.1.0 / `fast-jwt` 5.0.6 en critique; la correction proposée exige `@fastify/jwt` 10.2.9 (majeure).
- `nodemailer` 7.0.13 présente des avis de sévérité élevée; correction proposée : 10.6.3 (majeure).
- `zod` 3.25.76 présente un avis de sévérité élevée; correction proposée : 4.6.7 (majeure).
- `file-type` 20.5.0 présente un avis de sévérité modérée; correction proposée : 22.3.0 (majeure).
- Ces changements de versions majeures n'ont pas été appliqués dans la PR #51 afin d'éviter une migration non validée des API d'authentification, validation, fichiers et e-mail. Ils doivent faire l'objet d'une branche de sécurité isolée et de tests de compatibilité avant mise en production.

## Suite de l'audit
- Mesurer en conditions réelles les temps de chargement et le volume d'appels réseau; les optimisations de code réduisent les allers-retours mais ne remplacent pas une mesure de latence.
- Terminer l'audit des parcours Jouer, Palmarès, détail d'épreuve et organisation, y compris les permissions, les cas limites et les transitions d'état; le présent travail ne constitue pas encore un audit complet du module.

## État
- Le run 716 a validé les tests serveur ciblés et `flutter analyze`. Le run 714 a révélé une virgule manquante dans le code Dart; elle a été corrigée avant le run 716.
- Le N+1 des inscriptions personnelles est remplacé par un endpoint groupé. Les tentatives quiz sont chargées par lots bornés; les erreurs partielles sont visibles et réessayables.
- Le run 728 a validé les tests serveur (114/114), l'analyse Flutter et les tests Flutter complets (775/775); la liste nominative reste réservée aux gestionnaires.
- PR maintenue en brouillon; aucun merge ni déploiement.
