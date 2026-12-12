// Redirection site vers application, 12 déc. 2026.
import 'package:connexion_prophetique/main.dart' show cheminAppConnu;
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/redirection_app.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  group('analyserLienProfond', () {
    test('destinations gardées', () {
      expect(analyserLienProfond('/camp/abc')?.destination,
          DestinationNouvelle.camps);
      expect(analyserLienProfond('/camp/abc')?.parametre, 'abc');
      expect(analyserLienProfond('/direct')?.destination,
          DestinationNouvelle.mediaChretien);
      expect(analyserLienProfond('/media-chretien')?.destination,
          DestinationNouvelle.mediaChretien);
      expect(analyserLienProfond('/carte')?.destination,
          DestinationNouvelle.carte);
      expect(analyserLienProfond('/verify/CP-AA-2526')?.destination,
          DestinationNouvelle.carte);
      expect(
          analyserLienProfond('/verify/CP-AA-2526')?.parametre, 'CP-AA-2526');
      expect(analyserLienProfond('/verset')?.destination,
          DestinationNouvelle.bible);
      expect(
          analyserLienProfond('/')?.destination, DestinationNouvelle.accueil);
      expect(analyserLienProfond('/inconnu'), isNull);
    });

    test('chemins web connus étendus, inconnus refusés', () {
      for (final chemin in [
        '/camp',
        '/direct',
        '/media',
        '/carte',
        '/verify/CP-AA-2526',
        '/verset',
        '/bible',
      ]) {
        expect(cheminAppConnu(chemin), isTrue, reason: chemin);
      }
      expect(cheminAppConnu('/page-supprimee'), isFalse);
    });
  });

  group('urlOuvertureApp', () {
    final lien = analyserLienProfond('/camp/abc')!;

    test('Android intention paquet réel, repli Play Store', () {
      final url = urlOuvertureApp(PlateformeRedirection.android, lien)!;
      expect(url, startsWith('intent://connexionprophetique.com/camp/abc'));
      expect(url, contains('package=ci.connexionprophetique.app'));
      expect(url, contains('browser_fallback_url='));
      expect(Uri.decodeComponent(url), contains('play.google.com'));
    });

    test('iOS lien universel, ordinateur aucune redirection', () {
      expect(urlOuvertureApp(PlateformeRedirection.ios, lien),
          'https://connexionprophetique.com/camp/abc');
      expect(urlOuvertureApp(PlateformeRedirection.ordinateur, lien), isNull);
    });

    test('plateforme web mobile seulement', () {
      expect(
          plateformeRedirection(
              estWeb: true, plateforme: TargetPlatform.android),
          PlateformeRedirection.android);
      expect(
          plateformeRedirection(estWeb: true, plateforme: TargetPlatform.iOS),
          PlateformeRedirection.ios);
      expect(
          plateformeRedirection(estWeb: true, plateforme: TargetPlatform.macOS),
          PlateformeRedirection.ordinateur);
      expect(
          plateformeRedirection(
              estWeb: false, plateforme: TargetPlatform.android),
          PlateformeRedirection.ordinateur);
    });
  });

  test('Rester sur le site mémorisé', () async {
    SharedPreferences.setMockInitialValues({});
    expect(await resterSurSiteMemorise(), isFalse);
    await memoriserResterSurSite();
    expect(await resterSurSiteMemorise(), isTrue);
  });

  testWidgets('bannière douce 320 px, ouvrir et rester', (tester) async {
    tester.view.physicalSize = const Size(320, 640);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    var ouvert = false;
    var reste = false;
    await tester.pumpWidget(MaterialApp(
      home: Scaffold(
        body: BanniereRedirectionApp(
          lien: analyserLienProfond('/direct')!,
          onOuvrir: () => ouvert = true,
          onRester: () => reste = true,
        ),
      ),
    ));
    expect(find.text('Ouvrir le direct dans l’application'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.tap(find.byKey(const ValueKey('boutonOuvrirApplication')));
    expect(ouvert, isTrue);
    await tester.tap(find.byKey(const ValueKey('boutonResterSurSite')));
    expect(reste, isTrue);
  });
}
