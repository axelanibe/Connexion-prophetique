// Détection de thèmes et suggestions de questionnaires, tout en local.
// Sources : livre lu (reprise de lecture), versets sus (sujets),
// personnages consultés, historique des quiz joués, et thème du
// camp ou de la retraite en cours. Rien ne part vers le serveur,
// aucune écriture en base, stockage local SharedPreferences.
import 'dart:convert';

import 'package:shared_preferences/shared_preferences.dart';

import '../bible.dart';
import '../i18n.dart';
import '../models.dart';
import '../services.dart';
import 'donnees_versets_sujets.dart';
import 'modeles_bible.dart';

/// Une suggestion de questionnaire, avec sa raison en une ligne.
class SuggestionJeux {
  const SuggestionJeux({
    required this.titre,
    required this.raison,
    this.quiz,
    this.competitionId,
  });

  /// Titre affiché : personnage, livre, sujet ou nom de la compétition.
  final String titre;

  /// Raison en une ligne, par exemple « Parce que tu as lu Moïse ».
  final String raison;

  /// Questionnaire de la banque, jouable dans le lecteur de quiz.
  final Quiz? quiz;

  /// Compétition, à ouvrir dans son détail pour jouer son quiz.
  final String? competitionId;
}

/// Camp ou retraite, tel que la structure l'a saisi : titre,
/// description, dates. Le thème se lit dans le titre et la description.
class ContexteCamp {
  const ContexteCamp({
    required this.evenementId,
    required this.titre,
    required this.description,
    required this.type,
    this.dateDebut,
    this.dateFin,
  });

  final String evenementId;
  final String titre;
  final String description;

  /// Type serveur, « camp » ou « retraite ».
  final String type;
  final DateTime? dateDebut;
  final DateTime? dateFin;
}

/// Camp ou retraite en cours, le plus tôt commencé s'il y en a
/// plusieurs. Sans dates, impossible de dire qu'il est en cours.
ContexteCamp? campEnCours(List<ContexteCamp> camps, DateTime maintenant) {
  final jour = DateTime(maintenant.year, maintenant.month, maintenant.day);
  final enCours = camps.where((c) {
    final debut = c.dateDebut;
    final fin = c.dateFin;
    if (debut == null || fin == null) return false;
    final premier = DateTime(debut.year, debut.month, debut.day);
    final dernier = DateTime(fin.year, fin.month, fin.day);
    return !jour.isBefore(premier) && !jour.isAfter(dernier);
  }).toList();
  if (enCours.isEmpty) return null;
  enCours.sort((a, b) => a.dateDebut!.compareTo(b.dateDebut!));
  return enCours.first;
}

/// Livre d'une référence, par exemple « Genèse » pour « Genèse 2:8 »,
/// « 1 Thessaloniciens » pour « 1 Thessaloniciens 5:18 ».
String? livreDepuisReference(String reference) {
  final m = RegExp(r'^(.+?)\s+\d+:\d+\s*$').firstMatch(reference.trim());
  return m?.group(1)?.trim();
}

/// Normalisation pour la recherche de thème : minuscules, sans accent.
String normaliserTheme(String texte) {
  const accents = {
    'à': 'a', 'â': 'a', 'ä': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e',
    'î': 'i', 'ï': 'i', 'ô': 'o', 'ö': 'o', 'ù': 'u', 'û': 'u', 'ü': 'u',
    'ç': 'c', 'ÿ': 'y', 'ñ': 'n',
  };
  final bas = texte.toLowerCase();
  return bas.split('').map((c) => accents[c] ?? c).join();
}

bool _contientMot(String texteNormalise, String motNormalise) {
  if (motNormalise.isEmpty) return false;
  final motif = RegExp(
    '(?:^|[^a-z0-9])${RegExp.escape(motNormalise)}(?:[^a-z0-9]|\$)',
  );
  return motif.hasMatch(texteNormalise);
}

/// Thèmes et questionnaires, règles simples sur l'activité récente.
class ServiceThemesJeux {
  static const String _cleHistoriqueQuiz = 'jeux_historique_quiz';
  static const String _clePersonnagesConsultes =
      'jeux_personnages_consultes';
  static const int _maxHistorique = 50;

  /// Quiz de la banque pour un personnage, 3 ou 4 questions, ou null.
  Quiz? quizPersonnage(String nom, String langue) {
    final banque = langue == 'en'
        ? QuizService.seedQuizzesEn
        : QuizService.seedQuizzesFr;
    for (final quiz in banque) {
      if (quiz.character == nom) return quiz;
    }
    return null;
  }

  /// Quiz de la banque pour un livre, questions dont la référence
  /// porte ce livre, 10 au plus, dans l'ordre de la banque, ou null.
  Quiz? quizLivre(String livre, String langue) {
    final banque = langue == 'en'
        ? QuizService.seedQuizzesEn
        : QuizService.seedQuizzesFr;
    final questions = <QuizQuestion>[];
    for (final quiz in banque) {
      for (final question in quiz.questions) {
        if (livreDepuisReference(question.verseReference) == livre) {
          questions.add(question);
        }
      }
    }
    if (questions.isEmpty) return null;
    return Quiz(
      id: 'livre-$langue-$livre',
      character: livre,
      questions: List.unmodifiable(questions.take(10)),
    );
  }

  /// Quiz pour un sujet de Versets à mémoriser : le livre le plus
  /// cité dans les versets du sujet, ou null si aucun livre.
  Quiz? quizSujet(String sujetFr, String langue) {
    SujetVersets? sujet;
    for (final s in sujetsVersets) {
      if (s.nomFr == sujetFr) {
        sujet = s;
        break;
      }
    }
    if (sujet == null) return null;
    final comptes = <String, int>{};
    for (final verset in sujet.versets) {
      final reference = langue == 'en' && verset.referenceEn.isNotEmpty
          ? verset.referenceEn
          : verset.reference;
      final livre = livreDepuisReference(reference);
      if (livre == null) continue;
      comptes[livre] = (comptes[livre] ?? 0) + 1;
    }
    if (comptes.isEmpty) return null;
    // Livres par fréquence décroissante : le premier qui a un
    // questionnaire dans la banque gagne. Le plus cité n'a pas
    // toujours de questions (les Psaumes, par exemple).
    final livres = comptes.entries.toList()
      ..sort((a, b) => b.value.compareTo(a.value));
    for (final entree in livres) {
      final quiz = quizLivre(entree.key, langue);
      if (quiz != null) return quiz;
    }
    return null;
  }

  /// Questionnaire pour un texte de thème (titre et description
  /// d'un camp, par exemple) : personnage, puis livre, puis sujet.
  /// Rien d'inventé, seuls les contenus réels de l'application.
  SuggestionJeux? quizPourTexteTheme(String texte, String langue) {
    final normalise = normaliserTheme(texte);
    if (normalise.trim().isEmpty) return null;
    final banque = langue == 'en'
        ? QuizService.seedQuizzesEn
        : QuizService.seedQuizzesFr;
    for (final quiz in banque) {
      if (_contientMot(normalise, normaliserTheme(quiz.character))) {
        return SuggestionJeux(
          titre: quiz.character,
          raison: quiz.character,
          quiz: quiz,
        );
      }
    }
    for (final livre in BibleService.instance.books(langue)) {
      if (_contientMot(normalise, normaliserTheme(livre.name))) {
        final quiz = quizLivre(livre.name, langue);
        if (quiz != null) {
          return SuggestionJeux(
            titre: livre.name,
            raison: livre.name,
            quiz: quiz,
          );
        }
      }
    }
    for (final sujet in sujetsVersets) {
      final nom = langue == 'en' ? sujet.nomEn : sujet.nomFr;
      if (_contientMot(normalise, normaliserTheme(nom))) {
        final quiz = quizSujet(sujet.nomFr, langue);
        if (quiz != null) {
          return SuggestionJeux(
            titre: nom,
            raison: nom,
            quiz: quiz,
          );
        }
      }
    }
    return null;
  }

  /// Enregistre un quiz joué, pour les suggestions et les thèmes
  /// les plus joués. Personnage du quiz, horodatage local.
  Future<void> enregistrerQuizJoue(String personnage) async {
    await _ajouter(_cleHistoriqueQuiz, personnage);
  }

  /// Enregistre une étude de personnage consultée. Appelé par
  /// la page Bible quand une fiche s'ouvre, une seule ligne.
  Future<void> enregistrerPersonnageConsulte(String nom) async {
    await _ajouter(_clePersonnagesConsultes, nom);
  }

  Future<void> _ajouter(String cle, String nom) async {
    if (nom.trim().isEmpty) return;
    final prefs = await SharedPreferences.getInstance();
    final entrees = prefs.getStringList(cle) ?? <String>[];
    final suivantes = [
      ...entrees,
      jsonEncode({'nom': nom, 'le': DateTime.now().millisecondsSinceEpoch}),
    ];
    while (suivantes.length > _maxHistorique) {
      suivantes.removeAt(0);
    }
    await prefs.setStringList(cle, suivantes);
  }

  Future<List<({String nom, int le})>> _lire(String cle) async {
    final prefs = await SharedPreferences.getInstance();
    final entrees = prefs.getStringList(cle) ?? const <String>[];
    final lus = <({String nom, int le})>[];
    for (final entree in entrees) {
      try {
        final carte = jsonDecode(entree) as Map<String, dynamic>;
        final nom = (carte['nom'] ?? '').toString();
        final le = carte['le'] is int ? carte['le'] as int : 0;
        if (nom.isNotEmpty) lus.add((nom: nom, le: le));
      } catch (_) {}
    }
    return lus;
  }

  /// Thèmes les plus joués, par nombre de parties, 2 au plus.
  Future<List<String>> themesLesPlusJoues() async {
    final historique = await _lire(_cleHistoriqueQuiz);
    final comptes = <String, int>{};
    for (final entree in historique) {
      comptes[entree.nom] = (comptes[entree.nom] ?? 0) + 1;
    }
    final tries = comptes.entries.toList()
      ..sort((a, b) => b.value.compareTo(a.value));
    return tries.take(2).map((e) => e.key).toList();
  }

  /// Suggestions, 3 au plus, sans doublon. Le camp ou la retraite
  /// en cours passe en premier, puis ses questionnaires ajoutés
  /// par la structure, puis les thèmes détectés. Hors camp, la
  /// détection seule. Sans activité, le Quiz du jour et les
  /// thèmes les plus joués.
  Future<List<SuggestionJeux>> suggestions({
    ContexteCamp? camp,
    List<SuggestionJeux> questionnairesCamp = const [],
    Quiz? quizJour,
  }) async {
    final langue = currentLang;
    final retenues = <SuggestionJeux>[];
    var deja = <String>{};
    void ajouter(SuggestionJeux? suggestion) {
      if (suggestion == null) return;
      if (suggestion.quiz == null && suggestion.competitionId == null) return;
      final cle = '${suggestion.titre}|${suggestion.competitionId ?? ''}';
      if (deja.contains(cle)) return;
      deja.add(cle);
      if (retenues.length < 3) retenues.add(suggestion);
    }

    if (camp != null) {
      final theme = quizPourTexteTheme(
        '${camp.titre} ${camp.description}',
        langue,
      );
      if (theme != null) {
        ajouter(SuggestionJeux(
          titre: theme.titre,
          raison: '${tr('Thème du')} ${camp.titre} : ${theme.titre}',
          quiz: theme.quiz,
        ));
      }
      for (final questionnaire in questionnairesCamp) {
        ajouter(SuggestionJeux(
          titre: questionnaire.titre,
          raison: '${tr('Proposé pour')} ${camp.titre}',
          quiz: questionnaire.quiz,
          competitionId: questionnaire.competitionId,
        ));
      }
    }

    final consultes = await _lire(_clePersonnagesConsultes);
    if (consultes.isNotEmpty) {
      final nom = consultes.last.nom;
      final quiz = quizPersonnage(nom, langue);
      if (quiz != null) {
        ajouter(SuggestionJeux(
          titre: nom,
          raison: '${tr('Parce que tu as lu')} $nom',
          quiz: quiz,
        ));
      }
    }

    try {
      final reprise = await BibleService.instance.lastRead(langue);
      if (reprise != null) {
        final livres = BibleService.instance.books(langue);
        if (reprise.book >= 0 && reprise.book < livres.length) {
          final livre = livres[reprise.book].name;
          final quiz = quizLivre(livre, langue);
          if (quiz != null) {
            ajouter(SuggestionJeux(
              titre: livre,
              raison: '${tr('Parce que tu as lu')} $livre',
              quiz: quiz,
            ));
          }
        }
      }
    } catch (_) {}

    try {
      final prefs = await SharedPreferences.getInstance();
      final sus = prefs.getStringList('nouveau_bible_versets_sus') ?? const [];
      if (sus.isNotEmpty) {
        final index = int.tryParse(sus.last);
        if (index != null &&
            index >= 0 &&
            index < tousVersetsMemoriser.length) {
          final sujetFr = tousVersetsMemoriser[index].theme;
          SujetVersets? sujet;
          for (final s in sujetsVersets) {
            if (s.nomFr == sujetFr) {
              sujet = s;
              break;
            }
          }
          if (sujet != null) {
            final nom = sujet.nom(langue == 'en');
            final quiz = quizSujet(sujetFr, langue);
            if (quiz != null) {
              ajouter(SuggestionJeux(
                titre: nom,
                raison: '${tr('Parce que tu as mémorisé des versets sur')} $nom',
                quiz: quiz,
              ));
            }
          }
        }
      }
    } catch (_) {}

    final historique = await _lire(_cleHistoriqueQuiz);
    if (historique.isNotEmpty) {
      final nom = historique.last.nom;
      final quiz = quizPersonnage(nom, langue);
      if (quiz != null) {
        ajouter(SuggestionJeux(
          titre: nom,
          raison: '${tr('Parce que tu as joué un quiz sur')} $nom',
          quiz: quiz,
        ));
      }
    }

    if (retenues.isEmpty) {
      if (quizJour != null) {
        ajouter(SuggestionJeux(
          titre: tr('Quiz du jour'),
          raison: tr('Commence par le Quiz du jour.'),
          quiz: quizJour,
        ));
      }
      for (final nom in await themesLesPlusJoues()) {
        final quiz = quizPersonnage(nom, langue);
        if (quiz != null) {
          ajouter(SuggestionJeux(
            titre: nom,
            raison: '${tr('Parce que tu as joué un quiz sur')} $nom',
            quiz: quiz,
          ));
        }
      }
    }
    return retenues;
  }
}
