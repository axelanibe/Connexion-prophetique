// Notes personnelles sur les versets, lot 5, 11 déc. 2026,
// maquette validée. Notes privées sur le compte, tous
// appareils, distinctes des favoris et surlignages de
// BibleSync : le serveur conserve la référence du verset
// (livre, chapitre, verset, langue) et le texte de la note,
// jamais le texte du verset, relu dans la Bible embarquée
// selon la langue, Louis Segond en français, King James
// en anglais. Une note par verset et par langue.
import 'api.dart';

/// Longueur maximale du texte d'une note, même borne que
/// le serveur, qui reste le contrôle qui fait foi.
const int longueurMaxNoteBible = 4000;

/// Une note personnelle sur un verset.
class NoteBible {
  const NoteBible({
    required this.id,
    required this.livre,
    required this.chapitre,
    required this.verset,
    required this.langue,
    required this.texte,
    this.creeLe,
    this.modifieLe,
  });

  final String id;
  final int livre;
  final int chapitre;
  final int verset;
  final String langue;
  final String texte;
  final DateTime? creeLe;
  final DateTime? modifieLe;

  /// Clé du verset noté, pour le repère doré en lecture.
  String get cleVerset => '$langue:$livre:$chapitre:$verset';

  static NoteBible? depuisJson(Map<String, dynamic> json) {
    final id = json['id'];
    final livre = json['livre'];
    final chapitre = json['chapitre'];
    final verset = json['verset'];
    final langue = json['langue'];
    final texte = json['texte'];
    if (id is! String || id.isEmpty) return null;
    if (livre is! int || livre < 0 || livre > 65) return null;
    if (chapitre is! int || chapitre < 1 || chapitre > 150) return null;
    if (verset is! int || verset < 1 || verset > 176) return null;
    if (langue != 'fr' && langue != 'en') return null;
    if (texte is! String || texte.trim().isEmpty) return null;
    return NoteBible(
      id: id,
      livre: livre,
      chapitre: chapitre,
      verset: verset,
      langue: langue as String,
      texte: texte,
      creeLe: DateTime.tryParse('${json['cree_le']}'),
      modifieLe: DateTime.tryParse('${json['modifie_le']}'),
    );
  }
}

/// Minuscules sans accents, pour la recherche dans Mes notes.
String normaliserRechercheNote(String texte) {
  const accents = {
    'à': 'a',
    'á': 'a',
    'â': 'a',
    'ä': 'a',
    'ã': 'a',
    'å': 'a',
    'è': 'e',
    'é': 'e',
    'ê': 'e',
    'ë': 'e',
    'ì': 'i',
    'í': 'i',
    'î': 'i',
    'ï': 'i',
    'ò': 'o',
    'ó': 'o',
    'ô': 'o',
    'ö': 'o',
    'õ': 'o',
    'ù': 'u',
    'ú': 'u',
    'û': 'u',
    'ü': 'u',
    'ç': 'c',
    'ñ': 'n',
    'ÿ': 'y',
    'œ': 'oe',
    'æ': 'ae',
  };
  final bas = texte.toLowerCase();
  final sortie = StringBuffer();
  for (final c in bas.split('')) {
    sortie.write(accents[c] ?? c);
  }
  return sortie.toString();
}

/// Recherche dans Mes notes : texte de la note, référence
/// (chapitre:verset) et nom du livre, sans accents.
/// Requête vide, toutes les notes, ordre inchangé.
List<NoteBible> filtrerNotesBible(
  List<NoteBible> notes,
  String requete,
  String Function(NoteBible note) nomLivre,
) {
  final q = normaliserRechercheNote(requete.trim());
  if (q.isEmpty) return List.of(notes);
  return [
    for (final note in notes)
      if (normaliserRechercheNote(note.texte).contains(q) ||
          normaliserRechercheNote(
                  '${nomLivre(note)} ${note.chapitre}:${note.verset}')
              .contains(q))
        note,
  ];
}

/// Contrat du service des notes, pour la page Bible et ses
/// tests. L'implémentation réelle passe par le compte.
abstract class ServiceNotesBible {
  /// Vrai quand un membre est connecté, condition des notes
  /// privées sur le compte.
  bool get connecte;

  /// Toutes mes notes, plus récentes d'abord.
  Future<List<NoteBible>> mesNotes();

  /// Crée ou remplace ma note pour ce verset et cette langue.
  Future<NoteBible> enregistrer({
    required int livre,
    required int chapitre,
    required int verset,
    required String langue,
    required String texte,
  });

  /// Modifie le texte d'une de mes notes.
  Future<NoteBible> modifier(String id, String texte);

  /// Supprime une de mes notes, définitivement.
  Future<void> supprimer(String id);
}

/// Implémentation réelle, sur les routes /moi/notes-bible.
class ServiceNotesBibleReel implements ServiceNotesBible {
  @override
  bool get connecte => api.isConnected;

  @override
  Future<List<NoteBible>> mesNotes() async {
    final brutes = await api.fetchNotesBible();
    final notes = [
      for (final brute in brutes)
        if (NoteBible.depuisJson(brute) case final note?) note,
    ];
    notes.sort((a, b) =>
        (b.modifieLe ?? DateTime(0)).compareTo(a.modifieLe ?? DateTime(0)));
    return notes;
  }

  @override
  Future<NoteBible> enregistrer({
    required int livre,
    required int chapitre,
    required int verset,
    required String langue,
    required String texte,
  }) async {
    final brute = await api.enregistrerNoteBible(
      livre: livre,
      chapitre: chapitre,
      verset: verset,
      langue: langue,
      texte: texte.trim(),
    );
    final note = NoteBible.depuisJson(brute);
    if (note == null) {
      throw StateError('Note enregistrée illisible.');
    }
    return note;
  }

  @override
  Future<NoteBible> modifier(String id, String texte) async {
    final brute = await api.modifierNoteBible(id, texte.trim());
    final note = NoteBible.depuisJson(brute);
    if (note == null) {
      throw StateError('Note modifiée illisible.');
    }
    return note;
  }

  @override
  Future<void> supprimer(String id) => api.supprimerNoteBible(id);
}
