// Cellules de prière, lot E, 11 déc. 2026, maquette
// isolation-par-cellule-maquette validée. Chaque
// établissement est une cellule avec un lieu. Le membre
// voit sa cellule, demande un transfert avec motif, se
// rattache par le code QR de la cellule, demande
// l'enregistrement d'une cellule et l'active par code.
// Le Bureau national valide, refuse avec motif, suspend,
// réactive et archive, vue consolidée de toutes les
// cellules. Le serveur reste la seule autorité.
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import 'modeles_t18.dart';
import 'palette.dart';

const _joursFr = [
  'lundi',
  'mardi',
  'mercredi',
  'jeudi',
  'vendredi',
  'samedi',
  'dimanche',
];

String libelleJourPriere(int jour) {
  if (jour < 1 || jour > 7) return '';
  return tr(
      _joursFr[jour - 1][0].toUpperCase() + _joursFr[jour - 1].substring(1));
}

String formaterJoursHeuresPriere(List<({int jour, String heure})> creneaux) {
  return [
    for (final c in creneaux) '${libelleJourPriere(c.jour)} ${c.heure}',
  ].join(' · ');
}

/// Saisie libre « lundi 18:30, mercredi 19:00 », jours en
/// français ou en anglais, heure HH:MM. Un créneau illisible
/// donne null, le formulaire le dit, rien n'est deviné.
List<Map<String, dynamic>>? analyserJoursHeuresPriere(String texte) {
  final brut = texte.trim();
  if (brut.isEmpty) return const [];
  const jours = {
    'lundi': 1,
    'monday': 1,
    'mardi': 2,
    'tuesday': 2,
    'mercredi': 3,
    'wednesday': 3,
    'jeudi': 4,
    'thursday': 4,
    'vendredi': 5,
    'friday': 5,
    'samedi': 6,
    'saturday': 6,
    'dimanche': 7,
    'sunday': 7,
  };
  final sortie = <Map<String, dynamic>>[];
  for (final partie in brut.split(RegExp(r'[,;]'))) {
    final m = RegExp(r'^\s*([A-Za-zÀ-ÿ]+)\s+(\d{1,2})[:h](\d{2})\s*$')
        .firstMatch(partie);
    if (m == null) return null;
    final jour = jours[m.group(1)!.toLowerCase()];
    final heure = int.parse(m.group(2)!);
    final minute = int.parse(m.group(3)!);
    if (jour == null || heure > 23 || minute > 59) return null;
    sortie.add({
      'jour': jour,
      'heure':
          '${heure.toString().padLeft(2, '0')}:${minute.toString().padLeft(2, '0')}',
    });
  }
  return sortie;
}

String libelleStatutCellule(String statut) => switch (statut) {
      'suspendu' => tr('Suspendue'),
      'archive' => tr('Archivée'),
      'en_attente_activation' => tr('En attente d’activation'),
      _ => tr('Active'),
    };

Future<String?> _demanderTexte(
  BuildContext context, {
  required String titre,
  required String label,
  String? aide,
  bool multiligne = false,
}) {
  final controle = TextEditingController();
  return showDialog<String>(
    context: context,
    builder: (context) => AlertDialog(
      title: Text(titre),
      content: TextField(
        controller: controle,
        autofocus: true,
        maxLines: multiligne ? 3 : 1,
        decoration: InputDecoration(labelText: label, helperText: aide),
      ),
      actions: [
        TextButton(
          onPressed: () => Navigator.of(context).pop(),
          child: Text(tr('Annuler')),
        ),
        FilledButton(
          onPressed: () => Navigator.of(context).pop(controle.text.trim()),
          child: Text(tr('Envoyer')),
        ),
      ],
    ),
  );
}

void _dire(BuildContext context, String message) {
  ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
}

String _messageErreur(Object e) =>
    e is ApiException ? e.message : tr('Action impossible pour le moment.');

/// Section ma cellule, sous la liste des établissements.
/// Visiteur : aucune cellule interne, la section ne paraît
/// pas. Membre : sa cellule, ses demandes, les actions.
class SectionMaCellule extends StatefulWidget {
  const SectionMaCellule({super.key, required this.etablissements});

  final List<EtablissementAdmin> etablissements;

  @override
  State<SectionMaCellule> createState() => _SectionMaCelluleState();
}

class _SectionMaCelluleState extends State<SectionMaCellule> {
  Map<String, dynamic>? _data;
  var _charge = false;

  bool get _membre => api.isConnected && !api.estVisiteur;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    if (!_membre) {
      if (mounted) setState(() => _charge = true);
      return;
    }
    try {
      _data = await api.fetchMaCellule();
    } catch (_) {
      _data = null;
    }
    if (mounted) setState(() => _charge = true);
  }

  Map<String, dynamic>? get _cellule {
    final c = _data?['cellule'];
    return c is Map<String, dynamic> ? c : null;
  }

  Future<void> _transfert(EtablissementAdmin cible) async {
    final motif = await _demanderTexte(
      context,
      titre: tr('Demander un transfert'),
      label: tr('Motif, par exemple déménagement'),
      multiligne: true,
    );
    if (motif == null || motif.length < 3 || !mounted) return;
    try {
      await api.demanderTransfertCellule(
        versEtablissementId: cible.id,
        motif: motif,
      );
      if (!mounted) return;
      _dire(context,
          tr('Demande envoyée au Bureau national. Rien ne change avant sa validation.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Future<void> _rattachementCode() async {
    final code = await _demanderTexte(
      context,
      titre: tr('Rattachement par code'),
      label: tr('Code de la cellule, lu sur son QR'),
      aide: tr('Le code crée une demande, le Bureau national valide.'),
    );
    if (code == null || code.isEmpty || !mounted) return;
    final motif = await _demanderTexte(
      context,
      titre: tr('Demander un transfert'),
      label: tr('Motif, par exemple déménagement'),
      multiligne: true,
    );
    if (motif == null || motif.length < 3 || !mounted) return;
    try {
      await api.demanderTransfertCellule(codeCellule: code, motif: motif);
      if (!mounted) return;
      _dire(context,
          tr('Demande envoyée au Bureau national. Rien ne change avant sa validation.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Future<void> _enregistrer() async {
    final nom = TextEditingController();
    final lieu = TextEditingController();
    final adresse = TextEditingController();
    final contact = TextEditingController();
    final horaires = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(tr('Enregistrer une cellule')),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nom,
                decoration: InputDecoration(labelText: tr('Nom de la cellule')),
              ),
              TextField(
                controller: lieu,
                decoration: InputDecoration(labelText: tr('Lieu')),
              ),
              TextField(
                controller: adresse,
                decoration: InputDecoration(labelText: tr('Adresse')),
              ),
              TextField(
                controller: contact,
                decoration:
                    InputDecoration(labelText: tr('Contact du responsable')),
              ),
              TextField(
                controller: horaires,
                decoration: InputDecoration(
                  labelText: tr('Jours et heures de prière'),
                  helperText: tr('Exemple : lundi 18:30, mercredi 19:00'),
                ),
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
            child: Text(tr('Envoyer')),
          ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    final creneaux = analyserJoursHeuresPriere(horaires.text);
    if (creneaux == null) {
      _dire(context, tr('Jours et heures illisibles. Exemple : lundi 18:30'));
      return;
    }
    try {
      await api.demanderEnregistrementCellule(
        nom: nom.text.trim(),
        lieu: lieu.text.trim(),
        adresse: adresse.text.trim(),
        contact: contact.text.trim(),
        joursHeuresPriere: creneaux,
      );
      if (!mounted) return;
      _dire(context,
          tr('Demande envoyée au Bureau national. Un code d’activation suivra sa validation.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Future<void> _activer() async {
    final code = await _demanderTexte(
      context,
      titre: tr('Activer ma cellule'),
      label: tr('Code d’activation transmis par le Bureau'),
    );
    if (code == null || code.isEmpty || !mounted) return;
    try {
      await api.activerCellule(code);
      if (!mounted) return;
      _dire(context, tr('Cellule activée. Vous gérez votre cellule.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  @override
  Widget build(BuildContext context) {
    if (!_membre || !_charge) return const SizedBox.shrink();
    final cellule = _cellule;
    final transfert = _data?['demande_transfert'];
    final enregistrement = _data?['demande_enregistrement'];
    final autres = widget.etablissements
        .where((e) => e.id != (cellule?['id'] ?? '').toString())
        .toList();
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr('Ma cellule de prière'),
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 6),
            if (cellule == null)
              Text(
                tr('Aucune cellule pour le moment. Demandez un rattachement, le Bureau national valide.'),
                style: TextStyle(color: CouleursTheme.doux(context)),
              )
            else ...[
              Text(
                (cellule['nom'] ?? '').toString(),
                style: TextStyle(
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: CouleursTheme.encre(context),
                ),
              ),
              if (((cellule['lieu'] ?? '').toString()).isNotEmpty)
                Text(
                  [cellule['lieu'], cellule['adresse']]
                      .where((v) => (v ?? '').toString().isNotEmpty)
                      .join(', '),
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
              Text(
                libelleStatutCellule((cellule['statut'] ?? 'actif').toString()),
                style: TextStyle(color: CouleursTheme.orTexte(context)),
              ),
              if (((cellule['code_cellule'] ?? '').toString()).isNotEmpty)
                SelectableText(
                  '${tr('Code de rattachement')} : ${cellule['code_cellule']}',
                  style: TextStyle(color: CouleursTheme.doux(context)),
                ),
            ],
            if (transfert is Map && transfert['statut'] == 'en_attente') ...[
              const SizedBox(height: 8),
              Text(
                '${tr('Transfert en attente vers')} ${transfert['vers_etablissement'] ?? ''}.',
                style: TextStyle(color: CouleursTheme.orTexte(context)),
              ),
            ],
            if (enregistrement is Map &&
                enregistrement['statut'] == 'en_attente') ...[
              const SizedBox(height: 8),
              Text(
                tr('Enregistrement de cellule en attente du Bureau national.'),
                style: TextStyle(color: CouleursTheme.orTexte(context)),
              ),
            ],
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                if (autres.isNotEmpty)
                  OutlinedButton.icon(
                    onPressed: () async {
                      final cible = await showDialog<EtablissementAdmin>(
                        context: context,
                        builder: (context) => SimpleDialog(
                          title: Text(tr('Cellule de destination')),
                          children: [
                            for (final e in autres)
                              SimpleDialogOption(
                                onPressed: () => Navigator.of(context).pop(e),
                                child: Text(e.nom),
                              ),
                          ],
                        ),
                      );
                      if (cible != null && mounted) await _transfert(cible);
                    },
                    icon: const Icon(Icons.swap_horiz, size: 18),
                    label: Text(tr('Demander un transfert')),
                  ),
                OutlinedButton.icon(
                  onPressed: _rattachementCode,
                  icon: const Icon(Icons.qr_code_2, size: 18),
                  label: Text(tr('Rattachement par code')),
                ),
                OutlinedButton.icon(
                  onPressed: _enregistrer,
                  icon: const Icon(Icons.add_location_alt_outlined, size: 18),
                  label: Text(tr('Enregistrer une cellule')),
                ),
                OutlinedButton.icon(
                  onPressed: _activer,
                  icon: const Icon(Icons.key_outlined, size: 18),
                  label: Text(tr('Activer ma cellule')),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// Bureau national : demandes de transfert et
/// d'enregistrement, vue consolidée des cellules,
/// suspension, réactivation, archivage.
class DemandesCellulesBureau extends StatefulWidget {
  const DemandesCellulesBureau({super.key});

  @override
  State<DemandesCellulesBureau> createState() => _DemandesCellulesBureauState();
}

class _DemandesCellulesBureauState extends State<DemandesCellulesBureau> {
  List<Map<String, dynamic>> _transferts = const [];
  List<Map<String, dynamic>> _enregistrements = const [];
  List<Map<String, dynamic>> _cellules = const [];
  Map<String, dynamic> _totaux = const {};
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  List<Map<String, dynamic>> _liste(dynamic v) => [
        for (final e in (v as List?) ?? const [])
          if (e is Map<String, dynamic>) e,
      ];

  Future<void> _charger() async {
    try {
      final t = await api.fetchDemandesTransfert();
      final e = await api.fetchDemandesEnregistrement();
      final c = await api.fetchCellulesAdmin();
      _transferts = _liste(t['demandes'])
          .where((d) => d['statut'] == 'en_attente')
          .toList();
      _enregistrements = _liste(e['demandes'])
          .where((d) => d['statut'] == 'en_attente')
          .toList();
      _cellules = _liste(c['cellules']);
      _totaux = c['totaux'] is Map<String, dynamic>
          ? c['totaux'] as Map<String, dynamic>
          : const {};
    } catch (_) {}
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _refuser(
    String titre,
    Future<void> Function(String motif) action,
  ) async {
    final motif = await _demanderTexte(
      context,
      titre: titre,
      label: tr('Motif du refus'),
      multiligne: true,
    );
    if (motif == null || motif.length < 3 || !mounted) return;
    try {
      await action(motif);
      if (!mounted) return;
      _dire(context, tr('Refus enregistré, le membre est prévenu.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Future<void> _validerEnregistrement(Map<String, dynamic> d) async {
    try {
      final r = await api.validerDemandeEnregistrement(d['id'].toString());
      if (!mounted) return;
      final code = (r['code_activation'] ?? '').toString();
      await showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          title: Text(tr('Cellule validée')),
          content: SelectableText(
            '${tr('Code d’activation, à transmettre au responsable, montré une seule fois')} : $code',
          ),
          actions: [
            FilledButton(
              onPressed: () => Navigator.of(context).pop(),
              child: Text(tr('Fermer')),
            ),
          ],
        ),
      );
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Future<void> _statut(Map<String, dynamic> cellule, String statut) async {
    try {
      await api.definirStatutCellule(cellule['id'].toString(), statut);
      if (!mounted) return;
      _dire(context, tr('Statut de la cellule mis à jour.'));
      await _charger();
    } catch (e) {
      if (mounted) _dire(context, _messageErreur(e));
    }
  }

  Widget _ligneDemande({
    required String titre,
    required String sousTitre,
    required VoidCallback onValider,
    required VoidCallback onRefuser,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(titre,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context),
                    )),
                Text(sousTitre,
                    style: TextStyle(color: CouleursTheme.doux(context))),
              ],
            ),
          ),
          TextButton(onPressed: onValider, child: Text(tr('Valider'))),
          TextButton(onPressed: onRefuser, child: Text(tr('Refuser'))),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    if (!_charge) return const SizedBox.shrink();
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              tr('Cellules de prière, Bureau national'),
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
            const SizedBox(height: 4),
            Text(
              '${_totaux['cellules'] ?? 0} ${tr('cellules')} · ${_totaux['membres'] ?? 0} ${tr('membres')} · ${_totaux['presences_visiteurs'] ?? 0} ${tr('présences visiteurs')}',
              style: TextStyle(color: CouleursTheme.doux(context)),
            ),
            if (_transferts.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(tr('Demandes de transfert'),
                  style: const TextStyle(fontWeight: FontWeight.w800)),
              for (final d in _transferts)
                _ligneDemande(
                  titre: (d['nom_complet'] ?? '').toString(),
                  sousTitre:
                      '${d['de_etablissement'] ?? tr('Sans cellule')} → ${d['vers_etablissement'] ?? ''} · ${d['motif'] ?? ''}',
                  onValider: () async {
                    try {
                      await api.validerDemandeTransfert(d['id'].toString());
                      if (!mounted) return;
                      _dire(context, tr('Transfert validé.'));
                      await _charger();
                    } catch (e) {
                      if (mounted) _dire(context, _messageErreur(e));
                    }
                  },
                  onRefuser: () => _refuser(
                    tr('Refuser le transfert'),
                    (motif) async =>
                        api.refuserDemandeTransfert(d['id'].toString(), motif),
                  ),
                ),
            ],
            if (_enregistrements.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(tr('Demandes d’enregistrement'),
                  style: const TextStyle(fontWeight: FontWeight.w800)),
              for (final d in _enregistrements)
                _ligneDemande(
                  titre: (d['nom'] ?? '').toString(),
                  sousTitre:
                      '${d['lieu'] ?? ''}, ${d['adresse'] ?? ''} · ${tr('Responsable')} : ${d['responsable'] ?? ''}',
                  onValider: () => _validerEnregistrement(d),
                  onRefuser: () => _refuser(
                    tr('Refuser l’enregistrement'),
                    (motif) async => api.refuserDemandeEnregistrement(
                        d['id'].toString(), motif),
                  ),
                ),
            ],
            const SizedBox(height: 12),
            for (final c in _cellules)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: Row(
                  children: [
                    Expanded(
                      child: Text(
                        '${c['nom']} · ${libelleStatutCellule((c['statut'] ?? 'actif').toString())} · ${c['membres'] ?? 0} ${tr('membres')}',
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(color: CouleursTheme.encre(context)),
                      ),
                    ),
                    if (c['statut'] == 'actif')
                      TextButton(
                        onPressed: () => _statut(c, 'suspendu'),
                        child: Text(tr('Suspendre')),
                      ),
                    if (c['statut'] == 'suspendu')
                      TextButton(
                        onPressed: () => _statut(c, 'actif'),
                        child: Text(tr('Réactiver')),
                      ),
                    if (c['statut'] == 'actif' || c['statut'] == 'suspendu')
                      TextButton(
                        onPressed: () => _statut(c, 'archive'),
                        child: Text(tr('Archiver')),
                      ),
                  ],
                ),
              ),
          ],
        ),
      ),
    );
  }
}
