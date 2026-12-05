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

## Premier point à examiner
Le chargement de « Mes compétitions » effectue une requête d'inscriptions séquentielle pour chaque épreuve ouverte/en cours. Mesurer et vérifier le coût et le comportement avant toute modification; ne pas présumer que c'est la cause de lenteur sans test.

## État
Audit initial commencé. Aucun correctif fonctionnel appliqué à ce stade.
