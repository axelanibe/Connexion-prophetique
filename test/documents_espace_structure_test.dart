// Tests de la fonction Documents, version 2, 9 déc. 2026 :
// modèle, parseur de marqueurs, modèles neutres, écran avec
// double entrée, filtres, recherche, feuille de lecture,
// publication d'un brouillon. Aucune donnée réelle, que des
// exemples de test.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/nouveau/modeles_t9.dart';
import 'package:connexion_prophetique/nouveau/page_espace_admin.dart';

import 'nouveau_t18_test.dart' show FauxServiceT18;

void main() {
  Future<void> telephone(WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
  }

  group('modèle DocumentStructure', () {
    test('depuisJson, nouveaux champs et valeurs par défaut', () {
      final d = DocumentStructure.depuisJson({
        'id': 'd1',
        'titre': 'Rapport',
        'type': 'Budget',
        'statut': 'brouillon',
        'signataire': 'Trésorier',
        'visibilite': 'bureau',
        'contenu': '## Titre\n\nTexte.',
        'ref': 'BN-2026-001',
        'vues': 4,
        'publie_le': '2026-12-09T10:00:00Z',
      });
      expect(d.type, 'Budget');
      expect(d.estBrouillon, isTrue);
      expect(d.signataire, 'Trésorier');
      expect(d.visibilite, 'bureau');
      expect(d.ref, 'BN-2026-001');
      expect(d.vues, 4);
      expect(d.publieLe?.year, 2026);
      final defaut = DocumentStructure.depuisJson({'id': 'd2', 'titre': 'X'});
      expect(defaut.type, 'Rapport');
      expect(defaut.statut, 'publie');
      expect(defaut.estBrouillon, isFalse);
      expect(defaut.signataire, 'Secrétaire général');
      expect(defaut.visibilite, 'membres');
      expect(defaut.vues, 0);
    });

    test('parseur de marqueurs, h2, puce, décision, paragraphe', () {
      final blocs = decouperContenuDocument(
        '## Titre\n\nUn paragraphe **gras** et _italique_.\n- Une puce\n> DÉCISION ADOPTÉE : on publie.\n',
      );
      expect(
        blocs.map((b) => b.kind).toList(),
        ['h2', 'paragraphe', 'puce', 'decision'],
      );
      expect(blocs[0].texte, 'Titre');
      expect(blocs[2].texte, 'Une puce');
      expect(blocs[3].texte, 'on publie.');
      expect(decouperContenuDocument(''), isEmpty);
      expect(decouperContenuDocument('\n\n  \n'), isEmpty);
    });

    test('segments riches, gras et italique', () {
      final segments = decouperRiche('Un **mot gras** et _un mot doux_.');
      expect(
        segments.map((s) => s.texte).toList(),
        ['Un ', 'mot gras', ' et ', 'un mot doux', '.'],
      );
      expect(segments[1].gras, isTrue);
      expect(segments[3].italique, isTrue);
    });

    test('modèles neutres, sans chiffres ni dates ni noms', () {
      for (final type in typesDocument) {
        final modele = modeleDocument(type);
        expect(modele, contains('## '));
        expect(modele.contains('€'), isFalse);
        expect(modele.contains('2026'), isFalse);
        expect(modele.contains('2027'), isFalse);
      }
      expect(typesDocument.length, 6);
      expect(signatairesDocument.length, 4);
    });

    test('couleurs de type, une par type', () {
      for (final type in typesDocument) {
        expect(couleursTypeDocument[type], isNotNull);
      }
      expect(
        couleursTypeDocument.values.map((c) => c.$1).toSet().length,
        typesDocument.length,
      );
    });
  });

  group('écran Documents, version 2', () {
    testWidgets('formulaire de rédaction présent, titre obligatoire',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDocumentsAdmin(service: FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      expect(find.text('Titre du document'), findsOneWidget);
      expect(find.text('Publier le document'), findsOneWidget);
      await tester.ensureVisible(find.text('Publier le document'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Publier le document'));
      await tester.pumpAndSettle();
      expect(find.text('Le titre est obligatoire.'), findsOneWidget);
    });

    testWidgets('publier avec un titre, message de confirmation',
        (tester) async {
      await telephone(tester);
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(
            body: PageDocumentsAdmin(service: FauxServiceT18()),
          ),
        ),
      );
      await tester.pumpAndSettle();
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.labelText == 'Titre du document',
        ),
        'Rapport de test',
      );
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Rédigez le document…',
        ),
        '## Section\n\nContenu de test.',
      );
      await tester.ensureVisible(find.text('Publier le document'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Publier le document'));
      await tester.pumpAndSettle();
      expect(find.text('Document publié.'), findsOneWidget);
    });

    testWidgets('filtres et recherche sur les publiés', (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      service.documents = const [
        DocumentStructure(id: 'd1', titre: 'Rapport annuel', type: 'Rapport'),
        DocumentStructure(
          id: 'd2',
          titre: 'Budget 2026',
          type: 'Budget',
          statut: 'brouillon',
        ),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageDocumentsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Documents publiés (2)'));
      await tester.pumpAndSettle();
      expect(find.text('Rapport annuel'), findsOneWidget);
      expect(find.text('Budget 2026'), findsOneWidget);
      await tester.tap(find.text('Brouillons'));
      await tester.pumpAndSettle();
      expect(find.text('Rapport annuel'), findsNothing);
      expect(find.text('Budget 2026'), findsOneWidget);
      await tester.tap(find.text('Tous'));
      await tester.pumpAndSettle();
      await tester.enterText(
        find.byWidgetPredicate(
          (w) =>
              w is TextField &&
              w.decoration?.hintText == 'Rechercher un document…',
        ),
        'annuel',
      );
      await tester.pumpAndSettle();
      expect(find.text('Rapport annuel'), findsOneWidget);
      expect(find.text('Budget 2026'), findsNothing);
    });

    testWidgets('feuille de lecture, bascule PDF et Modifier',
        (tester) async {
      await telephone(tester);
      final service = FauxServiceT18();
      service.documents = const [
        DocumentStructure(
          id: 'd1',
          titre: 'Rapport annuel',
          type: 'Rapport',
          contenu: '## Section\n\nContenu de test.',
          ref: 'BN-2026-001',
        ),
      ];
      await tester.pumpWidget(
        MaterialApp(
          home: Scaffold(body: PageDocumentsAdmin(service: service)),
        ),
      );
      await tester.pumpAndSettle();
      await tester.tap(find.text('Documents publiés (1)'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Rapport annuel'));
      await tester.pumpAndSettle();
      expect(find.text('Lecture mobile'), findsOneWidget);
      expect(find.text('Aperçu PDF officiel'), findsOneWidget);
      expect(find.text('Section'), findsOneWidget);
      await tester.tap(find.text('Aperçu PDF officiel'));
      await tester.pumpAndSettle();
      expect(find.text('CONNEXION PROPHÉTIQUE'), findsOneWidget);
      expect(find.text('Cachet numérique vérifié'), findsOneWidget);
      expect(find.text('Modifier'), findsOneWidget);
      expect(find.text('Télécharger PDF'), findsOneWidget);
    });
  });
}
