// Tests du bouton flottant Assistant CP, 28 nov. 2026.
// Masquage au défilement, SVG exact de la maquette, pastille
// de connexion verte ou rouge, hauteur 48 px, bouton caché
// sur Parole vivante. Données de test seulement, jamais les
// vraies données d'Axel.
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/coquille.dart';
import 'package:connexion_prophetique/nouveau/destinations.dart';
import 'package:connexion_prophetique/nouveau/page_assistant.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';

final _membreTest = Member(
  'Test Membre',
  'CP-TEST-0000',
  'Bureau national',
  DateTime(2025, 1, 1),
);

Color _couleurPastille(WidgetTester tester) {
  final conteneur = tester.widget<Container>(
    find.byKey(const ValueKey('pastilleAssistant')),
  );
  return (conteneur.decoration as BoxDecoration).color!;
}

double _opaciteBouton(WidgetTester tester) {
  return tester
      .widget<AnimatedOpacity>(
        find.byKey(const ValueKey('opaciteBoutonAssistant')),
      )
      .opacity;
}

void main() {
  testWidgets('bouton : 48 px, SVG exact, pastille verte en ligne',
      (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: const SizedBox.shrink(),
          floatingActionButton: BoutonFlottantAssistant(
            onPressed: () {},
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(
      tester.getSize(find.byKey(const ValueKey('fabAssistant'))).height,
      48,
    );
    expect(find.byType(SvgPicture), findsOneWidget);
    expect(find.text('Assistant CP'), findsOneWidget);
    expect(_couleurPastille(tester), Colors.green);
  });

  testWidgets('pastille : rouge hors ligne, verte au retour',
      (tester) async {
    final enLigne = ValueNotifier<bool>(false);
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: const SizedBox.shrink(),
          floatingActionButton: BoutonFlottantAssistant(
            onPressed: () {},
            enLigne: enLigne,
          ),
        ),
      ),
    );
    await tester.pump();
    expect(_couleurPastille(tester), PaletteNouvelle.rougeBadge);
    enLigne.value = true;
    await tester.pump();
    expect(_couleurPastille(tester), Colors.green);
  });

  testWidgets(
      'coquille : bouton caché pendant le défilement, visible 300 ms après',
      (tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    await tester.pumpWidget(
      MaterialApp(
        home: NouvelleCoquille(
          membre: _membreTest,
          accueil: ListView.builder(
            key: const ValueKey('listeTest'),
            itemCount: 40,
            itemBuilder: (_, i) => SizedBox(
              height: 80,
              child: Text('Ligne $i'),
            ),
          ),
          boutonFlottant: BoutonFlottantAssistant(onPressed: () {}),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(_opaciteBouton(tester), 1);
    expect(
      tester
          .widget<IgnorePointer>(
            find.byKey(const ValueKey('toucherBoutonAssistant')),
          )
          .ignoring,
      isFalse,
    );
    await tester.timedDrag(
      find.byKey(const ValueKey('listeTest')),
      const Offset(0, -300),
      const Duration(milliseconds: 500),
    );
    await tester.pump();
    expect(_opaciteBouton(tester), 0);
    expect(
      tester
          .widget<IgnorePointer>(
            find.byKey(const ValueKey('toucherBoutonAssistant')),
          )
          .ignoring,
      isTrue,
    );
    // Le défilement balistique finit vers 400 ms, ScrollEnd
    // part, le minuteur de 300 ms tourne, puis le bouton
    // revient. Le minuteur créé pendant une pompe ne se
    // déclenche qu'à la pompe suivante, il faut donc avancer
    // l'horloge par petites pompes, pumpAndSettle s'arrête
    // dès qu'aucun cadre n'est planifié, avant le minuteur.
    for (var i = 0; i < 20 && _opaciteBouton(tester) == 0; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
    expect(_opaciteBouton(tester), 1);
    expect(
      tester
          .widget<IgnorePointer>(
            find.byKey(const ValueKey('toucherBoutonAssistant')),
          )
          .ignoring,
      isFalse,
    );
  });

  testWidgets('coquille : bouton caché sur Parole vivante',
      (tester) async {
    final cle = GlobalKey<NouvelleCoquilleState>();
    await tester.pumpWidget(
      MaterialApp(
        home: NouvelleCoquille(
          key: cle,
          membre: _membreTest,
          paroleVivante: const Text('Parole vivante'),
          boutonFlottant: BoutonFlottantAssistant(onPressed: () {}),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('fabAssistant')), findsOneWidget);
    cle.currentState!.ouvrirDestination(DestinationNouvelle.paroleVivante);
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('fabAssistant')), findsNothing);
  });

  testWidgets(
      'coquille : bouton revient après un changement de vue en plein défilement',
      (tester) async {
    // Cause du 29 nov. 2026 : une liste jetée en plein
    // défilement, changement de vue Bible par exemple,
    // n'envoie jamais ScrollEnd, et le bouton restait caché
    // pour toujours sur les autres onglets. Le minuteur
    // repart à chaque notification, il ne dépend plus de
    // ScrollEnd.
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    var vue = 0;
    late StateSetter changerVue;
    await tester.pumpWidget(
      MaterialApp(
        home: StatefulBuilder(
          builder: (context, setState) {
            changerVue = setState;
            return NouvelleCoquille(
              membre: _membreTest,
              accueil: ListView.builder(
                key: ValueKey('liste$vue'),
                itemCount: 40,
                itemBuilder: (_, i) => SizedBox(
                  height: 80,
                  child: Text('Vue $vue ligne $i'),
                ),
              ),
              boutonFlottant: BoutonFlottantAssistant(onPressed: () {}),
            );
          },
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(_opaciteBouton(tester), 1);
    await tester.fling(
      find.byKey(const ValueKey('liste0')),
      const Offset(0, -400),
      1000,
    );
    await tester.pump(const Duration(milliseconds: 100));
    expect(_opaciteBouton(tester), 0);
    changerVue(() => vue = 1);
    await tester.pump();
    for (var i = 0; i < 20 && _opaciteBouton(tester) == 0; i++) {
      await tester.pump(const Duration(milliseconds: 100));
    }
    expect(_opaciteBouton(tester), 1);
  });
}
