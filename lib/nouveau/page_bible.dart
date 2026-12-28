// Nouvelle Bible, tranche T6, 26 nov. 2026.
// Accueil : deux onglets, Ancien Testament et Nouveau
// Testament, aucune liste de livres avant un toucher, les
// livres n'apparaissent qu'après un toucher. Remise à zéro à
// chaque arrivée : la coquille reconstruit la page avec une
// clé neuve à chaque choix de l'onglet Bible, donc aucun
// onglet actif, aucune liste au retour. Pas de carte Verset
// du jour dans Bible, texte Louis Segond en français,
// King James en anglais, choix par le sous-titre.
// 66 livres avec grilles de chapitres, lecture verset par
// verset avec sélection, surlignage, note, étiquette, lien,
// partage, favori, audio, recherche sans accents,
// dictionnaire par mot touché, plan de lecture 365 jours
// avec badges, reprise de lecture, tuiles Recherche,
// Dictionnaire, Favoris, Plan de lecture, Réglages.
// Textes de la Bible réelle seulement, via ServiceBible.
import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../api.dart';
import '../audio.dart';
import '../bible.dart';
import '../dictionary.dart';
import '../i18n.dart';
import '../littre.dart';
import '../notes_bible.dart';
import '../parcours_bible.dart';
import 'audio_bible.dart';
import 'donnees_enoch.dart';
import 'etat_vide.dart';
import 'etats_ux.dart';
import 'donnees_enoch_fr.dart';
import 'donnees_personnages.dart';
import 'donnees_personnages_78.dart';
import 'donnees_versets_sujets.dart';
import 'modeles_bible.dart';
import 'page_cours_bibliques.dart';
import 'palette.dart';
import 'smart.dart';
import 'service_bible.dart';
import 'themes_jeux.dart';
import 'grille.dart';

enum _Vue {
  accueil,
  chapitres,
  lecture,
  recherche,
  dictionnaire,
  favoris,
  notes,
  plan,
  reglages,
  personnages,
  versets,
  enoch,
}

class PageBibleNouvelle extends StatefulWidget {
  const PageBibleNouvelle({
    super.key,
    this.service,
    this.serviceNotes,
    this.lang = 'fr',
    this.livreInitial,
    this.chapitreInitial,
    this.versetInitial,
  });
  final ServiceBible? service;

  /// Notes personnelles sur le compte, lot 5. Injectable
  /// pour les tests, réel par défaut.
  final ServiceNotesBible? serviceNotes;
  final String lang;

  /// Ouverture directe d'un chapitre, depuis la Prière du
  /// jour ou le plan de lecture, à la bascule T11.
  final int? livreInitial;
  final int? chapitreInitial;

  /// Verset de reprise surligné à l'ouverture directe.
  final int? versetInitial;

  @override
  State<PageBibleNouvelle> createState() => _PageBibleNouvelleState();
}

class _PageBibleNouvelleState extends State<PageBibleNouvelle> {
  late final ServiceBible _service;
  _Vue _vue = _Vue.accueil;
  bool? _ongletAncien;
  int? _livre;
  int? _chapitre;
  int? _versetSelectionne;
  int? _versetReprise;
  BibleVerseRef? _reprise;
  List<BibleBook> _livres = const [];
  List<BibleHit> _resultats = const [];
  List<BibleVerseRef> _favoris = const [];
  // Notes personnelles sur le compte, lot 5, 11 déc. 2026 :
  // privées, tous appareils, repère doré sur le verset noté.
  late final ServiceNotesBible _notesSvc;
  List<NoteBible> _notes = const [];
  bool _notesEnCours = false;
  // Lot 8, 11 déc. 2026 : suppression de note ou de favori
  // différée de 5 secondes, annulable pendant ce délai.
  final _suppressionDifferee = SuppressionDifferee();
  bool _notesErreur = false;
  final _rechercheNotesCtrl = TextEditingController();
  Set<int> _joursLus = {};
  Set<int> _surlignes = {};
  bool _favoriSelectionne = false;
  bool _enCoursAudio = false;
  // Lecture du chapitre, 6 déc. 2026 : suivi du verset lu et
  // navigation entre chapitres. 7 déc. 2026 : un seul bouton
  // Écouter, le système choisit la source, voix pro en
  // streaming ou voix du téléphone, sans sélecteur.
  int _versetLu = 0;
  bool _suiviEstime = false;
  bool _sourceAudioPro = false;
  Duration _positionAudio = Duration.zero;
  Duration _tamponAudio = Duration.zero;
  Duration _dureeAudio = Duration.zero;
  DateTime? _dernierTamponAffiche;
  final _lectureScrollCtrl = ScrollController();
  final Map<int, GlobalKey> _clesVersets = {};
  // Hénoch, 6 déc. 2026 : lecture hors des 66 livres, texte
  // anglais dans les deux langues, voix du téléphone seulement.
  bool _enoch = false;
  int? _livreEnoch;
  // Hénoch en français, 6 déc. 2026 : vrai quand Hénoch
  // s'affiche en français, 105 chapitres Martin 1906. Faux
  // pour les 5 livres anglais. Initialisé depuis la langue
  // de la Bible à chaque entrée dans la section.
  bool _enochFr = false;
  // Audio professionnel du chapitre, 6 déc. 2026 : téléchargement
  // par chapitre pour le hors ligne, avec indicateur.
  bool _telechargeChapitre = false;
  bool _telechargementEnCours = false;
  String? _version;
  // Dictionnaire et personnages servis par le serveur, 9 déc.
  // 2026, maquette validée : synchronisation, onglets,
  // recherche, badge Nouveau. Repli local : les constantes,
  // jamais un texte inventé.
  List<MotDictionnaire> _motsDictionnaire = const [];
  List<PersonnageBiblique> _personnagesDictionnaire = const [];
  bool _dictCharge = false;
  bool _dictSynchroEnCours = false;
  DateTime? _dictDerniereSynchro;
  DateTime? _dictSynchroPrecedente;
  String _dictOnglet = 'mots';
  double _tailleTexte = 16;
  final _rechercheCtrl = TextEditingController();
  Timer? _delaiRecherche;
  var _numeroRecherche = 0;
  final _dictCtrl = TextEditingController();
  // Personnages et versets à mémoriser, 5 déc. 2026 : filtres
  // et recherche locaux, progression en SharedPreferences,
  // jamais une écriture en base lors d'une lecture.
  String _filtrePerso = 'tous';
  final _recherchePersoCtrl = TextEditingController();
  final _rechercheVersetCtrl = TextEditingController();
  Set<int> _sus = {};
  Set<int> _masques = {};
  bool _vedetteMasquee = false;
  SujetVersets? _sujetVersetsOuvert;
  // La page de sujet a son propre défilement : sans lui,
  // elle reprend la position de la liste et s'ouvre décalée.
  final _sujetScrollCtrl = ScrollController();

  ServiceBible get _svc => _service;

  /// Version choisie par le sous-titre, sinon langue de
  /// l'application. Louis Segond en français, King James
  /// en anglais, favoris et surlignages rangés par langue.
  String get _lang => _version ?? widget.lang;

  String get _libelleVersion =>
      _lang == 'en' ? 'King James Version' : 'Version Louis Segond 1910';

  /// Livre affiché par les sélecteurs. Sans choix en
  /// cours, la reprise fait foi, jamais Genèse par défaut
  /// quand Reprendre montre un autre livre.
  int get _livreAffiche => _livre ?? _reprise?.book ?? 0;

  /// Chapitre affiché par les sélecteurs, même règle.
  int get _chapitreAffiche => _chapitre ?? _reprise?.chapter ?? 1;

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceBibleReel();
    _notesSvc = widget.serviceNotes ?? ServiceNotesBibleReel();
    _charger();
    _chargerNotes();
    _chargerVersion();
    _chargerTaille();
    _chargerSus();
    if (widget.livreInitial != null && widget.chapitreInitial != null) {
      _livre = widget.livreInitial;
      _chapitre = widget.chapitreInitial;
      _versetReprise = widget.versetInitial;
      _vue = _Vue.lecture;
      _defilerVersetReprise();
    } else if (widget.livreInitial != null) {
      _livre = widget.livreInitial;
      _vue = _Vue.chapitres;
    }
  }

  /// Versets sus, rangés en local sous forme d'indices.
  /// Lecture seule : rien n'est écrit tant que l'utilisateur
  /// ne touche pas « Je le connais ».
  Future<void> _chargerSus() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final lus = prefs.getStringList('nouveau_bible_versets_sus') ?? const [];
      if (!mounted) return;
      setState(() => _sus = lus.map(int.parse).toSet());
    } catch (_) {}
  }

  Future<void> _basculerSu(int index) async {
    final suivants = {..._sus};
    if (suivants.contains(index)) {
      suivants.remove(index);
    } else {
      suivants.add(index);
    }
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setStringList(
          'nouveau_bible_versets_sus', suivants.map((i) => '$i').toList());
    } catch (_) {}
    if (mounted) setState(() => _sus = suivants);
  }

  /// Verset du jour : rotation sur les 324 versets, selon le
  /// jour de l'année, même verset pour tous ce jour-là.
  VersetMemoriser get _versetDuJour {
    final maintenant = DateTime.now();
    final debut = DateTime(maintenant.year);
    final jour = maintenant.difference(debut).inDays;
    return tousVersetsMemoriser[jour % tousVersetsMemoriser.length];
  }

  /// Comparaison sans accents, comme la recherche Bible.
  String _sansAccents(String texte) {
    const avec = 'àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ';
    const sans = 'aaaeeeeiioouuucAAAEEEEIIOOUUUC';
    var sortie = texte.toLowerCase();
    for (var i = 0; i < avec.length; i++) {
      sortie = sortie.replaceAll(avec[i], sans[i]);
    }
    return sortie;
  }

  Future<void> _chargerTaille() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final taille = prefs.getDouble('nouveau_bible_taille_texte');
      if (taille != null && mounted) setState(() => _tailleTexte = taille);
    } catch (_) {}
  }

  /// Lit la version choisie et recharge dans cette version
  /// si elle diffère de la langue de l'application. Les
  /// livres sont déjà chargés par _charger(), la lecture
  /// ne dépend pas des préférences.
  Future<void> _chargerVersion() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final version = prefs.getString('nouveau_bible_version');
      if ((version == 'fr' || version == 'en') && version != _lang) {
        if (!mounted) return;
        setState(() => _version = version);
        await _charger();
      }
    } catch (_) {}
  }

  /// Petite feuille avec les deux versions, coche sur la
  /// version en cours. Livre et chapitre conservés.
  Future<void> _choisirVersion() async {
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (ctx) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            ListTile(
              title: const Text('Louis Segond 1910'),
              trailing: _lang == 'fr'
                  ? Icon(Icons.check, color: CouleursTheme.encre(ctx))
                  : null,
              onTap: () => Navigator.pop(ctx, 'fr'),
            ),
            ListTile(
              title: const Text('King James Version'),
              trailing: _lang == 'en'
                  ? Icon(Icons.check, color: CouleursTheme.encre(ctx))
                  : null,
              onTap: () => Navigator.pop(ctx, 'en'),
            ),
          ],
        ),
      ),
    );
    if (choix == null || choix == _lang) return;
    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setString('nouveau_bible_version', choix);
    } catch (_) {}
    if (!mounted) return;
    setState(() => _version = choix);
    await _charger();
    if (_livre != null && _chapitre != null) {
      await _chargerSurlignes();
      final ref = _refSelectionnee;
      if (ref != null) {
        final favori = await _svc.estFavori(_lang, ref);
        if (mounted) setState(() => _favoriSelectionne = favori);
      }
    }
  }

  Future<void> _charger() async {
    await _svc.charger();
    final reprise = await _svc.reprise(_lang);
    final favoris = await _svc.favoris(_lang);
    if (!mounted) return;
    setState(() {
      _livres = _svc.livres(_lang);
      _reprise = reprise;
      _favoris = favoris;
    });
  }

  @override
  void dispose() {
    // Une suppression en attente part avant la fermeture.
    _suppressionDifferee.confirmerMaintenant();
    _delaiRecherche?.cancel();
    _rechercheCtrl.dispose();
    _dictCtrl.dispose();
    _recherchePersoCtrl.dispose();
    _rechercheVersetCtrl.dispose();
    _rechercheNotesCtrl.dispose();
    _sujetScrollCtrl.dispose();
    _lectureScrollCtrl.dispose();
    _svc.arreterAudio();
    super.dispose();
  }

  void _retourAccueil() {
    setState(() {
      _vue = _Vue.accueil;
      _ongletAncien = null;
      _livre = null;
      _chapitre = null;
      _versetSelectionne = null;
      _sujetVersetsOuvert = null;
      _enoch = false;
      _enochFr = false;
      _livreEnoch = null;
    });
  }

  /// Changement de chapitre manuel : l'audio en cours
  /// s'arrête, sauf garderAudio vrai pour l'enchaînement
  /// automatique. Le suivi du verset repart à zéro.
  void _ouvrirLecture(int livre, int chapitre,
      {bool garderAudio = false, int? verset}) {
    if (!garderAudio && _enCoursAudio) {
      unawaited(_svc.arreterAudio());
    }
    final numeroVerset = verset ?? 1;
    final ref = BibleVerseRef(livre, chapitre, numeroVerset,
        _svc.texteVerset(_lang, livre, chapitre, numeroVerset) ?? '');
    _svc.enregistrerReprise(_lang, ref);
    setState(() {
      _enoch = false;
      _enochFr = false;
      _livreEnoch = null;
      _livre = livre;
      _chapitre = chapitre;
      _vue = _Vue.lecture;
      _versetSelectionne = null;
      _versetReprise = verset;
      _reprise = ref;
      _enCoursAudio = garderAudio ? _enCoursAudio : false;
      _versetLu = 0;
      _suiviEstime = false;
      _sourceAudioPro = garderAudio ? _sourceAudioPro : false;
      _positionAudio = Duration.zero;
      _tamponAudio = Duration.zero;
      _dureeAudio = Duration.zero;
      _clesVersets.clear();
    });
    _chargerSurlignes();
    _chargerTelecharge();
    _defilerVersetReprise();
  }

  /// Reprise au verset surligné, défilement doux après
  /// le premier rendu. Mouvement réduit, saut net.
  void _defilerVersetReprise() {
    final verset = _versetReprise;
    if (verset == null || verset <= 1) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final cle = _clesVersets[verset];
      final contexte = cle?.currentContext;
      if (contexte == null) {
        if (_lectureScrollCtrl.hasClients) {
          final cible = ((verset - 1) * 72.0)
              .clamp(0.0, _lectureScrollCtrl.position.maxScrollExtent);
          if (mouvementReduit(context)) {
            _lectureScrollCtrl.jumpTo(cible);
          } else {
            _lectureScrollCtrl.animateTo(
              cible,
              duration: const Duration(milliseconds: 350),
              curve: Curves.easeOutCubic,
            );
          }
        }
        return;
      }
      Scrollable.ensureVisible(
        contexte,
        alignment: 0.25,
        duration: mouvementReduit(context)
            ? Duration.zero
            : const Duration(milliseconds: 350),
        curve: Curves.easeOutCubic,
      );
    });
  }

  /// Ouverture d'un chapitre d'Hénoch : pas de reprise dans les
  /// 66 livres, pas de surlignage, lecture hors des 66 livres.
  void _ouvrirLectureEnoch(int livreEnoch, int chapitre,
      {bool garderAudio = false}) {
    if (!garderAudio && _enCoursAudio) {
      unawaited(_svc.arreterAudio());
    }
    setState(() {
      _enoch = true;
      _enochFr = false;
      _livreEnoch = livreEnoch;
      _livre = null;
      _chapitre = chapitre;
      _vue = _Vue.lecture;
      _versetSelectionne = null;
      _enCoursAudio = garderAudio ? _enCoursAudio : false;
      _versetLu = 0;
      _suiviEstime = false;
      _sourceAudioPro = garderAudio ? _sourceAudioPro : false;
      _positionAudio = Duration.zero;
      _tamponAudio = Duration.zero;
      _dureeAudio = Duration.zero;
      _clesVersets.clear();
    });
  }

  /// Ouverture d'un chapitre français d'Hénoch, numéro global
  /// 1 à 105. La partie sert pour le retour vers la grille.
  void _ouvrirLectureEnochFr(int partie, int chapitreGlobal,
      {bool garderAudio = false}) {
    if (!garderAudio && _enCoursAudio) {
      unawaited(_svc.arreterAudio());
    }
    setState(() {
      _enoch = true;
      _enochFr = true;
      _livreEnoch = partie;
      _livre = null;
      _chapitre = chapitreGlobal;
      _vue = _Vue.lecture;
      _versetSelectionne = null;
      _enCoursAudio = garderAudio ? _enCoursAudio : false;
      _versetLu = 0;
      _suiviEstime = false;
      _sourceAudioPro = garderAudio ? _sourceAudioPro : false;
      _positionAudio = Duration.zero;
      _tamponAudio = Duration.zero;
      _dureeAudio = Duration.zero;
      _clesVersets.clear();
    });
  }

  /// Nombre de chapitres du livre ou de la partie en cours de
  /// lecture, pour la navigation et l'affichage Chapitre X sur Y.
  int get _totalChapitresLecture {
    if (_enoch) {
      if (_enochFr) return chapitresEnochFr.length;
      final livre = _livreEnoch ?? 0;
      if (livre < 0 || livre >= livresEnoch.length) return 0;
      return livresEnoch[livre].chapitres.length;
    }
    final livre = _livreAffiche;
    return livre < _livres.length ? _livres[livre].chapters.length : 0;
  }

  bool get _peutPrecedent => (_chapitre ?? 1) > 1;

  bool get _peutSuivant {
    final total = _totalChapitresLecture;
    return total > 0 && (_chapitre ?? 1) < total;
  }

  /// Changement de chapitre depuis la lecture, par les
  /// boutons Précédent et Suivant. Manuel, donc l'audio
  /// en cours s'arrête. Hénoch français navigue de 1 à 105,
  /// la partie se retrouve depuis le chapitre. Hénoch
  /// anglais et les 66 livres restent dans le livre.
  void _allerChapitre(int chapitre) {
    if (_enoch) {
      if (_enochFr) {
        var partie = 0;
        for (var i = 0; i < partiesEnochFr.length; i++) {
          if (chapitre >= partiesEnochFr[i].debut &&
              chapitre <= partiesEnochFr[i].fin) {
            partie = i;
            break;
          }
        }
        _ouvrirLectureEnochFr(partie, chapitre);
      } else {
        _ouvrirLectureEnoch(_livreEnoch ?? 0, chapitre);
      }
    } else {
      _ouvrirLecture(_livreAffiche, chapitre);
    }
  }

  void _allerPrecedent() {
    final chapitre = _chapitre;
    if (chapitre == null || chapitre <= 1) return;
    _allerChapitre(chapitre - 1);
  }

  void _allerSuivant() {
    final chapitre = _chapitre;
    if (chapitre == null) return;
    final total = _totalChapitresLecture;
    if (total <= 0 || chapitre >= total) return;
    _allerChapitre(chapitre + 1);
  }

  /// Verset en cours de lecture : surlignage et défilement.
  /// Estimé pour l'audio professionnel, exact pour la voix
  /// du téléphone.
  void _surVersetLu(int numero, {bool estime = false}) {
    if (!mounted) return;
    if (_versetLu == numero && _suiviEstime == estime) return;
    setState(() {
      _versetLu = numero;
      _suiviEstime = estime;
    });
    _defilerVersetLu();
  }

  /// Progression de l'audio professionnel : verset estimé
  /// depuis la position et la durée du lecteur.
  void _surProgressionAudio(Duration position, Duration duree) {
    final estime = versetEstimeAudio(position, duree, _versets().length);
    if (estime > 0) _surVersetLu(estime, estime: true);
  }

  /// Fractions de la double barre de tampon, bornées entre 0
  /// et 1, zéro sans durée connue.
  double get _fractionPosition {
    if (_dureeAudio.inMicroseconds <= 0) return 0;
    return (_positionAudio.inMicroseconds / _dureeAudio.inMicroseconds)
        .clamp(0.0, 1.0);
  }

  double get _fractionTampon {
    if (_dureeAudio.inMicroseconds <= 0) return 0;
    return (_tamponAudio.inMicroseconds / _dureeAudio.inMicroseconds)
        .clamp(0.0, 1.0);
  }

  /// Portion tamponnée de l'audio professionnel : position
  /// écoutée, portion tamponnée et durée, pour la double
  /// barre. Mise à jour limitée pour ne pas reconstruire
  /// la lecture à chaque événement du lecteur.
  void _surTamponAudio(Duration position, Duration tampon, Duration duree) {
    if (!mounted) return;
    final maintenant = DateTime.now();
    if (_dernierTamponAffiche != null &&
        maintenant.difference(_dernierTamponAffiche!).inMilliseconds < 400 &&
        _dureeAudio == duree) {
      return;
    }
    _dernierTamponAffiche = maintenant;
    setState(() {
      _positionAudio = position;
      _tamponAudio = tampon;
      _dureeAudio = duree;
    });
  }

  /// Défilement vers le verset lu, après le rendu.
  void _defilerVersetLu() {
    final numero = _versetLu;
    if (numero <= 0) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      final context = _clesVersets[numero]?.currentContext;
      if (context == null) return;
      Scrollable.ensureVisible(context,
          alignment: 0.15, duration: const Duration(milliseconds: 400));
    });
  }

  /// Index global anglais d'Hénoch (0 à 24) depuis le livre
  /// et le chapitre dans le livre.
  int _indexGlobalEnochEn(int livre, int chapitre) {
    var base = 0;
    for (var i = 0; i < livre && i < livresEnoch.length; i++) {
      base += livresEnoch[i].chapitres.length;
    }
    return base + chapitre - 1;
  }

  /// Bascule d'Hénoch vers l'autre langue, au chapitre
  /// correspondant. Sans équivalent, un message l'indique.
  void _basculerLangueEnoch() {
    final chapitre = _chapitre;
    if (chapitre == null) return;
    if (_enochFr) {
      final indexEn = enochFrVersEn[chapitre - 1];
      if (indexEn < 0) {
        ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Sans équivalent en anglais.'))));
        return;
      }
      var reste = indexEn;
      var livre = 0;
      while (livre < livresEnoch.length &&
          reste >= livresEnoch[livre].chapitres.length) {
        reste -= livresEnoch[livre].chapitres.length;
        livre++;
      }
      _ouvrirLectureEnoch(livre, reste + 1);
    } else {
      final indexGlobal = _indexGlobalEnochEn(_livreEnoch ?? 0, chapitre);
      final chapitreFr = enochEnVersFr[indexGlobal];
      if (chapitreFr == 0) {
        ScaffoldMessenger.of(context).showSnackBar(
            SnackBar(content: Text(tr('Sans équivalent en français.'))));
        return;
      }
      var partie = 0;
      for (var i = 0; i < partiesEnochFr.length; i++) {
        if (chapitreFr >= partiesEnochFr[i].debut &&
            chapitreFr <= partiesEnochFr[i].fin) {
          partie = i;
          break;
        }
      }
      _ouvrirLectureEnochFr(partie, chapitreFr);
    }
  }

  String _nomLivre(int livre) => _livres.isNotEmpty && livre < _livres.length
      ? _livres[livre].name
      : _svc.nomLivre(_lang, livre);

  List<String> _versets() {
    if (_enoch) {
      if (_livreEnoch == null || _chapitre == null) return const [];
      if (_enochFr) {
        if (_chapitre! < 1 || _chapitre! > chapitresEnochFr.length) {
          return const [];
        }
        return chapitresEnochFr[_chapitre! - 1].versets;
      }
      final livre = livresEnoch[_livreEnoch!];
      if (_chapitre! < 1 || _chapitre! > livre.chapitres.length) {
        return const [];
      }
      return livre.chapitres[_chapitre! - 1].versets;
    }
    if (_livre == null || _chapitre == null) return const [];
    return _svc.versetsChapitre(_lang, _livre!, _chapitre!);
  }

  Future<void> _chargerSurlignes() async {
    if (_enoch || _livre == null || _chapitre == null) return;
    final versets = _versets();
    final trouves = <int>{};
    for (var i = 0; i < versets.length; i++) {
      final ref = BibleVerseRef(_livre!, _chapitre!, i + 1, versets[i]);
      if (await _svc.estSurligne(_lang, ref)) trouves.add(i + 1);
    }
    if (mounted) setState(() => _surlignes = trouves);
  }

  Future<void> _selectionnerVerset(int verset) async {
    final ref = BibleVerseRef(_livre!, _chapitre!, verset,
        _svc.texteVerset(_lang, _livre!, _chapitre!, verset) ?? '');
    final favori = await _svc.estFavori(_lang, ref);
    final surligne = await _svc.estSurligne(_lang, ref);
    if (!mounted) return;
    setState(() {
      _versetSelectionne = verset;
      _favoriSelectionne = favori;
      if (surligne) {
        _surlignes = {..._surlignes, verset};
      } else {
        _surlignes = {..._surlignes}..remove(verset);
      }
    });
  }

  BibleVerseRef? get _refSelectionnee {
    final v = _versetSelectionne;
    if (_enoch || v == null || _livre == null || _chapitre == null) {
      return null;
    }
    return BibleVerseRef(_livre!, _chapitre!, v,
        _svc.texteVerset(_lang, _livre!, _chapitre!, v) ?? '');
  }

  /// Indicateur de téléchargement du chapitre en cours, pour le
  /// hors ligne. Hénoch n'a pas de chapitre téléchargeable.
  Future<void> _chargerTelecharge() async {
    if (_enoch) return;
    final livre = _livre;
    final chapitre = _chapitre;
    if (livre == null || chapitre == null) return;
    final telecharge = await _svc.chapitreTelecharge(_lang, livre, chapitre);
    if (mounted) setState(() => _telechargeChapitre = telecharge);
  }

  /// Bascule du téléchargement du chapitre en cours : téléchargé,
  /// un toucher le retire du téléphone.
  Future<void> _basculerTelechargement() async {
    final livre = _livre;
    final chapitre = _chapitre;
    if (_enoch || livre == null || chapitre == null || _telechargementEnCours) {
      return;
    }
    if (_telechargeChapitre) {
      await _svc.supprimerChapitreTelecharge(_lang, livre, chapitre);
      if (mounted) setState(() => _telechargeChapitre = false);
      return;
    }
    setState(() => _telechargementEnCours = true);
    final ok = await _svc.telechargerChapitre(_lang, livre, chapitre);
    if (!mounted) return;
    setState(() {
      _telechargementEnCours = false;
      _telechargeChapitre = ok;
    });
    if (!ok) {
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(
          content: Text(
              tr('Téléchargement impossible, vérifiez votre connexion.'))));
    }
  }

  /// Lecture du chapitre : un seul bouton, le système choisit
  /// la source. Audio professionnel en streaming d'abord, voix
  /// du téléphone quand l'audio ne peut pas jouer. Si le tampon
  /// s'épuise en cours de lecture, connexion perdue, la voix
  /// reprend depuis le verset en cours. L'enchaînement du
  /// chapitre suivant ne vaut que pour l'audio professionnel.
  Future<void> _basculerAudioChapitre() async {
    final livre = _livre;
    final chapitre = _chapitre;
    if (livre == null || chapitre == null) return;
    if (_enCoursAudio) {
      await _svc.arreterAudio();
      if (mounted) {
        setState(() {
          _enCoursAudio = false;
          _versetLu = 0;
          _sourceAudioPro = false;
          _positionAudio = Duration.zero;
          _tamponAudio = Duration.zero;
          _dureeAudio = Duration.zero;
          _suiviEstime = false;
          _sourceAudioPro = false;
          _positionAudio = Duration.zero;
          _tamponAudio = Duration.zero;
          _dureeAudio = Duration.zero;
        });
      }
      return;
    }
    setState(() {
      _enCoursAudio = true;
      _sourceAudioPro = true;
      _versetLu = 0;
      _suiviEstime = false;
      _positionAudio = Duration.zero;
      _tamponAudio = Duration.zero;
      _dureeAudio = Duration.zero;
    });
    final total = _versets().length;
    final ok = await _svc.ecouterChapitreAudio(_lang, livre, chapitre,
        totalVersets: total,
        onTermine: () => _apresChapitreAudio(livre, chapitre),
        onProgression: (position, duree) =>
            _surProgressionAudio(position, duree),
        onTampon: (position, tampon, duree) =>
            _surTamponAudio(position, tampon, duree),
        onTamponEpuise: () => _reprendreVoixDepuisVerset(livre, chapitre));
    if (!ok) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(
            content: Text(
                tr('Audio indisponible, lecture par la voix du téléphone.'))));
      }
      await _lireVoixChapitre(livre, chapitre);
    }
  }

  /// Lecture du chapitre par la voix du téléphone, depuis le
  /// verset donné. La voix cite le livre et le chapitre, puis
  /// lit le texte complet verset par verset.
  Future<void> _lireVoixChapitre(int livre, int chapitre,
      {int depuisVerset = 1}) async {
    if (mounted) setState(() => _sourceAudioPro = false);
    final ok = await _svc.ecouterChapitre(_lang, livre, chapitre,
        depuisVerset: depuisVerset, onVersetLu: (v) => _surVersetLu(v));
    if (!ok && mounted) {
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(audioFailureMessage())));
    }
    if (mounted) {
      setState(() {
        _enCoursAudio = false;
        _versetLu = 0;
        _suiviEstime = false;
        _sourceAudioPro = false;
        _positionAudio = Duration.zero;
        _tamponAudio = Duration.zero;
        _dureeAudio = Duration.zero;
      });
    }
  }

  /// Tampon épuisé en cours de lecture pro : la voix du
  /// téléphone reprend depuis le verset en cours, sans
  /// recommencer le chapitre.
  Future<void> _reprendreVoixDepuisVerset(int livre, int chapitre) async {
    if (!mounted || !_enCoursAudio) return;
    final depuis = _versetLu > 0 ? _versetLu : 1;
    await _lireVoixChapitre(livre, chapitre, depuisVerset: depuis);
  }

  /// Lecture du chapitre en audio professionnel, sans bascule :
  /// appelée par l'enchaînement automatique du chapitre suivant.
  /// _enCoursAudio reste vrai tant que la chaîne joue, il ne
  /// revient à faux qu'à l'arrêt, en fin de livre ou après le
  /// repli voix terminé.
  Future<void> _jouerAudioChapitre(int livre, int chapitre) async {
    final total = _versets().length;
    final ok = await _svc.ecouterChapitreAudio(_lang, livre, chapitre,
        totalVersets: total,
        onTermine: () => _apresChapitreAudio(livre, chapitre),
        onProgression: (position, duree) =>
            _surProgressionAudio(position, duree),
        onTampon: (position, tampon, duree) =>
            _surTamponAudio(position, tampon, duree),
        onTamponEpuise: () => _reprendreVoixDepuisVerset(livre, chapitre));
    if (!ok) {
      await _lireVoixChapitre(livre, chapitre);
    }
  }

  /// Fin d'un chapitre en audio professionnel : on enchaîne le
  /// chapitre suivant du même livre, comme sur le site. En fin
  /// de livre, la lecture s'arrête et un message l'indique.
  void _apresChapitreAudio(int livre, int chapitre) {
    if (!mounted || !_enCoursAudio) return;
    final total = livre < _livres.length ? _livres[livre].chapters.length : 0;
    if (chapitre < total) {
      _ouvrirLecture(livre, chapitre + 1, garderAudio: true);
      unawaited(_jouerAudioChapitre(livre, chapitre + 1));
    } else {
      setState(() {
        _enCoursAudio = false;
        _versetLu = 0;
        _suiviEstime = false;
        _sourceAudioPro = false;
        _positionAudio = Duration.zero;
        _tamponAudio = Duration.zero;
        _dureeAudio = Duration.zero;
      });
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(tr('Fin du livre'))));
    }
  }

  /// Lecture d'un chapitre d'Hénoch : voix du téléphone
  /// seulement, dans la langue affichée, français ou anglais.
  Future<void> _basculerAudioEnoch() async {
    if (_enCoursAudio) {
      await _svc.arreterAudio();
      if (mounted) {
        setState(() {
          _enCoursAudio = false;
          _versetLu = 0;
          _sourceAudioPro = false;
          _positionAudio = Duration.zero;
          _tamponAudio = Duration.zero;
          _dureeAudio = Duration.zero;
        });
      }
      return;
    }
    setState(() => _enCoursAudio = true);
    final ok = await _svc.ecouterTextes(_enochFr ? 'fr' : 'en', _versets(),
        onVersetLu: (v) => _surVersetLu(v));
    if (!ok && mounted) {
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(audioFailureMessage())));
    }
    if (mounted) {
      setState(() {
        _enCoursAudio = false;
        _versetLu = 0;
      });
    }
  }

  Future<void> _demanderTexte({
    required String titre,
    required String indication,
    required Future<String?> valeurInitiale,
    required Future<void> Function(String) enregistrer,
  }) async {
    final initiale = await valeurInitiale;
    if (!mounted) return;
    final ctrl = TextEditingController(text: initiale ?? '');
    final saisie = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(titre),
        content: TextField(
          controller: ctrl,
          decoration: InputDecoration(hintText: indication),
          maxLines: 3,
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(ctx, ctrl.text),
            child: Text(tr('Enregistrer')),
          ),
        ],
      ),
    );
    if (saisie == null) return;
    final ref = _refSelectionnee;
    if (ref != null) await enregistrer(saisie);
  }

  void _ouvrirDictionnaireMot(String mot) {
    final propre = mot.replaceAll(RegExp(r'[^A-Za-zÀ-ÿœŒæÆ-]'), '');
    if (propre.isEmpty) return;
    showModalBottomSheet<void>(
      context: context,
      builder: (ctx) => FutureBuilder<List<LittreEntry>>(
        future: _svc.definir(propre),
        builder: (context, snap) {
          final entrees = snap.data ?? const <LittreEntry>[];
          return Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(propre,
                    style: const TextStyle(
                        fontSize: 18, fontWeight: FontWeight.w800)),
                const SizedBox(height: 8),
                if (!snap.hasData)
                  const CircularProgressIndicator()
                else if (entrees.isEmpty)
                  Text(tr('Aucune entrée trouvée pour ce mot.'))
                else
                  Flexible(
                    child: ListView(
                      shrinkWrap: true,
                      children: [
                        for (final e in entrees) ...[
                          Text(e.word,
                              style:
                                  const TextStyle(fontWeight: FontWeight.w700)),
                          if (e.nature.isNotEmpty) Text(e.nature),
                          for (final d in e.definitions)
                            Padding(
                              padding: const EdgeInsets.only(top: 4),
                              child: Text(d),
                            ),
                        ],
                      ],
                    ),
                  ),
              ],
            ),
          );
        },
      ),
    );
  }

  /// Mots affichés : le serveur quand il a répondu, sinon le
  /// repli local, 48 mots essentiels et 66 mots par livre
  /// fusionnés, mêmes règles que le seed serveur.
  List<MotDictionnaire> get _motsDictionnaireAffiches =>
      _motsDictionnaire.isNotEmpty
          ? _motsDictionnaire
          : fusionnerMotsDictionnaire(kBibleDictionary, kBibleBookWords);

  /// Personnages affichés : le serveur quand il a répondu,
  /// sinon les 105 fiches locales converties, mêmes règles que
  /// le seed serveur.
  List<PersonnageBiblique> get _personnagesDictionnaireAffiches =>
      _personnagesDictionnaire.isNotEmpty
          ? _personnagesDictionnaire
          : [
              for (final fiche in _toutesFichesPersonnages)
                personnageDepuisFiche(fiche),
            ];

  /// Vrai quand aucun contenu serveur n'est arrivé : la page
  /// montre le repli local et le dit dans la barre de synchro.
  bool get _dictRepliLocal =>
      _motsDictionnaire.isEmpty && _personnagesDictionnaire.isEmpty;

  /// Synchronisation du dictionnaire, maquette validée : à la
  /// première ouverture de la vue et par le bouton
  /// Synchroniser. Hors ligne, la copie locale ou le repli
  /// local reste affiché, sans erreur bloquante.
  Future<void> _chargerDictionnaireServeur({bool forcer = false}) async {
    if (_dictSynchroEnCours) return;
    if (_dictCharge && !forcer) return;
    _dictCharge = true;
    setState(() => _dictSynchroEnCours = true);
    try {
      final (mots, personnages) = await api.synchroniserDictionnaire();
      if (!mounted) return;
      final derniere = await api.derniereSynchroDictionnaire();
      final precedente = await api.synchroPrecedenteDictionnaire();
      setState(() {
        _motsDictionnaire = mots;
        _personnagesDictionnaire = personnages;
        _dictDerniereSynchro = derniere;
        _dictSynchroPrecedente = precedente;
      });
    } catch (_) {
      try {
        final mots = await api.fetchDictionnaireMots();
        final personnages = await api.fetchPersonnagesBibliques();
        if (!mounted) return;
        setState(() {
          _motsDictionnaire = mots;
          _personnagesDictionnaire = personnages;
        });
      } catch (_) {}
    } finally {
      if (mounted) setState(() => _dictSynchroEnCours = false);
    }
  }

  String _heureCourte(DateTime? date) {
    if (date == null) return '';
    final locale = date.toLocal();
    final heures = locale.hour.toString().padLeft(2, '0');
    final minutes = locale.minute.toString().padLeft(2, '0');
    return '$heures:$minutes';
  }

  Future<void> _chargerFavoris() async {
    final liste = await _svc.favoris(_lang);
    if (mounted) setState(() => _favoris = liste);
  }

  /// Charge mes notes depuis le compte. Silencieux hors
  /// connexion, l'écran Mes notes dit alors quoi faire.
  /// Un échec réseau garde la liste déjà affichée.
  Future<void> _chargerNotes() async {
    if (!_notesSvc.connecte || _notesEnCours) return;
    setState(() {
      _notesEnCours = true;
      _notesErreur = false;
    });
    try {
      final notes = await _notesSvc.mesNotes();
      if (mounted) setState(() => _notes = notes);
    } catch (_) {
      if (mounted) setState(() => _notesErreur = true);
    } finally {
      if (mounted) setState(() => _notesEnCours = false);
    }
  }

  /// Ma note pour ce verset et cette langue, si elle existe.
  NoteBible? _notePour(int livre, int chapitre, int verset, String langue) {
    for (final note in _notes) {
      if (note.livre == livre &&
          note.chapitre == chapitre &&
          note.verset == verset &&
          note.langue == langue) {
        return note;
      }
    }
    return null;
  }

  /// Versets notés du chapitre en lecture, repère doré.
  Set<int> get _versetsNotes {
    if (_enoch || _livre == null || _chapitre == null) return const {};
    return {
      for (final note in _notes)
        if (note.livre == _livre &&
            note.chapitre == _chapitre &&
            note.langue == _lang)
          note.verset,
    };
  }

  void _messageNotes(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
  }

  /// Suppression de note annulable, lot 8. La note sort de
  /// la liste tout de suite. Le serveur ne la perd qu'après
  /// 5 secondes sans annulation.
  void _supprimerNoteAvecAnnulation(NoteBible note) {
    final index = _notes.indexWhere((n) => n.id == note.id);
    setState(() => _notes = [
          for (final n in _notes)
            if (n.id != note.id) n,
        ]);
    _suppressionDifferee.programmer(() async {
      try {
        await _notesSvc.supprimer(note.id);
      } catch (e) {
        if (!mounted) return;
        setState(() {
          final liste = [..._notes];
          liste.insert(index.clamp(0, liste.length), note);
          _notes = liste;
        });
        _messageNotes(messageErreurHumain(e));
      }
    });
    montrerAnnulationSuppression(
      context,
      message: tr('Note supprimée.'),
      onAnnuler: () {
        _suppressionDifferee.annuler();
        if (!mounted) return;
        setState(() {
          final liste = [..._notes];
          if (!liste.any((n) => n.id == note.id)) {
            liste.insert(index.clamp(0, liste.length), note);
          }
          _notes = liste;
        });
      },
    );
  }

  /// Retrait de favori annulable, lot 8, même délai.
  void _retirerFavoriAvecAnnulation(BibleVerseRef ref) {
    final index = _favoris.indexOf(ref);
    setState(() => _favoris = [
          for (final f in _favoris)
            if (f != ref) f,
        ]);
    _suppressionDifferee.programmer(() async {
      await _svc.basculerFavori(_lang, ref);
      await _chargerFavoris();
    });
    montrerAnnulationSuppression(
      context,
      message: tr('Favori retiré.'),
      onAnnuler: () {
        _suppressionDifferee.annuler();
        if (!mounted) return;
        setState(() {
          final liste = [..._favoris];
          if (!liste.contains(ref)) {
            liste.insert(index.clamp(0, liste.length), ref);
          }
          _favoris = liste;
        });
      },
    );
  }

  /// Feuille de note, maquette validée : verset cité exact
  /// selon la langue, mention notes privées, enregistrer,
  /// supprimer avec confirmation quand la note existe.
  /// L'ancienne note locale préremplit la feuille, puis
  /// part sur le compte à l'enregistrement, sans perte.
  Future<void> _ouvrirFeuilleNote({
    required int livre,
    required int chapitre,
    required int verset,
    required String langue,
  }) async {
    if (!_notesSvc.connecte) {
      _messageNotes(tr(
          'Connectez-vous pour ajouter une note. Vos notes sont privées, sur votre compte.'));
      return;
    }
    final existante = _notePour(livre, chapitre, verset, langue);
    final ref = BibleVerseRef(livre, chapitre, verset,
        _svc.texteVerset(langue, livre, chapitre, verset) ?? '');
    var initiale = existante?.texte ?? '';
    if (existante == null) {
      initiale = await _svc.note(langue, ref) ?? '';
    }
    if (!mounted) return;
    final ctrl = TextEditingController(text: initiale);
    final reference = '${_svc.nomLivre(langue, livre)} $chapitre:$verset';
    final version =
        langue == 'en' ? 'King James Version' : 'Version Louis Segond 1910';
    var enCours = false;
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setSheetState) => SafeArea(
          child: Padding(
            padding: EdgeInsets.fromLTRB(
                16, 16, 16, 16 + MediaQuery.viewInsetsOf(ctx).bottom),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  existante == null ? tr('Ajouter une note') : tr('Ma note'),
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(ctx),
                  ),
                ),
                const SizedBox(height: 4),
                Text('$reference · $version',
                    style:
                        TextStyle(color: CouleursTheme.encreSecondaire(ctx))),
                if (ref.text.isNotEmpty) ...[
                  const SizedBox(height: 12),
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.or.withValues(alpha: 0.12),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                          color: PaletteNouvelle.or.withValues(alpha: 0.5)),
                    ),
                    child: Text(
                      ref.text,
                      style: TextStyle(
                        fontStyle: FontStyle.italic,
                        color: CouleursTheme.encre(ctx),
                        height: 1.4,
                      ),
                    ),
                  ),
                ],
                const SizedBox(height: 12),
                Row(
                  children: [
                    Icon(LucideIcons.lock,
                        size: 16, color: CouleursTheme.orIcone(ctx)),
                    const SizedBox(width: 6),
                    Expanded(
                      child: Text(
                        tr('Vos notes sont privées. Vous seul pouvez les voir, sur tous vos appareils.'),
                        style: TextStyle(
                            fontSize: 13,
                            color: CouleursTheme.encreSecondaire(ctx)),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: ctrl,
                  maxLines: 5,
                  maxLength: longueurMaxNoteBible,
                  style: TextStyle(color: CouleursTheme.encre(ctx)),
                  decoration: InputDecoration(
                    hintText: tr('Écrire une note…'),
                    border: const OutlineInputBorder(),
                    filled: true,
                    fillColor: CouleursTheme.fond(ctx),
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    if (existante != null)
                      TextButton.icon(
                        onPressed: enCours
                            ? null
                            : () async {
                                final confirme =
                                    await _confirmerSuppressionNote(ctx);
                                if (!confirme || !ctx.mounted) return;
                                setSheetState(() => enCours = true);
                                try {
                                  await _notesSvc.supprimer(existante.id);
                                  if (!mounted) return;
                                  setState(() => _notes = [
                                        for (final n in _notes)
                                          if (n.id != existante.id) n,
                                      ]);
                                  if (ctx.mounted) Navigator.pop(ctx);
                                  _messageNotes(tr('Note supprimée.'));
                                } catch (_) {
                                  if (ctx.mounted) {
                                    setSheetState(() => enCours = false);
                                  }
                                  _messageNotes(tr(
                                      'Suppression impossible, vérifiez votre connexion.'));
                                }
                              },
                        icon: const Icon(LucideIcons.trash2),
                        label: Text(tr('Supprimer')),
                      ),
                    const Spacer(),
                    TextButton(
                      onPressed: enCours ? null : () => Navigator.pop(ctx),
                      child: Text(tr('Annuler')),
                    ),
                    FilledButton(
                      onPressed: enCours
                          ? null
                          : () async {
                              final texte = ctrl.text.trim();
                              if (texte.isEmpty) {
                                _messageNotes(tr(
                                    'Écrivez votre note avant d’enregistrer.'));
                                return;
                              }
                              setSheetState(() => enCours = true);
                              try {
                                final note = await _notesSvc.enregistrer(
                                  livre: livre,
                                  chapitre: chapitre,
                                  verset: verset,
                                  langue: langue,
                                  texte: texte,
                                );
                                // L'ancienne note locale a rejoint
                                // le compte, elle ne reste pas en
                                // double sur cet appareil.
                                await _svc.enregistrerNote(langue, ref, '');
                                if (!mounted) return;
                                setState(() => _notes = [
                                      note,
                                      for (final n in _notes)
                                        if (n.id != note.id) n,
                                    ]);
                                if (ctx.mounted) Navigator.pop(ctx);
                                _messageNotes(
                                    tr('Votre note est enregistrée.'));
                              } catch (_) {
                                if (ctx.mounted) {
                                  setSheetState(() => enCours = false);
                                }
                                _messageNotes(tr(
                                    'Enregistrement impossible, vérifiez votre connexion.'));
                              }
                            },
                      child: Text(tr('Enregistrer')),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
    // Libération différée : la feuille se ferme en animation
    // après la fin du futur, le champ vit encore un instant.
    unawaited(
        Future<void>.delayed(const Duration(milliseconds: 500), ctrl.dispose));
  }

  /// Confirmation avant suppression définitive d'une note.
  Future<bool> _confirmerSuppressionNote(BuildContext ctx) async {
    final choix = await showDialog<bool>(
      context: ctx,
      builder: (dialogCtx) => AlertDialog(
        title: Text(tr('Supprimer cette note ?')),
        content: Text(tr(
            'La note sera supprimée de votre compte, sur tous vos appareils.')),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogCtx, false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(dialogCtx, true),
            child: Text(tr('Supprimer')),
          ),
        ],
      ),
    );
    return choix ?? false;
  }

  /// Toucher une note rouvre son verset, dans sa langue.
  Future<void> _ouvrirNote(NoteBible note) async {
    if (note.langue != _lang) {
      setState(() => _version = note.langue);
      await _charger();
      if (!mounted) return;
    }
    _ouvrirLecture(note.livre, note.chapitre);
    await _selectionnerVerset(note.verset);
  }

  Future<void> _chargerPlan() async {
    final lus = await _svc.joursLusPlan();
    if (mounted) setState(() => _joursLus = lus);
  }

  @override
  Widget build(BuildContext context) {
    return switch (_vue) {
      _Vue.accueil => _accueil(),
      _Vue.chapitres => _chapitres(),
      _Vue.lecture => _lecture(),
      _Vue.recherche => _recherche(),
      _Vue.dictionnaire => _dictionnaire(),
      _Vue.favoris => _favorisVue(),
      _Vue.notes => _notesVue(),
      _Vue.plan => _plan(),
      _Vue.reglages => _reglages(),
      _Vue.personnages => _personnages(),
      _Vue.versets => _versetsVue(),
      _Vue.enoch => _enochLivres(),
    };
  }

  Widget _entete({required String titre, VoidCallback? onRetour}) {
    return Container(
      color: CouleursTheme.carte(context),
      padding: const EdgeInsets.fromLTRB(8, 12, 16, 12),
      child: Row(
        children: [
          if (onRetour != null) RetourEcrit(onRetour: onRetour),
          Expanded(
            child: Text(
              titre,
              style: TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _accueil() {
    final ancien = _ongletAncien;
    return ListView(
      // Marge basse large, dernière tuile entière
      // au-dessus de la pilule de navigation.
      padding: EdgeInsets.fromLTRB(
          16, 16, 16, 96 + MediaQuery.paddingOf(context).bottom),
      children: [
        Container(
          padding: const EdgeInsets.fromLTRB(18, 14, 18, 16),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [
                PaletteNouvelle.bleuNuitProfond,
                PaletteNouvelle.bleuProfond,
                PaletteNouvelle.bleu,
                PaletteNouvelle.bleuDoux,
              ],
            ),
            borderRadius: BorderRadius.circular(22),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(children: [
                Expanded(
                  child: Text(
                    tr('Bible'),
                    style: const TextStyle(
                      color: Colors.white,
                      fontSize: 24,
                      height: 1.15,
                      fontWeight: FontWeight.w900,
                    ),
                  ),
                ),
                IconButton(
                  onPressed: _choisirLivreAccueil,
                  tooltip: tr('Rechercher un livre'),
                  icon: const Icon(LucideIcons.search, color: Colors.white),
                  style: IconButton.styleFrom(
                    backgroundColor: Colors.white.withValues(alpha: 0.18),
                  ),
                ),
              ]),
              const SizedBox(height: 10),
              Material(
                color: Colors.white.withValues(alpha: 0.16),
                borderRadius: BorderRadius.circular(999),
                child: InkWell(
                  borderRadius: BorderRadius.circular(999),
                  onTap: _choisirVersion,
                  child: Padding(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 13, vertical: 9),
                    child: Row(children: [
                      const Icon(LucideIcons.bookOpen,
                          size: 16, color: Colors.white),
                      const SizedBox(width: 7),
                      Flexible(
                        child: Text(
                        _libelleVersion,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: Colors.white,
                          fontWeight: FontWeight.w800,
                          fontSize: 13,
                        ),
                        ),
                      ),
                      const SizedBox(width: 4),
                      const Icon(LucideIcons.chevronDown,
                          size: 16, color: Colors.white),
                    ]),
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        if (_reprise != null) _carteReprise(),
        _selecteursLecture(surAccueil: true),
        const SizedBox(height: 8),
        PiluleOnglets(
          libelles: [
            '${tr('Tous')}, 66',
            '${tr('Ancien')}, 39',
            '${tr('Nouveau')}, 27',
          ],
          actif: ancien == null ? 0 : (ancien ? 1 : 2),
          onChoisir: (choix) => setState(() {
            _ongletAncien = choix == 0 ? null : choix == 1;
          }),
        ),
        if (ancien != null) ...[
          const SizedBox(height: 14),
          Text(
            ancien ? tr('Ancien Testament') : tr('Nouveau Testament'),
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w900,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 8),
          // Livres repliés par famille, liste courte quand
          // une famille s'ouvre, la liste ne traîne pas.
          for (final groupe in groupesTestament(ancien))
            Card(
              color: CouleursTheme.carte(context),
              margin: const EdgeInsets.only(bottom: 8),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(18),
                side: BorderSide(color: CouleursTheme.ligne(context)),
              ),
              child: ExpansionTile(
                initiallyExpanded: _livre != null &&
                    _livre! >= groupe.debut &&
                    _livre! <= groupe.fin,
                leading: const IconeDouce(LucideIcons.bookOpen, taille: 38),
                title: Text(
                  groupe.titre,
                  style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                subtitle: Text(
                  '${groupe.fin - groupe.debut + 1} ${tr('livres')} · '
                  '${ancien ? tr('Ancien Testament') : tr('Nouveau Testament')}',
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
                children: [
                  for (var livre = groupe.debut; livre <= groupe.fin; livre++)
                    ListTile(
                      dense: true,
                      title: Text(_nomLivre(livre)),
                      subtitle: Text(
                        livre < _livres.length
                            ? '${_livres[livre].chapters.length} ${tr('chapitres')}'
                            : '',
                      ),
                      trailing: livre == _livre
                          ? Icon(LucideIcons.check,
                              color: CouleursTheme.accentIcone(context))
                          : Icon(LucideIcons.chevronRight,
                              color: CouleursTheme.doux(context)),
                      onTap: () => setState(() {
                        _livre = livre;
                        _vue = _Vue.chapitres;
                      }),
                    ),
                ],
              ),
            ),
        ],
        const SizedBox(height: 16),
        Padding(
          padding: const EdgeInsets.only(top: 12, bottom: 4),
          child: Text(
            tr('Hors des 66 livres'),
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
        ),
        _tuileEnoch(),
        const SizedBox(height: 20),
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: Grille.tuile,
            crossAxisSpacing: Grille.tuile,
            mainAxisExtent: Grille.hauteurTuileLigne,
          ),
          itemCount: 10,
          itemBuilder: (context, index) => switch (index) {
            0 => _tuileGrille(
                LucideIcons.search, tr('Recherche'), _Vue.recherche,
                onOuvrir: null),
            1 => _tuileGrille(
                LucideIcons.bookOpen, tr('Dictionnaire'), _Vue.dictionnaire,
                onOuvrir: () => _chargerDictionnaireServeur()),
            2 => _tuileGrille(LucideIcons.sparkle, tr('Favoris'), _Vue.favoris,
                pastille: _favoris.length, onOuvrir: () => _chargerFavoris()),
            3 => _tuileGrille(
                LucideIcons.calendar, tr('Plan de lecture'), _Vue.plan,
                onOuvrir: () => _chargerPlan()),
            4 => _tuileGrille(
                LucideIcons.settings, tr('Réglages'), _Vue.reglages,
                onOuvrir: null),
            5 => _tuileGrille(
                LucideIcons.users, tr('Personnages'), _Vue.personnages,
                onOuvrir: null),
            6 => _tuileGrille(
                LucideIcons.bookmark, tr('Versets à mémoriser'), _Vue.versets,
                pastille: tousVersetsMemoriser.length - _sus.length,
                onOuvrir: null),
            7 => _tuileGrille(
                  LucideIcons.listOrdered, tr('Chapitres'), _Vue.chapitres,
                  onOuvrir: () {
                if (_reprise != null) _livre = _reprise!.book;
              }),
            8 => _tuileGrille(
                LucideIcons.stickyNote, tr('Mes notes'), _Vue.notes,
                pastille: _notes.length, onOuvrir: () => _chargerNotes()),
            // Cours bibliques, lot 5, 11 déc. 2026 nuit :
            // page poussée depuis la grille Bible, sans
            // doublon avec le plan de lecture.
            _ => _tuileGrille(
                LucideIcons.graduationCap, tr('Cours bibliques'), _Vue.accueil,
                onOuvrir: null,
                onTapPersonnalise: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder: (_) => const PageCoursBibliques(),
                      ),
                    )),
          },
        ),
      ],
    );
  }

  /// Tuile Hénoch, hors des 66 livres, 6 déc. 2026 : 5 livres,
  /// 25 chapitres, texte anglais dans les deux langues.
  Widget _tuileEnoch() {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        title: Text(tr('Hénoch'),
            style: const TextStyle(fontWeight: FontWeight.w700)),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(_lang == 'fr'
                ? '105 ${tr('chapitres')}'
                : '5 ${tr('livres')}, 25 ${tr('chapitres')}'),
          ],
        ),
        trailing:
            Icon(LucideIcons.chevronRight, color: CouleursTheme.encre(context)),
        onTap: () => setState(() {
          _enoch = true;
          _enochFr = _lang == 'fr';
          _livreEnoch = null;
          _vue = _Vue.enoch;
        }),
      ),
    );
  }

  /// Les sections d'Hénoch : 6 parties Martin en français,
  /// 5 livres anglais en anglais, plus les chapitres sans
  /// traduction dans l'autre langue, affichés dans leur
  /// langue et marqués.
  Widget _enochLivres() {
    final enFrancais = _enochFr;
    final nb = enFrancais ? partiesEnochFr.length + 2 : livresEnoch.length + 1;
    return Column(
      children: [
        _entete(titre: tr('Hénoch'), onRetour: _retourAccueil),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
          child: Align(
            alignment: Alignment.centerLeft,
            child: _pastille(tr('Hors des 66 livres')),
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 16),
            itemCount: nb,
            itemBuilder: (context, i) {
              if (enFrancais && i < partiesEnochFr.length) {
                final partie = partiesEnochFr[i];
                final nbChapitres = partie.fin - partie.debut + 1;
                return Card(
                  color: CouleursTheme.carte(context),
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    title: Text('${i + 1}, ${partie.titre}',
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Text('$nbChapitres ${tr('chapitres')}'),
                    trailing: Icon(LucideIcons.chevronRight,
                        color: CouleursTheme.encre(context)),
                    onTap: () => setState(() {
                      _livreEnoch = i;
                      _vue = _Vue.chapitres;
                    }),
                  ),
                );
              }
              if (!enFrancais && i < livresEnoch.length) {
                final livre = livresEnoch[i];
                return Card(
                  color: CouleursTheme.carte(context),
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    title: Text('${i + 1}, ${livre.titre}',
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle:
                        Text('${livre.chapitres.length} ${tr('chapitres')}'),
                    trailing: Icon(LucideIcons.chevronRight,
                        color: CouleursTheme.encre(context)),
                    onTap: () => setState(() {
                      _livreEnoch = i;
                      _vue = _Vue.chapitres;
                    }),
                  ),
                );
              }
              if (enFrancais) {
                // Chapitres anglais sans équivalent français :
                // livre 3, chapitre 1, Naissance de Noé, puis
                // livre 5, chapitre 5, ch. 108.
                final livreEn = i == partiesEnochFr.length ? 2 : 4;
                final chapitreEn = i == partiesEnochFr.length ? 1 : 5;
                final chapitre = livresEnoch[livreEn].chapitres[chapitreEn - 1];
                return Card(
                  color: CouleursTheme.carte(context),
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    title: Text(chapitre.titre,
                        style: const TextStyle(fontWeight: FontWeight.w700)),
                    subtitle: Text(tr('Sans traduction française')),
                    trailing: Icon(LucideIcons.chevronRight,
                        color: CouleursTheme.encre(context)),
                    onTap: () => _ouvrirLectureEnoch(livreEn, chapitreEn),
                  ),
                );
              }
              // Chapitre français sans équivalent anglais : 103.
              final chapitre = chapitresEnochFr[102];
              return Card(
                color: CouleursTheme.carte(context),
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  title: Text(chapitre.titre,
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                  subtitle: Text(tr('Sans traduction anglaise')),
                  trailing: Icon(LucideIcons.chevronRight,
                      color: CouleursTheme.encre(context)),
                  onTap: () => _ouvrirLectureEnochFr(5, 103),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  /// Reprise façon maquette : le dernier chapitre lu et le
  /// nombre total de chapitres du livre, puis le bouton
  /// « Continuer, chapitre N » vers le chapitre suivant.
  Widget _carteReprise() {
    final reprise = _reprise!;
    final livre = reprise.book;
    final total = livre < _livres.length ? _livres[livre].chapters.length : 0;
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [PaletteNouvelle.bleuProfond, PaletteNouvelle.bleu],
        ),
        borderRadius: BorderRadius.circular(22),
      ),
      child: Row(children: [
        Container(
          width: 48,
          height: 48,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: Colors.white.withValues(alpha: 0.18),
            borderRadius: BorderRadius.circular(16),
          ),
          child: const Icon(LucideIcons.bookOpen, color: Colors.white),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                '${tr('Reprendre')} ${_nomLivre(livre)} ${reprise.chapter}',
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  color: Colors.white,
                  fontSize: 16,
                  fontWeight: FontWeight.w900,
                ),
              ),
              const SizedBox(height: 3),
              Text(
                total > 0
                    ? '${tr('Verset')} ${reprise.verse} · ${tr('Chapitre')} ${reprise.chapter} ${tr('sur')} $total'
                    : '${tr('Verset')} ${reprise.verse}',
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.9),
                  fontSize: 13,
                ),
              ),
            ],
          ),
        ),
        FilledButton(
          onPressed: () =>
              _ouvrirLecture(livre, reprise.chapter, verset: reprise.verse),
          style: FilledButton.styleFrom(
            backgroundColor: Colors.white,
            foregroundColor: PaletteNouvelle.bleuFonce,
            padding: const EdgeInsets.symmetric(horizontal: 14),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(999),
            ),
          ),
          child: Text(tr('Continuer')),
        ),
      ]),
    );
  }

  Widget _tuileGrille(IconData icone, String titre, _Vue vue,
      {VoidCallback? onOuvrir,
      int? pastille,
      VoidCallback? onTapPersonnalise}) {
    return Card(
      color: CouleursTheme.carte(context),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: () {
          if (onTapPersonnalise != null) {
            onTapPersonnalise();
            return;
          }
          onOuvrir?.call();
          setState(() => _vue = vue);
        },
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Row(
            children: [
              IconeDouce(icone, taille: 38),
              const SizedBox(width: 8),
              Expanded(
                child: Text(titre,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(fontWeight: FontWeight.w700)),
              ),
              if (pastille != null && pastille > 0) ...[
                const SizedBox(width: 6),
                Container(
                  constraints: const BoxConstraints(minWidth: 30),
                  padding:
                      const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                  decoration: BoxDecoration(
                    color: PaletteNouvelle.bleu,
                    borderRadius: BorderRadius.circular(999),
                  ),
                  child: Text(
                    '$pastille',
                    maxLines: 1,
                    softWrap: false,
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                        color: Colors.white,
                        fontSize: 11.5,
                        fontWeight: FontWeight.w800),
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Widget _chapitres() {
    final enoch = _enoch;
    final livre = enoch ? (_livreEnoch ?? 0) : (_livre ?? 0);
    final nb = enoch
        ? _enochFr
            ? partiesEnochFr[livre].fin - partiesEnochFr[livre].debut + 1
            : livresEnoch[livre].chapitres.length
        : livre < _livres.length
            ? _livres[livre].chapters.length
            : 0;
    final titre = enoch
        ? _enochFr
            ? partiesEnochFr[livre].titre
            : livresEnoch[livre].titre
        : _nomLivre(livre);
    // En français, la grille porte les numéros globaux 1 à 105.
    final premier = enoch && _enochFr ? partiesEnochFr[livre].debut : 1;
    return Column(
      children: [
        _entete(
          titre: titre,
          onRetour: enoch
              ? () => setState(() {
                    _vue = _Vue.enoch;
                    _livreEnoch = null;
                  })
              : _retourAccueil,
        ),
        Expanded(
          child: GridView.builder(
            padding: const EdgeInsets.all(16),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 5,
              mainAxisSpacing: 10,
              crossAxisSpacing: 10,
            ),
            itemCount: nb,
            itemBuilder: (context, i) {
              final numero = premier + i;
              return FilledButton(
                onPressed: () => enoch
                    ? _enochFr
                        ? _ouvrirLectureEnochFr(livre, numero)
                        : _ouvrirLectureEnoch(livre, numero)
                    : _ouvrirLecture(livre, numero),
                style: FilledButton.styleFrom(
                  backgroundColor: CouleursTheme.carte(context),
                  foregroundColor: CouleursTheme.encre(context),
                  side: BorderSide(color: CouleursTheme.ligne(context)),
                  padding: EdgeInsets.zero,
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10)),
                ),
                child: Text('$numero',
                    style: const TextStyle(fontWeight: FontWeight.w700)),
              );
            },
          ),
        ),
      ],
    );
  }

  /// Sélecteurs Livre et Chapitre en haut de la vue lecture,
  /// 9 déc. 2026 : deux champs côte à côte, Livre à gauche,
  /// Chapitre à droite, styles de l'application, carte et
  /// bordure bleu nuit. Hénoch garde sa lecture sans eux.
  /// Sélecteurs Livre et Chapitre. Sur l'accueil, le choix
  /// d'un livre reste sur place, seul le choix d'un chapitre
  /// ouvre la lecture.
  Widget _selecteursLecture({bool surAccueil = false}) {
    final livre = _livreAffiche;
    final chapitre = _chapitreAffiche;
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
      child: Row(
        children: [
          Expanded(
            child: _boutonSelecteur(
              libelle: tr('Livre'),
              valeur: _nomLivre(livre),
              onTap: surAccueil ? _choisirLivreAccueil : _choisirLivre,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: _boutonSelecteur(
              libelle: tr('Chapitre'),
              valeur: '$chapitre',
              onTap: surAccueil ? _choisirChapitreAccueil : _choisirChapitre,
            ),
          ),
        ],
      ),
    );
  }

  Widget _boutonSelecteur({
    required String libelle,
    required String valeur,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          border: Border.all(color: CouleursTheme.ligne(context)),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    libelle,
                    style: TextStyle(
                      fontSize: 12,
                      color: CouleursTheme.encreSecondaire(context),
                    ),
                  ),
                  Text(
                    valeur,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    ),
                  ),
                ],
              ),
            ),
            Icon(LucideIcons.chevronDown, color: CouleursTheme.encre(context)),
          ],
        ),
      ),
    );
  }

  /// Feuille des 66 livres, dans l'ordre canonique, coche sur
  /// le livre en cours. Renvoie le livre choisi, null si fermée.
  Future<int?> _feuilleLivre(int livre) async {
    var requete = '';
    int? testament = livre < 39 ? 1 : 2;
    return montrerFeuilleDouce<int>(
      context,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, poser) {
          final q = _sansAccents(requete.trim());
          final resultats = [
            for (var i = 0; i < _livres.length; i++)
              if ((q.isNotEmpty ||
                      testament == null ||
                      (testament == 1 ? i < 39 : i >= 39)) &&
                  (q.isEmpty || _sansAccents(_nomLivre(i)).contains(q)))
                i,
          ];
          return SizedBox(
            height: MediaQuery.sizeOf(ctx).height * 0.78,
            child: Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 8),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        tr('Livre'),
                        style: TextStyle(
                          fontSize: 20,
                          fontWeight: FontWeight.w900,
                          color: CouleursTheme.encre(ctx),
                        ),
                      ),
                      const SizedBox(height: 10),
                      TextField(
                        autofocus: false,
                        onChanged: (v) => poser(() => requete = v),
                        decoration: InputDecoration(
                          hintText: tr('Rechercher un livre'),
                          prefixIcon: Icon(LucideIcons.search,
                              color: CouleursTheme.accentIcone(ctx)),
                          filled: true,
                          fillColor: CouleursTheme.fondDoux(ctx),
                          border: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(999),
                            borderSide:
                                BorderSide(color: CouleursTheme.ligne(ctx)),
                          ),
                          enabledBorder: OutlineInputBorder(
                            borderRadius: BorderRadius.circular(999),
                            borderSide:
                                BorderSide(color: CouleursTheme.ligne(ctx)),
                          ),
                        ),
                      ),
                      const SizedBox(height: 10),
                      PiluleOnglets(
                        libelles: [
                          '${tr('Tous')}, 66',
                          '${tr('Ancien')}, 39',
                          '${tr('Nouveau')}, 27',
                        ],
                        actif: testament ?? 0,
                        onChoisir: (choix) => poser(() {
                          testament = choix == 0 ? null : choix;
                        }),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: q.isNotEmpty
                      ? ListView.builder(
                          itemCount: resultats.length,
                          itemBuilder: (ctx, rang) {
                            final i = resultats[rang];
                            return ListTile(
                              leading: const IconeDouce(LucideIcons.bookOpen,
                                  taille: 38),
                              title: Text(_nomLivre(i)),
                              subtitle: Text(
                                i < 39
                                    ? tr('Ancien Testament')
                                    : tr('Nouveau Testament'),
                              ),
                              trailing: i == livre
                                  ? Icon(LucideIcons.check,
                                      color: CouleursTheme.accentIcone(ctx))
                                  : null,
                              onTap: () => Navigator.pop(ctx, i),
                            );
                          },
                        )
                      : ListView(
                          children: [
                            for (final ancien in [true, false])
                              if (testament == null ||
                                  (testament == 1) == ancien) ...[
                                Padding(
                                  padding:
                                      const EdgeInsets.fromLTRB(16, 14, 16, 6),
                                  child: Text(
                                    ancien
                                        ? tr('Ancien Testament')
                                        : tr('Nouveau Testament'),
                                    style: TextStyle(
                                      fontWeight: FontWeight.w900,
                                      color: CouleursTheme.encre(ctx),
                                    ),
                                  ),
                                ),
                                for (final groupe in groupesTestament(ancien))
                                  ExpansionTile(
                                    initiallyExpanded: livre >= groupe.debut &&
                                        livre <= groupe.fin,
                                    leading: const IconeDouce(
                                        LucideIcons.bookOpen,
                                        taille: 38),
                                    title: Text(groupe.titre),
                                    subtitle: Text(
                                      '${groupe.fin - groupe.debut + 1} ${tr('livres')}',
                                    ),
                                    children: [
                                      for (var i = groupe.debut;
                                          i <= groupe.fin;
                                          i++)
                                        ListTile(
                                          dense: true,
                                          title: Text(_nomLivre(i)),
                                          trailing: i == livre
                                              ? Icon(LucideIcons.check,
                                                  color:
                                                      CouleursTheme.accentIcone(
                                                          ctx))
                                              : null,
                                          onTap: () => Navigator.pop(ctx, i),
                                        ),
                                    ],
                                  ),
                              ],
                          ],
                        ),
                ),
              ],
            ),
          );
        },
      ),
    );
  }

  /// Feuille des 66 livres, dans l'ordre canonique, coche sur
  /// le livre en cours. Choisir un livre repart au chapitre 1.
  Future<void> _choisirLivre() async {
    final livre = _livreAffiche;
    final choix = await _feuilleLivre(livre);
    if (choix == null || choix == livre) return;
    _ouvrirLecture(choix, 1);
  }

  /// Choix du livre sur l'accueil : reste sur l'accueil,
  /// repart au chapitre 1, la liste ne montre que le livre
  /// choisi, sous sa catégorie. Seul le choix d'un chapitre
  /// ouvre la lecture.
  Future<void> _choisirLivreAccueil() async {
    final livre = _livreAffiche;
    final choix = await _feuilleLivre(livre);
    if (choix == null || choix == livre) return;
    setState(() {
      _livre = choix;
      _chapitre = 1;
      _ongletAncien = choix < 39;
    });
  }

  /// Feuille des chapitres du livre en cours, coche sur le
  /// chapitre en cours. Renvoie le chapitre choisi, null si
  /// fermée ou sans chapitre.
  Future<int?> _feuilleChapitre(int chapitre, int total) async {
    if (total <= 0) return null;
    return showModalBottomSheet<int>(
      context: context,
      isScrollControlled: true,
      builder: (ctx) => SafeArea(
        child: SizedBox(
          height: MediaQuery.sizeOf(ctx).height * 0.7,
          child: Column(
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
                child: Align(
                  alignment: Alignment.centerLeft,
                  child: Text(
                    tr('Chapitre'),
                    style: TextStyle(
                      fontSize: 18,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(ctx),
                    ),
                  ),
                ),
              ),
              Expanded(
                child: ListView.builder(
                  itemCount: total,
                  itemBuilder: (ctx, i) {
                    final numero = i + 1;
                    return ListTile(
                      title: Text('${tr('Chapitre')} $numero'),
                      trailing: numero == chapitre
                          ? Icon(Icons.check, color: CouleursTheme.encre(ctx))
                          : null,
                      onTap: () => Navigator.pop(ctx, numero),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  /// Feuille des chapitres du livre en cours, coche sur le
  /// chapitre en cours.
  Future<void> _choisirChapitre() async {
    final chapitre = _chapitreAffiche;
    final total = _totalChapitresLecture;
    final choix = await _feuilleChapitre(chapitre, total);
    if (choix == null || choix == chapitre) return;
    _allerChapitre(choix);
  }

  /// Choix du chapitre sur l'accueil : ouvre la lecture pour
  /// le livre et le chapitre choisis, même si c'est le
  /// chapitre déjà affiché.
  Future<void> _choisirChapitreAccueil() async {
    final chapitre = _chapitreAffiche;
    final total = _totalChapitresLecture;
    final choix = await _feuilleChapitre(chapitre, total);
    if (choix == null) return;
    _allerChapitre(choix);
  }

  /// Style des boutons de la vue lecture, texte clair en mode
  /// sombre : le thème sombre met primary en bleu nuit,
  /// illisible sur fond sombre. L'état désactivé reste atténué.
  ButtonStyle _styleBoutonLecture() => OutlinedButton.styleFrom(
        foregroundColor: CouleursTheme.encre(context),
        disabledForegroundColor:
            CouleursTheme.encre(context).withValues(alpha: 0.38),
      );

  Widget _lecture() {
    final livre = _livre ?? 0;
    final chapitre = _chapitre ?? 1;
    final versets = _versets();
    final ref = _refSelectionnee;
    final titreChapitreEnoch = _enoch
        ? _enochFr
            ? (chapitre >= 1 && chapitre <= chapitresEnochFr.length
                ? chapitresEnochFr[chapitre - 1].titre
                : null)
            : (chapitre >= 1 &&
                    chapitre <= livresEnoch[_livreEnoch ?? 0].chapitres.length
                ? livresEnoch[_livreEnoch ?? 0].chapitres[chapitre - 1].titre
                : null)
        : null;
    return Column(
      children: [
        _entete(
          titre: _enoch
              ? _enochFr
                  ? '${tr('Hénoch')} $chapitre'
                  : '${livresEnoch[_livreEnoch ?? 0].titre} $chapitre'
              : '${_nomLivre(livre)} $chapitre',
          onRetour: _retourAccueil,
        ),
        if (!_enoch) _selecteursLecture(),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
          child: Row(
            children: [
              OutlinedButton.icon(
                style: _styleBoutonLecture(),
                onPressed:
                    _enoch ? _basculerAudioEnoch : _basculerAudioChapitre,
                icon:
                    Icon(_enCoursAudio ? LucideIcons.square : LucideIcons.play),
                label: Text(_enCoursAudio ? tr('Arrêter') : tr('Écouter')),
              ),
              if (_enoch) ...[
                const SizedBox(width: 8),
                OutlinedButton.icon(
                  style: _styleBoutonLecture(),
                  onPressed: _basculerLangueEnoch,
                  icon: const Icon(LucideIcons.languages),
                  label: Text(_enochFr
                      ? tr('Lire en anglais')
                      : tr('Lire en français')),
                ),
              ],
              if (!_enoch) ...[
                const SizedBox(width: 8),
                OutlinedButton.icon(
                  style: _styleBoutonLecture(),
                  onPressed:
                      _telechargementEnCours ? null : _basculerTelechargement,
                  icon: Icon(_telechargeChapitre
                      ? LucideIcons.check
                      : LucideIcons.download),
                  label: Text(_telechargeChapitre
                      ? tr('Téléchargé')
                      : tr('Télécharger')),
                ),
              ],
            ],
          ),
        ),
        if (_enoch && titreChapitreEnoch != null) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text(
                '$titreChapitreEnoch '
                '(${tr('Lecture par la voix du téléphone.')})',
                style: TextStyle(
                  fontSize: 13,
                  fontStyle: FontStyle.italic,
                  color: CouleursTheme.encreSecondaire(context),
                ),
              ),
            ),
          ),
        ],
        if (_enCoursAudio &&
            _sourceAudioPro &&
            _dureeAudio > Duration.zero) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Tampon'),
                  style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encreSecondaire(context),
                  ),
                ),
                const SizedBox(height: 4),
                Stack(
                  children: [
                    LinearProgressIndicator(
                      value: _fractionTampon,
                      backgroundColor:
                          PaletteNouvelle.or.withValues(alpha: 0.15),
                      valueColor: AlwaysStoppedAnimation<Color>(
                        PaletteNouvelle.or.withValues(alpha: 0.4),
                      ),
                      minHeight: 6,
                    ),
                    LinearProgressIndicator(
                      value: _fractionPosition,
                      backgroundColor: Colors.transparent,
                      valueColor: const AlwaysStoppedAnimation<Color>(
                        PaletteNouvelle.or,
                      ),
                      minHeight: 6,
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
        if (_enCoursAudio && _versetLu > 0) ...[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text(
                '${_sourceAudioPro ? tr('Audio pro') : tr('Voix du téléphone')} · ${tr('Verset')} $_versetLu ${tr('sur')} ${versets.length}'
                '${_suiviEstime ? ' (${tr('estimé')})' : ''}',
                style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.encreSecondaire(context),
                ),
              ),
            ),
          ),
        ],
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
          // Lot 7, diagnostic 10 déc. 2026 : à 320 px, Précédent
          // 122 px, centre 156 px et Suivant 107 px débordent de
          // 97 px. Sous 360 px, les boutons passent en icônes
          // seules et le centre tronque avec ellipsis. Le style
          // _styleBoutonLecture() est gardé sur les deux largeurs
          // pour le contraste en sombre, PR 67.
          child: LayoutBuilder(
            builder: (context, contraintes) {
              final etroit = contraintes.maxWidth < 360;
              final styleIconeSeule = _styleBoutonLecture().copyWith(
                minimumSize: WidgetStateProperty.all(const Size(40, 40)),
                padding: WidgetStateProperty.all(const EdgeInsets.all(8)),
              );
              return Row(
                children: [
                  if (etroit)
                    OutlinedButton(
                      onPressed: _peutPrecedent ? _allerPrecedent : null,
                      style: styleIconeSeule,
                      child: const Icon(LucideIcons.chevronLeft),
                    )
                  else
                    OutlinedButton.icon(
                      style: _styleBoutonLecture(),
                      onPressed: _peutPrecedent ? _allerPrecedent : null,
                      icon: const Icon(LucideIcons.chevronLeft),
                      label: Text(tr('Précédent')),
                    ),
                  Expanded(
                    child: Center(
                      child: Text(
                        '${tr('Chapitre')} $chapitre ${tr('sur')} $_totalChapitresLecture',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        textAlign: TextAlign.center,
                        style: TextStyle(
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context),
                        ),
                      ),
                    ),
                  ),
                  if (etroit)
                    OutlinedButton(
                      onPressed: _peutSuivant ? _allerSuivant : null,
                      style: styleIconeSeule,
                      child: const Icon(LucideIcons.chevronRight),
                    )
                  else
                    OutlinedButton.icon(
                      style: _styleBoutonLecture(),
                      onPressed: _peutSuivant ? _allerSuivant : null,
                      icon: const Icon(LucideIcons.chevronRight),
                      label: Text(tr('Suivant')),
                    ),
                ],
              );
            },
          ),
        ),
        Expanded(
          child: ListView.builder(
            controller: _lectureScrollCtrl,
            padding: EdgeInsets.fromLTRB(
                16, 0, 16, 96 + MediaQuery.paddingOf(context).bottom),
            itemCount: versets.length,
            itemBuilder: (context, i) {
              final numero = i + 1;
              final selectionne = _versetSelectionne == numero;
              final surligne = _surlignes.contains(numero);
              final note = _versetsNotes.contains(numero);
              return GestureDetector(
                key: ValueKey('verset_$numero'),
                onTap: _enoch ? null : () => _selectionnerVerset(numero),
                child: Container(
                  key: _clesVersets.putIfAbsent(numero, () => GlobalKey()),
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  color: _versetReprise == numero
                      ? PaletteNouvelle.bleuDoux.withValues(alpha: 0.32)
                      : _versetLu == numero
                          ? PaletteNouvelle.or.withValues(alpha: 0.35)
                          : selectionne
                              ? PaletteNouvelle.or.withValues(alpha: 0.25)
                              : surligne
                                  ? PaletteNouvelle.or.withValues(alpha: 0.15)
                                  : Colors.transparent,
                  child: RichText(
                    text: TextSpan(
                      style: TextStyle(
                        fontFamily: 'Lora',
                        fontFamilyFallback: const ['Georgia', 'serif'],
                        fontSize: _tailleTexte,
                        color: CouleursTheme.encre(context),
                        height: 1.5,
                      ),
                      children: [
                        TextSpan(
                          text: '$numero ',
                          style: TextStyle(
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.orTexte(context),
                          ),
                        ),
                        // Repère doré du verset noté, lot 5.
                        if (note)
                          WidgetSpan(
                            alignment: PlaceholderAlignment.middle,
                            child: Padding(
                              padding: const EdgeInsets.only(right: 4),
                              child: Icon(
                                LucideIcons.stickyNote,
                                key: ValueKey('repere_note_$numero'),
                                size: 14,
                                color: CouleursTheme.orIcone(context),
                              ),
                            ),
                          ),
                        ..._spansMot(versets[i]),
                      ],
                    ),
                  ),
                ),
              );
            },
          ),
        ),
        if (ref != null) _barreVerset(ref),
      ],
    );
  }

  /// Chaque mot du verset est touchable : un toucher ouvre
  /// le dictionnaire sur ce mot, sans quitter la lecture.
  List<TextSpan> _spansMot(String texte) {
    final mots = texte.split(' ');
    final spans = <TextSpan>[];
    for (var i = 0; i < mots.length; i++) {
      final mot = mots[i];
      spans.add(TextSpan(
        text: mot,
        recognizer: TapGestureRecognizer()
          ..onTap = () => _ouvrirDictionnaireMot(mot),
      ));
      if (i < mots.length - 1) spans.add(const TextSpan(text: ' '));
    }
    return spans;
  }

  Widget _barreVerset(BibleVerseRef ref) {
    final label = '${_nomLivre(ref.book)} ${ref.chapter}:${ref.verse}';
    return Container(
      color: CouleursTheme.carte(context),
      padding: const EdgeInsets.fromLTRB(8, 8, 8, 12),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(label, style: const TextStyle(fontWeight: FontWeight.w800)),
          const SizedBox(height: 6),
          SingleChildScrollView(
            padding: EdgeInsets.zero,
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                _actionVerset(Icons.highlight_outlined, tr('Surligner'),
                    () async {
                  await _svc.basculerSurlignage(_lang, ref);
                  await _chargerSurlignes();
                }),
                _actionVerset(
                    Icons.note_outlined,
                    _notePour(ref.book, ref.chapter, ref.verse, _lang) == null
                        ? tr('Ajouter une note')
                        : tr('Ma note'), () {
                  _ouvrirFeuilleNote(
                    livre: ref.book,
                    chapitre: ref.chapter,
                    verset: ref.verse,
                    langue: _lang,
                  );
                }),
                _actionVerset(Icons.label_outlined, tr('Étiquette'), () {
                  _demanderTexte(
                    titre: tr('Étiquette'),
                    indication: tr('Étiquette…'),
                    valeurInitiale: _svc.etiquette(_lang, ref),
                    enregistrer: (v) =>
                        _svc.enregistrerEtiquette(_lang, ref, v),
                  );
                }),
                _actionVerset(Icons.link_outlined, tr('Lien'), () {
                  _demanderTexte(
                    titre: tr('Lien vers un verset'),
                    indication: tr('Par exemple Jean 3:16'),
                    valeurInitiale: _svc.lien(_lang, ref),
                    enregistrer: (v) => _svc.enregistrerLien(_lang, ref, v),
                  );
                }),
                _actionVerset(Icons.share_outlined, tr('Partager'), () {
                  _svc.partager('$label\n${ref.text}');
                }),
                _actionVerset(
                    _favoriSelectionne ? Icons.star : Icons.star_outlined,
                    tr('Favori'), () async {
                  await _svc.basculerFavori(_lang, ref);
                  if (mounted) {
                    setState(() => _favoriSelectionne = !_favoriSelectionne);
                  }
                }),
                _actionVerset(Icons.play_arrow_outlined, tr('Écouter'),
                    () async {
                  final ok = await _svc.ecouterVerset(_lang, ref);
                  if (!ok && mounted) {
                    ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(content: Text(audioFailureMessage())));
                  }
                }),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _actionVerset(IconData icone, String titre, VoidCallback onTap) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icone, color: CouleursTheme.encre(context)),
              Text(titre, style: const TextStyle(fontSize: 11)),
            ],
          ),
        ),
      ),
    );
  }

  Widget _recherche() {
    return Column(
      children: [
        _entete(titre: tr('Recherche'), onRetour: _retourAccueil),
        Padding(
          padding: const EdgeInsets.all(16),
          child: TextField(
            controller: _rechercheCtrl,
            decoration: InputDecoration(
              hintText: tr('Rechercher un mot, sans accents…'),
              prefixIcon: Icon(LucideIcons.search),
              border: OutlineInputBorder(),
              filled: true,
              fillColor: CouleursTheme.carte(context),
            ),
            onChanged: (v) {
              // Lot 11 : 350 ms, résultat périmé écarté.
              _delaiRecherche?.cancel();
              final numero = ++_numeroRecherche;
              _delaiRecherche = Timer(const Duration(milliseconds: 350), () {
                if (!mounted || numero != _numeroRecherche) return;
                setState(() => _resultats = _svc.rechercher(_lang, v));
              });
            },
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            itemCount: _resultats.length,
            itemBuilder: (context, i) {
              final hit = _resultats[i];
              return Card(
                color: CouleursTheme.carte(context),
                child: ListTile(
                  title: Text(
                    '${_nomLivre(hit.book)} ${hit.chapter}:${hit.verse}',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  subtitle: Text(hit.text,
                      maxLines: 2, overflow: TextOverflow.ellipsis),
                  onTap: () => _ouvrirLecture(hit.book, hit.chapter),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  // ---------- Dictionnaire et personnages servis par le
  // serveur, 9 déc. 2026, maquette validée : barre de
  // synchronisation, trois étapes, recherche, onglets avec
  // compteurs, cartes avec badge Nouveau, fiches de détail.
  // La recherche Littré reste accessible depuis un verset,
  // par _ouvrirDictionnaireMot, sans nouvel écran.
  Widget _dictionnaire() {
    final mots = _motsDictionnaireAffiches;
    final personnages = _personnagesDictionnaireAffiches;
    final surMots = _dictOnglet == 'mots';
    final recherche = _dictCtrl.text.trim();
    final motsFiltres = rechercherMotsDictionnaire(mots, recherche);
    final personnagesFiltres =
        rechercherPersonnagesBibliques(personnages, recherche);
    final affiches = surMots ? motsFiltres : personnagesFiltres;
    final synchro = _dictDerniereSynchro;
    final titreSynchro = _dictSynchroEnCours
        ? tr('Synchronisation en cours…')
        : synchro != null
            ? tr('Synchronisé avec le serveur')
            : tr('Hors ligne, copie locale affichée');
    final texteSynchro = synchro != null
        ? '${tr('Dernière synchronisation')} ${_heureCourte(synchro)}'
        : tr('Jamais synchronisé. Le repli local est affiché.');
    return Column(
      children: [
        _entete(titre: tr('Dictionnaire'), onRetour: _retourAccueil),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
            children: [
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Container(
                          width: 11,
                          height: 11,
                          decoration: BoxDecoration(
                            color: _dictRepliLocal
                                ? const Color(0xFFB7791F)
                                : const Color(0xFF1B7A4D),
                            shape: BoxShape.circle,
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(titreSynchro,
                              style:
                                  const TextStyle(fontWeight: FontWeight.w800)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(texteSynchro,
                        style: TextStyle(
                            color: CouleursTheme.encreSecondaire(context))),
                    const SizedBox(height: 4),
                    Text(
                        '${tr('Copie locale sur l’appareil')} : ${mots.length} ${tr('mots')} ${tr('et')} ${personnages.length} ${tr('personnages')}.',
                        style: TextStyle(
                            color: CouleursTheme.encreSecondaire(context))),
                    const SizedBox(height: 12),
                    FilledButton(
                      onPressed: _dictSynchroEnCours
                          ? null
                          : () => _chargerDictionnaireServeur(forcer: true),
                      child: Text(tr('Synchroniser')),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(tr('Comment la nouveauté arrive chez les membres'),
                        style: const TextStyle(
                            fontWeight: FontWeight.w800, color: Colors.white)),
                    const SizedBox(height: 8),
                    Text(tr('1. La structure ajoute'),
                        style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            color: PaletteNouvelle.surSombre)),
                    Text(
                        tr('Elle remplit le formulaire dans l’espace structure.'),
                        style: const TextStyle(color: Colors.white)),
                    const SizedBox(height: 8),
                    Text(tr('2. Le serveur publie'),
                        style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            color: PaletteNouvelle.surSombre)),
                    Text(tr('L’entrée est publiée aussitôt.'),
                        style: const TextStyle(color: Colors.white)),
                    const SizedBox(height: 8),
                    Text(tr('3. Le membre synchronise'),
                        style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            color: PaletteNouvelle.surSombre)),
                    Text(
                        tr('L’application récupère l’entrée et la garde en copie locale.'),
                        style: const TextStyle(color: Colors.white)),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _dictCtrl,
                decoration: InputDecoration(
                  hintText: tr('Rechercher un mot ou un personnage'),
                  prefixIcon: Icon(LucideIcons.search,
                      color: CouleursTheme.encreSecondaire(context)),
                  border: const OutlineInputBorder(),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                ),
                onChanged: (_) => setState(() {}),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: ChoiceChip(
                      label: Text('${tr('Dictionnaire')} (${mots.length})'),
                      selected: surMots,
                      onSelected: (_) => setState(() => _dictOnglet = 'mots'),
                      selectedColor: PaletteNouvelle.bleuNuit,
                      labelStyle: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: surMots
                            ? Colors.white
                            : CouleursTheme.encre(context),
                      ),
                      backgroundColor: CouleursTheme.carte(context),
                      side: BorderSide(color: CouleursTheme.ligne(context)),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: ChoiceChip(
                      label:
                          Text('${tr('Personnages')} (${personnages.length})'),
                      selected: !surMots,
                      onSelected: (_) =>
                          setState(() => _dictOnglet = 'personnages'),
                      selectedColor: PaletteNouvelle.bleuNuit,
                      labelStyle: TextStyle(
                        fontWeight: FontWeight.w700,
                        color: !surMots
                            ? Colors.white
                            : CouleursTheme.encre(context),
                      ),
                      backgroundColor: CouleursTheme.carte(context),
                      side: BorderSide(color: CouleursTheme.ligne(context)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              if (affiches.isEmpty)
                Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Text(tr(
                        'Aucun résultat pour cette recherche. Essaie un autre mot.')),
                  ),
                )
              else if (surMots)
                for (final mot in motsFiltres) _carteMotDictionnaire(mot)
              else
                for (final personnage in personnagesFiltres)
                  _cartePersonnageServeur(personnage),
            ],
          ),
        ),
      ],
    );
  }

  Widget _pastilleNouveau() {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
      decoration: BoxDecoration(
        color: PaletteNouvelle.or,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(tr('Nouveau'),
          style: const TextStyle(
              fontSize: 11, fontWeight: FontWeight.w800, color: Colors.white)),
    );
  }

  Widget _carteMotDictionnaire(MotDictionnaire mot) {
    final nouveau = estEntreeNouvelle(mot.creeLe, _dictSynchroPrecedente);
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        title: Row(
          children: [
            Expanded(
              child: Text(mot.mot,
                  style: const TextStyle(fontWeight: FontWeight.w800)),
            ),
            if (nouveau) _pastilleNouveau(),
          ],
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (mot.translitteration.isNotEmpty || mot.langueOrigine.isNotEmpty)
              Text(
                [
                  if (mot.translitteration.isNotEmpty) mot.translitteration,
                  if (mot.langueOrigine.isNotEmpty) mot.langueOrigine,
                  if (mot.strong.isNotEmpty) mot.strong,
                ].join(' • '),
                style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.orTexte(context)),
              ),
            Text(mot.definition,
                maxLines: 3,
                overflow: TextOverflow.ellipsis,
                style:
                    TextStyle(color: CouleursTheme.encreSecondaire(context))),
            if (mot.reference.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text(mot.reference,
                    style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                        color: CouleursTheme.encre(context))),
              ),
          ],
        ),
        trailing: Icon(LucideIcons.chevronRight,
            color: CouleursTheme.encreSecondaire(context)),
        onTap: () => _ouvrirFicheMot(mot),
      ),
    );
  }

  Widget _cartePersonnageServeur(PersonnageBiblique personnage) {
    final nouveau =
        estEntreeNouvelle(personnage.creeLe, _dictSynchroPrecedente);
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: PaletteNouvelle.bleuNuit,
          foregroundColor: Colors.white,
          child: Text(personnage.nom.isEmpty ? '' : personnage.nom[0],
              style: const TextStyle(fontWeight: FontWeight.w800)),
        ),
        title: Row(
          children: [
            Expanded(
              child: Text(personnage.nom,
                  style: const TextStyle(fontWeight: FontWeight.w800)),
            ),
            if (nouveau) _pastilleNouveau(),
          ],
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              [
                if (personnage.livrePrincipal.isNotEmpty)
                  personnage.livrePrincipal,
                if (personnage.periode.isNotEmpty) personnage.periode,
              ].join(' • '),
              style: TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.orTexte(context)),
            ),
            Text(personnage.resume,
                maxLines: 3,
                overflow: TextOverflow.ellipsis,
                style:
                    TextStyle(color: CouleursTheme.encreSecondaire(context))),
          ],
        ),
        trailing: Icon(LucideIcons.chevronRight,
            color: CouleursTheme.encreSecondaire(context)),
        onTap: () => _ouvrirFichePersonnageServeur(personnage),
      ),
    );
  }

  /// Fiche de détail d'un mot, en feuille plafonnée : définition,
  /// étude du mot, référence biblique, comme la maquette.
  Future<void> _ouvrirFicheMot(MotDictionnaire mot) {
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.fond(context),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
      ),
      builder: (ctx) => FractionallySizedBox(
        heightFactor: 0.92,
        child: Column(
          children: [
            Container(
              width: 44,
              height: 5,
              margin: const EdgeInsets.only(top: 10),
              decoration: BoxDecoration(
                color: CouleursTheme.ligne(ctx),
                borderRadius: BorderRadius.circular(3),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 12, 12, 4),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(mot.mot,
                            style: TextStyle(
                                fontSize: 26,
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(ctx))),
                        if (mot.translitteration.isNotEmpty ||
                            mot.langueOrigine.isNotEmpty)
                          Text(
                            [
                              if (mot.translitteration.isNotEmpty)
                                mot.translitteration,
                              if (mot.langueOrigine.isNotEmpty)
                                '${tr('Origine')} : ${mot.langueOrigine}',
                            ].join(' • '),
                            style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w700,
                                color: CouleursTheme.orTexte(ctx)),
                          ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: Icon(Icons.close, color: CouleursTheme.encre(ctx)),
                    onPressed: () => Navigator.pop(ctx),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(20, 4, 20, 36),
                children: [
                  _blocFiche(ctx, tr('Définition'), [
                    Text(mot.definition,
                        style: TextStyle(
                            color: CouleursTheme.encreSecondaire(ctx))),
                  ]),
                  _blocFiche(ctx, tr('Étude du mot'), [
                    if (mot.ecritureOriginale.isNotEmpty)
                      Text(mot.ecritureOriginale,
                          style: TextStyle(
                              fontSize: 20,
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.encre(ctx))),
                    if (mot.strong.isNotEmpty)
                      Padding(
                        padding: const EdgeInsets.only(top: 4),
                        child: Text('Strong ${mot.strong}',
                            style: TextStyle(
                                fontWeight: FontWeight.w700,
                                color: CouleursTheme.orTexte(ctx))),
                      ),
                    if (mot.livre.isNotEmpty)
                      Padding(
                        padding: const EdgeInsets.only(top: 4),
                        child: Text('${tr('Livre')} : ${mot.livre}',
                            style: TextStyle(
                                color: CouleursTheme.encreSecondaire(ctx))),
                      ),
                    Padding(
                      padding: const EdgeInsets.only(top: 8),
                      child: Text(mot.definition,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(ctx))),
                    ),
                  ]),
                  if (mot.reference.isNotEmpty)
                    _blocFiche(ctx, tr('Référence biblique'), [
                      Text(mot.reference,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(ctx))),
                    ]),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _paragrapheCarte(BuildContext ctx, Map<String, dynamic> bloc) {
    final titre = (bloc['titre'] ?? '').toString();
    final texte = (bloc['texte'] ?? '').toString();
    final reference = (bloc['reference'] ?? '').toString();
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (titre.isNotEmpty)
            Text(titre,
                style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(ctx))),
          Text(texte,
              style: TextStyle(color: CouleursTheme.encreSecondaire(ctx))),
          if (reference.isNotEmpty) _referenceTexte(ctx, reference),
        ],
      ),
    );
  }

  /// Fiche de détail d'un personnage servi par le serveur :
  /// résumé, fiche d'étude, leçon, où le retrouver, comme
  /// la maquette. Les rubriques vides sont masquées.
  Future<void> _ouvrirFichePersonnageServeur(PersonnageBiblique personnage) {
    // Lot 1, 11 déc. 2026 : la consultation nourrit les
    // suggestions des jeux, état local seulement.
    ServiceThemesJeux().enregistrerPersonnageConsulte(personnage.nom);
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.fond(context),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
      ),
      builder: (ctx) => FractionallySizedBox(
        heightFactor: 0.92,
        child: Column(
          children: [
            Container(
              width: 44,
              height: 5,
              margin: const EdgeInsets.only(top: 10),
              decoration: BoxDecoration(
                color: CouleursTheme.ligne(ctx),
                borderRadius: BorderRadius.circular(3),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 12, 12, 4),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 30,
                    backgroundColor: PaletteNouvelle.bleuNuit,
                    foregroundColor: Colors.white,
                    child: Text(personnage.nom.isEmpty ? '' : personnage.nom[0],
                        style: const TextStyle(
                            fontSize: 26, fontWeight: FontWeight.w800)),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(personnage.nom,
                            style: TextStyle(
                                fontSize: 26,
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(ctx))),
                        Text(
                          [
                            if (personnage.periode.isNotEmpty)
                              personnage.periode,
                            if (personnage.livrePrincipal.isNotEmpty)
                              '${tr('Livre principal')} : ${personnage.livrePrincipal}',
                          ].join(' • '),
                          style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                              color: CouleursTheme.orTexte(ctx)),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: Icon(Icons.close, color: CouleursTheme.encre(ctx)),
                    onPressed: () => Navigator.pop(ctx),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(20, 4, 20, 36),
                children: [
                  _blocFiche(ctx, tr('Résumé'), [
                    Text(personnage.resume,
                        style: TextStyle(
                            color: CouleursTheme.encreSecondaire(ctx))),
                  ]),
                  if (personnage.significationNom.isNotEmpty ||
                      personnage.reperes.isNotEmpty)
                    _blocFiche(ctx, tr('Son nom'), [
                      if (personnage.significationNom.isNotEmpty)
                        Text(personnage.significationNom,
                            style: TextStyle(
                                fontWeight: FontWeight.w700,
                                color: CouleursTheme.encre(ctx))),
                      for (final repere in personnage.reperes.where(
                          (r) => (r['titre'] ?? '').toString() != 'Son nom'))
                        _paragrapheCarte(ctx, repere),
                    ]),
                  if (personnage.histoire.isNotEmpty)
                    _blocFiche(ctx, tr('L’histoire en détail'), [
                      for (var i = 0; i < personnage.histoire.length; i++) ...[
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            CircleAvatar(
                              radius: 14,
                              backgroundColor: CouleursTheme.fondDoux(ctx),
                              child: Text('${i + 1}',
                                  style: TextStyle(
                                      fontSize: 13,
                                      fontWeight: FontWeight.w800,
                                      color: CouleursTheme.orTexte(ctx))),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child:
                                  _paragrapheCarte(ctx, personnage.histoire[i]),
                            ),
                          ],
                        ),
                        if (i < personnage.histoire.length - 1)
                          const SizedBox(height: 12),
                      ],
                    ]),
                  if (personnage.retient.isNotEmpty)
                    _blocFiche(
                      ctx,
                      personnage.titreRetient.isNotEmpty
                          ? personnage.titreRetient
                          : tr('Ce que le récit retient'),
                      [
                        for (final bloc in personnage.retient)
                          _paragrapheCarte(ctx, bloc),
                      ],
                      fondDore: true,
                    ),
                  if (personnage.lecons.isNotEmpty)
                    _blocFiche(
                      ctx,
                      '${personnage.lecons.length} ${tr('leçons')}',
                      [
                        for (var i = 0; i < personnage.lecons.length; i++)
                          Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('${i + 1}. ',
                                    style: TextStyle(
                                        fontWeight: FontWeight.w800,
                                        color: CouleursTheme.orTexte(ctx))),
                                Expanded(
                                    child: _paragrapheCarte(
                                        ctx, personnage.lecons[i])),
                              ],
                            ),
                          ),
                      ],
                    ),
                  if (personnage.questions.isNotEmpty)
                    _blocFiche(ctx, tr('Questions pour réfléchir'), [
                      for (final question in personnage.questions)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Text('•  $question',
                              style: TextStyle(
                                  color: CouleursTheme.encreSecondaire(ctx))),
                        ),
                    ]),
                  if (personnage.planLecture.isNotEmpty)
                    _blocFiche(ctx, tr('Plan de lecture, 7 jours'), [
                      for (final jour in personnage.planLecture)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            children: [
                              SizedBox(
                                width: 64,
                                child: Text(
                                    '${tr('Jour')} ${jour['jour'] ?? ''}',
                                    style: TextStyle(
                                        fontWeight: FontWeight.w800,
                                        color: CouleursTheme.encre(ctx))),
                              ),
                              Expanded(
                                child: Text((jour['texte'] ?? '').toString(),
                                    style: TextStyle(
                                        color: CouleursTheme.doux(ctx))),
                              ),
                            ],
                          ),
                        ),
                    ]),
                  if (personnage.verset.isNotEmpty)
                    Container(
                      margin: const EdgeInsets.only(top: 12),
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: PaletteNouvelle.bleuNuit,
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(tr('Verset à mémoriser'),
                              style: const TextStyle(
                                  fontSize: 15,
                                  fontWeight: FontWeight.w800,
                                  color: PaletteNouvelle.surSombre)),
                          const SizedBox(height: 8),
                          Text('« ${personnage.verset} »',
                              style: const TextStyle(
                                  fontSize: 19,
                                  fontStyle: FontStyle.italic,
                                  height: 1.45,
                                  color: Colors.white)),
                          const SizedBox(height: 8),
                          Text(personnage.referenceVerset,
                              style: const TextStyle(
                                  fontSize: 13,
                                  fontWeight: FontWeight.w700,
                                  color: PaletteNouvelle.surSombre)),
                        ],
                      ),
                    ),
                  if (personnage.lecon.isNotEmpty)
                    _blocFiche(ctx, tr('Leçon principale'), [
                      Text(personnage.lecon,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(ctx))),
                    ]),
                  if (personnage.livrePrincipal.isNotEmpty ||
                      personnage.reference.isNotEmpty)
                    _blocFiche(ctx, tr('Où le retrouver'), [
                      Text(
                        [
                          if (personnage.livrePrincipal.isNotEmpty)
                            personnage.livrePrincipal,
                          if (personnage.reference.isNotEmpty)
                            personnage.reference,
                        ].join(' • '),
                        style: TextStyle(
                            color: CouleursTheme.encreSecondaire(ctx)),
                      ),
                    ]),
                  if (personnage.priere.isNotEmpty)
                    _blocFiche(ctx, tr('Prière courte'), [
                      Text(personnage.priere,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(ctx))),
                    ]),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _favorisVue() {
    return Column(
      children: [
        _entete(titre: tr('Favoris'), onRetour: _retourAccueil),
        Expanded(
          child: _favoris.isEmpty
              ? Center(
                  child: EtatVide(
                    icone: Icon(
                      Icons.star_outline,
                      color: CouleursTheme.orIcone(context),
                    ),
                    texte: tr('Aucun verset favori pour l’instant.'),
                    actionLabel: tr('Lire la Bible'),
                    onAction: _retourAccueil,
                  ),
                )
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: _favoris.length,
                  itemBuilder: (context, i) {
                    final ref = _favoris[i];
                    return Card(
                      color: CouleursTheme.carte(context),
                      child: ListTile(
                        title: Text(
                          '${_nomLivre(ref.book)} ${ref.chapter}:${ref.verse}',
                          style: const TextStyle(fontWeight: FontWeight.w700),
                        ),
                        subtitle: Text(ref.text,
                            maxLines: 2, overflow: TextOverflow.ellipsis),
                        trailing: IconButton(
                          icon:
                              const Icon(Icons.star, color: PaletteNouvelle.or),
                          tooltip: tr('Retirer des favoris'),
                          constraints:
                              const BoxConstraints(minWidth: 48, minHeight: 48),
                          onPressed: () => _retirerFavoriAvecAnnulation(ref),
                        ),
                        onTap: () => _ouvrirLecture(ref.book, ref.chapter),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }

  /// Mes notes, lot 5, maquette validée : recherche, toucher
  /// une note rouvre son verset, modifier et supprimer avec
  /// confirmation, mention notes privées.
  Widget _notesVue() {
    final affichees = filtrerNotesBible(
      _notes,
      _rechercheNotesCtrl.text,
      (note) => _svc.nomLivre(note.langue, note.livre),
    );
    return Column(
      children: [
        _entete(titre: tr('Mes notes'), onRetour: _retourAccueil),
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
          child: Row(
            children: [
              Icon(LucideIcons.lock,
                  size: 16, color: CouleursTheme.orIcone(context)),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  tr('Vos notes sont privées. Vous seul pouvez les voir, sur tous vos appareils.'),
                  style: TextStyle(
                      fontSize: 13,
                      color: CouleursTheme.encreSecondaire(context)),
                ),
              ),
            ],
          ),
        ),
        if (!_notesSvc.connecte)
          Expanded(
            child: Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Text(
                  tr('Connectez-vous pour retrouver vos notes privées sur tous vos appareils.'),
                  textAlign: TextAlign.center,
                  style: TextStyle(color: CouleursTheme.encre(context)),
                ),
              ),
            ),
          )
        else ...[
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              controller: _rechercheNotesCtrl,
              style: TextStyle(color: CouleursTheme.encre(context)),
              decoration: InputDecoration(
                hintText: tr('Rechercher dans mes notes…'),
                prefixIcon: const Icon(LucideIcons.search),
                border: const OutlineInputBorder(),
                filled: true,
                fillColor: CouleursTheme.carte(context),
              ),
              onChanged: (_) => setState(() {}),
            ),
          ),
          Expanded(
            child: _notesEnCours && _notes.isEmpty
                ? const SingleChildScrollView(
                    padding: EdgeInsets.all(16),
                    child: EtatChargement(),
                  )
                : _notesErreur && _notes.isEmpty
                    ? Center(
                        child: EtatErreur(
                          message: tr(
                              'Vos notes ne peuvent pas être chargées. Vérifiez votre connexion, puis réessayez.'),
                          onReessayer: _chargerNotes,
                        ),
                      )
                    : affichees.isEmpty
                        ? Center(
                            child: EtatVide(
                              icone: Icon(
                                LucideIcons.stickyNote,
                                color: CouleursTheme.orIcone(context),
                              ),
                              texte: _notes.isEmpty
                                  ? tr(
                                      'Aucune note pour l’instant. Touchez un verset, puis Ajouter une note.')
                                  : tr(
                                      'Aucune note ne correspond à cette recherche.'),
                              actionLabel: _notes.isEmpty
                                  ? tr('Lire la Bible')
                                  : tr('Effacer la recherche'),
                              onAction: _notes.isEmpty
                                  ? _retourAccueil
                                  : () => setState(
                                      () => _rechercheNotesCtrl.clear()),
                            ),
                          )
                        : ListView.builder(
                            padding: const EdgeInsets.symmetric(horizontal: 16),
                            itemCount: affichees.length,
                            itemBuilder: (context, i) {
                              final note = affichees[i];
                              final reference =
                                  '${_svc.nomLivre(note.langue, note.livre)} ${note.chapitre}:${note.verset}';
                              return Card(
                                color: CouleursTheme.carte(context),
                                child: ListTile(
                                  leading: Icon(LucideIcons.stickyNote,
                                      color: CouleursTheme.orIcone(context)),
                                  title: Text(
                                    reference,
                                    style: const TextStyle(
                                        fontWeight: FontWeight.w700),
                                  ),
                                  subtitle: Text(
                                    note.texte,
                                    maxLines: 3,
                                    overflow: TextOverflow.ellipsis,
                                    style: TextStyle(
                                        color: CouleursTheme.encre(context)),
                                  ),
                                  trailing: Row(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      IconButton(
                                        constraints: const BoxConstraints(
                                            minWidth: 48, minHeight: 48),
                                        icon: Icon(LucideIcons.pencil,
                                            color:
                                                CouleursTheme.encre(context)),
                                        tooltip: tr('Modifier'),
                                        onPressed: () => _ouvrirFeuilleNote(
                                          livre: note.livre,
                                          chapitre: note.chapitre,
                                          verset: note.verset,
                                          langue: note.langue,
                                        ),
                                      ),
                                      IconButton(
                                        constraints: const BoxConstraints(
                                            minWidth: 48, minHeight: 48),
                                        icon: Icon(LucideIcons.trash2,
                                            color:
                                                CouleursTheme.encre(context)),
                                        tooltip: tr('Supprimer'),
                                        onPressed: () =>
                                            _supprimerNoteAvecAnnulation(note),
                                      ),
                                    ],
                                  ),
                                  onTap: () => _ouvrirNote(note),
                                ),
                              );
                            },
                          ),
          ),
        ],
      ],
    );
  }

  Widget _plan() {
    final chapitresParLivre = _livres.map((b) => b.chapters.length).toList();
    final jours = chapitresParLivre.isEmpty
        ? <List<(int, int)>>[]
        : joursPlanAnnuel(chapitresParLivre);
    final gagnes = badgesLectureGagnes(_joursLus.length);
    return Column(
      children: [
        _entete(titre: tr('Plan de lecture'), onRetour: _retourAccueil),
        Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(tr('Toute la Bible en 365 jours'),
                  style: const TextStyle(fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              LinearProgressIndicator(
                value: _joursLus.length / nbJoursPlanAnnuel,
                color: PaletteNouvelle.or,
                backgroundColor: CouleursTheme.ligne(context),
                minHeight: 8,
              ),
              const SizedBox(height: 8),
              Text(
                  '${_joursLus.length} / $nbJoursPlanAnnuel ${tr('jours lus')}'),
              const SizedBox(height: 8),
              Wrap(
                spacing: 8,
                children: [
                  for (final id in idsBadgesLecture)
                    Chip(
                      label: Text(libelleBadgeLecture(id)),
                      avatar: Icon(
                        gagnes.contains(id)
                            ? Icons.check_circle_outlined
                            : Icons.lock_outlined,
                        size: 18,
                      ),
                    ),
                ],
              ),
            ],
          ),
        ),
        Expanded(
          child: ListView.builder(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            itemCount: nbJoursPlanAnnuel,
            itemBuilder: (context, index) {
              final jour = index + 1;
              final chapitres =
                  index < jours.length ? jours[index] : const <(int, int)>[];
              final noms = _livres.map((b) => b.name).toList();
              final libelle = libelleJourPlanAnnuel(chapitres, noms);
              final lu = _joursLus.contains(jour);
              return Card(
                color: CouleursTheme.carte(context),
                child: ListTile(
                  title: Text('${tr('Jour')} $jour',
                      style: const TextStyle(fontWeight: FontWeight.w700)),
                  subtitle: libelle.isEmpty ? null : Text(libelle),
                  trailing: lu
                      ? OutlinedButton(
                          onPressed: () async {
                            await _svc.basculerJourPlan(jour);
                            await _chargerPlan();
                          },
                          child: Text(tr('Lu')),
                        )
                      : FilledButton(
                          onPressed: () async {
                            await _svc.basculerJourPlan(jour);
                            await _chargerPlan();
                          },
                          child: Text(tr('Marquer lu')),
                        ),
                  onTap: chapitres.isEmpty
                      ? null
                      : () => _ouvrirLecture(
                          chapitres.first.$1, chapitres.first.$2),
                ),
              );
            },
          ),
        ),
      ],
    );
  }

  Widget _reglages() {
    return Column(
      children: [
        _entete(titre: tr('Réglages'), onRetour: _retourAccueil),
        Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: _choisirVersion,
                child: Text(_libelleVersion,
                    style: const TextStyle(fontWeight: FontWeight.w800)),
              ),
              const SizedBox(height: 16),
              Text('${tr('Taille du texte')} : ${_tailleTexte.round()}'),
              Slider(
                value: _tailleTexte,
                min: 13,
                max: 22,
                divisions: 9,
                label: '${_tailleTexte.round()}',
                onChanged: (v) async {
                  setState(() => _tailleTexte = v);
                  try {
                    final prefs = await SharedPreferences.getInstance();
                    await prefs.setDouble('nouveau_bible_taille_texte', v);
                  } catch (_) {}
                },
              ),
              const SizedBox(height: 8),
              Text(
                tr('Favoris, notes, surlignages et progression du plan '
                    'restent sur cet appareil.'),
                style: TextStyle(color: CouleursTheme.encreSecondaire(context)),
              ),
            ],
          ),
        ),
      ],
    );
  }

  // ---------- Personnages, 5 déc. 2026 ----------
  // Rubrique de la maquette validée : 20 fiches, de la
  // Genèse à l'Apocalypse, recherche et filtres locaux.
  // La fiche s'ouvre en feuille plafonnée, le titre reste
  // visible, comme le journal.

  // Les 105 fiches : les 20 du volume 1 et les 85 des
  // volumes 2 à 5, dans l'ordre du fichier d'Axel.
  static const _toutesFichesPersonnages = <FichePersonnage>[
    ...fichesPersonnages,
    ...fichesPersonnages78,
  ];

  List<FichePersonnage> get _personnagesFiltres {
    final q = _sansAccents(_recherchePersoCtrl.text.trim());
    return _toutesFichesPersonnages.where((f) {
      if (_filtrePerso == 'at' && !f.ancienTestament) return false;
      if (_filtrePerso == 'nt' && f.ancienTestament) return false;
      if (_filtrePerso == 'femmes' && !f.femme) return false;
      if (q.isEmpty) return true;
      final cible =
          _sansAccents('${f.nom} ${f.reference} ${f.resume} ${f.role}');
      return cible.contains(q);
    }).toList();
  }

  Widget _personnages() {
    final fiches = _personnagesFiltres;
    return Column(
      children: [
        _entete(titre: tr('Personnages'), onRetour: _retourAccueil),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
            children: [
              Text(
                tr('Connaître les personnes de la Bible aide à '
                    'comprendre le texte. Chaque fiche raconte une vie, '
                    'de la Genèse à l\u2019Apocalypse.'),
                style: TextStyle(color: CouleursTheme.encreSecondaire(context)),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  _statPerso('105', tr('personnages')),
                  const SizedBox(width: 10),
                  _statPerso('66', tr('livres couverts')),
                  const SizedBox(width: 10),
                  _statPerso('5', tr('Volumes')),
                ],
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _recherchePersoCtrl,
                decoration: InputDecoration(
                  hintText: tr('Rechercher un personnage'),
                  prefixIcon: Icon(LucideIcons.search,
                      color: CouleursTheme.encreSecondaire(context)),
                  border: const OutlineInputBorder(),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                ),
                onChanged: (_) => setState(() {}),
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  _filtreChip(tr('Tous'), 'tous', _filtrePerso,
                      (v) => setState(() => _filtrePerso = v)),
                  _filtreChip(tr('Ancien Testament'), 'at', _filtrePerso,
                      (v) => setState(() => _filtrePerso = v)),
                  _filtreChip(tr('Nouveau Testament'), 'nt', _filtrePerso,
                      (v) => setState(() => _filtrePerso = v)),
                  _filtreChip(tr('Femmes de la Bible'), 'femmes', _filtrePerso,
                      (v) => setState(() => _filtrePerso = v)),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Text(tr('Genèse'),
                      style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context))),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Container(
                      height: 3,
                      decoration: BoxDecoration(
                        borderRadius: BorderRadius.circular(2),
                        gradient: const LinearGradient(colors: [
                          Color(0xFFB47B17),
                          PaletteNouvelle.or,
                        ]),
                      ),
                    ),
                  ),
                  const SizedBox(width: 6),
                  Text(tr('Apocalypse'),
                      style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: CouleursTheme.encre(context))),
                ],
              ),
              const SizedBox(height: 12),
              if (fiches.isEmpty)
                Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Text(tr(
                        'Aucun personnage ne correspond à cette recherche.')),
                  ),
                )
              else
                for (var i = 0; i < fiches.length; i++) ...[
                  if (i == 0 || fiches[i].volume != fiches[i - 1].volume)
                    _titreVolume(fiches, i),
                  _tuilePersonnage(fiches[i]),
                ],
              const SizedBox(height: 12),
              Text(
                tr('Textes bibliques : Louis Segond 1910. Quand le récit '
                    'ne rapporte pas de chute, la fiche le dit simplement, '
                    'sans forcer une rubrique.'),
                style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.encreSecondaire(context)),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _statPerso(String nombre, String libelle) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
        decoration: BoxDecoration(
          color: CouleursTheme.carte(context),
          borderRadius: BorderRadius.circular(14),
          border: Border.all(color: CouleursTheme.ligne(context)),
        ),
        child: Column(
          children: [
            Text(nombre,
                style: TextStyle(
                    fontSize: 20,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context))),
            Text(libelle,
                textAlign: TextAlign.center,
                style: TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: CouleursTheme.encreSecondaire(context))),
          ],
        ),
      ),
    );
  }

  Widget _filtreChip(String libelle, String valeur, String actif,
      ValueChanged<String> onChoisir) {
    final choisi = actif == valeur;
    return ChoiceChip(
      label: Text(libelle),
      selected: choisi,
      onSelected: (_) => onChoisir(valeur),
      selectedColor: CouleursTheme.estSombre(context)
          ? PaletteNouvelle.or
          : PaletteNouvelle.bleuNuit,
      labelStyle: TextStyle(
        fontWeight: FontWeight.w700,
        color: choisi
            ? (CouleursTheme.estSombre(context)
                ? PaletteNouvelle.bleuNuit
                : Colors.white)
            : CouleursTheme.encre(context),
      ),
      backgroundColor: CouleursTheme.carte(context),
      side: BorderSide(color: CouleursTheme.ligne(context)),
    );
  }

  /// En-tête d'un volume dans la liste : numéro et plage
  /// des fiches visibles, de la première à la dernière.
  Widget _titreVolume(List<FichePersonnage> fiches, int debut) {
    final volume = fiches[debut].volume;
    var fin = debut;
    while (fin + 1 < fiches.length && fiches[fin + 1].volume == volume) {
      fin++;
    }
    return Padding(
      padding: const EdgeInsets.only(top: 12, bottom: 8),
      child: Row(
        children: [
          Text('${tr('Volume')} $volume',
              style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(context))),
          const SizedBox(width: 8),
          Expanded(
            child: Text('${fiches[debut].nom} à ${fiches[fin].nom}',
                style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encreSecondaire(context))),
          ),
        ],
      ),
    );
  }

  Widget _tuilePersonnage(FichePersonnage fiche) {
    return Card(
      color: CouleursTheme.carte(context),
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: PaletteNouvelle.bleuNuit,
          foregroundColor: Colors.white,
          child: Text(fiche.nom[0],
              style: const TextStyle(fontWeight: FontWeight.w800)),
        ),
        title: Text(fiche.nom,
            style: const TextStyle(fontWeight: FontWeight.w800)),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(fiche.reference,
                style: TextStyle(
                    fontSize: 13,
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encre(context))),
            Text(fiche.resume,
                style:
                    TextStyle(color: CouleursTheme.encreSecondaire(context))),
            const SizedBox(height: 6),
            Wrap(
              spacing: 6,
              children: [
                _pastille(fiche.ancienTestament
                    ? tr('Ancien Testament')
                    : tr('Nouveau Testament')),
                if (fiche.deuterocanonique)
                  _pastille(tr('Livre deutérocanonique')),
                _pastille(tr('Vie, moments, leçon')),
              ],
            ),
          ],
        ),
        trailing: Icon(LucideIcons.chevronRight,
            color: CouleursTheme.encreSecondaire(context)),
        onTap: () => _ouvrirFiche(fiche),
      ),
    );
  }

  Widget _pastille(String libelle) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
      decoration: BoxDecoration(
        color: CouleursTheme.fondDoux(context),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(libelle,
          style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context))),
    );
  }

  /// Feuille plafonnée à 92 % de la hauteur : le titre
  /// reste visible, le contenu défile en dessous.
  Future<void> _ouvrirFiche(FichePersonnage fiche) {
    // Lot 1, 11 déc. 2026 : la consultation nourrit les
    // suggestions des jeux, état local seulement.
    ServiceThemesJeux().enregistrerPersonnageConsulte(fiche.nom);
    // Lot 3, diagnostic 10 déc. 2026 : le fond suit le thème
    // de l'appelant, et le contenu aussi. showModalBottomSheet
    // reprend les thèmes de l'appelant dans la feuille, le
    // titre bleu nuit sur fond sombre du rapport ne se
    // produit pas, le titre est clair sur fond sombre.
    return showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.fond(context),
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(22)),
      ),
      builder: (ctx) => FractionallySizedBox(
        heightFactor: 0.92,
        child: Column(
          children: [
            Container(
              width: 44,
              height: 5,
              margin: const EdgeInsets.only(top: 10),
              decoration: BoxDecoration(
                color: CouleursTheme.ligne(ctx),
                borderRadius: BorderRadius.circular(3),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 12, 12, 4),
              child: Row(
                children: [
                  CircleAvatar(
                    radius: 30,
                    backgroundColor: PaletteNouvelle.bleuNuit,
                    foregroundColor: Colors.white,
                    child: Text(fiche.nom[0],
                        style: const TextStyle(
                            fontSize: 26, fontWeight: FontWeight.w800)),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(fiche.nom,
                            style: TextStyle(
                                fontSize: 26,
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(ctx))),
                        Text(
                          '${fiche.reference} · ${fiche.ancienTestament ? tr('Ancien Testament') : tr('Nouveau Testament')} · ${tr('Volume')} ${fiche.volume}${fiche.deuterocanonique ? ' · ${tr('Livre deutérocanonique')}' : ''}',
                          style: TextStyle(
                              fontSize: 14,
                              fontWeight: FontWeight.w700,
                              color: CouleursTheme.orTexte(ctx)),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: Icon(Icons.close, color: CouleursTheme.encre(ctx)),
                    onPressed: () => Navigator.pop(ctx),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(20, 4, 20, 36),
                children: [
                  _blocFiche(
                    ctx,
                    fiche.reperes.isEmpty ? tr('Son nom') : tr('Repères'),
                    [
                      Text(fiche.significationNom,
                          style: TextStyle(
                              fontWeight: FontWeight.w700,
                              color: CouleursTheme.encre(ctx))),
                      const SizedBox(height: 8),
                      for (final repere
                          in fiche.reperes.where((r) => r.titre != 'Son nom'))
                        _paragrapheBloc(ctx, repere),
                    ],
                  ),
                  _blocFiche(
                    ctx,
                    tr('L\u2019histoire en détail'),
                    [
                      for (var i = 0; i < fiche.histoire.length; i++) ...[
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            CircleAvatar(
                              radius: 14,
                              backgroundColor: CouleursTheme.fondDoux(ctx),
                              child: Text('${i + 1}',
                                  style: TextStyle(
                                      fontSize: 13,
                                      fontWeight: FontWeight.w800,
                                      color: CouleursTheme.orTexte(ctx))),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(fiche.histoire[i].titre,
                                      style: TextStyle(
                                          fontWeight: FontWeight.w800,
                                          color: CouleursTheme.encre(ctx))),
                                  Text(fiche.histoire[i].texte,
                                      style: TextStyle(
                                          color: CouleursTheme.encreSecondaire(
                                              ctx))),
                                  if (fiche.histoire[i].reference.isNotEmpty)
                                    _referenceTexte(
                                        ctx, fiche.histoire[i].reference),
                                ],
                              ),
                            ),
                          ],
                        ),
                        if (i < fiche.histoire.length - 1)
                          const SizedBox(height: 12),
                      ],
                    ],
                  ),
                  if (fiche.retient.isNotEmpty)
                    _blocFiche(
                      ctx,
                      fiche.titreRetient,
                      [
                        for (final bloc in fiche.retient)
                          _paragrapheBloc(ctx, bloc),
                      ],
                      fondDore: true,
                    ),
                  _blocFiche(
                    ctx,
                    fiche.lecons.length == 5
                        ? tr('Cinq leçons')
                        : '${fiche.lecons.length} ${tr('leçons')}',
                    [
                      for (var i = 0; i < fiche.lecons.length; i++)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text('${i + 1}. ',
                                  style: TextStyle(
                                      fontWeight: FontWeight.w800,
                                      color: CouleursTheme.orTexte(ctx))),
                              Expanded(
                                  child: _paragrapheBloc(ctx, fiche.lecons[i])),
                            ],
                          ),
                        ),
                    ],
                  ),
                  _blocFiche(
                    ctx,
                    tr('Questions pour réfléchir'),
                    [
                      for (final question in fiche.questions)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Text('•  $question',
                              style: TextStyle(
                                  color: CouleursTheme.encreSecondaire(ctx))),
                        ),
                    ],
                  ),
                  if (fiche.planLecture.isNotEmpty)
                    _blocFiche(
                      ctx,
                      tr('Plan de lecture, 7 jours'),
                      [
                        for (final jour in fiche.planLecture)
                          Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: Row(
                              children: [
                                SizedBox(
                                  width: 64,
                                  child: Text('${tr('Jour')} ${jour.jour}',
                                      style: TextStyle(
                                          fontWeight: FontWeight.w800,
                                          color: CouleursTheme.encre(ctx))),
                                ),
                                Expanded(
                                  child: Text(jour.texte,
                                      style: TextStyle(
                                          color: CouleursTheme.encreSecondaire(
                                              ctx))),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),
                  Container(
                    margin: const EdgeInsets.only(top: 12),
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: PaletteNouvelle.bleuNuit,
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(tr('Verset à mémoriser'),
                            style: const TextStyle(
                                fontSize: 15,
                                fontWeight: FontWeight.w800,
                                color: PaletteNouvelle.surSombre)),
                        const SizedBox(height: 8),
                        if (fiche.verset.isNotEmpty) ...[
                          Text('« ${fiche.verset} »',
                              style: const TextStyle(
                                  fontSize: 19,
                                  fontStyle: FontStyle.italic,
                                  height: 1.45,
                                  color: Colors.white)),
                          const SizedBox(height: 8),
                        ] else
                          Text(tr('Verset hors des 66 livres.'),
                              style: const TextStyle(
                                  fontSize: 14, color: Colors.white)),
                        if (fiche.verset.isEmpty) const SizedBox(height: 8),
                        Text(fiche.referenceVerset,
                            style: const TextStyle(
                                fontSize: 13,
                                fontWeight: FontWeight.w700,
                                color: PaletteNouvelle.surSombre)),
                      ],
                    ),
                  ),
                  _blocFiche(
                    ctx,
                    tr('Prière courte'),
                    [
                      Text(fiche.priere,
                          style: TextStyle(
                              color: CouleursTheme.encreSecondaire(ctx))),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _blocFiche(BuildContext ctx, String titre, List<Widget> enfants,
      {bool fondDore = false}) {
    return Container(
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color:
            fondDore ? CouleursTheme.fondDoux(ctx) : CouleursTheme.carte(ctx),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(ctx)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(titre,
              style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w800,
                  color: CouleursTheme.encre(ctx))),
          const SizedBox(height: 8),
          ...enfants,
        ],
      ),
    );
  }

  Widget _paragrapheBloc(BuildContext ctx, BlocEtude bloc) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (bloc.titre.isNotEmpty)
            Text(bloc.titre,
                style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(ctx))),
          Text(bloc.texte,
              style: TextStyle(color: CouleursTheme.encreSecondaire(ctx))),
          if (bloc.reference.isNotEmpty) _referenceTexte(ctx, bloc.reference),
        ],
      ),
    );
  }

  Widget _referenceTexte(BuildContext ctx, String reference) {
    return Padding(
      padding: const EdgeInsets.only(top: 2),
      child: Text(reference,
          style: TextStyle(
              fontSize: 13, color: CouleursTheme.encreSecondaire(ctx))),
    );
  }

  // ---------- Versets à mémoriser, 5 déc. 2026 ----------
  // Modèle Bible Promise : 106 sujets en 9 sections, 324
  // versets, textes Louis Segond 1910 et King James.
  // Progression en SharedPreferences, jamais une écriture
  // en base lors d'une lecture.

  Widget _versetsVue() {
    final ouvert = _sujetVersetsOuvert;
    if (ouvert != null) return _sujetVue(ouvert);
    final en = isEn;
    final vedette = _versetDuJour;
    final indexVedette = tousVersetsMemoriser.indexOf(vedette);
    final q = _sansAccents(_rechercheVersetCtrl.text.trim());
    bool garde(SujetVersets sujet) {
      if (q.isEmpty) return true;
      final cible = _sansAccents([
        sujet.nomFr,
        sujet.nomEn,
        for (final v in sujet.versets)
          '${v.reference} ${v.referenceEn} ${v.texte} ${v.texteEn}',
      ].join(' '));
      return cible.contains(q);
    }

    final sections = <({SectionVersets section, List<SujetVersets> sujets})>[];
    for (final section in sectionsVersets) {
      final sujets = section.sujets.where(garde).toList()
        ..sort((a, b) =>
            _sansAccents(a.nom(en)).compareTo(_sansAccents(b.nom(en))));
      sections.add((section: section, sujets: sujets));
    }
    final vide = sections.every((e) => e.sujets.isEmpty);
    return Column(
      children: [
        _entete(titre: tr('Versets à mémoriser'), onRetour: _retourAccueil),
        Expanded(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(
                  color: PaletteNouvelle.bleuNuit,
                  borderRadius: BorderRadius.circular(18),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(tr('Verset du jour, à apprendre aujourd\u2019hui'),
                        style: const TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w700,
                            letterSpacing: 0.12,
                            color: PaletteNouvelle.surSombre)),
                    const SizedBox(height: 10),
                    Opacity(
                      opacity: _vedetteMasquee ? 0.14 : 1,
                      child: Text('« ${vedette.texteLangue(en)} »',
                          style: const TextStyle(
                              fontSize: 23,
                              fontStyle: FontStyle.italic,
                              height: 1.4,
                              color: Colors.white)),
                    ),
                    const SizedBox(height: 10),
                    Text(vedette.referenceLangue(en),
                        style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            color: PaletteNouvelle.surSombre)),
                    const SizedBox(height: 14),
                    Wrap(
                      spacing: 8,
                      children: [
                        FilledButton(
                          onPressed: () => setState(
                              () => _vedetteMasquee = !_vedetteMasquee),
                          style: FilledButton.styleFrom(
                            backgroundColor: PaletteNouvelle.or,
                            foregroundColor: Colors.white,
                          ),
                          child: Text(_vedetteMasquee
                              ? tr('Révéler le texte')
                              : tr('Masquer et réciter')),
                        ),
                        OutlinedButton(
                          onPressed: () => _basculerSu(indexVedette),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: Colors.white,
                            side: const BorderSide(color: Colors.white38),
                          ),
                          child: Text(_sus.contains(indexVedette)
                              ? tr('Su ✓')
                              : tr('Je le connais')),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: CouleursTheme.carte(context),
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(tr('Ma mémorisation'),
                            style: const TextStyle(
                                fontSize: 15, fontWeight: FontWeight.w800)),
                        Text(
                          '${_sus.length} ${tr('sur')} ${tousVersetsMemoriser.length} ${tr('versets sus')}',
                          style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.orTexte(context)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 10),
                    LinearProgressIndicator(
                      value: tousVersetsMemoriser.isEmpty
                          ? 0
                          : _sus.length / tousVersetsMemoriser.length,
                      color: PaletteNouvelle.or,
                      backgroundColor: CouleursTheme.ligne(context),
                      minHeight: 9,
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _rechercheVersetCtrl,
                decoration: InputDecoration(
                  hintText: tr('Rechercher un sujet ou un verset'),
                  prefixIcon: Icon(LucideIcons.search,
                      color: CouleursTheme.encreSecondaire(context)),
                  border: const OutlineInputBorder(),
                  filled: true,
                  fillColor: CouleursTheme.carte(context),
                ),
                onChanged: (_) => setState(() {}),
              ),
              const SizedBox(height: 12),
              Text(
                '${sujetsVersets.length} ${tr('sujets')} · '
                '${tousVersetsMemoriser.length} ${tr('versets')}, '
                '${tr('de Genèse à Apocalypse')}',
                style: TextStyle(
                    fontWeight: FontWeight.w700,
                    color: CouleursTheme.encreSecondaire(context)),
              ),
              const SizedBox(height: 4),
              if (vide)
                Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Text(tr('Aucun résultat.')),
                  ),
                )
              else
                for (final entree in sections)
                  if (entree.sujets.isNotEmpty) ...[
                    Padding(
                      padding: const EdgeInsets.only(top: 12, bottom: 8),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(
                            child: Text(entree.section.nom(en),
                                style: const TextStyle(
                                    fontSize: 16, fontWeight: FontWeight.w800)),
                          ),
                          const SizedBox(width: 8),
                          Text(entree.section.parcours(en),
                              style: TextStyle(
                                  fontSize: 13,
                                  color:
                                      CouleursTheme.encreSecondaire(context))),
                        ],
                      ),
                    ),
                    for (final sujet in entree.sujets) _ligneSujet(sujet),
                  ],
            ],
          ),
        ),
      ],
    );
  }

  /// Une ligne de sujet : nom, nombre de versets, flèche.
  /// Toucher la ligne ouvre les versets du sujet.
  Widget _ligneSujet(SujetVersets sujet) {
    return Container(
      margin: const EdgeInsets.only(bottom: 8),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        title: Text(sujet.nom(isEn),
            style: const TextStyle(fontWeight: FontWeight.w700)),
        trailing: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('${sujet.versets.length} ${tr('versets')}',
                style:
                    TextStyle(color: CouleursTheme.encreSecondaire(context))),
            const SizedBox(width: 6),
            Icon(LucideIcons.chevronRight,
                color: CouleursTheme.encreSecondaire(context)),
          ],
        ),
        onTap: () => setState(() => _sujetVersetsOuvert = sujet),
      ),
    );
  }

  /// Les versets d'un sujet, cartes seules, retour vers
  /// la liste des sections.
  Widget _sujetVue(SujetVersets sujet) {
    return Column(
      children: [
        _entete(
            titre: sujet.nom(isEn),
            onRetour: () => setState(() => _sujetVersetsOuvert = null)),
        Expanded(
          child: ListView(
            controller: _sujetScrollCtrl,
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
            children: [
              for (final verset in sujet.versets)
                _carteVerset(verset, tousVersetsMemoriser.indexOf(verset)),
            ],
          ),
        ),
      ],
    );
  }

  Widget _carteVerset(VersetMemoriser verset, int index) {
    final en = isEn;
    final su = _sus.contains(index);
    final masque = _masques.contains(index);
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: CouleursTheme.carte(context),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: su ? const Color(0xFF1F7A4D) : CouleursTheme.ligne(context),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 8,
            children: [
              Text(verset.referenceLangue(en),
                  style: const TextStyle(
                      fontSize: 15, fontWeight: FontWeight.w800)),
              if (su) _pastille(tr('Su')),
            ],
          ),
          const SizedBox(height: 8),
          Opacity(
            opacity: masque ? 0.14 : 1,
            child: Text(
              verset.texteLangue(en),
              style: TextStyle(
                  fontSize: 20,
                  fontStyle: FontStyle.italic,
                  height: 1.45,
                  color: CouleursTheme.encre(context)),
            ),
          ),
          const SizedBox(height: 14),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              FilledButton(
                onPressed: () => setState(() {
                  if (masque) {
                    _masques.remove(index);
                  } else {
                    _masques.add(index);
                  }
                }),
                style: FilledButton.styleFrom(
                  backgroundColor: PaletteNouvelle.bleuNuit,
                  foregroundColor: Colors.white,
                ),
                child: Text(
                    masque ? tr('Révéler le texte') : tr('Masquer et réciter')),
              ),
              OutlinedButton(
                onPressed: () => _basculerSu(index),
                style: OutlinedButton.styleFrom(
                  foregroundColor: CouleursTheme.encre(context),
                  side: BorderSide(color: CouleursTheme.ligne(context)),
                ),
                child: Text(su ? tr('Marquer à revoir') : tr('Je le connais')),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
