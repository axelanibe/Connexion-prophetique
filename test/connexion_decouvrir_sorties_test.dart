// Tests ciblés, sorties Connexion et Découvrir, 18 déc. 2026.
// Fil vide jamais en impasse, Découvrir sans doublon,
// Publier désactivé lisible, en-tête global présent.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:connexion_prophetique/nouveau/modeles_connexion.dart';
import 'package:connexion_prophetique/nouveau/page_connexion.dart';
import 'package:connexion_prophetique/nouveau/page_decouvrir.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';

import 'faux_connexion_salve.dart';

class _Service extends FauxConnexionSalve {
  bool enErreurFil = false;
  int chargements = 0;

  @override
  Future<PagePublications> chargerFil(
      {String? categorie, String? q, String? avant, int limite = 20}) async {
    chargements++;
    if (enErreurFil) throw Exception('test');
    if (q != null || categorie != null) {
      return const PagePublications(publications: []);
    }
    return PagePublications(publications: List.of(fil));
  }
}

void main() {
  Future<void> pomperConnexion(
    WidgetTester tester,
    _Service service, {
    ThemeData? theme,
  }) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = const Size(390, 3000);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await tester.pumpWidget(MaterialApp(
      theme: theme,
      home: PageConnexion(service: service, onRetour: () {}),
    ));
    await tester.pumpAndSettle();
  }

  testWidgets('fil vide, en-tête, sorties, Découvrir unique', (tester) async {
    final service = _Service()..fil = [];
    await pomperConnexion(tester, service);

    // En-tête global porté par la coquille, page seule sans doublon.
    expect(find.text('CONNEXION PROPHÉTIQUE'), findsNothing);
    expect(find.text('Connexion'), findsWidgets);

    // État vide clair, Publier en sortie, Actualiser secondaire.
    expect(find.text('Aucune publication pour le moment.'), findsOneWidget);
    expect(find.byKey(const ValueKey('filVidePublier')), findsOneWidget);
    expect(find.text('Publier une publication'), findsOneWidget);
    expect(find.text('Publier'), findsOneWidget);
    expect(find.byKey(const ValueKey('filVideActualiser')), findsOneWidget);

    // Découvrir, tuile unique, aucun lien doublon.
    expect(find.text('Découvrir'), findsOneWidget);
    expect(find.text('Découvrir des membres'), findsNothing);

    // Publier du fil vide mène au compositeur, curseur dedans.
    await tester.tap(find.byKey(const ValueKey('filVidePublier')));
    await tester.pumpAndSettle();
    final compositeur = tester.widget<TextField>(find.byType(TextField).at(1));
    expect(compositeur.focusNode?.hasFocus, isTrue);

    // La tuile Découvrir ouvre la liste, Suivre fonctionne.
    await tester.tap(find.text('Découvrir'));
    await tester.pumpAndSettle();
    expect(find.byType(PageDecouvrir), findsOneWidget);
    expect(find.text('Sarah Kouamé'), findsOneWidget);
    await tester.tap(find.text('Suivre').first);
    await tester.pumpAndSettle();
    expect(find.text('Suivi'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Publier désactivé lisible, clair et sombre', (tester) async {
    final service = _Service()..fil = [];
    await pomperConnexion(tester, service);
    expect(find.text('Écrivez un texte pour activer Publier.'), findsOneWidget);
    var bouton = tester
        .widget<FilledButton>(find.byKey(const ValueKey('boutonPublier')));
    expect(bouton.onPressed, isNull);
    expect(
      bouton.style?.backgroundColor?.resolve({WidgetState.disabled}),
      PaletteNouvelle.bleuPale,
    );
    expect(
      bouton.style?.foregroundColor?.resolve({WidgetState.disabled}),
      PaletteNouvelle.bleuFonce,
    );

    await pomperConnexion(tester, service, theme: ThemeData.dark());
    bouton = tester
        .widget<FilledButton>(find.byKey(const ValueKey('boutonPublier')));
    expect(
      bouton.style?.backgroundColor?.resolve({WidgetState.disabled}),
      PaletteNouvelle.fondDouxSombre,
    );
    expect(
      bouton.style?.foregroundColor?.resolve({WidgetState.disabled}),
      PaletteNouvelle.encreSombre,
    );
    // Recherche sans bande colorée derrière le champ.
    final champ = find.byType(TextField).first;
    final conteneurs = tester
        .widgetList<Container>(
            find.ancestor(of: champ, matching: find.byType(Container)))
        .where((c) => c.color != null);
    expect(conteneurs, isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('recherche et filtre sans résultat, Tout afficher',
      (tester) async {
    final service = _Service();
    await pomperConnexion(tester, service);
    expect(find.text('Témoignage de test.'), findsOneWidget);
    // Fonctions gardées sur la carte.
    expect(find.textContaining('Amen'), findsWidgets);
    expect(find.byTooltip('Partager'), findsWidgets);

    await tester.enterText(find.byType(TextField).first, 'xyzabc');
    await tester.testTextInput.receiveAction(TextInputAction.search);
    await tester.pumpAndSettle();
    expect(find.text('Aucune publication trouvée.'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('filVideToutAfficher')));
    await tester.pumpAndSettle();
    expect(find.text('Témoignage de test.'), findsOneWidget);

    await tester.tap(find.text('Prières'));
    await tester.pumpAndSettle();
    expect(find.text('Aucune publication dans ce filtre.'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('filVideToutAfficher')));
    await tester.pumpAndSettle();
    expect(find.text('Témoignage de test.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('erreur du fil, Découvrir reste une sortie', (tester) async {
    final service = _Service()..enErreurFil = true;
    await pomperConnexion(tester, service);
    expect(find.text('Réessayer'), findsOneWidget);
    expect(find.text('Découvrir des membres'), findsOneWidget);
    await tester.tap(find.text('Découvrir des membres'));
    await tester.pumpAndSettle();
    expect(find.byType(PageDecouvrir), findsOneWidget);
    expect(find.text('Sarah Kouamé'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Découvrir, recherche sans résultat, effacer', (tester) async {
    final service = _Service();
    tester.view.physicalSize = const Size(390, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    await tester.pumpWidget(MaterialApp(
      home: PageDecouvrir(service: service),
    ));
    await tester.pumpAndSettle();
    expect(find.text('Membres à découvrir'), findsOneWidget);

    await tester.enterText(find.byType(TextField), 'zzz');
    await tester.pump(const Duration(milliseconds: 500));
    await tester.pumpAndSettle();
    expect(find.text('Aucun membre trouvé pour « zzz ».'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('decouvrirEffacerRecherche')));
    await tester.pumpAndSettle();
    expect(find.text('Sarah Kouamé'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
