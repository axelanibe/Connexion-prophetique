import 'dart:math';

import '../i18n.dart';

/// Modèle représentant une question de quiz générée avec ses choix et sa réponse.
class BibleQuizQuestion {
  final String id;
  final String theme;
  final String difficulty;
  final String question;
  final List<String> options;
  final int correctIndex;
  final String correctAnswer;
  final String reference;
  final String explanation;

  const BibleQuizQuestion({
    required this.id,
    required this.theme,
    required this.difficulty,
    required this.question,
    required this.options,
    required this.correctIndex,
    required this.correctAnswer,
    required this.reference,
    required this.explanation,
  });

  Map<String, dynamic> toJson() => {
        'id': id,
        'theme': theme,
        'difficulty': difficulty,
        'question': question,
        'options': options,
        'correctIndex': correctIndex,
        'correctAnswer': correctAnswer,
        'reference': reference,
        'explanation': explanation,
      };
}

/// Base de connaissances bibliques structurée.
class BibleFact {
  final String theme;
  final String difficulty;
  final String character;
  final String roleOrTitle;
  final String fatherOrOrigin;
  final String book;
  final String reference;
  final String keyAction;
  final String location;
  final String quote;

  /// Faux si le personnage n'a aucune parole directe dans la Bible :
  /// le modèle 2 (attribution d'une citation) ne l'utilise alors pas.
  final bool hasDirectSpeech;
  const BibleFact({
    required this.theme,
    required this.difficulty,
    required this.character,
    required this.roleOrTitle,
    required this.fatherOrOrigin,
    required this.book,
    required this.reference,
    required this.keyAction,
    required this.location,
    required this.quote,
    this.hasDirectSpeech = true,
  });
}

/// Générateur combinatoire de questions uniques hors-ligne et sans latence pour Flutter.
/// 50 faits × 8 modèles, soit environ 400 questions distinctes par langue : les distracteurs
/// et leur ordre varient selon l'index, la question reste la même.
/// La langue suit celle de l'application : faits et modèles en français (Louis Segond)
/// ou en anglais (King James), jamais mélangés.
class BibleQuizGenerator {
  /// Thèmes et difficultés dans la langue courante.
  static List<String> get themes => isEn ? _themesEn : _themesFr;
  static List<String> get difficulties =>
      isEn ? _difficultiesEn : _difficultiesFr;

  static const List<String> _themesFr = [
    'Tous',
    'Pentateuque',
    'Livres historiques',
    'Sagesse et Poésie',
    'Prophètes',
    'Évangiles',
    'Actes et Épîtres',
  ];

  static const List<String> _themesEn = [
    'All',
    'Pentateuch',
    'Historical Books',
    'Wisdom and Poetry',
    'Prophets',
    'Gospels',
    'Acts and Epistles',
  ];

  static const List<String> _difficultiesFr = [
    'Toutes',
    'Facile',
    'Moyen',
    'Difficile',
  ];

  static const List<String> _difficultiesEn = [
    'All',
    'Easy',
    'Medium',
    'Hard',
  ];

  static const List<BibleFact> _facts = [
    // --- PENTATEUQUE ---
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Facile',
      character: 'Adam',
      roleOrTitle: 'le premier homme créé par Dieu',
      fatherOrOrigin: 'façonné de la poussière de la terre',
      book: 'Genèse',
      reference: 'Genèse 2:23',
      keyAction: 'a donné un nom à tous les animaux dans le jardin d’Éden',
      location: 'le jardin d’Éden',
      quote: 'Voici cette fois celle qui est os de mes os et chair de ma chair.',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Facile',
      character: 'Noé',
      roleOrTitle: 'le bâtisseur de l’arche',
      fatherOrOrigin: 'Lémec',
      book: 'Genèse',
      reference: 'Genèse 9:25',
      keyAction: 'a construit une arche en bois de gopher pour survivre au déluge',
      location: 'le mont Ararat',
      quote: 'Maudit soit Canaan !',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Facile',
      character: 'Abraham',
      roleOrTitle: 'le père des croyants',
      fatherOrOrigin: 'Térach (originaire d’Ur en Chaldée)',
      book: 'Genèse',
      reference: 'Genèse 22:8',
      keyAction: 'a quitté sa patrie sur l’ordre de Dieu vers Canaan',
      location: 'Canaan',
      quote: 'Dieu se pourvoira lui-même de l’agneau pour l’holocauste.',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Moyen',
      character: 'Isaac',
      roleOrTitle: 'le fils de la promesse né de Sara',
      fatherOrOrigin: 'Abraham et Sara',
      book: 'Genèse',
      reference: 'Genèse 22:7',
      keyAction: 'a été lié sur l’autel au mont Morija avant qu’un bélier ne soit substitué',
      location: 'le pays de Morija',
      quote: 'Mon père ! Voici le feu et le bois ; mais où est l’agneau pour l’holocauste ?',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Moyen',
      character: 'Jacob',
      roleOrTitle: 'le patriarche renommé Israël',
      fatherOrOrigin: 'Isaac et Rebecca',
      book: 'Genèse',
      reference: 'Genèse 32:26',
      keyAction: 'a lutté avec un ange jusqu’au lever de l’aurore',
      location: 'Peniel',
      quote: 'Je ne te laisserai point aller, que tu ne m’aies béni.',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Facile',
      character: 'Joseph',
      roleOrTitle: 'le fils préféré de Jacob devenu gouverneur d’Égypte',
      fatherOrOrigin: 'Jacob et Rachel',
      book: 'Genèse',
      reference: 'Genèse 41:16',
      keyAction: 'a interprété les songes des sept vaches grasses et sept vaches maigres',
      location: 'l’Égypte',
      quote: 'Ce n’est pas moi ; c’est Dieu qui donnera une réponse favorable à Pharaon.',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Facile',
      character: 'Moïse',
      roleOrTitle: 'le libérateur d’Israël',
      fatherOrOrigin: 'Amram et Jokébed (tribu de Lévi)',
      book: 'Exode',
      reference: 'Exode 14:13',
      keyAction: 'a ouvert la mer Rouge par la puissance de Dieu',
      location: 'le mont Sinaï',
      quote: 'Ne craignez rien, restez en place, et regardez la délivrance que l’Éternel va vous accorder.',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Moyen',
      character: 'Aaron',
      roleOrTitle: 'le premier souverain sacrificateur d’Israël',
      fatherOrOrigin: 'Amram et Jokébed (frère aîné de Moïse)',
      book: 'Exode',
      reference: 'Nombres 6:24',
      keyAction: 'a servi de porte-parole à Moïse devant Pharaon',
      location: 'le désert du Sinaï',
      quote: 'Que l’Éternel te bénisse, et qu’il te garde !',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Difficile',
      character: 'Caleb',
      roleOrTitle: 'l’espion fidèle qui a conquis Hébron',
      fatherOrOrigin: 'Jephunné (tribu de Juda)',
      book: 'Nombres',
      reference: 'Nombres 13:30',
      keyAction: 'a encouragé Israël à entrer en Canaan malgré les géants',
      location: 'Hébron',
      quote: 'Montons, emparons-nous du pays, nous y serons vainqueurs !',
    ),
    BibleFact(
      theme: 'Pentateuque',
      difficulty: 'Difficile',
      character: 'Balaam',
      roleOrTitle: 'le devin dont l’ânesse a parlé',
      fatherOrOrigin: 'Beor (originaire de Pethor)',
      book: 'Nombres',
      reference: 'Nombres 23:10',
      keyAction: 'a béni Israël à trois reprises au lieu de le maudire pour Balak',
      location: 'les plaines de Moab',
      quote: 'Que je meure de la mort des justes, et que ma fin soit semblable à la leur !',
    ),

    // --- LIVRES HISTORIQUES ---
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Facile',
      character: 'Josué',
      roleOrTitle: 'le successeur de Moïse',
      fatherOrOrigin: 'Nun (tribu d’Éphraïm)',
      book: 'Josué',
      reference: 'Josué 6:16',
      keyAction: 'a conduit Israël lors de la chute des murailles de Jéricho',
      location: 'Jéricho',
      quote: 'Criez, car l’Éternel vous a livré la ville !',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Moyen',
      character: 'Rahab',
      roleOrTitle: 'l’habitante de Jéricho sauvée par sa foi',
      fatherOrOrigin: 'habitante de Jéricho',
      book: 'Josué',
      reference: 'Josué 2:11',
      keyAction: 'a caché les deux espions israélites et suspendu un cordon cramoisi',
      location: 'Jéricho',
      quote: 'C’est l’Éternel, votre Dieu, qui est Dieu en haut dans les cieux et en bas sur la terre.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Moyen',
      character: 'Débora',
      roleOrTitle: 'la prophétesse et juge d’Israël',
      fatherOrOrigin: 'épouse de Lappidoth',
      book: 'Juges',
      reference: 'Juges 4:14',
      keyAction: 'a accompagné Barak pour vaincre l’armée de Sisera',
      location: 'le mont Thabor',
      quote: 'Lève-toi, car voici le jour où l’Éternel livre Sisera entre tes mains.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Difficile',
      character: 'Gédéon',
      roleOrTitle: 'le juge qui a vaincu Madian avec 300 hommes',
      fatherOrOrigin: 'Joas (tribu de Manassé)',
      book: 'Juges',
      reference: 'Juges 6:15',
      keyAction: 'a mis en déroute l’armée madianite avec des trompettes et des cruches',
      location: 'la source de Harod',
      quote: 'Avec quoi délivrerai-je Israël ?',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Facile',
      character: 'Samson',
      roleOrTitle: 'le juge naziréen doué d’une force surnaturelle',
      fatherOrOrigin: 'Manoach (tribu de Dan)',
      book: 'Juges',
      reference: 'Juges 16:30',
      keyAction: 'a renversé les deux colonnes du temple de Dagon à Gaza',
      location: 'Gaza',
      quote: 'Que je meure avec les Philistins !',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Facile',
      character: 'Ruth',
      roleOrTitle: 'la Moabite ancêtre du roi David',
      fatherOrOrigin: 'Moab (belle-fille de Naomi)',
      book: 'Ruth',
      reference: 'Ruth 1:16',
      keyAction: 'a glané des épis dans le champ de Boaz à Bethléem',
      location: 'Bethléem',
      quote: 'Ton peuple sera mon peuple, et ton Dieu sera mon Dieu.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Moyen',
      character: 'Samuel',
      roleOrTitle: 'le dernier juge et prophète qui a oint Saül et David',
      fatherOrOrigin: 'Elkana et Anne',
      book: '1 Samuel',
      reference: '1 Samuel 3:10',
      keyAction: 'a entendu la voix de Dieu l’appeler la nuit dans le sanctuaire de Silo',
      location: 'Silo',
      quote: 'Parle, car ton serviteur écoute.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Moyen',
      character: 'Saül',
      roleOrTitle: 'le premier roi d’Israël',
      fatherOrOrigin: 'Kis (tribu de Benjamin)',
      book: '1 Samuel',
      reference: '1 Samuel 15:20',
      keyAction: 'a été oint roi par Samuel alors qu’il cherchait les ânesses de son père',
      location: 'Guibéa',
      quote: 'J’ai écouté la voix de l’Éternel',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Facile',
      character: 'David',
      roleOrTitle: 'le deuxième roi d’Israël',
      fatherOrOrigin: 'Isaï de Bethléem',
      book: '1 Samuel',
      reference: '1 Samuel 17:45',
      keyAction: 'a vaincu le géant Goliath avec une fronde et une pierre',
      location: 'la vallée des Térébinthes',
      quote: 'Moi, je marche contre toi au nom de l’Éternel des armées.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Facile',
      character: 'Salomon',
      roleOrTitle: 'le roi célèbre pour sa sagesse',
      fatherOrOrigin: 'David et Bath-Schéba',
      book: '1 Rois',
      reference: '1 Rois 3:9',
      keyAction: 'a demandé à Dieu un cœur intelligent pour gouverner son peuple',
      location: 'Jérusalem',
      quote: 'Accorde donc à ton serviteur un cœur intelligent pour juger ton peuple.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Moyen',
      character: 'Esther',
      roleOrTitle: 'la reine juive de Perse qui a sauvé son peuple',
      fatherOrOrigin: 'Abichaïl (élevée par Mardochée)',
      book: 'Esther',
      reference: 'Esther 4:16',
      keyAction: 's’est présentée devant le roi Assuérus sans avoir été appelée',
      location: 'Suse',
      quote: 'Si je dois périr, je périrai.',
    ),
    BibleFact(
      theme: 'Livres historiques',
      difficulty: 'Difficile',
      character: 'Néhémie',
      roleOrTitle: 'l’échanson qui a rebâti les murailles de Jérusalem',
      fatherOrOrigin: 'Hacalia',
      book: 'Néhémie',
      reference: 'Néhémie 2:17',
      keyAction: 'a restauré les remparts de Jérusalem en 52 jours',
      location: 'Jérusalem',
      quote: 'Venez, rebâtissons la muraille de Jérusalem, et nous ne serons plus dans l’opprobre !',
    ),

    // --- SAGESSE ET POÉSIE ---
    BibleFact(
      theme: 'Sagesse et Poésie',
      difficulty: 'Facile',
      character: 'Job',
      roleOrTitle: 'l’homme intègre éprouvé dans ses biens et sa santé',
      fatherOrOrigin: 'originaire du pays d’Uts',
      book: 'Job',
      reference: 'Job 1:21',
      keyAction: 'a gardé sa foi malgré la perte de ses enfants et de ses richesses',
      location: 'le pays d’Uts',
      quote: 'L’Éternel a donné, et l’Éternel a ôté ; que le nom de l’Éternel soit béni !',
    ),
    BibleFact(
      theme: 'Sagesse et Poésie',
      difficulty: 'Moyen',
      character: 'Asaph',
      roleOrTitle: 'le chef des chantres et auteur de douze psaumes',
      fatherOrOrigin: 'Bérékia (tribu de Lévi)',
      book: 'Psaumes',
      reference: 'Psaumes 73:25',
      keyAction: 'a dirigé la louange musicale devant l’arche de l’Éternel',
      location: 'Jérusalem',
      quote: 'Quel autre ai-je au ciel que toi ? Et sur la terre je ne prends plaisir qu’en toi.',
    ),
    BibleFact(
      theme: 'Sagesse et Poésie',
      difficulty: 'Difficile',
      character: 'Agur',
      roleOrTitle: 'le sage auteur du chapitre 30 des Proverbes',
      fatherOrOrigin: 'Jaké',
      book: 'Proverbes',
      reference: 'Proverbes 30:8',
      keyAction: 'a demandé à Dieu de ne lui donner ni pauvreté ni richesse',
      location: 'Massa',
      quote: 'Ne me donne ni pauvreté, ni richesse, accorde-moi le pain qui m’est nécessaire.',
    ),

    // --- PROPHÈTES ---
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Moyen',
      character: 'Élie',
      roleOrTitle: 'le prophète enlevé au ciel dans un char de feu',
      fatherOrOrigin: 'Thischbé en Galaad',
      book: '1 Rois',
      reference: '1 Rois 18:21',
      keyAction: 'a défié les prophètes de Baal sur le mont Carmel',
      location: 'le mont Carmel',
      quote: 'Jusqu’à quand clocherez-vous des deux côtés ?',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Moyen',
      character: 'Élisée',
      roleOrTitle: 'le prophète qui a reçu une double portion de l’esprit d’Élie',
      fatherOrOrigin: 'Schaphath (d’Abel-Mehola)',
      book: '2 Rois',
      reference: '2 Rois 5:10',
      keyAction: 'a ordonné au général syrien Naaman de se laver sept fois dans le Jourdain',
      location: 'le fleuve du Jourdain',
      quote: 'Va, et lave-toi sept fois dans le Jourdain ; ta chair deviendra saine.',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Moyen',
      character: 'Ésaïe',
      roleOrTitle: 'le prophète de la vision du trône et du Serviteur souffrant',
      fatherOrOrigin: 'Amots',
      book: 'Ésaïe',
      reference: 'Ésaïe 6:8',
      keyAction: 'a eu les lèvres purifiées par un charbon ardent tenu par un séraphin',
      location: 'le Temple de Jérusalem',
      quote: 'Me voici, envoie-moi !',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Moyen',
      character: 'Jérémie',
      roleOrTitle: 'le prophète appelé dès le sein maternel avant la chute de Jérusalem',
      fatherOrOrigin: 'Hilkija (sacrificateur d’Anathoth)',
      book: 'Jérémie',
      reference: 'Jérémie 29:11',
      keyAction: 'a annoncé les soixante-dix ans de captivité à Babylone',
      location: 'Anathoth et Jérusalem',
      quote: 'Car je connais les projets que j’ai formés sur vous, dit l’Éternel, projets de paix.',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Difficile',
      character: 'Ézéchiel',
      roleOrTitle: 'le prophète de la vision des ossements desséchés',
      fatherOrOrigin: 'Buzi (sacrificateur en exil)',
      book: 'Ézéchiel',
      reference: 'Ézéchiel 37:4',
      keyAction: 'a prophétisé sur une vallée remplie d’ossements qui ont repris vie',
      location: 'près du fleuve Kebar',
      quote: 'Ossements desséchés, écoutez la parole de l’Éternel !',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Facile',
      character: 'Daniel',
      roleOrTitle: 'le prophète épargné dans la fosse aux lions',
      fatherOrOrigin: 'la tribu de Juda (exilé à Babylone)',
      book: 'Daniel',
      reference: 'Daniel 6:22',
      keyAction: 'a interprété les songes du roi Nebucadnetsar',
      location: 'Babylone',
      quote: 'Mon Dieu a envoyé son ange et fermé la gueule des lions.',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Facile',
      character: 'Jonas',
      roleOrTitle: 'le prophète avalé par un grand poisson',
      fatherOrOrigin: 'Amitthaï (de Gath-Hépher)',
      book: 'Jonas',
      reference: 'Jonas 3:4',
      keyAction: 'a prêché la repentance aux habitants de Ninive',
      location: 'Ninive',
      quote: 'Encore quarante jours, et Ninive est détruite !',
    ),
    BibleFact(
      theme: 'Prophètes',
      difficulty: 'Difficile',
      character: 'Amos',
      roleOrTitle: 'le berger et pinceur de sycomores devenu prophète',
      fatherOrOrigin: 'berger de Tekoa en Juda',
      book: 'Amos',
      reference: 'Amos 5:24',
      keyAction: 'a dénoncé l’injustice sociale dans le royaume du Nord à Béthel',
      location: 'Béthel',
      quote: 'Mais que la droiture soit comme un courant d’eau, et la justice comme un torrent.',
    ),

    // --- ÉVANGILES ---
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Facile',
      character: 'Jean-Baptiste',
      roleOrTitle: 'le précurseur de Jésus',
      fatherOrOrigin: 'Zacharie et Élisabeth',
      book: 'Jean',
      reference: 'Jean 1:29',
      keyAction: 'a baptisé Jésus dans les eaux du Jourdain',
      location: 'le fleuve du Jourdain',
      quote: 'Voici l’Agneau de Dieu, qui ôte le péché du monde.',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Facile',
      character: 'Marie',
      roleOrTitle: 'la mère de Jésus',
      fatherOrOrigin: 'fiancée à Joseph à Nazareth',
      book: 'Luc',
      reference: 'Luc 1:38',
      keyAction: 'a reçu la visite de l’ange Gabriel lui annonçant la naissance du Messie',
      location: 'Nazareth',
      quote: 'Je suis la servante du Seigneur ; qu’il me soit fait selon ta parole !',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Facile',
      character: 'Pierre',
      roleOrTitle: 'l’apôtre pêcheur nommé Céphas',
      fatherOrOrigin: 'Jonas (originaire de Bethsaïda)',
      book: 'Matthieu',
      reference: 'Matthieu 16:16',
      keyAction: 'a confessé que Jésus est le Christ, le Fils du Dieu vivant',
      location: 'la mer de Galilée',
      quote: 'Tu es le Christ, le Fils du Dieu vivant.',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Facile',
      character: 'Zachée',
      roleOrTitle: 'le chef des publicains monté sur un sycomore',
      fatherOrOrigin: 'habitant de Jéricho',
      book: 'Luc',
      reference: 'Luc 19:8',
      keyAction: 'a promis de rendre le quadruple à ceux qu’il avait lésés',
      location: 'Jéricho',
      quote: 'Je donne aux pauvres la moitié de mes biens, Seigneur.',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Moyen',
      character: 'Lazare',
      hasDirectSpeech: false,
      roleOrTitle: 'l’ami de Jésus ressuscité après quatre jours dans le tombeau',
      fatherOrOrigin: 'frère de Marthe et Marie de Béthanie',
      book: 'Jean',
      reference: 'Jean 11:43',
      keyAction: 'est sorti du sépulcre les pieds et les mains liés de bandes',
      location: 'Béthanie',
      quote: 'Lazare, sors !',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Moyen',
      character: 'Nicodème',
      roleOrTitle: 'le pharisien venu voir Jésus de nuit',
      fatherOrOrigin: 'membre du Sanhédrin',
      book: 'Jean',
      reference: 'Jean 3:4',
      keyAction: 'a entendu l’enseignement de Jésus sur la nouvelle naissance',
      location: 'Jérusalem',
      quote: 'Comment un homme peut-il naître quand il est vieux ?',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Moyen',
      character: 'Thomas',
      roleOrTitle: 'l’apôtre surnommé Didyme',
      fatherOrOrigin: 'un des douze apôtres',
      book: 'Jean',
      reference: 'Jean 20:28',
      keyAction: 'a confessé sa foi après avoir vu les marques des clous de Jésus ressuscité',
      location: 'Jérusalem',
      quote: 'Mon Seigneur et mon Dieu !',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Moyen',
      character: 'Matthieu',
      hasDirectSpeech: false,
      roleOrTitle: 'le collecteur d’impôts devenu apôtre et évangéliste',
      fatherOrOrigin: 'Alphée (aussi appelé Lévi)',
      book: 'Matthieu',
      reference: 'Matthieu 9:9',
      keyAction: 'a quitté son bureau de péage à Capernaüm pour suivre Jésus',
      location: 'Capernaüm',
      quote: 'Suis-moi. Il se leva, et le suivit.',
    ),
    BibleFact(
      theme: 'Évangiles',
      difficulty: 'Difficile',
      character: 'Simon de Cyrène',
      hasDirectSpeech: false,
      roleOrTitle: 'l’homme réquisitionné pour porter la croix de Jésus',
      fatherOrOrigin: 'père d’Alexandre et de Rufus',
      book: 'Marc',
      reference: 'Marc 15:21',
      keyAction: 'a porté la croix derrière Jésus jusqu’à Golgotha',
      location: 'Golgotha',
      quote: 'Ils forcèrent à porter la croix de Jésus un passant qui revenait des champs.',
    ),

    // --- ACTES ET ÉPÎTRES ---
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Facile',
      character: 'Paul',
      roleOrTitle: 'l’apôtre des nations',
      fatherOrOrigin: 'Tarse en Cilicie (tribu de Benjamin)',
      book: 'Actes',
      reference: 'Actes 9:5',
      keyAction: 'a été transformé par une lumière sur le chemin de Damas',
      location: 'Damas',
      quote: 'Qui es-tu, Seigneur ?',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Moyen',
      character: 'Étienne',
      roleOrTitle: 'le premier martyr chrétien',
      fatherOrOrigin: 'un des sept diacres de Jérusalem',
      book: 'Actes',
      reference: 'Actes 7:59',
      keyAction: 'a prié pour ses bourreaux avant d’être lapidé',
      location: 'Jérusalem',
      quote: 'Seigneur Jésus, reçois mon esprit !',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Moyen',
      character: 'Philippe',
      roleOrTitle: 'le diacre qui a évangélisé l’eunuque éthiopien',
      fatherOrOrigin: 'un des sept diacres',
      book: 'Actes',
      reference: 'Actes 8:30',
      keyAction: 'a expliqué le livre d’Ésaïe sur la route de Jérusalem à Gaza',
      location: 'la route de Gaza',
      quote: 'Comprends-tu ce que tu lis ?',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Difficile',
      character: 'Barnabas',
      hasDirectSpeech: false,
      roleOrTitle: 'le « fils d’exhortation »',
      fatherOrOrigin: 'Chypre (tribu de Lévi)',
      book: 'Actes',
      reference: 'Actes 4:37',
      keyAction: 'a accompagné Paul lors de son premier voyage missionnaire',
      location: 'Antioche',
      quote: 'Vendant un champ qu’il possédait, il apporta l’argent aux apôtres.',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Moyen',
      character: 'Corneille',
      roleOrTitle: 'le centenier romain baptisé à Césarée',
      fatherOrOrigin: 'centenier de la cohorte dite Italienne',
      book: 'Actes',
      reference: 'Actes 10:33',
      keyAction: 'a envoyé chercher Pierre à Joppé après la vision d’un ange',
      location: 'Césarée',
      quote: 'Maintenant donc nous sommes tous devant Dieu, pour entendre tout ce que le Seigneur t’a ordonné.',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Difficile',
      character: 'Lydie',
      roleOrTitle: 'la marchande de pourpre première convertie d’Europe',
      fatherOrOrigin: 'originaire de la ville de Thyatire',
      book: 'Actes',
      reference: 'Actes 16:15',
      keyAction: 'a ouvert sa maison à Paul et Silas après son baptême à Philippes',
      location: 'Philippes',
      quote: 'Si vous me jugez fidèle au Seigneur, entrez dans ma maison, et demeurez-y.',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Moyen',
      character: 'Timothée',
      hasDirectSpeech: false,
      roleOrTitle: 'le jeune disciple et collaborateur fidèle de Paul',
      fatherOrOrigin: 'fils d’Eunice (petit-fils de Loïs)',
      book: '1 Timothée',
      reference: '1 Timothée 4:12',
      keyAction: 'a été exhorté par Paul à être un modèle pour les fidèles malgré sa jeunesse',
      location: 'Lystre puis Éphèse',
      quote: 'Que personne ne méprise ta jeunesse ; mais sois un modèle pour les fidèles.',
    ),
    BibleFact(
      theme: 'Actes et Épîtres',
      difficulty: 'Difficile',
      character: 'Apollos',
      hasDirectSpeech: false,
      roleOrTitle: 'l’orateur éloquent instruit par Aquilas et Priscille',
      fatherOrOrigin: 'originaire d’Alexandrie',
      book: 'Actes',
      reference: 'Actes 18:24',
      keyAction: 'a arrosé l’œuvre plantée par Paul à Corinthe grâce à sa maîtrise des Écritures',
      location: 'Éphèse et Corinthe',
      quote: 'J’ai planté, Apollos a arrosé, mais Dieu a fait croître.',
    ),
  ];

  /// Faits en anglais (King James) : mêmes 50 personnages, mêmes références
  /// chapitre:verset, citations King James vérifiées. La langue suit celle
  /// de l'application, jamais mélangée au français Louis Segond.
  static const List<BibleFact> _factsEn = [
    // --- PENTATEUCH ---
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Easy',
      character: 'Adam',
      roleOrTitle: 'the first man created by God',
      fatherOrOrigin: 'formed from the dust of the ground',
      book: 'Genesis',
      reference: 'Genesis 2:23',
      keyAction: 'gave a name to all the animals in the Garden of Eden',
      location: 'the Garden of Eden',
      quote: 'This is now bone of my bones, and flesh of my flesh.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Easy',
      character: 'Noah',
      roleOrTitle: 'the builder of the ark',
      fatherOrOrigin: 'Lamech',
      book: 'Genesis',
      reference: 'Genesis 9:25',
      keyAction: 'built an ark of gopher wood to survive the flood',
      location: 'Mount Ararat',
      quote: 'Cursed be Canaan!',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Easy',
      character: 'Abraham',
      roleOrTitle: 'the father of believers',
      fatherOrOrigin: 'Terah (from Ur of the Chaldees)',
      book: 'Genesis',
      reference: 'Genesis 22:8',
      keyAction: 'left his homeland at God’s command toward Canaan',
      location: 'Canaan',
      quote: 'God will provide himself a lamb for a burnt offering.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Medium',
      character: 'Isaac',
      roleOrTitle: 'the son of the promise born to Sarah',
      fatherOrOrigin: 'Abraham and Sarah',
      book: 'Genesis',
      reference: 'Genesis 22:7',
      keyAction: 'was bound on the altar on Mount Moriah before a ram was substituted',
      location: 'the land of Moriah',
      quote: 'Behold the fire and the wood: but where is the lamb for a burnt offering?',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Medium',
      character: 'Jacob',
      roleOrTitle: 'the patriarch renamed Israel',
      fatherOrOrigin: 'Isaac and Rebekah',
      book: 'Genesis',
      reference: 'Genesis 32:26',
      keyAction: 'wrestled with an angel until daybreak',
      location: 'Peniel',
      quote: 'I will not let thee go, except thou bless me.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Easy',
      character: 'Joseph',
      roleOrTitle: 'Jacob’s favourite son who became governor of Egypt',
      fatherOrOrigin: 'Jacob and Rachel',
      book: 'Genesis',
      reference: 'Genesis 41:16',
      keyAction: 'interpreted the dreams of the seven fat cows and seven lean cows',
      location: 'Egypt',
      quote: 'It is not in me: God shall give Pharaoh an answer of peace.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Easy',
      character: 'Moses',
      roleOrTitle: 'the liberator of Israel',
      fatherOrOrigin: 'Amram and Jochebed (tribe of Levi)',
      book: 'Exodus',
      reference: 'Exodus 14:13',
      keyAction: 'opened the Red Sea by the power of God',
      location: 'Mount Sinai',
      quote: 'Fear ye not, stand still, and see the salvation of the LORD, which he will shew to you to day.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Medium',
      character: 'Aaron',
      roleOrTitle: 'the first high priest of Israel',
      fatherOrOrigin: 'Amram and Jochebed (elder brother of Moses)',
      book: 'Exodus',
      reference: 'Numbers 6:24',
      keyAction: 'served as spokesman for Moses before Pharaoh',
      location: 'the wilderness of Sinai',
      quote: 'The LORD bless thee, and keep thee:',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Hard',
      character: 'Caleb',
      roleOrTitle: 'the faithful spy who conquered Hebron',
      fatherOrOrigin: 'Jephunneh (tribe of Judah)',
      book: 'Numbers',
      reference: 'Numbers 13:30',
      keyAction: 'encouraged Israel to enter Canaan despite the giants',
      location: 'Hebron',
      quote: 'Let us go up at once, and possess it; for we are well able to overcome it.',
    ),
    BibleFact(
      theme: 'Pentateuch',
      difficulty: 'Hard',
      character: 'Balaam',
      roleOrTitle: 'the diviner whose donkey spoke',
      fatherOrOrigin: 'Beor (from Pethor)',
      book: 'Numbers',
      reference: 'Numbers 23:10',
      keyAction: 'blessed Israel three times instead of cursing it for Balak',
      location: 'the plains of Moab',
      quote: 'Let me die the death of the righteous, and let my last end be like his!',
    ),

    // --- HISTORICAL BOOKS ---
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Easy',
      character: 'Joshua',
      roleOrTitle: 'the successor of Moses',
      fatherOrOrigin: 'Nun (tribe of Ephraim)',
      book: 'Joshua',
      reference: 'Joshua 6:16',
      keyAction: 'led Israel when the walls of Jericho fell',
      location: 'Jericho',
      quote: 'Shout; for the LORD hath given you the city.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Medium',
      character: 'Rahab',
      roleOrTitle: 'the woman of Jericho saved by her faith',
      fatherOrOrigin: 'a woman of Jericho',
      book: 'Joshua',
      reference: 'Joshua 2:11',
      keyAction: 'hid the two Israelite spies and hung a scarlet cord',
      location: 'Jericho',
      quote: 'for the LORD your God, he is God in heaven above, and in earth beneath.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Medium',
      character: 'Deborah',
      roleOrTitle: 'the prophetess and judge of Israel',
      fatherOrOrigin: 'wife of Lapidoth',
      book: 'Judges',
      reference: 'Judges 4:14',
      keyAction: 'went with Barak to defeat Sisera’s army',
      location: 'Mount Tabor',
      quote: 'Up; for this is the day in which the LORD hath delivered Sisera into thine hand.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Hard',
      character: 'Gideon',
      roleOrTitle: 'the judge who defeated Midian with 300 men',
      fatherOrOrigin: 'Joash (tribe of Manasseh)',
      book: 'Judges',
      reference: 'Judges 6:15',
      keyAction: 'routed the Midianite army with trumpets and pitchers',
      location: 'the spring of Harod',
      quote: 'Oh my Lord, wherewith shall I save Israel?',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Easy',
      character: 'Samson',
      roleOrTitle: 'the Nazirite judge gifted with supernatural strength',
      fatherOrOrigin: 'Manoah (tribe of Dan)',
      book: 'Judges',
      reference: 'Judges 16:30',
      keyAction: 'pulled down the two pillars of Dagon’s temple in Gaza',
      location: 'Gaza',
      quote: 'Let me die with the Philistines.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Easy',
      character: 'Ruth',
      roleOrTitle: 'the Moabite ancestor of King David',
      fatherOrOrigin: 'Moab (daughter-in-law of Naomi)',
      book: 'Ruth',
      reference: 'Ruth 1:16',
      keyAction: 'gleaned ears of grain in the field of Boaz in Bethlehem',
      location: 'Bethlehem',
      quote: 'thy people shall be my people, and thy God my God:',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Medium',
      character: 'Samuel',
      roleOrTitle: 'the last judge and prophet who anointed Saul and David',
      fatherOrOrigin: 'Elkanah and Hannah',
      book: '1 Samuel',
      reference: '1 Samuel 3:10',
      keyAction: 'heard God’s voice calling him at night in the sanctuary of Shiloh',
      location: 'Shiloh',
      quote: 'Speak; for thy servant heareth.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Medium',
      character: 'Saul',
      roleOrTitle: 'the first king of Israel',
      fatherOrOrigin: 'Kish (tribe of Benjamin)',
      book: '1 Samuel',
      reference: '1 Samuel 15:20',
      keyAction: 'was anointed king by Samuel while looking for his father’s donkeys',
      location: 'Gibeah',
      quote: 'I have obeyed the voice of the LORD',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Easy',
      character: 'David',
      roleOrTitle: 'the second king of Israel',
      fatherOrOrigin: 'Jesse of Bethlehem',
      book: '1 Samuel',
      reference: '1 Samuel 17:45',
      keyAction: 'defeated the giant Goliath with a sling and a stone',
      location: 'the valley of Elah',
      quote: 'I come to thee in the name of the LORD of hosts',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Easy',
      character: 'Solomon',
      roleOrTitle: 'the king famous for his wisdom',
      fatherOrOrigin: 'David and Bathsheba',
      book: '1 Kings',
      reference: '1 Kings 3:9',
      keyAction: 'asked God for an understanding heart to govern his people',
      location: 'Jerusalem',
      quote: 'Give therefore thy servant an understanding heart to judge thy people',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Medium',
      character: 'Esther',
      roleOrTitle: 'the Jewish queen of Persia who saved her people',
      fatherOrOrigin: 'Abihail (raised by Mordecai)',
      book: 'Esther',
      reference: 'Esther 4:16',
      keyAction: 'went before King Ahasuerus without being summoned',
      location: 'Susa',
      quote: 'and if I perish, I perish.',
    ),
    BibleFact(
      theme: 'Historical Books',
      difficulty: 'Hard',
      character: 'Nehemiah',
      roleOrTitle: 'the cupbearer who rebuilt the walls of Jerusalem',
      fatherOrOrigin: 'Hachaliah',
      book: 'Nehemiah',
      reference: 'Nehemiah 2:17',
      keyAction: 'restored the walls of Jerusalem in 52 days',
      location: 'Jerusalem',
      quote: 'Come, and let us build up the wall of Jerusalem, that we be no more a reproach.',
    ),

    // --- WISDOM AND POETRY ---
    BibleFact(
      theme: 'Wisdom and Poetry',
      difficulty: 'Easy',
      character: 'Job',
      roleOrTitle: 'the upright man tested in his possessions and his health',
      fatherOrOrigin: 'from the land of Uz',
      book: 'Job',
      reference: 'Job 1:21',
      keyAction: 'kept his faith despite losing his children and his riches',
      location: 'the land of Uz',
      quote: 'The LORD gave, and the LORD hath taken away; blessed be the name of the LORD.',
    ),
    BibleFact(
      theme: 'Wisdom and Poetry',
      difficulty: 'Medium',
      character: 'Asaph',
      roleOrTitle: 'the chief musician and author of twelve psalms',
      fatherOrOrigin: 'Berechiah (tribe of Levi)',
      book: 'Psalms',
      reference: 'Psalms 73:25',
      keyAction: 'led the musical praise before the ark of the LORD',
      location: 'Jerusalem',
      quote: 'Whom have I in heaven but thee? and there is none upon earth that I desire beside thee.',
    ),
    BibleFact(
      theme: 'Wisdom and Poetry',
      difficulty: 'Hard',
      character: 'Agur',
      roleOrTitle: 'the wise author of chapter 30 of Proverbs',
      fatherOrOrigin: 'Jakeh',
      book: 'Proverbs',
      reference: 'Proverbs 30:8',
      keyAction: 'asked God to give him neither poverty nor riches',
      location: 'Massa',
      quote: 'give me neither poverty nor riches; feed me with food convenient for me:',
    ),

    // --- PROPHETS ---
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Medium',
      character: 'Elijah',
      roleOrTitle: 'the prophet taken up to heaven in a chariot of fire',
      fatherOrOrigin: 'Tishbe in Gilead',
      book: '1 Kings',
      reference: '1 Kings 18:21',
      keyAction: 'challenged the prophets of Baal on Mount Carmel',
      location: 'Mount Carmel',
      quote: 'How long halt ye between two opinions?',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Medium',
      character: 'Elisha',
      roleOrTitle: 'the prophet who received a double portion of Elijah’s spirit',
      fatherOrOrigin: 'Shaphat (from Abel-meholah)',
      book: '2 Kings',
      reference: '2 Kings 5:10',
      keyAction: 'told the Syrian general Naaman to wash seven times in the Jordan',
      location: 'the river Jordan',
      quote: 'Go and wash in Jordan seven times, and thy flesh shall come again to thee, and thou shalt be clean.',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Medium',
      character: 'Isaiah',
      roleOrTitle: 'the prophet of the vision of the throne and the suffering Servant',
      fatherOrOrigin: 'Amoz',
      book: 'Isaiah',
      reference: 'Isaiah 6:8',
      keyAction: 'had his lips cleansed by a burning coal held by a seraph',
      location: 'the Temple in Jerusalem',
      quote: 'Here am I; send me.',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Medium',
      character: 'Jeremiah',
      roleOrTitle: 'the prophet called from his mother’s womb before the fall of Jerusalem',
      fatherOrOrigin: 'Hilkiah (priest of Anathoth)',
      book: 'Jeremiah',
      reference: 'Jeremiah 29:11',
      keyAction: 'announced the seventy years of captivity in Babylon',
      location: 'Anathoth and Jerusalem',
      quote: 'For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Hard',
      character: 'Ezekiel',
      roleOrTitle: 'the prophet of the vision of the dry bones',
      fatherOrOrigin: 'Buzi (a priest in exile)',
      book: 'Ezekiel',
      reference: 'Ezekiel 37:4',
      keyAction: 'prophesied over a valley full of dry bones that came back to life',
      location: 'by the river Chebar',
      quote: 'O ye dry bones, hear the word of the LORD.',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Easy',
      character: 'Daniel',
      roleOrTitle: 'the prophet spared in the lions’ den',
      fatherOrOrigin: 'the tribe of Judah (exiled to Babylon)',
      book: 'Daniel',
      reference: 'Daniel 6:22',
      keyAction: 'interpreted the dreams of King Nebuchadnezzar',
      location: 'Babylon',
      quote: 'My God hath sent his angel, and hath shut the lions’ mouths, that they have not hurt me:',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Easy',
      character: 'Jonah',
      roleOrTitle: 'the prophet swallowed by a great fish',
      fatherOrOrigin: 'Amittai (from Gath-hepher)',
      book: 'Jonah',
      reference: 'Jonah 3:4',
      keyAction: 'preached repentance to the people of Nineveh',
      location: 'Nineveh',
      quote: 'Yet forty days, and Nineveh shall be overthrown.',
    ),
    BibleFact(
      theme: 'Prophets',
      difficulty: 'Hard',
      character: 'Amos',
      roleOrTitle: 'the shepherd and dresser of sycamore trees who became a prophet',
      fatherOrOrigin: 'a shepherd of Tekoa in Judah',
      book: 'Amos',
      reference: 'Amos 5:24',
      keyAction: 'denounced social injustice in the northern kingdom at Bethel',
      location: 'Bethel',
      quote: 'But let judgment run down as waters, and righteousness as a mighty stream.',
    ),

    // --- GOSPELS ---
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Easy',
      character: 'John the Baptist',
      roleOrTitle: 'the forerunner of Jesus',
      fatherOrOrigin: 'Zechariah and Elizabeth',
      book: 'John',
      reference: 'John 1:29',
      keyAction: 'baptized Jesus in the waters of the Jordan',
      location: 'the river Jordan',
      quote: 'Behold the Lamb of God, which taketh away the sin of the world.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Easy',
      character: 'Mary',
      roleOrTitle: 'the mother of Jesus',
      fatherOrOrigin: 'betrothed to Joseph in Nazareth',
      book: 'Luke',
      reference: 'Luke 1:38',
      keyAction: 'received the visit of the angel Gabriel announcing the birth of the Messiah',
      location: 'Nazareth',
      quote: 'Behold the handmaid of the Lord; be it unto me according to thy word.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Easy',
      character: 'Peter',
      roleOrTitle: 'the fisherman apostle named Cephas',
      fatherOrOrigin: 'Jonah (from Bethsaida)',
      book: 'Matthew',
      reference: 'Matthew 16:16',
      keyAction: 'confessed that Jesus is the Christ, the Son of the living God',
      location: 'the Sea of Galilee',
      quote: 'Thou art the Christ, the Son of the living God.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Easy',
      character: 'Zacchaeus',
      roleOrTitle: 'the chief tax collector who climbed a sycamore tree',
      fatherOrOrigin: 'a man of Jericho',
      book: 'Luke',
      reference: 'Luke 19:8',
      keyAction: 'promised to give back fourfold to those he had wronged',
      location: 'Jericho',
      quote: 'Behold, Lord, the half of my goods I give to the poor;',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Medium',
      character: 'Lazarus',
      hasDirectSpeech: false,
      roleOrTitle: 'the friend of Jesus raised after four days in the tomb',
      fatherOrOrigin: 'brother of Martha and Mary of Bethany',
      book: 'John',
      reference: 'John 11:43',
      keyAction: 'came out of the tomb with his hands and feet bound in graveclothes',
      location: 'Bethany',
      quote: 'Lazarus, come forth.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Medium',
      character: 'Nicodemus',
      roleOrTitle: 'the Pharisee who came to see Jesus by night',
      fatherOrOrigin: 'a member of the Sanhedrin',
      book: 'John',
      reference: 'John 3:4',
      keyAction: 'heard Jesus’ teaching on the new birth',
      location: 'Jerusalem',
      quote: 'How can a man be born when he is old?',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Medium',
      character: 'Thomas',
      roleOrTitle: 'the apostle surnamed Didymus',
      fatherOrOrigin: 'one of the twelve apostles',
      book: 'John',
      reference: 'John 20:28',
      keyAction: 'confessed his faith after seeing the nail marks of the risen Jesus',
      location: 'Jerusalem',
      quote: 'My Lord and my God.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Medium',
      character: 'Matthew',
      hasDirectSpeech: false,
      roleOrTitle: 'the tax collector who became an apostle and evangelist',
      fatherOrOrigin: 'Alphaeus (also called Levi)',
      book: 'Matthew',
      reference: 'Matthew 9:9',
      keyAction: 'left his tax booth in Capernaum to follow Jesus',
      location: 'Capernaum',
      quote: 'Follow me. And he arose, and followed him.',
    ),
    BibleFact(
      theme: 'Gospels',
      difficulty: 'Hard',
      character: 'Simon of Cyrene',
      hasDirectSpeech: false,
      roleOrTitle: 'the man made to carry the cross of Jesus',
      fatherOrOrigin: 'father of Alexander and Rufus',
      book: 'Mark',
      reference: 'Mark 15:21',
      keyAction: 'carried the cross behind Jesus to Golgotha',
      location: 'Golgotha',
      quote: 'And they compel one Simon a Cyrenian, who passed by, coming out of the country, to bear his cross.',
    ),

    // --- ACTS AND EPISTLES ---
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Easy',
      character: 'Paul',
      roleOrTitle: 'the apostle to the nations',
      fatherOrOrigin: 'Tarsus in Cilicia (tribe of Benjamin)',
      book: 'Acts',
      reference: 'Acts 9:5',
      keyAction: 'was transformed by a light on the road to Damascus',
      location: 'Damascus',
      quote: 'Who art thou, Lord?',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Medium',
      character: 'Stephen',
      roleOrTitle: 'the first Christian martyr',
      fatherOrOrigin: 'one of the seven deacons of Jerusalem',
      book: 'Acts',
      reference: 'Acts 7:59',
      keyAction: 'prayed for his executioners before being stoned',
      location: 'Jerusalem',
      quote: 'Lord Jesus, receive my spirit.',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Medium',
      character: 'Philip',
      roleOrTitle: 'the deacon who evangelized the Ethiopian eunuch',
      fatherOrOrigin: 'one of the seven deacons',
      book: 'Acts',
      reference: 'Acts 8:30',
      keyAction: 'explained the book of Isaiah on the road from Jerusalem to Gaza',
      location: 'the road to Gaza',
      quote: 'Understandest thou what thou readest?',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Hard',
      character: 'Barnabas',
      hasDirectSpeech: false,
      roleOrTitle: 'the ‘son of encouragement’',
      fatherOrOrigin: 'Cyprus (tribe of Levi)',
      book: 'Acts',
      reference: 'Acts 4:37',
      keyAction: 'went with Paul on his first missionary journey',
      location: 'Antioch',
      quote: 'Having land, sold it, and brought the money, and laid it at the apostles’ feet.',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Medium',
      character: 'Cornelius',
      roleOrTitle: 'the Roman centurion baptized at Caesarea',
      fatherOrOrigin: 'a centurion of the cohort called the Italian',
      book: 'Acts',
      reference: 'Acts 10:33',
      keyAction: 'sent for Peter in Joppa after an angel’s vision',
      location: 'Caesarea',
      quote: 'Now therefore are we all here present before God, to hear all things that are commanded thee of God.',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Hard',
      character: 'Lydia',
      roleOrTitle: 'the seller of purple and first convert in Europe',
      fatherOrOrigin: 'from the city of Thyatira',
      book: 'Acts',
      reference: 'Acts 16:15',
      keyAction: 'opened her house to Paul and Silas after her baptism in Philippi',
      location: 'Philippi',
      quote: 'If ye have judged me to be faithful to the Lord, come into my house, and abide there.',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Medium',
      character: 'Timothy',
      hasDirectSpeech: false,
      roleOrTitle: 'the young disciple and faithful co-worker of Paul',
      fatherOrOrigin: 'son of Eunice (grandson of Lois)',
      book: '1 Timothy',
      reference: '1 Timothy 4:12',
      keyAction: 'was urged by Paul to be an example to the believers despite his youth',
      location: 'Lystra then Ephesus',
      quote: 'Let no man despise thy youth; but be thou an example of the believers, in word, in conversation, in charity, in spirit, in faith, in purity.',
    ),
    BibleFact(
      theme: 'Acts and Epistles',
      difficulty: 'Hard',
      character: 'Apollos',
      hasDirectSpeech: false,
      roleOrTitle: 'the eloquent speaker taught by Aquila and Priscilla',
      fatherOrOrigin: 'from Alexandria',
      book: 'Acts',
      reference: 'Acts 18:24',
      keyAction: 'watered the work planted by Paul in Corinth through his mastery of the Scriptures',
      location: 'Ephesus and Corinth',
      quote: 'I have planted, Apollos watered; but God gave the increase.',
    ),
  ];

  static const List<int> _templateTypes = [0, 1, 2, 3, 4, 5, 6, 7];

  /// Génère une question déterministe à partir d'un index.
  /// Chaque index choisit un fait (50) et un modèle (8), soit environ 400 questions
  /// distinctes par langue ; les distracteurs et leur ordre varient selon l'index.
  /// Les faits et les modèles suivent la langue courante (isEn).
  static BibleQuizQuestion generateBySeed(int seed) {
    final rng = Random(seed);

    final facts = isEn ? _factsEn : _facts;
    final factIndex = seed % facts.length;
    final fact = facts[factIndex];
    final templateType = (seed ~/ facts.length) % _templateTypes.length;

    // Modèle 2 (attribution d'une citation) : seuls les faits dont le
    // personnage a une parole directe dans la Bible y participent.
    // Les autres retombent sur le modèle 0 (rôle), valable pour tous.
    final template =
        templateType == 2 && !fact.hasDirectSpeech ? 0 : templateType;

    // Filtrage pour éviter des distracteurs identiques à la bonne réponse
    final candidates = List<BibleFact>.from(facts)..removeAt(factIndex);
    candidates.shuffle(rng);

    late String questionText;
    late String correctAnswer;
    late List<String> wrongAnswers;
    late String explanation;

    switch (template) {
      case 0:
        questionText = isEn
            ? 'Who is known in the Bible as ${fact.roleOrTitle}?'
            : 'Qui est connu dans la Bible comme ${fact.roleOrTitle} ?';
        correctAnswer = fact.character;
        wrongAnswers = candidates
            .map((d) => d.character)
            .where((v) => v != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? '${fact.character} is known as ${fact.roleOrTitle} (${fact.reference}).'
            : '${fact.character} est désigné comme ${fact.roleOrTitle} (${fact.reference}).';
        break;
      case 1:
        questionText = isEn
            ? 'Which Bible character ${fact.keyAction}?'
            : 'Quel personnage biblique ${fact.keyAction} ?';
        correctAnswer = fact.character;
        wrongAnswers = candidates
            .map((d) => d.character)
            .where((v) => v != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'It is ${fact.character} who ${fact.keyAction}, as related in ${fact.reference}.'
            : 'C’est ${fact.character} qui ${fact.keyAction}, comme relaté dans ${fact.reference}.';
        break;
      case 2:
        questionText = isEn
            ? 'To whom are these words attributed: "${fact.quote}"?'
            : 'À qui attribue-t-on ces paroles : « ${fact.quote} » ?';
        correctAnswer = fact.character;
        wrongAnswers = candidates
            .map((d) => d.character)
            .where((v) => v != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'This quotation comes from ${fact.character} in ${fact.reference}.'
            : 'Cette citation provient de ${fact.character} dans ${fact.reference}.';
        break;
      case 3:
        questionText = isEn
            ? 'In which Bible book do we read the episode where ${fact.character} ${fact.keyAction}?'
            : 'Dans quel livre biblique lit-on l’épisode où ${fact.character} ${fact.keyAction} ?';
        correctAnswer = fact.book;
        wrongAnswers = candidates
            .map((d) => d.book)
            .where((b) => b != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'This event is reported in the book of ${fact.book} (${fact.reference}).'
            : 'Cet événement est rapporté dans le livre de ${fact.book} (${fact.reference}).';
        break;
      case 4:
        questionText = isEn
            ? 'Which place is directly associated with ${fact.character} (${fact.reference})?'
            : 'Quel lieu est directement associé à ${fact.character} (${fact.reference}) ?';
        correctAnswer = fact.location;
        wrongAnswers = candidates
            .map((d) => d.location)
            .where((l) => l != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'That is where the episode about ${fact.character} happened: ${fact.location} (${fact.reference}).'
            : 'L’épisode concernant ${fact.character} se situe à ${fact.location} (${fact.reference}).';
        break;
      case 5:
        questionText = isEn
            ? 'What is the origin or parentage of ${fact.character}?'
            : 'Quelle est l’origine ou la filiation de ${fact.character} ?';
        correctAnswer = fact.fatherOrOrigin;
        wrongAnswers = candidates
            .map((d) => d.fatherOrOrigin)
            .where((o) => o != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'That is the origin of ${fact.character}: ${fact.fatherOrOrigin} (${fact.reference}).'
            : '${fact.character} est issu de ${fact.fatherOrOrigin} (${fact.reference}).';
        break;
      case 6:
        questionText = isEn
            ? 'Which of these statements about ${fact.character} is correct?'
            : 'Parmi ces affirmations sur ${fact.character}, laquelle est exacte ?';
        correctAnswer =
            isEn ? 'He/She ${fact.keyAction}' : 'Il/Elle ${fact.keyAction}';
        wrongAnswers = candidates
            .map((d) => isEn ? 'He/She ${d.keyAction}' : 'Il/Elle ${d.keyAction}')
            .where((a) => a != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? 'Correct: ${fact.character} ${fact.keyAction} (${fact.reference}).'
            : 'Exact : ${fact.character} ${fact.keyAction} (${fact.reference}).';
        break;
      default:
        questionText = isEn
            ? 'Complete the reference (${fact.reference}): ${fact.character} is...'
            : 'Complétez la référence (${fact.reference}) : ${fact.character} est...';
        correctAnswer = fact.roleOrTitle;
        wrongAnswers = candidates
            .map((d) => d.roleOrTitle)
            .where((r) => r != correctAnswer)
            .toSet()
            .take(3)
            .toList();
        explanation = isEn
            ? '${fact.character} is ${fact.roleOrTitle} (${fact.reference}).'
            : '${fact.character} est ${fact.roleOrTitle} (${fact.reference}).';
        break;
    }

    final allOptions = [correctAnswer, ...wrongAnswers]..shuffle(rng);
    final correctIndex = allOptions.indexOf(correctAnswer);

    return BibleQuizQuestion(
      id: 'BQ-${seed.toString().padLeft(7, '0')}',
      theme: fact.theme,
      difficulty: fact.difficulty,
      question: questionText,
      options: allOptions,
      correctIndex: correctIndex,
      correctAnswer: correctAnswer,
      reference: fact.reference,
      explanation: explanation,
    );
  }

  /// Génère un lot de N questions uniques pour une partie, avec filtres optionnels.
  static List<BibleQuizQuestion> generateBatch({
    required int count,
    String? themeFilter,
    String? difficultyFilter,
    int maxPoolSize = 2000000,
  }) {
    final rng = Random();
    final results = <BibleQuizQuestion>[];
    final usedSeeds = <int>{};
    final usedQuestions = <String>{};

    final activeTheme =
        (themeFilter == null || themeFilter == themes.first)
            ? null
            : themeFilter;
    final activeDifficulty =
        (difficultyFilter == null || difficultyFilter == difficulties.first)
            ? null
            : difficultyFilter;

    int attempts = 0;
    final maxAttempts = count * 150;

    while (results.length < count && attempts < maxAttempts) {
      attempts++;
      final seed = rng.nextInt(maxPoolSize);
      if (usedSeeds.contains(seed)) continue;
      usedSeeds.add(seed);

      final q = generateBySeed(seed);
      if (activeTheme != null && q.theme != activeTheme) continue;
      if (activeDifficulty != null && q.difficulty != activeDifficulty) continue;
      if (usedQuestions.contains(q.question)) continue;

      usedQuestions.add(q.question);
      results.add(q);
    }
    return results;
  }
}
