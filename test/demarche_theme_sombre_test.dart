// Démarches en thème sombre, lot 5, maquette validée par Axel,
// 4 déc. 2026 : 9 emplacements en dur dans
// lib/nouveau/page_demarche.dart, Colors.white remplacé par
// CouleursTheme.carte, carte sélectionnée par fondDoux, textes
// sombres en dur par les couleurs du thème. En sombre, aucune
// carte blanche, aucun texte invisible, contrastes au-dessus
// de 4,5. Aucune donnée réelle.
import 'dart:math' as math;

import 'package:connexion_prophetique/api.dart';
import 'package:connexion_prophetique/nouveau/page_demarche.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

double _luminance(Color couleur) {
  double f(double c) => c <= 0.03928
      ? c / 12.92
      : math.pow((c + 0.055) / 1.055, 2.4).toDouble();
  final r = f(couleur.r);
  final g = f(couleur.g);
  final b = f(couleur.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

double _contraste(Color texte, Color fond) {
  final clair = _luminance(texte);
  final sombre = _luminance(fond);
  final haut = clair > sombre ? clair : sombre;
  final bas = clair > sombre ? sombre : clair;
  return (haut + 0.05) / (bas + 0.05);
}

void main() {
  group('Démarches en thème sombre', () {
    testWidgets('aucune carte blanche, aucun texte sombre en dur',
        (tester) async {
      final faux = _FauxApiDemarchesSombre();
      api = faux;
      addTearDown(() => api = ApiClient());
      await tester.pumpWidget(
        MaterialApp(
          home: Theme(
            data: buildThemeSombre(),
            child: const Scaffold(body: PageDemarches()),
          ),
        ),
      );
      await tester.pump(const Duration(seconds: 1));
      await tester.pump();

      void verifierSombre() {
        for (final carte in tester.widgetList<Card>(find.byType(Card))) {
          expect(carte.color, isNot(Colors.white));
          expect(
            carte.color,
            anyOf([
              PaletteNouvelle.carteSombre,
              PaletteNouvelle.fondDouxSombre,
            ]),
          );
        }
        for (final champ in tester.widgetList<TextField>(
          find.byType(TextField),
        )) {
          expect(champ.decoration?.fillColor, isNot(Colors.white));
          expect(
            champ.decoration?.fillColor,
            PaletteNouvelle.carteSombre,
          );
        }
        for (final texte in tester.widgetList<Text>(find.byType(Text))) {
          final couleur = texte.style?.color;
          expect(couleur, isNot(Colors.black54));
          expect(couleur, isNot(PaletteNouvelle.bleuNuit));
          expect(couleur, isNot(const Color(0xFF475569)));
        }
        final onglets = tester.widget<TabBar>(find.byType(TabBar));
        expect(onglets.labelColor, Colors.white);
        expect(
          onglets.unselectedLabelColor,
          PaletteNouvelle.douxSombre,
        );
      }

      verifierSombre();
      // Feuille des types : 4 cartes bleu nuit, la choisie
      // passe en teinte or sombre.
      await tester.tap(find.text('Choisir ▾'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Choisir une démarche'), findsOneWidget);
      verifierSombre();
      await tester.tap(find.text('Attestation de membre'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Changer ▾'), findsOneWidget);
      verifierSombre();
      // Feuille rouverte : la carte choisie est en teinte or
      // sombre, les autres restent bleu nuit carte.
      await tester.tap(find.text('Changer ▾'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Choisir une démarche'), findsOneWidget);
      expect(
        tester
            .widgetList<Card>(find.byType(Card))
            .where((c) => c.color == PaletteNouvelle.fondDouxSombre)
            .length,
        1,
      );
      verifierSombre();
      await tester.tap(find.text('Fermer'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      // Mes demandes : carte bleu nuit, date en blanc.
      await tester.tap(find.text('Mes demandes'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('Soumise le 24/11/2026'), findsOneWidget);
      verifierSombre();
      // Demandes reçues : carte bleu nuit, sous-titre en blanc.
      await tester.tap(find.text('Demandes reçues'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 500));
      expect(find.text('BOKA MARIE CLAIRE'), findsOneWidget);
      verifierSombre();
    });

    test('contrastes en sombre au-dessus de 4,5', () {
      const carte = PaletteNouvelle.carteSombre;
      const fondDoux = PaletteNouvelle.fondDouxSombre;
      expect(_contraste(PaletteNouvelle.encreSombre, carte), greaterThan(4.5));
      expect(_contraste(PaletteNouvelle.douxSombre, carte), greaterThan(4.5));
      expect(_contraste(PaletteNouvelle.bleuDouxSombre, carte), greaterThan(4.5));
      expect(_contraste(PaletteNouvelle.bleuDouxSombre, fondDoux), greaterThan(4.5));
      expect(
        _contraste(Colors.white, PaletteNouvelle.bleu),
        greaterThan(4.5),
      );
      expect(
        _contraste(const Color(0xFFB45309), const Color(0xFFFEF3C7)),
        greaterThan(4.5),
      );
      expect(
        _contraste(const Color(0xFF0F766E), const Color(0xFFCCFBF1)),
        greaterThan(4.5),
      );
    });
  });
}

/// Fausse API pour la page Démarche en sombre : une demande à
/// soi, terminée, et une demande reçue d'un membre, reçue.
class _FauxApiDemarchesSombre extends ApiClient {
  @override
  String? get role => 'admin_general';

  @override
  Future<List<Map<String, dynamic>>>
      fetchMesDemandesAdministratives() async => [
            {
              'id': 'd1',
              'type': 'attestation_membre',
              'libelle': 'Attestation de membre',
              'statut': 'terminée',
              'reponse': '',
              'pieces': [],
              'cree_le': '2026-11-24T10:00:00.000Z',
            },
          ];

  @override
  Future<List<Map<String, dynamic>>>
      fetchDemandesAdministrativesAdmin() async => [
            {
              'id': 'd2',
              'type': 'certificat_etablissement',
              'libelle': "Certificat d'établissement",
              'objet': "Certificat d'établissement",
              'statut': 'reçue',
              'demandeur_nom': 'BOKA MARIE CLAIRE',
              'etablissement': 'Céleste',
            },
          ];
}
