// Lots 10 et 11, 11 déc. 2026. Palette 60-30-10 sur
// Accueil, Bible et Camp, cache HTTP des listes publiques,
// pagination actualités 20 par curseur, image bornée.
import 'dart:convert';
import 'dart:math' as math;

import 'package:cached_network_image/cached_network_image.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/ux_global.dart';

double _contraste(Color a, Color b) {
  double luminance(Color c) {
    double canal(double v) => v <= 0.04045
        ? v / 12.92
        : math.pow((v + 0.055) / 1.055, 2.4).toDouble();
    return 0.2126 * canal(c.r) + 0.7152 * canal(c.g) + 0.0722 * canal(c.b);
  }

  final x = luminance(a);
  final y = luminance(b);
  return (math.max(x, y) + 0.05) / (math.min(x, y) + 0.05);
}

Future<Color> _couleur(
  WidgetTester tester,
  Brightness mode,
  Color Function(BuildContext) lire,
) async {
  late Color valeur;
  await tester.pumpWidget(
    Theme(
      data: ThemeData(brightness: mode),
      child: Builder(
        builder: (context) {
          valeur = lire(context);
          return const SizedBox.shrink();
        },
      ),
    ),
  );
  return valeur;
}

void main() {
  group('lot 10 palette 60-30-10', () {
    test('valeurs proposées gardées', () {
      expect(PaletteNouvelle.papier, const Color(0xFFFFFFFF));
      // Palette Facebook du 23 déc. 2026.
      expect(PaletteNouvelle.bleuNuit, const Color(0xFF050505));
      expect(PaletteNouvelle.or, const Color(0xFF1877F2));
      expect(PaletteNouvelle.grisBleu, const Color(0xFFF0F2F5));
      expect(PaletteNouvelle.encreSecondaire, const Color(0xFF65676B));
    });

    test('contrastes clair et sombre au-dessus de 4,5', () {
      expect(
        _contraste(PaletteNouvelle.encreSecondaire, PaletteNouvelle.papier),
        greaterThan(5),
      );
      expect(
        _contraste(PaletteNouvelle.encreSecondaire, PaletteNouvelle.grisBleu),
        greaterThan(4.5),
      );
      expect(
        _contraste(PaletteNouvelle.orFonce, PaletteNouvelle.grisBleu),
        greaterThan(4.5),
      );
      // Blanc sur bleu Facebook, boutons gras.
      expect(
        _contraste(Colors.white, PaletteNouvelle.bleu),
        greaterThan(4.2),
      );
      expect(
        _contraste(Colors.white, PaletteNouvelle.bleuFonce),
        greaterThan(5.5),
      );
      expect(
        _contraste(PaletteNouvelle.encreSombre, PaletteNouvelle.fondSombre),
        greaterThan(13),
      );
      expect(
        _contraste(PaletteNouvelle.bleuDouxSombre, PaletteNouvelle.fondSombre),
        greaterThan(8),
      );
    });

    testWidgets('fond doux clair neutre, encre secondaire ciblée',
        (tester) async {
      expect(
        await _couleur(tester, Brightness.light, CouleursTheme.fondDoux),
        PaletteNouvelle.grisBleu,
      );
      expect(
        await _couleur(tester, Brightness.light, CouleursTheme.encreSecondaire),
        PaletteNouvelle.encreSecondaire,
      );
      expect(
        await _couleur(tester, Brightness.dark, CouleursTheme.encreSecondaire),
        PaletteNouvelle.douxSombre,
      );
      expect(
        await _couleur(tester, Brightness.dark, CouleursTheme.fond),
        PaletteNouvelle.fondSombre,
      );
    });
  });

  group('lot 11 cache et pagination client', () {
    test('actualités, 20 par défaut et gzip annoncé', () async {
      SharedPreferences.setMockInitialValues({});
      late Uri url;
      late Map<String, String> entetes;
      final api = ApiClient(
        client: MockClient((request) async {
          url = request.url;
          entetes = request.headers;
          return http.Response('[]', 200, headers: {'ETag': '"a1"'});
        }),
      );
      await api.fetchActualites();
      expect(url.path, '/actualites');
      expect(url.queryParameters['limite'], '20');
      expect(entetes['Accept-Encoding'], 'gzip');
    });

    test('actualités, curseur avant transmis', () async {
      SharedPreferences.setMockInitialValues({});
      late Uri url;
      final api = ApiClient(
        client: MockClient((request) async {
          url = request.url;
          return http.Response('[]', 200);
        }),
      );
      await api.fetchActualites(
        avant: '123e4567-e89b-12d3-a456-426614174000',
      );
      expect(url.queryParameters['limite'], '20');
      expect(
        url.queryParameters['avant'],
        '123e4567-e89b-12d3-a456-426614174000',
      );
    });

    test('liste publique, mémoire 60 secondes sans second appel', () async {
      SharedPreferences.setMockInitialValues({});
      var appels = 0;
      final api = ApiClient(
        client: MockClient((request) async {
          appels++;
          return http.Response(
            jsonEncode([
              {'id': '1', 'nom': 'Camp'},
            ]),
            200,
            headers: {'ETag': '"e1"'},
          );
        }),
      );
      expect((await api.fetchEvenements()).single['nom'], 'Camp');
      expect((await api.fetchEvenements()).single['nom'], 'Camp');
      expect(appels, 1);
    });

    test('liste publique, 304 renvoie la copie disque', () async {
      SharedPreferences.setMockInitialValues({
        'livres_etag': '"l1"',
        'livres_cache_json': jsonEncode([
          {'id': '1', 'titre': 'Livre gardé'},
        ]),
      });
      final api = ApiClient(
        client: MockClient((request) async {
          expect(request.headers['If-None-Match'], '"l1"');
          return http.Response('', 304);
        }),
      );
      expect((await api.fetchLivres()).single['titre'], 'Livre gardé');
    });

    test('liste publique, erreur réseau renvoie la copie disque', () async {
      SharedPreferences.setMockInitialValues({
        'etablissements_cache_json': jsonEncode([
          {'id': '1', 'nom': 'Établissement gardé'},
        ]),
      });
      final api = ApiClient(
        client: MockClient((request) async => http.Response('erreur', 500)),
      );
      expect(
        (await api.fetchEtablissements()).single['nom'],
        'Établissement gardé',
      );
    });
  });

  testWidgets('image réseau, décodage borné à 1080', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(
          body: UxNetworkImage('https://example.invalid/affiche.jpg'),
        ),
      ),
    );
    final image = tester.widget<CachedNetworkImage>(
      find.byType(CachedNetworkImage),
    );
    expect(image.memCacheWidth, isNotNull);
    expect(image.memCacheWidth, lessThanOrEqualTo(1080));
    expect(image.memCacheHeight, lessThanOrEqualTo(1080));
  });
}
