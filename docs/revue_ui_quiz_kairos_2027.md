# Revue UI — Jeux & compétitions (branche isolée)

## État constaté dans le code
Le fichier `lib/nouveau/page_detail_competition.dart` contient déjà un écran fonctionnel de détail : chargement des données, inscriptions, quiz, administration des questions, chronomètre, soumission, contestations, homologation et football. Il ne s'agit donc pas d'un écran vierge à remplacer.

## Points à préserver
- Les parcours métier existants (quiz, inscriptions, homologation et football).
- Le contrôle des rôits côté serveur et la séparation des données d'administration.
- Le retrait de `reponse_correcte` et `reponses_acceptees` des questions administrateur avant affichage dans la liste publique.
- Le chronomètre et la soumission via les méthodes API existantes.
- Les actions de contestation et de décision administrative.

## Ajustements visuels proposés pour la maquette intégrée
1. **En-tête de compétition** : hiérarchie claire titre / discipline / saison / délégation, avec statut en badge discret.
2. **Résumé du quiz** : nombre de questions, durée et état de publication réunis dans un bloc; ne montrer que les métadonnées réellement renvoyées par l’API.
3. **Démarrage** : carte d’appel à l’action distincte, état désactivé explicite si aucune question n’est publiée.
4. **Question en cours** : progression « Question n/N », minuterie lisible, énoncé dans une carte, choix en grandes zones tactiles et état sélectionné contrasté.
5. **Administration** : séparer visuellement la banque et les questions publiées; conserver l’édition/la suppression verrouillées après le début d’une tentative.
6. **Résultat et contestation** : résumé de score et accès à la contestation clairement séparés; ne pas afficher la clé de correction avant soumission.
7. **Accessibilité** : zones tactiles confortables, textes adaptatifs, contraste suffisant et messages d’erreur contextualisés.

## Limite de cette revue
Ceci est une revue du code source consulté et une direction de maquette, pas une capture d’écran ni une maquette Flutter déjà exécutée. Les durées, limites de questions et éléments de score ne doivent être affichés que s’ils sont effectivement fournis par le modèle/API.
