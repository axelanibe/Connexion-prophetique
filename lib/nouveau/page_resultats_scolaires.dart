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
import 'niveaux_ci.dart';
import 'palette.dart';
import '../i18n.dart';
import 'smart.dart' show RetourEcrit;

class PageMesResultatsScolaires extends StatefulWidget {
  const PageMesResultatsScolaires({super.key});

  @override
  State<PageMesResultatsScolaires> createState() =>
      _PageMesResultatsScolairesState();
}

class _PageMesResultatsScolairesState extends State<PageMesResultatsScolaires> {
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
        Text(
          tr('Mes résultats scolaires'),
          style: TextStyle(
            fontSize: 20,
            fontWeight: FontWeight.w700,
            color: CouleursTheme.encre(context),
          ),
        ),
        const SizedBox(height: 4),
        Text(
          tr('Mes moyennes par trimestre, pour moi seulement.'),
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
                trailing: Icon(
                  Icons.chevron_right,
                  color: CouleursTheme.doux(context),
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
  var _trimestre = 1;
  List<NoteTrimestre> _toutesNotes = [];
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
      final notesTrimestre =
          await api.fetchMesNotesTrimestreSuivi(widget.suivi.id);
      final lignes = await api.fetchMesMatieresSuivi(widget.suivi.id);
      final absences = await api.fetchMesAbsencesSuivi(widget.suivi.id);
      final notes = await api.fetchMesNotesSuivi(widget.suivi.id);
      if (mounted) {
        final toutes = [
          for (final l in notesTrimestre) NoteTrimestre.depuisJson(l),
        ];
        var dernier = 0;
        for (final n in toutes) {
          if (n.trimestre > dernier) dernier = n.trimestre;
        }
        setState(() {
          _toutesNotes = toutes;
          _trimestre = dernier == 0 ? 1 : dernier;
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

  List<NoteTrimestre> get _notesDuTrimestre {
    final niveau = niveauCiPour(widget.suivi.classe, widget.suivi.serie);
    final ordre = <String, int>{};
    if (niveau != null) {
      final matieres = niveauxCi[niveau] ?? const [];
      for (var i = 0; i < matieres.length; i++) {
        ordre[matieres[i].code] = i;
      }
    }
    final notes = _toutesNotes.where((n) => n.trimestre == _trimestre).toList();
    notes.sort((a, b) {
      final ia = ordre[a.matiere] ?? 1000;
      final ib = ordre[b.matiere] ?? 1000;
      if (ia != ib) return ia.compareTo(ib);
      return a.matiere.compareTo(b.matiere);
    });
    return notes;
  }

  String _formatNote(double note) =>
      note % 1 == 0 ? note.toInt().toString() : note.toStringAsFixed(2);

  Future<void> _telecharger() async {
    final s = widget.suivi;
    final notes = _notesDuTrimestre;
    final resume = ResumeBulletin.calculer(notes);
    final csv = construireCsv(
      [tr('Matière'), 'Coefficient', tr('Note'), tr('Pts')],
      [
        for (final n in notes)
          [
            n.matiere,
            n.coefficient,
            n.note,
            (n.note * n.coefficient).toStringAsFixed(2),
          ],
        [],
        [tr('Moyenne'), resume.moyenne?.toStringAsFixed(2) ?? '', ''],
        [tr('Points'), resume.points.toStringAsFixed(2), ''],
        [tr('Coef Total'), resume.coefTotal, ''],
        [tr('Mention'), resume.mention, ''],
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
      'bulletin-${s.matricule}-${s.anneeScolaire}-t$_trimestre.csv',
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
    final notes = _notesDuTrimestre;
    final resume = ResumeBulletin.calculer(notes);
    final niveau = niveauCiPour(s.classe, s.serie);
    final noms = <String, String>{};
    if (niveau != null) {
      for (final m in niveauxCi[niveau]!) {
        noms[m.code] = m.nom;
      }
    }
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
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
            s.matricule,
            style: TextStyle(
              fontFamily: 'monospace',
              color: CouleursTheme.doux(context),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            [
              s.classeAffichee,
              if (s.serie.isNotEmpty) 'Série ${s.serie}',
              s.etablissement,
              s.anneeScolaire,
            ].where((e) => e.isNotEmpty).join(' · '),
            style: TextStyle(color: CouleursTheme.doux(context)),
          ),
          const SizedBox(height: Grille.section),
          Wrap(
            spacing: 8,
            children: [
              for (var t = 1; t <= 3; t++)
                ChoiceChip(
                  label: Text(
                    t == 1
                        ? tr('1er Trimestre')
                        : t == 2
                            ? tr('2ème Trimestre')
                            : tr('3ème Trimestre'),
                  ),
                  selected: _trimestre == t,
                  onSelected: (_) => setState(() => _trimestre = t),
                ),
            ],
          ),
          const SizedBox(height: Grille.section),
          Card(
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            child: Padding(
              padding: const EdgeInsets.all(Grille.carte),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          '${tr('Trimestre')} $_trimestre',
                          style: TextStyle(
                            fontSize: 17,
                            fontWeight: FontWeight.w800,
                            color: CouleursTheme.encre(context),
                          ),
                        ),
                      ),
                      if (resume.mention.isNotEmpty)
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 10,
                            vertical: 4,
                          ),
                          decoration: BoxDecoration(
                            color: PaletteNouvelle.or,
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(
                            resume.mention,
                            style: const TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w800,
                              color: PaletteNouvelle.bleuNuit,
                            ),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      for (final (libelle, valeur) in [
                        (
                          tr('Moyenne sur 20'),
                          resume.moyenne == null
                              ? '—'
                              : resume.moyenne!.toStringAsFixed(2),
                        ),
                        (
                          tr('Points'),
                          resume.points % 1 == 0
                              ? resume.points.toInt().toString()
                              : resume.points.toStringAsFixed(2),
                        ),
                        (
                          tr('Coef Total'),
                          _formatNote(resume.coefTotal),
                        ),
                      ])
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 4),
                            child: Column(
                              children: [
                                Text(
                                  valeur,
                                  style: TextStyle(
                                    fontSize: 17,
                                    fontWeight: FontWeight.w800,
                                    color: CouleursTheme.encre(context),
                                  ),
                                ),
                                const SizedBox(height: 2),
                                Text(
                                  libelle,
                                  textAlign: TextAlign.center,
                                  style: TextStyle(
                                    fontSize: 11,
                                    color: CouleursTheme.doux(context),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  if (!_charge)
                    const Center(child: CircularProgressIndicator())
                  else if (niveau == null) ...[
                    Text(
                      tr('Pas de table CI pour cette classe.'),
                      style: TextStyle(color: CouleursTheme.doux(context)),
                    ),
                  ] else if (notes.isEmpty) ...[
                    _Vide(tr('Aucune note publiée pour ce trimestre.')),
                  ] else ...[
                    Row(
                      children: [
                        Expanded(
                          flex: 5,
                          child: Text(
                            tr('Matière'),
                            style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.doux(context),
                              fontSize: 13,
                            ),
                          ),
                        ),
                        Expanded(
                          child: Text(
                            tr('Coef'),
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.doux(context),
                              fontSize: 13,
                            ),
                          ),
                        ),
                        Expanded(
                          child: Text(
                            tr('Note'),
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.doux(context),
                              fontSize: 13,
                            ),
                          ),
                        ),
                        Expanded(
                          child: Text(
                            tr('Pts'),
                            textAlign: TextAlign.right,
                            style: TextStyle(
                              fontWeight: FontWeight.w800,
                              color: CouleursTheme.doux(context),
                              fontSize: 13,
                            ),
                          ),
                        ),
                      ],
                    ),
                    for (final n in notes)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 5),
                        child: Row(
                          children: [
                            Expanded(
                              flex: 5,
                              child: Text(
                                noms[n.matiere] ?? n.matiere,
                                style: TextStyle(
                                  fontSize: 13,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                            ),
                            Expanded(
                              child: Text(
                                _formatNote(n.coefficient),
                                textAlign: TextAlign.center,
                                style: TextStyle(
                                  fontSize: 13,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                            ),
                            Expanded(
                              child: Text(
                                _formatNote(n.note),
                                textAlign: TextAlign.center,
                                style: TextStyle(
                                  fontSize: 13,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                            ),
                            Expanded(
                              child: Text(
                                (n.note * n.coefficient) % 1 == 0
                                    ? (n.note * n.coefficient)
                                        .toInt()
                                        .toString()
                                    : (n.note * n.coefficient)
                                        .toStringAsFixed(2),
                                textAlign: TextAlign.right,
                                style: TextStyle(
                                  fontSize: 13,
                                  color: CouleursTheme.encre(context),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                  ],
                  if (s.appreciation.isNotEmpty) ...[
                    const SizedBox(height: 12),
                    Text(
                      tr('Appréciation'),
                      style: TextStyle(
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      s.appreciation,
                      style: TextStyle(
                        color: CouleursTheme.encre(context),
                      ),
                    ),
                  ],
                  if (s.rang != null) ...[
                    const SizedBox(height: 8),
                    Text('${tr('Rang :')} ${s.rang}'),
                  ],
                  if (s.examen) ...[
                    const SizedBox(height: 4),
                    Text('Examen ${s.typeExamen} : ${s.resultatExamen}'),
                  ],
                ],
              ),
            ),
          ),
          if (niveau == null) ...[
            const SizedBox(height: Grille.section),
            Text(
              tr('Moyennes par matière'),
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
          ],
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
