// Programme du camp, correctif global 27 nov. 2026 : lecture
// pour les campeurs inscrits et leurs parents, gestion par la
// structure. Les routes existent déjà côté serveur, la page ne
// fait que les brancher. Le serveur refuse la lecture à qui
// n'est ni inscrit, ni parent validé, ni administrateur.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../ux_global.dart';
import 'modeles_t18.dart';
import 'palette.dart';
import 'service_t18.dart';

List<String> get _joursSemaine => [
  tr('lundi'),
  tr('mardi'),
  tr('mercredi'),
  tr('jeudi'),
  tr('vendredi'),
  tr('samedi'),
  tr('dimanche'),
];
List<String> get _mois => [
  tr('janvier'),
  tr('février'),
  tr('mars'),
  tr('avril'),
  tr('mai'),
  tr('juin'),
  tr('juillet'),
  tr('août'),
  tr('septembre'),
  tr('octobre'),
  tr('novembre'),
  tr('décembre'),
];

String jourLong(String iso) {
  final d = DateTime.tryParse(iso);
  if (d == null) return iso;
  return '${_joursSemaine[d.weekday - 1]} ${d.day} ${_mois[d.month - 1]} ${d.year}';
}

void _dire(BuildContext context, String texte) {
  ScaffoldMessenger.of(context).showSnackBar(
    SnackBar(content: Text(texte)),
  );
}

Future<bool> _confirmer(
  BuildContext context,
  String titre,
  String texte,
) async {
  final ok = await showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      title: Text(titre),
      content: Text(texte),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(false),
          child: Text(tr('Annuler')),
        ),
        FilledButton(
          onPressed: () => Navigator.of(context).pop(true),
          child: Text(tr('Confirmer')),
        ),
      ],
    ),
  );
  return ok == true;
}

bool _heureValide(String s) => RegExp(r'^([01]\d|2[0-3]):[0-5]\d$').hasMatch(s);

bool _jourValide(String s) =>
    RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(s) && DateTime.tryParse(s) != null;

/// Entrées groupées par jour, jour en titre, créneaux triés par
/// heure. La même liste sert à la lecture et à la gestion.
class ListeChronogramme extends StatelessWidget {
  const ListeChronogramme({
    super.key,
    required this.entrees,
    this.trailing,
  });
  final List<EntreeChronogramme> entrees;
  final Widget Function(EntreeChronogramme)? trailing;

  @override
  Widget build(BuildContext context) {
    final jours = <String, List<EntreeChronogramme>>{};
    for (final e in entrees) {
      (jours[e.jour] ??= []).add(e);
    }
    final tries = jours.keys.toList()..sort();
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
      children: [
        for (final jour in tries) ...[
          Text(
            jourLong(jour),
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.bleuNuit,
            ),
          ),
          const SizedBox(height: 8),
          for (final e in [
            ...jours[jour]!
          ]..sort((a, b) => a.heureDebut.compareTo(b.heureDebut)))
            Card(
              color: Colors.white,
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                title: Text(e.titre),
                subtitle: Text(
                  [
                    e.plage,
                    if (e.lieu.isNotEmpty) e.lieu,
                    if (e.type.isNotEmpty) e.type,
                  ].join(' · '),
                ),
                trailing: trailing?.call(e),
              ),
            ),
          const SizedBox(height: 8),
        ],
      ],
    );
  }
}

/// Lecture du programme, pour un campeur inscrit ou son parent.
class PageChronogrammeLecture extends StatefulWidget {
  const PageChronogrammeLecture({
    super.key,
    required this.evenementId,
    required this.titre,
  });
  final String evenementId;
  final String titre;

  @override
  State<PageChronogrammeLecture> createState() =>
      _PageChronogrammeLectureState();
}

class _PageChronogrammeLectureState extends State<PageChronogrammeLecture> {
  var _charge = false;
  String? _erreur;
  var _entrees = <EntreeChronogramme>[];

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    try {
      final data = await api.fetchChronogramme(widget.evenementId);
      final lignes = data['entrees'];
      if (!mounted) return;
      setState(() {
        _entrees = [
          if (lignes is List)
            for (final l in lignes)
              if (l is Map<String, dynamic>) EntreeChronogramme.depuisJson(l),
        ];
        _charge = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _charge = true;
        _erreur = e is ApiException ? e.message : tr('Programme indisponible.');
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Programme · ${widget.titre}'),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        titleTextStyle:
            Ux.title(size: 18, color: CouleursTheme.encre(context)),
      ),
      body: !_charge
          ? const Center(child: CircularProgressIndicator())
          : _erreur != null
              ? Center(child: Text(_erreur!))
              : _entrees.isEmpty
                  ? Center(
                      child: Text(tr('Aucun programme pour ce camp.')),
                    )
                  : ListeChronogramme(entrees: _entrees),
    );
  }
}

/// Aperçu du modèle officiel, correction de suivi 27 nov.
/// 2026 : le chronogramme officiel du camp, semaine type
/// dimanche à samedi, 14 plages, 76 créneaux, 5 h à 23 h.
/// Copie d'affichage du document officiel d'Axel, alignée
/// avec MODELE_CHRONOGRAMME côté serveur, qui fait foi à
/// l'application. Les signataires du document ne sont pas
/// des créneaux, ils ne figurent pas ici.
List<(String, String, String)> get _apercuModeleChronogramme => [
  ('05:00 – 05:30', tr('Réveil matinal'), 'lun. – ven.'),
  ('05:30 – 06:30', tr('Dans sa présence'), 'lun. – ven.'),
  ('06:30 – 07:30', tr('Ménage + toilette'), 'lun. – ven.'),
  ('07:30 – 08:00', tr('Petit-déjeuner'), 'lun. – ven.'),
  ('08:00 – 10:30', tr('Enseignement 1, 3, 5, 7, 9'), 'lun. – ven.'),
  (
    '10:30 – 12:15',
    tr('Atelier 1 à 4, Évangélisation, Journée sportive'),
    'lun. – sam.',
  ),
  ('12:15 – 12:30', tr('À cœur ouvert, Repas'), 'lun. – ven.'),
  ('12:30 – 14:00', tr('Repos'), 'lun. – ven.'),
  (
    '14:00 – 16:00',
    tr('Rassemblement, Enseignement 2, 4, 6, 8, Sortie'),
    'dim. – ven.',
  ),
  (
    '16:00 – 17:00',
    tr('Départ, Éco-Évangile, Évangélisation, Jeux biblique'),
    'dim. – ven.',
  ),
  ('17:00 – 18:00', tr('Toilette, Rupture + toilette'), 'dim. – ven.'),
  ('18:00 – 19:30', tr('Réfectoire'), tr('tous les jours')),
  (
    '19:45 – 22:45',
    tr('Culte d’ouverture, Soirée d’édification, Mise en place pour la veillée'),
    'dim. – ven.',
  ),
  ('22:50 – 23:00', tr('Extinction des lumières'), 'lun. – jeu.'),
];

/// Gestion du programme, pour la structure.
class PageChronogrammeAdmin extends StatefulWidget {
  const PageChronogrammeAdmin({
    super.key,
    required this.service,
    required this.evenementId,
    required this.nomCamp,
  });
  final ServiceT18 service;
  final String evenementId;
  final String nomCamp;

  @override
  State<PageChronogrammeAdmin> createState() => _PageChronogrammeAdminState();
}

class _PageChronogrammeAdminState extends State<PageChronogrammeAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerChronogramme(widget.evenementId);
    if (mounted) setState(() => _charge = true);
  }

  String _dimancheDe(String iso) {
    final d = DateTime.tryParse(iso);
    if (d == null) return iso;
    return d
        .subtract(Duration(days: d.weekday % 7))
        .toIso8601String()
        .substring(0, 10);
  }

  Future<void> _appliquerModele() async {
    final debut = widget.service.chronogrammeDebut ?? '';
    final dimanche = TextEditingController(
      text: debut.isNotEmpty ? _dimancheDe(debut) : '',
    );
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Appliquer le modèle')),
        content: SizedBox(
          width: double.maxFinite,
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(tr('Chronogramme officiel, semaine type dimanche à samedi'),
                  style: TextStyle(fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 4),
                Text(tr('76 créneaux, 5 h à 23 h.'),
                  style: TextStyle(color: Colors.grey, fontSize: 13),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  height: 220,
                  child: ListView(
                    shrinkWrap: true,
                    children: [
                      for (final (heures, titre, jours)
                          in _apercuModeleChronogramme)
                        Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              SizedBox(
                                width: 96,
                                child: Text(
                                  heures,
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w700,
                                    fontSize: 12,
                                  ),
                                ),
                              ),
                              Expanded(
                                child: Text(
                                  '$titre · $jours',
                                  style: const TextStyle(fontSize: 12),
                                ),
                              ),
                            ],
                          ),
                        ),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: dimanche,
                  decoration: InputDecoration(
                    labelText: tr('Dimanche de la semaine'),
                    hintText: tr('AAAA-MM-JJ'),
                    border: OutlineInputBorder(),
                  ),
                ),
              ],
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Appliquer')),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final valeur = dimanche.text.trim();
    if (!_jourValide(valeur)) {
      if (mounted) _dire(context, tr('Dimanche invalide : un jour AAAA-MM-JJ.'));
      return;
    }
    final applique = await widget.service.appliquerModeleChronogramme(
      widget.evenementId,
      valeur,
    );
    if (!mounted) return;
    _dire(
      context,
      applique ? tr('Modèle appliqué.') : tr('Application impossible.'),
    );
    if (applique) setState(() {});
  }

  Future<void> _formulaire({EntreeChronogramme? existante}) async {
    final jour = TextEditingController(
      text: existante?.jour ??
          widget.service.chronogrammeDebut ??
          DateTime.now().toIso8601String().substring(0, 10),
    );
    final debut = TextEditingController(text: existante?.heureDebut ?? '05:00');
    final fin = TextEditingController(text: existante?.heureFin ?? '06:00');
    final titre = TextEditingController(text: existante?.titre ?? '');
    final lieu = TextEditingController(text: existante?.lieu ?? '');
    String? type = existante?.type.isNotEmpty == true ? existante!.type : null;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(
            existante == null ? tr('Ajouter un créneau') : tr('Modifier le créneau'),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: jour,
                  decoration: InputDecoration(
                    labelText: tr('Jour (AAAA-MM-JJ)'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: debut,
                        decoration: InputDecoration(
                          labelText: tr('Début (HH:MM)'),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: TextField(
                        controller: fin,
                        decoration: InputDecoration(
                          labelText: tr('Fin (HH:MM)'),
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: titre,
                  decoration: InputDecoration(
                    labelText: tr('Titre'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: lieu,
                  decoration: InputDecoration(
                    labelText: tr('Lieu (facultatif)'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: type,
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Type (facultatif)'),
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Sans type')),
                    ),
                    for (final t in widget.service.chronogrammeTypes)
                      DropdownMenuItem(value: t, child: Text(t)),
                  ],
                  onChanged: (v) => setEtat(() => type = v),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(existante == null ? tr('Ajouter') : tr('Enregistrer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final jourValeur = jour.text.trim();
    final debutValeur = debut.text.trim();
    final finValeur = fin.text.trim();
    if (!_jourValide(jourValeur)) {
      if (mounted) _dire(context, tr('Jour invalide : un jour AAAA-MM-JJ.'));
      return;
    }
    if (!_heureValide(debutValeur) || !_heureValide(finValeur)) {
      if (mounted) _dire(context, tr('Heures invalides : des heures HH:MM.'));
      return;
    }
    if (debutValeur.compareTo(finValeur) >= 0) {
      if (mounted) _dire(context, tr('La fin doit être après le début.'));
      return;
    }
    if (titre.text.trim().isEmpty) {
      if (mounted) _dire(context, tr('Le titre est obligatoire.'));
      return;
    }
    final fait = existante == null
        ? await widget.service.creerEntreeChronogramme(
            widget.evenementId,
            jour: jourValeur,
            heureDebut: debutValeur,
            heureFin: finValeur,
            titre: titre.text.trim(),
            lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
            type: type,
          )
        : await widget.service.modifierEntreeChronogramme(
            widget.evenementId,
            existante.id,
            jour: jourValeur,
            heureDebut: debutValeur,
            heureFin: finValeur,
            titre: titre.text.trim(),
            lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
            type: type,
          );
    if (!mounted) return;
    _dire(
      context,
      fait
          ? existante == null
              ? tr('Créneau ajouté.')
              : tr('Créneau modifié.')
          : tr('Enregistrement impossible.'),
    );
    if (fait) setState(() {});
  }

  Future<void> _supprimer(EntreeChronogramme e) async {
    final ok = await _confirmer(
      context,
      tr('Retirer ce créneau'),
      '« ${e.titre} » (${e.plage}) ne sera plus au programme.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerEntreeChronogramme(
      widget.evenementId,
      e.id,
    );
    if (!mounted) return;
    _dire(
      context,
      supprime ? tr('Créneau retiré.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    return Scaffold(
      appBar: AppBar(
        title: Text('Programme · ${widget.nomCamp}'),
        backgroundColor: CouleursTheme.fond(context),
        foregroundColor: CouleursTheme.encre(context),
        titleTextStyle:
            Ux.title(size: 18, color: CouleursTheme.encre(context)),
      ),
      body: !_charge
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 8),
                  child: Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _appliquerModele,
                          child: Text(tr('Appliquer le modèle')),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: FilledButton(
                          onPressed: () => _formulaire(),
                          child: Text(tr('Ajouter un créneau')),
                        ),
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: service.chronogramme.isEmpty
                      ? Center(
                          child: Text(tr('Aucun créneau pour ce camp.')),
                        )
                      : ListeChronogramme(
                          entrees: service.chronogramme,
                          trailing: (e) => Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              IconButton(
                                icon: const Icon(Icons.edit_outlined),
                                onPressed: () => _formulaire(existante: e),
                              ),
                              IconButton(
                                icon: const Icon(Icons.delete_outlined),
                                onPressed: () => _supprimer(e),
                              ),
                            ],
                          ),
                        ),
                ),
              ],
            ),
    );
  }
}
