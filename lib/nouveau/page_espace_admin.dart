// Pages de l'Espace Structure, tranche T18, 27 nov. 2026.
// Lot 1 et lot 2 ensemble. Chaque page est une vraie page dans
// la coquille de l'application. Le vote et la validation passent
// par le serveur, jamais en local. Le scanner de marquage des
// espèces et l'impression HTML des badges ne sont pas
// reconstruits dans cette tranche.
import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../api.dart';
import '../magnetophone.dart';
import '../print_doc.dart';
import 'modeles_profil.dart';
import 'modeles_t14.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'compta_commun.dart';
import 'page_chronogramme.dart';
import 'page_activites_admin.dart';
import 'page_compta_admin.dart';
import 'page_compta_budgets.dart';
import 'page_compta_departements.dart';
import 'page_compta_devises.dart';
import 'page_compta_etats.dart';
import 'page_compta_journal.dart';
import 'page_compta_nouvelle.dart';
import 'page_compta_rapports.dart';
import 'page_compta_tableau_bord.dart';
import 'page_compta_transactions.dart';
import 'page_compta_tresorerie.dart';
import 'page_compta_validations.dart';
import 'page_scanner_presence.dart';
import 'palette.dart';
import 'service_compta.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'texte_riche.dart';
import 'grille.dart';

void _message(BuildContext context, String texte) {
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
          child: const Text('Annuler'),
        ),
        FilledButton(
          onPressed: () => Navigator.of(context).pop(true),
          child: const Text('Confirmer'),
        ),
      ],
    ),
  );
  return ok == true;
}

/// Page admin dans la coquille : barre de titre, fond papier.
class PageAdmin extends StatelessWidget {
  const PageAdmin({required this.titre, required this.enfant});
  final String titre;
  final Widget enfant;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      // Correction de suivi, 27 nov. 2026 : le thème met le
      // titre en blanc, foregroundColor ne le change pas, il
      // faut un style explicite bleu nuit sur le titre.
      appBar: AppBar(
        title: Text(
          titre,
          style: const TextStyle(color: PaletteNouvelle.bleuNuit),
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
      ),
      body: enfant,
    );
  }
}

class _Ligne extends StatelessWidget {
  const _Ligne({
    required this.titre,
    this.sousTitre,
    this.trailing,
    this.onTap,
  });
  final String titre;
  final String? sousTitre;
  final Widget? trailing;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
      ),
      child: ListTile(
        title: Text(
          titre,
          style: const TextStyle(fontWeight: FontWeight.w600),
        ),
        subtitle:
            sousTitre == null || sousTitre!.isEmpty ? null : Text(sousTitre!),
        trailing: trailing,
        onTap: onTap,
      ),
    );
  }
}

class _Vide extends StatelessWidget {
  const _Vide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 12),
      child: Text(
        texte,
        style: const TextStyle(fontSize: 14, color: Colors.black54),
      ),
    );
  }
}

class _TitreBloc extends StatelessWidget {
  const _TitreBloc(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 20, bottom: 8),
      child: Text(
        texte,
        style: const TextStyle(
          fontFamily: 'Cinzel',
          fontSize: 17,
          fontWeight: FontWeight.w700,
          color: PaletteNouvelle.bleuNuit,
        ),
      ),
    );
  }
}

/// Choix d'un membre par matricule ou nom, dans les formulaires
/// administrateurs.
Future<MembreAdmin?> _choisirMembre(
  BuildContext context,
  ServiceT18 service,
) async {
  final recherche = TextEditingController();
  MembreAdmin? choix;
  await showDialog<void>(
    context: context,
    builder: (context) => StatefulBuilder(
      builder: (context, setEtat) => AlertDialog(
        title: const Text('Choisir un membre'),
        content: SizedBox(
          width: double.maxFinite,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: recherche,
                autofocus: true,
                decoration: const InputDecoration(
                  labelText: 'Matricule ou nom',
                  prefixIcon: Icon(Icons.search),
                ),
                onChanged: (_) => setEtat(() {}),
              ),
              const SizedBox(height: 8),
              Flexible(
                child: ListView(
                  shrinkWrap: true,
                  children: [
                    for (final m in service.membresAdmin.where((m) {
                      final q = recherche.text.trim().toLowerCase();
                      if (q.isEmpty) return true;
                      return m.matricule.toLowerCase().contains(q) ||
                          m.nomComplet.toLowerCase().contains(q);
                    }).take(20))
                      ListTile(
                        title: Text(m.nomComplet),
                        subtitle: Text(m.matricule),
                        onTap: () {
                          choix = m;
                          Navigator.of(context).pop();
                        },
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Annuler'),
          ),
        ],
      ),
    ),
  );
  return choix;
}

/// Personne choisie dans un formulaire administrateur : membre
/// de l'application ou personne hors système.
class PersonneChoisie {
  const PersonneChoisie({
    required this.id,
    required this.nom,
    required this.externe,
    this.estNouvelle = false,
  });
  final String id;
  final String nom;
  final bool externe;
  final bool estNouvelle;
}

/// Choix d'une personne par nom : d'abord les membres, puis les
/// personnes hors système, avec un bouton pour créer une nouvelle
/// fiche hors système. `avecRole` ajoute le choix du rôle admin
/// dans le formulaire de création, pour la page Administrateurs.
Future<PersonneChoisie?> _choisirPersonne(
  BuildContext context,
  ServiceT18 service, {
  bool avecRole = false,
}) async {
  await service.chargerPersonnesExternes();
  await service.chargerMembresAdmin();
  final recherche = TextEditingController();
  PersonneChoisie? choix;
  await showDialog<void>(
    context: context,
    builder: (context) => StatefulBuilder(
      builder: (context, setEtat) => AlertDialog(
        title: const Text('Choisir une personne'),
        content: SizedBox(
          width: double.maxFinite,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: recherche,
                autofocus: true,
                decoration: const InputDecoration(
                  labelText: 'Nom ou matricule',
                  prefixIcon: Icon(Icons.search),
                ),
                onChanged: (_) => setEtat(() {}),
              ),
              const SizedBox(height: 8),
              Flexible(
                child: ListView(
                  shrinkWrap: true,
                  children: [
                    for (final m in service.membresAdmin.where((m) {
                      final q = recherche.text.trim().toLowerCase();
                      if (q.isEmpty) return true;
                      return m.matricule.toLowerCase().contains(q) ||
                          m.nomComplet.toLowerCase().contains(q);
                    }).take(20))
                      ListTile(
                        title: Text(m.nomComplet),
                        subtitle: Text(m.matricule),
                        onTap: () {
                          choix = PersonneChoisie(
                            id: m.id,
                            nom: m.nomComplet,
                            externe: false,
                          );
                          Navigator.of(context).pop();
                        },
                      ),
                    for (final p in service.personnesExternes.where((p) {
                      final q = recherche.text.trim().toLowerCase();
                      if (q.isEmpty) return true;
                      return p.nomComplet.toLowerCase().contains(q) ||
                          p.fonction.toLowerCase().contains(q) ||
                          p.contact.toLowerCase().contains(q);
                    }).take(20))
                      ListTile(
                        title: Text(p.nomComplet),
                        subtitle: Text(
                          [p.fonction, 'Hors système']
                              .where((e) => e.isNotEmpty)
                              .join(' · '),
                        ),
                        onTap: () {
                          choix = PersonneChoisie(
                            id: p.id,
                            nom: p.nomComplet,
                            externe: true,
                          );
                          Navigator.of(context).pop();
                        },
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () async {
              final creee = await _creerPersonneExterne(
                context,
                service,
                avecRole: avecRole,
              );
              if (creee != null) {
                choix = PersonneChoisie(
                  id: creee.id,
                  nom: creee.nomComplet,
                  externe: true,
                  estNouvelle: true,
                );
                if (context.mounted) Navigator.of(context).pop();
              }
            },
            child: const Text('Nouvelle personne'),
          ),
        ],
      ),
    ),
  );
  return choix;
}

/// Formulaire pro d'une fiche personne hors système : nom,
/// fonction, contact, établissement. `avecRole` ajoute le rôle
/// admin désigné, pour la page Administrateurs.
Future<PersonneExterne?> _creerPersonneExterne(
  BuildContext context,
  ServiceT18 service, {
  bool avecRole = false,
}) async {
  final nom = TextEditingController();
  final fonction = TextEditingController();
  final contact = TextEditingController();
  String? etablissementId;
  String role = 'admin_etablissement';
  final ok = await showDialog<bool>(
    context: context,
    builder: (context) => StatefulBuilder(
      builder: (context, setEtat) => AlertDialog(
        title: const Text('Nouvelle personne hors système'),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nom,
                autofocus: true,
                decoration: const InputDecoration(
                  labelText: 'Nom complet',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: fonction,
                decoration: const InputDecoration(
                  labelText: 'Fonction (facultatif)',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: contact,
                keyboardType: TextInputType.phone,
                decoration: const InputDecoration(
                  labelText: 'Contact (facultatif)',
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: etablissementId,
                isExpanded: true,
                decoration: const InputDecoration(
                  labelText: 'Établissement (facultatif)',
                  border: OutlineInputBorder(),
                ),
                items: [
                  const DropdownMenuItem(
                    value: null,
                    child: Text('Structure'),
                  ),
                  for (final e in service.etablissements)
                    DropdownMenuItem(value: e.id, child: Text(e.nom)),
                ],
                onChanged: (v) => setEtat(() => etablissementId = v),
              ),
              if (avecRole) ...[
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: role,
                  isExpanded: true,
                  decoration: const InputDecoration(
                    labelText: 'Rôle',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(
                      value: 'admin_etablissement',
                      child: Text('Administrateur d’établissement'),
                    ),
                    DropdownMenuItem(
                      value: 'admin_general',
                      child: Text('Administrateur général'),
                    ),
                  ],
                  onChanged: (v) => setEtat(() => role = v ?? role),
                ),
              ],
            ],
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Créer'),
          ),
        ],
      ),
    ),
  );
  if (ok != true) return null;
  if (nom.text.trim().isEmpty) {
    _message(context, 'Le nom est obligatoire.');
    return null;
  }
  if (avecRole && role == 'admin_etablissement' && etablissementId == null) {
    _message(context, 'Choisissez un établissement.');
    return null;
  }
  final creee = await service.creerPersonneExterne({
    'nom_complet': nom.text.trim(),
    if (fonction.text.trim().isNotEmpty) 'fonction': fonction.text.trim(),
    if (contact.text.trim().isNotEmpty) 'contact': contact.text.trim(),
    if (etablissementId != null) 'etablissement_id': etablissementId,
    if (avecRole) 'role_admin': role,
  });
  if (creee == null && context.mounted) {
    _message(context, 'Création impossible.');
  }
  return creee;
}

/// Choix d'une date, affichée ensuite au format jour/mois/année.
Future<DateTime?> _choisirDate(
  BuildContext context,
  DateTime initial,
) =>
    showDatePicker(
      context: context,
      initialDate: initial,
      firstDate: DateTime(2019),
      lastDate: DateTime(2100),
    );

// ------------------------------------------------------------------
// Lot 1
// ------------------------------------------------------------------

/// 1. Comptabilité complète.
class PageComptabiliteAdmin extends StatefulWidget {
  const PageComptabiliteAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageComptabiliteAdmin> createState() => _PageComptabiliteAdminState();
}

class _PageComptabiliteAdminState extends State<PageComptabiliteAdmin>
    with SingleTickerProviderStateMixin {
  var _charge = false;
  String? _filtreStatut;
  final _recherche = TextEditingController();
  var _filtreRecherche = '';
  Map<String, dynamic>? _objectif;
  List<PaiementAdmin> _refuses = [];
  final _serviceCompta = ServiceComptaReel();
  late final _controleurOnglets = TabController(length: 3, vsync: this);

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _recherche.dispose();
    _controleurOnglets.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    // Correction de suivi, 27 nov. 2026 : la lecture groupée
    // apporte le Flux financier, les chiffres vivent seulement
    // dans l'Espace structure.
    await widget.service.chargerTableauDeBord();
    await widget.service.chargerPaiementsEnAttente();
    await widget.service.chargerTotauxPaiements();
    await widget.service.chargerPaiementsTous(statut: _filtreStatut);
    try {
      _objectif = await api.getObjectifDon();
    } catch (_) {
      _objectif = null;
    }
    try {
      final lignes = await api.fetchAdminPayments(statut: 'refuse');
      _refuses = [for (final l in lignes) PaiementAdmin.depuisJson(l)];
    } catch (_) {
      _refuses = [];
    }
    if (mounted) setState(() => _charge = true);
  }

  List<PaiementAdmin> get _historiqueVisible {
    final saisie = _filtreRecherche.trim().toLowerCase();
    final tous = widget.service.paiementsTous;
    if (saisie.isEmpty) return tous;
    return tous
        .where((p) =>
            p.libelle.toLowerCase().contains(saisie) ||
            p.nomMembre.toLowerCase().contains(saisie) ||
            p.reference.toLowerCase().contains(saisie))
        .toList();
  }

  /// Objectif de don, 9 points, point 6 : création ou
  /// modification par la structure, la jauge se met à jour.
  Future<void> _modifierObjectif() async {
    final libelle =
        TextEditingController(text: (_objectif?['libelle'] ?? '').toString());
    final cible = TextEditingController(
      text: (_objectif?['cible_fcfa'] as num?)?.toString() ?? '',
    );
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Objectif de don'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: libelle,
              decoration: const InputDecoration(
                labelText: 'Libellé',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: cible,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: 'Objectif en FCFA',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Enregistrer'),
          ),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    final montant = int.tryParse(cible.text.trim());
    if (libelle.text.trim().isEmpty || montant == null || montant <= 0) {
      _message(context, 'Indiquez un libellé et un objectif en FCFA.');
      return;
    }
    try {
      final id = (_objectif?['id'] ?? '').toString();
      if (id.isEmpty) {
        await api.creerObjectifDon(libelle.text.trim(), montant);
      } else {
        await api.modifierObjectifDon(id, libelle.text.trim(), montant);
      }
      _message(context, 'Objectif enregistré.');
      _charger();
    } on ApiException catch (e) {
      _message(context, e.message);
    }
  }

  /// Export CSV de la comptabilité, 9 points, point 6.
  Future<void> _exporterCsv() async {
    await downloadBytesFile(
      'comptabilite.csv',
      utf8.encode(widget.service.exporterPaiementsCsv()),
      'text/csv',
    );
    if (mounted) _message(context, 'Export fait.');
  }

  /// Flux financier du mois, correction de suivi 27 nov. 2026 :
  /// les chiffres ne vivent plus ici, seulement dans l'Espace
  /// structure. Vert pour les entrées, rouge pour les dépenses,
  /// par établissement.
  List<Widget> _fluxFinancier(
    ServiceT18 service,
    ComptabiliteAdmin? compta,
  ) {
    final enfants = <Widget>[];
    if (compta != null) {
      final totaux = compta.totaux;
      final entrees = (totaux['entrees'] as num?)?.toInt() ?? 0;
      final depenses = (totaux['depenses'] as num?)?.toInt() ?? 0;
      final solde = (totaux['solde'] as num?)?.toInt() ?? 0;
      final max = entrees > depenses ? entrees : depenses;
      enfants.add(const _TitreBloc('Flux financier'));
      enfants.add(
        _BarreFlux(
          libelle: 'Entrées',
          montant: entrees,
          max: max,
          couleur: const Color(0xFF15803D),
        ),
      );
      enfants.add(
        _BarreFlux(
          libelle: 'Dépenses',
          montant: depenses,
          max: max,
          couleur: const Color(0xFFB91C1C),
        ),
      );
      enfants.add(
        _Ligne(titre: 'Solde', sousTitre: formaterFcfa(solde)),
      );
      final parEtab = <String, (int, int)>{};
      for (final ligne in compta.lignes) {
        final nom = (ligne['etablissement'] ?? '').toString().trim();
        final cle = nom.isEmpty ? 'Structure' : nom;
        final montant = (ligne['montant_fcfa'] as num?)?.toInt() ?? 0;
        final (e, d) = parEtab[cle] ?? (0, 0);
        parEtab[cle] = ligne['categorie'] == 'depense'
            ? (e, d + montant)
            : (e + montant, d);
      }
      if (parEtab.length > 1) {
        enfants.add(const _TitreBloc('Par établissement'));
        for (final entree in parEtab.entries) {
          enfants.add(
            _Ligne(
              titre: entree.key,
              sousTitre:
                  'Entrées ${formaterFcfa(entree.value.$1)} · Dépenses ${formaterFcfa(entree.value.$2)}',
            ),
          );
        }
      }
    }
    return enfants;
  }

  Future<void> _valider(PaiementAdmin p) async {
    final reference = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Valider ce paiement'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              '${p.libelle} · ${formaterFcfa(p.montantFcfa)}'
              '${p.nomMembre.isNotEmpty ? ' · ${p.nomMembre}' : ''}',
            ),
            const SizedBox(height: 12),
            TextField(
              controller: reference,
              decoration: const InputDecoration(
                labelText: 'Référence Wave (facultatif)',
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'La facture est émise par le serveur après validation.',
              style: TextStyle(fontSize: 13, color: Colors.black54),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Valider'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final valide = await widget.service.validerPaiement(
      p.id,
      waveTransactionId:
          reference.text.trim().isEmpty ? null : reference.text.trim(),
    );
    if (!mounted) return;
    _message(
      context,
      valide ? 'Paiement validé.' : 'Validation impossible.',
    );
    if (valide) setState(() {});
  }

  /// Refus d'un paiement en attente, avec motif, lot scanner
  /// 29 nov. 2026. La route existait, elle n'était branchée nulle part.
  Future<void> _refuser(PaiementAdmin p) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Refuser ce paiement'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              '${p.libelle} · ${formaterFcfa(p.montantFcfa)}'
              '${p.nomMembre.isNotEmpty ? ' · ${p.nomMembre}' : ''}',
            ),
            const SizedBox(height: 12),
            TextField(
              controller: motif,
              maxLines: 2,
              decoration: const InputDecoration(
                labelText: 'Motif (facultatif)',
                border: OutlineInputBorder(),
              ),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Refuser'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final refuse = await widget.service.refuserPaiement(
      p.id,
      motif: motif.text.trim().isEmpty ? null : motif.text.trim(),
    );
    if (!mounted) return;
    _message(context, refuse ? 'Paiement refusé.' : 'Refus impossible.');
    if (refuse) _charger();
  }

  /// Réintégration d'un paiement refusé, lot scanner 29 nov.
  /// 2026 : il revient en attente, à valider ensuite.
  Future<void> _reintegrer(PaiementAdmin p) async {
    final ok = await widget.service.reintegrerPaiement(p.id);
    if (!mounted) return;
    _message(
      context,
      ok ? 'Paiement réintégré, à valider.' : 'Réintégration impossible.',
    );
    if (ok) _charger();
  }

  /// Tout valider, lot scanner 29 nov. 2026 : le serveur valide
  /// les paiements en attente un par un, chacun avec son audit.
  Future<void> _toutValider() async {
    final nombre = widget.service.paiementsEnAttente.length;
    if (nombre == 0) return;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Tout valider'),
        content: Text('Valider les $nombre paiements en attente ?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Tout valider'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final resultat = await widget.service.toutValiderPaiements();
    if (!mounted) return;
    if (resultat == null) {
      _message(context, 'Validation impossible.');
      return;
    }
    final valides = (resultat['valides'] as num?)?.toInt() ?? 0;
    final echecs = (resultat['echecs'] as List?)?.length ?? 0;
    _message(
      context,
      echecs > 0
          ? '$valides paiements validés, $echecs en échec.'
          : '$valides paiements validés.',
    );
    _charger();
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final compta = service.comptabilite;
    final totaux = service.totauxPaiements;
    return PageAdmin(
      titre: 'Comptabilité',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 12),
                  child: Row(
                    children: [
                      _CarteSynthese(
                        libelle: 'Confirmé',
                        valeur: formaterFcfa(
                          (totaux['total_confirme'] as num?)?.toInt() ?? 0,
                        ),
                        onTap: () => _filtrer('confirme'),
                      ),
                      const SizedBox(width: 12),
                      _CarteSynthese(
                        libelle: 'À valider',
                        valeur: '${service.paiementsEnAttente.length}',
                        onTap: () => _filtrer('en_attente'),
                      ),
                      const SizedBox(width: 12),
                      _CarteSynthese(
                        libelle: 'Refusés 72h',
                        valeur: '${_refuses.length}',
                        onTap: () => _filtrer('refuse'),
                      ),
                    ],
                  ),
                ),
                TabBar(
                  controller: _controleurOnglets,
                  labelColor: PaletteNouvelle.bleuNuit,
                  unselectedLabelColor: Colors.black54,
                  indicatorColor: PaletteNouvelle.or,
                  tabs: const [
                    Tab(text: 'Encaissements'),
                    Tab(text: 'Opérations'),
                    Tab(text: 'États & PDF'),
                  ],
                ),
                Expanded(
                  child: TabBarView(
                    controller: _controleurOnglets,
                    children: [
                      _ongletEncaissements(service, compta),
                      _ongletOperations(),
                      _ongletEtats(),
                    ],
                  ),
                ),
              ],
            ),
    );
  }

  /// Une carte de synthèse ouvre l'onglet Encaissements avec
  /// le filtre voulu.
  void _filtrer(String statut) {
    _filtreStatut = statut;
    _controleurOnglets.animateTo(0);
    _charger();
  }

  void _aller(BuildContext context, Widget page) {
    Navigator.of(context).push(MaterialPageRoute(builder: (_) => page));
  }

  /// Encaissements, vue unifiée 28 nov. 2026 : le contenu de
  /// l'ancienne Comptabilité simple, flux, objectif de don,
  /// refusés 72h, à valider, historique avec recherche et
  /// scanner QR, export CSV. Les chiffres vivent seulement
  /// dans l'Espace structure, pas ici.
  Widget _ongletEncaissements(
    ServiceT18 service,
    ComptabiliteAdmin? compta,
  ) {
    return RefreshIndicator(
      onRefresh: _charger,
      child: ListView(
        padding: EdgeInsets.fromLTRB(
          20,
          16,
          20,
          32 + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          // Lot scanner, 29 nov. 2026 : gros bouton en tête, à la
          // place de la petite icône à côté de la recherche.
          SizedBox(
            width: double.infinity,
            child: FilledButton.icon(
              onPressed: () => Navigator.of(context).push(
                MaterialPageRoute(
                  builder: (_) => PageScannerPresence(service: service),
                ),
              ),
              icon: const Icon(Icons.qr_code_scanner_outlined),
              label: const Text('Scanner un QR · Paiement espèces'),
            ),
          ),
          const SizedBox(height: 8),
          ..._fluxFinancier(service, compta),
          const _TitreBloc('Dons'),
          if (_objectif == null || _objectif?['actif'] != true)
            _Ligne(
              titre: 'Aucun objectif de don.',
              trailing: FilledButton(
                onPressed: _modifierObjectif,
                child: const Text('Créer'),
              ),
            )
          else ...[
            _Ligne(
              titre: (_objectif?['libelle'] ?? '').toString(),
              sousTitre:
                  '${formaterFcfa((_objectif?['collecte_fcfa'] as num?)?.toInt() ?? 0)} collectés sur ${formaterFcfa((_objectif?['cible_fcfa'] as num?)?.toInt() ?? 0)} · ${(_objectif?['pourcentage'] as num?)?.toInt() ?? 0} %',
              trailing: TextButton(
                onPressed: _modifierObjectif,
                child: const Text('Modifier'),
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 4),
              child: LinearProgressIndicator(
                value:
                    (((_objectif?['pourcentage'] as num?)?.toDouble() ?? 0) /
                            100)
                        .clamp(0, 1),
                backgroundColor: Colors.black12,
                color: PaletteNouvelle.or,
                minHeight: 8,
                borderRadius: BorderRadius.circular(4),
              ),
            ),
          ],
          const _TitreBloc('Refusés'),
          const Text(
            'Supprimés automatiquement après 72 heures.',
            style: TextStyle(color: Colors.black54, fontSize: 13),
          ),
          const SizedBox(height: 8),
          if (_refuses.isEmpty)
            const _Vide('Aucun paiement refusé.')
          else
            for (final p in _refuses)
              _Ligne(
                titre: '${p.libelle} · ${formaterFcfa(p.montantFcfa)}',
                sousTitre: [
                  p.libelleStatut,
                  if (p.nomMembre.isNotEmpty) p.nomMembre,
                  if (p.motifRefus.isNotEmpty) 'Motif : ${p.motifRefus}',
                  if (p.creeLe != null) afficherDate(p.creeLe!),
                ].join(' · '),
                trailing: OutlinedButton(
                  onPressed: () => _reintegrer(p),
                  child: const Text('Réintégrer'),
                ),
              ),
          const _TitreBloc('À valider'),
          if (service.paiementsEnAttente.isNotEmpty) ...[
            Align(
              alignment: Alignment.centerLeft,
              child: FilledButton.icon(
                onPressed: _toutValider,
                icon: const Icon(Icons.check_circle_outlined),
                label: Text(
                  'Tout valider (${service.paiementsEnAttente.length})',
                ),
              ),
            ),
            const SizedBox(height: 8),
          ],
          if (service.paiementsEnAttente.isEmpty)
            const _Vide('Aucun paiement en attente.')
          else
            for (final p in service.paiementsEnAttente)
              _Ligne(
                titre: '${p.libelle} · ${formaterFcfa(p.montantFcfa)}',
                sousTitre: [
                  if (p.nomMembre.isNotEmpty) p.nomMembre,
                  if (p.matricule.isNotEmpty) p.matricule,
                  if (p.moyen.isNotEmpty) p.moyen,
                  if (p.creeLe != null) afficherDate(p.creeLe!),
                ].join(' · '),
                trailing: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    TextButton(
                      onPressed: () => _refuser(p),
                      child: const Text('Refuser'),
                    ),
                    const SizedBox(width: 4),
                    FilledButton(
                      onPressed: () => _valider(p),
                      child: const Text('Valider'),
                    ),
                  ],
                ),
              ),
          const _TitreBloc('Historique'),
          TextField(
            controller: _recherche,
            decoration: InputDecoration(
              hintText: 'Rechercher une transaction…',
              filled: true,
              fillColor: Colors.white,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
                borderSide: BorderSide.none,
              ),
              suffixIcon: const Icon(Icons.search),
            ),
            onChanged: (v) => setState(() => _filtreRecherche = v),
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            children: [
              for (final (valeur, libelle) in [
                (null, 'Tous'),
                ('en_attente', 'En attente'),
                ('confirme', 'Confirmés'),
                ('refuse', 'Refusés'),
              ])
                ChoiceChip(
                  label: Text(libelle),
                  selected: _filtreStatut == valeur,
                  onSelected: (_) {
                    _filtreStatut = valeur;
                    _charger();
                  },
                ),
            ],
          ),
          const SizedBox(height: 8),
          if (_historiqueVisible.isEmpty)
            const _Vide('Aucun paiement dans cet état.')
          else
            for (final p in _historiqueVisible)
              _Ligne(
                titre: '${p.libelle} · ${formaterFcfa(p.montantFcfa)}',
                sousTitre: [
                  p.libelleStatut,
                  if (p.nomMembre.isNotEmpty) p.nomMembre,
                  if (p.reference.isNotEmpty) p.reference,
                  if (p.creeLe != null) afficherDate(p.creeLe!),
                ].join(' · '),
              ),
          const SizedBox(height: 16),
          OutlinedButton.icon(
            onPressed: _exporterCsv,
            icon: const Icon(Icons.file_download_outlined),
            label: const Text('Exporter la comptabilité (CSV)'),
          ),
        ],
      ),
    );
  }

  /// Opérations : les sections du module complet qui créent
  /// ou suivent une opération, nouvelle opération, double
  /// validation, transactions, trésorerie, budgets,
  /// départements, multi-devises.
  Widget _ongletOperations() {
    final service = _serviceCompta;
    final sections = [
      (
        'Nouvelle opération',
        'Recette ou dépense, avec justificatif',
        LucideIcons.plus,
        () => PageComptaNouvelle(service: service),
      ),
      (
        'Validations',
        'Double validation des dépenses',
        LucideIcons.checkCheck,
        () => PageComptaValidations(service: service),
      ),
      (
        'Transactions',
        'Historique, recherche, détail complet',
        LucideIcons.arrowLeftRight,
        () => PageComptaTransactions(service: service),
      ),
      (
        'Trésorerie',
        'Comptes, rapprochement, transferts',
        LucideIcons.wallet,
        () => PageComptaTresorerie(service: service),
      ),
      (
        'Budgets',
        'Prévu, engagé, payé, disponible',
        LucideIcons.chartPie,
        () => PageComptaBudgets(service: service),
      ),
      (
        'Départements',
        'Fiches, responsable, solde analytique',
        LucideIcons.building2,
        () => PageComptaDepartements(service: service),
      ),
      (
        'Multi-devises',
        'Taux, référence CAD, convertisseur',
        LucideIcons.coins,
        () => PageComptaDevises(service: service),
      ),
    ];
    return _grilleSections(sections);
  }

  /// États & PDF : les sections du module complet qui
  /// arrêtent les comptes, tableau de bord, journal, bilan,
  /// rapports, rôles, audit et réglages.
  Widget _ongletEtats() {
    final service = _serviceCompta;
    final sections = [
      (
        'Tableau de bord',
        'Recettes, dépenses, trésorerie, alertes',
        LucideIcons.layoutDashboard,
        () => PageComptaTableauBord(service: service),
      ),
      (
        'Journal comptable',
        'Partie double, plan, grand livre, balance',
        LucideIcons.bookOpen,
        () => PageComptaJournal(service: service),
      ),
      (
        'Bilan et résultats',
        'Bilan OBNL, résultat, trésorerie',
        LucideIcons.landmark,
        () => PageComptaEtats(service: service),
      ),
      (
        'Rapports',
        'PDF et Excel, période et devise',
        LucideIcons.download,
        () => PageComptaRapports(service: service),
      ),
      (
        'Rôles, audit, réglages',
        'Droits, journal, paramètres, clôture',
        LucideIcons.settings,
        () => PageComptaAdmin(service: service),
      ),
    ];
    return _grilleSections(sections);
  }

  /// Grille des sections du module complet, même carte que
  /// l'ancien accueil de la Comptabilité complète.
  Widget _grilleSections(
    List<(String, String, IconData, Widget Function())> sections,
  ) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
      children: [
        GridView.builder(
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2,
            mainAxisSpacing: 12,
            crossAxisSpacing: 12,
            childAspectRatio: 1.35,
          ),
          itemCount: sections.length,
          itemBuilder: (context, i) {
            final s = sections[i];
            return ComptaCarte(
              onTap: () => _aller(context, s.$4()),
              enfant: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(s.$3, size: 22, color: const Color(0xFF8A6A12)),
                  const SizedBox(height: 8),
                  Text(
                    s.$1,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    s.$2,
                    style:
                        const TextStyle(fontSize: 12, color: Colors.black54),
                  ),
                ],
              ),
            );
          },
        ),
      ],
    );
  }
}

/// Carte de synthèse de la Comptabilité unifiée, 28 nov. 2026 :
/// une valeur, un libellé, un tap qui filtre l'historique.
class _CarteSynthese extends StatelessWidget {
  const _CarteSynthese({
    required this.libelle,
    required this.valeur,
    required this.onTap,
  });
  final String libelle;
  final String valeur;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Card(
        color: Colors.white,
        margin: EdgeInsets.zero,
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(12),
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  valeur,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontFamily: 'Cinzel',
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: PaletteNouvelle.bleuNuit,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  libelle,
                  style: const TextStyle(fontSize: 12, color: Colors.black54),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Détail des cotisations et paiements, correction de suivi
/// 27 nov. 2026 : la carte Cotisations du tableau de bord
/// ouvre ce vrai détail, au lieu de filtrer l'historique
/// sur place.
class PageDetailCotisationsAdmin extends StatefulWidget {
  const PageDetailCotisationsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageDetailCotisationsAdmin> createState() =>
      _PageDetailCotisationsAdminState();
}

class _PageDetailCotisationsAdminState
    extends State<PageDetailCotisationsAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerPaiementsCotisations();
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final totaux = service.totauxCotisations;
    return PageAdmin(
      titre: 'Cotisations',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : RefreshIndicator(
              onRefresh: _charger,
              child: ListView(
                padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                children: [
                  const _TitreBloc('Totaux'),
                  _Ligne(
                    titre: 'Confirmé',
                    sousTitre: formaterFcfa(
                      (totaux['total_confirme'] as num?)?.toInt() ?? 0,
                    ),
                  ),
                  _Ligne(
                    titre: 'En attente',
                    sousTitre: formaterFcfa(
                      (totaux['total_en_attente'] as num?)?.toInt() ?? 0,
                    ),
                  ),
                  const _TitreBloc('Paiements'),
                  if (service.paiementsCotisations.isEmpty)
                    const _Vide('Aucune cotisation.')
                  else
                    for (final p in service.paiementsCotisations)
                      _Ligne(
                        titre:
                            '${p.libelle} · ${formaterFcfa(p.montantFcfa)}',
                        sousTitre: [
                          p.libelleStatut,
                          if (p.nomMembre.isNotEmpty) p.nomMembre,
                          if (p.matricule.isNotEmpty) p.matricule,
                          if (p.creeLe != null) afficherDate(p.creeLe!),
                        ].join(' · '),
                      ),
                ],
              ),
            ),
    );
  }
}

/// Grille des 6 chiffres du tableau de bord, chaque carte
/// s'ouvre au toucher sur le détail rattaché. Hauteur libre,
/// 28 nov. 2026 : une hauteur fixe de 64 coupait le libellé
/// sur deux lignes, la carte prend la hauteur de son contenu.
class GrilleChiffresAdmin extends StatelessWidget {
  const GrilleChiffresAdmin({required this.chiffres, required this.onOuvrir});
  final List<ChiffreAdmin> chiffres;
  final void Function(int index) onOuvrir;

  @override
  Widget build(BuildContext context) {
    return LayoutBuilder(
      builder: (context, contraintes) {
        final largeur =
            (contraintes.maxWidth - Grille.tuile) / 2;
        return Wrap(
          spacing: Grille.tuile,
          runSpacing: Grille.tuile,
          children: [
            for (var index = 0; index < chiffres.length; index++)
              SizedBox(
                width: largeur,
                child: _CarteChiffre(
                  chiffre: chiffres[index],
                  onTap: () => onOuvrir(index),
                ),
              ),
          ],
        );
      },
    );
  }
}

class _CarteChiffre extends StatelessWidget {
  const _CarteChiffre({required this.chiffre, required this.onTap});
  final ChiffreAdmin chiffre;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Card(
      color: Colors.white,
      margin: EdgeInsets.zero,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                chiffre.valeur,
                style: const TextStyle(
                  fontFamily: 'Cinzel',
                  fontSize: 22,
                  fontWeight: FontWeight.w700,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
              const SizedBox(height: 2),
              Text(
                chiffre.libelle,
                style: const TextStyle(
                  fontSize: 12,
                  color: Colors.black54,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Barre du flux financier : libellé, montant en couleur,
/// barre proportionnelle au plus grand des deux.
class _BarreFlux extends StatelessWidget {
  const _BarreFlux({
    required this.libelle,
    required this.montant,
    required this.max,
    required this.couleur,
  });
  final String libelle;
  final int montant;
  final int max;
  final Color couleur;

  @override
  Widget build(BuildContext context) {
    final ratio = max <= 0 ? 0.0 : montant / max;
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text(
                libelle,
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
              Text(
                formaterFcfa(montant),
                style: TextStyle(
                  fontWeight: FontWeight.w700,
                  color: couleur,
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(
              value: ratio,
              minHeight: 8,
              backgroundColor: Colors.black12,
              valueColor: AlwaysStoppedAnimation(couleur),
            ),
          ),
        ],
      ),
    );
  }
}

/// 2. Publier une actualité, un seul outil, correction de
/// suivi 27 nov. 2026 : texte, audio ou vidéo selon le choix,
/// établissement, programmation. L'audio revient, il existait
/// dans la version précédente.
class PagePublierActualite extends StatefulWidget {
  const PagePublierActualite({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PagePublierActualite> createState() => _PagePublierActualiteState();
}

class _PagePublierActualiteState extends State<PagePublierActualite> {
  final _formulaire = GlobalKey<FormState>();
  final _titre = TextEditingController();
  final _texte = TextEditingController();
  final _lien = TextEditingController();
  final _lieu = TextEditingController();
  // Audio, studio 29 nov. 2026, maquette : orateur et durée.
  final _orateur = TextEditingController();
  final _duree = TextEditingController();
  String _mode = 'texte';
  String? _etablissementId;
  DateTime? _programmeeLe;
  DateTime? _dateEvenement;
  // Horaire de l'événement, maquette 29 nov. 2026 : l'heure se
  // combine à la date, aucune colonne nouvelle côté serveur.
  TimeOfDay? _heureEvenement;
  var _inscriptionEnLigne = false;
  List<int>? _audioOctets;
  String? _audioNom;
  List<int>? _imageOctets;
  String? _imageNom;
  // Vidéo, studio 29 nov. 2026, maquette : fichier MP4 importé
  // et miniature, téléversés à la publication.
  List<int>? _videoOctets;
  String? _videoNom;
  List<int>? _miniatureOctets;
  String? _miniatureNom;
  String _categorie = 'Actualité';
  String _audience = 'tous';
  var _epingle = false;
  var _notifier = true;
  var _enCours = false;
  // Enregistrement audio, même magnétophone que la messagerie.
  EnregistreurAudioRecord? _enregistreur;
  var _enregistrementEnCours = false;

  static const _categories = [
    'Actualité',
    'Enseignement',
    'Vie de l’église',
    'Jeunesse & Campus',
    'Urgence',
  ];
  static const _audiences = [
    ('tous', 'Tous les membres'),
    ('responsables', 'Responsables & Ouvriers'),
    ('jeunes', 'Jeunes & Étudiants'),
    ('parents', 'Parents'),
  ];

  bool get _estActualite => _mode == 'texte' || _mode == 'evenement';

  @override
  void initState() {
    super.initState();
    widget.service.chargerEtablissements();
  }

  @override
  void dispose() {
    _titre.dispose();
    _texte.dispose();
    _lien.dispose();
    _lieu.dispose();
    _orateur.dispose();
    _duree.dispose();
    _enregistreur?.liberer();
    super.dispose();
  }

  Future<void> _choisirAudio() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['mp3', 'm4a', 'wav', 'aac', 'ogg'],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, 'Impossible de lire ce fichier.');
      return;
    }
    setState(() {
      _audioOctets = octets;
      _audioNom = fichier.name;
    });
  }

  /// Image de couverture, studio 28 nov. 2026 : 5 Mo maximum,
  /// limite du serveur, JPEG, PNG ou WebP.
  Future<void> _choisirImage() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['jpg', 'jpeg', 'png', 'webp'],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, 'Impossible de lire ce fichier.');
      return;
    }
    if (octets.length > 5 * 1024 * 1024) {
      _message(context, 'Image trop lourde, 5 Mo maximum.');
      return;
    }
    setState(() {
      _imageOctets = octets;
      _imageNom = fichier.name;
    });
  }

  /// Formats du studio, maquette 29 nov. 2026 : le format se
  /// choisit par tiroir, pas par onglets segmentés.
  static const _formats = [
    ('texte', 'Actualité texte', 'Un texte avec image, épinglé ou non.'),
    ('audio', 'Message audio', 'Un fichier importé ou enregistré.'),
    ('video', 'Capsule vidéo', 'Un lien ou un fichier MP4.'),
    ('evenement', 'Événement', 'Une date, un horaire, un lieu.'),
  ];

  static const _iconesFormats = {
    'texte': Icons.article_outlined,
    'audio': Icons.mic_outlined,
    'video': Icons.videocam_outlined,
    'evenement': Icons.event_outlined,
  };

  String get _libelleFormat {
    for (final f in _formats) {
      if (f.$1 == _mode) return f.$2;
    }
    return 'Actualité texte';
  }

  Future<void> _choisirFormat() async {
    final choix = await showModalBottomSheet<String>(
      context: context,
      builder: (context) => SafeArea(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const SizedBox(height: 8),
            const Text('Format de publication',
                style: TextStyle(fontWeight: FontWeight.w800)),
            const SizedBox(height: 8),
            for (final f in _formats)
              ListTile(
                leading: Icon(
                  _iconesFormats[f.$1],
                  color: PaletteNouvelle.bleuNuit,
                ),
                title: Text(f.$2),
                subtitle: Text(f.$3),
                trailing: f.$1 == _mode
                    ? const Icon(Icons.check,
                        color: PaletteNouvelle.orFonce)
                    : null,
                onTap: () => Navigator.of(context).pop(f.$1),
              ),
            SizedBox(height: MediaQuery.paddingOf(context).bottom),
          ],
        ),
      ),
    );
    if (choix != null && choix != _mode && mounted) {
      setState(() => _mode = choix);
    }
  }

  /// Enregistrement audio, maquette 29 nov. 2026 : le même
  /// magnétophone que la messagerie, micro demandé au moment
  /// voulu, jamais à l'avance. La durée mesurée remplit le
  /// champ Durée, l'orateur reste à saisir.
  Future<void> _enregistrerAudio() async {
    if (_enregistrementEnCours) {
      final son = await _enregistreur?.arreter();
      if (!mounted) return;
      setState(() => _enregistrementEnCours = false);
      if (son == null) return;
      final extension = switch (son.mime) {
        'audio/webm' => 'webm',
        'audio/mpeg' => 'mp3',
        'audio/ogg' => 'ogg',
        'audio/vnd.wave' || 'audio/x-wav' => 'wav',
        _ => 'm4a',
      };
      setState(() {
        _audioOctets = son.octets;
        _audioNom = 'enregistrement.$extension';
        _duree.text = formaterDureeMagnetophone(
          Duration(milliseconds: son.dureeMs),
        );
      });
      return;
    }
    final enregistreur = _enregistreur ??= EnregistreurAudioRecord();
    final demarre = await enregistreur.demarrer();
    if (!mounted) return;
    if (!demarre) {
      _message(
        context,
        enregistreur.derniereErreur ??
            'Enregistrement impossible, vérifie le micro.',
      );
      return;
    }
    setState(() => _enregistrementEnCours = true);
  }

  /// Import MP4, maquette 29 nov. 2026 : 25 Mo maximum, limite
  /// du serveur, comme les vidéos des stories. Le téléversement
  /// a lieu à la publication, pas avant.
  Future<void> _choisirVideo() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['mp4'],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, 'Impossible de lire ce fichier.');
      return;
    }
    if (octets.length > 25 * 1024 * 1024) {
      _message(context, 'Vidéo trop lourde, 25 Mo maximum.');
      return;
    }
    setState(() {
      _videoOctets = octets;
      _videoNom = fichier.name;
    });
  }

  /// Miniature de la capsule vidéo, maquette 29 nov. 2026 :
  /// même limite que l'image de couverture, 5 Mo.
  Future<void> _choisirMiniature() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['jpg', 'jpeg', 'png', 'webp'],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, 'Impossible de lire ce fichier.');
      return;
    }
    if (octets.length > 5 * 1024 * 1024) {
      _message(context, 'Image trop lourde, 5 Mo maximum.');
      return;
    }
    setState(() {
      _miniatureOctets = octets;
      _miniatureNom = fichier.name;
    });
  }

  /// Date de l'événement avec son horaire, maquette 29 nov.
  /// 2026 : l'heure se combine à la date, le serveur stocke
  /// déjà un horodatage.
  DateTime? get _dateEvenementComplete {
    final d = _dateEvenement;
    if (d == null) return null;
    final h = _heureEvenement;
    if (h == null) return d;
    return DateTime(d.year, d.month, d.day, h.hour, h.minute);
  }

    /// Entoure la sélection de marqueurs, **gras** ou _italique_,
  /// curseur entre les marqueurs sans sélection.
  void _entourer(String avant, String apres) {
    final texte = _texte.text;
    final selection = _texte.selection;
    final debut = selection.isValid ? selection.start : texte.length;
    final fin = selection.isValid ? selection.end : texte.length;
    final choisi = texte.substring(debut, fin);
    final nouveau =
        texte.substring(0, debut) + avant + choisi + apres + texte.substring(fin);
    _texte.value = TextEditingValue(
      text: nouveau,
      selection:
          TextSelection.collapsed(offset: debut + avant.length + choisi.length),
    );
    setState(() {});
  }

  /// Ajoute « - » en début de ligne, une liste.
  void _insererListe() {
    final texte = _texte.text;
    final selection = _texte.selection;
    final curseur = selection.isValid ? selection.start : texte.length;
    final debutLigne = texte.lastIndexOf('\n', curseur - 1) + 1;
    if (texte.substring(debutLigne, curseur).trimLeft().startsWith('- ')) {
      return;
    }
    final nouveau =
        '${texte.substring(0, debutLigne)}- ${texte.substring(debutLigne)}';
    _texte.value = TextEditingValue(
      text: nouveau,
      selection: TextSelection.collapsed(offset: curseur + 2),
    );
    setState(() {});
  }

  Future<void> _publier({required bool brouillon}) async {
    // Salve 28 nov. 2026 : validation par champ, l'erreur
    // s'affiche sous le champ, plus seulement par message.
    if (_mode == 'evenement' && _dateEvenement == null) {
      _message(context, 'Choisis la date de l’événement.');
      return;
    }
    if (!_formulaire.currentState!.validate()) return;
    setState(() => _enCours = true);
    var ok = false;
    if (_mode == 'texte' || _mode == 'evenement') {
      String? imageId;
      if (_imageOctets != null) {
        try {
          imageId = await api.uploadImageBytes(
            _imageOctets!,
            _imageNom ?? 'couverture',
          );
        } catch (_) {
          if (mounted) {
            setState(() => _enCours = false);
            _message(context, 'Téléversement de l’image impossible.');
          }
          return;
        }
      }
      ok = await widget.service.publierActualite(
        titre: _titre.text.trim(),
        texte: _texte.text.trim(),
        etablissementId: _etablissementId,
        imageId: imageId,
        programmeeLe: _programmeeLe,
        categorie: _categorie,
        epingle: _epingle,
        brouillon: brouillon,
        audience: _audience,
        dateEvenement:
            _mode == 'evenement' ? _dateEvenementComplete : null,
        lieuEvenement:
            _mode == 'evenement' ? _lieu.text.trim() : null,
        inscriptionEnLigne:
            _mode == 'evenement' ? _inscriptionEnLigne : null,
        notifier: _notifier,
      );
    } else if (_mode == 'audio') {
      String? audioId;
      if (_audioOctets != null) {
        audioId = await widget.service.televerserAudio(
          _audioOctets!,
          _audioNom ?? 'annonce-audio',
        );
        if (audioId == null) {
          if (mounted) {
            setState(() => _enCours = false);
            _message(context, 'Téléversement de l’audio impossible.');
          }
          return;
        }
      }
      ok = await widget.service.publierAnnonceAudio(
        titre: _titre.text.trim(),
        texte: _texte.text.trim().isEmpty ? null : _texte.text.trim(),
        audioId: audioId,
        lienAudio:
            _lien.text.trim().isEmpty ? null : _lien.text.trim(),
        etablissementId: _etablissementId,
        programmeeLe: _programmeeLe,
        categorie: _categorie,
        audience: _audience,
        epingle: _epingle,
        brouillon: brouillon,
        notifier: _notifier,
        orateur:
            _orateur.text.trim().isEmpty ? null : _orateur.text.trim(),
        duree: _duree.text.trim().isEmpty ? null : _duree.text.trim(),
      );
    } else {
      // Capsule vidéo, maquette 29 nov. 2026 : un fichier MP4
      // importé se téléverse et devient le lien, la miniature
      // se téléverse comme une image.
      var lienVideo = _lien.text.trim();
      if (_videoOctets != null) {
        final videoId = await widget.service.televerserVideo(
          _videoOctets!,
          _videoNom ?? 'video.mp4',
        );
        if (videoId == null) {
          if (mounted) {
            setState(() => _enCours = false);
            _message(context, 'Téléversement de la vidéo impossible.');
          }
          return;
        }
        lienVideo = '/fichiers/$videoId';
      }
      String? miniatureId;
      if (_miniatureOctets != null) {
        try {
          miniatureId = await api.uploadImageBytes(
            _miniatureOctets!,
            _miniatureNom ?? 'miniature',
          );
        } catch (_) {
          if (mounted) {
            setState(() => _enCours = false);
            _message(context, 'Téléversement de la miniature impossible.');
          }
          return;
        }
      }
      ok = await widget.service.publierCarteVideo(
        titre: _titre.text.trim(),
        explication:
            _texte.text.trim().isEmpty ? null : _texte.text.trim(),
        lienVideo: lienVideo,
        etablissementId: _etablissementId,
        programmeeLe: _programmeeLe,
        miniatureId: miniatureId,
        categorie: _categorie,
        audience: _audience,
        epingle: _epingle,
        brouillon: brouillon,
        notifier: _notifier,
      );
    }
    if (!mounted) return;
    setState(() => _enCours = false);
    final nom = _mode == 'audio'
        ? 'Annonce audio'
        : _mode == 'video'
            ? 'Carte vidéo'
            : 'Actualité';
    _message(
      context,
      ok
          ? (brouillon ? 'Brouillon enregistré.' : '$nom publiée.')
          : 'Publication impossible.',
    );
    if (ok) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: 'Publier une actualité',
      enfant: Form(
        key: _formulaire,
        child: ListView(
          padding: EdgeInsets.fromLTRB(20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
          children: [
            // Format de publication, maquette 29 nov. 2026 : un
            // tiroir, pas des onglets segmentés.
            OutlinedButton(
              onPressed: _choisirFormat,
              child: Row(
                children: [
                  Icon(_iconesFormats[_mode]),
                  const SizedBox(width: 8),
                  Expanded(child: Text(_libelleFormat)),
                  const Text('Choisir'),
                  const Icon(Icons.keyboard_arrow_down),
                ],
              ),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _titre,
              onChanged: (_) => setState(() {}),
              decoration: const InputDecoration(
                labelText: 'Titre *',
                helperText: 'Le titre s’affiche dans la liste des actualités.',
                border: OutlineInputBorder(),
              ),
              validator: (v) =>
                  (v ?? '').trim().isEmpty ? 'Le titre est obligatoire.' : null,
            ),
            const SizedBox(height: 12),
            if (_estActualite)
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => _entourer('**', '**'),
                      child: const Text('Gras',
                          overflow: TextOverflow.ellipsis),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => _entourer('_', '_'),
                      child: const Text('Italique',
                          overflow: TextOverflow.ellipsis),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton(
                      onPressed: _insererListe,
                      child: const Text('Liste',
                          overflow: TextOverflow.ellipsis),
                    ),
                  ),
                ],
              ),
            if (_estActualite) const SizedBox(height: 12),
            TextFormField(
              controller: _texte,
              onChanged: (_) => setState(() {}),
              maxLines: _mode == 'video' ? 3 : 6,
              maxLength: _estActualite ? 5000 : null,
              decoration: InputDecoration(
                labelText: _mode == 'video'
                    ? 'Explication (facultatif)'
                    : _mode == 'audio'
                        ? 'Texte (facultatif)'
                        : 'Texte *',
                helperText: _mode == 'texte' || _mode == 'evenement'
                    ? 'Le texte de l’actualité.'
                    : 'Un court texte d’accompagnement, si besoin.',
                border: const OutlineInputBorder(),
              ),
              validator: (v) => _mode == 'texte' || _mode == 'evenement'
                  ? (v ?? '').trim().isEmpty
                      ? 'Le texte est obligatoire.'
                      : null
                  : null,
            ),
            if (_mode == 'audio') ...[
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _choisirAudio,
                      icon: const Icon(Icons.audio_file_outlined),
                      label: Text(
                        _audioNom ?? 'Importer audio',
                        overflow: TextOverflow.ellipsis,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton.icon(
                      onPressed: _enCours ? null : _enregistrerAudio,
                      icon: Icon(
                        _enregistrementEnCours
                            ? Icons.stop
                            : Icons.mic_outlined,
                        color: _enregistrementEnCours
                            ? Colors.red
                            : null,
                      ),
                      label: Text(
                        _enregistrementEnCours
                            ? 'Arrêter'
                            : 'Enregistrer',
                      ),
                    ),
                  ),
                ],
              ),
              if (_audioNom != null)
                TextButton(
                  onPressed: () => setState(() {
                    _audioOctets = null;
                    _audioNom = null;
                  }),
                  child: const Text('Retirer le fichier'),
                ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: TextFormField(
                      controller: _duree,
                      decoration: const InputDecoration(
                        labelText: 'Durée',
                        helperText: 'Par exemple 18:30.',
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextFormField(
                      controller: _orateur,
                      decoration: const InputDecoration(
                        labelText: 'Orateur',
                        helperText: 'Par exemple Enseignement.',
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _lien,
                decoration: const InputDecoration(
                  labelText: 'Lien audio (facultatif, sans fichier)',
                  helperText: 'Un fichier audio ou un lien, au choix.',
                  border: OutlineInputBorder(),
                ),
                validator: (v) =>
                    _audioOctets == null && (v ?? '').trim().isEmpty
                        ? 'Choisis un fichier audio ou un lien.'
                        : null,
              ),
            ],
            if (_mode == 'video') ...[
              const SizedBox(height: 12),
              OutlinedButton.icon(
                onPressed: _choisirVideo,
                icon: const Icon(Icons.video_file_outlined),
                label: Text(
                  _videoNom ?? 'Importer un fichier MP4',
                ),
              ),
              if (_videoNom != null)
                TextButton(
                  onPressed: () => setState(() {
                    _videoOctets = null;
                    _videoNom = null;
                  }),
                  child: const Text('Retirer le fichier'),
                ),
              const SizedBox(height: 12),
              OutlinedButton.icon(
                onPressed: _choisirMiniature,
                icon: const Icon(Icons.image_outlined),
                label: Text(_miniatureNom ?? 'Miniature de la vidéo'),
              ),
              if (_miniatureNom != null)
                TextButton(
                  onPressed: () => setState(() {
                    _miniatureOctets = null;
                    _miniatureNom = null;
                  }),
                  child: const Text('Retirer la miniature'),
                ),
              const SizedBox(height: 12),
              TextFormField(
                controller: _lien,
                onChanged: (_) => setState(() {}),
                decoration: const InputDecoration(
                  labelText: 'Lien de la vidéo',
                  helperText:
                      'Lien complet, par exemple YouTube, ou un fichier MP4.',
                  border: OutlineInputBorder(),
                ),
                validator: (v) {
                  final lien = (v ?? '').trim();
                  if (lien.isEmpty && _videoOctets == null) {
                    return 'Choisis un fichier MP4 ou un lien.';
                  }
                  if (lien.isNotEmpty &&
                      !lien.startsWith('http://') &&
                      !lien.startsWith('https://')) {
                    return 'Le lien doit commencer par http:// ou https://.';
                  }
                  return null;
                },
              ),
            ],
            if (_mode == 'evenement') ...[
              const SizedBox(height: 12),
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: const Text('Date de l’événement *'),
                subtitle: Text(
                  _dateEvenement == null
                      ? 'Choisir une date'
                      : afficherDate(_dateEvenement!),
                ),
                trailing: _dateEvenement == null
                    ? TextButton(
                        onPressed: () async {
                          final d = await _choisirDate(
                            context,
                            DateTime.now(),
                          );
                          if (d != null) {
                            setState(() => _dateEvenement = d);
                          }
                        },
                        child: const Text('Choisir'),
                      )
                    : TextButton(
                        onPressed: () =>
                            setState(() => _dateEvenement = null),
                        child: const Text('Retirer'),
                      ),
              ),
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: const Text('Horaire'),
                subtitle: Text(
                  _heureEvenement == null
                      ? 'Choisir une heure'
                      : _heureEvenement!.format(context),
                ),
                trailing: _heureEvenement == null
                    ? TextButton(
                        onPressed: () async {
                          final h = await showTimePicker(
                            context: context,
                            initialTime: TimeOfDay.now(),
                          );
                          if (h != null) {
                            setState(() => _heureEvenement = h);
                          }
                        },
                        child: const Text('Choisir'),
                      )
                    : TextButton(
                        onPressed: () =>
                            setState(() => _heureEvenement = null),
                        child: const Text('Retirer'),
                      ),
              ),
              TextFormField(
                controller: _lieu,
                decoration: const InputDecoration(
                  labelText: 'Lieu *',
                  border: OutlineInputBorder(),
                ),
                validator: (v) => _mode == 'evenement' &&
                        (v ?? '').trim().isEmpty
                    ? 'Le lieu est obligatoire.'
                    : null,
              ),
              SwitchListTile(
                contentPadding: EdgeInsets.zero,
                title: const Text('Inscription en ligne'),
                value: _inscriptionEnLigne,
                onChanged: (v) =>
                    setState(() => _inscriptionEnLigne = v),
              ),
            ],
            if (_estActualite) ...[
              const SizedBox(height: 12),
              OutlinedButton.icon(
                onPressed: _choisirImage,
                icon: const Icon(Icons.image_outlined),
                label: Text(_imageNom ?? 'Image de couverture'),
              ),
              if (_imageNom != null)
                TextButton(
                  onPressed: () => setState(() {
                    _imageOctets = null;
                    _imageNom = null;
                  }),
                  child: const Text('Retirer l’image'),
                ),
            ],
            // Champs communs du studio, maquette 29 nov. 2026 :
            // catégorie, audience, épinglage et push pour les
            // quatre formats, pas seulement le texte.
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              value: _categorie,
              isExpanded: true,
              decoration: const InputDecoration(
                labelText: 'Catégorie',
                border: OutlineInputBorder(),
              ),
              items: [
                for (final c in _categories)
                  DropdownMenuItem(value: c, child: Text(c)),
              ],
              onChanged: (v) => setState(() => _categorie = v ?? 'Actualité'),
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              value: _audience,
              isExpanded: true,
              decoration: const InputDecoration(
                labelText: 'Audience',
                border: OutlineInputBorder(),
              ),
              items: [
                for (final a in _audiences)
                  DropdownMenuItem(value: a.$1, child: Text(a.$2)),
              ],
              onChanged: (v) => setState(() => _audience = v ?? 'tous'),
            ),
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Épingler en haut du fil'),
              value: _epingle,
              onChanged: (v) => setState(() => _epingle = v),
            ),
            SwitchListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Notification push'),
              value: _notifier,
              onChanged: (v) => setState(() => _notifier = v),
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<String?>(
              value: _etablissementId,
              isExpanded: true,
              decoration: const InputDecoration(
                labelText: 'Établissement (facultatif)',
                helperText: 'Sans choix, l’actualité vaut pour la structure.',
                border: OutlineInputBorder(),
              ),
              items: [
                const DropdownMenuItem(value: null, child: Text('Structure')),
                for (final e in widget.service.etablissements)
                  DropdownMenuItem(value: e.id, child: Text(e.nom)),
              ],
              onChanged: (v) => setState(() => _etablissementId = v),
            ),
            const SizedBox(height: 12),
            ListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Programmation'),
              subtitle: Text(
                _programmeeLe == null
                    ? 'Publication immédiate'
                    : 'Programmée pour le ${afficherDate(_programmeeLe!)}',
              ),
              trailing: _programmeeLe == null
                  ? TextButton(
                      onPressed: () async {
                        final d = await _choisirDate(
                          context,
                          DateTime.now(),
                        );
                        if (d != null) {
                          setState(() => _programmeeLe = d);
                        }
                      },
                      child: const Text('Programmer'),
                    )
                  : TextButton(
                      onPressed: () => setState(() => _programmeeLe = null),
                      child: const Text('Retirer'),
                    ),
            ),
            const SizedBox(height: 16),
            // Aperçu avant publication, salve 28 nov. 2026.
            _ApercuActualite(
              mode: _mode,
              titre: _titre.text.trim(),
              texte: _texte.text.trim(),
              audioNom: _audioNom,
              lien: _lien.text.trim(),
              categorie: _categorie,
              imageNom: _estActualite ? _imageNom : null,
              dateEvenement:
                  _mode == 'evenement' ? _dateEvenementComplete : null,
              lieuEvenement:
                  _mode == 'evenement' ? _lieu.text.trim() : null,
              orateur: _mode == 'audio' ? _orateur.text.trim() : null,
              duree: _mode == 'audio' ? _duree.text.trim() : null,
              videoNom: _mode == 'video' ? _videoNom : null,
              miniatureNom: _mode == 'video' ? _miniatureNom : null,
              inscriptionEnLigne:
                  _mode == 'evenement' ? _inscriptionEnLigne : false,
            ),
            const SizedBox(height: 16),
            // Publier et Brouillon pour les quatre formats,
            // maquette 29 nov. 2026.
            Row(
              children: [
                Expanded(
                  child: FilledButton(
                    onPressed:
                        _enCours ? null : () => _publier(brouillon: false),
                    child: Text(_enCours ? 'Publication…' : 'Publier'),
                  ),
                ),
                const SizedBox(width: 12),
                OutlinedButton(
                  onPressed:
                      _enCours ? null : () => _publier(brouillon: true),
                  child: const Text('Brouillon'),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// Aperçu de l'actualité telle qu'elle paraîtra, salve
/// 28 nov. 2026 : titre, texte et mode, avant de publier.
class _ApercuActualite extends StatelessWidget {
  const _ApercuActualite({
    required this.mode,
    required this.titre,
    required this.texte,
    required this.audioNom,
    required this.lien,
    this.categorie,
    this.imageNom,
    this.dateEvenement,
    this.lieuEvenement,
    this.orateur,
    this.duree,
    this.videoNom,
    this.miniatureNom,
    this.inscriptionEnLigne = false,
  });
  final String mode;
  final String titre;
  final String texte;
  final String? audioNom;
  final String lien;
  final String? categorie;
  final String? imageNom;
  final DateTime? dateEvenement;
  final String? lieuEvenement;
  final String? orateur;
  final String? duree;
  final String? videoNom;
  final String? miniatureNom;
  final bool inscriptionEnLigne;

  @override
  Widget build(BuildContext context) {
    final media = mode == 'audio'
        ? (audioNom ?? (lien.isEmpty ? '' : lien))
        : mode == 'video'
            ? (videoNom ?? lien)
            : '';
    final dateTexte = dateEvenement == null
        ? ''
        : (dateEvenement!.hour == 0 && dateEvenement!.minute == 0)
            ? afficherDate(dateEvenement!)
            : '${afficherDate(dateEvenement!)} à ${dateEvenement!.hour.toString().padLeft(2, '0')}:${dateEvenement!.minute.toString().padLeft(2, '0')}';
    final evenement = [
      if (dateTexte.isNotEmpty) dateTexte,
      if (lieuEvenement != null && lieuEvenement!.isNotEmpty) lieuEvenement!,
      if (inscriptionEnLigne) 'Inscription en ligne',
    ].join(' · ');
    final detailsAudio = [
      if (orateur != null && orateur!.isNotEmpty) orateur!,
      if (duree != null && duree!.isNotEmpty) duree!,
    ].join(' · ');
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: const Color(0xFFE3E7EE)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Aperçu',
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w800,
              color: PaletteNouvelle.orFonce,
            ),
          ),
          if (categorie != null) ...[
            const SizedBox(height: 6),
            Text(
              categorie!,
              style: const TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.orFonce,
              ),
            ),
          ],
          const SizedBox(height: 6),
          Text(
            titre.isEmpty ? 'Titre' : titre,
            style: TextStyle(
              fontWeight: FontWeight.w700,
              color: titre.isEmpty ? Colors.black38 : PaletteNouvelle.bleuNuit,
            ),
          ),
          if (evenement.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(
              evenement,
              style: const TextStyle(
                fontSize: 13,
                color: Colors.black54,
              ),
            ),
          ],
          if (texte.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text.rich(
              texteRiche(
                texte,
                const TextStyle(
                  fontSize: 14,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
            ),
          ],
          if (imageNom != null) ...[
            const SizedBox(height: 4),
            Row(
              children: [
                const Icon(
                  Icons.image_outlined,
                  size: 16,
                  color: PaletteNouvelle.bleuNuit,
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Text(
                    imageNom!,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13,
                      color: Colors.black54,
                    ),
                  ),
                ),
              ],
            ),
          ],
          if (media.isNotEmpty) ...[
            const SizedBox(height: 4),
            Row(
              children: [
                Icon(
                  mode == 'audio'
                      ? Icons.audio_file_outlined
                      : Icons.play_circle_outlined,
                  size: 16,
                  color: PaletteNouvelle.bleuNuit,
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Text(
                    media,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13,
                      color: Colors.black54,
                    ),
                  ),
                ),
              ],
            ),
          ],
          if (detailsAudio.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(
              detailsAudio,
              style: const TextStyle(
                fontSize: 13,
                color: Colors.black54,
              ),
            ),
          ],
          if (miniatureNom != null) ...[
            const SizedBox(height: 4),
            Row(
              children: [
                const Icon(
                  Icons.image_outlined,
                  size: 16,
                  color: PaletteNouvelle.bleuNuit,
                ),
                const SizedBox(width: 4),
                Expanded(
                  child: Text(
                    miniatureNom!,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 13,
                      color: Colors.black54,
                    ),
                  ),
                ),
              ],
            ),
          ],
        ],
      ),
    );
  }
}

/// 3. Actualités : liste, modification, suppression.
class PageActualitesAdmin extends StatefulWidget {
  const PageActualitesAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageActualitesAdmin> createState() => _PageActualitesAdminState();
}

class _PageActualitesAdminState extends State<PageActualitesAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerActualitesAdmin();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _modifier(ActualiteAdmin a) async {
    final titre = TextEditingController(text: a.titre);
    final texte = TextEditingController(text: a.texte);
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Modifier l’actualité'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            TextField(
              controller: titre,
              decoration: const InputDecoration(labelText: 'Titre'),
            ),
            TextField(
              controller: texte,
              maxLines: 4,
              decoration: const InputDecoration(labelText: 'Texte'),
            ),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Annuler'),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Enregistrer'),
          ),
        ],
      ),
    );
    if (ok != true) return;
    final modifie = await widget.service.modifierActualite(
      a.id,
      titre: titre.text.trim(),
      texte: texte.text.trim(),
    );
    if (!mounted) return;
    _message(
      context,
      modifie ? 'Actualité modifiée.' : 'Modification impossible.',
    );
    if (modifie) setState(() {});
  }

  /// Publication d'un brouillon, studio 28 nov. 2026 : la
  /// sortie du brouillon sonne comme une publication, côté
  /// serveur, sauf sans notification ou programmée.
  Future<void> _publierBrouillon(ActualiteAdmin a) async {
    final publie = await widget.service.modifierActualite(
      a.id,
      brouillon: false,
    );
    if (!mounted) return;
    _message(
      context,
      publie ? 'Actualité publiée.' : 'Publication impossible.',
    );
    if (publie) setState(() {});
  }

  Future<void> _supprimer(ActualiteAdmin a) async {
    final ok = await _confirmer(
      context,
      'Retirer cette actualité',
      '« ${a.titre} » ne sera plus visible.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerActualite(a.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? 'Actualité retirée.' : 'Suppression impossible.',
    );
    if (supprime) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final actualites = widget.service.actualitesAdmin;
    final enEchec = widget.service.erreurActualitesAdmin;
    return PageAdmin(
      titre: 'Actualités',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                  child: SizedBox(
                    width: double.infinity,
                    child: FilledButton.icon(
                      onPressed: () async {
                        await Navigator.of(context).push(
                          MaterialPageRoute(
                            builder: (_) => PagePublierActualite(
                              service: widget.service,
                            ),
                          ),
                        );
                        _charger();
                      },
                      icon: const Icon(Icons.campaign_outlined),
                      label: const Text('Publier une actualité'),
                    ),
                  ),
                ),
                Expanded(
                  child: enEchec
                      ? Center(
                          child: Padding(
                            padding: const EdgeInsets.all(24),
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                const Text(
                                  'Les actualités ne peuvent pas être chargées pour le moment.',
                                  textAlign: TextAlign.center,
                                ),
                                const SizedBox(height: 12),
                                FilledButton(
                                  onPressed: _charger,
                                  child: const Text('Réessayer'),
                                ),
                              ],
                            ),
                          ),
                        )
                      : actualites.isEmpty
                          ? const Center(child: _Vide('Aucune actualité.'))
                          : ListView.builder(
                              padding:
                                  const EdgeInsets.fromLTRB(20, 16, 20, 32),
                              itemCount: actualites.length,
                              itemBuilder: (context, index) {
                                final a = actualites[index];
                                return _Ligne(
                                  titre: a.titre,
                                  sousTitre: [
                                    if (a.brouillon)
                                      'Brouillon'
                                    else if (a.estProgrammee)
                                      'Programmée pour le ${afficherDate(a.programmeeLe!)}'
                                    else if (a.publieeLe != null)
                                      afficherDate(a.publieeLe!),
                                    a.texte,
                                  ].join(' · '),
                                  trailing: Row(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      if (a.brouillon)
                                        IconButton(
                                          icon: const Icon(
                                              Icons.publish_outlined),
                                          onPressed: () =>
                                              _publierBrouillon(a),
                                        ),
                                      IconButton(
                                        icon:
                                            const Icon(Icons.edit_outlined),
                                        onPressed: () => _modifier(a),
                                      ),
                                      IconButton(
                                        icon: const Icon(
                                            Icons.delete_outlined),
                                        onPressed: () => _supprimer(a),
                                      ),
                                    ],
                                  ),
                                );
                              },
                            ),
                ),
              ],
            ),
    );
  }
}

/// Choix du camp, partagé par Inscriptions et Badges.
class _ChoixCamp extends StatelessWidget {
  const _ChoixCamp({
    required this.service,
    required this.campId,
    required this.onChoisir,
  });
  final ServiceT18 service;
  final String? campId;
  final ValueChanged<String?> onChoisir;

  @override
  Widget build(BuildContext context) {
    return DropdownButtonFormField<String>(
      value: campId,
      decoration: const InputDecoration(
        labelText: 'Camp',
        border: OutlineInputBorder(),
      ),
      items: [
        for (final e in service.evenements)
          DropdownMenuItem(
            value: e.id,
            child: Text(
              e.dateDebut == null
                  ? e.nom
                  : '${e.nom} · ${afficherDate(e.dateDebut!)}',
            ),
          ),
      ],
      onChanged: onChoisir,
    );
  }
}

/// Camp, une seule entrée, salve 28 nov. 2026 : Prochain camp,
/// Inscriptions et Badges regroupés, trois tuiles pour une seule
/// activité, une seule entrée reste dans l'Espace structure.
class PageCampAdmin extends StatelessWidget {
  const PageCampAdmin({
    super.key,
    required this.service,
    this.onOuvrirCamps,
    this.onEvenementsModifies,
  });
  final ServiceT18 service;

  /// Ouverture de la destination Camps, pour « Prochain camp ».
  final VoidCallback? onOuvrirCamps;

  /// Rechargement de l'accueil après une modification des activités.
  final VoidCallback? onEvenementsModifies;

  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: 'Camp',
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          _Ligne(
            titre: 'Prochain camp',
            sousTitre: 'La page publique du camp.',
            trailing: const Icon(Icons.chevron_right),
            onTap: onOuvrirCamps == null
                ? null
                : () {
                    Navigator.of(context).pop();
                    onOuvrirCamps!();
                  },
          ),
          _Ligne(
            titre: 'Activités à venir',
            sousTitre: 'Créer, modifier, dates.',
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => PageActivitesAdmin(
                  service: service,
                  onEnregistre: onEvenementsModifies,
                ),
              ),
            ),
          ),
          _Ligne(
            titre: 'Inscriptions au camp',
            sousTitre: 'Inscrire, programme, versements, inscrits.',
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => PageInscriptionsCamp(service: service),
              ),
            ),
          ),
          _Ligne(
            titre: 'Badges du camp',
            sousTitre: 'Pass des inscrits, visibles ou masqués.',
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => PageBadgesCamp(service: service),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// 5. Inscriptions à un camp, avec suivi des versements.
class PageInscriptionsCamp extends StatefulWidget {
  const PageInscriptionsCamp({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageInscriptionsCamp> createState() => _PageInscriptionsCampState();
}

class _PageInscriptionsCampState extends State<PageInscriptionsCamp> {
  var _charge = false;
  String? _campId;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerEvenements();
    _campId ??= EvenementAdmin.prochain(widget.service.evenements)?.id;
    if (_campId != null) {
      await widget.service.chargerInscriptions(_campId!);
      await widget.service.chargerSuiviVersements(_campId!);
    }
    if (mounted) setState(() => _charge = true);
  }

  /// Inscription au camp, correction de suivi 27 nov. 2026 :
  /// le formulaire KAIROS 2027, 5 sections, pour un membre
  /// sans téléphone ou une personne hors système. Le téléphone
  /// du campeur n'est pas obligatoire, le contact d'urgence
  /// l'est.
  Future<void> _inscrire() async {
    if (_campId == null) {
      _message(context, 'Choisissez un camp.');
      return;
    }
    final personne = await _choisirPersonne(context, widget.service);
    if (personne == null || !mounted) return;
    final inscrit = await Navigator.of(context).push<bool>(
      MaterialPageRoute(
        builder: (_) => PageInscriptionCamp(
          service: widget.service,
          campId: _campId!,
          personne: personne,
        ),
      ),
    );
    if (inscrit == true && mounted) _charger();
  }

  /// Encaisser un versement en espèces, lot scanner 29 nov. 2026 :
  /// le scanner camp s'ouvre pré-rempli du reste à payer.
  Future<void> _encaisserInscription(InscriptionCampAdmin i) async {
    if (_campId == null) return;
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageScannerPresence(
          service: widget.service,
          mode: ModeScanner.camp,
          evenementId: _campId,
          matriculeInitial: i.matricule,
          solderReste: true,
        ),
      ),
    );
    if (mounted) _charger();
  }

  /// Scanner QR espèces depuis les inscriptions, maquette
  /// 29 nov. 2026 : même scanner camp que l'Encaisser par
  /// inscrit, sans matricule pré-rempli.
  Future<void> _scannerInscriptions() async {
    if (_campId == null) return;
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageScannerPresence(
          service: widget.service,
          mode: ModeScanner.camp,
          evenementId: _campId,
        ),
      ),
    );
    if (mounted) _charger();
  }

  /// Modifier une inscription, 9 points, point 5 :
  /// participants, hébergement, repas, transport, contact
  /// d'urgence et observations. Le serveur vérifie la garde.
  Future<void> _modifierInscription(InscriptionCampAdmin i) async {
    var participants = i.participants;
    String hebergement = i.hebergement;
    String repas = i.repas;
    String transport = i.transport;
    final urgenceNom =
        TextEditingController(text: i.contactUrgenceNom);
    final urgenceTelephone =
        TextEditingController(text: i.contactUrgenceTelephone);
    final observations = TextEditingController(text: i.observations);
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text('Modifier, ${i.nomComplet}'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<int>(
                  value: participants,
                  decoration: const InputDecoration(
                    labelText: 'Participants',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (var n = 1; n <= 10; n++)
                      DropdownMenuItem(value: n, child: Text('$n')),
                  ],
                  onChanged: (v) =>
                      setEtat(() => participants = v ?? participants),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: hebergement,
                  decoration: const InputDecoration(
                    labelText: 'Hébergement',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(
                      value: 'sans',
                      child: Text('Sans hébergement'),
                    ),
                    DropdownMenuItem(
                      value: 'dortoir',
                      child: Text('Dortoir collectif'),
                    ),
                  ],
                  onChanged: (v) =>
                      setEtat(() => hebergement = v ?? hebergement),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: repas,
                  decoration: const InputDecoration(
                    labelText: 'Repas',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(value: 'sans', child: Text('Sans repas')),
                    DropdownMenuItem(
                      value: 'pension',
                      child: Text('Pension complète'),
                    ),
                  ],
                  onChanged: (v) => setEtat(() => repas = v ?? repas),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: transport,
                  decoration: const InputDecoration(
                    labelText: 'Transport',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(
                      value: 'propres_moyens',
                      child: Text('Par ses propres moyens'),
                    ),
                    DropdownMenuItem(
                      value: 'car',
                      child: Text('Car de la structure'),
                    ),
                  ],
                  onChanged: (v) =>
                      setEtat(() => transport = v ?? transport),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: urgenceNom,
                  decoration: const InputDecoration(
                    labelText: 'Contact d’urgence, nom',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: urgenceTelephone,
                  keyboardType: TextInputType.phone,
                  decoration: const InputDecoration(
                    labelText: 'Contact d’urgence, téléphone',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: observations,
                  maxLines: 2,
                  decoration: const InputDecoration(
                    labelText: 'Observations',
                    border: OutlineInputBorder(),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Enregistrer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) return;
    try {
      await api.modifierInscriptionCamp(i.id, {
        'participants': participants,
        'hebergement': hebergement,
        'repas': repas,
        'transport': transport,
        'contact_urgence_nom': urgenceNom.text.trim(),
        'contact_urgence_telephone': urgenceTelephone.text.trim(),
        'observations': observations.text.trim(),
      });
      _message(context, 'Inscription modifiée.');
      _charger();
    } on ApiException catch (e) {
      _message(context, e.message);
    }
  }

  /// Retirer une inscription, 9 points, point 5 : dialogue
  /// de confirmation, les paiements déjà faits restent.
  Future<void> _retirerInscription(InscriptionCampAdmin i) async {
    final ok = await _confirmer(
      context,
      'Retirer cette inscription',
      'Retirer ${i.nomComplet} de ce camp ? Les paiements déjà faits restent en base.',
    );
    if (!ok || !mounted) return;
    try {
      await api.retirerInscriptionCamp(i.id);
      _message(context, 'Inscription retirée.');
      _charger();
    } on ApiException catch (e) {
      _message(context, e.message);
    }
  }

  /// Détail des versements par membre, 9 points, point 6 :
  /// validés sur 6, payé, restant, versement suivant et
  /// montant suivant, pass.
  Future<void> _detailInscription(InscriptionCampAdmin i) async {
    await showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(i.nomComplet),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Participants : ${i.participants}'),
            Text(
              'Hébergement : ${i.hebergement == 'dortoir' ? 'Dortoir collectif' : 'Sans hébergement'}',
            ),
            Text('Repas : ${i.repas == 'pension' ? 'Pension complète' : 'Sans repas'}'),
            Text(
              'Transport : ${i.transport == 'car' ? 'Car de la structure' : 'Par ses propres moyens'}',
            ),
            if (i.badgeId.isNotEmpty) Text('Badge : ${i.badgeId}'),
            const Divider(),
            Text('Versements validés : ${i.versementsValides} sur 6'),
            Text('Payé : ${formaterFcfa(i.montantPaye)}'),
            Text('Restant : ${formaterFcfa(i.montantRestant)}'),
            if (i.prochainVersementNumero != null)
              Text(
                'Versement suivant : ${i.prochainVersementNumero}, ${formaterFcfa(i.prochainVersementMontant ?? 0)}',
              )
            else
              const Text('Versement suivant : aucun, total payé'),
            Text(i.passVisible ? 'Pass visible.' : 'Pass masqué.'),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(),
            child: const Text('Fermer'),
          ),
        ],
      ),
    );
  }

  /// Export CSV des inscriptions du camp, 9 points, point 6.
  Future<void> _exporterInscriptionsCsv() async {
    final lignes = widget.service.inscriptionsCamp;
    final csv = construireCsv(
      const [
        'Membre',
        'Matricule',
        'Badge',
        'Participants',
        'Hébergement',
        'Repas',
        'Transport',
        'Versements validés',
        'Payé',
        'Restant',
        'Pass visible',
      ],
      [
        for (final i in lignes)
          [
            i.nomComplet,
            i.matricule,
            i.badgeId,
            i.participants,
            i.hebergement,
            i.repas,
            i.transport,
            '${i.versementsValides} sur 6',
            i.montantPaye,
            i.montantRestant,
            i.passVisible ? 'Oui' : 'Non',
          ],
      ],
    );
    await downloadBytesFile(
      'inscriptions-camp.csv',
      utf8.encode(csv),
      'text/csv',
    );
    if (mounted) _message(context, 'Export fait.');
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final suivi = service.suiviVersements;
    return PageAdmin(
      titre: 'Inscriptions au camp',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                _ChoixCamp(
                  service: service,
                  campId: _campId,
                  onChoisir: (v) {
                    _campId = v;
                    _charger();
                  },
                ),
                FilledButton.icon(
                  onPressed: _inscrire,
                  icon: const Icon(Icons.person_add_outlined),
                  label: const Text('Inscrire une personne'),
                ),
                const SizedBox(height: 8),
                OutlinedButton.icon(
                  onPressed: _campId == null
                      ? null
                      : () {
                          final camp = service.evenements
                              .where((e) => e.id == _campId)
                              .firstOrNull;
                          Navigator.of(context).push(
                            MaterialPageRoute(
                              builder: (_) => PageChronogrammeAdmin(
                                service: service,
                                evenementId: _campId!,
                                nomCamp: camp?.nom ?? '',
                              ),
                            ),
                          );
                        },
                  icon: const Icon(Icons.calendar_month_outlined),
                  label: const Text('Programme du camp'),
                ),
                const _TitreBloc('Versements'),
                _Ligne(
                  titre: 'Total payé',
                  sousTitre: formaterFcfa(suivi.totalPaye),
                ),
                _Ligne(
                  titre: 'Reste à payer',
                  sousTitre: formaterFcfa(suivi.totalRestant),
                ),
                _Ligne(
                  titre: 'Pass débloqués',
                  sousTitre: '${suivi.passDebloques}',
                ),
                const _TitreBloc('Inscrits'),
                OutlinedButton.icon(
                  onPressed: service.inscriptionsCamp.isEmpty
                      ? null
                      : _exporterInscriptionsCsv,
                  icon: const Icon(Icons.file_download_outlined),
                  label: const Text('Exporter CSV'),
                ),
                const SizedBox(height: 8),
                // Scanner QR espèces, maquette 29 nov. 2026 : le
                // scanner camp s'ouvre sans matricule pré-rempli,
                // on scanne le pass de l'inscrit.
                OutlinedButton.icon(
                  onPressed: _campId == null ? null : _scannerInscriptions,
                  icon: const Icon(Icons.qr_code_scanner_outlined),
                  label: const Text('Scanner QR espèces'),
                ),
                const SizedBox(height: 8),
                if (service.inscriptionsCamp.isEmpty)
                  const _Vide('Aucune inscription pour ce camp.')
                else
                  for (final i in service.inscriptionsCamp)
                    Card(
                      elevation: 0,
                      color: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          ListTile(
                            title: Text(
                              i.nomComplet,
                              style: const TextStyle(
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                            subtitle: Text([
                              if (i.matricule.isNotEmpty) i.matricule,
                              if (i.badgeId.isNotEmpty) i.badgeId,
                              if (i.inscritLe != null)
                                afficherDate(i.inscritLe!),
                              if (i.passVisible) 'Pass visible',
                              if (i.contactParent.isNotEmpty)
                                'Parent : ${i.contactParent}',
                              '${i.versementsValides} sur 6 versements, '
                                  'payé ${formaterFcfa(i.montantPaye)}, '
                                  'reste ${formaterFcfa(i.montantRestant)}',
                            ].join(' · ')),
                            onTap: () => _detailInscription(i),
                          ),
                          Padding(
                            padding:
                                const EdgeInsets.fromLTRB(8, 0, 8, 8),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                if (i.montantRestant > 0)
                                  Flexible(
                                    child: TextButton.icon(
                                      onPressed: () =>
                                          _encaisserInscription(i),
                                      icon: const Icon(
                                        Icons.payments_outlined,
                                        size: 18,
                                        color: PaletteNouvelle.orFonce,
                                      ),
                                      label: const Text('Encaisser',
                                          overflow: TextOverflow.ellipsis),
                                    ),
                                  ),
                                Flexible(
                                  child: TextButton.icon(
                                    onPressed: () => _modifierInscription(i),
                                    icon: const Icon(
                                      Icons.edit_outlined,
                                      size: 18,
                                    ),
                                    label: const Text('Modifier',
                                        overflow: TextOverflow.ellipsis),
                                  ),
                                ),
                                Flexible(
                                  child: TextButton.icon(
                                    onPressed: () => _retirerInscription(i),
                                    icon: const Icon(
                                      Icons.delete_outline,
                                      size: 18,
                                      color: Colors.red,
                                    ),
                                    label: const Text('Retirer',
                                        overflow: TextOverflow.ellipsis),
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
              ],
            ),
    );
  }
}

/// Formulaire d'inscription au camp, correction de suivi
/// 27 nov. 2026 : les 5 sections du formulaire KAIROS 2027
/// d'Axel. Le nom vient de la personne choisie, le téléphone
/// du campeur n'est pas obligatoire, le contact d'urgence
/// l'est, nom et téléphone. Le médical est confidentiel.
class PageInscriptionCamp extends StatefulWidget {
  const PageInscriptionCamp({
    super.key,
    required this.service,
    required this.campId,
    required this.personne,
  });
  final ServiceT18 service;
  final String campId;
  final PersonneChoisie personne;

  @override
  State<PageInscriptionCamp> createState() => _PageInscriptionCampState();
}

class _PageInscriptionCampState extends State<PageInscriptionCamp> {
  final _age = TextEditingController();
  final _telephone = TextEditingController();
  final _email = TextEditingController();
  final _residence = TextEditingController();
  final _niveauEtude = TextEditingController();
  final _profession = TextEditingController();
  final _structure = TextEditingController();
  final _precisionsMedicales = TextEditingController();
  final _allergies = TextEditingController();
  final _besoinsMedicaux = TextEditingController();
  final _urgenceNom = TextEditingController();
  final _urgenceTelephone = TextEditingController();
  final _observations = TextEditingController();
  String? _sexe;
  String? _antecedents;
  String? _urgenceLien;
  var _consentement = false;
  var _enCours = false;

  @override
  void dispose() {
    _age.dispose();
    _telephone.dispose();
    _email.dispose();
    _residence.dispose();
    _niveauEtude.dispose();
    _profession.dispose();
    _structure.dispose();
    _precisionsMedicales.dispose();
    _allergies.dispose();
    _besoinsMedicaux.dispose();
    _urgenceNom.dispose();
    _urgenceTelephone.dispose();
    _observations.dispose();
    super.dispose();
  }

  Future<void> _inscrire() async {
    if (_urgenceNom.text.trim().isEmpty ||
        _urgenceTelephone.text.trim().isEmpty) {
      _message(context, 'Le contact d’urgence est obligatoire.');
      return;
    }
    if (!_consentement) {
      _message(context, 'Le consentement est obligatoire.');
      return;
    }
    final age = int.tryParse(_age.text.trim());
    if (_age.text.trim().isNotEmpty && age == null) {
      _message(context, 'L’âge doit être un nombre.');
      return;
    }
    setState(() => _enCours = true);
    final inscrite = await widget.service.inscrireAuCampAdmin(
      widget.campId,
      {
        if (!widget.personne.externe) 'membre_id': widget.personne.id,
        if (widget.personne.externe)
          'personne_externe_id': widget.personne.id,
        if (age != null) 'age': age,
        if (_sexe != null) 'sexe': _sexe,
        if (_telephone.text.trim().isNotEmpty)
          'telephone': _telephone.text.trim(),
        if (_email.text.trim().isNotEmpty) 'email': _email.text.trim(),
        if (_residence.text.trim().isNotEmpty)
          'residence': _residence.text.trim(),
        if (_niveauEtude.text.trim().isNotEmpty)
          'niveau_etude': _niveauEtude.text.trim(),
        if (_profession.text.trim().isNotEmpty)
          'profession': _profession.text.trim(),
        if (_structure.text.trim().isNotEmpty)
          'structure_appartenance': _structure.text.trim(),
        if (_antecedents != null) 'antecedents_medicaux': _antecedents,
        if (_precisionsMedicales.text.trim().isNotEmpty)
          'precisions_medicales': _precisionsMedicales.text.trim(),
        if (_allergies.text.trim().isNotEmpty)
          'allergies': _allergies.text.trim(),
        if (_besoinsMedicaux.text.trim().isNotEmpty)
          'besoins_medicaux': _besoinsMedicaux.text.trim(),
        'contact_urgence_nom': _urgenceNom.text.trim(),
        if (_urgenceLien != null) 'contact_urgence_lien': _urgenceLien,
        'contact_urgence_telephone': _urgenceTelephone.text.trim(),
        if (_observations.text.trim().isNotEmpty)
          'observations': _observations.text.trim(),
      },
    );
    if (!mounted) return;
    setState(() => _enCours = false);
    if (inscrite == null) {
      _message(context, 'Inscription impossible.');
      return;
    }
    final badgeId = (inscrite['badge_id'] ?? '').toString();
    _message(
      context,
      badgeId.isEmpty
          ? '${widget.personne.nom} inscrit(e) au camp.'
          : '${widget.personne.nom} inscrit(e) au camp. Badge $badgeId.',
    );
    Navigator.of(context).pop(true);
  }

  Widget _champ(
    TextEditingController controleur,
    String libelle, {
    TextInputType clavier = TextInputType.text,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: TextField(
        controller: controleur,
        keyboardType: clavier,
        decoration: InputDecoration(
          labelText: libelle,
          border: const OutlineInputBorder(),
        ),
      ),
    );
  }

  Widget _choix(
    String libelle,
    String? valeur,
    List<String> options,
    ValueChanged<String?> onChoisir,
  ) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: DropdownButtonFormField<String>(
        value: valeur,
        decoration: InputDecoration(
          labelText: libelle,
          border: const OutlineInputBorder(),
        ),
        items: [
          for (final o in options) DropdownMenuItem(value: o, child: Text(o)),
        ],
        onChanged: onChoisir,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: 'Inscrire ${widget.personne.nom}',
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          const _TitreBloc('01 · Informations personnelles'),
          _champ(_age, 'Âge', clavier: TextInputType.number),
          _choix('Sexe', _sexe, const ['Femme', 'Homme'],
              (v) => setState(() => _sexe = v)),
          _champ(_telephone, 'Téléphone (facultatif)',
              clavier: TextInputType.phone),
          _champ(_email, 'E-mail', clavier: TextInputType.emailAddress),
          _champ(_residence, 'Lieu de résidence'),
          const _TitreBloc('02 · Études et situation professionnelle'),
          _champ(_niveauEtude, 'Niveau d’étude'),
          _champ(_profession, 'Profession / fonction'),
          _champ(_structure, 'Église / structure d’appartenance'),
          const _TitreBloc('03 · Informations médicales, confidentielles'),
          _choix(
            'Antécédents médicaux',
            _antecedents,
            const ['Oui', 'Non', 'Ne souhaite pas répondre'],
            (v) => setState(() => _antecedents = v),
          ),
          if (_antecedents == 'Oui')
            _champ(_precisionsMedicales, 'Précisions'),
          _champ(_allergies, 'Allergies'),
          _champ(_besoinsMedicaux, 'Autres besoins'),
          const _TitreBloc('04 · Contact en cas d’urgence'),
          _champ(_urgenceNom, 'Nom du contact *'),
          _choix(
            'Lien',
            _urgenceLien,
            const [
              'Père',
              'Mère',
              'Conjoint(e)',
              'Frère-Sœur',
              'Parent-Tuteur',
              'Ami(e)',
              'Autre',
            ],
            (v) => setState(() => _urgenceLien = v),
          ),
          _champ(_urgenceTelephone, 'Téléphone du contact *',
              clavier: TextInputType.phone),
          const _TitreBloc('05 · Observations'),
          TextField(
            controller: _observations,
            maxLines: 3,
            decoration: const InputDecoration(
              labelText: 'Observations',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 12),
          CheckboxListTile(
            contentPadding: EdgeInsets.zero,
            value: _consentement,
            onChanged: (v) => setState(() => _consentement = v ?? false),
            title: const Text(
              'Je confirme l’exactitude de ces informations et l’usage confidentiel des informations médicales.',
              style: TextStyle(fontSize: 13),
            ),
          ),
          const SizedBox(height: 16),
          FilledButton(
            onPressed: _enCours ? null : _inscrire,
            child: Text(_enCours ? 'Inscription…' : 'Inscrire au camp'),
          ),
        ],
      ),
    );
  }
}

/// 6. Badges d'un camp : pass visible par inscrit.
/// L'impression HTML des badges de l'ancienne version n'est pas
/// reconstruite dans cette tranche.
class PageBadgesCamp extends StatefulWidget {
  const PageBadgesCamp({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageBadgesCamp> createState() => _PageBadgesCampState();
}

class _PageBadgesCampState extends State<PageBadgesCamp> {
  var _charge = false;
  String? _campId;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerEvenements();
    _campId ??= EvenementAdmin.prochain(widget.service.evenements)?.id;
    if (_campId != null) {
      await widget.service.chargerInscriptions(_campId!);
    }
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    return PageAdmin(
      titre: 'Badges du camp',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                _ChoixCamp(
                  service: service,
                  campId: _campId,
                  onChoisir: (v) {
                    _campId = v;
                    _charger();
                  },
                ),
                const SizedBox(height: 12),
                if (service.inscriptionsCamp.isEmpty)
                  const _Vide('Aucune inscription pour ce camp.')
                else
                  for (final i in service.inscriptionsCamp)
                    _Ligne(
                      titre: i.nomComplet,
                      sousTitre: [
                        if (i.badgeId.isNotEmpty) i.badgeId,
                        if (i.matricule.isNotEmpty) i.matricule,
                      ].join(' · '),
                      trailing: Chip(
                        label: Text(
                          i.passVisible ? 'Pass visible' : 'Pass masqué',
                        ),
                        backgroundColor: i.passVisible
                            ? PaletteNouvelle.or
                            : Colors.grey.shade200,
                      ),
                    ),
              ],
            ),
    );
  }
}

/// 7. Présences, groupées par activité.
class PagePresencesAdmin extends StatefulWidget {
  const PagePresencesAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PagePresencesAdmin> createState() => _PagePresencesAdminState();
}

class _PagePresencesAdminState extends State<PagePresencesAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerPresences();
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final noms = {
      for (final e in service.evenements) e.id: e.nom,
    };
    final parActivite = <String, List<PresenceLigne>>{};
    for (final p in service.presences) {
      parActivite.putIfAbsent(p.activiteId, () => []).add(p);
    }
    return PageAdmin(
      titre: 'Présences',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : service.erreurPresences
              ? Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Text(
                          'Les présences ne peuvent pas être chargées pour le moment.',
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: 12),
                        FilledButton(
                          onPressed: _charger,
                          child: const Text('Réessayer'),
                        ),
                      ],
                    ),
                  ),
                )
              : parActivite.isEmpty
                  ? const Center(child: _Vide('Aucune présence scannée.'))
                  : ListView(
                      padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                      children: [
                        for (final entree in parActivite.entries)
                          _Ligne(
                            titre: noms[entree.key] ?? 'Activité',
                            sousTitre: '${entree.value.length} présence(s)',
                            trailing: const Icon(Icons.chevron_right),
                            onTap: () => Navigator.of(context).push(
                              MaterialPageRoute(
                                builder: (_) => PagePresencesActiviteDetail(
                                  service: service,
                                  activiteId: entree.key,
                                  nom: noms[entree.key] ?? 'Activité',
                                ),
                              ),
                            ),
                          ),
                      ],
                    ),
    );
  }
}

/// Détail des présences d'une activité, avec son taux.
class PagePresencesActiviteDetail extends StatefulWidget {
  const PagePresencesActiviteDetail({
    super.key,
    required this.service,
    required this.activiteId,
    required this.nom,
  });
  final ServiceT18 service;
  final String activiteId;
  final String nom;

  @override
  State<PagePresencesActiviteDetail> createState() =>
      _PagePresencesActiviteDetailState();
}

class _PagePresencesActiviteDetailState
    extends State<PagePresencesActiviteDetail> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerPresencesActivite(
      widget.activiteId,
      widget.nom,
    );
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final taux = service.tauxPresence;
    return PageAdmin(
      titre: widget.nom,
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                if (taux != null)
                  _Ligne(
                    titre: 'Taux de présence',
                    sousTitre: taux.taux == null
                        ? '${taux.presents} / ${taux.inscrits}'
                        : '${taux.presents} / ${taux.inscrits} · '
                            '${(taux.taux! * 100).round()} %',
                  ),
                FilledButton.icon(
                  onPressed: () async {
                    await Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) => PageScannerPresence(
                          service: service,
                          activiteId: widget.activiteId,
                          activiteNom: widget.nom,
                        ),
                      ),
                    );
                    _charger();
                  },
                  icon: const Icon(Icons.qr_code_scanner_outlined),
                  label: const Text('Scanner un QR'),
                ),
                const SizedBox(height: 8),
                if (service.presencesActivite.isEmpty)
                  const _Vide('Aucune présence sur cette activité.')
                else
                  for (final e in service.presencesActivite)
                    _Ligne(
                      titre: e.nomComplet,
                      sousTitre: [
                        e.matricule,
                        e.statut,
                        if (e.scanneLe != null) afficherDate(e.scanneLe!),
                      ].join(' · '),
                    ),
              ],
            ),
    );
  }
}

/// 8. Documents de la structure.
class PageDocumentsAdmin extends StatefulWidget {
  const PageDocumentsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageDocumentsAdmin> createState() => _PageDocumentsAdminState();
}

class _PageDocumentsAdminState extends State<PageDocumentsAdmin> {
  var _charge = false;
  final _titre = TextEditingController();
  final _lien = TextEditingController();
  List<int>? _octets;
  String? _nomFichier;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _titre.dispose();
    _lien.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerDocuments();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _choisirFichier() async {
    try {
      final choix = await FilePicker.platform.pickFiles(
        type: FileType.custom,
        allowedExtensions: const ['pdf', 'docx', 'xlsx', 'pptx'],
        withData: true,
      );
      final f = choix?.files.single;
      final octets = f?.bytes;
      if (octets == null || octets.isEmpty) return;
      setState(() {
        _octets = octets;
        _nomFichier = f!.name;
      });
    } catch (_) {
      if (mounted) _message(context, 'Choix du fichier impossible.');
    }
  }

  Future<void> _publier() async {
    if (_titre.text.trim().isEmpty) {
      _message(context, 'Le titre est obligatoire.');
      return;
    }
    String? fichierId;
    if (_octets != null) {
      fichierId = await widget.service.televerserDocument(
        _octets!,
        _nomFichier ?? 'document',
      );
      if (fichierId == null) {
        if (mounted) _message(context, 'Envoi du fichier impossible.');
        return;
      }
    }
    final ok = await widget.service.publierDocument(
      titre: _titre.text.trim(),
      lien: _lien.text.trim().isEmpty ? null : _lien.text.trim(),
      fichierId: fichierId,
    );
    if (!mounted) return;
    if (ok) {
      _titre.clear();
      _lien.clear();
      setState(() {
        _octets = null;
        _nomFichier = null;
      });
    }
    _message(context, ok ? 'Document publié.' : 'Publication impossible.');
    if (ok) setState(() {});
  }

  Future<void> _supprimer(DocumentStructure d) async {
    final ok = await _confirmer(
      context,
      'Retirer ce document',
      '« ${d.titre} » ne sera plus visible.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerDocument(d.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? 'Document retiré.' : 'Suppression impossible.',
    );
    if (supprime) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final documents = widget.service.documents;
    return PageAdmin(
      titre: 'Documents',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                TextField(
                  controller: _titre,
                  decoration: const InputDecoration(
                    labelText: 'Titre du document',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: _lien,
                  decoration: const InputDecoration(
                    labelText: 'Lien (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                OutlinedButton.icon(
                  onPressed: _choisirFichier,
                  icon: const Icon(Icons.attach_file),
                  label: const Text('Choisir un fichier'),
                ),
                if (_nomFichier != null)
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    leading: const Icon(Icons.description_outlined),
                    title: Text(_nomFichier!),
                    trailing: IconButton(
                      icon: const Icon(Icons.close),
                      onPressed: () => setState(() {
                        _octets = null;
                        _nomFichier = null;
                      }),
                    ),
                  ),
                const SizedBox(height: 8),
                FilledButton(
                  onPressed: _publier,
                  child: const Text('Publier le document'),
                ),
                const SizedBox(height: 12),
                if (documents.isEmpty)
                  const _Vide('Aucun document.')
                else
                  for (final d in documents)
                    _Ligne(
                      titre: d.titre,
                      trailing: IconButton(
                        icon: const Icon(Icons.delete_outlined),
                        onPressed: () => _supprimer(d),
                      ),
                    ),
              ],
            ),
    );
  }
}

/// 9. Attestations : liste, délivrance, annulation, PDF.
class PageAttestationsAdmin extends StatefulWidget {
  const PageAttestationsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageAttestationsAdmin> createState() => _PageAttestationsAdminState();
}

class _PageAttestationsAdminState extends State<PageAttestationsAdmin> {
  var _charge = false;
  String _type = 'participation';
  final _activite = TextEditingController();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _activite.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerAttestations();
    await widget.service.chargerMembresAdmin();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _delivrer() async {
    if (_activite.text.trim().isEmpty) {
      _message(context, 'L’activité est obligatoire.');
      return;
    }
    final membre = await _choisirMembre(context, widget.service);
    if (membre == null) return;
    final ok = await widget.service.creerAttestation(
      membreId: membre.id,
      type: _type,
      activite: _activite.text.trim(),
    );
    if (!mounted) return;
    _message(
      context,
      ok ? 'Attestation délivrée.' : 'Délivrance impossible.',
    );
    if (ok) setState(() {});
  }

  Future<void> _annuler(AttestationAdmin a) async {
    final ok = await _confirmer(
      context,
      'Annuler cette attestation',
      'L’annulation est enregistrée, l’attestation reste visible '
          'comme annulée.',
    );
    if (!ok) return;
    final annulee = await widget.service.annulerAttestation(a.id);
    if (!mounted) return;
    _message(
      context,
      annulee ? 'Attestation annulée.' : 'Annulation impossible.',
    );
    if (annulee) setState(() {});
  }

  Future<void> _telechargerPdf(AttestationAdmin a) async {
    final octets = await widget.service.telechargerAttestationPdf(a.id);
    if (!mounted) return;
    if (octets == null) {
      _message(context, 'PDF indisponible pour le moment.');
      return;
    }
    await downloadBytesFile(
      'attestation-${a.reference}.pdf',
      octets,
      'application/pdf',
    );
    if (!mounted) return;
    _message(context, 'PDF téléchargé.');
  }

  @override
  Widget build(BuildContext context) {
    final attestations = widget.service.attestations;
    return PageAdmin(
      titre: 'Attestations',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                const _TitreBloc('Délivrer une attestation'),
                DropdownButtonFormField<String>(
                  value: _type,
                  decoration: const InputDecoration(
                    labelText: 'Type',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(
                      value: 'participation',
                      child: Text('Participation'),
                    ),
                    DropdownMenuItem(
                      value: 'benevolat',
                      child: Text('Bénévolat'),
                    ),
                  ],
                  onChanged: (v) =>
                      setState(() => _type = v ?? 'participation'),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: _activite,
                  decoration: const InputDecoration(
                    labelText: 'Activité',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                FilledButton(
                  onPressed: _delivrer,
                  child: const Text('Choisir le membre et délivrer'),
                ),
                const _TitreBloc('Attestations délivrées'),
                if (attestations.isEmpty)
                  const _Vide('Aucune attestation.')
                else
                  for (final a in attestations)
                    _Ligne(
                      titre: '${a.type} · ${a.reference}',
                      sousTitre: [
                        if (a.membreNom.isNotEmpty) a.membreNom,
                        if (a.delivreLe != null) afficherDate(a.delivreLe!),
                        if (a.annulee) 'Annulée',
                      ].join(' · '),
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          IconButton(
                            icon: const Icon(Icons.download_outlined),
                            onPressed: () => _telechargerPdf(a),
                          ),
                          if (!a.annulee)
                            IconButton(
                              icon: const Icon(Icons.cancel_outlined),
                              onPressed: () => _annuler(a),
                            ),
                        ],
                      ),
                    ),
              ],
            ),
    );
  }
}

/// 10. Journal d'audit, 200 dernières lignes.
class PageAuditAdmin extends StatefulWidget {
  const PageAuditAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageAuditAdmin> createState() => _PageAuditAdminState();
}

class _PageAuditAdminState extends State<PageAuditAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerAudit();
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    final audit = widget.service.audit;
    return PageAdmin(
      titre: 'Journal d’audit',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : audit.isEmpty
              ? const Center(child: _Vide('Aucune ligne d’audit.'))
              : ListView.builder(
                  padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                  itemCount: audit.length,
                  itemBuilder: (context, index) {
                    final l = audit[index];
                    return _Ligne(
                      titre: l.action,
                      sousTitre: [
                        l.entite,
                        if (l.acteurNom.isNotEmpty) l.acteurNom,
                        if (l.horodatage != null) afficherDate(l.horodatage!),
                        if (l.details.isNotEmpty) l.details,
                      ].join(' · '),
                    );
                  },
                ),
    );
  }
}

/// 11. Exports complets, en CSV.
class PageExportsAdmin extends StatefulWidget {
  const PageExportsAdmin({
    super.key,
    required this.service,
    required this.serviceT14,
  });
  final ServiceT18 service;
  final ServiceT14 serviceT14;

  @override
  State<PageExportsAdmin> createState() => _PageExportsAdminState();
}

class _PageExportsAdminState extends State<PageExportsAdmin> {
  String? _campId;
  var _charge = false;
  String _format = 'csv';

  @override
  void initState() {
    super.initState();
    widget.service.chargerEvenements().then((_) {
      if (mounted) setState(() => _charge = true);
    });
  }

  Future<void> _telecharger(String nom, String csv) async {
    await downloadBytesFile(nom, utf8.encode(csv), 'text/csv');
    if (!mounted) return;
    _message(context, '$nom téléchargé.');
  }

  Future<void> _telechargerFichier(String sujet, String nom,
      {String? evenementId}) async {
    final octets = await widget.service.telechargerExport(
      sujet,
      format: _format,
      evenementId: evenementId,
    );
    if (octets == null) {
      if (mounted) _message(context, 'Téléchargement impossible.');
      return;
    }
    final mime = _format == 'pdf'
        ? 'application/pdf'
        : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    await downloadBytesFile(nom, octets, mime);
    if (mounted) _message(context, '$nom téléchargé.');
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    return PageAdmin(
      titre: 'Exports complets',
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          DropdownButtonFormField<String>(
            value: _format,
            isExpanded: true,
            decoration: const InputDecoration(
              labelText: 'Format',
              border: OutlineInputBorder(),
            ),
            items: const [
              DropdownMenuItem(value: 'csv', child: Text('CSV')),
              DropdownMenuItem(
                value: 'xlsx',
                child: Text('Excel (.xlsx)'),
              ),
              DropdownMenuItem(value: 'pdf', child: Text('PDF')),
            ],
            onChanged: (v) => setState(() => _format = v ?? 'csv'),
          ),
          const SizedBox(height: 8),
          _Ligne(
            titre: 'Membres',
            sousTitre: 'Nom, matricule, fonction, rôle, établissement.',
            trailing: FilledButton(
              onPressed: () async {
                if (_format == 'csv') {
                  await widget.serviceT14.chargerMembresAdmin();
                  await _telecharger(
                    'membres.csv',
                    service.exporterMembresCsv(
                      widget.serviceT14.membresAdmin,
                    ),
                  );
                } else {
                  await _telechargerFichier('membres', 'membres.$_format');
                }
              },
              child: const Text('Télécharger'),
            ),
          ),
          _Ligne(
            titre: 'Paiements',
            sousTitre: 'Référence, type, montant, statut, moyen, membre.',
            trailing: FilledButton(
              onPressed: () async {
                if (_format == 'csv') {
                  await service.chargerPaiementsTous();
                  await _telecharger(
                    'paiements.csv',
                    service.exporterPaiementsCsv(),
                  );
                } else {
                  await _telechargerFichier(
                    'paiements',
                    'paiements.$_format',
                  );
                }
              },
              child: const Text('Télécharger'),
            ),
          ),
          _Ligne(
            titre: 'Présences',
            sousTitre: 'Toutes les présences scannées.',
            trailing: FilledButton(
              onPressed: () async {
                if (_format == 'csv') {
                  await service.chargerPresences();
                  await _telecharger(
                    'presences.csv',
                    service.exporterPresencesCsv(),
                  );
                } else {
                  await _telechargerFichier(
                    'presences',
                    'presences.$_format',
                  );
                }
              },
              child: const Text('Télécharger'),
            ),
          ),
          const _TitreBloc('Inscriptions par camp'),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else ...[
            _ChoixCamp(
              service: service,
              campId: _campId,
              onChoisir: (v) => setState(() => _campId = v),
            ),
            const SizedBox(height: 8),
            FilledButton(
              onPressed: _campId == null
                  ? null
                  : () async {
                      if (_format == 'csv') {
                        await service.chargerInscriptions(_campId!);
                        await _telecharger(
                          'inscriptions.csv',
                          service.exporterInscriptionsCsv(),
                        );
                      } else {
                        await _telechargerFichier(
                          'inscriptions',
                          'inscriptions.$_format',
                          evenementId: _campId!,
                        );
                      }
                    },
              child: const Text('Télécharger les inscriptions'),
            ),
          ],
        ],
      ),
    );
  }
}

// ------------------------------------------------------------------
// Lot 2
// ------------------------------------------------------------------

/// Administrateurs : désignés et rôles.
class PageAdministrateurs extends StatefulWidget {
  const PageAdministrateurs({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageAdministrateurs> createState() => _PageAdministrateursState();
}

const _rolesAdmin = [
  ('admin_general', 'Administrateur général'),
  ('admin_etablissement', 'Administrateur d’établissement'),
  ('membre', 'Membre'),
];

class _PageAdministrateursState extends State<PageAdministrateurs> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerAdministrateurs();
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEtablissements();
    await widget.service.chargerPersonnesExternes();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _retirerExterne(PersonneExterne p) async {
    final ok = await _confirmer(
      context,
      'Retirer ce rôle',
      '${p.nomComplet} ne gèrera plus l’application. Sa fiche reste.',
    );
    if (!ok) return;
    final retire = await widget.service.modifierPersonneExterne(
      p.id,
      {'role_admin': null},
    );
    if (!mounted) return;
    _message(
      context,
      retire ? 'Rôle retiré.' : 'Retrait impossible.',
    );
    if (retire) setState(() {});
  }

  String _libelleRole(String role) => _rolesAdmin
      .firstWhere(
        (r) => r.$1 == role,
        orElse: () => (role, role),
      )
      .$2;

  Future<void> _definirRole() async {
    final personne = await _choisirPersonne(
      context,
      widget.service,
      avecRole: true,
    );
    if (personne == null) return;
    if (personne.externe) {
      // Personne hors système : la fiche vient d'être créée avec
      // son rôle, ou il faut désigner le rôle d'une fiche existante.
      if (personne.estNouvelle) {
        if (!mounted) return;
        _message(context, 'Administrateur désigné.');
        setState(() {});
        return;
      }
      String role = 'admin_etablissement';
      String? etablissementId;
      final ok = await showDialog<bool>(
        context: context,
        builder: (context) => StatefulBuilder(
          builder: (context, setEtat) => AlertDialog(
            title: Text('Rôle de ${personne.nom}'),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<String>(
                  value: role,
                  isExpanded: true,
                  decoration: const InputDecoration(
                    labelText: 'Rôle',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final (valeur, libelle) in _rolesAdmin)
                      DropdownMenuItem(
                        value: valeur,
                        child: Text(libelle),
                      ),
                  ],
                  onChanged: (v) => setEtat(() => role = v ?? role),
                ),
                if (role == 'admin_etablissement') ...[
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String?>(
                    value: etablissementId,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      labelText: 'Établissement',
                      border: OutlineInputBorder(),
                    ),
                    items: [
                      for (final e in widget.service.etablissements)
                        DropdownMenuItem(
                          value: e.id,
                          child: Text(e.nom),
                        ),
                    ],
                    onChanged: (v) => setEtat(() => etablissementId = v),
                  ),
                ],
              ],
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(false),
                child: const Text('Annuler'),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: const Text('Enregistrer'),
              ),
            ],
          ),
        ),
      );
      if (ok != true) return;
      final defini = await widget.service.modifierPersonneExterne(
        personne.id,
        {
          'role_admin': role,
          if (etablissementId != null) 'etablissement_id': etablissementId,
        },
      );
      if (!mounted) return;
      _message(context, defini ? 'Rôle défini.' : 'Définition impossible.');
      if (defini) setState(() {});
      return;
    }
    MembreAdmin? membre;
    for (final m in widget.service.membresAdmin) {
      if (m.id == personne.id) membre = m;
    }
    if (membre == null) return;
    final membreChoisi = membre;
    String role = 'admin_etablissement';
    String? etablissementId;
    String fonctionAdmin = '';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text('Rôle de ${membreChoisi.nomComplet}'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: role,
                isExpanded: true,
                decoration: const InputDecoration(
                  labelText: 'Rôle',
                  border: OutlineInputBorder(),
                ),
                items: [
                  for (final (valeur, libelle) in _rolesAdmin)
                    DropdownMenuItem(
                      value: valeur,
                      child: Text(libelle),
                    ),
                ],
                onChanged: (v) => setEtat(() => role = v ?? role),
              ),
              if (role == 'admin_etablissement') ...[
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  isExpanded: true,
                  decoration: const InputDecoration(
                    labelText: 'Établissement',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final e in widget.service.etablissements)
                      DropdownMenuItem(
                        value: e.id,
                        child: Text(e.nom),
                      ),
                  ],
                  onChanged: (v) => setEtat(() => etablissementId = v),
                ),
              ],
              const SizedBox(height: 8),
              TextField(
                decoration: const InputDecoration(
                  labelText: 'Fonction admin (facultatif)',
                  border: OutlineInputBorder(),
                ),
                onChanged: (v) => fonctionAdmin = v,
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Enregistrer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final defini = await widget.service.definirRole(
      membre.id,
      role,
      etablissementId: etablissementId,
      fonctionAdmin: fonctionAdmin.trim().isEmpty ? null : fonctionAdmin.trim(),
    );
    if (!mounted) return;
    _message(context, defini ? 'Rôle défini.' : 'Définition impossible.');
    if (defini) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final administrateurs = widget.service.administrateurs;
    final externes = widget.service.personnesExternes
        .where((p) => p.roleAdmin.isNotEmpty)
        .toList();
    return PageAdmin(
      titre: 'Administrateurs',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _definirRole,
                  icon: const Icon(Icons.person_add_outlined),
                  label: const Text('Définir un rôle'),
                ),
                const SizedBox(height: 12),
                if (administrateurs.isEmpty && externes.isEmpty)
                  const _Vide('Aucun administrateur désigné.')
                else ...[
                  for (final m in administrateurs)
                    _Ligne(
                      titre: m.nomComplet,
                      sousTitre: [
                        _libelleRole(m.roleCompte),
                        m.matricule,
                        if (m.etablissement.isNotEmpty) m.etablissement,
                      ].join(' · '),
                    ),
                  if (externes.isNotEmpty) ...[
                    const _TitreBloc('Hors système'),
                    for (final p in externes)
                      _Ligne(
                        titre: p.nomComplet,
                        sousTitre: [
                          p.roleAdminLibelle,
                          if (p.fonction.isNotEmpty) p.fonction,
                          if (p.etablissementNom.isNotEmpty) p.etablissementNom,
                          'Hors système',
                        ].join(' · '),
                        trailing: TextButton(
                          onPressed: () => _retirerExterne(p),
                          child: const Text('Retirer'),
                        ),
                      ),
                  ],
                ],
              ],
            ),
    );
  }
}

/// Libellés des fonctions, les 11 fonctions de l'application
/// sans « Aucun ».
const _libellesFonction = {
  'president': 'Président',
  'secretaire': 'Secrétaire',
  'tresorier': 'Trésorier',
  'chantre': 'Chantre',
  'organisateur': 'Organisateur',
  'responsable': 'Responsable',
  'leader': 'Leader',
  'pca': 'PCA',
  'coordinateur': 'Coordinateur',
  'membre': 'Membre',
};

/// Nominations.
class PageNominationsAdmin extends StatefulWidget {
  const PageNominationsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageNominationsAdmin> createState() => _PageNominationsAdminState();
}

class _PageNominationsAdminState extends State<PageNominationsAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerNominations();
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEtablissements();
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _creer() async {
    final personne = await _choisirPersonne(context, widget.service);
    if (personne == null) return;
    String fonction = 'responsable';
    String portee = 'structure';
    String? etablissementId;
    String? evenementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text('Nommer ${personne.nom}'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: fonction,
                decoration: const InputDecoration(
                  labelText: 'Fonction',
                  border: OutlineInputBorder(),
                ),
                items: [
                  for (final code in codesFonctionNomination)
                    DropdownMenuItem(
                      value: code,
                      child: Text(_libellesFonction[code] ?? code),
                    ),
                ],
                onChanged: (v) => setEtat(() => fonction = v ?? fonction),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: portee,
                decoration: const InputDecoration(
                  labelText: 'Portée',
                  border: OutlineInputBorder(),
                ),
                items: const [
                  DropdownMenuItem(
                    value: 'structure',
                    child: Text('Structure'),
                  ),
                  DropdownMenuItem(
                    value: 'etablissement',
                    child: Text('Établissement'),
                  ),
                  DropdownMenuItem(
                    value: 'activite',
                    child: Text('Activité'),
                  ),
                ],
                onChanged: (v) => setEtat(() {
                  portee = v ?? portee;
                  etablissementId = null;
                  evenementId = null;
                }),
              ),
              if (portee == 'etablissement') ...[
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: etablissementId,
                  decoration: const InputDecoration(
                    labelText: 'Établissement',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final e in widget.service.etablissements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) => setEtat(() => etablissementId = v),
                ),
              ],
              if (portee == 'activite') ...[
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: evenementId,
                  decoration: const InputDecoration(
                    labelText: 'Activité',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final e in widget.service.evenements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) => setEtat(() => evenementId = v),
                ),
              ],
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Nommer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final cree = await widget.service.creerNomination(
      membreId: personne.externe ? null : personne.id,
      personneExterneId: personne.externe ? personne.id : null,
      fonctionCode: fonction,
      portee: portee,
      etablissementId: etablissementId,
      evenementId: evenementId,
    );
    if (!mounted) return;
    _message(context, cree ? 'Nomination créée.' : 'Création impossible.');
    if (cree) setState(() {});
  }

  Future<void> _revoquer(NominationAdmin n) async {
    final ok = await _confirmer(
      context,
      'Révoquer cette nomination',
      '${n.nomComplet} · ${n.fonctionLibelle} · ${n.porteeLibelle}',
    );
    if (!ok) return;
    final revoquee = await widget.service.revoquerNomination(n.id);
    if (!mounted) return;
    _message(
      context,
      revoquee ? 'Nomination révoquée.' : 'Révocation impossible.',
    );
    if (revoquee) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final nominations = widget.service.nominations;
    return PageAdmin(
      titre: 'Nominations',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _creer,
                  icon: const Icon(Icons.person_add_outlined),
                  label: const Text('Nouvelle nomination'),
                ),
                const SizedBox(height: 12),
                if (nominations.isEmpty)
                  const _Vide('Aucune nomination.')
                else
                  for (final n in nominations)
                    _Ligne(
                      titre: n.nomComplet,
                      sousTitre: [
                        n.fonctionLibelle,
                        n.porteeLibelle,
                        if (n.matricule.isNotEmpty) n.matricule,
                        if (n.estExterne) 'Hors système',
                      ].join(' · '),
                      trailing: TextButton(
                        onPressed: () => _revoquer(n),
                        child: const Text('Révoquer'),
                      ),
                    ),
              ],
            ),
    );
  }
}

/// Élections, avec vote côté serveur.
class PageElectionsAdmin extends StatefulWidget {
  const PageElectionsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageElectionsAdmin> createState() => _PageElectionsAdminState();
}

class _PageElectionsAdminState extends State<PageElectionsAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerElections();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _creer() async {
    final titre = TextEditingController();
    final description = TextEditingController();
    final poste = TextEditingController();
    final matricule = TextEditingController();
    DateTime debut = DateTime.now();
    DateTime fin = DateTime.now().add(const Duration(days: 7));
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: const Text('Nouvelle élection'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titre,
                  decoration: const InputDecoration(labelText: 'Titre'),
                ),
                TextField(
                  controller: description,
                  decoration: const InputDecoration(
                    labelText: 'Description (facultatif)',
                  ),
                ),
                TextField(
                  controller: poste,
                  decoration: const InputDecoration(
                    labelText: 'Poste (facultatif)',
                  ),
                ),
                TextField(
                  controller: matricule,
                  decoration: const InputDecoration(
                    labelText: 'Matricule du premier candidat',
                  ),
                ),
                const SizedBox(height: 8),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Début'),
                  subtitle: Text(afficherDate(debut)),
                  trailing: TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(context, debut);
                      if (d != null) setEtat(() => debut = d);
                    },
                    child: const Text('Choisir'),
                  ),
                ),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Fin'),
                  subtitle: Text(afficherDate(fin)),
                  trailing: TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(context, fin);
                      if (d != null) setEtat(() => fin = d);
                    },
                    child: const Text('Choisir'),
                  ),
                ),
                const Text(
                  'Une seule élection à la fois : la période ne doit '
                  'chevaucher aucune autre élection.',
                  style: TextStyle(fontSize: 13, color: Colors.black54),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Créer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (titre.text.trim().isEmpty || matricule.text.trim().isEmpty) {
      _message(context, 'Titre et premier candidat sont obligatoires.');
      return;
    }
    final cree = await widget.service.creerElection(
      titre: titre.text.trim(),
      description:
          description.text.trim().isEmpty ? null : description.text.trim(),
      poste: poste.text.trim().isEmpty ? null : poste.text.trim(),
      debut: debut,
      fin: fin,
      matriculesCandidats: [matricule.text.trim()],
    );
    if (!mounted) return;
    _message(
      context,
      cree ? 'Élection créée.' : 'Création impossible.',
    );
    if (cree) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final elections = widget.service.elections;
    return PageAdmin(
      titre: 'Élections',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _creer,
                  icon: const Icon(Icons.how_to_vote_outlined),
                  label: const Text('Nouvelle élection'),
                ),
                const SizedBox(height: 12),
                if (elections.isEmpty)
                  const _Vide('Aucune élection.')
                else
                  for (final e in elections)
                    _Ligne(
                      titre: e.titre,
                      sousTitre: [
                        if (e.poste.isNotEmpty) e.poste,
                        if (e.dateDebut != null)
                          'Du ${afficherDate(e.dateDebut!)}',
                        if (e.dateFin != null) 'au ${afficherDate(e.dateFin!)}',
                        e.enCours ? 'En cours' : 'Terminée',
                        '${e.nbVotes} voix',
                      ].join(' · '),
                      trailing: const Icon(Icons.chevron_right),
                      onTap: () => Navigator.of(context).push(
                        MaterialPageRoute(
                          builder: (_) => PageElectionDetail(
                            service: widget.service,
                            electionId: e.id,
                          ),
                        ),
                      ),
                    ),
              ],
            ),
    );
  }
}

/// Détail d'une élection : candidats, vote, résultats.
class PageElectionDetail extends StatefulWidget {
  const PageElectionDetail({
    super.key,
    required this.service,
    required this.electionId,
  });
  final ServiceT18 service;
  final String electionId;

  @override
  State<PageElectionDetail> createState() => _PageElectionDetailState();
}

class _PageElectionDetailState extends State<PageElectionDetail> {
  var _charge = false;
  Map<String, dynamic>? _resultats;
  final _matricule = TextEditingController();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _matricule.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerElection(widget.electionId);
    _resultats =
        await widget.service.chargerResultatsElection(widget.electionId);
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _ajouterCandidat() async {
    if (_matricule.text.trim().isEmpty) return;
    final ok = await widget.service.ajouterCandidat(
      widget.electionId,
      _matricule.text.trim(),
    );
    if (!mounted) return;
    if (ok) _matricule.clear();
    _message(
      context,
      ok ? 'Candidat ajouté.' : 'Ajout impossible.',
    );
    if (ok) setState(() {});
  }

  Future<void> _voter(CandidatElection c) async {
    final ok = await _confirmer(
      context,
      'Voter pour ${c.nomComplet}',
      'Ton vote est enregistré par le serveur, un seul vote '
          'par membre.',
    );
    if (!ok) return;
    final vote = await widget.service.voterElection(
      widget.electionId,
      c.id,
    );
    if (!mounted) return;
    _message(
      context,
      vote ? 'Vote enregistré.' : 'Vote impossible.',
    );
    if (vote) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final election = service.electionDetail;
    final resultats = _resultats == null
        ? null
        : (_resultats!['resultats'] as List?) ?? const [];
    return PageAdmin(
      titre: election?.titre ?? 'Élection',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : election == null
              ? const Center(child: _Vide('Élection introuvable.'))
              : ListView(
                  padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                  children: [
                    if (election.description.isNotEmpty)
                      Text(
                        election.description,
                        style: const TextStyle(fontSize: 15, height: 1.5),
                      ),
                    const _TitreBloc('Candidats'),
                    if (service.candidatsElection.isEmpty)
                      const _Vide('Aucun candidat.')
                    else
                      for (final c in service.candidatsElection)
                        _Ligne(
                          titre: c.nomComplet,
                          sousTitre: [
                            c.matricule,
                            '${c.nbVotes} voix',
                          ].join(' · '),
                          trailing: election.enCours
                              ? FilledButton(
                                  onPressed: () => _voter(c),
                                  child: const Text('Voter'),
                                )
                              : null,
                        ),
                    if (election.enCours) ...[
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Expanded(
                            child: TextField(
                              controller: _matricule,
                              decoration: const InputDecoration(
                                labelText: 'Matricule d’un candidat',
                                border: OutlineInputBorder(),
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          FilledButton(
                            onPressed: _ajouterCandidat,
                            child: const Text('Ajouter'),
                          ),
                        ],
                      ),
                    ],
                    const _TitreBloc('Résultats'),
                    if (resultats == null)
                      const _Vide(
                        'Les résultats seront disponibles après la '
                        'fin de l’élection.',
                      )
                    else if (resultats.isEmpty)
                      const _Vide('Aucun vote pour le moment.')
                    else
                      for (final r in resultats)
                        if (r is Map<String, dynamic>)
                          _Ligne(
                            titre: (r['nom'] ?? '').toString(),
                            sousTitre:
                                '${(r['voix'] as num?)?.toInt() ?? 0} voix',
                          ),
                  ],
                ),
    );
  }
}

/// Liens parent-enfant, AVEC validation obligatoire.
/// Le fichier d'Axel les créait sans validation : c'est corrigé
/// ici, un lien en attente ne devient actif qu'après validation.
class PageLiensAdmin extends StatefulWidget {
  const PageLiensAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageLiensAdmin> createState() => _PageLiensAdminState();
}

class _PageLiensAdminState extends State<PageLiensAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerLiensEnAttente();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _valider(LienAdmin l) async {
    final ok = await widget.service.validerLien(l.id);
    if (!mounted) return;
    _message(context, ok ? 'Lien validé.' : 'Validation impossible.');
    if (ok) setState(() {});
  }

  Future<void> _rejeter(LienAdmin l) async {
    final ok = await _confirmer(
      context,
      'Rejeter ce lien',
      '${l.parentNom} · ${l.enfantNom} (${l.enfantMatricule})',
    );
    if (!ok) return;
    final rejete = await widget.service.rejeterLien(l.id);
    if (!mounted) return;
    _message(context, rejete ? 'Lien rejeté.' : 'Rejet impossible.');
    if (rejete) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final liens = widget.service.liensEnAttente;
    return PageAdmin(
      titre: 'Liens parent-enfant',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : liens.isEmpty
              ? const Center(
                  child: _Vide('Aucun lien en attente de validation.'),
                )
              : ListView(
                  padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                  children: [
                    for (final l in liens)
                      _Ligne(
                        titre: l.enfantNom,
                        sousTitre: [
                          l.parentNom,
                          l.enfantMatricule,
                          if (l.creeLe != null) afficherDate(l.creeLe!),
                        ].join(' · '),
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            FilledButton(
                              onPressed: () => _valider(l),
                              child: const Text('Valider'),
                            ),
                            const SizedBox(width: 4),
                            TextButton(
                              onPressed: () => _rejeter(l),
                              child: const Text('Rejeter'),
                            ),
                          ],
                        ),
                      ),
                  ],
                ),
    );
  }
}

/// Département scolaire, point 4, 28 nov. 2026 : version du
/// 25 novembre, avec un plus. Filtre établissement, interrupteur
/// Membres du Bureau seulement, Exporter CSV, compteur et pastille
/// À accompagner, modification au toucher, classe libre Autre,
/// séries de Côte d'Ivoire, import des résultats, moyennes par
/// matière, rang et moyenne générale dans la feuille Matières.
/// La suppression n'existe pas côté serveur, une fiche erronée
/// se corrige par modification.
class PageDepartementScolaire extends StatefulWidget {
  const PageDepartementScolaire({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageDepartementScolaire> createState() =>
      _PageDepartementScolaireState();
}

class _PageDepartementScolaireState extends State<PageDepartementScolaire> {
  var _charge = false;
  final _recherche = TextEditingController();
  var _filtreRecherche = '';
  String? _etablissementId;
  var _bureauSeulement = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerSuivisScolaires(
      etablissementId: _etablissementId,
      bureauSeulement: _bureauSeulement,
    );
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEtablissements();
    if (mounted) setState(() => _charge = true);
  }

  double? _moyenne(String texte) {
    if (texte.trim().isEmpty) return null;
    final v = double.tryParse(texte.trim().replaceAll(',', '.'));
    if (v == null || v < 0 || v > 20) return null;
    return v;
  }

  List<SuiviScolaire> get _visibles {
    final saisie = _filtreRecherche.trim().toLowerCase();
    final tous = widget.service.suivisScolaires;
    if (saisie.isEmpty) return tous;
    return tous
        .where((s) =>
            s.membreNom.toLowerCase().contains(saisie) ||
            s.matricule.toLowerCase().contains(saisie))
        .toList();
  }

  Future<void> _exporterCsv() async {
    final lignes = _visibles;
    final csv = construireCsv(
      const [
        'Membre',
        'Matricule',
        'Établissement',
        'Classe',
        'Année scolaire',
        'Trimestre 1',
        'Trimestre 2',
        'Trimestre 3',
        'Moyenne annuelle',
        'Série',
        'Rang',
        'Examen',
        'Type d’examen',
        'Résultat',
      ],
      [
        for (final s in lignes)
          [
            s.membreNom,
            s.matricule,
            s.etablissement,
            s.classeAffichee,
            s.anneeScolaire,
            s.moyenneT1,
            s.moyenneT2,
            s.moyenneT3,
            s.moyenneAnnuelle,
            s.serie,
            s.rang,
            s.examen ? 'Oui' : 'Non',
            s.typeExamen,
            s.resultatExamen,
          ],
      ],
    );
    await downloadBytesFile(
      'suivis-scolaires.csv',
      utf8.encode(csv),
      'text/csv',
    );
    if (mounted) _message(context, 'Export fait.');
  }

  /// Import des résultats, colonnes attendues, dans l'ordre :
  /// matricule, classe, année scolaire, T1, T2, T3, série, rang.
  /// Une ligne sans matricule connu ou sans classe valide est
  /// ignorée, sans rien écraser d'autre.
  Future<void> _importerCsv() async {
    final choix = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: ['csv'],
      withData: true,
    );
    final octets = choix?.files.single.bytes;
    if (octets == null) return;
    final lignes = utf8
        .decode(octets)
        .split(RegExp(r'\r?\n'))
        .where((l) => l.trim().isNotEmpty)
        .toList();
    if (lignes.length < 2) {
      _message(context, 'Fichier vide ou sans ligne de données.');
      return;
    }
    var importes = 0;
    var ignores = 0;
    final parMatricule = {
      for (final m in widget.service.membresAdmin) m.matricule: m,
    };
    for (var i = 1; i < lignes.length; i++) {
      final cellules = _decouperCsv(lignes[i]);
      if (cellules.length < 3) {
        ignores++;
        continue;
      }
      final membre = parMatricule[cellules[0].trim()];
      final classe = cellules[1].trim();
      final annee = cellules[2].trim();
      if (membre == null ||
          !classesScolaires.contains(classe) ||
          annee.isEmpty) {
        ignores++;
        continue;
      }
      final ok = await widget.service.creerSuiviScolaire({
        'membre_id': membre.id,
        'classe': classe,
        'annee_scolaire': annee,
        'moyenne_t1': _moyenne(cellules.length > 3 ? cellules[3] : ''),
        'moyenne_t2': _moyenne(cellules.length > 4 ? cellules[4] : ''),
        'moyenne_t3': _moyenne(cellules.length > 5 ? cellules[5] : ''),
        if (cellules.length > 6 &&
            seriesCoteIvoire.contains(cellules[6].trim()))
          'serie': cellules[6].trim(),
        if (cellules.length > 7)
          'rang': int.tryParse(cellules[7].trim()),
      });
      if (ok) {
        importes++;
      } else {
        ignores++;
      }
    }
    await _charger();
    if (mounted) {
      _message(context, '$importes suivi(s) importé(s), $ignores ignoré(s).');
    }
  }

  List<String> _decouperCsv(String ligne) {
    final cellules = <String>[];
    final tampon = StringBuffer();
    var entreGuillemets = false;
    for (var i = 0; i < ligne.length; i++) {
      final c = ligne[i];
      if (c == '"') {
        if (entreGuillemets &&
            i + 1 < ligne.length &&
            ligne[i + 1] == '"') {
          tampon.write('"');
          i++;
        } else {
          entreGuillemets = !entreGuillemets;
        }
      } else if (c == ',' && !entreGuillemets) {
        cellules.add(tampon.toString());
        tampon.clear();
      } else {
        tampon.write(c);
      }
    }
    cellules.add(tampon.toString());
    return cellules;
  }

  /// Formulaire de suivi, création ou modification : classe,
  /// classe libre quand Autre, série pour 2nde, 1ère et
  /// Terminale, année, T1, T2, T3, rang, examen.
  Future<void> _formulaireSuivi({
    SuiviScolaire? existant,
    PersonneChoisie? personne,
  }) async {
    final nom = existant?.membreNom ?? personne?.nom ?? '';
    String classe = existant?.classe ?? '6e';
    final classeLibre =
        TextEditingController(text: existant?.classeLibre ?? '');
    String serie = existant?.serie ?? '';
    final annee = TextEditingController(
      text: existant?.anneeScolaire ??
          '${DateTime.now().year}-${DateTime.now().year + 1}',
    );
    final t1 = TextEditingController(
      text: existant?.moyenneT1?.toString() ?? '',
    );
    final t2 = TextEditingController(
      text: existant?.moyenneT2?.toString() ?? '',
    );
    final t3 = TextEditingController(
      text: existant?.moyenneT3?.toString() ?? '',
    );
    final rang = TextEditingController(
      text: existant?.rang?.toString() ?? '',
    );
    var examen = existant?.examen ?? false;
    String typeExamen = existant?.typeExamen ?? 'bepc';
    String resultat = existant?.resultatExamen ?? 'admis';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text('Suivi de $nom'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<String>(
                  value: classe,
                  decoration: const InputDecoration(
                    labelText: 'Classe',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    for (final c in classesScolaires)
                      DropdownMenuItem(value: c, child: Text(c)),
                  ],
                  onChanged: (v) => setEtat(() => classe = v ?? classe),
                ),
                if (classe == 'Autre') ...[
                  const SizedBox(height: 8),
                  TextField(
                    controller: classeLibre,
                    decoration: const InputDecoration(
                      labelText: 'Classe libre',
                      border: OutlineInputBorder(),
                    ),
                  ),
                ],
                if (classe == '2nde' ||
                    classe == '1ère' ||
                    classe == 'Terminale') ...[
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String>(
                    value: serie.isEmpty ? null : serie,
                    decoration: const InputDecoration(
                      labelText: 'Série (Côte d’Ivoire)',
                      border: OutlineInputBorder(),
                    ),
                    items: [
                      for (final s in seriesCoteIvoire)
                        DropdownMenuItem(value: s, child: Text(s)),
                    ],
                    onChanged: (v) => setEtat(() => serie = v ?? ''),
                  ),
                ],
                const SizedBox(height: 8),
                TextField(
                  controller: annee,
                  decoration: const InputDecoration(
                    labelText: 'Année scolaire',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    for (final (controle, libelle) in [
                      (t1, 'T1'),
                      (t2, 'T2'),
                      (t3, 'T3'),
                    ])
                      Expanded(
                        child: Padding(
                          padding: const EdgeInsets.only(right: 6),
                          child: TextField(
                            controller: controle,
                            keyboardType:
                                const TextInputType.numberWithOptions(
                              decimal: true,
                            ),
                            decoration: InputDecoration(
                              labelText: libelle,
                              border: const OutlineInputBorder(),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: rang,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(
                    labelText: 'Rang dans la classe (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                ),
                CheckboxListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Examen'),
                  value: examen,
                  onChanged: (v) => setEtat(() => examen = v ?? false),
                ),
                if (examen) ...[
                  DropdownButtonFormField<String>(
                    value: typeExamen,
                    decoration: const InputDecoration(
                      labelText: 'Type d’examen',
                      border: OutlineInputBorder(),
                    ),
                    items: const [
                      DropdownMenuItem(value: 'bepc', child: Text('BEPC')),
                      DropdownMenuItem(value: 'bac', child: Text('BAC')),
                      DropdownMenuItem(value: 'autre', child: Text('Autre')),
                    ],
                    onChanged: (v) =>
                        setEtat(() => typeExamen = v ?? typeExamen),
                  ),
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String>(
                    value: resultat,
                    decoration: const InputDecoration(
                      labelText: 'Résultat',
                      border: OutlineInputBorder(),
                    ),
                    items: const [
                      DropdownMenuItem(value: 'admis', child: Text('Admis')),
                      DropdownMenuItem(
                        value: 'ajourne',
                        child: Text('Ajourné'),
                      ),
                    ],
                    onChanged: (v) => setEtat(() => resultat = v ?? resultat),
                  ),
                ],
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Enregistrer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) return;
    if (classe == 'Autre' && classeLibre.text.trim().isEmpty) {
      _message(context, 'Indiquez la classe libre.');
      return;
    }
    final corps = <String, dynamic>{
      if (existant == null && personne != null && !personne.externe)
        'membre_id': personne.id,
      if (existant == null && personne != null && personne.externe)
        'personne_externe_id': personne.id,
      if (existant != null && existant.membreId.isNotEmpty)
        'membre_id': existant.membreId,
      if (existant != null && existant.personneExterneId.isNotEmpty)
        'personne_externe_id': existant.personneExterneId,
      'classe': classe,
      if (classe == 'Autre') 'classe_libre': classeLibre.text.trim(),
      if (serie.isNotEmpty) 'serie': serie,
      'annee_scolaire': annee.text.trim(),
      'moyenne_t1': _moyenne(t1.text),
      'moyenne_t2': _moyenne(t2.text),
      'moyenne_t3': _moyenne(t3.text),
      'rang': int.tryParse(rang.text.trim()),
      'examen': examen,
      if (examen) 'type_examen': typeExamen,
      if (examen) 'resultat_examen': resultat,
    };
    final reussi = existant == null
        ? await widget.service.creerSuiviScolaire(corps)
        : await widget.service.modifierSuiviScolaire(existant.id, corps);
    if (!mounted) return;
    _message(
      context,
      reussi ? 'Suivi enregistré.' : 'Enregistrement impossible.',
    );
    if (reussi) _charger();
  }

  Future<void> _creer() async {
    final personne = await _choisirPersonne(context, widget.service);
    if (personne == null) return;
    await _formulaireSuivi(personne: personne);
  }

  Future<void> _ouvrirMatieres(SuiviScolaire suivi) async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (_) => _FeuilleMatieres(
        service: widget.service,
        suivi: suivi,
      ),
    );
  }

  Future<void> _ouvrirAbsences(SuiviScolaire suivi) async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (_) => _FeuilleAbsences(
        service: widget.service,
        suivi: suivi,
      ),
    );
  }

  Future<void> _ouvrirNotes(SuiviScolaire suivi) async {
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(16)),
      ),
      builder: (_) => _FeuilleNotes(
        service: widget.service,
        suivi: suivi,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final suivis = _visibles;
    final aAccompagner =
        widget.service.suivisScolaires.where((s) => s.aAccompagner).length;
    return PageAdmin(
      titre: 'Département scolaire',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                20,
                16,
                20,
                32 + MediaQuery.paddingOf(context).bottom,
              ),
              children: [
                TextField(
                  controller: _recherche,
                  decoration: InputDecoration(
                    hintText: 'Rechercher un élève…',
                    filled: true,
                    fillColor: Colors.white,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: BorderSide.none,
                    ),
                    suffixIcon: const Icon(Icons.search),
                  ),
                  onChanged: (v) => setState(() => _filtreRecherche = v),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  value: _etablissementId,
                  decoration: const InputDecoration(
                    labelText: 'Établissement',
                    border: OutlineInputBorder(),
                    filled: true,
                    fillColor: Colors.white,
                  ),
                  items: [
                    const DropdownMenuItem(
                      value: null,
                      child: Text('Tous les établissements'),
                    ),
                    for (final e in widget.service.etablissements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) {
                    _etablissementId = v;
                    _charger();
                  },
                ),
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Membres du Bureau seulement'),
                  value: _bureauSeulement,
                  onChanged: (v) {
                    _bureauSeulement = v;
                    _charger();
                  },
                ),
                if (aAccompagner > 0) ...[
                  Text(
                    '$aAccompagner suivi(s) à accompagner, avec une moyenne en dessous de 10 sur 20.',
                    style: const TextStyle(
                      color: Color(0xFFB45309),
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 8),
                ],
                Row(
                  children: [
                    Expanded(
                      child: FilledButton.icon(
                        onPressed: _creer,
                        icon: const Icon(Icons.school_outlined),
                        label: const Text('Nouveau suivi'),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _exporterCsv,
                        icon: const Icon(Icons.file_download_outlined),
                        label: const Text('Exporter CSV'),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _importerCsv,
                        icon: const Icon(Icons.file_upload_outlined),
                        label: const Text('Importer CSV'),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                if (suivis.isEmpty)
                  const _Vide('Aucun suivi scolaire.')
                else
                  for (final s in suivis)
                    Card(
                      color: Colors.white,
                      margin: const EdgeInsets.only(bottom: 8),
                      child: ListTile(
                        title: Text(s.membreNom),
                        subtitle: Text(
                          [
                            s.classeAffichee,
                            if (s.serie.isNotEmpty) 'Série ${s.serie}',
                            s.anneeScolaire,
                            if (s.moyenneAnnuelle != null)
                              'Moyenne annuelle : ${s.moyenneAnnuelle}',
                            if (s.rang != null) 'Rang : ${s.rang}',
                            if (s.examen)
                              'Examen ${s.typeExamen} : ${s.resultatExamen}',
                            if (s.estExterne) 'Hors système',
                          ].join(' · '),
                        ),
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            if (s.aAccompagner)
                              Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 8,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFFEF3C7),
                                  borderRadius: BorderRadius.circular(20),
                                ),
                                child: const Text(
                                  'À accompagner',
                                  style: TextStyle(
                                    fontSize: 11,
                                    fontWeight: FontWeight.w700,
                                    color: Color(0xFFB45309),
                                  ),
                                ),
                              ),
                            IconButton(
                              tooltip: 'Matières et bulletin',
                              icon: const Icon(
                                Icons.article_outlined,
                                color: PaletteNouvelle.bleuNuit,
                              ),
                              onPressed: () => _ouvrirMatieres(s),
                            ),
                            IconButton(
                              tooltip: 'Absences',
                              icon: const Icon(
                                Icons.event_busy_outlined,
                                color: PaletteNouvelle.bleuNuit,
                              ),
                              onPressed: () => _ouvrirAbsences(s),
                            ),
                            IconButton(
                              tooltip: 'Notes',
                              icon: const Icon(
                                Icons.assignment_outlined,
                                color: PaletteNouvelle.bleuNuit,
                              ),
                              onPressed: () => _ouvrirNotes(s),
                            ),
                          ],
                        ),
                        onTap: () =>
                            _formulaireSuivi(existant: s),
                      ),
                    ),
              ],
            ),
    );
  }
}

/// Feuille des moyennes par matière d'un suivi, point 4 :
/// ajout d'une matière, moyenne générale pondérée, rang.
/// La notification part côté serveur à chaque enregistrement.
class _FeuilleMatieres extends StatefulWidget {
  const _FeuilleMatieres({required this.service, required this.suivi});
  final ServiceT18 service;
  final SuiviScolaire suivi;

  @override
  State<_FeuilleMatieres> createState() => _FeuilleMatieresState();
}

class _FeuilleMatieresState extends State<_FeuilleMatieres> {
  var _charge = false;
  List<MatiereScolaire> _matieres = [];
  final _matiere = TextEditingController();
  final _moyenne = TextEditingController();
  final _coefficient = TextEditingController(text: '1');

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _matiere.dispose();
    _moyenne.dispose();
    _coefficient.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    final matieres =
        await widget.service.chargerMatieresSuivi(widget.suivi.id);
    if (mounted) {
      setState(() {
        _matieres = matieres;
        _charge = true;
      });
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

  Future<void> _ajouter() async {
    final moyenne = double.tryParse(
      _moyenne.text.trim().replaceAll(',', '.'),
    );
    if (_matiere.text.trim().isEmpty || moyenne == null || moyenne < 0 || moyenne > 20) {
      _message(context, 'Indiquez la matière et une moyenne de 0 à 20.');
      return;
    }
    final coefficient =
        double.tryParse(_coefficient.text.trim().replaceAll(',', '.')) ?? 1;
    final ok = await widget.service.enregistrerMatiereSuivi(
      widget.suivi.id,
      {
        'matiere': _matiere.text.trim(),
        'moyenne': moyenne,
        'coefficient': coefficient,
      },
    );
    if (!mounted) return;
    _message(context, ok ? 'Matière enregistrée.' : 'Enregistrement impossible.');
    if (ok) {
      _matiere.clear();
      _moyenne.clear();
      _coefficient.text = '1';
      _charger();
    }
  }

  @override
  Widget build(BuildContext context) {
    final generale = _moyenneGenerale;
    return Padding(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        16 + MediaQuery.of(context).viewInsets.bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Matières, ${widget.suivi.membreNom}',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            [
              widget.suivi.classeAffichee,
              widget.suivi.anneeScolaire,
              if (generale != null)
                'Moyenne générale : ${generale.toStringAsFixed(2)}',
              if (widget.suivi.rang != null) 'Rang : ${widget.suivi.rang}',
            ].join(' · '),
            style: const TextStyle(color: Colors.black54),
          ),
          const SizedBox(height: 12),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_matieres.isEmpty)
            const _Vide('Aucune moyenne par matière.')
          else
            for (final m in _matieres)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(m.matiere),
                subtitle: Text(
                  'Moyenne ${m.moyenne} · Coefficient ${m.coefficient}',
                ),
                trailing: IconButton(
                  icon: const Icon(Icons.delete_outline, color: Colors.red),
                  onPressed: () async {
                    final ok = await widget.service.retirerMatiereSuivi(
                      widget.suivi.id,
                      m.id,
                    );
                    if (mounted) {
                      _message(
                        context,
                        ok ? 'Matière retirée.' : 'Retrait impossible.',
                      );
                      if (ok) _charger();
                    }
                  },
                ),
              ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                flex: 3,
                child: TextField(
                  controller: _matiere,
                  decoration: const InputDecoration(
                    labelText: 'Matière',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _moyenne,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: const InputDecoration(
                    labelText: 'Moyenne',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _coefficient,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: const InputDecoration(
                    labelText: 'Coef.',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ajouter,
              child: const Text('Ajouter la matière'),
            ),
          ),
        ],
      ),
    );
  }
}

/// Feuille des absences d'un suivi, 28 nov. 2026 : date,
/// motif et justification, comme les matières.
class _FeuilleAbsences extends StatefulWidget {
  const _FeuilleAbsences({required this.service, required this.suivi});
  final ServiceT18 service;
  final SuiviScolaire suivi;

  @override
  State<_FeuilleAbsences> createState() => _FeuilleAbsencesState();
}

class _FeuilleAbsencesState extends State<_FeuilleAbsences> {
  var _charge = false;
  List<AbsenceScolaire> _absences = [];
  DateTime? _date;
  final _motif = TextEditingController();
  var _justifiee = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _motif.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    final absences =
        await widget.service.chargerAbsencesSuivi(widget.suivi.id);
    if (mounted) {
      setState(() {
        _absences = absences;
        _charge = true;
      });
    }
  }

  Future<void> _ajouter() async {
    if (_date == null) {
      _message(context, 'Choisis la date de l’absence.');
      return;
    }
    final ok = await widget.service.enregistrerAbsenceSuivi(
      widget.suivi.id,
      {
        'date_absence':
            '${_date!.year}-${_date!.month.toString().padLeft(2, '0')}-${_date!.day.toString().padLeft(2, '0')}',
        'motif': _motif.text.trim().isEmpty ? null : _motif.text.trim(),
        'justifiee': _justifiee,
      },
    );
    if (!mounted) return;
    _message(context, ok ? 'Absence enregistrée.' : 'Enregistrement impossible.');
    if (ok) {
      _date = null;
      _motif.clear();
      _justifiee = false;
      _charger();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        16 + MediaQuery.of(context).viewInsets.bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Absences, ${widget.suivi.membreNom}',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            [
              widget.suivi.classeAffichee,
              widget.suivi.anneeScolaire,
              '${_absences.length} absence(s)',
            ].join(' · '),
            style: const TextStyle(color: Colors.black54),
          ),
          const SizedBox(height: 12),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_absences.isEmpty)
            const _Vide('Aucune absence.')
          else
            for (final a in _absences)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(afficherDate(a.dateAbsence)),
                subtitle: Text(
                  [
                    if (a.motif != null && a.motif!.isNotEmpty) a.motif!,
                    a.justifiee ? 'Justifiée' : 'Non justifiée',
                  ].join(' · '),
                ),
                trailing: IconButton(
                  icon: const Icon(Icons.delete_outline, color: Colors.red),
                  onPressed: () async {
                    final ok = await widget.service.retirerAbsenceSuivi(
                      widget.suivi.id,
                      a.id,
                    );
                    if (mounted) {
                      _message(
                        context,
                        ok ? 'Absence retirée.' : 'Retrait impossible.',
                      );
                      if (ok) _charger();
                    }
                  },
                ),
              ),
          const SizedBox(height: 8),
          ListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Date de l’absence *'),
            subtitle: Text(
              _date == null ? 'Choisir une date' : afficherDate(_date!),
            ),
            trailing: _date == null
                ? TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(
                        context,
                        DateTime.now(),
                      );
                      if (d != null) setState(() => _date = d);
                    },
                    child: const Text('Choisir'),
                  )
                : TextButton(
                    onPressed: () => setState(() => _date = null),
                    child: const Text('Retirer'),
                  ),
          ),
          TextField(
            controller: _motif,
            decoration: const InputDecoration(
              labelText: 'Motif (facultatif)',
              border: OutlineInputBorder(),
            ),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Justifiée'),
            value: _justifiee,
            onChanged: (v) => setState(() => _justifiee = v),
          ),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ajouter,
              child: const Text('Ajouter l’absence'),
            ),
          ),
        ],
      ),
    );
  }
}

/// Feuille des notes par devoir et interrogation d'un suivi,
/// 28 nov. 2026 : matière, type, note sur 20, date et
/// coefficient, comme les matières.
class _FeuilleNotes extends StatefulWidget {
  const _FeuilleNotes({required this.service, required this.suivi});
  final ServiceT18 service;
  final SuiviScolaire suivi;

  @override
  State<_FeuilleNotes> createState() => _FeuilleNotesState();
}

class _FeuilleNotesState extends State<_FeuilleNotes> {
  var _charge = false;
  List<NoteDevoir> _notes = [];
  final _matiere = TextEditingController();
  final _note = TextEditingController();
  final _coefficient = TextEditingController(text: '1');
  String _type = 'devoir';
  DateTime? _date;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _matiere.dispose();
    _note.dispose();
    _coefficient.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    final notes = await widget.service.chargerNotesSuivi(widget.suivi.id);
    if (mounted) {
      setState(() {
        _notes = notes;
        _charge = true;
      });
    }
  }

  Future<void> _ajouter() async {
    final note = double.tryParse(
      _note.text.trim().replaceAll(',', '.'),
    );
    if (_matiere.text.trim().isEmpty ||
        note == null ||
        note < 0 ||
        note > 20 ||
        _date == null) {
      _message(context, 'Indiquez la matière, une note de 0 à 20 et la date.');
      return;
    }
    final coefficient =
        double.tryParse(_coefficient.text.trim().replaceAll(',', '.')) ?? 1;
    final ok = await widget.service.enregistrerNoteSuivi(
      widget.suivi.id,
      {
        'matiere': _matiere.text.trim(),
        'type': _type,
        'note': note,
        'date_note':
            '${_date!.year}-${_date!.month.toString().padLeft(2, '0')}-${_date!.day.toString().padLeft(2, '0')}',
        'coefficient': coefficient,
      },
    );
    if (!mounted) return;
    _message(context, ok ? 'Note enregistrée.' : 'Enregistrement impossible.');
    if (ok) {
      _matiere.clear();
      _note.clear();
      _coefficient.text = '1';
      _date = null;
      _charger();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        16 + MediaQuery.of(context).viewInsets.bottom,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Notes, ${widget.suivi.membreNom}',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            [
              widget.suivi.classeAffichee,
              widget.suivi.anneeScolaire,
              '${_notes.length} note(s)',
            ].join(' · '),
            style: const TextStyle(color: Colors.black54),
          ),
          const SizedBox(height: 12),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_notes.isEmpty)
            const _Vide('Aucune note.')
          else
            for (final n in _notes)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text('${n.matiere} · ${n.libelleType}'),
                subtitle: Text(
                  '${afficherDate(n.dateNote)} · Coefficient ${n.coefficient}',
                ),
                trailing: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      '${n.note}',
                      style: const TextStyle(
                        fontWeight: FontWeight.w800,
                        fontSize: 16,
                      ),
                    ),
                    IconButton(
                      icon:
                          const Icon(Icons.delete_outline, color: Colors.red),
                      onPressed: () async {
                        final ok = await widget.service.retirerNoteSuivi(
                          widget.suivi.id,
                          n.id,
                        );
                        if (mounted) {
                          _message(
                            context,
                            ok ? 'Note retirée.' : 'Retrait impossible.',
                          );
                          if (ok) _charger();
                        }
                      },
                    ),
                  ],
                ),
              ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                flex: 3,
                child: TextField(
                  controller: _matiere,
                  decoration: const InputDecoration(
                    labelText: 'Matière',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                flex: 2,
                child: DropdownButtonFormField<String>(
                  value: _type,
                  decoration: const InputDecoration(
                    labelText: 'Type',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(value: 'devoir', child: Text('Devoir')),
                    DropdownMenuItem(
                        value: 'interrogation',
                        child: Text('Interrogation')),
                  ],
                  onChanged: (v) => setState(() => _type = v ?? 'devoir'),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _note,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: const InputDecoration(
                    labelText: 'Note / 20',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: TextField(
                  controller: _coefficient,
                  keyboardType: const TextInputType.numberWithOptions(
                    decimal: true,
                  ),
                  decoration: const InputDecoration(
                    labelText: 'Coef.',
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
            ],
          ),
          ListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Date *'),
            subtitle: Text(
              _date == null ? 'Choisir une date' : afficherDate(_date!),
            ),
            trailing: _date == null
                ? TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(
                        context,
                        DateTime.now(),
                      );
                      if (d != null) setState(() => _date = d);
                    },
                    child: const Text('Choisir'),
                  )
                : TextButton(
                    onPressed: () => setState(() => _date = null),
                    child: const Text('Retirer'),
                  ),
          ),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ajouter,
              child: const Text('Ajouter la note'),
            ),
          ),
        ],
      ),
    );
  }
}

/// Tremplin professionnel, côté Bureau. Pas de route serveur :
/// les offres sont stockées sur cet appareil, comme dans le
/// service T9, en attendant une tranche serveur.
class PageTremplinBureau extends StatefulWidget {
  const PageTremplinBureau({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageTremplinBureau> createState() => _PageTremplinBureauState();
}

class _PageTremplinBureauState extends State<PageTremplinBureau> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerOffresLocales();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _ajouter() async {
    final titre = TextEditingController();
    final organisme = TextEditingController();
    final ville = TextEditingController();
    final contact = TextEditingController();
    String type = 'emploi';
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: const Text('Nouvelle offre'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: titre,
                decoration: const InputDecoration(labelText: 'Titre'),
              ),
              DropdownButtonFormField<String>(
                value: type,
                decoration: const InputDecoration(labelText: 'Type'),
                items: const [
                  DropdownMenuItem(value: 'emploi', child: Text('Emploi')),
                  DropdownMenuItem(value: 'stage', child: Text('Stage')),
                  DropdownMenuItem(
                    value: 'formation',
                    child: Text('Formation'),
                  ),
                ],
                onChanged: (v) => setEtat(() => type = v ?? type),
              ),
              TextField(
                controller: organisme,
                decoration: const InputDecoration(
                  labelText: 'Organisme (facultatif)',
                ),
              ),
              TextField(
                controller: ville,
                decoration: const InputDecoration(
                  labelText: 'Ville (facultatif)',
                ),
              ),
              TextField(
                controller: contact,
                decoration: const InputDecoration(
                  labelText: 'Contact (facultatif)',
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Ajouter'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (titre.text.trim().isEmpty) {
      _message(context, 'Le titre est obligatoire.');
      return;
    }
    final ajoute = await widget.service.ajouterOffreLocale(
      OffreOpportunite(
        id: DateTime.now().millisecondsSinceEpoch.toString(),
        titre: titre.text.trim(),
        type: type,
        pays: 'Côte d’Ivoire',
        organisme: organisme.text.trim(),
        ville: ville.text.trim(),
        contact: contact.text.trim(),
      ),
    );
    if (!mounted) return;
    _message(context, ajoute ? 'Offre ajoutée.' : 'Ajout impossible.');
    if (ajoute) setState(() {});
  }

  Future<void> _retirer(OffreOpportunite o) async {
    final ok = await _confirmer(
      context,
      'Retirer cette offre',
      '« ${o.titre} » ne sera plus visible.',
    );
    if (!ok) return;
    final retire = await widget.service.retirerOffreLocale(o.id);
    if (!mounted) return;
    _message(context, retire ? 'Offre retirée.' : 'Retrait impossible.');
    if (retire) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final offres = widget.service.offresLocales;
    return PageAdmin(
      titre: 'Tremplin professionnel',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                const Text(
                  'Les offres sont stockées sur cet appareil, en '
                  'attendant une route serveur.',
                  style: TextStyle(fontSize: 13, color: Colors.black54),
                ),
                const SizedBox(height: 12),
                FilledButton.icon(
                  onPressed: _ajouter,
                  icon: const Icon(Icons.work_outline),
                  label: const Text('Nouvelle offre'),
                ),
                const SizedBox(height: 12),
                if (offres.isEmpty)
                  const _Vide('Aucune offre pour le moment.')
                else
                  for (final o in offres)
                    _Ligne(
                      titre: o.titre,
                      sousTitre: [
                        o.type,
                        if (o.organisme.isNotEmpty) o.organisme,
                        if (o.ville.isNotEmpty) o.ville,
                      ].join(' · '),
                      trailing: IconButton(
                        icon: const Icon(Icons.delete_outlined),
                        onPressed: () => _retirer(o),
                      ),
                    ),
              ],
            ),
    );
  }
}

/// Planning des responsables.
class PagePlanningResponsables extends StatefulWidget {
  const PagePlanningResponsables({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PagePlanningResponsables> createState() =>
      _PagePlanningResponsablesState();
}

class _PagePlanningResponsablesState extends State<PagePlanningResponsables> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerPlannings();
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  String _dateIso(DateTime d) =>
      '${d.year}-${d.month.toString().padLeft(2, '0')}-'
      '${d.day.toString().padLeft(2, '0')}';

  Future<void> _creer() async {
    final personne = await _choisirPersonne(context, widget.service);
    if (personne == null) return;
    final activite = TextEditingController();
    final heureDebut = TextEditingController();
    final heureFin = TextEditingController();
    final roleService = TextEditingController();
    DateTime date = DateTime.now();
    String? evenementId;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text('Créneau pour ${personne.nom}'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: activite,
                  decoration: const InputDecoration(labelText: 'Activité'),
                ),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Date'),
                  subtitle: Text(afficherDate(date)),
                  trailing: TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(context, date);
                      if (d != null) setEtat(() => date = d);
                    },
                    child: const Text('Choisir'),
                  ),
                ),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: heureDebut,
                        decoration: const InputDecoration(
                          labelText: 'Début (HH:MM)',
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: TextField(
                        controller: heureFin,
                        decoration: const InputDecoration(
                          labelText: 'Fin (HH:MM)',
                          border: OutlineInputBorder(),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: roleService,
                  decoration: const InputDecoration(
                    labelText: 'Rôle de service (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: evenementId,
                  decoration: const InputDecoration(
                    labelText: 'Événement (facultatif)',
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    const DropdownMenuItem(
                      value: null,
                      child: Text('Aucun'),
                    ),
                    for (final e in widget.service.evenements)
                      DropdownMenuItem(value: e.id, child: Text(e.nom)),
                  ],
                  onChanged: (v) => setEtat(() => evenementId = v),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Créer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (activite.text.trim().isEmpty) {
      _message(context, 'L’activité est obligatoire.');
      return;
    }
    final cree = await widget.service.creerPlanning({
      if (!personne.externe) 'membre_id': personne.id,
      if (personne.externe) 'personne_externe_id': personne.id,
      'activite': activite.text.trim(),
      'date': _dateIso(date),
      if (heureDebut.text.trim().isNotEmpty)
        'heure_debut': heureDebut.text.trim(),
      if (heureFin.text.trim().isNotEmpty) 'heure_fin': heureFin.text.trim(),
      if (roleService.text.trim().isNotEmpty)
        'role_service': roleService.text.trim(),
      if (evenementId != null) 'evenement_id': evenementId,
    });
    if (!mounted) return;
    _message(context, cree ? 'Créneau créé.' : 'Création impossible.');
    if (cree) setState(() {});
  }

  Future<void> _modifier(PlanningResponsable p) async {
    final activite = TextEditingController(text: p.titre);
    final heureDebut = TextEditingController(text: p.heureDebut);
    final heureFin = TextEditingController(text: p.heureFin);
    final roleService = TextEditingController(text: p.roleService);
    DateTime date = p.date ?? DateTime.now();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: const Text('Modifier le créneau'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: activite,
                decoration: const InputDecoration(labelText: 'Activité'),
              ),
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: const Text('Date'),
                subtitle: Text(afficherDate(date)),
                trailing: TextButton(
                  onPressed: () async {
                    final d = await _choisirDate(context, date);
                    if (d != null) setEtat(() => date = d);
                  },
                  child: const Text('Choisir'),
                ),
              ),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: heureDebut,
                      decoration: const InputDecoration(
                        labelText: 'Début (HH:MM)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextField(
                      controller: heureFin,
                      decoration: const InputDecoration(
                        labelText: 'Fin (HH:MM)',
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              TextField(
                controller: roleService,
                decoration: const InputDecoration(
                  labelText: 'Rôle de service (facultatif)',
                  border: OutlineInputBorder(),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: const Text('Annuler'),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: const Text('Enregistrer'),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    final modifie = await widget.service.modifierPlanning(p.id, {
      if (p.membreId.isNotEmpty) 'membre_id': p.membreId,
      if (p.personneExterneId.isNotEmpty)
        'personne_externe_id': p.personneExterneId,
      'activite': activite.text.trim(),
      'date': _dateIso(date),
      if (heureDebut.text.trim().isNotEmpty)
        'heure_debut': heureDebut.text.trim(),
      if (heureFin.text.trim().isNotEmpty) 'heure_fin': heureFin.text.trim(),
      if (roleService.text.trim().isNotEmpty)
        'role_service': roleService.text.trim(),
    });
    if (!mounted) return;
    _message(
      context,
      modifie ? 'Créneau modifié.' : 'Modification impossible.',
    );
    if (modifie) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final plannings = widget.service.plannings;
    return PageAdmin(
      titre: 'Planning des responsables',
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _creer,
                  icon: const Icon(Icons.calendar_month_outlined),
                  label: const Text('Nouveau créneau'),
                ),
                const SizedBox(height: 12),
                if (plannings.isEmpty)
                  const _Vide('Aucun créneau planifié.')
                else
                  for (final p in plannings)
                    _Ligne(
                      titre: p.titre,
                      sousTitre: [
                        p.membreNom,
                        if (p.date != null) afficherDate(p.date!),
                        if (p.heureDebut.isNotEmpty) p.heureDebut,
                        if (p.heureFin.isNotEmpty) '– ${p.heureFin}',
                        if (p.roleService.isNotEmpty) p.roleService,
                        if (p.estExterne) 'Hors système',
                      ].join(' · '),
                      trailing:
                          p.membreId.isEmpty && p.personneExterneId.isEmpty
                              ? null
                              : IconButton(
                                  icon: const Icon(Icons.edit_outlined),
                                  onPressed: () => _modifier(p),
                                ),
                    ),
              ],
            ),
    );
  }
}
