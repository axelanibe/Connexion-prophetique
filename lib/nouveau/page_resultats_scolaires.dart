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
import '../i18n.dart';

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
        Text(tr('Mes résultats scolaires'),
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 4),
        Text(tr('Mes moyennes par trimestre, pour moi seulement.'),
          style: TextStyle(color: CouleursTheme.doux(context)),
        ),
        const SizedBox(height: Grille.section),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else if (_erreur)
          _Erreur(reessayer: _charger)
        else if (_suivis.isEmpty)
          _Vide(tr('Aucun résultat scolaire.'))
        else
          for (final s in _suivis)
            Card(
              color: CouleursTheme.carte(context),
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
      color: CouleursTheme.carte(context),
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
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      child: ListTile(
        title: Text(tr('Chargement impossible.')),
        subtitle: Text(tr('Vérifiez votre connexion, puis réessayez.')),
        trailing: TextButton(
          onPressed: reessayer,
          child: Text(tr('Réessayer')),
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
      [tr('Matière'), tr('Moyenne'), 'Coefficient'],
      [
        for (final m in _matieres) [m.matiere, m.moyenne, m.coefficient],
        [],
        [tr('Moyenne générale'), generale?.toStringAsFixed(2) ?? '', ''],
        ['Rang', s.rang, ''],
        [tr('Moyenne annuelle'), s.moyenneAnnuelle, ''],
        [tr('Classe'), s.classeAffichee, ''],
        [tr('Année scolaire'), s.anneeScolaire, ''],
        [],
        ['Absences'],
        [tr('Date'), tr('Motif'), tr('Justifiée')],
        for (final a in _absences)
          [
            afficherDate(a.dateAbsence),
            a.motif ?? '',
            a.justifiee ? tr('Oui') : tr('Non'),
          ],
        [],
        ['Notes'],
        [tr('Matière'), tr('Type'), tr('Note'), tr('Date'), 'Coefficient'],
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
        SnackBar(content: Text(tr('Bulletin téléchargé.'))),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.suivi;
    final generale = _moyenneGenerale;
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
        title: Text(tr('Bulletin'),
            style: TextStyle(color: CouleursTheme.encre(context))),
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
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w700,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            [
              s.classeAffichee,
              if (s.serie.isNotEmpty) 'Série ${s.serie}',
              s.anneeScolaire,
            ].join(' · '),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: Grille.section),
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                children: [
                  _LigneBulletin(
                    tr('Trimestre 1'),
                    s.moyenneT1?.toString() ?? tr('Non renseignée'),
                  ),
                  _LigneBulletin(
                    tr('Trimestre 2'),
                    s.moyenneT2?.toString() ?? tr('Non renseignée'),
                  ),
                  _LigneBulletin(
                    tr('Trimestre 3'),
                    s.moyenneT3?.toString() ?? tr('Non renseignée'),
                  ),
                  _LigneBulletin(
                    tr('Moyenne annuelle'),
                    s.moyenneAnnuelle?.toString() ?? tr('Non calculée'),
                  ),
                  _LigneBulletin(
                    tr('Moyenne générale'),
                    generale == null
                        ? tr('Non calculée')
                        : generale.toStringAsFixed(2),
                  ),
                  _LigneBulletin(
                    'Rang',
                    s.rang?.toString() ?? tr('Non renseigné'),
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
          Text(tr('Moyennes par matière'),
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_matieres.isEmpty)
            _Vide(tr('Aucune moyenne par matière.'))
          else
            for (final m in _matieres)
              Card(
                color: CouleursTheme.carte(context),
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
          Text(
            'Absences',
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_absences.isEmpty)
            _Vide(tr('Aucune absence.'))
          else
            for (final a in _absences)
              Card(
                color: CouleursTheme.carte(context),
                margin: const EdgeInsets.only(bottom: Grille.tuile),
                child: ListTile(
                  title: Text(afficherDate(a.dateAbsence)),
                  subtitle: Text(a.motif ?? ''),
                  trailing: Text(
                    a.justifiee ? tr('Justifiée') : tr('Non justifiée'),
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
              ),
          const SizedBox(height: Grille.section),
          Text(
            'Notes',
            style: TextStyle(
              fontSize: 17,
              fontWeight: FontWeight.w800,
              color: CouleursTheme.encre(context),
            ),
          ),
          const SizedBox(height: Grille.titreContenu),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_notes.isEmpty)
            _Vide(tr('Aucune note.'))
          else
            for (final n in _notes)
              Card(
                color: CouleursTheme.carte(context),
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
              label: Text(tr('Télécharger le bulletin')),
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
