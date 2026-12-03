# Connexion Prophétique — Référence visuelle de l’interface

**Statut :** référence visuelle approuvée pour guider les prochaines évolutions UI.  
**Périmètre de cette validation :** direction artistique et principes d’interface uniquement. Ce document ne vaut pas autorisation de supprimer, remplacer ou réorganiser des fonctionnalités, routes, rôles, permissions ou données existantes.

## 1. Direction artistique

- Univers : communautaire, spirituel, moderne et premium.
- Palette principale existante à conserver : bleu nuit **#0B1F3A**, or **#D4A72C**, blanc cassé **#F5F6FA**.
- Conserver les couleurs et tokens déjà définis pour le mode sombre ; assurer une vraie lisibilité dans les deux thèmes.
- Utiliser l’or comme accent (actions principales, états actifs, repères), pas comme couleur de fond dominante.
- Privilégier des surfaces claires, des cartes aérées, des rayons cohérents, une typographie très lisible et une hiérarchie visuelle nette.
- Respecter le logo officiel fourni et ses proportions. Ne pas le redessiner, le simplifier, le recolorer ou le remplacer par le monogramme provisoire de la maquette.

## 2. Principes de navigation

La maquette est une référence de présentation, pas une nouvelle arborescence imposée. Préserver les routes et la navigation déjà en place. Améliorer progressivement la clarté des accès à l’accueil, la Bible, la communauté, la messagerie, la librairie, les activités et les compétitions sans créer de doublons ni retirer d’entrée existante.

Sur mobile, conserver une navigation basse compacte et un accès secondaire organisé. Sur tablette et web, adapter la même architecture à l’espace disponible (navigation latérale ou disposition élargie si compatible avec la structure existante).

## 3. Écrans de référence

1. **Accueil** — salutation, recherche, raccourcis utiles, contenu spirituel du jour, activités à venir et accès aux espaces communautaires. Prioriser les informations réellement disponibles.
2. **Communauté** — fil d’actualités lisible, publications, réactions et commentaires avec états de chargement et états vides explicites.
3. **Jeux et compétitions** — catégories, compétitions actives, statut d’inscription, classement et accès aux détails. Réutiliser les règles métier et données existantes ; ne pas inventer de résultats.
4. **Profil** — photo, informations du membre, structure et actions de modification selon les permissions existantes.
5. **Messagerie** — liste des conversations, indicateurs non lus, recherche et accès aux détails du contact ou du groupe. Garder la messagerie distincte des autres flux.
6. **Bible** — lecture confortable, choix du livre/chapitre et commandes adaptées au mobile.
7. **Événements** — calendrier ou liste, détails, inscription et informations pratiques selon les modules existants.
8. **Plus / Menu** — regrouper les fonctions secondaires sans masquer les fonctions fréquemment utilisées.

## 4. Composants et comportements

- Cartes cohérentes avec titres, sous-titres, icônes et zones tactiles suffisamment grandes.
- Boutons primaires bleu nuit ou or selon le contraste ; actions secondaires discrètes.
- États systématiques : chargement, vide, erreur, succès, désactivé et accès refusé.
- Formulaires avec libellés visibles, validation compréhensible et conservation des saisies en cas d’erreur lorsque possible.
- Notifications et badges non lus sobres ; éviter la surcharge visuelle.
- Animations courtes et fonctionnelles, avec respect des préférences de réduction des animations.
- Contrastes accessibles, tailles de texte adaptables et cibles tactiles adaptées.

## 5. Règles de contenu de la maquette

Les noms, photos, matricules, équipes, chiffres, événements et exemples visibles dans la planche graphique sont **fictifs et illustratifs**. Ils ne doivent pas être intégrés comme données réelles. Les écrans doivent être alimentés par les modèles et services déjà présents dans l’application.

## 6. Méthode d’intégration

1. Auditer les écrans et composants existants avant chaque intervention.
2. Comparer chaque écran réel à cette référence et identifier les écarts précis.
3. Corriger par petites étapes réversibles, en réutilisant les composants et tokens existants.
4. Préserver les fonctionnalités, routes, permissions, rôles, paiements et données.
5. Vérifier les variantes mobile, tablette, web et mode sombre.
6. Exécuter les contrôles Flutter/tests disponibles et signaler clairement tout contrôle non exécuté.
7. Ne pas fusionner sur la branche principale et ne pas déployer sans validation explicite.

## 7. Hors périmètre de cette approbation

Cette approbation ne constitue pas une autorisation de refonte globale, de migration, de suppression de code, de modification des règles métier, de changement de logo, de fusion ou de déploiement. Toute modification fonctionnelle importante doit être présentée et validée séparément.
