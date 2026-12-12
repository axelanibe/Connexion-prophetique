// Service de la nouvelle Bible, tranche T6, 26 nov. 2026.
// Réutilise les services existants, sans importer les anciens
// écrans : BibleService pour le texte, la recherche sans
// accents, les favoris, les surlignages et les annotations,
// LittreLexicon pour le dictionnaire, VerseTts pour l'audio.
// État individuel en stockage local d'abord, hors ligne
// compris. Pour le membre connecté, favoris, surlignages,
// jours lus du plan et dernier chapitre partent dans la
// file de synchronisation du compte, lot 6, 11 déc. 2026
// nuit. Pour le visiteur, rien ne part jamais.
import 'package:share_plus/share_plus.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../audio.dart';
import '../bible.dart';
import '../bible_sync.dart';
import '../littre.dart';
import '../parcours_bible.dart';
import 'audio_bible.dart';

/// Contrat du service Bible, pour la page et ses tests.
abstract class ServiceBible {
  Future<void> charger();
  List<BibleBook> livres(String lang);
  String nomLivre(String lang, int livre);
  List<String> versetsChapitre(String lang, int livre, int chapitre);
  String? texteVerset(String lang, int livre, int chapitre, int verset);
  List<BibleHit> rechercher(String lang, String requete);
  Future<List<BibleVerseRef>> favoris(String lang);
  Future<bool> estFavori(String lang, BibleVerseRef ref);
  Future<void> basculerFavori(String lang, BibleVerseRef ref);
  Future<bool> estSurligne(String lang, BibleVerseRef ref);
  Future<void> basculerSurlignage(String lang, BibleVerseRef ref);
  Future<String?> note(String lang, BibleVerseRef ref);
  Future<void> enregistrerNote(String lang, BibleVerseRef ref, String note);
  Future<String?> etiquette(String lang, BibleVerseRef ref);
  Future<void> enregistrerEtiquette(
      String lang, BibleVerseRef ref, String etiquette);
  Future<String?> lien(String lang, BibleVerseRef ref);
  Future<void> enregistrerLien(String lang, BibleVerseRef ref, String lien);
  Future<List<LittreEntry>> definir(String mot);
  /// Lit un verset par la voix du téléphone. Renvoie false si
  /// la synthèse échoue, pour que l'appelant l'affiche.
  Future<bool> ecouterVerset(String lang, BibleVerseRef ref);
  /// Lit le chapitre par la voix du téléphone. Renvoie false si
  /// la synthèse échoue, pour que l'appelant l'affiche.
  Future<bool> ecouterChapitre(String lang, int livre, int chapitre,
      {void Function(int verset)? onVersetLu, int depuisVerset = 1});
  /// Lit le chapitre en audio professionnel quand c'est possible,
  /// sinon renvoie false pour que l'appelant passe à la voix du
  /// téléphone. onTermine est appelé à la fin du chapitre, pour
  /// enchaîner le chapitre suivant. onProgression suit la
  /// position dans le chapitre, pour le verset estimé, avec la
  /// durée réelle dès qu'elle est connue, sinon estimée. onTampon
  /// suit la portion tamponnée, pour l'indicateur. onTamponEpuise
  /// est appelé quand la lecture se fige, tampon épuisé, pour
  /// que l'appelant reprenne en voix du téléphone.
  Future<bool> ecouterChapitreAudio(String lang, int livre, int chapitre,
      {void Function()? onTermine,
      void Function(Duration position, Duration duree)? onProgression,
      void Function(Duration position, Duration tampon, Duration duree)?
          onTampon,
      void Function()? onTamponEpuise,
      int? totalVersets});
  /// Lit des textes par la voix du téléphone, Hénoch, dont le
  /// texte est anglais dans les deux langues de l'application.
  /// Renvoie false si la synthèse échoue, pour que l'appelant
  /// l'affiche.
  Future<bool> ecouterTextes(String lang, List<String> textes,
      {void Function(int verset)? onVersetLu});
  /// Vrai si le chapitre est téléchargé pour le hors ligne.
  Future<bool> chapitreTelecharge(String lang, int livre, int chapitre);
  /// Télécharge le chapitre pour le hors ligne.
  Future<bool> telechargerChapitre(String lang, int livre, int chapitre);
  /// Retire le chapitre téléchargé.
  Future<void> supprimerChapitreTelecharge(
      String lang, int livre, int chapitre);
  Future<void> arreterAudio();
  Future<void> partager(String texte);
  Future<BibleVerseRef?> reprise(String lang);
  Future<void> enregistrerReprise(String lang, BibleVerseRef ref);
  Future<Set<int>> joursLusPlan();
  Future<void> basculerJourPlan(int jour);
}

/// Implémentation réelle, sur les services existants.
/// La synthèse vocale est le singleton global verseTts, une
/// seule instance pour l'application : deux instances se
/// partagent un seul canal flutter_tts, une seule reçoit les
/// retours, l'autre est sourde et sa lecture échoue en silence.
class ServiceBibleReel implements ServiceBible {
  final _lecteurChapitre = LecteurChapitreBible();
  final _telechargements = TelechargementsAudioBible();

  @override
  Future<void> charger() => BibleService.instance.load();

  @override
  List<BibleBook> livres(String lang) => BibleService.instance.books(lang);

  @override
  String nomLivre(String lang, int livre) =>
      BibleService.instance.bookName(lang, livre);

  @override
  List<String> versetsChapitre(String lang, int livre, int chapitre) =>
      BibleService.instance.chapterVerses(lang, livre, chapitre);

  @override
  String? texteVerset(String lang, int livre, int chapitre, int verset) =>
      BibleService.instance.verseText(lang, livre, chapitre, verset);

  @override
  List<BibleHit> rechercher(String lang, String requete) =>
      BibleService.instance.search(lang, requete);

  @override
  Future<List<BibleVerseRef>> favoris(String lang) =>
      BibleService.instance.favorites(lang);

  @override
  Future<bool> estFavori(String lang, BibleVerseRef ref) =>
      BibleService.instance.isFavorite(lang, ref);

  @override
  Future<void> basculerFavori(String lang, BibleVerseRef ref) async {
    final avant = await BibleService.instance.isFavorite(lang, ref);
    await BibleService.instance.toggleFavorite(lang, ref);
    await BibleSync.instance.noteFavoriteChanged(lang, ref, avant);
  }

  @override
  Future<bool> estSurligne(String lang, BibleVerseRef ref) async {
    final liste = await BibleService.instance.highlights(lang);
    return liste.any((r) =>
        r.book == ref.book &&
        r.chapter == ref.chapter &&
        r.verse == ref.verse);
  }

  @override
  Future<void> basculerSurlignage(String lang, BibleVerseRef ref) async {
    final avant = await estSurligne(lang, ref);
    await BibleService.instance.toggleHighlight(lang, ref);
    await BibleSync.instance.noteHighlightChanged(lang, ref, avant);
  }

  @override
  Future<String?> note(String lang, BibleVerseRef ref) =>
      BibleService.instance.verseNote(lang, ref);

  @override
  Future<void> enregistrerNote(String lang, BibleVerseRef ref, String note) =>
      BibleService.instance.saveVerseNote(lang, ref, note);

  @override
  Future<String?> etiquette(String lang, BibleVerseRef ref) =>
      BibleService.instance.verseTag(lang, ref);

  @override
  Future<void> enregistrerEtiquette(
          String lang, BibleVerseRef ref, String etiquette) =>
      BibleService.instance.saveVerseTag(lang, ref, etiquette);

  @override
  Future<String?> lien(String lang, BibleVerseRef ref) =>
      BibleService.instance.verseLink(lang, ref);

  @override
  Future<void> enregistrerLien(String lang, BibleVerseRef ref, String lien) =>
      BibleService.instance.saveVerseLink(lang, ref, lien);

  @override
  Future<List<LittreEntry>> definir(String mot) =>
      LittreLexicon.instance.lookup(mot);

  @override
  Future<bool> ecouterVerset(String lang, BibleVerseRef ref) async {
    await _lecteurChapitre.arreter();
    // La voix cite le livre et le chapitre avant le texte, sinon
    // elle ne dit que « Verset N », sans dire d'où il vient.
    final nom = nomLivre(lang, ref.book);
    return verseTts.speakVerses(
        ['$nom ${ref.chapter}. Verset ${ref.verse}. ${ref.text}'], lang);
  }

  @override
  Future<bool> ecouterChapitre(String lang, int livre, int chapitre,
      {void Function(int verset)? onVersetLu, int depuisVerset = 1}) async {
    await _lecteurChapitre.arreter();
    final versets = versetsChapitre(lang, livre, chapitre);
    if (versets.isEmpty) return false;
    final debut = depuisVerset.clamp(1, versets.length);
    // La voix cite le livre et le chapitre avant de lire, sur le
    // premier verset lu, puis lit le texte complet verset par
    // verset, sans répéter.
    final nom = nomLivre(lang, livre);
    return verseTts.speakVerses(
      [
        for (var i = debut - 1; i < versets.length; i++)
          i == debut - 1
              ? '$nom $chapitre. Verset ${i + 1}. ${versets[i]}'
              : 'Verset ${i + 1}. ${versets[i]}'
      ],
      lang,
      debut: debut,
      onVersetLu: onVersetLu,
    );
  }

  @override
  Future<bool> ecouterChapitreAudio(String lang, int livre, int chapitre,
      {void Function()? onTermine,
      void Function(Duration position, Duration duree)? onProgression,
      void Function(Duration position, Duration tampon, Duration duree)?
          onTampon,
      void Function()? onTamponEpuise,
      int? totalVersets}) async {
    await verseTts.stop();
    return _lecteurChapitre.jouer(lang, livre, chapitre,
        onTermine: onTermine,
        onProgression: onProgression,
        onTampon: onTampon,
        onTamponEpuise: onTamponEpuise,
        totalVersets: totalVersets);
  }

  @override
  Future<bool> ecouterTextes(String lang, List<String> textes,
      {void Function(int verset)? onVersetLu}) async {
    await _lecteurChapitre.arreter();
    return verseTts.speakVerses(
      [
        for (var i = 0; i < textes.length; i++)
          'Verset ${i + 1}. ${textes[i]}'
      ],
      lang,
      onVersetLu: onVersetLu,
    );
  }

  @override
  Future<bool> chapitreTelecharge(
          String lang, int livre, int chapitre) =>
      _telechargements.estTelecharge(lang, livre, chapitre);

  @override
  Future<bool> telechargerChapitre(
          String lang, int livre, int chapitre) =>
      _telechargements.telecharger(lang, livre, chapitre);

  @override
  Future<void> supprimerChapitreTelecharge(
          String lang, int livre, int chapitre) =>
      _telechargements.supprimer(lang, livre, chapitre);

  @override
  Future<void> arreterAudio() async {
    await _lecteurChapitre.arreter();
    await verseTts.stop();
  }

  @override
  Future<void> partager(String texte) =>
      SharePlus.instance.share(ShareParams(text: texte));

  @override
  Future<BibleVerseRef?> reprise(String lang) =>
      BibleService.instance.lastRead(lang);

  @override
  Future<void> enregistrerReprise(String lang, BibleVerseRef ref) async {
    await BibleService.instance.saveLastRead(lang, ref);
    await BibleSync.instance.noteLastReadChanged(lang, ref);
  }

  @override
  Future<Set<int>> joursLusPlan() async {
    final prefs = await SharedPreferences.getInstance();
    return (prefs.getStringList('plan_annee') ?? const <String>[])
        .map(int.tryParse)
        .whereType<int>()
        .toSet();
  }

  @override
  Future<void> basculerJourPlan(int jour) async {
    final prefs = await SharedPreferences.getInstance();
    final lus = await joursLusPlan();
    if (lus.contains(jour)) {
      lus.remove(jour);
    } else {
      lus.add(jour);
    }
    final retire = !lus.contains(jour);
    await prefs.setStringList(
        'plan_annee', lus.map((d) => d.toString()).toList());
    await BibleSync.instance.notePlanChanged(jour, retire);
  }
}

/// Badges du plan de lecture, réexportés pour la page.
List<String> badgesPlanLecture(int joursLus) =>
    badgesLectureGagnes(joursLus);
