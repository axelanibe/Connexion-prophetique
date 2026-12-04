# Proposition UI — première passe

## Objectif
Améliorer la lisibilité et la cohérence de Connexion Prophétique sans refonte, suppression de fonctionnalités ni changement des règles métier. Palette de référence conservée : bleu nuit et or. Les changements UI restent isolés.

## Priorité 1 — thème clair/sombre
- Harmoniser progressivement les pages qui utilisent encore des couleurs fixes.
- Employer les tokens de `CouleursTheme` pour les surfaces, textes secondaires, bordures et accents, au niveau du composant.
- Ne pas faire de remplacement global de couleurs : boutons inversés, badges et états peuvent dépendre de couleurs fixes intentionnelles.
- Vérifier les paires texte/fond, états sélectionné/désactivé et contraste des statuts.

## Priorité 2 — Accueil
- Conserver recherche, stories, prière du jour, quiz, accès rapides, cotisation et activités.
- Clarifier la hiérarchie : titre de section, contenu, action secondaire; limiter les cartes concurrentes.
- Garder les sections conditionnelles masquées lorsque les données manquent.
- Contrôler le défilement, les marges de bas de page et les écrans étroits.

## Priorité 3 — tiroir et navigation
- Vérifier les libellés longs, la recherche locale, les zones tactiles et la lisibilité sur petits écrans.
- Préserver les cinq onglets principaux et les destinations existantes.
- Ne pas remplacer les destinations non branchées par du contenu fictif; distinguer clairement les pages neutres.

## Priorité 4 — pages métier
Ordre proposé : Compétitions, Camps, Cotisations, puis Profil et Connexion. Harmoniser cartes, titres, actions, formulaires et états sans modifier les parcours ni les contrats API.

## Logo
L'en-tête affiche actuellement un monogramme « CP » textuel. Plusieurs actifs sont présents dans le dépôt; ne pas en substituer un avant confirmation de l'actif officiel.

## Validation
Pour chaque lot : analyse Flutter, tests ciblés et vérification visuelle clair/sombre sur téléphone et Web. Le test Flutter « galerie, badge et page dédiée » (774 réussis, 1 échec signalé) reste explicitement hors périmètre et ne sera pas modifié dans cette passe.

## Réalisation de la première passe
- Tiroir : largeur responsive portée à 86 % de l'écran, plafonnée à 320 px (au lieu de 70 %, 272 px), pour éviter un tiroir trop étroit sur téléphone.
- Tiroir : fond des pastilles d'icônes raccordé au token `CouleursTheme.pastille`, afin qu'il suive le thème clair/sombre.
- Test widget ajouté dans `test/nouveau_t15_test.dart` pour verrouiller la largeur plafonnée à 320 px sur un écran de 390 px.
- Profil : champs, bordures, libellés, date vide et feuille de vérification du nouvel e-mail utilisent maintenant les couleurs du thème actif; la palette claire reste proche de la maquette et les surfaces/texte suivent le mode sombre.
- Test widget ajouté dans `test/nouveau_profil_t8_test.dart` pour vérifier le fond des champs et la couleur du libellé en mode sombre.
- Connexion : filtres sélectionnés en or avec texte bleu nuit en mode sombre; en mode clair, le bleu nuit et le texte blanc sont conservés.
- Test widget ajouté dans `test/nouveau_connexion_t3_test.dart` pour verrouiller le contraste du filtre sélectionné en mode sombre.

## Reste à traiter
- Revue visuelle réelle sur appareils et Web : non effectuée depuis GitHub seul.
- Accueil : bascule vérifiée dans `racine.dart` vers `PageAccueil` et prise en charge du thème sombre confirmée dans `coquille.dart`. Les pastilles d'icônes des quatre accès rapides utilisent désormais une surface sombre et un accent or en mode sombre; le rendu clair reste inchangé.
- Test ajouté dans `test/nouveau_accueil_t2_test.dart` pour vérifier les quatre accès rapides et les couleurs de la pastille en thème sombre.
- CI : le test T2 de l'accueil est ajouté aux tests UI ciblés.
- Connexion : première correction de contraste appliquée aux filtres; audit des autres composants encore nécessaire.
- Compétitions, Camps et Cotisations : harmonisation visuelle à poursuivre.
- Validation CI du commit de code `bb15bacf3268598e6a6b589a713fd3eeb7665c05` : analyse Flutter réussie, 46 tests widget ciblés réussis et tests API Jeux & Compétitions réussis. Workflow GitHub Actions #678 terminé avec succès le 4 décembre 2026.

Aucune fusion dans `main`, migration ou déploiement sans validation explicite.


## Validation de la deuxième passe — 4 décembre 2026
- Workflow GitHub Actions #682 : [résultat](https://github.com/axelanibe/Connexion-prophetique/actions/runs/47349609601), terminé avec succès.
- Analyse Flutter : `No issues found!` (20,9 s).
- Tests UI ciblés : **55 tests réussis**, dont le nouveau test des accès rapides en mode sombre.
- Tests API Jeux & Compétitions : réussis.
- Aucun changement de routes, de permissions, de données ou de règles métier.


## Troisième passe — pages métier (4 décembre 2026)
- Camps : surfaces de cartes, titres, libellés secondaires et détails utilisent les couleurs de CouleursTheme; la carte sombre dédiée aux retraites et les couleurs inversées des boutons sont conservées volontairement.
- Compétitions : cartes, bordures, titres, libellés secondaires, accent de discipline et états d'erreur suivent le thème actif.
- Cotisations : cartes de paiements, libellés, montants et détails suivent le thème actif; les couleurs de statut restent sémantiques.
- Tests ajoutés : adaptation sombre de Camps dans test/nouveau_t20_test.dart et de Mes paiements dans test/nouveau_t14_test.dart.
- Le workflow CI exécute désormais également ces deux fichiers de tests. Le workflow GitHub Actions #695, sur le dernier commit `e01cb0f7c491c73f035539a3d5d7dfe82aba191f`, est terminé avec succès : analyse Flutter réussie, **82 tests UI réussis** et tests API Jeux & Compétitions réussis.
- Aucun changement des règles d'inscription, paiements, contrats API, permissions, résultats ou homologation.
