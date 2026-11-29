// Vue membre Mes résultats scolaires, 9 points, point 4,
// 28 nov. 2026. Lecture seule : moyennes par trimestre, pour
// moi seulement, et pour mes enfants, par le lien parent
// validé. Le bulletin montre les moyennes par matière, le rang
// et la moyenne générale, téléchargeable. Aucune écriture ici.
import 'dart:convert';

import 'package:flutter/material.dart';

import '../api.dart';
import '../print_doc.dart';
import 'grille.dart';
import 'modeles_profil.dart';
import 'modeles_t18.dart';
import 'palette.dart';

class PageMesResultatsScolaires extends StatefulWidget {
  const PageMesResultatsScolaires({super.key});

  @override
  State<PageMesResultatsScolaires> createState() =>
      _PageMesResultatsScolairesState();
}

class _PageMesResultatsScolairesState
    extends State<PageMesResultatsScolaires> {
  var _charge = false;
  var _erreur = false;
  List<SuiviScolaire> _suivis = [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    setState(() {
      _charge = false;
      _erreur = false;
    });
    try {
      final lignes = await api.fetchMesSuivisScolaires();
      if (!mounted) return;
      setState(() {
        _suivis = [for (final l in lignes) SuiviScolaire.depuisJson(l)];
        _charge = true;
      });
    } catch (_) {
      if (mounted) {
        setState(() {
          _charge = true;
          _erreur = true;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
        Grille.margePage,
        Grille.margePage,
        Grille.margePage,
        Grille.basPage + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        const Text(
          'Mes résultats scolaires',
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: PaletteNouvelle.bleuNuit,
          ),
        ),
        const SizedBox(height: 4),
        const Text(
          'Mes moyennes par trimestre, pour moi seulement.',
          style: TextStyle(color: Colors.black54),
        ),
        const SizedBox(height: Grille.section),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_suivis.isEmpty)
          const _Vide('Aucun résultat scolaire.')
        else
          for (final s in _suivis)
            Card(
              color: Colors.white,
              margin: const EdgeInsets.only(bottom: Grille.tuile),
              child: ListTile(
                title: Text(
                  s.estEnfant ? '${s.membreNom} (mon enfant)' : s.membreNom,
                ),
                subtitle: Text(
                  [
                    s.classeAffichee,
                    if (s.serie.isNotEmpty) 'Série ${s.serie}',
                    s.anneeScolaire,
                    if (s.moyenneAnnuelle != null)
                      'Moyenne annuelle : ${s.moyenneAnnuelle}',
                    if (s.rang != null) 'Rang : ${s.rang}',
                  ].join(' · '),
                ),
                trailing: const Icon(
                  Icons.chevron_right,
                  color: Colors.grey,
                ),
                onTap: () => Navigator.of(context).push(
                  MaterialPageRoute(
                    builder: (_) => _PageBulletin(suivi: s),
                  ),
                ),
              ),
            ),
      ],
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: ListTile(title: Text(texte)),
    );
  }
}

class _Erreur extends StatelessWidget {
  const _Erreur({required this.reessayer});
  final VoidCallback reessayer;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: ListTile(
        title: const Text('Chargement impossible.'),
        subtitle: const Text('Vérifiez votre connexion, puis réessayez.'),
        trailing: TextButton(
          onPressed: reessayer,
          child: const Text('Réessayer'),
        ),
      ),
    );
  }
}

/// Bulletin d'un suivi : moyennes par matière, rang et
/// moyenne générale pondérée, téléchargeable en CSV.
class _PageBulletin extends StatefulWidget {
  const _PageBulletin({required this.suivi});
  final SuiviScolaire suivi;

  @override
  State<_PageBulletin> createState() => _PageBulletinState();
}

class _PageBulletinState extends State<_PageBulletin> {
  var _charge = false;
  List<MatiereScolaire> _matieres = [];
  List<AbsenceScolaire> _absences = [];
  List<NoteDevoir> _notes = [];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final lignes = await api.fetchMesMatieresSuivi(widget.suivi.id);
      final absences = await api.fetchMesAbsencesSuivi(widget.suivi.id);
      final notes = await api.fetchMesNotesSuivi(widget.suivi.id);
      if (mounted) {
        setState(() {
          _matieres = [
            for (final l in lignes) MatiereScolaire.depuisJson(l),
          ];
          _absences = [
            for (final l in absences) AbsenceScolaire.depuisJson(l),
          ];
          _notes = [for (final l in notes) NoteDevoir.depuisJson(l)];
          _charge = true;
        });
      }
    } catch (_) {
      if (mounted) setState(() => _charge = true);
    }
  }

  double? get _moyenneGenerale {
    if (_matieres.isEmpty) return null;
    var somme = 0.0;
    var coefficients = 0.0;
    for (final m in _matieres) {
      somme += m.moyenne * m.coefficient;
      coefficients += m.coefficient;
    }
    if (coefficients == 0) return null;
    return somme / coefficients;
  }

  Future<void> _telecharger() async {
    final s = widget.suivi;
    final generale = _moyenneGenerale;
    final csv = construireCsv(
      const ['Matière', 'Moyenne', 'Coefficient'],
      [
        for (final m in _matieres) [m.matiere, m.moyenne, m.coefficient],
        [],
        ['Moyenne générale', generale?.toStringAsFixed(2) ?? '', ''],
        ['Rang', s.rang, ''],
        ['Moyenne annuelle', s.moyenneAnnuelle, ''],
        ['Classe', s.classeAffichee, ''],
        ['Année scolaire', s.anneeScolaire, ''],
        [],
        ['Absences'],
        ['Date', 'Motif', 'Justifiée'],
        for (final a in _absences)
          [
            afficherDate(a.dateAbsence),
            a.motif ?? '',
            a.justifiee ? 'Oui' : 'Non',
          ],
        [],
        ['Notes'],
        ['Matière', 'Type', 'Note', 'Date', 'Coefficient'],
        for (final n in _notes)
          [
            n.matiere,
            n.libelleType,
            n.note,
            afficherDate(n.dateNote),
            n.coefficient,
          ],
      ],
    );
    await downloadBytesFile(
      'bulletin-${s.matricule}-${s.anneeScolaire}.csv',
      utf8.encode(csv),
      'text/csv',
    );
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Bulletin téléchargé.')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.suivi;
    final generale = _moyenneGenerale;
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      appBar: AppBar(
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
        title: const Text('Bulletin'),
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
          Grille.margePage,
          Grille.margePage,
          Grille.margePage,
          Grille.basPage + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          Text(
            s.membreNom,
            style: const TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            [
              s.classeAffichee,
              if (s.serie.isNotEmpty) 'Série ${s.serie}',
              s.anneeScolaire,
            ].join(' · '),
            style: const TextStyle(color: Colors.black54),
          ),
          const SizedBox(height: Grille.section),
          Card(
            color: Colors.white,
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                children: [
                  _LigneBulletin(
                    'Trimestre 1',
                    s.moyenneT1?.toString() ?? 'Non renseignée',
                  ),
                  _LigneBulletin(
                    'Trimestre 2',
                    s.moyenneT2?.toString() ?? 'Non renseignée',
                  ),
                  _LigneBulletin(
                    'Trimestre 3',
                    s.moyenneT3?.toString() ?? 'Non renseignée',
                  ),
                  _LigneBulletin(
                    'Moyenne annuelle',
                    s.moyenneAnnuelle?.toString() ?? 'Non calculée',
                  ),
                  _LigneBulletin(
                    'Moyenne générale',
                    generale == null
                        ? 'Non calculée'
                        : generale.toStringAsFixed(2),
                  ),
                  _LigneBulletin(
                    'Rang',
                    s.rang?.toString() ?? 'Non renseigné',
                  ),
                  if (s.examen)
                    _LigneBulletin(
                      'Examen ${s.typeExamen}',
                      s.resultatExamen,
                    ),
                ],
              ),
            ),
          ),
          const SizedBox(height: Grille.section),
          const Text(
            'Moyennes par matière',
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_matieres.isEmpty)
            const _Vide('Aucune moyenne par matière.')
          else
            for (final m in _matieres)
              Card(
                color: Colors.white,
                margin: const EdgeInsets.only(bottom: Grille.tuile),
                child: ListTile(
                  title: Text(m.matiere),
                  subtitle: Text(
                    'Coefficient ${m.coefficient}',
                  ),
                  trailing: Text(
                    '${m.moyenne}',
                    style: const TextStyle(
                      fontWeight: FontWeight.w800,
                      fontSize: 16,
                    ),
                  ),
                ),
              ),
          const SizedBox(height: Grille.section),
          const Text(
            'Absences',
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_absences.isEmpty)
            const _Vide('Aucune absence.')
          else
            for (final a in _absences)
              Card(
                color: Colors.white,
                margin: const EdgeInsets.only(bottom: Grille.tuile),
                child: ListTile(
                  title: Text(afficherDate(a.dateAbsence)),
                  subtitle: Text(a.motif ?? ''),
                  trailing: Text(
                    a.justifiee ? 'Justifiée' : 'Non justifiée',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
              ),
          const SizedBox(height: Grille.section),
          const Text(
            'Notes',
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_notes.isEmpty)
            const _Vide('Aucune note.')
          else
            for (final n in _notes)
              Card(
                color: Colors.white,
                margin: const EdgeInsets.only(bottom: Grille.tuile),
                child: ListTile(
                  title: Text('${n.matiere} · ${n.libelleType}'),
                  subtitle: Text(
                    '${afficherDate(n.dateNote)} · Coefficient ${n.coefficient}',
                  ),
                  trailing: Text(
                    '${n.note}',
                    style: const TextStyle(
                      fontWeight: FontWeight.w800,
                      fontSize: 16,
                    ),
                  ),
                ),
              ),
          const SizedBox(height: Grille.section),
          SizedBox(
            width: double.infinity,
            height: 52,
            child: FilledButton.icon(
              onPressed: _telecharger,
              icon: const Icon(Icons.file_download_outlined, size: 18),
              label: const Text('Télécharger le bulletin'),
            ),
          ),
        ],
      ),
    );
  }
}

class _LigneBulletin extends StatelessWidget {
  const _LigneBulletin(this.libelle, this.valeur);
  final String libelle;
  final String valeur;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(libelle),
          Text(
            valeur,
            style: const TextStyle(fontWeight: FontWeight.w700),
          ),
        ],
      ),
    );
  }
}
