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

## Vérification du branchement des destinations

Contrôle croisé de `DestinationNouvelle`, de `NouvelleCoquille._pagePour` et des arguments fournis par `RacineNouvelle` :

- Les cinq onglets principaux sont bien alimentés par la racine : Accueil, Bible, Connexion, Librairie et Plus.
- Les destinations métier suivantes reçoivent un écran depuis la racine : profil, carte, chaîne de prière, suivi/parrainage, opportunité, documents, croissance, journal, méditation, aide, fonctions, abonnement, à propos, galerie, espace structure, structure, établissements, cotisations, élections, compétitions, parole vivante, camps, don et entraide, démarche, présences, résultats scolaires, notifications et messagerie.
- Les paramètres sont construits directement dans la coquille ; Plus est également construit directement dans la coquille.
- L'entrée `bureau` existe dans l'énumération, mais aucun appel à `DestinationNouvelle.bureau` n'a été trouvé. Le bureau est actuellement ouvert depuis « À propos » par une route dédiée (`MaterialPageRoute`), et non par le routeur de destinations. Ce n'est donc pas une page neutre atteignable via le parcours normal repéré, mais une destination redondante/inutilisée à clarifier avant toute suppression ou refactorisation.
- Le repli `PageNeutre` demeure une protection pour toute destination dont le widget n'est pas fourni. Ne pas le remplacer par du contenu fictif.

## Identité visuelle — actifs à confirmer

Le dépôt contient et déclare dans `pubspec.yaml` plusieurs variantes d'identité (`assets/logo.png`, `assets/logo_entete.jpg`, `assets/logo_bleu.png`, `assets/cp_monogram.png`). Les noms de fichiers seuls ne permettent pas d'identifier avec certitude le logo officiel validé. L'en-tête actuel dessine un « CP » en texte. Aucune substitution n'a été effectuée : il faut comparer visuellement les fichiers avec le logo officiel confirmé avant de choisir l'actif exact.

## Deuxième passe — écrans métier et mode sombre

Inspection ciblée de `page_competitions.dart`, `page_camps.dart` et `page_cotisations.dart` (branche de travail) :

- **Jeux & Compétitions — priorité élevée :** plusieurs styles restent codés en dur (`Colors.black54`, `Colors.white`, `PaletteNouvelle.bleuNuit`, bordures gris clair et or fixe). Sur un thème sombre, ces couleurs peuvent réduire le contraste ou conserver des surfaces claires. La page doit être convertie par zones, en distinguant textes secondaires, surfaces, bordures, états et actions.
- **Camps — priorité élevée :** présence de plusieurs couleurs fixes bleu nuit, blanc, gris clair et fonds sombres. Certaines sont des couleurs de contenu sur fond de carte ou de bouton ; il faut examiner chaque widget avant de remplacer les valeurs afin de préserver les contrastes et les états visuels.
- **Cotisations — priorité moyenne :** plusieurs textes et couleurs de statut utilisent encore des valeurs fixes. Vérifier particulièrement les statuts de paiement et les actions de facture en thème sombre.

### Décision technique

Ne pas appliquer une substitution globale de `Colors.white` ou `PaletteNouvelle.bleuNuit` : ces valeurs peuvent être intentionnelles sur des boutons ou des surfaces inversées. La conversion doit utiliser les tokens `CouleursTheme` au niveau du widget, avec vérification de la paire fond/texte. Aucun changement métier, de paiement ou de permission n'est nécessaire pour cette harmonisation.

### Limite de validation

Cette passe est une inspection statique du code GitHub. Aucun rendu Flutter, test widget, analyse statique ou build n'a été exécuté dans cet environnement.
