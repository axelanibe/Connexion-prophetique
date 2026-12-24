import 'dart:io';
import 'package:flutter_test/flutter_test.dart';
void main() {
  test('motifs retirés partout, jeux millions', () {
    for (final f in ['lib/nouveau/smart.dart','lib/nouveau/page_accueil.dart','lib/nouveau/lecteur_quiz.dart','lib/nouveau/page_jeux_bibliques.dart']) {
      expect(File(f).readAsStringSync(), isNot(contains('MotifCercles')), reason: f);
    }
    final quiz = File('lib/nouveau/lecteur_quiz.dart').readAsStringSync();
    expect(quiz, contains('_secondes = 30'));
    expect(quiz, contains('Colors.green.shade700'));
    expect(quiz, contains('Colors.red.shade700'));
    expect(quiz, contains('fromLTRB(20, 8, 20, 128)'));
  });
}
