import 'package:flutter/material.dart';

/// Texte riche minimal du studio actualités, 28 nov. 2026 :
/// **gras**, _italique_ et listes « - », rendus en « • ».
/// Le reste reste du texte brut, jamais interprété.
TextSpan texteRiche(String texte, TextStyle style) {
  final enfants = <TextSpan>[];
  for (final ligne in texte.split('\n')) {
    final contenu =
        ligne.startsWith('- ') ? '• ${ligne.substring(2)}' : ligne;
    enfants.addAll(_segmentsRiche(contenu, style));
    enfants.add(const TextSpan(text: '\n'));
  }
  if (enfants.isNotEmpty) enfants.removeLast();
  return TextSpan(children: enfants);
}

List<TextSpan> _segmentsRiche(String ligne, TextStyle style) {
  final spans = <TextSpan>[];
  var i = 0;
  while (i < ligne.length) {
    final grasDebut = ligne.indexOf('**', i);
    final italDebut = _indiceItalique(ligne, i);
    int debut;
    bool estGras;
    if (grasDebut >= 0 && (italDebut < 0 || grasDebut <= italDebut)) {
      debut = grasDebut;
      estGras = true;
    } else if (italDebut >= 0) {
      debut = italDebut;
      estGras = false;
    } else {
      spans.add(TextSpan(text: ligne.substring(i), style: style));
      break;
    }
    if (debut > i) {
      spans.add(TextSpan(text: ligne.substring(i, debut), style: style));
    }
    final marqueur = estGras ? '**' : '_';
    final fin = ligne.indexOf(marqueur, debut + marqueur.length);
    if (fin < 0) {
      spans.add(TextSpan(text: ligne.substring(debut), style: style));
      break;
    }
    spans.add(TextSpan(
      text: ligne.substring(debut + marqueur.length, fin),
      style: estGras
          ? style.copyWith(fontWeight: FontWeight.w700)
          : style.copyWith(fontStyle: FontStyle.italic),
    ));
    i = fin + marqueur.length;
  }
  return spans;
}

/// Premier « _ » qui ouvre une italique : en début de ligne
/// ou après un espace, pour ne pas couper un mot souligné.
int _indiceItalique(String ligne, int depuis) {
  var j = ligne.indexOf('_', depuis);
  while (j >= 0) {
    if (j == 0 || ligne[j - 1] == ' ') return j;
    j = ligne.indexOf('_', j + 1);
  }
  return -1;
}
