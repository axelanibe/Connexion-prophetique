// Règles pures du match entre membres, sans Flutter ni serveur.
// Échelle de 10 niveaux, paliers sûrs 3 et 7, une mauvaise réponse
// termine la partie au dernier palier atteint. Le gagnant monte
// le plus haut, puis le meilleur score en cas d'égalité.
import 'dart:math' show Random;

/// Nombre de questions d'un match, et de niveaux sur l'échelle.
const int niveauxMatch = 10;

/// Paliers sûrs : une mauvaise réponse après un palier garde ce palier.
const List<int> paliersMatch = [3, 7];

/// Niveau final : si la partie se termine sans faute, le nombre de
/// bonnes réponses. Après une faute, le dernier palier sûr atteint,
/// ou 0 si aucun palier n'est atteint.
int niveauFinalMatch({required int bonnesReponses, required bool echoue}) {
  if (bonnesReponses < 0 || bonnesReponses > niveauxMatch) {
    throw ArgumentError('Bonnes réponses hors limites.');
  }
  if (!echoue) return bonnesReponses;
  var niveau = 0;
  for (final palier in paliersMatch) {
    if (bonnesReponses >= palier) niveau = palier;
  }
  return niveau;
}

/// Gagnant d'un match : 'defiant', 'defie', ou null pour une égalité.
String? gagnantMatch({
  required int niveauDefiant,
  required int scoreDefiant,
  required int niveauDefie,
  required int scoreDefie,
}) {
  if (niveauDefiant > niveauDefie) return 'defiant';
  if (niveauDefie > niveauDefiant) return 'defie';
  if (scoreDefiant > scoreDefie) return 'defiant';
  if (scoreDefie > scoreDefiant) return 'defie';
  return null;
}

/// Aide 50:50 : deux indices de mauvaises réponses à masquer.
/// Sans générateur, les deux premières mauvaises réponses, pour
/// les tests. En partie, un générateur aléatoire est passé.
List<int> indicesCinquanteCinquante(
  int bonneReponse,
  int nombreChoix, [
  Random? aleatoire,
]) {
  final mauvaises = [
    for (var i = 0; i < nombreChoix; i++)
      if (i != bonneReponse) i,
  ];
  if (aleatoire != null) mauvaises.shuffle(aleatoire);
  return mauvaises.take(2).toList();
}
