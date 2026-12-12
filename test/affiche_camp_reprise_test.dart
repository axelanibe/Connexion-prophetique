import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:connexion_prophetique/nouveau/activites_venir.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

const _png =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=';

class _Reponse extends Fake implements HttpClientResponse {
  _Reponse(this.statusCode, this._octets);
  @override
  final int statusCode;
  final List<int> _octets;
  @override
  int get contentLength => _octets.length;
  @override
  HttpClientResponseCompressionState get compressionState =>
      HttpClientResponseCompressionState.notCompressed;
  @override
  StreamSubscription<List<int>> listen(void Function(List<int>)? onData,
      {Function? onError, void Function()? onDone, bool? cancelOnError}) {
    return Stream<List<int>>.value(_octets).listen(onData,
        onError: onError, onDone: onDone, cancelOnError: cancelOnError);
  }
}

class _Requete extends Fake implements HttpClientRequest {
  _Requete(this._reponse);
  final HttpClientResponse _reponse;
  @override
  HttpHeaders get headers => _Entetes();
  @override
  Future<HttpClientResponse> close() async => _reponse;
}

class _Entetes extends Fake implements HttpHeaders {
  @override
  void set(String name, Object value, {bool preserveHeaderCase = false}) {}
  @override
  void add(String name, Object value, {bool preserveHeaderCase = false}) {}
}

class _Client extends Fake implements HttpClient {
  static int appels = 0;
  static final urls = <String>[];
  @override
  Future<HttpClientRequest> getUrl(Uri url) async {
    appels++;
    urls.add(url.toString());
    if (appels == 1) return _Requete(_Reponse(500, const []));
    return _Requete(_Reponse(200, base64Decode(_png)));
  }

  @override
  void close({bool force = false}) {}
}

Widget _hote(Brightness mode) => MaterialApp(
      theme: ThemeData(brightness: mode),
      home: const Scaffold(
        body: AfficheActivite(
          imageUrl: 'https://exemple.test/fichiers/abc',
          titre: 'KAIROS 2027',
          dates: '22 au 28 août 2027',
          lieu: 'Bonoua',
        ),
      ),
    );

void main() {
  setUp(() {
    _Client.appels = 0;
    _Client.urls.clear();
    PaintingBinding.instance.imageCache.clear();
    PaintingBinding.instance.imageCache.clearLiveImages();
    debugNetworkImageHttpClientProvider = () => _Client();
  });
  tearDown(() => debugNetworkImageHttpClientProvider = null);

  testWidgets('affiche erreur puis succès, reprise unique à 320 px',
      (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(_hote(Brightness.light));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 50));
    expect(find.byKey(const ValueKey('afficheActiviteChargement')),
        findsOneWidget);
    expect(_Client.urls.first, contains('affichage=4'));

    await tester.pump(const Duration(milliseconds: 700));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 50));
    expect(_Client.appels, 2);
    expect(_Client.urls.last, contains('affichage=5'));
    expect(find.byKey(const ValueKey('afficheActiviteRepli')), findsNothing);
    expect(tester.takeException(), isNull);
    debugNetworkImageHttpClientProvider = null;
  });

  testWidgets('affiche reprise aussi en sombre à 320 px', (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(_hote(Brightness.dark));
    await tester.pump(const Duration(milliseconds: 50));
    await tester.pump(const Duration(milliseconds: 700));
    await tester.pump(const Duration(milliseconds: 50));
    expect(_Client.appels, 2);
    expect(find.byKey(const ValueKey('afficheActiviteRepli')), findsNothing);
    expect(tester.takeException(), isNull);
    debugNetworkImageHttpClientProvider = null;
  });
  testWidgets('secours local KAIROS visible si réseau en échec, 320 px',
      (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(const MaterialApp(
      home: Scaffold(
        body: AfficheActivite(
          imageUrl: 'https://exemple.test/fichiers/abc',
          titre: 'KAIROS 2027',
          assetSecours: 'assets/affiche_kairos_2027.jpg',
        ),
      ),
    ));
    await tester.pump(const Duration(milliseconds: 50));
    expect(find.byKey(const ValueKey('afficheActiviteSecoursLocal')),
        findsOneWidget);
    expect(find.byKey(const ValueKey('afficheActiviteRepli')), findsNothing);
    expect(tester.takeException(), isNull);
    debugNetworkImageHttpClientProvider = null;
  });

  testWidgets('repli clair blanc pur, sombre bleu nuit, jamais noir',
      (tester) async {
    tester.view.physicalSize = const Size(320, 800);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    for (final mode in Brightness.values) {
      await tester.pumpWidget(MaterialApp(
        key: ValueKey(mode),
        theme: ThemeData(brightness: mode),
        home: const Scaffold(
          body: AfficheActivite(imageUrl: '', titre: 'KAIROS 2027'),
        ),
      ));
      await tester.pump();
      final boite = tester.widget<DecoratedBox>(
          find.byKey(const ValueKey('afficheActiviteRepli')));
      final couleur = (boite.decoration as BoxDecoration).color;
      expect(
          couleur,
          mode == Brightness.dark
              ? const Color(0xFF0B152B)
              : const Color(0xFFFFFFFF));
      expect(couleur, isNot(Colors.black));
    }
    debugNetworkImageHttpClientProvider = null;
  });
}
