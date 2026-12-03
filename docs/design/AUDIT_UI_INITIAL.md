# Audit UI — Connexion Prophétique

**Branche auditée :** `feature/jeux-competitions-foundation`  
**Date :** 3 décembre 2026  
**Statut :** audit initial du code source, sans exécution Flutter locale.

## Résumé

La nouvelle interface dispose déjà d'une base structurée : une racine applicative dédiée, une coquille commune, une palette centralisée, un accueil alimenté par les services existants, ainsi que des pages dédiées à plusieurs modules. Il n'est donc pas recommandé de reconstruire l'application. La stratégie retenue est une amélioration progressive et non destructive.

## Éléments confirmés dans le code

- `lib/nouveau/racine.dart` orchestre les services et fournit les données réelles à la coquille.
- `lib/nouveau/coquille.dart` centralise l'en-tête, le tiroir et les cinq destinations principales : Accueil, Bible, Connexion, Librairie et Plus.
- `lib/nouveau/page_accueil.dart` prévoit recherche globale, stories, prière du jour, quiz, accès rapides et activités à venir. Les contenus conditionnels sont masqués lorsqu'ils ne disposent pas de données.
- `lib/nouveau/palette.dart` centralise les couleurs bleu nuit, or et papier ainsi que les couleurs du mode sombre.
- `lib/nouveau/theme_sombre.dart` précise que le mode sombre ne couvre actuellement que les écrans déjà convertis ; les autres écrans restent en clair.
- `lib/nouveau/destinations.dart` recense les destinations secondaires. La coquille conserve un écran neutre pour les destinations qui ne disposent pas encore d'une page dédiée.

## Correctif appliqué

**Écran neutre et contraste du thème :** `lib/nouveau/page_neutre.dart` utilisait une couleur bleu nuit fixe. Sur fond sombre, le titre pouvait manquer de contraste. La couleur utilise désormais `CouleursTheme.encre(context)`, qui suit le thème actif. Un padding et un centrage du texte améliorent aussi l'affichage des titres longs.

Ce correctif ne modifie ni navigation, ni règles métier, ni données, ni permissions.

## Priorités de l'audit détaillé

### P0 — Cohérence visuelle et accessibilité
- Vérifier le contraste de chaque écran en clair et en sombre.
- Remplacer les couleurs fixes par les tokens de `CouleursTheme` lorsqu'un écran doit suivre le thème.
- Vérifier les titres longs, les débordements, les zones tactiles et les tailles de texte.

### P1 — Navigation et adaptation des écrans
- Vérifier les cinq onglets, l'ouverture de la messagerie depuis l'en-tête et le tiroir.
- Vérifier le comportement du tiroir et des contenus sur petits écrans, tablettes et web.
- Identifier les destinations qui affichent encore volontairement `PageNeutre` et les distinguer clairement des pages fonctionnelles.

### P2 — Écrans métier
- Accueil : vérifier les états chargement, vide, erreur et données disponibles.
- Connexion : vérifier fil, détail, profil, réactions et actions de publication.
- Jeux & Compétitions : vérifier listes, détails, inscriptions et classements sur les données existantes.
- Profil, messagerie, Bible, librairie et événements : vérifier cohérence visuelle sans changer leurs contrats fonctionnels.

### P3 — Validation technique
- Exécuter `flutter analyze`, les tests disponibles et les builds ciblés iOS, Android et Web dans un environnement Flutter.
- Tester le mode clair/sombre et les tailles d'écran réelles.
- Rapporter les avertissements et erreurs sans prétendre à une validation si les commandes n'ont pas été exécutées.

## Limites de cette passe

L'accès GitHub permet ici d'inspecter et de modifier les fichiers, mais ne fournit pas à lui seul un environnement d'exécution Flutter. Aucun résultat de compilation, d'analyse statique ou de test automatisé n'est donc revendiqué dans ce rapport.

## Garde-fous

- Conserver les fonctionnalités, routes, rôles, permissions, données et paiements.
- Ne pas remplacer le logo officiel par un symbole de maquette.
- Traiter les exemples graphiques comme des placeholders, jamais comme des données réelles.
- Pas de migration, suppression, fusion vers la branche principale ou déploiement sans validation explicite.

## Constat complémentaire — navigation et identité

- La coquille affiche actuellement un monogramme circulaire « CP » dans l'en-tête. Il faut le comparer au fichier du logo officiel déjà validé dans le projet avant toute modification. Aucun remplacement n'a été fait, faute d'avoir confirmé le chemin et la variante exacte de l'actif officiel.
- Le routage de `NouvelleCoquille._pagePour` utilise `PageNeutre` comme repli lorsqu'une destination n'a pas de widget fourni. Ce comportement évite d'afficher de fausses données, mais l'audit écran par écran doit recenser les destinations concernées et confirmer lesquelles sont réellement branchées dans `RacineNouvelle`.
- Le mode sombre reste partiel : la coquille limite explicitement l'application du thème sombre aux écrans convertis. La conversion doit donc se faire page par page, sans appliquer brutalement le thème à des écrans qui utilisent encore des couleurs codées en dur.
- Dans la carte « Prière du jour », l'action « Voir la carte du verset » a été convertie en `TextButton` avec une zone tactile minimale de 40 px. Cela fournit une sémantique de bouton et une cible plus accessible qu'un simple `GestureDetector`, tout en conservant le libellé et l'action.

