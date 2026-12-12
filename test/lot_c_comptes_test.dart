// Lot C comptes, 12 déc. 2026 : connexion et inscription
// allégées, un seul champ d'identification, +225 d'abord,
// +1 en choix, lettre bascule en e-mail, champ vidé
// l'indicatif revient, visiteur ou membre discret, nom,
// pays, mot de passe, e-mail obligatoire expliqué en mode
// numéro. Fusion de comptes depuis les Paramètres, code,
// comparaison, confirmation. Clair et sombre à 320 px,
// français et anglais. Aucun réseau réel.
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/i18n.dart';
import 'package:connexion_prophetique/indicatif_pays.dart';
import 'package:connexion_prophetique/main.dart';
import 'package:connexion_prophetique/nouveau/page_fusion_comptes.dart';
import 'package:connexion_prophetique/nouveau/page_parametres.dart';
import 'package:connexion_prophetique/nouveau/reglage_theme.dart';

class _FauxServiceFusion implements ServiceFusionComptes {
  String? telephoneDemande;
  String? codeVerifie;
  String? jetonConfirme;
  String? motDePasseConfirme;

  @override
  Future<Map<String, dynamic>> demander(String telephone) async {
    telephoneDemande = telephone;
    return {'ok': true, 'demande_id': 'demande-1', 'expire_minutes': 10};
  }

  @override
  Future<Map<String, dynamic>> verifier(String demandeId, String code) async {
    codeVerifie = code;
    if (code != '123456') {
      throw ApiException('Code invalide ou expiré.', status: 400);
    }
    return {
      'ok': true,
      'jeton_confirmation': 'a' * 64,
      'ancien': {
        'nom': 'JEAN TESTEUR',
        'matricule': 'CP-JT-0001',
        'contact': '+225 ••• •• 33',
        'compteurs': {
          'paiements': 2,
          'cotisations': 5,
          'presences': 9,
          'favoris': 3,
          'notes': 1,
          'progression_cours': 4,
          'points_jeux': 120,
        },
      },
      'nouveau': {
        'nom': 'JEAN TESTEUR',
        'matricule': null,
        'contact': 'j•••@test.ci',
        'compteurs': {
          'paiements': 0,
          'cotisations': 0,
          'presences': 0,
          'favoris': 7,
          'notes': 2,
          'progression_cours': 1,
          'points_jeux': 30,
        },
      },
      'resultat': {
        'matricule_garde': 'CP-JT-0001',
        'numero_garde': '+225 ••• •• 33',
        'email_garde': 'j•••@test.ci',
      },
    };
  }

  @override
  Future<Map<String, dynamic>> confirmer(
      String jeton, String motDePasse) async {
    jetonConfirme = jeton;
    motDePasseConfirme = motDePasse;
    return {'ok': true, 'matricule': 'CP-JT-0001'};
  }
}

void main() {
  late ApiClient ancienApi;

  setUp(() {
    ancienApi = api;
    SharedPreferences.setMockInitialValues({});
    setCurrentLang('fr');
  });
  tearDown(() {
    api = ancienApi;
    setCurrentLang('fr');
    reglageTheme.mode.value = ThemeMode.system;
  });

  void taille320(WidgetTester tester) {
    tester.view.physicalSize = const Size(320, 700);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
  }

  test('indicatifs : +225 d’abord, +1 Canada et États-Unis ensuite', () {
    final codes = codesIndicatifs();
    expect(codes[0], ('+225', 'Côte d’Ivoire'));
    expect(codes[1], ('+1', 'Canada'));
    expect(codes[2], ('+1', 'États-Unis'));
  });

  for (final sombre in [false, true]) {
    testWidgets('connexion champ unique 320 px, ${sombre ? 'sombre' : 'clair'}',
        (tester) async {
      taille320(tester);
      reglageTheme.mode.value = sombre ? ThemeMode.dark : ThemeMode.light;
      await tester.pumpWidget(
        const MaterialApp(home: ProfilePage(initialRegister: false)),
      );
      await tester.pumpAndSettle();
      expect(
          find.widgetWithText(TextField, 'E-mail ou numéro'), findsOneWidget);
      expect(find.text('+225'), findsOneWidget);

      // Lettre tapée : e-mail, indicatif masqué.
      await tester.enterText(
          find.widgetWithText(TextField, 'E-mail ou numéro'), 'j');
      await tester.pump();
      expect(find.widgetWithText(TextField, 'E-mail'), findsOneWidget);
      expect(
        tester.widgetList<Visibility>(find.byType(Visibility)).first.visible,
        isFalse,
      );

      // Champ vidé : neutre, indicatif de retour.
      await tester.enterText(find.widgetWithText(TextField, 'E-mail'), '');
      await tester.pump();
      expect(
          find.widgetWithText(TextField, 'E-mail ou numéro'), findsOneWidget);
      expect(
        tester.widgetList<Visibility>(find.byType(Visibility)).first.visible,
        isTrue,
      );
      expect(find.text('+225'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('feuille des indicatifs : +1 en choix visible', (tester) async {
    taille320(tester);
    await tester.pumpWidget(
      const MaterialApp(home: ProfilePage(initialRegister: false)),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('+225'));
    await tester.pumpAndSettle();
    expect(find.text('+225 Côte d’Ivoire'), findsOneWidget);
    expect(find.text('+1 Canada'), findsOneWidget);
    expect(find.text('+1 États-Unis'), findsOneWidget);
    await tester.tap(find.text('+1 Canada'));
    await tester.pumpAndSettle();
    expect(find.text('+1'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('inscription allégée : nom, identification, pays, mot de passe',
      (tester) async {
    taille320(tester);
    await tester.pumpWidget(
      const MaterialApp(home: ProfilePage(initialRegister: true)),
    );
    await tester.pumpAndSettle();
    // Visiteur ou membre, discret, deux pastilles.
    expect(find.byType(ChoiceChip), findsNWidgets(2));
    expect(find.text('Découvrir en visiteur'), findsWidgets);
    expect(find.text('Devenir membre'), findsOneWidget);
    expect(find.widgetWithText(TextField, 'Nom et prénom'), findsOneWidget);
    expect(find.widgetWithText(TextField, 'E-mail ou numéro'), findsOneWidget);
    expect(find.text('Pays de résidence'), findsOneWidget);
    expect(find.widgetWithText(TextField, 'Mot de passe'), findsOneWidget);
    // Écran non chargé : ni groupe sanguin, ni naissance,
    // ni photo, ni téléphone séparé.
    expect(find.text('Groupe sanguin'), findsNothing);
    expect(find.text('Date de naissance'), findsNothing);
    expect(find.text('Ajouter une photo'), findsNothing);
    expect(find.widgetWithText(TextField, 'Téléphone'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('inscription en mode numéro : limite expliquée, rien envoyé',
      (tester) async {
    taille320(tester);
    var appels = 0;
    api = ApiClient(
      client: MockClient((request) async {
        appels++;
        return http.Response('{}', 200);
      }),
    );
    await tester.pumpWidget(
      const MaterialApp(home: ProfilePage(initialRegister: true)),
    );
    await tester.pumpAndSettle();
    await tester.enterText(
        find.widgetWithText(TextField, 'Nom et prénom'), 'Jean Testeur');
    await tester.enterText(
        find.widgetWithText(TextField, 'E-mail ou numéro'), '0749369433');
    await tester.pump();
    // La limite est dite sous le champ, avec la marche à
    // suivre pour l'ancien compte.
    expect(find.textContaining('un numéro seul ne suffit pas'), findsOneWidget);
    expect(find.textContaining('ajoutez votre e-mail dans les Paramètres'),
        findsOneWidget);
    await tester.enterText(
        find.widgetWithText(TextField, 'Mot de passe'), 'MotDePasse123');
    await tester
        .ensureVisible(find.widgetWithText(FilledButton, 'Créer mon compte'));
    await tester.tap(find.widgetWithText(FilledButton, 'Créer mon compte'));
    await tester.pumpAndSettle();
    expect(appels, 0);
    expect(
        find.textContaining('L’inscription demande un e-mail'), findsWidgets);
    expect(tester.takeException(), isNull);
  });

  for (final sombre in [false, true]) {
    testWidgets('fusion complète 320 px, ${sombre ? 'sombre' : 'clair'}',
        (tester) async {
      taille320(tester);
      final service = _FauxServiceFusion();
      var termine = false;
      await tester.pumpWidget(
        MaterialApp(
          theme: sombre ? ThemeData.dark() : ThemeData.light(),
          home: PageFusionComptes(
            service: service,
            onTermine: (_) async => termine = true,
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Fusionner mes comptes'), findsOneWidget);
      expect(find.text('+225'), findsOneWidget);
      await tester.enterText(
        find.widgetWithText(TextField, 'Numéro de l’ancien compte'),
        '0749369433',
      );
      await tester.tap(find.widgetWithText(FilledButton, 'Envoyer le code'));
      await tester.pumpAndSettle();
      expect(service.telephoneDemande, '+2250749369433');
      expect(
          find.textContaining('un code vient d’être envoyé'), findsOneWidget);

      // Code faux : erreur dite, on reste sur le code.
      await tester.enterText(
          find.widgetWithText(TextField, 'Code à 6 chiffres'), '000000');
      await tester.tap(find.widgetWithText(FilledButton, 'Vérifier le code'));
      await tester.pumpAndSettle();
      expect(find.text('Code invalide ou expiré.'), findsOneWidget);

      await tester.enterText(
          find.widgetWithText(TextField, 'Code à 6 chiffres'), '123456');
      await tester.tap(find.widgetWithText(FilledButton, 'Vérifier le code'));
      await tester.pumpAndSettle();
      // Comparaison des deux comptes, données réunies.
      expect(find.text('Ancien compte'), findsOneWidget);
      expect(find.text('Compte e-mail'), findsOneWidget);
      expect(find.text('CP-JT-0001'), findsWidgets);
      expect(find.textContaining('sans perte'), findsOneWidget);
      expect(find.text('Paiements'), findsNWidgets(2));
      expect(find.text('Favoris'), findsNWidgets(2));
      expect(find.text('Notes'), findsNWidgets(2));

      await tester.ensureVisible(
          find.widgetWithText(TextField, 'Mot de passe de ce compte'));
      await tester.enterText(
          find.widgetWithText(TextField, 'Mot de passe de ce compte'),
          'MotDePasse123');
      await tester.ensureVisible(
          find.widgetWithText(FilledButton, 'Fusionner définitivement'));
      await tester
          .tap(find.widgetWithText(FilledButton, 'Fusionner définitivement'));
      await tester.pumpAndSettle();
      expect(service.jetonConfirme, 'a' * 64);
      expect(service.motDePasseConfirme, 'MotDePasse123');
      expect(find.text('Vos comptes sont réunis en un seul.'), findsOneWidget);
      await tester.tap(find.widgetWithText(FilledButton, 'Continuer'));
      await tester.pumpAndSettle();
      expect(termine, isTrue);
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('paramètres : Mon compte, e-mail et fusion', (tester) async {
    taille320(tester);
    await tester.pumpWidget(
      const MaterialApp(home: Scaffold(body: PageParametres())),
    );
    await tester.pumpAndSettle();
    // Onglet Sécurité, troisième onglet.
    await tester.tap(find.text('Sécurité'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Fusionner mes comptes'));
    await tester.pumpAndSettle();
    expect(find.text('E-mail du compte'), findsOneWidget);
    expect(find.text('Fusionner mes comptes'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('anglais : inscription et fusion traduites', (tester) async {
    taille320(tester);
    setCurrentLang('en');
    await tester.pumpWidget(
      const MaterialApp(home: ProfilePage(initialRegister: true)),
    );
    await tester.pumpAndSettle();
    expect(find.textContaining('Sign-up requires'), findsNothing);
    await tester.enterText(
        find.widgetWithText(TextField, 'Email or phone number'), '0749369433');
    await tester.pump();
    expect(find.textContaining('a number alone is not enough'), findsOneWidget);
    expect(find.textContaining('add your e-mail in Settings'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  test('api fusion : corps envoyés aux trois routes', () async {
    final corps = <String, Map<String, dynamic>>{};
    api = ApiClient(
      client: MockClient((request) async {
        corps[request.url.path] =
            jsonDecode(request.body) as Map<String, dynamic>;
        return http.Response(jsonEncode({'ok': true}), 200);
      }),
    );
    await api.demanderFusionComptes('+2250749369433');
    await api.verifierFusionComptes(demandeId: 'd1', code: '123456');
    await api.confirmerFusionComptes(
      jetonConfirmation: 'a' * 64,
      motDePasse: 'MotDePasse123',
    );
    expect(
        corps['/moi/fusion-comptes/demander'], {'telephone': '+2250749369433'});
    expect(corps['/moi/fusion-comptes/verifier'],
        {'demande_id': 'd1', 'code': '123456'});
    expect(corps['/moi/fusion-comptes/confirmer'], {
      'jeton_confirmation': 'a' * 64,
      'mot_de_passe': 'MotDePasse123',
    });
  });
}
