// Lot 3 du diagnostic complet, 10 déc. 2026 : feuilles à fond
// sombre et contenu clair. Constat de départ du rapport, les
// feuilles auraient un fond sombre du contexte appelant et un
// contenu clair, titres bleu nuit invisibles. Vérification
// d'exécution, ce constat est faux : showModalBottomSheet
// reprend les thèmes de l'appelant dans la feuille, le contenu
// suit donc le thème sombre, titres clairs sur fond sombre.
// Un fond fixe clair aurait cassé les feuilles, texte clair
// sur fond clair, 1,05 pour 1. Les fonds gardent la couleur
// du thème de l'appelant, et ce test verrouille ce
// comportement. Deux défauts réels dans ces feuilles, le
// libellé Publier du formulaire, bleu nuit sur fond bleu nuit
// en sombre, et le rouge d'erreur, 4,33 pour 1 en sombre et
// 3,68 pour 1 en clair. Aucune donnée réelle.
import 'dart:math' as math;

import 'package:connexion_prophetique/app_models.dart';
import 'package:connexion_prophetique/nouveau/modeles_librairie.dart';
import 'package:connexion_prophetique/nouveau/page_librairie.dart';
import 'package:connexion_prophetique/nouveau/palette.dart';
import 'package:connexion_prophetique/nouveau/service_librairie.dart';
import 'package:connexion_prophetique/nouveau/theme_sombre.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

class _FauxServiceLibrairie implements ServiceLibrairie {
  final _panier = <Book>[
    Book(
        id: 1,
        serverId: 'srv-1',
        title: 'Livre test un',
        author: 'Auteur test A',
        price: 1000,
        format: 'PDF',
        categorie: 'Prière',
        creeLe: DateTime.now().subtract(const Duration(days: 10))),
  ];

  @override
  Future<void> charger() async {}

  @override
  bool get aEchoue => false;

  @override
  List<Book> get livres => List.unmodifiable(_panier);

  @override
  bool estAchete(Book livre) => false;

  @override
  bool get estAdminGeneral => true;

  @override
  List<Book> get panier => List.unmodifiable(_panier);

  @override
  bool dansPanier(Book livre) => _panier.contains(livre);

  @override
  Future<void> ajouterAuPanier(Book livre) async {
    if (!dansPanier(livre)) _panier.add(livre);
  }

  @override
  Future<void> retirerDuPanier(Book livre) async {
    _panier.remove(livre);
  }

  @override
  Future<ActionAchat> acheter(Book livre) async {
    if (dansPanier(livre)) return ActionAchat.voirPanier;
    await ajouterAuPanier(livre);
    return ActionAchat.ajoute;
  }

  @override
  Future<void> partager(Book livre) async {}

  @override
  Future<void> publierLivre({
    required String titre,
    required String auteur,
    required int prixFcfa,
    String description = '',
    String format = '',
    String categorie = 'À classer',
    List<int>? fichierBytes,
    String? fichierNom,
  }) async {}

  @override
  Future<void> modifierLivre(
    Book livre, {
    required String titre,
    required String auteur,
    required int prixFcfa,
    String description = '',
    String format = '',
    String categorie = 'À classer',
    List<int>? fichierBytes,
    String? fichierNom,
  }) async {}

  @override
  Future<void> retirerLivre(Book livre) async {}
}

/// Monte la Librairie dans le thème sombre, comme la coquille :
/// seul le corps est enveloppé, la feuille reprend les thèmes
/// de l'appelant.
Future<void> _pomperSombre(
    WidgetTester tester, _FauxServiceLibrairie service) async {
  await tester.pumpWidget(MaterialApp(
    home: Theme(
      data: buildThemeSombre(),
      child: Scaffold(body: PageLibrairieNouvelle(service: service)),
    ),
  ));
  await tester.pump();
  await tester.pump();
}

/// Monte la Librairie en clair.
Future<void> _pomperClair(
    WidgetTester tester, _FauxServiceLibrairie service) async {
  await tester.pumpWidget(MaterialApp(
    home: Scaffold(body: PageLibrairieNouvelle(service: service)),
  ));
  await tester.pump();
  await tester.pump();
}

/// Fond de la feuille ouverte.
Color _fondFeuille(WidgetTester tester) =>
    tester.widget<BottomSheet>(find.byType(BottomSheet)).backgroundColor!;

/// Ouvre le formulaire et déclenche l'erreur de validation.
Future<Finder> _declencherErreur(WidgetTester tester) async {
  await tester.tap(find.byKey(const ValueKey('boutonAjouter')));
  await tester.pumpAndSettle();
  await tester.drag(
      find.byType(SingleChildScrollView).last, const Offset(0, -400));
  await tester.pump();
  await tester.tap(find.text('Publier'));
  await tester.pump();
  final erreur = find.textContaining('obligatoires');
  expect(erreur, findsOneWidget);
  return erreur;
}

double _luminance(Color couleur) {
  double f(double c) => c <= 0.03928
      ? c / 12.92
      : math.pow((c + 0.055) / 1.055, 2.4).toDouble();
  final r = f(couleur.r);
  final g = f(couleur.g);
  final b = f(couleur.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

double _contraste(Color a, Color b) {
  final haut = math.max(_luminance(a), _luminance(b));
  final bas = math.min(_luminance(a), _luminance(b));
  return (haut + 0.05) / (bas + 0.05);
}

/// Lit une couleur du thème dans le mode donné, comme le font
/// les contenus de feuilles.
Future<Color> _couleur(
  WidgetTester tester,
  Brightness mode,
  Color Function(BuildContext context) lecture,
) async {
  var lue = const Color(0x00000000);
  await tester.pumpWidget(
    MaterialApp(
      home: Theme(
        data: ThemeData(brightness: mode),
        child: Builder(
          builder: (context) {
            lue = lecture(context);
            return const SizedBox();
          },
        ),
      ),
    ),
  );
  return lue;
}

void main() {
  group('Feuilles, lot 3 du diagnostic', () {
    testWidgets('la feuille reprend le thème sombre de l\'appelant',
        (tester) async {
      var vue = Brightness.light;
      await tester.pumpWidget(MaterialApp(
        home: Theme(
          data: buildThemeSombre(),
          child: Scaffold(
            body: Builder(builder: (context) {
              return ElevatedButton(
                onPressed: () {
                  showModalBottomSheet<void>(
                    context: context,
                    builder: (ctx) {
                      vue = Theme.of(ctx).brightness;
                      return const SizedBox(height: 100);
                    },
                  );
                },
                child: const Text('Ouvrir'),
              );
            }),
          ),
        ),
      ));
      await tester.tap(find.text('Ouvrir'));
      await tester.pumpAndSettle();
      expect(vue, Brightness.dark);
    });

    testWidgets('recherche en sombre : fond sombre, titre clair',
        (tester) async {
      await _pomperSombre(tester, _FauxServiceLibrairie());
      await tester.tap(find.byKey(const ValueKey('champRecherche')));
      await tester.pumpAndSettle();
      expect(find.text('Rechercher un livre'), findsOneWidget);
      expect(_fondFeuille(tester), PaletteNouvelle.fondSombre);
      final titre = tester.widget<Text>(find.text('Rechercher un livre'));
      expect(titre.style?.color, PaletteNouvelle.encreSombre);
      final prix = tester
          .widgetList<Text>(find.text(fcfaLivre(1000)))
          .firstWhere((t) => t.style?.color != null);
      expect(prix.style?.color, PaletteNouvelle.or);
    });

    testWidgets('panier en sombre : fond carte sombre, total en or vif',
        (tester) async {
      await _pomperSombre(tester, _FauxServiceLibrairie());
      await tester.tap(find.byIcon(LucideIcons.shoppingBag).first);
      await tester.pumpAndSettle();
      expect(find.text('Panier'), findsOneWidget);
      expect(_fondFeuille(tester), PaletteNouvelle.carteSombre);
      final titre = tester.widget<Text>(find.text('Panier'));
      expect(titre.style?.color, PaletteNouvelle.encreSombre);
      expect(find.text('Total à régler'), findsOneWidget);
      final total = tester
          .widgetList<Text>(find.text(fcfaLivre(1000)))
          .firstWhere((t) =>
              t.style?.color == PaletteNouvelle.or &&
              t.style?.fontWeight == FontWeight.w800);
      expect(total.style?.color, PaletteNouvelle.or);
    });

    testWidgets('formulaire en sombre : Publier blanc, erreur rouge clair',
        (tester) async {
      await _pomperSombre(tester, _FauxServiceLibrairie());
      await tester.tap(find.byKey(const ValueKey('boutonAjouter')));
      await tester.pumpAndSettle();
      expect(find.text('Nouveau livre'), findsOneWidget);
      expect(_fondFeuille(tester), PaletteNouvelle.carteSombre);
      final titre = tester.widget<Text>(find.text('Nouveau livre'));
      expect(titre.style?.color, PaletteNouvelle.encreSombre);
      final publier = find.text('Publier');
      expect(
          DefaultTextStyle.of(tester.element(publier)).style.color,
          Colors.white);
      await tester.drag(
          find.byType(SingleChildScrollView).last, const Offset(0, -400));
      await tester.pump();
      await tester.tap(publier);
      await tester.pump();
      final erreur = find.textContaining('obligatoires');
      expect(erreur, findsOneWidget);
      expect(tester.widget<Text>(erreur).style?.color,
          const Color(0xFFE57373));
    });

    testWidgets('formulaire en clair : Publier blanc, erreur rouge foncé',
        (tester) async {
      await _pomperClair(tester, _FauxServiceLibrairie());
      final erreur = await _declencherErreur(tester);
      expect(_fondFeuille(tester), Colors.white);
      final titre = tester.widget<Text>(find.text('Nouveau livre'));
      expect(titre.style?.color, PaletteNouvelle.bleuNuit);
      expect(
          DefaultTextStyle.of(tester.element(find.text('Publier')))
              .style
              .color,
          Colors.white);
      expect(tester.widget<Text>(erreur).style?.color,
          const Color(0xFFB3261E));
    });

    testWidgets('recherche en clair : fond papier, titre bleu nuit',
        (tester) async {
      await _pomperClair(tester, _FauxServiceLibrairie());
      await tester.tap(find.byKey(const ValueKey('champRecherche')));
      await tester.pumpAndSettle();
      expect(_fondFeuille(tester), PaletteNouvelle.papier);
      final titre = tester.widget<Text>(find.text('Rechercher un livre'));
      expect(titre.style?.color, PaletteNouvelle.bleuNuit);
    });

    testWidgets('contenu sombre lisible sur les fonds sombres',
        (tester) async {
      final encre = await _couleur(
          tester, Brightness.dark, CouleursTheme.encre);
      final orTexte = await _couleur(
          tester, Brightness.dark, CouleursTheme.orTexte);
      final doux = await _couleur(
          tester, Brightness.dark, CouleursTheme.doux);
      expect(encre, PaletteNouvelle.encreSombre);
      expect(orTexte, PaletteNouvelle.or);
      expect(doux, PaletteNouvelle.douxSombre);
      for (final fond in [
        PaletteNouvelle.fondSombre,
        PaletteNouvelle.carteSombre
      ]) {
        expect(_contraste(encre, fond), greaterThan(4.5));
        expect(_contraste(orTexte, fond), greaterThan(4.5));
        expect(_contraste(doux, fond), greaterThan(4.5));
      }
      // Erreur du formulaire en sombre, rouge clair.
      expect(_contraste(const Color(0xFFE57373),
          PaletteNouvelle.carteSombre), greaterThan(4.5));
      // Libellé Publier, blanc sur bleu nuit.
      expect(_contraste(Colors.white, PaletteNouvelle.bleuNuit),
          greaterThan(4.5));
    });

    testWidgets('contenu clair lisible sur les fonds clairs',
        (tester) async {
      final encre = await _couleur(
          tester, Brightness.light, CouleursTheme.encre);
      final orTexte = await _couleur(
          tester, Brightness.light, CouleursTheme.orTexte);
      final doux = await _couleur(
          tester, Brightness.light, CouleursTheme.doux);
      expect(encre, PaletteNouvelle.bleuNuit);
      expect(orTexte, PaletteNouvelle.orFonce);
      expect(doux, const Color(0xFF54626F));
      for (final fond in [PaletteNouvelle.papier, Colors.white]) {
        expect(_contraste(encre, fond), greaterThan(4.5));
        expect(_contraste(orTexte, fond), greaterThan(4.5));
        expect(_contraste(doux, fond), greaterThan(4.5));
      }
      // Erreur du formulaire en clair, rouge foncé.
      expect(_contraste(const Color(0xFFB3261E), Colors.white),
          greaterThan(4.5));
    });

    test('ancien défaut : fond fixe clair contre contenu sombre',
        () {
      // Un fond fixe clair avec le contenu sombre de la
      // feuille donnerait un texte clair sur fond clair.
      // C'est ce que le rapport suggérait, il ne faut pas
      // l'appliquer.
      expect(
          _contraste(
              PaletteNouvelle.encreSombre, PaletteNouvelle.papier),
          lessThan(4.5));
      expect(
          _contraste(PaletteNouvelle.encreSombre, Colors.white),
          lessThan(4.5));
      expect(
          _contraste(
              PaletteNouvelle.or, PaletteNouvelle.papier),
          lessThan(4.5));
    });
  });
}
