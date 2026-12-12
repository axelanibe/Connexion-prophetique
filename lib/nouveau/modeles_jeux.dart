// Modèles purs Jeux bibliques, lot du 11 déc. 2026.
// Règles validées par Axel : Plus, quiz gardé, football
// retiré, duels, défi de cellule, mode Paliers, verset
// exact après chaque réponse, réponse verrouillée sans
// retour arrière. Aucun argent, badge et connaissance.

/// Rubriques de la page Jeux bibliques dans Plus.
enum RubriqueJeux { quiz, personnages, versets, defiSemaine, duels, paliers }

/// Niveau de difficulté d'une question de la banque.
enum NiveauQuestion { debutant, moyen, avance }

/// Temps limite d'une question du mode Paliers, en secondes.
/// Questions 1 à 5 : 30. Questions 6 à 10 : 45. Puis 60.
int tempsLimitePalier(int rang) {
  if (rang <= 5) return 30;
  if (rang <= 10) return 45;
  return 60;
}

/// Niveau gardé après un échec ou un abandon en Paliers.
/// Paliers de sécurité aux questions 5 et 10.
int niveauGardePalier(int bonnesReponses) {
  if (bonnesReponses >= 10) return 10;
  if (bonnesReponses >= 5) return 5;
  return bonnesReponses;
}

/// Points de connaissance d'une partie Paliers terminée.
int pointsConnaissancePalier(int niveau) => niveau * 10;

/// Badge selon les points de connaissance cumulés.
String badgePourPoints(int points) {
  if (points >= 1000) return 'Sage de la Parole';
  if (points >= 500) return 'Connaisseur';
  if (points >= 200) return 'Apprenti';
  if (points >= 50) return 'Premier pas';
  return 'Débutant';
}

/// Niveau du membre selon ses points de connaissance.
int niveauMembreJeux(int points) {
  if (points < 50) return 1;
  if (points < 200) return 2;
  if (points < 500) return 3;
  if (points < 1000) return 4;
  return 5;
}

/// Gagnant d'un duel : score d'abord, temps total ensuite.
/// Renvoie 1, 2, ou 0 pour une égalité.
int gagnantDuel({
  required int score1,
  required int tempsMs1,
  required int score2,
  required int tempsMs2,
}) {
  if (score1 != score2) return score1 > score2 ? 1 : 2;
  if (tempsMs1 != tempsMs2) return tempsMs1 < tempsMs2 ? 1 : 2;
  return 0;
}

/// Moyenne d'un défi de cellule, par participant.
/// Minimum 5 participants pour être classé, sinon null.
double? moyenneDefiCellule(List<int> scores) {
  if (scores.length < 5) return null;
  final total = scores.fold<int>(0, (a, b) => a + b);
  return total / scores.length;
}

/// Invitation de duel encore valable, expiration 48 heures.
bool invitationDuelValable(DateTime creeeLe, DateTime maintenant) =>
    maintenant.isBefore(creeeLe.add(const Duration(hours: 48)));

/// Heures calmes des notifications jeux, 22 h à 7 h.
bool heuresCalmesJeux(DateTime heure) =>
    heure.hour >= 22 || heure.hour < 7;

/// Pourcentages anonymes de l'aide de la cellule.
/// Aucun nom, seulement la part de chaque choix.
Map<int, int> pourcentagesAideCellule(List<int> choix) {
  if (choix.isEmpty) return const {};
  final comptes = <int, int>{};
  for (final c in choix) {
    comptes[c] = (comptes[c] ?? 0) + 1;
  }
  return {
    for (final e in comptes.entries)
      e.key: (e.value * 100 / choix.length).round(),
  };
}

/// Série de jours joués, à partir des dates de parties.
/// Jour courant ou veille comptent comme série active.
int serieJoursJeux(List<DateTime> jours, DateTime maintenant) {
  if (jours.isEmpty) return 0;
  final ensemble = {
    for (final j in jours) DateTime(j.year, j.month, j.day),
  };
  var curseur = DateTime(maintenant.year, maintenant.month, maintenant.day);
  if (!ensemble.contains(curseur)) {
    curseur = curseur.subtract(const Duration(days: 1));
    if (!ensemble.contains(curseur)) return 0;
  }
  var serie = 0;
  while (ensemble.contains(curseur)) {
    serie++;
    curseur = curseur.subtract(const Duration(days: 1));
  }
  return serie;
}

/// Question servie par le serveur, sans la bonne réponse.
/// La correction, le verset exact et l'explication reviennent
/// après la réponse verrouillée.
class QuestionJeux {
  const QuestionJeux({
    required this.id,
    required this.enonce,
    required this.choix,
    this.theme = '',
    this.niveau = '',
    this.reference = '',
  });

  final String id;
  final String enonce;
  final List<String> choix;
  final String theme;
  final String niveau;
  final String reference;

  factory QuestionJeux.depuisJson(Map<String, dynamic> j) => QuestionJeux(
        id: '${j['id'] ?? ''}',
        enonce: '${j['enonce'] ?? j['question'] ?? ''}',
        choix: [
          for (final c in (j['choix'] as List? ?? const [])) '$c',
        ],
        theme: '${j['theme'] ?? ''}',
        niveau: '${j['niveau'] ?? ''}',
        reference: '${j['reference'] ?? ''}',
      );
}

/// Révélation après une réponse verrouillée.
/// Verset exact, référence et explication courte.
class RevelationJeux {
  const RevelationJeux({
    required this.bonne,
    required this.bonneReponse,
    required this.reference,
    required this.explication,
    this.score,
    this.termine = false,
  });

  final bool bonne;
  final int bonneReponse;
  final String reference;
  final String explication;
  final int? score;
  final bool termine;

  factory RevelationJeux.depuisJson(Map<String, dynamic> j) =>
      RevelationJeux(
        bonne: j['bonne'] == true,
        bonneReponse: (j['bonne_reponse'] as num?)?.toInt() ?? -1,
        reference: '${j['reference'] ?? ''}',
        explication: '${j['explication'] ?? ''}',
        score: (j['score'] as num?)?.toInt(),
        termine: j['termine'] == true,
      );
}
