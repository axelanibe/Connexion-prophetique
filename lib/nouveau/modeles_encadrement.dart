// Encadrement spirituel, 9 déc. 2026 : modèles de
// l'affectation d'un responsable à un membre. Aucune donnée
// inventée : les noms, dates et notes viennent du serveur.
import '../i18n.dart';

/// Mon responsable affecté, GET /encadrement.
class ResponsableEncadrement {
  const ResponsableEncadrement({
    required this.affectationId,
    required this.responsableId,
    required this.nom,
    this.dateDebut,
  });
  final String affectationId;
  final String responsableId;
  final String nom;
  final DateTime? dateDebut;

  factory ResponsableEncadrement.depuisJson(Map<String, dynamic> j) =>
      ResponsableEncadrement(
        affectationId: (j['id'] ?? '').toString(),
        responsableId: (j['responsable_id'] ?? '').toString(),
        nom: (j['responsable_nom'] ?? '').toString(),
        dateDebut: DateTime.tryParse((j['date_debut'] ?? '').toString()),
      );
}

/// Un jeune que j'encadre, GET /encadrement, mes_jeunes.
class JeuneEncadre {
  const JeuneEncadre({
    required this.affectationId,
    required this.jeuneId,
    required this.nom,
    this.dernierContact,
    this.note = '',
  });
  final String affectationId;
  final String jeuneId;
  final String nom;
  final DateTime? dernierContact;
  final String note;

  factory JeuneEncadre.depuisJson(Map<String, dynamic> j) => JeuneEncadre(
        affectationId: (j['id'] ?? '').toString(),
        jeuneId: (j['jeune_id'] ?? '').toString(),
        nom: (j['jeune_nom'] ?? '').toString(),
        dernierContact:
            DateTime.tryParse((j['dernier_contact_le'] ?? '').toString()),
        note: (j['note'] ?? '').toString(),
      );
}

/// Un membre dans la liste de la structure,
/// GET /admin/encadrement.
class MembreEncadrement {
  const MembreEncadrement({
    required this.id,
    required this.nom,
    this.matricule = '',
    this.etablissement = '',
    this.affectationId,
    this.responsableId,
    this.responsableNom = '',
    this.demandeLe,
    this.dernierContact,
    this.note = '',
  });
  final String id;
  final String nom;
  final String matricule;
  final String etablissement;
  final String? affectationId;
  final String? responsableId;
  final String responsableNom;
  final DateTime? demandeLe;
  final DateTime? dernierContact;
  final String note;

  /// Vrai quand un responsable est affecté.
  bool get estSuivi => responsableId != null && responsableId!.isNotEmpty;

  /// Vrai quand le membre a demandé un responsable et
  /// n'en a pas encore.
  bool get aDemande => !estSuivi && demandeLe != null;

  factory MembreEncadrement.depuisJson(Map<String, dynamic> j) =>
      MembreEncadrement(
        id: (j['id'] ?? '').toString(),
        nom: (j['nom_complet'] ?? '').toString(),
        matricule: (j['matricule'] ?? '').toString(),
        etablissement: (j['etablissement'] ?? '').toString(),
        affectationId: (j['affectation_id'] as Object?)?.toString(),
        responsableId: (j['responsable_id'] as Object?)?.toString(),
        responsableNom: (j['responsable_nom'] ?? '').toString(),
        demandeLe: j['demande_le'] == null
            ? null
            : DateTime.tryParse(j['demande_le'].toString()),
        dernierContact:
            DateTime.tryParse((j['dernier_contact_le'] ?? '').toString()),
        note: (j['note'] ?? '').toString(),
      );
}

/// Un candidat responsable dans la feuille d'affectation,
/// cherché par nom ou matricule, GET /moi/membres/recherche.
class CandidatResponsable {
  const CandidatResponsable({
    required this.id,
    required this.nom,
    this.matricule = '',
    this.etablissement = '',
  });
  final String id;
  final String nom;
  final String matricule;
  final String etablissement;

  factory CandidatResponsable.depuisJson(Map<String, dynamic> j) =>
      CandidatResponsable(
        id: (j['id'] ?? '').toString(),
        nom: (j['nom_complet'] ?? '').toString(),
        matricule: (j['matricule'] ?? '').toString(),
        etablissement: (j['etablissement'] ?? '').toString(),
      );
}

/// Initiales d'un nom, pour les avatars de la liste.
String initialesEncadrement(String nom) {
  final parties =
      nom.trim().split(RegExp(r'\s+')).where((e) => e.isNotEmpty).take(2);
  final lettres =
      parties.map((e) => e[0]).join().toUpperCase();
  return lettres.isEmpty ? '?' : lettres;
}

/// Date courte jj/mm/aaaa, comme sur les demandes de prière.
String dateCourteEncadrement(DateTime? date) {
  if (date == null) return '';
  final j = date.day.toString().padLeft(2, '0');
  final m = date.month.toString().padLeft(2, '0');
  return '$j/$m/${date.year}';
}

/// Libellé du compteur de jeunes suivis par un responsable.
String jeunesSuivisPar(int n) =>
    'Suit $n ${n == 1 ? tr('jeune') : tr('jeunes')}';
