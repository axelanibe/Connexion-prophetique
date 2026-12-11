// Verset du jour et plan de lecture, 10 déc. 2026 : la carte
// Prière du jour tourne sur 26 versets selon le jour de
// l'année, dans la langue de l'application, et la page des
// 365 jours met le jour courant en évidence.
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:connexion_prophetique/bible.dart';
import 'package:connexion_prophetique/parcours_bible.dart';

const _nomsFr = [
  'Genèse', 'Exode', 'Lévitique', 'Nombres', 'Deutéronome',
  'Josué', 'Juges', 'Ruth', '1 Samuel', '2 Samuel',
  '1 Rois', '2 Rois', '1 Chroniques', '2 Chroniques', 'Esdras',
  'Néhémie', 'Esther', 'Job', 'Psaumes', 'Proverbes',
  'Ecclésiaste', 'Cantique des cantiques', 'Ésaïe', 'Jérémie', 'Lamentations',
  'Ézéchiel', 'Daniel', 'Osée', 'Joël', 'Amos',
  'Abdias', 'Jonas', 'Michée', 'Nahum', 'Habacuc',
  'Sophonie', 'Aggée', 'Zacharie', 'Malachie', 'Matthieu',
  'Marc', 'Luc', 'Jean', 'Actes', 'Romains',
  '1 Corinthiens', '2 Corinthiens', 'Galates', 'Éphésiens', 'Philippiens',
  'Colossiens', '1 Thessaloniciens', '2 Thessaloniciens', '1 Timothée', '2 Timothée',
  'Tite', 'Philémon', 'Hébreux', 'Jacques', '1 Pierre',
  '2 Pierre', '1 Jean', '2 Jean', '3 Jean', 'Jude',
  'Apocalypse',
];

List<String> _nomsEn(List<String> fr) {
  final en = List<String>.of(fr);
  en[0] = 'Genesis';
  en[23] = 'Jeremiah';
  return en;
}

String _bibleTestJson() {
  // Chapitres et versets juste assez nombreux pour contenir
  // les 26 versets du jour, sinon dailyVerse retombe sur
  // Psaume 23:1.
  final maxChapitre = List.filled(66, 1);
  final maxVerset = List.filled(66, 1);
  for (final ref in kDailyVerses) {
    if (ref[1] > maxChapitre[ref[0]]) maxChapitre[ref[0]] = ref[1];
    if (ref[2] > maxVerset[ref[0]]) maxVerset[ref[0]] = ref[2];
  }

  Map<String, dynamic> langue(List<String> noms) {
    final books = <Map<String, dynamic>>[];
    for (var i = 0; i < 66; i++) {
      final chapters = List.generate(
        maxChapitre[i],
        (c) => List.generate(maxVerset[i],
            (v) => 'Parole de ${noms[i]} ${c + 1}:${v + 1}.'),
      );
      books.add({'name': noms[i], 'chapters': chapters});
    }
    return {'books': books};
  }

  return jsonEncode({
    'fr': langue(_nomsFr),
    'en': langue(_nomsEn(_nomsFr)),
  });
}

void main() {
  test('verset du jour, la référence suit la langue', () async {
    TestWidgetsFlutterBinding.ensureInitialized();
    final bibleJson = _bibleTestJson();
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
        .setMockMessageHandler('flutter/assets', (ByteData? message) async {
      if (message == null) return null;
      final cle = utf8.decode(message.buffer.asUint8List());
      if (cle == 'assets/bible.json') {
        return ByteData.sublistView(utf8.encode(bibleJson));
      }
      final reel = File('build/unit_test_assets/$cle');
      if (reel.existsSync()) {
        return ByteData.sublistView(reel.readAsBytesSync());
      }
      return null;
    });
    final svc = BibleService.instance;
    await svc.load();
    expect(svc.loaded, isTrue);
    // 10 déc. 2026, jour 343, 343 % 26 = 5 : Jérémie 29:11.
    final ref = svc.dailyVerse('fr', date: DateTime(2026, 12, 10));
    expect([ref.book, ref.chapter, ref.verse], [23, 29, 11]);
    expect(ref.text, contains('Jérémie'));
    expect(svc.label('fr', 23, 29, 11), 'Jérémie 29:11');
    expect(svc.label('en', 23, 29, 11), 'Jeremiah 29:11');
    final refEn = svc.dailyVerse('en', date: DateTime(2026, 12, 10));
    expect([refEn.book, refEn.chapter, refEn.verse], [23, 29, 11]);
    expect(refEn.text, contains('Jeremiah'));
  });

  testWidgets('parcours, le jour courant est mis en évidence',
      (tester) async {
    await tester.pumpWidget(MaterialApp(
      home: ParcoursBiblePage(
        lang: 'fr',
        joursLus: {1},
        jourCourant: 2,
        onBasculerJour: (jour) {},
        onOuvrirChapitre: (livre, chapitre) {},
        chapitresParLivre: const [2, 1],
        nomsLivres: const ['Genèse', 'Exode'],
      ),
    ));
    await tester.pumpAndSettle();
    expect(find.text("Jour 2 · Aujourd'hui"), findsOneWidget);
    expect(find.text('Exode 1'), findsOneWidget);
  });
}
