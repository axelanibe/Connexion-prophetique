// Cours bibliques structurés, lot 5, 11 déc. 2026 nuit,
// maquette validée. Thèmes, leçons courtes, progression par
// thème et totale, leçons cochées, suivantes verrouillées,
// verset Louis Segond 1910 en français et King James en
// anglais selon la langue, référence exacte, quiz de trois
// questions avec retour et référence, deux bonnes réponses
// valident la leçon.
//
// Contenu d'exemple, signalé à valider par la structure :
// aucun enseignement officiel n'est inventé ici. Le résumé
// dit seulement de lire le verset et de répondre au quiz.
// Le champ commentaireValide est l'emplacement prêt pour le
// commentaire validé par la structure, vide tant qu'elle ne
// l'a pas fourni. Les questions portent sur le texte du
// verset cité, leur référence est exacte.
import '../i18n.dart';

/// Référence exacte d'un verset : livre 0 à 65 dans l'ordre
/// canonique, chapitre et verset à partir de 1. Le texte
/// vient de la Bible embarquée, jamais d'ici.
class ReferenceBiblique {
  const ReferenceBiblique(this.livre, this.chapitre, this.verset);
  final int livre;
  final int chapitre;
  final int verset;
}

/// Une question du quiz d'une leçon, avec la référence qui
/// donne la réponse, pour le retour après chaque réponse.
class QuestionCours {
  const QuestionCours({
    required String question,
    required List<String> choix,
    required this.bonneReponse,
    required this.reference,
  })  : _question = question,
        _choix = choix;
  final String _question;
  final List<String> _choix;

  /// Index du bon choix, 0 à choix.length moins 1.
  final int bonneReponse;
  final ReferenceBiblique reference;

  String get question => tr(_question);
  List<String> get choix => _choix.map(tr).toList();
}

/// Une leçon courte : un verset, un résumé d'exemple à
/// valider, trois questions.
class LeconCours {
  const LeconCours({
    required this.id,
    required String titre,
    required this.reference,
    required this.questions,
    this.exempleAValider = true,
    this.commentaireValide,
  }) : _titre = titre;
  final String id;
  final String _titre;
  final ReferenceBiblique reference;
  final List<QuestionCours> questions;

  /// Vrai tant que la structure n'a pas validé le contenu :
  /// la page le signale, sans présenter l'exemple comme un
  /// enseignement officiel.
  final bool exempleAValider;

  /// Commentaire validé par la structure, prêt à recevoir
  /// son texte. Nul tant qu'elle ne l'a pas fourni, la page
  /// affiche alors l'attente, jamais un texte inventé.
  final String? commentaireValide;

  String get titre => tr(_titre);

  /// Résumé d'exemple, même consigne pour chaque leçon tant
  /// que la structure n'a pas validé de contenu propre.
  String get resume =>
      tr('Contenu d’exemple à valider par la structure. Lis le verset, '
          'puis réponds aux trois questions.');
}

/// Un thème de cours et ses leçons, dans l'ordre : la
/// suivante se débloque quand la précédente est validée.
class ThemeCours {
  const ThemeCours({
    required this.id,
    required String titre,
    required this.lecons,
  }) : _titre = titre;
  final String id;
  final String _titre;
  final List<LeconCours> lecons;

  String get titre => tr(_titre);
}

/// Catalogue d'exemple, à valider par la structure. Les
/// identifiants sont stables : la progression serveur les
/// garde tels quels, le serveur connaît le même ordre.
const themesCoursBibliques = <ThemeCours>[
  ThemeCours(
    id: 'decouvrir-bible',
    titre: 'Découvrir la Bible',
    lecons: [
      LeconCours(
        id: 'decouvrir-1',
        titre: 'Au commencement',
        reference: ReferenceBiblique(0, 1, 1),
        questions: [
          QuestionCours(
            question: 'Selon Genèse 1:1, qui créa les cieux et la terre ?',
            choix: ['Dieu', 'Moïse', 'Abraham'],
            bonneReponse: 0,
            reference: ReferenceBiblique(0, 1, 1),
          ),
          QuestionCours(
            question: 'Selon Genèse 1:1, que créa Dieu au commencement ?',
            choix: ['Un temple', 'Les cieux et la terre', 'Une ville'],
            bonneReponse: 1,
            reference: ReferenceBiblique(0, 1, 1),
          ),
          QuestionCours(
            question: 'Quel livre ouvre la Bible ?',
            choix: ['Exode', 'Psaumes', 'Genèse'],
            bonneReponse: 2,
            reference: ReferenceBiblique(0, 1, 1),
          ),
        ],
      ),
      LeconCours(
        id: 'decouvrir-2',
        titre: 'La Parole au commencement',
        reference: ReferenceBiblique(42, 1, 1),
        questions: [
          QuestionCours(
            question: 'Selon Jean 1:1, qu’était la Parole au commencement ?',
            choix: [
              'Elle était Dieu',
              'Elle était un ange',
              'Elle était un livre'
            ],
            bonneReponse: 0,
            reference: ReferenceBiblique(42, 1, 1),
          ),
          QuestionCours(
            question: 'Selon Jean 1:1, avec qui était la Parole ?',
            choix: ['Avec Moïse', 'Avec Jean', 'Avec Dieu'],
            bonneReponse: 2,
            reference: ReferenceBiblique(42, 1, 1),
          ),
          QuestionCours(
            question: 'Dans quel évangile se trouve Jean 1:1 ?',
            choix: ['Marc', 'Jean', 'Luc'],
            bonneReponse: 1,
            reference: ReferenceBiblique(42, 1, 1),
          ),
        ],
      ),
    ],
  ),
  ThemeCours(
    id: 'priere',
    titre: 'Prière',
    lecons: [
      LeconCours(
        id: 'priere-1',
        titre: 'Présenter ses besoins à Dieu',
        reference: ReferenceBiblique(49, 4, 6),
        questions: [
          QuestionCours(
            question:
                'Selon Philippiens 4:6, comment présenter ses besoins à Dieu ?',
            choix: [
              'Par des prières et des supplications',
              'Par un paiement',
              'Par un voyage',
            ],
            bonneReponse: 0,
            reference: ReferenceBiblique(49, 4, 6),
          ),
          QuestionCours(
            question:
                'Selon Philippiens 4:6, avec quoi accompagner ses prières ?',
            choix: ['Des inquiétudes', 'Des actions de grâces', 'Des dons'],
            bonneReponse: 1,
            reference: ReferenceBiblique(49, 4, 6),
          ),
          QuestionCours(
            question:
                'Selon Philippiens 4:6, de quoi ne faut-il pas s’inquiéter ?',
            choix: ['De la prière', 'Des actions de grâces', 'De rien'],
            bonneReponse: 2,
            reference: ReferenceBiblique(49, 4, 6),
          ),
        ],
      ),
      LeconCours(
        id: 'priere-2',
        titre: 'Chercher d’abord le royaume',
        reference: ReferenceBiblique(39, 6, 33),
        questions: [
          QuestionCours(
            question: 'Selon Matthieu 6:33, que chercher premièrement ?',
            choix: [
              'Le royaume et la justice de Dieu',
              'Les richesses',
              'La renommée',
            ],
            bonneReponse: 0,
            reference: ReferenceBiblique(39, 6, 33),
          ),
          QuestionCours(
            question: 'Selon Matthieu 6:33, que sera donné par-dessus ?',
            choix: ['Un camp', 'Une carte', 'Toutes ces choses'],
            bonneReponse: 2,
            reference: ReferenceBiblique(39, 6, 33),
          ),
          QuestionCours(
            question: 'Dans quel évangile se trouve Matthieu 6:33 ?',
            choix: ['Jean', 'Matthieu', 'Marc'],
            bonneReponse: 1,
            reference: ReferenceBiblique(39, 6, 33),
          ),
        ],
      ),
      LeconCours(
        id: 'priere-3',
        titre: 'Persévérer dans la prière',
        reference: ReferenceBiblique(41, 18, 1),
        questions: [
          QuestionCours(
            question:
                'Selon Luc 18:1, que faut-il faire sans se relâcher ?',
            choix: ['Toujours prier', 'Toujours dormir', 'Toujours partir'],
            bonneReponse: 0,
            reference: ReferenceBiblique(41, 18, 1),
          ),
          QuestionCours(
            question:
                'Selon Colossiens 4:2, comment veiller dans la prière ?',
            choix: [
              'Avec inquiétude',
              'Avec actions de grâces',
              'Avec précipitation',
            ],
            bonneReponse: 1,
            reference: ReferenceBiblique(50, 4, 2),
          ),
          QuestionCours(
            question:
                'Selon Romains 12:12, dans quoi faut-il persévérer ?',
            choix: ['Dans la prière', 'Dans la plainte', 'Dans le silence'],
            bonneReponse: 0,
            reference: ReferenceBiblique(44, 12, 12),
          ),
        ],
      ),
    ],
  ),
  ThemeCours(
    id: 'confiance',
    titre: 'Foi et confiance',
    lecons: [
      LeconCours(
        id: 'confiance-1',
        titre: 'L’Éternel est mon berger',
        reference: ReferenceBiblique(18, 23, 1),
        questions: [
          QuestionCours(
            question: 'Selon Psaume 23:1, qui est le berger ?',
            choix: ['L’Éternel', 'David', 'Moïse'],
            bonneReponse: 0,
            reference: ReferenceBiblique(18, 23, 1),
          ),
          QuestionCours(
            question:
                'Selon Psaume 23:1, de quoi le psalmiste ne manque-t-il pas ?',
            choix: ['De troupeaux', 'De rien', 'D’ennemis'],
            bonneReponse: 1,
            reference: ReferenceBiblique(18, 23, 1),
          ),
          QuestionCours(
            question: 'Quel psaume commence par L’Éternel est mon berger ?',
            choix: ['Psaume 1', 'Psaume 119', 'Psaume 23'],
            bonneReponse: 2,
            reference: ReferenceBiblique(18, 23, 1),
          ),
        ],
      ),
      LeconCours(
        id: 'confiance-2',
        titre: 'Se confier de tout son cœur',
        reference: ReferenceBiblique(19, 3, 5),
        questions: [
          QuestionCours(
            question: 'Selon Proverbes 3:5, en qui se confier ?',
            choix: ['En l’Éternel', 'En sa sagesse', 'En ses richesses'],
            bonneReponse: 0,
            reference: ReferenceBiblique(19, 3, 5),
          ),
          QuestionCours(
            question:
                'Selon Proverbes 3:5, de tout quoi se confier en l’Éternel ?',
            choix: [
              'De toute sa force',
              'De tout son temps',
              'De tout son cœur'
            ],
            bonneReponse: 2,
            reference: ReferenceBiblique(19, 3, 5),
          ),
          QuestionCours(
            question: 'Selon Proverbes 3:5, sur quoi ne pas s’appuyer ?',
            choix: ['Sur l’Éternel', 'Sur sa sagesse', 'Sur son cœur'],
            bonneReponse: 1,
            reference: ReferenceBiblique(19, 3, 5),
          ),
        ],
      ),
    ],
  ),
];

/// Toutes les leçons du catalogue, dans l'ordre des thèmes.
List<LeconCours> get toutesLeconsCours =>
    [for (final theme in themesCoursBibliques) ...theme.lecons];

LeconCours? leconCoursParId(String id) {
  for (final lecon in toutesLeconsCours) {
    if (lecon.id == id) return lecon;
  }
  return null;
}

/// Vrai quand la leçon est ouverte : la première du thème,
/// une leçon déjà validée, ou celle dont la précédente du
/// thème est validée. Les suivantes restent verrouillées.
bool leconCoursDebloquee(
  ThemeCours theme,
  int index,
  Set<String> leconsTerminees,
) {
  if (index <= 0) return true;
  if (index >= theme.lecons.length) return false;
  if (leconsTerminees.contains(theme.lecons[index].id)) return true;
  return leconsTerminees.contains(theme.lecons[index - 1].id);
}

/// Progression d'un thème : leçons validées et total, en ne
/// comptant que les identifiants du catalogue.
({int terminees, int total}) progressionThemeCours(
  ThemeCours theme,
  Set<String> leconsTerminees,
) =>
    (
      terminees:
          theme.lecons.where((l) => leconsTerminees.contains(l.id)).length,
      total: theme.lecons.length,
    );

/// Progression totale, tous thèmes confondus.
({int terminees, int total}) progressionTotaleCours(
  Set<String> leconsTerminees,
) {
  var terminees = 0;
  var total = 0;
  for (final theme in themesCoursBibliques) {
    final p = progressionThemeCours(theme, leconsTerminees);
    terminees += p.terminees;
    total += p.total;
  }
  return (terminees: terminees, total: total);
}

/// Nombre de bonnes réponses, les réponses absentes ou hors
/// bornes comptent comme fausses.
int nbBonnesReponsesCours(LeconCours lecon, List<int?> reponses) {
  var bonnes = 0;
  for (var i = 0; i < lecon.questions.length; i++) {
    if (i < reponses.length && reponses[i] == lecon.questions[i].bonneReponse) {
      bonnes++;
    }
  }
  return bonnes;
}

/// Deux bonnes réponses sur trois valident la leçon.
bool quizCoursValide(int bonnesReponses) => bonnesReponses >= 2;
