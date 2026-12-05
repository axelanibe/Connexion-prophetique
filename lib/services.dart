import 'dart:convert';
import 'dart:math';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:url_launcher/url_launcher.dart';
import 'app_models.dart' show QuizQ;
import 'models.dart';
import 'quiz_bank.dart';

/// Configuration de production.
///
/// Le domaine est déjà acheté : connexionprophetique.com.
/// Aucune clé API, aucun secret, aucun identifiant de compte marchand
/// ne doit figurer dans le code de l'application. Le secret webhook
/// Wave et la clé API Wave Business vivent côté serveur uniquement.
class AppConfig {
  static const String domain = 'connexionprophetique.com';
  // B-16, 22 nov. 2026 : l'adresse api.connexionprophetique.com,
  // domaine mort du client API historique, est supprimée, comme
  // le client lui-même. Le vrai client est lib/api.dart, sur
  // connexion-prophetique.onrender.com.
  static const String prayerEmail = 'cile0225@gmail.com';
  static const String prayerSubject = 'Sujet de prière - CONNEXION PROPHÉTIQUE';
}

/// Paiement Wave Business direct, sans agrégateur.
///
/// Le lien est fourni par la structure. Le montant exact est ajouté
/// avec le paramètre amount, en nombre entier, sans espace.
/// Exemple : https://pay.wave.com/m/.../c/ci/?amount=1000
/// Le lien ne marque jamais un paiement comme effectué. La demande
/// reste en attente tant que le serveur n'a pas confirmé le paiement
/// par webhook vérifié, ou que la structure n'a pas validé explicitement
/// après contrôle de son compte Wave.
class WavePaymentService {
  /// Lien Wave Business de la structure, fourni par Axel le 25 octobre
  /// 2026, confirmé le 4 novembre 2026 comme lien de la structure, tel
  /// quel. B-15, 22 nov. 2026 : une seule constante partagée pour le
  /// lien marchand Wave, main.dart l'utilise par l'alias kWaveBaseUrl.
  /// Si la structure fournit un autre lien, remplacer cette seule
  /// constante. Ne jamais inventer un autre lien.
  static const String baseLink =
      'https://pay.wave.com/m/M_ci_6r2wC06ngy-3/c/ci/';

  static Uri paymentLinkFor(PaymentRequest request) {
    return Uri.parse('$baseLink?amount=${request.amountFcfa}');
  }

  static Future<bool> openPayment(PaymentRequest request) async {
    final uri = paymentLinkFor(request);
    if (await canLaunchUrl(uri)) {
      return launchUrl(uri, mode: LaunchMode.externalApplication);
    }
    return false;
  }
}

/// Sujets de prière : e-mail seulement, sans enregistrement, sans mur.
class PrayerService {
  static Future<bool> openPrayerEmail(String message) async {
    final uri = Uri(
      scheme: 'mailto',
      path: AppConfig.prayerEmail,
      queryParameters: {
        'subject': AppConfig.prayerSubject,
        'body': message,
      },
    );
    if (await canLaunchUrl(uri)) {
      return launchUrl(uri);
    }
    return false;
  }
}

/// Cache hors ligne, après un premier chargement en ligne.
///
/// Ce qui reste consultable hors ligne : Bible déjà consultée, quiz
/// déjà chargés, carte de membre, camps, établissements, actualités
/// et enseignements en texte déjà consultés.
/// Ce qui exige internet : paiement Wave, inscription à un camp,
/// achat de librairie, envoi d'e-mail de prière, toute création ou
/// modification par la structure.
class OfflineCache {
  static const _prefix = 'offline_';

  static Future<void> save(String key, String json) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString('$_prefix$key', json);
  }

  static Future<String?> read(String key) async {
    final prefs = await SharedPreferences.getInstance();
    return prefs.getString('$_prefix$key');
  }

  static Future<void> saveJson(String key, Map<String, dynamic> value) async {
    await save(key, jsonEncode(value));
  }

  static Future<Map<String, dynamic>?> readJson(String key) async {
    final raw = await read(key);
    if (raw == null) return null;
    return jsonDecode(raw) as Map<String, dynamic>;
  }
}

/// Quiz Bible : banque complète, session mélangée, ajout par la structure.
///
/// La banque validée du prototype compte 21 personnages, 80 questions
/// en français et 80 en anglais. Elle remplace la graine de départ.
/// Les questions ajoutées par la structure restent des quiz séparés.
/// Elles entrent dans le vivier de la session mélangée, sans toucher
/// à la banque.
class QuizService {
  /// Nombre de questions par session mélangée.
  static const int questionsParSession = 10;

  /// Banque groupée par personnage, dans l'ordre de la banque.
  static final List<Quiz> seedQuizzesFr = _quizDepuisBanque(quizFr, 'fr');

  /// Banque anglaise, même ordre, mêmes personnages.
  static final List<Quiz> seedQuizzesEn = _quizDepuisBanque(quizEn, 'en');

  /// Regroupe la banque par personnage. Chaque personnage devient
  /// un quiz, avec ses 3 ou 4 questions, dans l'ordre de la banque.
  static List<Quiz> _quizDepuisBanque(List<QuizQ> banque, String langue) {
    final ordre = <String>[];
    final parPersonnage = <String, List<QuizQuestion>>{};
    for (final q in banque) {
      parPersonnage.putIfAbsent(q.character, () {
        ordre.add(q.character);
        return <QuizQuestion>[];
      }).add(QuizQuestion(
            character: q.character,
            question: q.question,
            choices: List.unmodifiable(q.choices),
            correctIndex: q.correct,
            verseReference: q.ref,
            explanation: q.explanation,
          ));
    }
    return [
      for (var i = 0; i < ordre.length; i++)
        Quiz(
          id: 'banque-$langue-$i',
          character: ordre[i],
          questions: List.unmodifiable(parPersonnage[ordre[i]]!),
        ),
    ];
  }

  /// Session mélangée du jour : 10 questions distinctes, tirées
  /// dans tout le vivier, tous personnages confondus. Le mélange
  /// utilise la graine du jour. Les 10 questions sont donc les
  /// mêmes toute la journée, comme le quiz du jour.
  static Quiz sessionMelangee(
    List<Quiz> quizzes,
    DateTime now, {
    int nombreQuestions = questionsParSession,
  }) {
    final vivier = quizzes.expand((q) => q.questions).toList();
    if (vivier.isEmpty) {
      throw StateError('Aucune question disponible.');
    }
    final jourAnnee = now.difference(DateTime(now.year, 1, 1)).inDays;
    final graine = now.year * 366 + jourAnnee;
    vivier.shuffle(Random(graine));
    final retenues = vivier.take(nombreQuestions).toList();
    return Quiz(
      id: 'melange-${now.year}-${now.month}-${now.day}',
      character: '',
      questions: List.unmodifiable(retenues),
    );
  }

  /// Quiz du jour : rotation simple, sans répétition dans le cycle.
  /// Le jour de l'année choisit le quiz, dans l'ordre de la banque.
  static Quiz quizOfTheDay(List<Quiz> quizzes, DateTime now) {
    if (quizzes.isEmpty) {
      throw StateError('Aucun quiz disponible.');
    }
    final dayOfYear =
        now.difference(DateTime(now.year, 1, 1)).inDays;
    return quizzes[dayOfYear % quizzes.length];
  }

  /// Prochain quiz après celui qui vient d'être joué.
  static Quiz nextQuiz(List<Quiz> quizzes, Quiz current) {
    if (quizzes.isEmpty) {
      throw StateError('Aucun quiz disponible.');
    }
    final index = quizzes.indexWhere((q) => q.id == current.id);
    if (index < 0) return quizzes.first;
    return quizzes[(index + 1) % quizzes.length];
  }
}
