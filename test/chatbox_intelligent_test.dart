// Tests du chatbox intelligent, options A et B, 3 déc. 2026.
// Les données ci-dessous sont des données de test, jamais
// les vraies données d'Axel. La Bible de test est un extrait
// de trois livres, avec le vrai texte Louis Segond et King
// James pour Jean 3:16 seulement, le reste suit le modèle
// des tests existants.
import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/messagerie.dart';
import 'package:connexion_prophetique/nouveau/modeles_assistant.dart';
import 'package:connexion_prophetique/nouveau/page_accueil.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/service_assistant.dart';

/// Le point vert pulsant et l'indicateur de frappe tournent
/// sans fin, pumpAndSettle ne se termine donc jamais : on
/// pompe par pas fixes.
Future<void> _pomper(WidgetTester tester) async {
  for (var i = 0; i < 20; i++) {
    await tester.pump(const Duration(milliseconds: 100));
  }
}

class _FauxServiceAssistant implements ServiceAssistant {
  @override
  Future<void> envoyerSujetPriere(String sujet) async {}

  @override
  Future<ConversationMessagerie> ouvrirFilAide(
          String messageInitial) async =>
      const ConversationMessagerie(
        id: 'fil-test',
        type: 'aide',
        title: 'Aide : Problème',
        aideStatut: 'ouvert',
        aideMotif: 'probleme',
      );
}

String _bibleTestJson() {
  final livresFr = [
    {
      'name': 'Genèse',
      'chapters': [
        [
          'Au commencement, Dieu créa le ciel et la terre.',
          'Et la terre était informe et vide.',
        ],
      ],
    },
    {
      'name': 'Jean',
      'chapters': [
        ['Au commencement était la Parole.'],
        ['Après cela, il y eut une fête des Juifs.'],
        [
          for (var v = 1; v <= 15; v++) 'Parole de Jean 3:$v.',
          'Car Dieu a tant aimé le monde qu’il a donné son Fils unique, '
              'afin que quiconque croit en lui ne périsse point, mais '
              'qu’il ait la vie éternelle.',
        ],
      ],
    },
    {
      'name': 'Psaumes',
      'chapters': [
        [for (var v = 1; v <= 6; v++) 'Parole de Psaumes 1:$v.'],
      ],
    },
  ];
  final livresEn = [
    {
      'name': 'Genesis',
      'chapters': [
        [
          'In the beginning God created the heaven and the earth.',
          'And the earth was without form, and void.',
        ],
      ],
    },
    {
      'name': 'John',
      'chapters': [
        ['In the beginning was the Word.'],
        ['After this there was a feast of the Jews.'],
        [
          for (var v = 1; v <= 15; v++) 'Word of John 3:$v.',
          'For God so loved the world, that he gave his only begotten '
              'Son, that whosoever believeth in him should not perish, '
              'but have everlasting life.',
        ],
      ],
    },
    {
      'name': 'Psalms',
      'chapters': [
        [for (var v = 1; v <= 6; v++) 'Word of Psalms 1:$v.'],
      ],
    },
  ];
  return jsonEncode({
    'fr': {'books': livresFr},
    'en': {'books': livresEn},
  });
}

/// Bible de test, même modèle que refonte_bible_verset_test :
/// assets/bible.json vient du JSON ci-dessus, le reste des
/// actifs vient du dossier de test, pour ne pas casser les
/// polices des tests d'écran.
Future<void> _installerBibleTest() async {
  TestWidgetsFlutterBinding.ensureInitialized();
  BibleService.instance.resetForTest();
  // rootBundle met en cache le futur de loadString par clé : un
  // futur terminé dans la zone fictive d'un test ne se réveille
  // pas dans celle du test suivant, donc le deuxième test qui
  // charge la même Bible se bloque pour toujours sans jamais
  // rappeler le gestionnaire. On vide ce cache pour recharger
  // à neuf dans ce test.
  rootBundle.evict('assets/bible.json');
  TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      .setMockMessageHandler('flutter/assets', (ByteData? message) async {
    if (message == null) return null;
    final cle = utf8.decode(message.buffer.asUint8List());
    if (cle == 'assets/bible.json') {
      return ByteData.sublistView(utf8.encode(_bibleTestJson()));
    }
    final reel = File('build/unit_test_assets/$cle');
    if (reel.existsSync()) {
      return ByteData.sublistView(reel.readAsBytesSync());
    }
    return null;
  });
  await BibleService.instance.load();
}

const _nomsFr = ['Genèse', 'Jean', 'Psaumes'];
const _nomsEn = ['Genesis', 'John', 'Psalms'];

const _donneesVides = DonneesAssistant();

ActiviteConnue _kairos() => ActiviteConnue(
      titre: 'KAIROS 2027',
      evenementId: 'kairos-2027',
      dateDebut: DateTime(2027, 8, 22),
      dateFin: DateTime(2027, 8, 28),
      lieu: 'Bonoua',
    );

void main() {
  group('Chatbox intelligent : distance et score', () {
    test('distanceEdition : exacte, faute, transposition', () {
      expect(distanceEdition('carte', 'carte'), 0);
      expect(distanceEdition('cotisaton', 'cotisation'), 1);
      expect(distanceEdition('prierre', 'priere'), 1);
      expect(distanceEdition('cart', 'carte'), 1);
      expect(distanceEdition('camp', 'carte'), greaterThan(1));
    });

    test('score : la cotisation gagne sur la carte', () {
      final scores =
          scorerSujetsParTexte('Comment payer ma cotisation ?');
      expect(scores.first.sujet.id, 'cotisations');
      expect(scores.first.score, 4);
      expect(scores[1].sujet.id, 'carte');
    });

    test('score : faute de frappe tolérée', () {
      expect(
        trouverSujetParTexte('J’ai une cotisaton à régler')?.id,
        'cotisations',
      );
      expect(trouverSujetParTexte('Ou est ma cart ?')?.id, 'carte');
    });

    test('score : anglais compris', () {
      expect(
        trouverSujetParTexte('How much is my membership card ?')?.id,
        'carte',
      );
      expect(
        trouverSujetParTexte('How much is my contribution ?')?.id,
        'cotisations',
      );
      expect(trouverSujetParTexte('When is the camp ?')?.id, 'camp');
      expect(trouverSujetParTexte('I want to pray')?.id, 'priere');
    });

    test('score : recherche sans accents, comme avant', () {
      expect(
        trouverSujetParTexte('Je veux faire une priere pour ma soeur')
            ?.id,
        'priere',
      );
      expect(trouverSujetParTexte('Ou est ma carte ?')?.id, 'carte');
      expect(trouverSujetParTexte('Quel temps fait-il ?'), isNull);
    });

    test('score : « don’t » ne répond pas Cotisations', () {
      expect(trouverSujetParTexte('I don’t know')?.id, isNot('cotisations'));
    });
  });

  group('Chatbox intelligent : clarification et suite', () {
    test('clarification : « Je veux payer », carte ou cotisations', () {
      final reponse =
          repondreQuestionLibre('Je veux payer', _donneesVides);
      expect(reponse.clarification.map((s) => s.id),
          containsAll(['carte', 'cotisations']));
      expect(reponse.texte, contains('Tu veux dire'));
    });

    test('clarification : gagnant net, pas de pastilles', () {
      final reponse = repondreQuestionLibre(
          'Comment payer ma cotisation ?', _donneesVides);
      expect(reponse.clarification, isEmpty);
      expect(reponse.sujet?.id, 'cotisations');
    });

    test('suite : « Et combien ? » reprend la cotisation', () {
      final donnees = DonneesAssistant(cotisationChargee: true);
      final sujet = sujetsFrequentsAssistant
          .firstWhere((s) => s.id == 'cotisations');
      final reponse = repondreQuestionLibre(
        'Et combien ?',
        donnees,
        sujetPrecedent: sujet,
      );
      expect(reponse.sujet?.id, 'cotisations');
      expect(reponse.texte, contains('Ta cotisation de'));
      final sansSuite = repondreQuestionLibre('Et combien ?', donnees);
      expect(sansSuite.texte, contains('Je n’ai pas de réponse écrite'));
    });

    test('repli : question sans mot-clé', () {
      final reponse =
          repondreQuestionLibre('Quelle est la météo demain ?', _donneesVides);
      expect(reponse.texte, contains('Je n’ai pas de réponse écrite'));
      expect(reponse.sujet, isNull);
    });
  });

  group('Chatbox intelligent : données réelles', () {
    test('cotisation non réglée : montant et action Régler', () {
      final reponse = repondreQuestionLibre(
        'ai-je payé ma cotisation ?',
        DonneesAssistant(cotisationChargee: true),
      );
      expect(reponse.sujet?.id, 'cotisations');
      expect(reponse.texte, contains('Ta cotisation de'));
      expect(reponse.texte, contains('1 000 FCFA'));
      expect(reponse.action?.type, TypeActionAssistant.payerCotisation);
    });

    test('cotisation réglée : merci, sans bouton', () {
      final reponse = repondreQuestionLibre(
        'ai-je payé ma cotisation ?',
        DonneesAssistant(cotisationChargee: true, cotisationPayee: true),
      );
      expect(reponse.texte, contains('est réglée, merci.'));
      expect(reponse.action, isNull);
    });

    test('cotisation en attente : validation, sans bouton', () {
      final reponse = repondreQuestionLibre(
        'ai-je payé ma cotisation ?',
        DonneesAssistant(
            cotisationChargee: true, cotisationEnAttente: true),
      );
      expect(reponse.texte, contains('en attente de validation'));
      expect(reponse.action, isNull);
    });

    test('cotisation inconnue : réponse générique', () {
      final reponse = repondreQuestionLibre(
          'ai-je payé ma cotisation ?', _donneesVides);
      expect(reponse.texte, contains('scan QR'));
      expect(reponse.action, isNull);
    });

    test('carte validée : confirmée, bouton Voir ma carte', () {
      final reponse = repondreQuestionLibre(
        'où est ma carte ?',
        DonneesAssistant(etatCarte: EtatCarteAssistant.validee),
      );
      expect(reponse.texte, contains('payée et validée'));
      expect(reponse.action?.type, TypeActionAssistant.voirCarte);
    });

    test('carte en attente : validation, sans bouton', () {
      final reponse = repondreQuestionLibre(
        'où est ma carte ?',
        DonneesAssistant(etatCarte: EtatCarteAssistant.enAttente),
      );
      expect(reponse.texte, contains('en attente de validation'));
      expect(reponse.action, isNull);
    });

    test('camp : vraies dates et lieu, bouton Voir', () {
      final reponse = repondreQuestionLibre(
        'c’est quand le camp ?',
        DonneesAssistant(activites: [_kairos()]),
      );
      expect(reponse.sujet?.id, 'camp');
      expect(reponse.texte, contains('22 au 28 août 2027'));
      expect(reponse.texte, contains('Bonoua'));
      expect(reponse.texte, contains('badge'));
      expect(reponse.action?.type, TypeActionAssistant.voirActivite);
      expect(reponse.action?.evenementId, 'kairos-2027');
    });

    test('camp : sans activité, dates à confirmer', () {
      final reponse = repondreQuestionLibre(
          'c’est quand le camp ?', _donneesVides);
      expect(reponse.texte, contains('à confirmer'));
      expect(reponse.action, isNull);
    });

    test('programmes : activités citées avec la source', () {
      final reponse = repondreQuestionLibre(
        'quelles sont les activités à venir ?',
        DonneesAssistant(activites: [
          _kairos(),
          ActiviteConnue(titre: 'Retraite', lieu: 'Abidjan'),
        ]),
      );
      expect(reponse.texte, contains('D’après tes Activités à venir'));
      expect(reponse.texte, contains('KAIROS 2027'));
      expect(reponse.texte, contains('Retraite'));
      expect(reponse.action, isNull);
    });

    test('programmes : sans activité, réponse générique', () {
      final reponse = repondreQuestionLibre(
          'quelles sont les activités à venir ?', _donneesVides);
      expect(reponse.texte, contains('Activités à venir'));
    });

    test('actualités : toutes, puis filtrées par mot', () {
      const titres = [
        'Camp KAIROS : les inscriptions ouvrent',
        'Méditation de la semaine',
      ];
      final toutes = repondreQuestionLibre(
        'les actualités',
        DonneesAssistant(actualites: titres),
      );
      expect(toutes.texte, contains('D’après les actualités'));
      expect(toutes.texte, contains('Camp KAIROS'));
      expect(toutes.texte, contains('Méditation de la semaine'));
      final filtrees = repondreQuestionLibre(
        'les actualités sur le camp',
        DonneesAssistant(actualites: titres),
      );
      expect(filtrees.texte, contains('Camp KAIROS'));
      expect(filtrees.texte, isNot(contains('Méditation')));
    });

    test('actualités : sans titre, repli honnête', () {
      final reponse = repondreQuestionLibre(
          'les actualités', _donneesVides);
      expect(reponse.texte, contains('Je n’ai pas de réponse écrite'));
    });
  });

  group('Chatbox intelligent : référence de verset', () {
    test('Jean 3, 16 en français', () {
      final ref = analyserReferenceVerset('Jean 3, 16', _nomsFr);
      expect(ref?.livre, 1);
      expect(ref?.chapitre, 3);
      expect(ref?.verset, 16);
      expect(ref?.langue, 'fr');
    });

    test('John 3:16 en anglais', () {
      final ref = analyserReferenceVerset('John 3:16', _nomsEn, langue: 'en');
      expect(ref?.livre, 1);
      expect(ref?.chapitre, 3);
      expect(ref?.verset, 16);
      expect(ref?.langue, 'en');
    });

    test('1 Jean 5, 11 : le livre le plus long gagne', () {
      final noms = ['Genèse', 'Jean', '1 Jean', 'Psaumes'];
      final ref = analyserReferenceVerset('1 Jean 5, 11', noms);
      expect(ref?.livre, 2);
      expect(ref?.nomLivre, '1 Jean');
      expect(ref?.chapitre, 5);
      expect(ref?.verset, 11);
    });

    test('Psaume 23 : chapitre seul, verset à demander', () {
      final ref = analyserReferenceVerset('Psaume 23', _nomsFr);
      expect(ref?.livre, 2);
      expect(ref?.chapitre, 23);
      expect(ref?.verset, isNull);
      final reponse = repondreQuestionLibre(
        'Psaume 23',
        _donneesVides,
        nomsLivresParLangue: {'fr': _nomsFr},
      );
      expect(reponse.versetEnAttente?.chapitre, 23);
      expect(reponse.texte, contains('Quel verset de'));
    });

    test('pas de référence sans livre ni chapitre', () {
      expect(analyserReferenceVerset('Bonjour', _nomsFr), isNull);
      expect(analyserReferenceVerset('Jean', _nomsFr), isNull);
      expect(analyserReferenceVerset('Corinthiens 13, 4', _nomsFr), isNull);
    });
  });

  group('Chatbox intelligent : feuille', () {
    Future<void> ouvrirFeuille(
      WidgetTester tester, {
      bool cotisationChargee = false,
      bool cotisationPayee = false,
      bool cotisationEnAttente = false,
      List<ActiviteAVenir> activites = const [],
      EtatCarteAssistant etatCarte = EtatCarteAssistant.inconnu,
      List<String> actualites = const [],
      VoidCallback? onPayerCotisation,
      ValueChanged<ActiviteAVenir>? onVoirActivite,
      VoidCallback? onVoirCarte,
    }) async {
      SharedPreferences.setMockInitialValues({});
      tester.view.physicalSize = const Size(800, 1000);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: FeuilleAssistant(
              service: _FauxServiceAssistant(),
              monMembreId: 'moi',
              role: 'membre',
              delaiReponse: Duration.zero,
              cotisationChargee: cotisationChargee,
              cotisationPayee: cotisationPayee,
              cotisationEnAttente: cotisationEnAttente,
              activites: activites,
              onPayerCotisation: onPayerCotisation,
              onVoirActivite: onVoirActivite,
              etatCarte: etatCarte,
              actualites: actualites,
              onVoirCarte: onVoirCarte,
            ),
          ),
        ),
      );
      await _pomper(tester);
    }

    Future<void> envoyer(WidgetTester tester, String texte) async {
      await tester.enterText(find.byType(TextField), texte);
      await tester.tap(find.byKey(const ValueKey('boutonEnvoyerAssistant')));
      await _pomper(tester);
    }

    testWidgets('feuille : « Je veux payer », pastilles puis réponse',
        (tester) async {
      await ouvrirFeuille(tester);
      await envoyer(tester, 'Je veux payer');
      expect(find.textContaining('Tu veux dire'), findsOneWidget);
      expect(find.byKey(const ValueKey('clarification-carte')),
          findsOneWidget);
      expect(find.byKey(const ValueKey('clarification-cotisations')),
          findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('clarification-cotisations')));
      await _pomper(tester);
      expect(find.textContaining('1 000 FCFA'), findsWidgets);
      expect(find.textContaining('scan QR'), findsOneWidget);
      expect(find.byKey(const ValueKey('clarification-carte')), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : cotisation, bouton Régler puis disparition',
        (tester) async {
      var paiements = 0;
      await ouvrirFeuille(
        tester,
        cotisationChargee: true,
        onPayerCotisation: () => paiements++,
      );
      await envoyer(tester, 'ai-je payé ma cotisation ?');
      expect(find.textContaining('Ta cotisation de'), findsOneWidget);
      expect(find.byKey(const ValueKey('actionAssistant-payerCotisation')),
          findsOneWidget);
      await tester.tap(
          find.byKey(const ValueKey('actionAssistant-payerCotisation')));
      await tester.pump();
      expect(paiements, 1);
      expect(find.byKey(const ValueKey('actionAssistant-payerCotisation')),
          findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : carte validée, bouton Voir ma carte',
        (tester) async {
      var vues = 0;
      await ouvrirFeuille(
        tester,
        etatCarte: EtatCarteAssistant.validee,
        onVoirCarte: () => vues++,
      );
      await envoyer(tester, 'où est ma carte ?');
      expect(find.textContaining('payée et validée'), findsOneWidget);
      expect(find.byKey(const ValueKey('actionAssistant-voirCarte')),
          findsOneWidget);
      await tester.tap(find.byKey(const ValueKey('actionAssistant-voirCarte')));
      await tester.pump();
      expect(vues, 1);
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : camp, vraies dates dans la réponse',
        (tester) async {
      await ouvrirFeuille(
        tester,
        cotisationChargee: true,
        cotisationPayee: true,
        activites: [
          ActiviteAVenir(
            titre: 'KAIROS 2027',
            evenementId: 'kairos-2027',
            dateDebut: DateTime(2027, 8, 22),
            dateFin: DateTime(2027, 8, 28),
            lieu: 'Bonoua',
          ),
        ],
        onVoirActivite: (_) {},
      );
      await envoyer(tester, 'c’est quand le camp ?');
      expect(
        find.textContaining('Ton badge est créé automatiquement'),
        findsOneWidget,
      );
      expect(find.byKey(const ValueKey('actionAssistant-voirActivite')),
          findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : verset exact, puis référence introuvable',
        (tester) async {
      await _installerBibleTest();
      await ouvrirFeuille(tester);
      await envoyer(tester, 'Jean 3, 16');
      expect(find.textContaining('tant aimé'), findsOneWidget);
      expect(find.textContaining('(Jean 3:16)'), findsOneWidget);
      await envoyer(tester, 'Jean 99, 99');
      expect(
        find.textContaining('Je n’ai pas trouvé cette référence'),
        findsOneWidget,
      );
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : verset anglais, King James',
        (tester) async {
      await _installerBibleTest();
      await ouvrirFeuille(tester);
      await envoyer(tester, 'John 3:16');
      expect(find.textContaining('For God so loved the world'),
          findsOneWidget);
      expect(find.textContaining('(John 3:16)'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('feuille : chapitre seul, puis numéro du verset',
        (tester) async {
      await _installerBibleTest();
      await ouvrirFeuille(tester);
      await envoyer(tester, 'Jean 3');
      expect(find.textContaining('Quel verset de Jean 3'), findsOneWidget);
      await envoyer(tester, '16');
      expect(find.textContaining('tant aimé'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  });
}
