// Pages de l'Espace Structure, tranche T18, 27 nov. 2026.
// Lot 1 et lot 2 ensemble. Chaque page est une vraie page dans
// la coquille de l'application. Le vote et la validation passent
// par le serveur, jamais en local. Le scanner de marquage des
// espèces et l'impression HTML des badges ne sont pas
// reconstruits dans cette tranche.
import 'dart:async';
import 'dart:convert';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';

import '../api.dart';
import '../i18n.dart';
import '../magnetophone.dart';
import '../print_doc.dart';
import 'modeles_bible.dart';
import 'modeles_profil.dart';
import 'modeles_t14.dart';
import 'modeles_t18.dart';
import 'modeles_t9.dart';
import 'niveaux_ci.dart';
import 'compta_commun.dart';
import 'page_compta_admin.dart';
import 'page_compta_budgets.dart';
import 'page_compta_devises.dart';
import 'page_compta_etats.dart';
import 'page_compta_journal.dart';
import 'page_compta_nouvelle.dart';
import 'page_compta_rapports.dart';
import 'page_compta_tresorerie.dart';
import 'page_compta_validations.dart';
import 'page_scanner_presence.dart';
import 'palette.dart';
import 'service_compta.dart';
import 'service_t14.dart';
import 'service_t18.dart';
import 'texte_riche.dart';
import 'grille.dart';
import 'smart.dart' show RetourEcrit;

/// Boutons du lot Espace structure : action principale bleu nuit
/// à texte blanc, action secondaire or foncé à texte blanc.
/// Les états désactivés gardent leurs couleurs par défaut (la
/// résolution à null laisse la place au style par défaut) et les
/// styles explicites aux points d'appel (rouge, blanc sur fond
/// sombre) priment sur ce thème local.
Theme _themeBoutonsLot(BuildContext context, Widget enfant) {
  WidgetStateProperty<Color?> couleur(Color couleur) =>
      WidgetStateProperty.resolveWith(
        (etats) => etats.contains(WidgetState.disabled) ? null : couleur,
      );
  return Theme(
    data: Theme.of(context).copyWith(
      filledButtonTheme: FilledButtonThemeData(
        style: ButtonStyle(
          backgroundColor: couleur(PaletteNouvelle.bleuNuit),
          foregroundColor: couleur(Colors.white),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(PaletteNouvelle.orFonce),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: ButtonStyle(
          foregroundColor: couleur(PaletteNouvelle.orFonce),
          side: WidgetStateProperty.resolveWith(
            (etats) => etats.contains(WidgetState.disabled)
                ? null
                : const BorderSide(color: PaletteNouvelle.orFonce),
          ),
        ),
      ),
    ),
    child: enfant,
  );
}

/// Onglets en pilules du lot Espace structure, maquette :
/// conteneur blanc à bordure, rayon 16, padding 5 ; onglet
/// rayon 999, padding 9x6 ; actif fond or #B47B17 à texte
/// blanc, maquette 1er déc. 2026. La Comptabilité passe
/// l'or en bleu nuit, 6 déc. 2026, avec un indicateur
/// rectangulaire rayon 12, vrai contrôle segmenté, les
/// libellés entiers sans troncature.
Widget _ongletsPilule({
  required BuildContext context,
  required List<Tab> onglets,
  TabController? controleur,
  Color? couleurActive,
  double rayonIndicateur = 999,
}) {
  return Container(
    decoration: BoxDecoration(
      color: CouleursTheme.carte(context),
      border: Border.all(color: CouleursTheme.ligne(context)),
      borderRadius: BorderRadius.circular(16),
    ),
    padding: const EdgeInsets.all(5),
    child: TabBar(
      controller: controleur,
      dividerColor: Colors.transparent,
      indicator: BoxDecoration(
        color: couleurActive ?? CouleursTheme.orIcone(context),
        borderRadius: BorderRadius.circular(rayonIndicateur),
      ),
      indicatorSize: TabBarIndicatorSize.tab,
      // Lot 4, diagnostic 10 déc. 2026 : blanc sur or, 2,24
      // pour 1. Texte bleu nuit sur or, 8,10 pour 1 en sombre
      // et 5,00 pour 1 en clair. Un appelant avec un fond
      // actif bleu nuit garde le texte blanc, 18,16 pour 1.
      labelColor: Colors.white,
      unselectedLabelColor: CouleursTheme.doux(context),
      labelStyle: const TextStyle(
        fontSize: 12.5,
        fontWeight: FontWeight.w600,
      ),
      unselectedLabelStyle: const TextStyle(
        fontSize: 12.5,
        fontWeight: FontWeight.w600,
      ),
      labelPadding: const EdgeInsets.symmetric(horizontal: 9, vertical: 6),
      tabs: onglets,
    ),
  );
}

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

/// Feuille de confirmation de suppression, maquette 1er déc.
/// 2026 : titre avec point d'interrogation, nom de l'élément,
/// Annuler et Supprimer danger. Remplace le dialogue pour les
/// suppressions de brouillons et d'actualités.
Future<bool> _feuilleSuppression(
  BuildContext context, {
  required String titre,
  required String nom,
}) async {
  final ok = await showModalBottomSheet<bool>(
    context: context,
    builder: (context) => SafeArea(
      child: Padding(
        padding: EdgeInsets.fromLTRB(
          20,
          8,
          20,
          16 + MediaQuery.paddingOf(context).bottom,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              tr(titre),
              style: const TextStyle(fontWeight: FontWeight.w800),
              textAlign: TextAlign.center,
            ),
            if (nom.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(
                nom,
                style: const TextStyle(fontWeight: FontWeight.w600),
                textAlign: TextAlign.center,
              ),
            ],
            const SizedBox(height: 14),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => Navigator.of(context).pop(false),
                    child: Text(tr('Annuler')),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: FilledButton(
                    style: FilledButton.styleFrom(
                      backgroundColor: const Color(0xFFDC2626),
                      foregroundColor: Colors.white,
                    ),
                    onPressed: () => Navigator.of(context).pop(true),
                    child: Text(tr('Supprimer')),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    ),
  );
  return ok == true;
}

/// Libellé de format d'une actualité, maquette 1er déc. 2026 :
/// « Événement » quand elle porte une date d'événement,
/// sinon « Actualité texte ». Partagé par la carte brouillon
/// et la liste des actualités.
String _formatActualite(ActualiteAdmin a) =>
    a.dateEvenement != null ? tr('Événement') : tr('Actualité texte');

/// Nom d'établissement d'une actualité, maquette 1er déc.
/// 2026 : le nom résolu côté client, « Structure » sans choix.
String _nomEtablissementActualite(
  ServiceT18 service,
  String? etablissementId,
) {
  if (etablissementId == null) return tr('Structure');
  for (final e in service.etablissements) {
    if (e.id == etablissementId) return e.nom;
  }
  return tr('Structure');
}

/// Libellé d'audience d'une actualité, mêmes valeurs que le
/// studio Publier.
String _libelleAudience(String code) {
  final audiences = [
    ('tous', tr('Tous les membres')),
    ('responsables', tr('Responsables & Ouvriers')),
    ('jeunes', tr('Jeunes & Étudiants')),
    ('parents', tr('Parents')),
  ];
  for (final a in audiences) {
    if (a.$1 == code) return a.$2;
  }
  return tr('Tous les membres');
}

/// Page admin dans la coquille : barre de titre, fond papier.
/// En-tête maquette : badge CP, titre, bouton Assistant,
/// retour en cercle borduré. La pilule Admin/Membre a été
/// retirée le 8 déc. 2026, décision d'Axel : elle encombrait
/// l'en-tête de presque tous les écrans de l'Espace
/// structure, le rôle reste lu par api.role quand un écran
/// en a besoin.
class PageAdmin extends StatelessWidget {
  const PageAdmin({required this.titre, required this.enfant, this.bas});
  final String titre;
  final Widget enfant;

  /// Barre sous l'en-tête, onglets en pilules de la maquette.
  final PreferredSizeWidget? bas;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: PaletteNouvelle.papier,
      // Correction de suivi, 27 nov. 2026 : le thème met le
      // titre en blanc, foregroundColor ne le change pas, il
      // faut un style explicite bleu nuit sur le titre.
      appBar: AppBar(
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Row(
          children: [
            Container(
              width: 36,
              height: 36,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                shape: BoxShape.circle,
                border: Border.all(
                  color: const Color(0xB3D4A11E),
                  width: 1.5,
                ),
              ),
              child: const Text(
                'CP',
                style: TextStyle(
                  fontFamily: 'Cinzel',
                  fontSize: 12.5,
                  fontWeight: FontWeight.w700,
                  color: Color(0xFFE5C158),
                ),
              ),
            ),
            const SizedBox(width: 8),
            Flexible(
              child: Text(
                tr(titre),
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(
                  fontSize: 15.7,
                  fontWeight: FontWeight.w800,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
            ),
          ],
        ),
        backgroundColor: Colors.white,
        foregroundColor: PaletteNouvelle.bleuNuit,
        bottom: bas,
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
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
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
  const _TitreBloc(this.texte, {this.gris = false});
  final String texte;

  /// Titres gris sur les écrans denses (Comptabilité), bleu nuit
  /// ailleurs (Camp, Attestations, Exports, Nominations).
  final bool gris;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 20, bottom: 8),
      child: Text(
        texte,
        style: TextStyle(
          fontFamily: 'Cinzel',
          fontSize: 17,
          fontWeight: FontWeight.w700,
          color: gris ? CouleursTheme.doux(context) : PaletteNouvelle.bleuNuit,
        ),
      ),
    );
  }
}

/// Titre de section de la maquette, écrans 7 et 8 : capitales,
/// 12,8 px, graisse 800, souligné or 26 px. Or #B47B17 pour le
/// Journal d'audit, gris #475569 pour Documents.
class _TitreSectionMaquette extends StatelessWidget {
  const _TitreSectionMaquette(this.texte, {this.or = false});
  final String texte;
  final bool or;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(2, 2, 2, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(texte).toUpperCase(),
            style: TextStyle(
              // Lot 4, diagnostic 10 déc. 2026 : or icône
              // #B47B17 sur papier, 3,36 pour 1. Or du thème,
              // foncé en clair, 4,68 pour 1, vif en sombre.
              color:
                  or ? CouleursTheme.orTexte(context) : const Color(0xFF475569),
              fontSize: 12.8,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.9,
            ),
          ),
          const SizedBox(height: 6),
          Container(
            width: 26,
            height: 3,
            decoration: BoxDecoration(
              color: CouleursTheme.orIcone(context),
              borderRadius: BorderRadius.circular(2),
            ),
          ),
        ],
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
        title: Text(tr('Choisir un membre')),
        content: SizedBox(
          width: double.maxFinite,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: recherche,
                autofocus: true,
                decoration: InputDecoration(
                  labelText: tr('Matricule ou nom'),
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
            child: Text(tr('Annuler')),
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
        title: Text(tr('Choisir une personne')),
        content: SizedBox(
          width: double.maxFinite,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: recherche,
                autofocus: true,
                decoration: InputDecoration(
                  labelText: tr('Nom ou matricule'),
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
                          [p.fonction, tr('Hors système')]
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
            child: Text(tr('Annuler')),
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
            child: Text(tr('Nouvelle personne')),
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
        title: Text(tr('Nouvelle personne hors système')),
        content: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: nom,
                autofocus: true,
                decoration: InputDecoration(
                  labelText: tr('Nom complet'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: fonction,
                decoration: InputDecoration(
                  labelText: tr('Fonction (facultatif)'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              TextField(
                controller: contact,
                keyboardType: TextInputType.phone,
                decoration: InputDecoration(
                  labelText: tr('Contact (facultatif)'),
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String?>(
                value: etablissementId,
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: tr('Établissement (facultatif)'),
                  border: const OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: null,
                    child: Text(tr('Structure')),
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
                  decoration: InputDecoration(
                    labelText: tr('Rôle'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                      value: 'admin_etablissement',
                      child: Text(tr('Administrateur d’établissement')),
                    ),
                    DropdownMenuItem(
                      value: 'admin_general',
                      child: Text(tr('Administrateur général')),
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
            child: Text(tr('Annuler')),
          ),
          FilledButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(tr('Créer')),
          ),
        ],
      ),
    ),
  );
  if (ok != true) return null;
  if (nom.text.trim().isEmpty) {
    _message(context, tr('Le nom est obligatoire.'));
    return null;
  }
  if (avecRole && role == 'admin_etablissement' && etablissementId == null) {
    _message(context, tr('Choisissez un établissement.'));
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
    _message(context, tr('Création impossible.'));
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
  Map<String, dynamic>? _objectif;
  List<PaiementAdmin> _refuses = [];
  final _serviceCompta = ServiceComptaReel();
  late final _controleurOnglets = TabController(length: 3, vsync: this);

  /// Validations en attente du module complet, null tant que
  /// la lecture n'a pas abouti : le serveur renvoie
  /// en_attente et validee_1, la page compte les deux.
  int? _validationsEnAttente;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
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
    await widget.service.chargerPaiementsTous();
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
    try {
      final transactions = await _serviceCompta.transactions();
      _validationsEnAttente = transactions
          .where((t) => t.statut == 'en_attente' || t.statut == 'validee_1')
          .length;
    } catch (_) {
      _validationsEnAttente = null;
    }
    if (mounted) setState(() => _charge = true);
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
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(tr('Objectif de don')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: libelle,
                  decoration: InputDecoration(
                    labelText: tr('Libellé'),
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: cible,
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: tr('Objectif en FCFA'),
                    border: const OutlineInputBorder(),
                  ),
                ),
              ],
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: Text(tr('Enregistrer')),
              ),
            ],
          )),
    );
    if (ok != true || !mounted) return;
    final montant = int.tryParse(cible.text.trim());
    if (libelle.text.trim().isEmpty || montant == null || montant <= 0) {
      _message(context, tr('Indiquez un libellé et un objectif en FCFA.'));
      return;
    }
    try {
      final id = (_objectif?['id'] ?? '').toString();
      if (id.isEmpty) {
        await api.creerObjectifDon(libelle.text.trim(), montant);
      } else {
        await api.modifierObjectifDon(id, libelle.text.trim(), montant);
      }
      _message(context, tr('Objectif enregistré.'));
      _charger();
    } on ApiException catch (e) {
      _message(context, e.message);
    }
  }

  /// Flux financier du mois en une carte, maquette 1er déc.
  /// 2026 : en-tête « Flux financier » et mois en cours à
  /// droite, 3 colonnes Entrées, Dépenses, Solde, montants
  /// en « F », Entrées vert #0f766e, Dépenses rouge #b91c1c.
  /// La section « Par établissement » est gardée sous la
  /// carte, fonction réelle que l'audit ne signale pas.
  Widget _carteFluxFinancier(ComptabiliteAdmin? compta) {
    if (compta == null) return const SizedBox.shrink();
    final totaux = compta.totaux;
    final entrees = (totaux['entrees'] as num?)?.toInt() ?? 0;
    final depenses = (totaux['depenses'] as num?)?.toInt() ?? 0;
    final solde = (totaux['solde'] as num?)?.toInt() ?? 0;
    final parEtab = <String, (int, int)>{};
    for (final ligne in compta.lignes) {
      final nom = (ligne['etablissement'] ?? '').toString().trim();
      final cle = nom.isEmpty ? 'Structure' : nom;
      final montant = (ligne['montant_fcfa'] as num?)?.toInt() ?? 0;
      final (e, d) = parEtab[cle] ?? (0, 0);
      parEtab[cle] =
          ligne['categorie'] == 'depense' ? (e, d + montant) : (e + montant, d);
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        ComptaCarte(
          enfant: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Text(
                    tr('Flux financier'),
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const Spacer(),
                  Text(
                    _moisEnCours(),
                    style: TextStyle(
                      fontSize: 12.5,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  _colonneFlux(
                    tr('Entrées'),
                    formaterMontantF(entrees),
                    const Color(0xFF0F766E),
                  ),
                  const SizedBox(width: 8),
                  _colonneFlux(
                    tr('Dépenses'),
                    formaterMontantF(depenses),
                    const Color(0xFFB91C1C),
                  ),
                  const SizedBox(width: 8),
                  _colonneFlux(
                    tr('Solde'),
                    formaterMontantF(solde),
                    CouleursTheme.encre(context),
                  ),
                ],
              ),
            ],
          ),
        ),
        if (parEtab.length > 1) ...[
          _TitreBloc(tr('Par établissement'), gris: true),
          for (final entree in parEtab.entries)
            _Ligne(
              titre: entree.key,
              sousTitre:
                  '${tr('Entrées')} ${formaterFcfa(entree.value.$1)} · ${tr('Dépenses')} ${formaterFcfa(entree.value.$2)}',
            ),
        ],
      ],
    );
  }

  /// Une colonne du flux financier : libellé gris 13,1 px,
  /// valeur 16 px w800.
  Widget _colonneFlux(String libelle, String valeur, Color couleur) {
    return Expanded(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            libelle,
            style: TextStyle(
              fontSize: 13.1,
              color: CouleursTheme.doux(context),
            ),
          ),
          Text(
            valeur,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: couleur,
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final compta = service.comptabilite;
    final totaux = service.totauxPaiements;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Comptabilité'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(14, 12, 14, 0),
                    child: Row(
                      children: [
                        _CarteSynthese(
                          libelle: tr('Confirmé'),
                          valeur: formaterMontantF(
                            (totaux['total_confirme'] as num?)?.toInt() ?? 0,
                          ),
                          pastille: tr('Voir'),
                          onTap: () => _ouvrirHistorique('confirme'),
                        ),
                        const SizedBox(width: 9),
                        _CarteSynthese(
                          libelle: tr('À valider'),
                          valeur: '${service.paiementsEnAttente.length}',
                          pastille: tr('Ouvrir file'),
                          onTap: _ouvrirFileValidation,
                        ),
                        const SizedBox(width: 9),
                        _CarteSynthese(
                          libelle: tr('Refusés 72h'),
                          valeur: '${_refuses.length}',
                          pastille: tr('Gérer'),
                          onTap: () => _ouvrirHistorique('refuse'),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  // 6 déc. 2026 : zone QR et objectif compacte,
                  // une seule carte aérée, plus de carte
                  // séparée « Aucun objectif de don. ». Le QR
                  // ne prend plus toute la largeur, il partage
                  // la rangée avec Créer un objectif de don,
                  // ou Modifier quand l'objectif existe.
                  Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 14),
                    child: _zoneQrObjectif(),
                  ),
                  Padding(
                    padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
                    child: _ongletsPilule(
                      context: context,
                      controleur: _controleurOnglets,
                      // 6 déc. 2026 : l'or devient bleu nuit
                      // sur cette page, indicateur segmenté
                      // rayon 12, libellés courts entiers.
                      couleurActive: PaletteNouvelle.bleuNuit,
                      rayonIndicateur: 12,
                      onglets: [
                        Tab(text: tr('Encaissements')),
                        Tab(text: tr('Trésorerie')),
                        Tab(text: tr('États')),
                      ],
                    ),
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
      ),
    );
  }

  /// Une carte de synthèse ouvre l'historique filtré, ou la
  /// file de validation pour « À valider ».
  void _ouvrirHistorique(String? statut) {
    _aller(
      context,
      PageHistoriqueCompta(service: widget.service, filtreInitial: statut),
    );
  }

  void _ouvrirFileValidation() {
    _aller(context, PageFileValidation(service: widget.service));
  }

  void _aller(BuildContext context, Widget page) {
    Navigator.of(context).push(MaterialPageRoute(builder: (_) => page));
  }

  /// Zone QR et objectif de don, 6 déc. 2026 : une seule
  /// carte aérée. Sans objectif, le QR partage la rangée
  /// avec Créer un objectif de don ; avec un objectif, la
  /// rangée porte Modifier et le résumé s'affiche dessous,
  /// jauge bleu nuit, sans carte séparée. Le libellé du QR
  /// est raccourci, « Scanner un QR », pour tenir à côté
  /// de l'objectif sans troncature.
  Widget _zoneQrObjectif() {
    final actif = _objectif != null && _objectif?['actif'] == true;
    final collecte = (_objectif?['collecte_fcfa'] as num?)?.toInt() ?? 0;
    final cible = (_objectif?['cible_fcfa'] as num?)?.toInt() ?? 0;
    final pourcentage =
        (((_objectif?['pourcentage'] as num?)?.toDouble() ?? 0) / 100)
            .clamp(0.0, 1.0)
            .toDouble();
    final styleBouton = FilledButton.styleFrom(
      backgroundColor: PaletteNouvelle.bleuNuit,
      foregroundColor: Colors.white,
      padding: EdgeInsets.symmetric(horizontal: 10, vertical: 10),
    );
    return ComptaCarte(
      enfant: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          IntrinsicHeight(
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Expanded(
                  child: FilledButton.icon(
                    onPressed: () => Navigator.of(context).push(
                      MaterialPageRoute(
                        builder: (_) =>
                            PageScannerPresence(service: widget.service),
                      ),
                    ),
                    style: styleBouton,
                    icon: const Icon(Icons.qr_code_scanner_outlined),
                    label: Text(tr('Scanner un QR')),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: FilledButton(
                    onPressed: _modifierObjectif,
                    style: styleBouton,
                    child: Text(
                      actif ? tr('Modifier') : tr('Créer un objectif de don'),
                      textAlign: TextAlign.center,
                    ),
                  ),
                ),
              ],
            ),
          ),
          if (actif) ...[
            const SizedBox(height: 10),
            Text(
              '${tr('Objectif de don')} · ${(_objectif?['libelle'] ?? '').toString()}',
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w700,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              '${formaterFcfa(collecte)} ${tr('sur')} ${formaterFcfa(cible)}',
              style: TextStyle(
                fontSize: 13.5,
                color: CouleursTheme.doux(context),
              ),
            ),
            const SizedBox(height: 8),
            LinearProgressIndicator(
              value: pourcentage,
              backgroundColor: CouleursTheme.ligne(context),
              color: PaletteNouvelle.bleuNuit,
              minHeight: 8,
              borderRadius: BorderRadius.circular(99),
            ),
          ],
        ],
      ),
    );
  }

  /// Encaissements, maquette 1er déc. 2026, corrigée
  /// 6 déc. 2026 : carte Flux financier, ligne Historique
  /// complet. L'objectif de don vit dans la zone QR, plus
  /// dans cet onglet. Les refusés 72h, la file À valider, la
  /// recherche, les filtres et l'export CSV vivent dans les
  /// écrans Historique et File de validation, ouverts par
  /// les cartes de synthèse et la ligne Historique.
  Widget _ongletEncaissements(
    ServiceT18 service,
    ComptabiliteAdmin? compta,
  ) {
    return RefreshIndicator(
      onRefresh: _charger,
      child: ListView(
        padding: EdgeInsets.fromLTRB(
          16,
          16,
          16,
          28 + MediaQuery.paddingOf(context).bottom,
        ),
        children: [
          _carteFluxFinancier(compta),
          const SizedBox(height: 12),
          _CarteLignesCompta(
            enfants: [
              _LigneCompta(
                pastille: Icon(
                  Icons.history_outlined,
                  size: 18,
                  color: CouleursTheme.orIcone(context),
                ),
                titre:
                    '${tr('Historique complet & Export CSV')} (${service.paiementsTous.length})',
                sousTitre: tr('Ouvrir la recherche, filtres et reçus'),
                trailing: const _ChevronMaquette(),
                onTap: () => _ouvrirHistorique(null),
              ),
            ],
          ),
        ],
      ),
    );
  }

  /// Opérations, maquette 1er déc. 2026 : une carte, 5
  /// lignes. Transactions et Départements n'ont pas de ligne
  /// dans la maquette, ils ne sont plus atteignables depuis
  /// la Comptabilité. La pastille de Validations compte les
  /// transactions en attente des deux étapes, null tant que
  /// la lecture n'a pas abouti.
  Widget _ongletOperations() {
    final service = _serviceCompta;
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        28 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        _CarteLignesCompta(
          enfants: [
            _LigneCompta(
              pastille: const _GlyphePastille('+'),
              titre: tr('Nouvelle opération'),
              sousTitre: tr('Enregistrer une recette ou une dépense'),
              trailing: const _ChevronMaquette(),
              onTap: () =>
                  _aller(context, PageComptaNouvelle(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.check_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Validations en attente'),
              sousTitre: tr('Double contrôle des encaissements et dépenses'),
              trailing: _validationsEnAttente == null
                  ? null
                  : _PastilleAmbre('$_validationsEnAttente'),
              onTap: () =>
                  _aller(context, PageComptaValidations(service: service)),
            ),
            _LigneCompta(
              pastille: const _GlyphePastille('F'),
              titre: tr('Trésorerie & Comptes'),
              sousTitre: tr('Caisse espèces, Mobile Money & Banque'),
              trailing: const _ChevronMaquette(),
              onTap: () =>
                  _aller(context, PageComptaTresorerie(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.description_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Budgets & Départements'),
              sousTitre: tr('Prévu, engagé, payé et solde analytique'),
              trailing: const _ChevronMaquette(),
              onTap: () => _aller(context, PageComptaBudgets(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.swap_horiz,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Multi-devises'),
              sousTitre: tr('Devise principale FCFA (XOF)'),
              trailing: const _ChevronMaquette(),
              onTap: () => _aller(context, PageComptaDevises(service: service)),
            ),
          ],
        ),
      ],
    );
  }

  /// États, maquette 1er déc. 2026 : une carte, 4 lignes.
  /// Le Tableau de bord du module complet n'a pas de ligne
  /// dans la maquette, il n'est plus atteignable depuis la
  /// Comptabilité.
  Widget _ongletEtats() {
    final service = _serviceCompta;
    return ListView(
      padding: EdgeInsets.fromLTRB(
        16,
        16,
        16,
        28 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        _CarteLignesCompta(
          enfants: [
            _LigneCompta(
              pastille: Icon(
                Icons.list_alt_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Journal comptable'),
              sousTitre: tr('Écritures en partie double & grand livre'),
              trailing: const _ChevronMaquette(),
              onTap: () => _aller(context, PageComptaJournal(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.balance_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Bilan et résultats'),
              sousTitre: tr('Synthèse financière OBNL et flux nets'),
              trailing: const _ChevronMaquette(),
              onTap: () => _aller(context, PageComptaEtats(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.file_download_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Rapports & Export CSV'),
              sousTitre: tr('Télécharger le relevé comptable complet'),
              trailing: const _ChevronMaquette(),
              onTap: () =>
                  _aller(context, PageComptaRapports(service: service)),
            ),
            _LigneCompta(
              pastille: Icon(
                Icons.shield_outlined,
                size: 18,
                color: CouleursTheme.orIcone(context),
              ),
              titre: tr('Rôles & Audit'),
              sousTitre: tr('Traçabilité des validations et clôtures'),
              trailing: const _ChevronMaquette(),
              onTap: () => _aller(context, PageComptaAdmin(service: service)),
            ),
          ],
        ),
      ],
    );
  }
}

/// Carte de synthèse de la Comptabilité unifiée, maquette :
/// libellé puis valeur JetBrains Mono 16,8 px w800 encre,
/// pastille d'action sous la valeur, rayon 16, bordure
/// #E5E9F0, ombre. Le tap ouvre l'historique ou la file.
class _CarteSynthese extends StatelessWidget {
  const _CarteSynthese({
    required this.libelle,
    required this.valeur,
    required this.onTap,
    this.pastille,
  });
  final String libelle;
  final String valeur;
  final VoidCallback onTap;

  /// Pastille d'action sous la valeur, maquette 1er déc. 2026,
  /// corrigée 6 déc. 2026 : texte bleu nuit #084FAE sur
  /// pastille gris bleu #EEF2F9, l'or devient bleu nuit sur
  /// cette page, même action que la carte, le statut reste
  /// dans le libellé et le chiffre.
  final String? pastille;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Card(
        elevation: 0,
        color: Colors.white,
        margin: EdgeInsets.zero,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: CouleursTheme.ligne(context)),
        ),
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(16),
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr(libelle),
                  style: TextStyle(
                    fontSize: 13.1,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                Text(
                  valeur,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(
                    fontFamily: 'JetBrains Mono',
                    fontSize: 16.8,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                if (pastille != null) ...[
                  const SizedBox(height: 7),
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
                    decoration: BoxDecoration(
                      color: const Color(0xFFEEF2F9),
                      borderRadius: BorderRadius.circular(7),
                    ),
                    child: Text(
                      tr(pastille!),
                      style: const TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w800,
                        color: PaletteNouvelle.bleuNuit,
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Mois en cours en français, maquette : « Novembre 2026 »
/// pour le mois de novembre, le mois courant sinon. Les noms
/// de mois passent par tr(), traduits dans _en.
String _moisEnCours() {
  const mois = [
    'janvier',
    'février',
    'mars',
    'avril',
    'mai',
    'juin',
    'juillet',
    'août',
    'septembre',
    'octobre',
    'novembre',
    'décembre',
  ];
  final d = DateTime.now();
  return '${tr(mois[d.month - 1])} ${d.year}';
}

/// Chevron d'une ligne de la maquette, 20 px, argent #8FA3BC.
class _ChevronMaquette extends StatelessWidget {
  const _ChevronMaquette();

  @override
  Widget build(BuildContext context) {
    return const Icon(
      Icons.chevron_right,
      size: 20,
      color: Color(0xFF8FA3BC),
    );
  }
}

/// Glyphe texte d'une pastille de la maquette, « + », « F ».
class _GlyphePastille extends StatelessWidget {
  const _GlyphePastille(this.glyphe);
  final String glyphe;

  @override
  Widget build(BuildContext context) {
    return Text(
      glyphe,
      style: TextStyle(
        fontSize: 18,
        fontWeight: FontWeight.w700,
        color: CouleursTheme.orIcone(context),
      ),
    );
  }
}

/// Pastille ambre de comptage de la maquette, fond #fef3c7,
/// texte #b45309.
class _PastilleAmbre extends StatelessWidget {
  const _PastilleAmbre(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 3),
      decoration: BoxDecoration(
        color: const Color(0xFFFEF3C7),
        borderRadius: BorderRadius.circular(7),
      ),
      child: Text(
        texte,
        style: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w800,
          color: Color(0xFFB45309),
        ),
      ),
    );
  }
}

/// Ligne de la maquette : pastille 36 px rayon 10 bordurée,
/// icône ou glyphe 18 px or #B47B17, titre 14,7 px w700,
/// sous-titre 12,5 px #64748B, chevron ou pastille à droite,
/// padding 11/14, hauteur minimale 54 px.
class _LigneCompta extends StatelessWidget {
  const _LigneCompta({
    required this.pastille,
    required this.titre,
    this.sousTitre,
    this.trailing,
    this.onTap,
    this.titreWidget,
  });
  final Widget pastille;
  final String titre;
  final String? sousTitre;
  final Widget? trailing;
  final VoidCallback? onTap;

  /// Titre riche (titre + pastille ou plage sur la même ligne),
  /// écrans 7 et 8 : remplace le texte simple quand il est fourni.
  final Widget? titreWidget;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 11),
          child: Row(
            children: [
              Container(
                width: 36,
                height: 36,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  color: const Color(0xFFEEF2F9),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: CouleursTheme.ligne(context)),
                ),
                child: pastille,
              ),
              const SizedBox(width: 11),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    titreWidget ??
                        Text(
                          titre,
                          style: const TextStyle(
                            fontSize: 14.7,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                    if (sousTitre != null)
                      Text(
                        sousTitre!,
                        style: TextStyle(
                          fontSize: 12.5,
                          color: CouleursTheme.doux(context),
                        ),
                      ),
                  ],
                ),
              ),
              if (trailing != null) ...[
                const SizedBox(width: 11),
                trailing!,
              ],
            ],
          ),
        ),
      ),
    );
  }
}

/// Carte de lignes de la maquette, rayon 16, bordure
/// #E5E9F0, ombre, séparateur pleine largeur entre lignes.
class _CarteLignesCompta extends StatelessWidget {
  const _CarteLignesCompta({required this.enfants});
  final List<Widget> enfants;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: Colors.white,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var i = 0; i < enfants.length; i++) ...[
            if (i > 0) Divider(height: 1, color: CouleursTheme.ligne(context)),
            enfants[i],
          ],
        ],
      ),
    );
  }
}

/// État vide dans une carte bordurée, maquette : texte gris
/// 14,7 px, padding 16/14.
class _CarteVide extends StatelessWidget {
  const _CarteVide(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: Colors.white,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 16),
        child: Text(
          texte,
          style: TextStyle(fontSize: 14.7, color: CouleursTheme.doux(context)),
        ),
      ),
    );
  }
}

/// Historique complet des paiements, ouvert depuis la carte
/// Historique de la Comptabilité ou les cartes Confirmé et
/// Refusés 72h. Recherche, puces de filtre, liste, bouton
/// Réintégrer sur les lignes refusées et export CSV :
/// tout vivait dans l'onglet Encaissements, maquette
/// 1er déc. 2026.
class PageHistoriqueCompta extends StatefulWidget {
  const PageHistoriqueCompta({
    super.key,
    required this.service,
    this.filtreInitial,
  });
  final ServiceT18 service;
  final String? filtreInitial;

  @override
  State<PageHistoriqueCompta> createState() => _PageHistoriqueComptaState();
}

class _PageHistoriqueComptaState extends State<PageHistoriqueCompta> {
  String? _filtreStatut;
  final _recherche = TextEditingController();
  var _filtreRecherche = '';

  @override
  void initState() {
    super.initState();
    _filtreStatut = widget.filtreInitial;
    _charger();
  }

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerPaiementsTous(statut: _filtreStatut);
    if (mounted) setState(() {});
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

  /// Export CSV de la comptabilité, 9 points, point 6.
  Future<void> _exporterCsv() async {
    await downloadBytesFile(
      'comptabilite.csv',
      utf8.encode(widget.service.exporterPaiementsCsv()),
      'text/csv',
    );
    if (mounted) _message(context, tr('Export fait.'));
  }

  /// Réintégration d'un paiement refusé, lot scanner 29 nov.
  /// 2026 : il revient en attente, à valider ensuite.
  Future<void> _reintegrer(PaiementAdmin p) async {
    final ok = await widget.service.reintegrerPaiement(p.id);
    if (!mounted) return;
    _message(
      context,
      ok
          ? tr('Paiement réintégré, à valider.')
          : tr('Réintégration impossible.'),
    );
    if (ok) _charger();
  }

  @override
  Widget build(BuildContext context) {
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Historique complet & Export CSV'),
        enfant: ListView(
          padding: EdgeInsets.fromLTRB(
            16,
            16,
            16,
            28 + MediaQuery.paddingOf(context).bottom,
          ),
          children: [
            TextField(
              controller: _recherche,
              decoration: InputDecoration(
                hintText: tr('Rechercher une transaction…'),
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
                    label: Text(tr(libelle)),
                    selected: _filtreStatut == valeur,
                    onSelected: (_) {
                      _filtreStatut = valeur;
                      _charger();
                    },
                  ),
              ],
            ),
            const SizedBox(height: 12),
            if (_historiqueVisible.isEmpty)
              _CarteVide(tr('Aucun paiement dans cet état.'))
            else
              for (final p in _historiqueVisible)
                _Ligne(
                  titre: '${tr(p.libelle)} · ${formaterFcfa(p.montantFcfa)}',
                  sousTitre: [
                    tr(p.libelleStatut),
                    if (p.nomMembre.isNotEmpty) p.nomMembre,
                    if (p.reference.isNotEmpty) p.reference,
                    if (p.creeLe != null) afficherDate(p.creeLe!),
                  ].join(' · '),
                  trailing: p.statut == 'refuse'
                      ? OutlinedButton(
                          onPressed: () => _reintegrer(p),
                          child: Text(tr('Réintégrer')),
                        )
                      : null,
                ),
            const SizedBox(height: 16),
            OutlinedButton.icon(
              onPressed: _exporterCsv,
              icon: const Icon(Icons.file_download_outlined),
              label: Text(tr('Exporter la comptabilité (CSV)')),
            ),
          ],
        ),
      ),
    );
  }
}

/// File des paiements en attente, ouverte par la carte
/// À valider de la Comptabilité. Tout valider, Valider,
/// Refuser vivaient dans l'onglet Encaissements, maquette
/// 1er déc. 2026. La file de validation des dépenses en
/// double validation reste dans PageComptaValidations,
/// ouverte par « Validations en attente » des Opérations.
/// Modèle Apple : les demandes de carte physique actives
/// sont validées ici, En attente puis Prête, puis Retirée
/// au siège. La carte numérique ne passe jamais par ici.
class PageFileValidation extends StatefulWidget {
  const PageFileValidation({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageFileValidation> createState() => _PageFileValidationState();
}

class _PageFileValidationState extends State<PageFileValidation> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await Future.wait([
      widget.service.chargerPaiementsEnAttente(),
      widget.service.chargerDemandesCartePhysique(),
    ]);
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _changerCartePhysique(
    DemandeCartePhysique demande,
    StatutCartePhysique statut, {
    bool reglementSiege = false,
  }) async {
    final ok = await widget.service.changerStatutCartePhysique(
      demande.id,
      statut,
      reglementSiege: reglementSiege,
    );
    if (!mounted) return;
    _message(
      context,
      ok
          ? statut == StatutCartePhysique.prete
              ? tr('Carte physique prête.')
              : tr('Carte physique retirée.')
          : tr('Validation impossible.'),
    );
    if (ok) _charger();
  }

  Widget _actionCartePhysique(DemandeCartePhysique demande) {
    if (demande.statut == StatutCartePhysique.prete) {
      return FilledButton(
        onPressed: () => _changerCartePhysique(
          demande,
          StatutCartePhysique.retiree,
        ),
        child: Text(tr('Marquer retirée')),
      );
    }
    if (demande.paiementConfirme) {
      return FilledButton(
        onPressed: () => _changerCartePhysique(
          demande,
          StatutCartePhysique.prete,
        ),
        child: Text(tr('Marquer prête')),
      );
    }
    if (demande.paiementEnAttente) {
      return Text(tr('Paiement à valider'));
    }
    if (!paiementCartePhysiqueVisible()) {
      return Text(tr('Règlement à valider au siège'));
    }
    return FilledButton(
      onPressed: () => _changerCartePhysique(
        demande,
        StatutCartePhysique.prete,
        reglementSiege: true,
      ),
      child: Text(tr('Valider au siège • 1 000 FCFA')),
    );
  }

  Future<void> _valider(PaiementAdmin p) async {
    final reference = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(tr('Valider ce paiement')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${tr(p.libelle)} · ${formaterFcfa(p.montantFcfa)}'
                  '${p.nomMembre.isNotEmpty ? ' · ${p.nomMembre}' : ''}',
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: reference,
                  decoration: InputDecoration(
                    labelText: tr('Référence Wave (facultatif)'),
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  tr('La facture est émise par le serveur après validation.'),
                  style: const TextStyle(fontSize: 13, color: Colors.black54),
                ),
              ],
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: Text(tr('Valider')),
              ),
            ],
          )),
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
      valide ? tr('Paiement validé.') : tr('Validation impossible.'),
    );
    if (valide) _charger();
  }

  /// Refus d'un paiement en attente, avec motif, lot scanner
  /// 29 nov. 2026. La route existait, elle n'était branchée nulle part.
  Future<void> _refuser(PaiementAdmin p) async {
    final motif = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(tr('Refuser ce paiement')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${tr(p.libelle)} · ${formaterFcfa(p.montantFcfa)}'
                  '${p.nomMembre.isNotEmpty ? ' · ${p.nomMembre}' : ''}',
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: motif,
                  maxLines: 2,
                  decoration: InputDecoration(
                    labelText: tr('Motif (facultatif)'),
                    border: const OutlineInputBorder(),
                  ),
                ),
              ],
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: Text(tr('Refuser')),
              ),
            ],
          )),
    );
    if (ok != true) return;
    final refuse = await widget.service.refuserPaiement(
      p.id,
      motif: motif.text.trim().isEmpty ? null : motif.text.trim(),
    );
    if (!mounted) return;
    _message(
        context, refuse ? tr('Paiement refusé.') : tr('Refus impossible.'));
    if (refuse) _charger();
  }

  /// Tout valider, lot scanner 29 nov. 2026 : le serveur valide
  /// les paiements en attente un par un, chacun avec son audit.
  Future<void> _toutValider() async {
    final nombre = widget.service.paiementsEnAttente.length;
    if (nombre == 0) return;
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(tr('Tout valider')),
            content: Text(
                '${tr('Valider les')} $nombre ${tr('paiements en attente ?')}'),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(context).pop(false),
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: Text(tr('Tout valider')),
              ),
            ],
          )),
    );
    if (ok != true) return;
    final resultat = await widget.service.toutValiderPaiements();
    if (!mounted) return;
    if (resultat == null) {
      _message(context, tr('Validation impossible.'));
      return;
    }
    final valides = (resultat['valides'] as num?)?.toInt() ?? 0;
    final echecs = (resultat['echecs'] as List?)?.length ?? 0;
    _message(
      context,
      echecs > 0
          ? '$valides ${tr('paiements validés,')} $echecs ${tr('en échec.')}'
          : '$valides ${tr('paiements validés.')}',
    );
    _charger();
  }

  @override
  Widget build(BuildContext context) {
    final enAttente = widget.service.paiementsEnAttente;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('À valider'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : ListView(
                padding: EdgeInsets.fromLTRB(
                  16,
                  16,
                  16,
                  28 + MediaQuery.paddingOf(context).bottom,
                ),
                children: [
                  if (enAttente.isNotEmpty) ...[
                    Align(
                      alignment: Alignment.centerLeft,
                      child: FilledButton.icon(
                        onPressed: _toutValider,
                        icon: const Icon(Icons.check_circle_outlined),
                        label:
                            Text('${tr('Tout valider')} (${enAttente.length})'),
                      ),
                    ),
                    const SizedBox(height: 12),
                  ],
                  if (enAttente.isEmpty)
                    _CarteVide(tr('Aucun paiement en attente.'))
                  else
                    for (final p in enAttente)
                      _Ligne(
                        titre:
                            '${tr(p.libelle)} · ${formaterFcfa(p.montantFcfa)}',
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
                              child: Text(tr('Refuser')),
                            ),
                            const SizedBox(width: 4),
                            FilledButton(
                              onPressed: () => _valider(p),
                              child: Text(tr('Valider')),
                            ),
                          ],
                        ),
                      ),
                  const SizedBox(height: 20),
                  Text(
                    tr('Cartes physiques'),
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  const SizedBox(height: 8),
                  if (widget.service.demandesCartePhysique.isEmpty)
                    _CarteVide(tr('Aucune demande de carte physique.'))
                  else
                    for (final demande in widget.service.demandesCartePhysique)
                      _Ligne(
                        titre:
                            '${demande.nomMembre} · ${demande.statut == StatutCartePhysique.prete ? tr('Prête') : tr('En attente')}',
                        sousTitre: [
                          if (demande.matricule.isNotEmpty) demande.matricule,
                          if (demande.etablissement.isNotEmpty)
                            demande.etablissement,
                          tr('Retrait au siège'),
                        ].join(' · '),
                        trailing: _actionCartePhysique(demande),
                      ),
                ],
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
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Cotisations'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : RefreshIndicator(
                onRefresh: _charger,
                child: ListView(
                  padding: EdgeInsets.fromLTRB(
                      20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                  children: [
                    _TitreBloc(tr('Totaux'), gris: true),
                    _Ligne(
                      titre: tr('Confirmé'),
                      sousTitre: formaterFcfa(
                        (totaux['total_confirme'] as num?)?.toInt() ?? 0,
                      ),
                    ),
                    _Ligne(
                      titre: tr('En attente'),
                      sousTitre: formaterFcfa(
                        (totaux['total_en_attente'] as num?)?.toInt() ?? 0,
                      ),
                    ),
                    _TitreBloc(tr('Paiements'), gris: true),
                    if (service.paiementsCotisations.isEmpty)
                      _Vide(tr('Aucune cotisation.'))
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
        final largeur = (contraintes.maxWidth - 10) / 2;
        return Wrap(
          spacing: 10,
          runSpacing: 10,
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
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Lot 7, diagnostic 10 déc. 2026 : Mono 21,6 px
              // dans une demi-largeur de 111 px, sept chiffres
              // ou plus débordent à 320 px. La valeur se réduit
              // pour tenir, sans troncature.
              FittedBox(
                fit: BoxFit.scaleDown,
                alignment: Alignment.centerLeft,
                child: Text(
                  chiffre.valeur,
                  maxLines: 1,
                  style: TextStyle(
                    fontFamily: 'JetBrains Mono',
                    fontSize: 21.6,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
              const SizedBox(height: 3),
              Text(
                tr(chiffre.libelle),
                style: TextStyle(
                  fontSize: 13.1,
                  color: CouleursTheme.doux(context),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// 2. Publier une actualité, un seul outil, correction de
/// suivi 27 nov. 2026 : texte, audio ou vidéo selon le choix,
/// établissement, programmation. L'audio revient, il existait
/// dans la version précédente.
/// Pastille de format, maquette du 8 déc. 2026 : icône et
/// libellé court, active en bleu nuit avec texte blanc,
/// inactive en fond clair avec texte bleu nuit et bordure
/// du thème.
class _PastilleFormat extends StatelessWidget {
  const _PastilleFormat({
    required this.actif,
    required this.icone,
    required this.libelle,
    required this.onTap,
  });
  final bool actif;
  final IconData icone;
  final String libelle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: actif ? PaletteNouvelle.bleuNuit : CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        side: BorderSide(
          color: actif ? PaletteNouvelle.or : CouleursTheme.ligne(context),
          width: 1,
        ),
        borderRadius: BorderRadius.circular(12),
      ),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 10),
          child: Column(
            children: [
              Icon(
                icone,
                size: 20,
                color: actif ? Colors.white : PaletteNouvelle.bleuNuit,
              ),
              const SizedBox(height: 4),
              Text(
                tr(libelle),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: actif ? FontWeight.w700 : FontWeight.w600,
                  color: actif ? Colors.white : PaletteNouvelle.bleuNuit,
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class PagePublierActualite extends StatefulWidget {
  const PagePublierActualite(
      {super.key, required this.service, this.aModifier});
  final ServiceT18 service;

  /// Actualité à modifier, ou brouillon à reprendre : le
  /// formulaire est prérempli, le titre d'écran reste
  /// « Publier une actualité », le bouton devient
  /// « Enregistrer les modifications ». Null en création.
  final ActualiteAdmin? aModifier;

  @override
  State<PagePublierActualite> createState() => _PagePublierActualiteState();
}

class _PagePublierActualiteState extends State<PagePublierActualite>
    with SingleTickerProviderStateMixin {
  final _formulaire = GlobalKey<FormState>();
  late final _controleurOnglets = TabController(length: 2, vsync: this);
  final _titre = TextEditingController();
  final _texte = TextEditingController();
  final _lien = TextEditingController();
  final _lieu = TextEditingController();
  // Audio, studio 29 nov. 2026, maquette : orateur et durée.
  final _orateur = TextEditingController();
  final _duree = TextEditingController();
  // Tarif et affiche du camp, maquette 1er déc. 2026 : visibles
  // quand l'événement part au Camp. Le serveur ne les stocke
  // pas, ils vivent dans le formulaire et l'aperçu.
  final _tarif = TextEditingController();
  String? _afficheNom;
  // Destination, maquette 1er déc. 2026 : les options changent
  // selon le format, le libellé devient « Événement » pour un
  // événement. Le serveur ne la stocke pas, elle vit dans le
  // formulaire et l'aperçu.
  String _destination = 'Fil d’actualités';
  bool get _enModification => widget.aModifier != null;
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
    _chargerBrouillons();
    final aModifier = widget.aModifier;
    if (aModifier != null) _prefill(aModifier);
  }

  /// Brouillons, maquette 1er déc. 2026 : la liste des
  /// actualités est rechargée, l'onglet ne garde que les
  /// brouillons, avec son compteur.
  Future<void> _chargerBrouillons() async {
    await widget.service.chargerActualitesAdmin();
    if (mounted) setState(() {});
  }

  List<ActualiteAdmin> get _brouillons => [
        for (final a in widget.service.actualitesAdmin)
          if (a.brouillon) a,
      ];

  /// Préremplit tous les champs portés par le modèle, en
  /// modification comme en reprise de brouillon. Le format
  /// audio ou vidéo ne se retrouve pas dans le modèle, un
  /// événement se reconnaît à sa date.
  void _prefill(ActualiteAdmin a) {
    _titre.text = a.titre;
    _texte.text = a.texte;
    _categorie = _categories.contains(a.categorie) ? a.categorie : 'Actualité';
    _audience = _audiences.any((e) => e.$1 == a.audience) ? a.audience : 'tous';
    _epingle = a.epingle;
    _notifier = a.notifier;
    _etablissementId = a.etablissementId.isEmpty ? null : a.etablissementId;
    _programmeeLe = a.programmeeLe;
    _lieu.text = a.lieuEvenement ?? '';
    final date = a.dateEvenement;
    if (date != null) {
      _mode = 'evenement';
      _dateEvenement = DateTime(date.year, date.month, date.day);
      if (date.hour != 0 || date.minute != 0) {
        _heureEvenement = TimeOfDay(hour: date.hour, minute: date.minute);
      }
    } else {
      _mode = 'texte';
    }
    _destination = _destinationParDefaut(_mode);
  }

  /// Options de Destination par format, maquette 1er déc. 2026.
  static List<String> _optionsDestination(String mode) => switch (mode) {
        'audio' => const ['Annonce audio', 'Enseignement', 'Actualité'],
        'video' => const [
            'Fil d’actualités',
            'Accueil',
            'Camp',
            'Accueil et fil',
          ],
        'evenement' => const [
            'Camp',
            'Veillée',
            'Retraite',
            'Conférence',
            'Culte spécial',
          ],
        _ => const [
            'Fil d’actualités',
            'Accueil',
            'Accueil et fil',
            'Camp',
          ],
      };

  static String _destinationParDefaut(String mode) =>
      _optionsDestination(mode).first;

  /// Validation commune à la publication et à la modification.
  bool _valide() {
    if (_mode == 'evenement' && _dateEvenement == null) {
      _message(context, tr('Choisis la date de l’événement.'));
      return false;
    }
    return _formulaire.currentState!.validate();
  }

  /// Enregistrement des modifications, maquette 1er déc. 2026 :
  /// mise à jour en place, mêmes champs que la création, sauf
  /// l'établissement, que l'endpoint de mise à jour ne prend
  /// pas, et le tarif, l'affiche et la destination, que le
  /// serveur ne stocke pas.
  Future<void> _enregistrerModification() async {
    final aModifier = widget.aModifier;
    if (aModifier == null || !_valide()) return;
    setState(() => _enCours = true);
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
          _message(context, tr('Téléversement de l’image impossible.'));
        }
        return;
      }
    }
    final ok = await widget.service.modifierActualite(
      aModifier.id,
      titre: _titre.text.trim(),
      texte: _texte.text.trim(),
      programmeeLe: _programmeeLe,
      annulerProgrammation:
          aModifier.programmeeLe != null && _programmeeLe == null,
      categorie: _categorie,
      audience: _audience,
      epingle: _epingle,
      notifier: _notifier,
      dateEvenement: _mode == 'evenement' ? _dateEvenementComplete : null,
      lieuEvenement: _mode == 'evenement' ? _lieu.text.trim() : null,
      imageId: imageId,
    );
    if (!mounted) return;
    setState(() => _enCours = false);
    _message(
      context,
      ok ? tr('Actualité modifiée.') : tr('Modification impossible.'),
    );
    if (ok) Navigator.of(context).pop();
  }

  /// Texte de confirmation par format et destination, maquette
  /// 1er déc. 2026.
  String _textePublication() {
    if (_mode == 'audio') {
      if (_destination == 'Annonce audio') return tr('Annonce audio publiée.');
      if (_destination == 'Enseignement')
        return tr('Enseignement audio publié.');
      return tr('Audio publié dans les actualités.');
    }
    if (_mode == 'video') return tr('Capsule vidéo publiée.');
    if (_mode == 'evenement') return '$_destination publié.';
    return tr('Actualité publiée.');
  }

  @override
  void dispose() {
    _controleurOnglets.dispose();
    _titre.dispose();
    _texte.dispose();
    _lien.dispose();
    _lieu.dispose();
    _orateur.dispose();
    _duree.dispose();
    _tarif.dispose();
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
      _message(context, tr('Impossible de lire ce fichier.'));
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
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > 5 * 1024 * 1024) {
      _message(context, tr('Image trop lourde, 5 Mo maximum.'));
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

  /// Libellé court du format, pour les quatre pastilles
  /// de la maquette du 8 déc. 2026 : Texte, Audio, Vidéo,
  /// Événement.
  static String _libelleCourtFormat(String mode) {
    switch (mode) {
      case 'audio':
        return 'Audio';
      case 'video':
        return 'Vidéo';
      case 'evenement':
        return 'Événement';
      default:
        return 'Texte';
    }
  }

  /// Choix du format par pastille, maquette du 8 déc. 2026 :
  /// même effet que le tiroir, le mode change et la
  /// destination revient sur celle du format si la
  /// destination actuelle ne convient plus.
  void _choisirMode(String mode) {
    if (mode == _mode) return;
    setState(() {
      _mode = mode;
      final options = _optionsDestination(mode);
      if (!options.contains(_destination)) {
        _destination = options.first;
      }
    });
  }

  /// Affiche du camp, maquette 1er déc. 2026 : même limite que
  /// l'image de couverture, 5 Mo.
  Future<void> _choisirAffiche() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: const ['jpg', 'jpeg', 'png', 'webp'],
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > 5 * 1024 * 1024) {
      _message(context, tr('Image trop lourde, 5 Mo maximum.'));
      return;
    }
    setState(() {
      _afficheNom = fichier.name;
    });
  }

  /// Bouton galerie unique, maquette 1er déc. 2026 : le libellé
  /// change selon le format, la cible aussi.
  String get _libelleGalerie => switch (_mode) {
        'audio' => tr('Image de couverture'),
        'video' => tr('Importer la vidéo'),
        _ => tr('Ajouter une photo'),
      };

  String? get _nomGalerie => _mode == 'video' ? _videoNom : _imageNom;

  Future<void> _choisirGalerie() async {
    if (_mode == 'video') {
      await _choisirVideo();
    } else {
      await _choisirImage();
    }
  }

  void _retirerGalerie() {
    setState(() {
      if (_mode == 'video') {
        _videoOctets = null;
        _videoNom = null;
      } else {
        _imageOctets = null;
        _imageNom = null;
      }
    });
  }

  /// Publication d'un brouillon, maquette 1er déc. 2026 : le
  /// brouillon sort tel quel, message de publication.
  Future<void> _publierBrouillon(ActualiteAdmin a) async {
    final publie = await widget.service.modifierActualite(
      a.id,
      brouillon: false,
    );
    if (!mounted) return;
    _message(
      context,
      publie ? tr('Actualité publiée.') : tr('Publication impossible.'),
    );
    if (publie) _chargerBrouillons();
  }

  /// Reprendre un brouillon, maquette 1er déc. 2026 : le
  /// formulaire se préremplit, l'onglet Créer s'ouvre.
  void _reprendre(ActualiteAdmin a) {
    setState(() => _prefill(a));
    _controleurOnglets.animateTo(0);
  }

  /// Suppression d'un brouillon, maquette 1er déc. 2026 :
  /// feuille « Supprimer ce brouillon ? », pas de dialogue.
  Future<void> _supprimerBrouillon(ActualiteAdmin a) async {
    final ok = await _feuilleSuppression(
      context,
      titre: tr('Supprimer ce brouillon ?'),
      nom: a.titre,
    );
    if (!ok || !mounted) return;
    final supprime = await widget.service.supprimerActualite(a.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? tr('Brouillon supprimé.') : tr('Suppression impossible.'),
    );
    if (supprime) _chargerBrouillons();
  }

  /// Aperçu en feuille, maquette 1er déc. 2026 : Voir, Retour,
  /// Publier. En modification, le bouton devient
  /// « Enregistrer les modifications ».
  Future<void> _voir() async {
    final publier = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (context) => SafeArea(
        child: Padding(
          padding: EdgeInsets.fromLTRB(
            20,
            8,
            20,
            16 + MediaQuery.paddingOf(context).bottom,
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                tr('Aperçu avant publication'),
                style: const TextStyle(fontWeight: FontWeight.w800),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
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
                lieuEvenement: _mode == 'evenement' ? _lieu.text.trim() : null,
                orateur: _mode == 'audio' ? _orateur.text.trim() : null,
                duree: _mode == 'audio' ? _duree.text.trim() : null,
                videoNom: _mode == 'video' ? _videoNom : null,
                miniatureNom: _mode == 'video' ? _miniatureNom : null,
                inscriptionEnLigne:
                    _mode == 'evenement' ? _inscriptionEnLigne : false,
                diffusion: _ligneDiffusion,
                tarif: _mode == 'evenement' && _destination == 'Camp'
                    ? _tarif.text.trim()
                    : null,
                afficheNom: _mode == 'evenement' && _destination == 'Camp'
                    ? _afficheNom
                    : null,
                enFeuille: true,
              ),
              const SizedBox(height: 14),
              Row(
                children: [
                  Expanded(
                    child: OutlinedButton(
                      onPressed: () => Navigator.of(context).pop(false),
                      child: Text(tr('Retour')),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    flex: 2,
                    child: FilledButton(
                      onPressed: _enCours
                          ? null
                          : () => Navigator.of(context).pop(true),
                      child: Text(
                        _enModification
                            ? tr('Enregistrer les modifications')
                            : tr('Publier'),
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
    if (publier == true && mounted) _publier();
  }

  /// Ligne de diffusion de l'aperçu, maquette 1er déc. 2026 :
  /// établissement · audience · destination.
  String get _ligneDiffusion {
    final etablissement = _etablissementId == null
        ? tr('Structure')
        : widget.service.etablissements
                .where((e) => e.id == _etablissementId)
                .firstOrNull
                ?.nom ??
            tr('Structure');
    final audience = tr(
        _audiences.where((a) => a.$1 == _audience).firstOrNull?.$2 ??
            'Tous les membres');
    return '$etablissement · $audience · $_destination';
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
            tr('Enregistrement impossible, vérifie le micro.'),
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
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > 25 * 1024 * 1024) {
      _message(context, tr('Vidéo trop lourde, 25 Mo maximum.'));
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
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > 5 * 1024 * 1024) {
      _message(context, tr('Image trop lourde, 5 Mo maximum.'));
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
    final nouveau = texte.substring(0, debut) +
        avant +
        choisi +
        apres +
        texte.substring(fin);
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

  Future<void> _publier() async {
    if (_enModification) {
      await _enregistrerModification();
      return;
    }
    // Salve 28 nov. 2026 : validation par champ, l'erreur
    // s'affiche sous le champ, plus seulement par message.
    if (!_valide()) return;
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
            _message(context, tr('Téléversement de l’image impossible.'));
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
        brouillon: false,
        audience: _audience,
        dateEvenement: _mode == 'evenement' ? _dateEvenementComplete : null,
        lieuEvenement: _mode == 'evenement' ? _lieu.text.trim() : null,
        inscriptionEnLigne: _mode == 'evenement' ? _inscriptionEnLigne : null,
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
            _message(context, tr('Téléversement de l’audio impossible.'));
          }
          return;
        }
      }
      ok = await widget.service.publierAnnonceAudio(
        titre: _titre.text.trim(),
        texte: _texte.text.trim().isEmpty ? null : _texte.text.trim(),
        audioId: audioId,
        lienAudio: _lien.text.trim().isEmpty ? null : _lien.text.trim(),
        etablissementId: _etablissementId,
        programmeeLe: _programmeeLe,
        categorie: _categorie,
        audience: _audience,
        epingle: _epingle,
        brouillon: false,
        notifier: _notifier,
        orateur: _orateur.text.trim().isEmpty ? null : _orateur.text.trim(),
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
            _message(context, tr('Téléversement de la vidéo impossible.'));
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
            _message(context, tr('Téléversement de la miniature impossible.'));
          }
          return;
        }
      }
      ok = await widget.service.publierCarteVideo(
        titre: _titre.text.trim(),
        explication: _texte.text.trim().isEmpty ? null : _texte.text.trim(),
        lienVideo: lienVideo,
        etablissementId: _etablissementId,
        programmeeLe: _programmeeLe,
        miniatureId: miniatureId,
        categorie: _categorie,
        audience: _audience,
        epingle: _epingle,
        brouillon: false,
        notifier: _notifier,
      );
    }
    if (!mounted) return;
    setState(() => _enCours = false);
    _message(
      context,
      ok ? _textePublication() : tr('Publication impossible.'),
    );
    if (ok) Navigator.of(context).pop();
  }

  /// Onglet Brouillons, maquette 1er déc. 2026 : cartes
  /// compactes, pastille du format, « Modifié le » quand le
  /// serveur porte une date, Reprendre et Publier.
  Widget _listeBrouillons() {
    final brouillons = _brouillons;
    if (brouillons.isEmpty) {
      return ListView(
        padding: EdgeInsets.fromLTRB(
            20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          Card(
            elevation: 0,
            color: Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Text(tr('Aucun brouillon pour le moment.')),
            ),
          ),
        ],
      );
    }
    return ListView.builder(
      padding: EdgeInsets.fromLTRB(
          20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
      itemCount: brouillons.length,
      itemBuilder: (context, index) => _carteBrouillon(brouillons[index]),
    );
  }

  Widget _carteBrouillon(ActualiteAdmin a) {
    // La date « Modifié le » n'existe pas côté serveur : elle
    // ne s'affiche que si le modèle porte une date, jamais
    // inventée.
    final modifieLe = a.publieeLe ?? a.programmeeLe;
    final estEvenement = a.dateEvenement != null;
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 10,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFEEF2F9),
                    borderRadius: BorderRadius.circular(7),
                  ),
                  child: Text(
                    tr(estEvenement ? 'Événement' : 'Actualité texte'),
                    style: const TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                  ),
                ),
                const Spacer(),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      if (modifieLe != null)
                        Text(
                          '${tr('Modifié le')} ${afficherDate(modifieLe)}',
                          textAlign: TextAlign.end,
                          style: const TextStyle(
                            fontSize: 12,
                            color: Colors.black54,
                          ),
                        ),
                      Text(
                        tr('Supprimé automatiquement après 10 jours'),
                        textAlign: TextAlign.end,
                        style: const TextStyle(
                          fontSize: 12,
                          color: Colors.black54,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.close, size: 20),
                  onPressed: () => _supprimerBrouillon(a),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Text(
              a.titre,
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            if (a.texte.isNotEmpty) ...[
              const SizedBox(height: 4),
              Text(
                a.texte,
                maxLines: 3,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontSize: 13, color: Colors.black54),
              ),
            ],
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton(
                  onPressed: () => _reprendre(a),
                  child: Text(tr('Reprendre')),
                ),
                OutlinedButton(
                  onPressed: () => _publierBrouillon(a),
                  child: Text(tr('Publier')),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final brouillons = _brouillons;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Publier une actualité'),
        bas: PreferredSize(
          preferredSize: const Size.fromHeight(62),
          child: Container(
            height: 62,
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: _ongletsPilule(
              context: context,
              controleur: _controleurOnglets,
              onglets: [
                Tab(text: tr('Créer')),
                Tab(text: '${tr('Brouillons')} (${brouillons.length})'),
              ],
            ),
          ),
        ),
        enfant: TabBarView(
          controller: _controleurOnglets,
          children: [
            _formulaireCreation(),
            _listeBrouillons(),
          ],
        ),
      ),
    );
  }

  /// Formulaire de création, maquette 1er déc. 2026 : carte
  /// compositeur, galerie, blocs par format, puis Diffusion.
  Widget _formulaireCreation() {
    return Form(
      key: _formulaire,
      child: ListView(
        padding: EdgeInsets.fromLTRB(
            20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          // Carte compositeur, maquette 1er déc. 2026 : avatar
          // CP et compte officiel, format, texte, galerie,
          // blocs par format.
          Card(
            elevation: 0,
            color: Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Row(
                    children: [
                      Container(
                        width: 36,
                        height: 36,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: PaletteNouvelle.bleuNuit,
                          shape: BoxShape.circle,
                          border: Border.all(
                            color: const Color(0xB3D4A11E),
                            width: 1.5,
                          ),
                        ),
                        child: const Text(
                          'CP',
                          style: TextStyle(
                            fontFamily: 'Cinzel',
                            fontSize: 12.5,
                            fontWeight: FontWeight.w700,
                            color: Color(0xFFE5C158),
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text(
                              'CONNEXION PROPHÉTIQUE',
                              style: TextStyle(fontWeight: FontWeight.w800),
                            ),
                            Text(
                              tr('Compte officiel de la structure'),
                              style: const TextStyle(
                                fontSize: 13,
                                color: Colors.black54,
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  // Format de publication, maquette du 8 déc. 2026 :
                  // quatre pastilles, Texte, Audio, Vidéo, Événement,
                  // la pastille active est bleu nuit, les autres
                  // sont claires. Le choix change le mode et remet
                  // la destination sur celle du format, comme avant.
                  Row(
                    children: [
                      for (final f in _formats)
                        Expanded(
                          child: Padding(
                            padding: EdgeInsets.only(
                              right: f.$1 == 'evenement' ? 0 : 8,
                            ),
                            child: _PastilleFormat(
                              actif: _mode == f.$1,
                              icone: _iconesFormats[f.$1]!,
                              libelle: _libelleCourtFormat(f.$1),
                              onTap: () => _choisirMode(f.$1),
                            ),
                          ),
                        ),
                    ],
                  ),
                  const SizedBox(height: 16),
                  if (_estActualite)
                    Row(
                      children: [
                        Expanded(
                          child: OutlinedButton(
                            onPressed: () => _entourer('**', '**'),
                            child: Text(tr('Gras'),
                                overflow: TextOverflow.ellipsis),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: OutlinedButton(
                            onPressed: () => _entourer('_', '_'),
                            child: Text(tr('Italique'),
                                overflow: TextOverflow.ellipsis),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: OutlinedButton(
                            onPressed: _insererListe,
                            child: Text(tr('Liste'),
                                overflow: TextOverflow.ellipsis),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Text('${_texte.text.length} / 5 000'),
                      ],
                    ),
                  if (_estActualite) const SizedBox(height: 12),
                  if (_mode == 'texte' || _mode == 'evenement')
                    TextFormField(
                      controller: _texte,
                      onChanged: (_) => setState(() {}),
                      maxLines: 6,
                      maxLength: 5000,
                      buildCounter: (context,
                              {required currentLength,
                              required isFocused,
                              maxLength}) =>
                          null,
                      decoration: InputDecoration(
                        hintText: tr('Écris ton actualité ici…'),
                        border: const OutlineInputBorder(),
                      ),
                      validator: (v) => (v ?? '').trim().isEmpty
                          ? tr('Le texte est obligatoire.')
                          : null,
                    ),
                  const SizedBox(height: 12),
                  OutlinedButton.icon(
                    onPressed: _choisirGalerie,
                    icon: const Icon(Icons.image_outlined),
                    label: Row(
                      children: [
                        Expanded(
                          child: Text(
                            _libelleGalerie,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        const Icon(Icons.keyboard_arrow_right, size: 18),
                      ],
                    ),
                  ),
                  if (_nomGalerie != null) ...[
                    const SizedBox(height: 8),
                    Row(
                      children: [
                        const Icon(Icons.image_outlined, size: 16),
                        const SizedBox(width: 4),
                        Expanded(
                          child: Text(
                            _nomGalerie!,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 13),
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.close, size: 20),
                          onPressed: _retirerGalerie,
                        ),
                      ],
                    ),
                  ],
                  if (_mode == 'audio') ...[
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: OutlinedButton.icon(
                            onPressed: _choisirAudio,
                            icon: const Icon(Icons.audio_file_outlined),
                            label: Text(
                              _audioNom ?? tr('Importer audio'),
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
                              color: _enregistrementEnCours ? Colors.red : null,
                            ),
                            label: Text(
                              _enregistrementEnCours
                                  ? tr('Arrêter')
                                  : tr('Enregistrer'),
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
                        child: Text(tr('Retirer le fichier')),
                      ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: TextFormField(
                            controller: _orateur,
                            decoration: InputDecoration(
                              labelText: tr('Orateur'),
                              helperText: tr('Par exemple Enseignement.'),
                              border: const OutlineInputBorder(),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: TextFormField(
                            controller: _duree,
                            decoration: InputDecoration(
                              labelText: tr('Durée'),
                              helperText: tr('Par exemple 18:30.'),
                              border: const OutlineInputBorder(),
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _lien,
                      decoration: InputDecoration(
                        labelText: tr('Lien audio (facultatif, sans fichier)'),
                        helperText:
                            tr('Un fichier audio ou un lien, au choix.'),
                        border: const OutlineInputBorder(),
                      ),
                      validator: (v) =>
                          _audioOctets == null && (v ?? '').trim().isEmpty
                              ? tr('Choisis un fichier audio ou un lien.')
                              : null,
                    ),
                  ],
                  if (_mode == 'video') ...[
                    const SizedBox(height: 12),
                    OutlinedButton.icon(
                      onPressed: _choisirMiniature,
                      icon: const Icon(Icons.image_outlined),
                      label: Text(_miniatureNom ?? tr('Miniature de la vidéo')),
                    ),
                    if (_miniatureNom != null)
                      TextButton(
                        onPressed: () => setState(() {
                          _miniatureOctets = null;
                          _miniatureNom = null;
                        }),
                        child: Text(tr('Retirer la miniature')),
                      ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: _lien,
                      onChanged: (_) => setState(() {}),
                      decoration: InputDecoration(
                        labelText: tr('Lien de la vidéo'),
                        helperText: tr(
                            'Lien complet, par exemple YouTube, ou un fichier MP4.'),
                        border: const OutlineInputBorder(),
                      ),
                      validator: (v) {
                        final lien = (v ?? '').trim();
                        if (lien.isEmpty && _videoOctets == null) {
                          return tr('Choisis un fichier MP4 ou un lien.');
                        }
                        if (lien.isNotEmpty &&
                            !lien.startsWith('http://') &&
                            !lien.startsWith('https://')) {
                          return tr(
                              'Le lien doit commencer par http:// ou https://.');
                        }
                        return null;
                      },
                    ),
                  ],
                  if (_mode == 'evenement') ...[
                    const SizedBox(height: 12),
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(tr('Date *')),
                      subtitle: Text(
                        _dateEvenement == null
                            ? tr('Choisir une date')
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
                              child: Text(tr('Choisir')),
                            )
                          : TextButton(
                              onPressed: () =>
                                  setState(() => _dateEvenement = null),
                              child: Text(tr('Retirer')),
                            ),
                    ),
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(tr('Horaire')),
                      subtitle: Text(
                        _heureEvenement == null
                            ? tr('Choisir une heure')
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
                              child: Text(tr('Choisir')),
                            )
                          : TextButton(
                              onPressed: () =>
                                  setState(() => _heureEvenement = null),
                              child: Text(tr('Retirer')),
                            ),
                    ),
                    TextFormField(
                      controller: _lieu,
                      decoration: InputDecoration(
                        labelText: tr('Lieu *'),
                        border: const OutlineInputBorder(),
                      ),
                      validator: (v) =>
                          _mode == 'evenement' && (v ?? '').trim().isEmpty
                              ? tr('Le lieu est obligatoire.')
                              : null,
                    ),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text(tr('Inscription en ligne')),
                      value: _inscriptionEnLigne,
                      onChanged: (v) => setState(() => _inscriptionEnLigne = v),
                    ),
                    if (_destination == 'Camp') ...[
                      const SizedBox(height: 8),
                      TextFormField(
                        controller: _tarif,
                        keyboardType: TextInputType.number,
                        decoration: InputDecoration(
                          labelText: tr('Tarif'),
                          hintText: '15 000 FCFA',
                          border: const OutlineInputBorder(),
                        ),
                      ),
                      const SizedBox(height: 12),
                      OutlinedButton.icon(
                        onPressed: _choisirAffiche,
                        icon: const Icon(Icons.image_outlined),
                        label: Text(_afficheNom ?? tr('Affiche')),
                      ),
                      if (_afficheNom != null)
                        TextButton(
                          onPressed: () => setState(() {
                            _afficheNom = null;
                          }),
                          child: Text(tr('Retirer l’affiche')),
                        ),
                    ],
                  ],
                  // Fin de la carte compositeur.
                ],
              ),
            ),
          ),
          // Section Diffusion, maquette 1er déc. 2026 : Titre,
          // Catégorie, Établissement, Audience, Destination,
          // puis Épingler, Notification push et Programmer.
          Padding(
            padding: const EdgeInsets.only(top: 16, bottom: 8, left: 2),
            child: Text(
              tr('Diffusion'),
              style: TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.w700,
                color: CouleursTheme.doux(context),
              ),
            ),
          ),
          Card(
            elevation: 0,
            color: Colors.white,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(16),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  TextFormField(
                    controller: _titre,
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(
                      labelText: tr('Titre *'),
                      border: const OutlineInputBorder(),
                    ),
                    validator: (v) => (v ?? '').trim().isEmpty
                        ? tr('Le titre est obligatoire.')
                        : null,
                  ),
                  const SizedBox(height: 12),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: DropdownButtonFormField<String>(
                          value: _categorie,
                          isExpanded: true,
                          decoration: InputDecoration(
                            labelText: tr('Catégorie'),
                            border: const OutlineInputBorder(),
                          ),
                          items: [
                            for (final c in _categories)
                              DropdownMenuItem(
                                value: c,
                                child: Text(tr(c)),
                              ),
                          ],
                          onChanged: (v) =>
                              setState(() => _categorie = v ?? 'Actualité'),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: DropdownButtonFormField<String?>(
                          value: _etablissementId,
                          isExpanded: true,
                          decoration: InputDecoration(
                            labelText: tr('Établissement'),
                            border: const OutlineInputBorder(),
                          ),
                          items: [
                            DropdownMenuItem(
                              value: null,
                              child: Text(tr('Structure')),
                            ),
                            for (final e in widget.service.etablissements)
                              DropdownMenuItem(value: e.id, child: Text(e.nom)),
                          ],
                          onChanged: (v) =>
                              setState(() => _etablissementId = v),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: DropdownButtonFormField<String>(
                          value: _audience,
                          isExpanded: true,
                          decoration: InputDecoration(
                            labelText: tr('Audience'),
                            border: const OutlineInputBorder(),
                          ),
                          items: [
                            for (final a in _audiences)
                              DropdownMenuItem(
                                value: a.$1,
                                child: Text(tr(a.$2)),
                              ),
                          ],
                          onChanged: (v) =>
                              setState(() => _audience = v ?? 'tous'),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: DropdownButtonFormField<String>(
                          value: _destination,
                          isExpanded: true,
                          decoration: InputDecoration(
                            labelText: tr(
                              _mode == 'evenement'
                                  ? 'Événement'
                                  : 'Destination',
                            ),
                            border: const OutlineInputBorder(),
                          ),
                          items: [
                            for (final d in _optionsDestination(_mode))
                              DropdownMenuItem(value: d, child: Text(tr(d))),
                          ],
                          onChanged: (v) => setState(
                            () => _destination =
                                v ?? _destinationParDefaut(_mode),
                          ),
                        ),
                      ),
                    ],
                  ),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: Text(tr('Épingler')),
                    value: _epingle,
                    onChanged: (v) => setState(() => _epingle = v),
                  ),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: Text(tr('Notification push')),
                    value: _notifier,
                    onChanged: (v) => setState(() => _notifier = v),
                  ),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    title: Text(tr('Programmer')),
                    subtitle: Text(
                      _programmeeLe == null
                          ? tr('Publication immédiate')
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
                            child: Text(tr('Programmer')),
                          )
                        : TextButton(
                            onPressed: () =>
                                setState(() => _programmeeLe = null),
                            child: Text(tr('Retirer')),
                          ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Voir et Publier, maquette 1er déc. 2026 : Voir
          // ouvre l'aperçu en feuille, pas de bouton Brouillon.
          Row(
            children: [
              Expanded(
                child: OutlinedButton(
                  onPressed: _enCours ? null : _voir,
                  child: Text(tr('Voir')),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                flex: 2,
                child: FilledButton(
                  onPressed: _enCours ? null : _publier,
                  child: Text(
                    _enCours
                        ? tr('Publication…')
                        : _enModification
                            ? tr('Enregistrer les modifications')
                            : tr('Publier'),
                  ),
                ),
              ),
            ],
          ),
        ],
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
    this.diffusion,
    this.tarif,
    this.afficheNom,
    this.enFeuille = false,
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

  /// Ligne de diffusion « Structure · Tous les membres ·
  /// Destination », feuille d'aperçu, maquette 1er déc. 2026.
  final String? diffusion;

  /// Tarif du camp, ligne d'événement quand la destination
  /// est Camp.
  final String? tarif;

  /// Nom du fichier d'affiche, ligne d'affiche de l'aperçu.
  final String? afficheNom;

  /// Vrai dans la feuille d'aperçu : en-tête CP et message
  /// vide de la maquette.
  final bool enFeuille;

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
      if (tarif != null && tarif!.isNotEmpty) tarif!,
      if (inscriptionEnLigne) tr('Inscription en ligne'),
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
          if (enFeuille) ...[
            Row(
              children: [
                Container(
                  width: 36,
                  height: 36,
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: PaletteNouvelle.bleuNuit,
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: const Color(0xB3D4A11E),
                      width: 1.5,
                    ),
                  ),
                  child: const Text(
                    'CP',
                    style: TextStyle(
                      fontFamily: 'Cinzel',
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFFE5C158),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'CONNEXION PROPHÉTIQUE',
                        style: TextStyle(
                          fontWeight: FontWeight.w800,
                          fontSize: 14,
                        ),
                      ),
                      if (diffusion != null)
                        Text(
                          diffusion!,
                          style: const TextStyle(
                            fontSize: 12,
                            color: Colors.black54,
                          ),
                        ),
                    ],
                  ),
                ),
                if (categorie != null)
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFDF8EA),
                      borderRadius: BorderRadius.circular(7),
                    ),
                    child: Text(
                      tr(categorie!),
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.orIcone(context),
                      ),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 6),
          ] else ...[
            Text(
              tr('Aperçu'),
              style: TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w800,
                color: PaletteNouvelle.orFonce,
              ),
            ),
            if (categorie != null) ...[
              const SizedBox(height: 6),
              Text(
                tr(categorie!),
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w800,
                  color: PaletteNouvelle.orFonce,
                ),
              ),
            ],
            const SizedBox(height: 6),
          ],
          Text(
            titre.isEmpty ? tr('Titre') : titre,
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
          if (afficheNom != null) ...[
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
                    afficheNom!,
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
          if (enFeuille &&
              titre.isEmpty &&
              texte.isEmpty &&
              media.isEmpty &&
              imageNom == null &&
              miniatureNom == null &&
              afficheNom == null &&
              evenement.isEmpty &&
              detailsAudio.isEmpty) ...[
            const SizedBox(height: 4),
            Text(
              tr('Rien à afficher pour le moment, ajoutez un titre ou un contenu.'),
              style: const TextStyle(
                fontSize: 13,
                color: Colors.black54,
              ),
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

  /// Modification, maquette 1er déc. 2026 : rouvre Publier
  /// prérempli de tous les champs, mise à jour en place au
  /// retour, titre d'écran gardé « Publier une actualité ».
  Future<void> _modifier(ActualiteAdmin a) async {
    await Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PagePublierActualite(
          service: widget.service,
          aModifier: a,
        ),
      ),
    );
    if (mounted) _charger();
  }

  Future<void> _supprimer(ActualiteAdmin a) async {
    final ok = await _feuilleSuppression(
      context,
      titre: tr('Supprimer cette actualité?'),
      nom: a.titre,
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerActualite(a.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? tr('Actualité supprimée.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  /// Bouton or en bas, après la liste, maquette 1er déc. 2026.
  Widget _boutonPublier() {
    return Padding(
      padding: const EdgeInsets.only(top: 16),
      child: SizedBox(
        width: double.infinity,
        child: FilledButton.icon(
          style: FilledButton.styleFrom(
            backgroundColor: const Color(0xFF0B5ED7),
            foregroundColor: Colors.white,
          ),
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
          icon: const Icon(Icons.edit_outlined),
          label: Text(tr('Publier une actualité')),
        ),
      ),
    );
  }

  /// Carte d'actualité, maquette 1er déc. 2026 : titre, méta
  /// (format, catégorie, établissement, audience, date),
  /// ligne date et lieu pour un événement, corps tronqué à
  /// 140 caractères, Modifier bleu nuit et Supprimer danger.
  Widget _carteActualite(ActualiteAdmin a) {
    final format = _formatActualite(a);
    final meta = [
      format,
      if (!format.contains(a.categorie)) a.categorie,
      _nomEtablissementActualite(widget.service, a.etablissementId),
      _libelleAudience(a.audience),
      if (a.publieeLe != null)
        afficherDate(a.publieeLe!)
      else if (a.programmeeLe != null)
        afficherDate(a.programmeeLe!),
    ];
    final dateEvenement = a.dateEvenement;
    final ligneEvenement = dateEvenement == null
        ? null
        : [
            afficherDate(dateEvenement),
            if (a.lieuEvenement != null && a.lieuEvenement!.isNotEmpty)
              a.lieuEvenement!,
          ].join(' · ');
    final corps =
        a.texte.length > 140 ? '${a.texte.substring(0, 140)}…' : a.texte;
    return Card(
      elevation: 0,
      color: Colors.white,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              a.titre,
              style: const TextStyle(fontWeight: FontWeight.w700),
            ),
            const SizedBox(height: 4),
            Text(
              meta.map((m) => tr(m)).join(' · '),
              style: const TextStyle(fontSize: 12, color: Colors.black54),
            ),
            if (ligneEvenement != null) ...[
              const SizedBox(height: 4),
              Text(
                ligneEvenement,
                style: const TextStyle(fontSize: 12, color: Colors.black54),
              ),
            ],
            if (corps.isNotEmpty) ...[
              const SizedBox(height: 8),
              Text(corps, style: const TextStyle(fontSize: 13)),
            ],
            const SizedBox(height: 12),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: PaletteNouvelle.bleuNuit,
                  ),
                  onPressed: () => _modifier(a),
                  child: Text(tr('Modifier')),
                ),
                OutlinedButton(
                  style: OutlinedButton.styleFrom(
                    foregroundColor: const Color(0xFFDC2626),
                    side: const BorderSide(color: Color(0xFFDC2626)),
                  ),
                  onPressed: () => _supprimer(a),
                  child: Text(tr('Supprimer')),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    // Liste sans les brouillons, maquette 1er déc. 2026 : les
    // brouillons vivent dans l'onglet Brouillons de Publier.
    final publiees =
        widget.service.actualitesAdmin.where((a) => !a.brouillon).toList();
    final enEchec = widget.service.erreurActualitesAdmin;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Actualités'),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : enEchec
                ? Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            tr(
                              'Les actualités ne peuvent pas être chargées pour le moment.',
                            ),
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 12),
                          FilledButton(
                            onPressed: _charger,
                            child: Text(tr('Réessayer')),
                          ),
                        ],
                      ),
                    ),
                  )
                : ListView.builder(
                    padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
                    itemCount: publiees.isEmpty ? 2 : publiees.length + 1,
                    itemBuilder: (context, index) {
                      if (publiees.isEmpty) {
                        if (index == 0) {
                          return Card(
                            elevation: 0,
                            color: Colors.white,
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(16),
                              side: BorderSide(
                                color: CouleursTheme.ligne(context),
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(16),
                              child: _Vide(
                                tr(
                                  'Aucune actualité publiée pour le moment.',
                                ),
                              ),
                            ),
                          );
                        }
                        return _boutonPublier();
                      }
                      if (index == publiees.length) {
                        return _boutonPublier();
                      }
                      return Padding(
                        padding: const EdgeInsets.only(bottom: 12),
                        child: _carteActualite(publiees[index]),
                      );
                    },
                  ),
      ),
    );
  }
}

/// Un chiffre du camp, maquette 1er déc. 2026 : valeur en
/// JetBrains Mono, libellé gris en dessous.
class _ChiffreCamp extends StatelessWidget {
  const _ChiffreCamp({required this.valeur, required this.libelle});
  final String valeur;
  final String libelle;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Column(
        children: [
          Text(
            valeur,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            textAlign: TextAlign.center,
            style: const TextStyle(
              fontFamily: 'JetBrains Mono',
              fontSize: 15,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 2),
          Text(
            libelle,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 11, color: Colors.black54),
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
      // Camp avec date, 30 nov. 2026 : « KAIROS 2027 · date »
      // dépassait du champ sur un téléphone, le texte est
      // coupé par des points de suspension.
      isExpanded: true,
      decoration: InputDecoration(
        labelText: tr('Camp'),
        border: const OutlineInputBorder(),
      ),
      items: [
        for (final e in service.evenements)
          DropdownMenuItem(
            value: e.id,
            child: Text(
              e.dateDebut == null
                  ? e.nom
                  : '${e.nom} · ${afficherDate(e.dateDebut!)}',
              overflow: TextOverflow.ellipsis,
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
/// Maquette 29 nov. 2026 : les trois entrées deviennent trois
/// onglets, Prochain camp, Inscriptions, Badges.
class PageCampAdmin extends StatefulWidget {
  const PageCampAdmin({
    super.key,
    required this.service,
    this.onOuvrirCamps,
  });
  final ServiceT18 service;

  /// Ouverture de la destination Camps, pour « Prochain camp ».
  final VoidCallback? onOuvrirCamps;

  @override
  State<PageCampAdmin> createState() => _PageCampAdminState();
}

class _PageCampAdminState extends State<PageCampAdmin> {
  var _charge = false;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  @override
  Widget build(BuildContext context) {
    return _themeBoutonsLot(
      context,
      DefaultTabController(
        length: 3,
        child: Scaffold(
          backgroundColor: PaletteNouvelle.papier,
          // Même barre que PageAdmin, avec les onglets en plus.
          appBar: AppBar(
            automaticallyImplyLeading: false,
            leadingWidth: 84,
            leading: ModalRoute.of(context)?.canPop == true
                ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
                : null,
            title: Text(
              tr('Camp'),
              style: TextStyle(color: PaletteNouvelle.bleuNuit),
            ),
            backgroundColor: Colors.white,
            foregroundColor: PaletteNouvelle.bleuNuit,
            bottom: PreferredSize(
              preferredSize: const Size.fromHeight(62),
              child: Container(
                height: 62,
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
                child: _ongletsPilule(
                  context: context,
                  onglets: [
                    Tab(text: tr('Prochain camp')),
                    Tab(text: tr('Inscriptions au camp')),
                    Tab(text: tr('Badges du camp')),
                  ],
                ),
              ),
            ),
          ),
          body: !_charge
              ? const Center(child: CircularProgressIndicator())
              : TabBarView(
                  children: [
                    _ProchainCamp(
                      service: widget.service,
                      onOuvrirCamps: widget.onOuvrirCamps,
                      onCampChange: _charger,
                    ),
                    PageInscriptionsCamp(
                        service: widget.service, integre: true),
                    PageBadgesCamp(service: widget.service, integre: true),
                  ],
                ),
        ),
      ),
    );
  }
}

/// Date au format AAAA-MM-JJ pour l'API des événements.
String _dateIsoCamp(DateTime d) =>
    '${d.year}-${d.month.toString().padLeft(2, '0')}-'
    '${d.day.toString().padLeft(2, '0')}';

/// Formulaire d'ajout et de modification d'un camp, restauré
/// 1er déc. 2026 : reprend les champs d'avant, commit 80615c5
/// du 28 oct. 2026, ancien lib/main.dart:8694 et 8712, nom,
/// dates, lieu, tarif, Kairos, image, branchés sur
/// api.createEvenement (POST /admin/evenements) et
/// api.updateEvenement (PUT /admin/evenements/:id). Les
/// inscriptions déjà faites ne changent pas, elles sont liées
/// par l'identifiant du camp, pas par son nom. Sans camp, c'est
/// une création, sinon une modification du camp donné.
/// Fonction publique, une seule source : création sans camp,
/// modification avec le camp existant, appelée aussi depuis
/// l'accueil. Vrai quand l'enregistrement a abouti, pour
/// recharger la page.
Future<bool> formulaireCamp(
  BuildContext context,
  ServiceT18 service, {
  EvenementAdmin? camp,
}) async {
  final nom = TextEditingController(text: camp?.nom ?? '');
  final dates = TextEditingController(text: camp?.datesTexte ?? '');
  final lieu = TextEditingController(text: camp?.lieu ?? '');
  final tarif = TextEditingController(
    text: camp == null || camp.tarifFcfa == 0 ? '' : '${camp.tarifFcfa}',
  );
  var estKairos = camp?.estKairos ?? false;
  var dateDebut = camp?.dateDebut;
  var dateFin = camp?.dateFin;
  var datesModifiees = false;
  List<int>? imageOctets;
  String? imageNom;
  final imageExistante = camp?.imageId;
  final ok = await showDialog<bool>(
    context: context,
    builder: (context) => _themeBoutonsLot(
      context,
      StatefulBuilder(
        builder: (context, setEtat) => AlertDialog(
          title: Text(
            camp == null ? tr('Nouveau camp') : tr('Modifier le camp'),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  tr('Dates, lieu et tarif restent « À confirmer » si vides.'),
                  style: const TextStyle(fontSize: 13, color: Colors.black54),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: nom,
                  decoration: const InputDecoration(
                    labelText: 'Nom du camp',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () async {
                          final choisie = await _choisirDate(
                            context,
                            dateDebut ?? DateTime.now(),
                          );
                          if (choisie != null) {
                            setEtat(() {
                              dateDebut = choisie;
                              datesModifiees = true;
                            });
                          }
                        },
                        child: Text(
                          dateDebut == null
                              ? tr('Date de début')
                              : afficherDate(dateDebut!),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton(
                        onPressed: () async {
                          final choisie = await _choisirDate(
                            context,
                            dateFin ?? dateDebut ?? DateTime.now(),
                          );
                          if (choisie != null) {
                            setEtat(() {
                              dateFin = choisie;
                              datesModifiees = true;
                            });
                          }
                        },
                        child: Text(
                          dateFin == null
                              ? tr('Date de fin')
                              : afficherDate(dateFin!),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: dates,
                  decoration: const InputDecoration(
                    labelText: 'Dates',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: lieu,
                  decoration: const InputDecoration(
                    labelText: 'Lieu',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: tarif,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(
                    labelText: 'Tarif (FCFA)',
                    border: OutlineInputBorder(),
                  ),
                ),
                SwitchListTile(
                  title: Text(tr('Camp National Kairos')),
                  value: estKairos,
                  onChanged: (v) => setEtat(() => estKairos = v),
                ),
                OutlinedButton(
                  onPressed: () async {
                    final result = await FilePicker.platform.pickFiles(
                      type: FileType.custom,
                      allowedExtensions: const ['jpg', 'jpeg', 'png', 'webp'],
                      withData: true,
                    );
                    if (result == null || result.files.isEmpty) return;
                    final fichier = result.files.single;
                    final octets = fichier.bytes;
                    if (octets == null || octets.isEmpty) {
                      _message(context, tr('Impossible de lire ce fichier.'));
                      return;
                    }
                    if (octets.length > 5 * 1024 * 1024) {
                      _message(context, tr('Image trop lourde, 5 Mo maximum.'));
                      return;
                    }
                    setEtat(() {
                      imageOctets = octets;
                      imageNom = fichier.name;
                    });
                  },
                  child: Text(tr('Choisir une image')),
                ),
                if (imageNom != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 4),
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
                if (imageNom == null &&
                    imageExistante != null &&
                    imageExistante.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 8),
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(8),
                      child: Image.network(
                        '$kApiBaseUrl/fichiers/$imageExistante',
                        height: 120,
                        fit: BoxFit.cover,
                        errorBuilder: (ctx, err, trace) =>
                            const SizedBox.shrink(),
                      ),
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
              child: Text(camp == null ? tr('Publier') : tr('Enregistrer')),
            ),
          ],
        ),
      ),
    ),
  );
  if (ok != true) return false;
  if (nom.text.trim().isEmpty) {
    _message(context, tr('Le nom est obligatoire.'));
    return false;
  }
  final tarifFcfa = int.tryParse(tarif.text.replaceAll(RegExp(r'[^0-9]'), ''));
  String? imageId;
  if (imageOctets != null) {
    try {
      imageId = await api.uploadImageBytes(imageOctets!, imageNom ?? 'camp');
    } catch (_) {
      if (context.mounted) {
        _message(context, tr('Téléversement de l’image impossible.'));
      }
      return false;
    }
  }
  try {
    if (camp == null) {
      await api.createEvenement(
        nom: nom.text.trim(),
        lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
        tarifFcfa: tarifFcfa,
        estKairos: estKairos,
        imageId: imageId,
        datesTexte: dates.text.trim().isEmpty ? null : dates.text.trim(),
        dateDebut: dateDebut == null ? null : _dateIsoCamp(dateDebut!),
        dateFin: dateFin == null ? null : _dateIsoCamp(dateFin!),
      );
    } else {
      await api.updateEvenement(
        camp.id,
        nom: nom.text.trim(),
        lieu: lieu.text.trim().isEmpty ? null : lieu.text.trim(),
        tarifFcfa: tarifFcfa,
        estKairos: estKairos,
        imageId: imageId,
        datesTexte: dates.text.trim().isEmpty ? null : dates.text.trim(),
        dateDebut: datesModifiees && dateDebut != null
            ? _dateIsoCamp(dateDebut!)
            : null,
        dateFin:
            datesModifiees && dateFin != null ? _dateIsoCamp(dateFin!) : null,
      );
    }
  } catch (e) {
    if (context.mounted) {
      _message(
        context,
        '${tr('Publication serveur refusée')} ($e). ${tr('La route /admin/evenements est réservée au compte administrateur général.')}',
      );
    }
    return false;
  }
  await service.chargerEvenements();
  if (context.mounted) {
    _message(context, camp == null ? tr('Camp publié.') : tr('Camp modifié.'));
  }
  return true;
}

/// Prochain camp, premier onglet de l'écran Camp, maquette
/// 29 nov. 2026 : le camp à venir, avec un renvoi vers la
/// page publique et vers l'onglet Inscriptions.
class _ProchainCamp extends StatelessWidget {
  const _ProchainCamp({
    required this.service,
    this.onOuvrirCamps,
    this.onCampChange,
  });
  final ServiceT18 service;
  final VoidCallback? onOuvrirCamps;

  /// Rechargement de la page après ajout ou modification d'un camp.
  final VoidCallback? onCampChange;

  @override
  Widget build(BuildContext context) {
    final camp = EvenementAdmin.prochain(service.evenements);
    if (camp == null) {
      return ListView(
        padding: const EdgeInsets.fromLTRB(20, 16, 20, 32),
        children: [
          _Vide(tr('Aucun camp à venir.')),
          const SizedBox(height: 12),
          FilledButton(
            style: FilledButton.styleFrom(
              backgroundColor: CouleursTheme.orIcone(context),
              // Lot 4, diagnostic 10 déc. 2026 : blanc sur or,
              // 2,24 pour 1. Bleu nuit sur or, 8,10 pour 1
              // en sombre et 5,00 pour 1 en clair.
              foregroundColor: Colors.white,
            ),
            onPressed: () async {
              final ok = await formulaireCamp(context, service);
              if (ok) onCampChange?.call();
            },
            child: Text(tr('Ajouter un camp')),
          ),
        ],
      );
    }
    // Carte Prochain camp, maquette 1er déc. 2026 : édition
    // et prix or, titre du camp, date et lieu, S'inscrire
    // (flux d'inscription admin) et Offrir ce camp (page
    // publique du camp).
    final sousTitre = [
      camp.dateDebut == null
          ? tr('Dates à confirmer')
          : afficherDate(camp.dateDebut!),
      if (camp.lieu.isNotEmpty) '${camp.lieu}, Côte d’Ivoire',
    ].join(' · ');
    return ListView(
      padding: EdgeInsets.fromLTRB(
        20,
        16,
        20,
        32 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Card(
          elevation: 0,
          color: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: CouleursTheme.ligne(context)),
          ),
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        tr('Édition Nationale'),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: Colors.black54,
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      formaterFcfa(camp.tarifFcfa),
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF0B5ED7),
                      ),
                    ),
                    IconButton(
                      icon: const Icon(Icons.edit_outlined, size: 20),
                      tooltip: tr('Modifier le camp'),
                      onPressed: () async {
                        final ok = await formulaireCamp(
                          context,
                          service,
                          camp: camp,
                        );
                        if (ok) onCampChange?.call();
                      },
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  camp.nom,
                  style: const TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.w800,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  sousTitre,
                  style: const TextStyle(
                    fontSize: 13,
                    color: Colors.black54,
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        FilledButton(
          style: FilledButton.styleFrom(
            backgroundColor: CouleursTheme.orIcone(context),
            // Lot 4, diagnostic 10 déc. 2026 : blanc sur or,
            // 2,24 pour 1. Bleu nuit sur or, 8,10 pour 1
            // en sombre et 5,00 pour 1 en clair.
            foregroundColor: PaletteNouvelle.bleuNuit,
          ),
          onPressed: () async {
            final personne = await _choisirPersonne(context, service);
            if (personne == null || !context.mounted) return;
            await Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => PageInscriptionCamp(
                  service: service,
                  campId: camp.id,
                  personne: personne,
                ),
              ),
            );
          },
          child: Text(tr('S’inscrire')),
        ),
        const SizedBox(height: 8),
        OutlinedButton(
          onPressed: onOuvrirCamps == null
              ? null
              : () {
                  Navigator.of(context).pop();
                  onOuvrirCamps!();
                },
          child: Text(tr('Offrir ce camp')),
        ),
        const SizedBox(height: 8),
        OutlinedButton(
          onPressed: () async {
            final ok = await formulaireCamp(context, service);
            if (ok) onCampChange?.call();
          },
          child: Text(tr('Ajouter un camp')),
        ),
      ],
    );
  }
}

/// 5. Inscriptions à un camp, avec suivi des versements.
class PageInscriptionsCamp extends StatefulWidget {
  const PageInscriptionsCamp({
    super.key,
    required this.service,
    this.integre = false,
  });
  final ServiceT18 service;

  /// Vrai dans l'onglet Inscriptions de l'écran Camp : le
  /// contenu seul, sans PageAdmin, l'écran porte déjà la barre.
  final bool integre;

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
      _message(context, tr('Choisissez un camp.'));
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
    final urgenceNom = TextEditingController(text: i.contactUrgenceNom);
    final urgenceTelephone =
        TextEditingController(text: i.contactUrgenceTelephone);
    final observations = TextEditingController(text: i.observations);
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _themeBoutonsLot(
          context,
          StatefulBuilder(
            builder: (context, setEtat) => AlertDialog(
              title: Text('Modifier, ${i.nomComplet}'),
              content: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    DropdownButtonFormField<int>(
                      value: participants,
                      decoration: InputDecoration(
                        labelText: tr('Participants'),
                        border: const OutlineInputBorder(),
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
                      decoration: InputDecoration(
                        labelText: tr('Hébergement'),
                        border: const OutlineInputBorder(),
                      ),
                      items: [
                        DropdownMenuItem(
                          value: 'sans',
                          child: Text(tr('Sans hébergement')),
                        ),
                        DropdownMenuItem(
                          value: 'dortoir',
                          child: Text(tr('Dortoir collectif')),
                        ),
                      ],
                      onChanged: (v) =>
                          setEtat(() => hebergement = v ?? hebergement),
                    ),
                    const SizedBox(height: 8),
                    DropdownButtonFormField<String>(
                      value: repas,
                      decoration: InputDecoration(
                        labelText: tr('Repas'),
                        border: const OutlineInputBorder(),
                      ),
                      items: [
                        DropdownMenuItem(
                            value: 'sans', child: Text(tr('Sans repas'))),
                        DropdownMenuItem(
                          value: 'pension',
                          child: Text(tr('Pension complète')),
                        ),
                      ],
                      onChanged: (v) => setEtat(() => repas = v ?? repas),
                    ),
                    const SizedBox(height: 8),
                    DropdownButtonFormField<String>(
                      value: transport,
                      decoration: InputDecoration(
                        labelText: tr('Transport'),
                        border: const OutlineInputBorder(),
                      ),
                      items: [
                        DropdownMenuItem(
                          value: 'propres_moyens',
                          child: Text(tr('Par ses propres moyens')),
                        ),
                        DropdownMenuItem(
                          value: 'car',
                          child: Text(tr('Car de la structure')),
                        ),
                      ],
                      onChanged: (v) =>
                          setEtat(() => transport = v ?? transport),
                    ),
                    const SizedBox(height: 8),
                    TextField(
                      controller: urgenceNom,
                      decoration: InputDecoration(
                        labelText: tr('Contact d’urgence, nom'),
                        border: const OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 8),
                    TextField(
                      controller: urgenceTelephone,
                      keyboardType: TextInputType.phone,
                      decoration: InputDecoration(
                        labelText: tr('Contact d’urgence, téléphone'),
                        border: const OutlineInputBorder(),
                      ),
                    ),
                    const SizedBox(height: 8),
                    TextField(
                      controller: observations,
                      maxLines: 2,
                      decoration: InputDecoration(
                        labelText: tr('Observations'),
                        border: const OutlineInputBorder(),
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
                  child: Text(tr('Enregistrer')),
                ),
              ],
            ),
          )),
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
      _message(context, tr('Inscription modifiée.'));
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
      tr('Retirer cette inscription'),
      '${tr('Retirer')} ${i.nomComplet} ${tr('de ce camp ? Les paiements déjà faits restent en base.')}',
    );
    if (!ok || !mounted) return;
    try {
      await api.retirerInscriptionCamp(i.id);
      _message(context, tr('Inscription retirée.'));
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
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(i.nomComplet),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('Participants : ${i.participants}'),
                Text(
                  'Hébergement : ${i.hebergement == 'dortoir' ? 'Dortoir collectif' : 'Sans hébergement'}',
                ),
                Text(
                    'Repas : ${i.repas == 'pension' ? 'Pension complète' : 'Sans repas'}'),
                Text(
                  'Transport : ${i.transport == 'car' ? 'Car de la structure' : 'Par ses propres moyens'}',
                ),
                if (i.badgeId.isNotEmpty) Text('Badge : ${i.badgeId}'),
                const Divider(),
                Text(
                    '${tr('Versements validés :')} ${i.versementsValides} ${tr('sur')} 6'),
                Text('${tr('Payé :')} ${formaterFcfa(i.montantPaye)}'),
                Text('Restant : ${formaterFcfa(i.montantRestant)}'),
                if (i.prochainVersementNumero != null)
                  Text(
                    'Versement suivant : ${i.prochainVersementNumero}, ${formaterFcfa(i.prochainVersementMontant ?? 0)}',
                  )
                else
                  Text(tr('Versement suivant : aucun, total payé')),
                Text(i.passVisible ? tr('Pass visible.') : tr('Pass masqué.')),
              ],
            ),
            actions: [
              // Modifier et Retirer vivent ici, maquette
              // 1er déc. 2026 : la ligne ne garde que la
              // pastille ou le bouton Scanner QR.
              TextButton(
                onPressed: () {
                  Navigator.of(context).pop();
                  _modifierInscription(i);
                },
                child: Text(tr('Modifier')),
              ),
              TextButton(
                onPressed: () {
                  Navigator.of(context).pop();
                  _retirerInscription(i);
                },
                child: Text(
                  tr('Retirer'),
                  style: const TextStyle(color: Color(0xFFDC2626)),
                ),
              ),
              TextButton(
                onPressed: () => Navigator.of(context).pop(),
                child: Text(tr('Fermer')),
              ),
            ],
          )),
    );
  }

  /// Export CSV des inscriptions du camp, 9 points, point 6.
  Future<void> _exporterInscriptionsCsv() async {
    final lignes = widget.service.inscriptionsCamp;
    final csv = construireCsv(
      [
        tr('Membre'),
        tr('Matricule'),
        tr('Badge'),
        tr('Participants'),
        tr('Hébergement'),
        tr('Repas'),
        tr('Transport'),
        tr('Versements validés'),
        tr('Payé'),
        tr('Restant'),
        tr('Pass visible'),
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
    if (mounted) _message(context, tr('Export fait.'));
  }

  @override
  Widget build(BuildContext context) {
    final service = widget.service;
    final suivi = service.suiviVersements;
    final contenu = !_charge
        ? const Center(child: CircularProgressIndicator())
        : ListView(
            padding: EdgeInsets.fromLTRB(
                20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
            children: [
              _ChoixCamp(
                service: service,
                campId: _campId,
                onChoisir: (v) {
                  _campId = v;
                  _charger();
                },
              ),
              // 3 chiffres en colonnes, maquette 1er déc. 2026 :
              // montants en « F », police JetBrains Mono.
              Card(
                elevation: 0,
                color: Colors.white,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: BorderSide(color: CouleursTheme.ligne(context)),
                ),
                child: Padding(
                  padding: const EdgeInsets.symmetric(
                    vertical: 14,
                    horizontal: 8,
                  ),
                  child: Row(
                    children: [
                      _ChiffreCamp(
                        valeur: formaterMontantF(suivi.totalPaye),
                        libelle: tr('Total payé'),
                      ),
                      _ChiffreCamp(
                        valeur: formaterMontantF(suivi.totalRestant),
                        libelle: tr('Reste à payer'),
                      ),
                      _ChiffreCamp(
                        valeur: '${suivi.passDebloques}',
                        libelle: tr('Pass débloqués'),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: FilledButton(
                      onPressed: _inscrire,
                      child: Text(tr('+ Inscrire')),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: OutlinedButton(
                      onPressed: _campId == null ? null : _scannerInscriptions,
                      child: Text(tr('Scanner QR espèces')),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              if (service.inscriptionsCamp.isEmpty)
                _Vide(tr('Aucune inscription pour ce camp.'))
              else
                for (final i in service.inscriptionsCamp)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Card(
                      elevation: 0,
                      color: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                        side: BorderSide(color: CouleursTheme.ligne(context)),
                      ),
                      // Ligne maquette 1er déc. 2026 : nom,
                      // matricule · badge, pastille « Pass
                      // débloqué » ou bouton « Scanner QR ».
                      // L'établissement n'est pas renvoyé par
                      // le serveur pour un inscrit, le badge
                      // est le second identifiant réel.
                      child: ListTile(
                        title: Text(
                          i.nomComplet,
                          style: const TextStyle(
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        subtitle: Text(
                          [
                            if (i.matricule.isNotEmpty) i.matricule,
                            if (i.badgeId.isNotEmpty) i.badgeId,
                          ].join(' · '),
                        ),
                        trailing: i.passVisible
                            ? Container(
                                padding: const EdgeInsets.symmetric(
                                  horizontal: 10,
                                  vertical: 4,
                                ),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFCCFBF1),
                                  borderRadius: BorderRadius.circular(7),
                                ),
                                child: Text(
                                  tr('Pass débloqué'),
                                  style: const TextStyle(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w800,
                                    color: Color(0xFF0F766E),
                                  ),
                                ),
                              )
                            : OutlinedButton(
                                onPressed: () => _encaisserInscription(i),
                                child: Text(tr('Scanner QR')),
                              ),
                        onTap: () => _detailInscription(i),
                      ),
                    ),
                  ),
              // Export CSV en bas, maquette 1er déc. 2026.
              const SizedBox(height: 8),
              OutlinedButton.icon(
                onPressed: service.inscriptionsCamp.isEmpty
                    ? null
                    : _exporterInscriptionsCsv,
                icon: const Icon(Icons.file_download_outlined),
                label: Text(tr('Exporter CSV')),
              ),
            ],
          );
    if (widget.integre) return _themeBoutonsLot(context, contenu);
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Inscriptions au camp'),
        enfant: contenu,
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
      _message(context, tr('Le contact d’urgence est obligatoire.'));
      return;
    }
    if (!_consentement) {
      _message(context, tr('Le consentement est obligatoire.'));
      return;
    }
    final age = int.tryParse(_age.text.trim());
    if (_age.text.trim().isNotEmpty && age == null) {
      _message(context, tr('L’âge doit être un nombre.'));
      return;
    }
    setState(() => _enCours = true);
    final inscrite = await widget.service.inscrireAuCampAdmin(
      widget.campId,
      {
        if (!widget.personne.externe) 'membre_id': widget.personne.id,
        if (widget.personne.externe) 'personne_externe_id': widget.personne.id,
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
      _message(context, tr('Inscription impossible.'));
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
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: 'Inscrire ${widget.personne.nom}',
        enfant: ListView(
          padding: EdgeInsets.fromLTRB(
              20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
          children: [
            _TitreBloc(tr('01 · Informations personnelles')),
            _champ(_age, tr('Âge'), clavier: TextInputType.number),
            _choix('Sexe', _sexe, const ['Femme', 'Homme'],
                (v) => setState(() => _sexe = v)),
            _champ(_telephone, tr('Téléphone (facultatif)'),
                clavier: TextInputType.phone),
            _champ(_email, tr('E-mail'), clavier: TextInputType.emailAddress),
            _champ(_residence, tr('Lieu de résidence')),
            _TitreBloc(tr('02 · Études et situation professionnelle')),
            _champ(_niveauEtude, tr('Niveau d’étude')),
            _champ(_profession, tr('Profession / fonction')),
            _champ(_structure, tr('Église / structure d’appartenance')),
            _TitreBloc(tr('03 · Informations médicales, confidentielles')),
            _choix(
              tr('Antécédents médicaux'),
              _antecedents,
              const ['Oui', 'Non', 'Ne souhaite pas répondre'],
              (v) => setState(() => _antecedents = v),
            ),
            if (_antecedents == 'Oui')
              _champ(_precisionsMedicales, tr('Précisions')),
            _champ(_allergies, tr('Allergies')),
            _champ(_besoinsMedicaux, tr('Autres besoins')),
            _TitreBloc(tr('04 · Contact en cas d’urgence')),
            _champ(_urgenceNom, tr('Nom du contact *')),
            _choix(
              tr('Lien'),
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
            _champ(_urgenceTelephone, tr('Téléphone du contact *'),
                clavier: TextInputType.phone),
            _TitreBloc(tr('05 · Observations')),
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
              title: Text(
                tr('Je confirme l’exactitude de ces informations et l’usage confidentiel des informations médicales.'),
                style: TextStyle(fontSize: 13),
              ),
            ),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: _enCours ? null : _inscrire,
              child:
                  Text(_enCours ? tr('Inscription…') : tr('Inscrire au camp')),
            ),
          ],
        ),
      ),
    );
  }
}

/// 6. Badges d'un camp : pass visible par inscrit.
/// L'impression HTML des badges de l'ancienne version n'est pas
/// reconstruite dans cette tranche.
class PageBadgesCamp extends StatefulWidget {
  const PageBadgesCamp({
    super.key,
    required this.service,
    this.integre = false,
  });
  final ServiceT18 service;

  /// Vrai dans l'onglet Badges de l'écran Camp : le contenu
  /// seul, sans PageAdmin, l'écran porte déjà la barre.
  final bool integre;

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
    final nomCamp =
        service.evenements.where((e) => e.id == _campId).firstOrNull?.nom;
    final contenu = !_charge
        ? const Center(child: CircularProgressIndicator())
        : ListView(
            padding: EdgeInsets.fromLTRB(
                20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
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
                _Vide(tr('Aucune inscription pour ce camp.'))
              else
                for (final i in service.inscriptionsCamp)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Card(
                      elevation: 0,
                      color: Colors.white,
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(16),
                        side: BorderSide(color: CouleursTheme.ligne(context)),
                      ),
                      // Carte badge, maquette 1er déc. 2026 :
                      // pastille QR, nom, « Pass … · camp »,
                      // pastille QR Actif verte ou En attente
                      // paiement ambre.
                      child: Padding(
                        padding: const EdgeInsets.all(14),
                        child: Row(
                          children: [
                            Container(
                              width: 40,
                              height: 40,
                              decoration: BoxDecoration(
                                color: const Color(0xFFEEF2F9),
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: const Icon(
                                Icons.qr_code_2_outlined,
                                color: PaletteNouvelle.bleuNuit,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    i.nomComplet,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w700,
                                    ),
                                  ),
                                  const SizedBox(height: 2),
                                  Text(
                                    [
                                      if (i.badgeId.isNotEmpty)
                                        'Pass ${i.badgeId}',
                                      if (nomCamp != null) nomCamp,
                                    ].join(' · '),
                                    style: const TextStyle(
                                      fontSize: 12,
                                      color: Colors.black54,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 8),
                            Container(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 10,
                                vertical: 4,
                              ),
                              decoration: BoxDecoration(
                                color: i.passVisible
                                    ? const Color(0xFFCCFBF1)
                                    : const Color(0xFFFEF3C7),
                                borderRadius: BorderRadius.circular(7),
                              ),
                              child: Text(
                                tr(
                                  i.passVisible
                                      ? 'QR Actif'
                                      : 'En attente paiement',
                                ),
                                style: TextStyle(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w800,
                                  color: i.passVisible
                                      ? const Color(0xFF0F766E)
                                      : const Color(0xFFB45309),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
            ],
          );
    if (widget.integre) return _themeBoutonsLot(context, contenu);
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Badges du camp'),
        enfant: contenu,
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
  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: tr('Présences'),
      enfant: _ContenuPresencesAdmin(service: widget.service),
    );
  }
}

/// Contenu de la liste des présences, partagé par
/// PagePresencesAdmin et par l'écran regroupé
/// PagePresencesAttestationsAdmin : chargement, erreur avec
/// réessai, vide explicite, liste groupée par activité.
class _ContenuPresencesAdmin extends StatefulWidget {
  const _ContenuPresencesAdmin({required this.service});
  final ServiceT18 service;

  @override
  State<_ContenuPresencesAdmin> createState() => _ContenuPresencesAdminState();
}

class _ContenuPresencesAdminState extends State<_ContenuPresencesAdmin> {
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
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    if (service.erreurPresences) {
      return Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(
                tr('Les présences ne peuvent pas être chargées pour le moment.'),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
              FilledButton(
                onPressed: _charger,
                child: Text(tr('Réessayer')),
              ),
            ],
          ),
        ),
      );
    }
    if (parActivite.isEmpty) {
      return Center(child: _Vide(tr('Aucune présence scannée.')));
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
          20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
      children: [
        for (final entree in parActivite.entries)
          _Ligne(
            titre: noms[entree.key] ?? tr('Activité'),
            sousTitre: '${entree.value.length} présence(s)',
            trailing: const Icon(Icons.chevron_right),
            onTap: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => PagePresencesActiviteDetail(
                  service: service,
                  activiteId: entree.key,
                  nom: noms[entree.key] ?? tr('Activité'),
                ),
              ),
            ),
          ),
      ],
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
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                if (taux != null)
                  _Ligne(
                    titre: tr('Taux de présence'),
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
                  label: Text(tr('Scanner un QR')),
                ),
                const SizedBox(height: 8),
                if (service.presencesActivite.isEmpty)
                  _Vide(tr('Aucune présence sur cette activité.'))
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
/// Documents de l'Espace structure, version 2, 9 déc. 2026 :
/// double entrée Rédiger / Ajouter et Documents publiés, comme
/// la maquette validée par Axel. La barre du bas de
/// l'application reste inchangée, la barre de la maquette
/// n'est pas reproduite, c'est le cadre du téléphone de la
/// maquette. La sauvegarde automatique du brouillon part
/// 800 ms après la dernière frappe, seulement quand le titre
/// est rempli, et seulement pour un brouillon.
class PageDocumentsAdmin extends StatefulWidget {
  const PageDocumentsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageDocumentsAdmin> createState() => _PageDocumentsAdminState();
}

class _PageDocumentsAdminState extends State<PageDocumentsAdmin>
    with SingleTickerProviderStateMixin {
  static const _tailleMaxFichier = 20 * 1024 * 1024;
  static const _extensionsDocument = ['pdf', 'docx', 'xlsx', 'pptx'];

  var _charge = false;
  late final _controleurOnglets = TabController(length: 2, vsync: this);

  // Formulaire de rédaction.
  final _titre = TextEditingController();
  final _contenu = TextEditingController();
  final _note = TextEditingController();
  String _type = 'Rapport';
  String _signataire = 'Secrétaire général';
  String _visibilite = 'membres';
  var _modeRedaction = true;
  String? _fichierId;
  String _nomFichier = '';
  String? _annexeId;
  String _nomAnnexe = '';
  String? _documentEnCours;
  var _estBrouillonEnCours = true;
  String _etatSynchro = '';
  Timer? _minuteurSynchro;
  var _enregistrement = false;

  // Vue publiés.
  String _recherche = '';
  String _filtre = 'Tous';

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _minuteurSynchro?.cancel();
    _controleurOnglets.dispose();
    _titre.dispose();
    _contenu.dispose();
    _note.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerDocuments();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _supprimer(DocumentStructure d) async {
    final ok = await _confirmer(
      context,
      tr('Retirer ce document'),
      '« ${d.titre} » ne sera plus visible.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerDocument(d.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? tr('Document retiré.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  void _planifierSauvegarde() {
    _minuteurSynchro?.cancel();
    if (!_estBrouillonEnCours || _titre.text.trim().isEmpty) return;
    _minuteurSynchro = Timer(
      const Duration(milliseconds: 800),
      _sauvegarderBrouillon,
    );
  }

  Future<void> _sauvegarderBrouillon() async {
    if (!_estBrouillonEnCours || _titre.text.trim().isEmpty) return;
    setState(() => _etatSynchro = tr('Synchronisation…'));
    final id = await widget.service.enregistrerBrouillon(
      id: _documentEnCours,
      titre: _titre.text.trim(),
      type: _type,
      signataire: _signataire,
      visibilite: _visibilite,
      contenu: _modeRedaction ? _contenu.text.trim() : '',
      note: _note.text.trim(),
      fichierId: _modeRedaction ? null : _fichierId,
      annexeFichierId: _annexeId,
    );
    if (!mounted) return;
    setState(() {
      if (id != null && id.isNotEmpty) {
        _documentEnCours = id;
        _etatSynchro = tr('Brouillon synchronisé');
      } else {
        _etatSynchro = tr('Non synchronisé');
      }
    });
  }

  Future<void> _enregistrerBrouillonManuel() async {
    if (_titre.text.trim().isEmpty) {
      _message(context, tr('Le titre est obligatoire.'));
      return;
    }
    await _sauvegarderBrouillon();
    if (!mounted) return;
    _message(
      context,
      _etatSynchro == tr('Brouillon synchronisé')
          ? tr('Brouillon enregistré.')
          : tr('Enregistrement impossible.'),
    );
  }

  Future<void> _publier() async {
    if (_titre.text.trim().isEmpty) {
      _message(context, tr('Le titre est obligatoire.'));
      return;
    }
    if (!_modeRedaction && (_fichierId == null || _fichierId!.isEmpty)) {
      _message(context, tr('Choisissez un fichier à importer.'));
      return;
    }
    if (_modeRedaction && _contenu.text.trim().isEmpty) {
      _message(context, tr('Rédigez le contenu du document.'));
      return;
    }
    setState(() => _enregistrement = true);
    bool ok;
    if (_documentEnCours != null) {
      ok = await widget.service.modifierDocument(
        id: _documentEnCours!,
        titre: _titre.text.trim(),
        type: _type,
        statut: 'publie',
        signataire: _signataire,
        visibilite: _visibilite,
        contenu: _modeRedaction ? _contenu.text.trim() : '',
        note: _note.text.trim(),
        fichierId: _modeRedaction ? '' : _fichierId,
        annexeFichierId: _annexeId,
      );
    } else {
      ok = await widget.service.publierDocument(
        titre: _titre.text.trim(),
        type: _type,
        statut: 'publie',
        signataire: _signataire,
        visibilite: _visibilite,
        contenu: _modeRedaction ? _contenu.text.trim() : '',
        note: _note.text.trim(),
        fichierId: _modeRedaction ? null : _fichierId,
        annexeFichierId: _annexeId,
      );
    }
    if (!mounted) return;
    setState(() => _enregistrement = false);
    _message(
      context,
      ok ? tr('Document publié.') : tr('Publication impossible.'),
    );
    if (ok) {
      _reinitialiserFormulaire();
      _controleurOnglets.animateTo(1);
    }
  }

  void _reinitialiserFormulaire() {
    _minuteurSynchro?.cancel();
    _titre.clear();
    _contenu.clear();
    _note.clear();
    setState(() {
      _type = 'Rapport';
      _signataire = 'Secrétaire général';
      _visibilite = 'membres';
      _modeRedaction = true;
      _fichierId = null;
      _nomFichier = '';
      _annexeId = null;
      _nomAnnexe = '';
      _documentEnCours = null;
      _estBrouillonEnCours = true;
      _etatSynchro = '';
    });
  }

  Future<void> _modifier(DocumentStructure d) async {
    final detail = await widget.service.chargerDocument(d.id);
    if (!mounted) return;
    final doc = detail ?? d;
    _minuteurSynchro?.cancel();
    _titre.text = doc.titre;
    _contenu.text = doc.contenu;
    _note.text = doc.note;
    setState(() {
      _type = typesDocument.contains(doc.type) ? doc.type : 'Rapport';
      _signataire = signatairesDocument.contains(doc.signataire)
          ? doc.signataire
          : 'Secrétaire général';
      _visibilite = doc.visibilite == 'bureau' ? 'bureau' : 'membres';
      _modeRedaction = !doc.aFichier || doc.estRedige;
      _fichierId = doc.fichierId.isEmpty ? null : doc.fichierId;
      _nomFichier = doc.nomFichier;
      _annexeId = doc.annexeFichierId.isEmpty ? null : doc.annexeFichierId;
      _nomAnnexe = doc.annexeNom;
      _documentEnCours = doc.id;
      _estBrouillonEnCours = doc.estBrouillon;
      _etatSynchro = '';
    });
    _controleurOnglets.animateTo(0);
  }

  Future<void> _choisirFichierImport() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: _extensionsDocument,
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > _tailleMaxFichier) {
      _message(context, tr('Fichier trop volumineux (20 Mo maximum).'));
      return;
    }
    final id = await widget.service.televerserDocument(octets, fichier.name);
    if (!mounted) return;
    if (id == null) {
      _message(context, tr('Téléversement impossible.'));
      return;
    }
    setState(() {
      _fichierId = id;
      _nomFichier = fichier.name;
    });
    _planifierSauvegarde();
  }

  Future<void> _choisirAnnexe() async {
    final result = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: _extensionsDocument,
      withData: true,
    );
    if (result == null || result.files.isEmpty || !mounted) return;
    final fichier = result.files.single;
    final octets = fichier.bytes;
    if (octets == null || octets.isEmpty) {
      _message(context, tr('Impossible de lire ce fichier.'));
      return;
    }
    if (octets.length > _tailleMaxFichier) {
      _message(context, tr('Fichier trop volumineux (20 Mo maximum).'));
      return;
    }
    final id = await widget.service.televerserAnnexe(octets, fichier.name);
    if (!mounted) return;
    if (id == null) {
      _message(context, tr('Téléversement impossible.'));
      return;
    }
    setState(() {
      _annexeId = id;
      _nomAnnexe = fichier.name;
    });
    _planifierSauvegarde();
  }

  void _appliquerModele() async {
    if (_contenu.text.trim().isNotEmpty) {
      final ok = await _confirmer(
        context,
        tr('Appliquer le modèle'),
        tr('Le contenu rédigé sera remplacé par le modèle.'),
      );
      if (!ok) return;
    }
    _contenu.text = modeleDocument(_type);
    _planifierSauvegarde();
  }

  void _insererDebutLigne(String marqueur) {
    final texte = _contenu.text;
    var curseur =
        _contenu.selection.isValid ? _contenu.selection.start : texte.length;
    curseur = curseur.clamp(0, texte.length);
    final debutLigne = texte.lastIndexOf('\n', curseur - 1) + 1;
    final nouveau =
        texte.substring(0, debutLigne) + marqueur + texte.substring(debutLigne);
    _contenu.value = TextEditingValue(
      text: nouveau,
      selection: TextSelection.collapsed(offset: curseur + marqueur.length),
    );
    _planifierSauvegarde();
  }

  void _entourerSelection(String avant, String apres) {
    final texte = _contenu.text;
    final sel = _contenu.selection;
    if (!sel.isValid || sel.isCollapsed) {
      final curseur = sel.isValid ? sel.start : texte.length;
      final nouveau = texte.substring(0, curseur) +
          avant +
          apres +
          texte.substring(curseur);
      _contenu.value = TextEditingValue(
        text: nouveau,
        selection: TextSelection.collapsed(offset: curseur + avant.length),
      );
    } else {
      final nouveau = texte.substring(0, sel.start) +
          avant +
          texte.substring(sel.start, sel.end) +
          apres +
          texte.substring(sel.end);
      _contenu.value = TextEditingValue(
        text: nouveau,
        selection: TextSelection.collapsed(
          offset: sel.end + avant.length + apres.length,
        ),
      );
    }
    _planifierSauvegarde();
  }

  int _nombreMots() =>
      _contenu.text.split(RegExp(r'\s+')).where((m) => m.isNotEmpty).length;

  List<DocumentStructure> _documentsFiltres() {
    final recherche = _recherche.trim().toLowerCase();
    return [
      for (final d in widget.service.documents)
        if (_filtre == 'Tous' ||
            (_filtre == 'Brouillons' && d.estBrouillon) ||
            _filtre == d.type)
          if (recherche.isEmpty ||
              d.titre.toLowerCase().contains(recherche) ||
              d.type.toLowerCase().contains(recherche) ||
              d.signataire.toLowerCase().contains(recherche))
            d,
    ];
  }

  Future<void> _ouvrirLecture(DocumentStructure d) async {
    final detail = await widget.service.chargerDocument(d.id);
    if (!mounted) return;
    final doc = detail ?? d;
    await widget.service.enregistrerVue(d.id);
    if (!mounted) return;
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      builder: (context) => SizedBox(
        height: MediaQuery.sizeOf(context).height * 0.92,
        child: _FeuilleLectureDocument(
          service: widget.service,
          document: doc,
          onModifier: (doc) => _modifier(doc),
          onPublie: (doc) async {
            final ok = await widget.service.publierBrouillon(doc.id);
            if (!mounted) return;
            _message(
              context,
              ok ? tr('Document publié.') : tr('Publication impossible.'),
            );
            if (ok) setState(() {});
          },
        ),
      ),
    );
    if (mounted) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final documents = widget.service.documents;
    final enEchec = widget.service.erreurDocuments;
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Documents'),
        bas: PreferredSize(
          preferredSize: const Size.fromHeight(62),
          child: Container(
            height: 62,
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: _ongletsPilule(
              context: context,
              controleur: _controleurOnglets,
              onglets: [
                Tab(text: tr('Rédiger / Ajouter')),
                Tab(
                  text: '${tr('Documents publiés')} (${documents.length})',
                ),
              ],
            ),
          ),
        ),
        enfant: !_charge
            ? const Center(child: CircularProgressIndicator())
            : enEchec
                ? Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            tr(
                              'Les documents ne peuvent pas être chargés pour le moment.',
                            ),
                            textAlign: TextAlign.center,
                          ),
                          const SizedBox(height: 12),
                          FilledButton(
                            onPressed: _charger,
                            child: Text(tr('Réessayer')),
                          ),
                        ],
                      ),
                    ),
                  )
                : TabBarView(
                    controller: _controleurOnglets,
                    children: [
                      _vueRediger(),
                      _vuePublies(),
                    ],
                  ),
      ),
    );
  }

  Widget _vueRediger() {
    return ListView(
      padding: EdgeInsets.fromLTRB(
        20,
        20,
        20,
        32 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        Card(
          elevation: 0,
          color: CouleursTheme.carte(context),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
            side: BorderSide(color: CouleursTheme.ligne(context)),
          ),
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        _documentEnCours == null
                            ? tr('Nouveau document')
                            : tr('Modifier le document'),
                        style: const TextStyle(
                          fontSize: 17,
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ),
                    if (_etatSynchro.isNotEmpty)
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: 9,
                          vertical: 4,
                        ),
                        decoration: BoxDecoration(
                          color: CouleursTheme.pastille(context),
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text(
                          _etatSynchro,
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: CouleursTheme.doux(context),
                          ),
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  tr(
                    'Création d’un document officiel pour le Bureau national.',
                  ),
                  style: TextStyle(
                    fontSize: 13.5,
                    color: CouleursTheme.doux(context),
                  ),
                ),
                const SizedBox(height: 14),
                TextField(
                  controller: _titre,
                  onChanged: (_) => _planifierSauvegarde(),
                  decoration: InputDecoration(
                    labelText: tr('Titre du document'),
                    hintText: tr('Rapport d’activité 2026'),
                  ),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  value: _type,
                  isExpanded: true,
                  decoration: InputDecoration(labelText: tr('Type')),
                  items: [
                    for (final t in typesDocument)
                      DropdownMenuItem(
                        value: t,
                        child: Row(
                          children: [
                            Container(
                              width: 10,
                              height: 10,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                color: Color(
                                  couleursTypeDocument[t]!.$1,
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            Text(tr(t)),
                          ],
                        ),
                      ),
                  ],
                  onChanged: (v) {
                    if (v == null) return;
                    setState(() => _type = v);
                    _planifierSauvegarde();
                  },
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        value: _signataire,
                        isExpanded: true,
                        decoration: InputDecoration(
                          labelText: tr('Signataire / Rôle'),
                        ),
                        items: [
                          for (final s in signatairesDocument)
                            DropdownMenuItem(
                              value: s,
                              child: Text(tr(s)),
                            ),
                        ],
                        onChanged: (v) {
                          if (v == null) return;
                          setState(() => _signataire = v);
                          _planifierSauvegarde();
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: DropdownButtonFormField<String>(
                        value: _visibilite,
                        isExpanded: true,
                        decoration:
                            InputDecoration(labelText: tr('Visibilité')),
                        items: [
                          DropdownMenuItem(
                            value: 'membres',
                            child: Text(tr('Membres')),
                          ),
                          DropdownMenuItem(
                            value: 'bureau',
                            child: Text(tr('Bureau')),
                          ),
                        ],
                        onChanged: (v) {
                          if (v == null) return;
                          setState(() => _visibilite = v);
                          _planifierSauvegarde();
                        },
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                SegmentedButton<bool>(
                  segments: [
                    ButtonSegment(
                      value: true,
                      label: Text(tr('Rédiger dans l’app')),
                    ),
                    ButtonSegment(
                      value: false,
                      label: Text(tr('Importer un fichier')),
                    ),
                  ],
                  selected: {_modeRedaction},
                  onSelectionChanged: (v) {
                    setState(() => _modeRedaction = v.first);
                    _planifierSauvegarde();
                  },
                ),
                if (_modeRedaction) ...[
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      _BoutonOutil(
                        label: 'H2',
                        onPressed: () => _insererDebutLigne('## '),
                      ),
                      _BoutonOutil(
                        label: 'B',
                        gras: true,
                        onPressed: () => _entourerSelection('**', '**'),
                      ),
                      _BoutonOutil(
                        label: 'I',
                        italique: true,
                        onPressed: () => _entourerSelection('_', '_'),
                      ),
                      _BoutonOutil(
                        label: '•',
                        onPressed: () => _insererDebutLigne('- '),
                      ),
                      _BoutonOutil(
                        label: tr('Décision'),
                        onPressed: () =>
                            _insererDebutLigne('> DÉCISION ADOPTÉE : '),
                      ),
                      _BoutonOutil(
                        label: tr('Modèle'),
                        onPressed: _appliquerModele,
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  TextField(
                    controller: _contenu,
                    onChanged: (_) => _planifierSauvegarde(),
                    minLines: 8,
                    maxLines: 14,
                    decoration: InputDecoration(
                      hintText: tr('Rédigez le document…'),
                      border: const OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 6),
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          '${_nombreMots()} ${tr('mots')}',
                          style: TextStyle(
                            fontSize: 12.5,
                            color: CouleursTheme.doux(context),
                          ),
                        ),
                      ),
                      Flexible(
                        child: Text(
                          tr('Mise en page PDF automatique'),
                          overflow: TextOverflow.ellipsis,
                          style: TextStyle(
                            fontSize: 12.5,
                            color: CouleursTheme.doux(context),
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(
                    tr('Pièce jointe ou annexe (facultatif)'),
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _choisirAnnexe,
                          child: Text(tr('Joindre')),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _choisirAnnexe,
                          child: Text(tr('+ Feuille présence')),
                        ),
                      ),
                    ],
                  ),
                  if (_annexeId != null) ...[
                    const SizedBox(height: 8),
                    _CarteFichier(
                      nom: _nomAnnexe,
                      onRetirer: () {
                        setState(() {
                          _annexeId = null;
                          _nomAnnexe = '';
                        });
                        _planifierSauvegarde();
                      },
                    ),
                  ],
                ] else ...[
                  const SizedBox(height: 12),
                  InkWell(
                    onTap: _choisirFichierImport,
                    borderRadius: BorderRadius.circular(16),
                    child: Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        border: Border.all(
                          color: CouleursTheme.ligne(context),
                        ),
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Column(
                        children: [
                          const Icon(Icons.upload_file_outlined, size: 32),
                          const SizedBox(height: 8),
                          Text(
                            tr('Choisir un fichier'),
                            style: const TextStyle(
                              fontWeight: FontWeight.w700,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            tr('PDF, Word, tableur, 20 Mo maximum'),
                            style: TextStyle(
                              fontSize: 13,
                              color: CouleursTheme.doux(context),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                  if (_fichierId != null) ...[
                    const SizedBox(height: 8),
                    _CarteFichier(
                      nom: _nomFichier,
                      onRetirer: () {
                        setState(() {
                          _fichierId = null;
                          _nomFichier = '';
                        });
                        _planifierSauvegarde();
                      },
                    ),
                  ],
                  const SizedBox(height: 12),
                  TextField(
                    controller: _note,
                    onChanged: (_) => _planifierSauvegarde(),
                    decoration: InputDecoration(
                      labelText: tr(
                        'Note d’accompagnement (facultatif)',
                      ),
                    ),
                  ),
                ],
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton(
                        onPressed: _enregistrement
                            ? null
                            : _enregistrerBrouillonManuel,
                        child: Text(tr('Enregistrer brouillon')),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: FilledButton(
                        onPressed: _enregistrement ? null : _publier,
                        child: Text(tr('Publier le document')),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _vuePublies() {
    final filtres = _documentsFiltres();
    return ListView(
      padding: EdgeInsets.fromLTRB(
        20,
        20,
        20,
        32 + MediaQuery.paddingOf(context).bottom,
      ),
      children: [
        TextField(
          onChanged: (v) => setState(() => _recherche = v),
          decoration: InputDecoration(
            hintText: tr('Rechercher un document…'),
            prefixIcon: const Icon(Icons.search),
          ),
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            for (final f in ['Tous', 'Brouillons', ...typesDocument])
              ChoiceChip(
                label: Text(tr(f)),
                selected: _filtre == f,
                onSelected: (_) => setState(() => _filtre = f),
              ),
          ],
        ),
        const SizedBox(height: 12),
        Text(
          '${filtres.length} ${tr('documents')}',
          style: TextStyle(
            fontSize: 13.5,
            color: CouleursTheme.doux(context),
          ),
        ),
        const SizedBox(height: 8),
        if (filtres.isEmpty)
          _CarteVide(tr('Aucun document pour le moment.'))
        else
          for (final d in filtres) ...[
            _carteDocument(d),
            const SizedBox(height: 8),
          ],
        const SizedBox(height: 12),
        OutlinedButton(
          onPressed: () => _controleurOnglets.animateTo(0),
          child: Text(tr('Nouveau document')),
        ),
      ],
    );
  }

  Widget _carteDocument(DocumentStructure d) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(16),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: InkWell(
        onTap: () => _ouvrirLecture(d),
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  _BadgeTypeDocument(d.type),
                  const SizedBox(width: 8),
                  _PastilleStatutDocument(brouillon: d.estBrouillon),
                  const Spacer(),
                  IconButton(
                    icon: const Icon(Icons.delete_outlined),
                    onPressed: () => _supprimer(d),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                d.titre,
                style: const TextStyle(
                  fontSize: 16,
                  fontWeight: FontWeight.w700,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                [
                  if (d.ref.isNotEmpty) d.ref,
                  tr(d.signataire),
                  _dateCourteDocument(d.publieLe),
                ].where((e) => e.isNotEmpty).join(' · '),
                style: TextStyle(
                  fontSize: 13,
                  color: CouleursTheme.doux(context),
                ),
              ),
              const SizedBox(height: 4),
              Row(
                children: [
                  Flexible(
                    child: Text(
                      d.visibilite == 'bureau'
                          ? tr('Bureau national')
                          : tr('Tous les membres'),
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 13,
                        color: CouleursTheme.doux(context),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    '${tr('Vu par')} ${d.vues} ${tr('membres')}',
                    style: TextStyle(
                      fontSize: 13,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ],
              ),
              if (d.aAnnexe) ...[
                const SizedBox(height: 4),
                Text(
                  '${tr('Annexe')} : ${d.annexeNom}',
                  style: TextStyle(
                    fontSize: 13,
                    color: CouleursTheme.doux(context),
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

/// Bouton de la barre d'outils de l'éditeur de document.
class _BoutonOutil extends StatelessWidget {
  const _BoutonOutil({
    required this.label,
    this.gras = false,
    this.italique = false,
    required this.onPressed,
  });
  final String label;
  final bool gras;
  final bool italique;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    return OutlinedButton(
      onPressed: onPressed,
      style: OutlinedButton.styleFrom(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        minimumSize: Size.zero,
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
      ),
      child: Text(
        label,
        style: TextStyle(
          fontWeight: gras ? FontWeight.w800 : FontWeight.w600,
          fontStyle: italique ? FontStyle.italic : FontStyle.normal,
        ),
      ),
    );
  }
}

/// Carte d'un fichier choisi, import ou annexe, avec Retirer.
class _CarteFichier extends StatelessWidget {
  const _CarteFichier({required this.nom, required this.onRetirer});
  final String nom;
  final VoidCallback onRetirer;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        leading: const Icon(Icons.insert_drive_file_outlined),
        title: Text(nom),
        trailing: TextButton(
          onPressed: onRetirer,
          child: Text(tr('Retirer')),
        ),
      ),
    );
  }
}

/// Badge du type d'un document, couleurs de la maquette.
class _BadgeTypeDocument extends StatelessWidget {
  const _BadgeTypeDocument(this.type);
  final String type;

  @override
  Widget build(BuildContext context) {
    final c = couleursTypeDocument[type] ?? couleursTypeDocument['Autre']!;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
      decoration: BoxDecoration(
        color: Color(c.$2),
        borderRadius: BorderRadius.circular(999),
        border: Border.all(color: Color(c.$1)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: 7,
            height: 7,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: Color(c.$1),
            ),
          ),
          const SizedBox(width: 6),
          Text(
            tr(type),
            style: TextStyle(
              fontSize: 12,
              fontWeight: FontWeight.w600,
              color: Color(c.$3),
            ),
          ),
        ],
      ),
    );
  }
}

/// Pastille Publié ou Brouillon d'un document.
class _PastilleStatutDocument extends StatelessWidget {
  const _PastilleStatutDocument({required this.brouillon});
  final bool brouillon;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
      decoration: BoxDecoration(
        color: brouillon
            ? CouleursTheme.fondDoux(context)
            : const Color(0xFFECFDF5),
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(
        brouillon ? tr('Brouillon') : tr('Publié'),
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: brouillon
              ? CouleursTheme.orTexte(context)
              : const Color(0xFF065F46),
        ),
      ),
    );
  }
}

/// Date courte « 6 déc. 2026 », comme la feuille de création.
String _dateCourteDocument(DateTime? d) {
  if (d == null) return '';
  const mois = [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ];
  return '${d.day} ${tr(mois[d.month - 1])} ${d.year}';
}

/// Blocs du contenu rédigé, rendus depuis les marqueurs.
List<Widget> _blocsContenuDocument(String contenu, BuildContext context) {
  return [
    for (final bloc in decouperContenuDocument(contenu))
      switch (bloc.kind) {
        'h2' => Padding(
            padding: const EdgeInsets.only(top: 12, bottom: 6),
            child: Text(
              bloc.texte,
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context),
              ),
            ),
          ),
        'puce' => Padding(
            padding: const EdgeInsets.only(bottom: 4),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('•  '),
                Expanded(child: _texteRicheDocument(bloc.texte)),
              ],
            ),
          ),
        'decision' => Container(
            width: double.infinity,
            margin: const EdgeInsets.symmetric(vertical: 8),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: const Color(0xFFFDF8EC),
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: PaletteNouvelle.or),
            ),
            child: Text.rich(
              TextSpan(
                children: [
                  const TextSpan(
                    text: 'DÉCISION ADOPTÉE : ',
                    style: TextStyle(
                      fontWeight: FontWeight.w800,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                  ),
                  ..._porteesRichesDocument(bloc.texte),
                ],
                style: const TextStyle(
                  fontSize: 14.5,
                  color: PaletteNouvelle.bleuNuit,
                ),
              ),
            ),
          ),
        _ => Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: _texteRicheDocument(bloc.texte),
          ),
      },
  ];
}

/// Texte riche d'une ligne, gras et italique depuis les
/// marqueurs, style de base du thème.
Widget _texteRicheDocument(String texte) {
  return Text.rich(
    TextSpan(
      children: _porteesRichesDocument(texte),
      style: const TextStyle(fontSize: 15, height: 1.5),
    ),
  );
}

List<TextSpan> _porteesRichesDocument(String texte) {
  return [
    for (final s in decouperRiche(texte))
      TextSpan(
        text: s.texte,
        style: TextStyle(
          fontWeight: s.gras ? FontWeight.w700 : null,
          fontStyle: s.italique ? FontStyle.italic : null,
        ),
      ),
  ];
}

/// Feuille de lecture d'un document, version 2 : bascule
/// Lecture mobile et Aperçu PDF officiel, boutons Publier
/// maintenant, Télécharger PDF, Modifier.
class _FeuilleLectureDocument extends StatefulWidget {
  const _FeuilleLectureDocument({
    required this.service,
    required this.document,
    required this.onModifier,
    required this.onPublie,
  });
  final ServiceT18 service;
  final DocumentStructure document;
  final void Function(DocumentStructure doc) onModifier;
  final Future<void> Function(DocumentStructure doc) onPublie;

  @override
  State<_FeuilleLectureDocument> createState() =>
      _FeuilleLectureDocumentState();
}

class _FeuilleLectureDocumentState extends State<_FeuilleLectureDocument> {
  var _modeApercuPdf = false;
  late DocumentStructure _doc = widget.document;

  Future<void> _telecharger() async {
    List<int>? octets;
    String nom;
    String mime;
    if (_doc.estRedige) {
      octets = await widget.service.telechargerDocumentPdf(_doc.id);
      nom = 'document-${_doc.ref.isEmpty ? _doc.id : _doc.ref}.pdf';
      mime = 'application/pdf';
    } else if (_doc.aFichier) {
      octets = await widget.service.telechargerDocumentFichier(_doc.id);
      nom = _doc.nomFichier.isEmpty ? 'document-${_doc.id}' : _doc.nomFichier;
      mime = _doc.mime.isEmpty ? 'application/octet-stream' : _doc.mime;
    } else {
      return;
    }
    if (!mounted) return;
    if (octets == null) {
      _message(context, tr('Téléchargement impossible.'));
      return;
    }
    await downloadBytesFile(nom, octets, mime);
  }

  Future<void> _telechargerAnnexe() async {
    final octets = await widget.service.telechargerDocumentAnnexe(_doc.id);
    if (!mounted) return;
    if (octets == null) {
      _message(context, tr('Téléchargement impossible.'));
      return;
    }
    await downloadBytesFile(
      _doc.annexeNom.isEmpty ? 'annexe' : _doc.annexeNom,
      octets,
      'application/octet-stream',
    );
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: Column(
        children: [
          const SizedBox(height: 8),
          Container(
            width: 40,
            height: 4,
            decoration: BoxDecoration(
              color: CouleursTheme.ligne(context),
              borderRadius: BorderRadius.circular(999),
            ),
          ),
          const SizedBox(height: 12),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 16),
            child: SegmentedButton<bool>(
              segments: [
                ButtonSegment(
                  value: false,
                  label: Text(tr('Lecture mobile')),
                ),
                ButtonSegment(
                  value: true,
                  label: Text(tr('Aperçu PDF officiel')),
                ),
              ],
              selected: {_modeApercuPdf},
              onSelectionChanged: (v) =>
                  setState(() => _modeApercuPdf = v.first),
            ),
          ),
          const SizedBox(height: 8),
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.fromLTRB(20, 8, 20, 24),
              child: _modeApercuPdf ? _apercuPdf() : _lectureMobile(),
            ),
          ),
          Padding(
            padding: EdgeInsets.fromLTRB(
              20,
              0,
              20,
              16 + MediaQuery.paddingOf(context).bottom,
            ),
            child: Row(
              children: [
                if (_doc.estBrouillon) ...[
                  Expanded(
                    child: FilledButton(
                      onPressed: () async {
                        await widget.onPublie(_doc);
                        if (mounted) Navigator.of(context).pop();
                      },
                      child: Text(tr('Publier maintenant')),
                    ),
                  ),
                  const SizedBox(width: 12),
                ],
                Expanded(
                  child: OutlinedButton(
                    onPressed: _telecharger,
                    child: Text(tr('Télécharger PDF')),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: OutlinedButton(
                    onPressed: () {
                      Navigator.of(context).pop();
                      widget.onModifier(_doc);
                    },
                    child: Text(tr('Modifier')),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _lectureMobile() {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 8,
          children: [
            _BadgeTypeDocument(_doc.type),
            _PastilleStatutDocument(brouillon: _doc.estBrouillon),
          ],
        ),
        const SizedBox(height: 12),
        Text(
          _doc.titre,
          style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800),
        ),
        const SizedBox(height: 6),
        Text(
          [
            if (_doc.ref.isNotEmpty) _doc.ref,
            tr(_doc.signataire),
            _dateCourteDocument(_doc.publieLe),
            _doc.visibilite == 'bureau'
                ? tr('Bureau national')
                : tr('Tous les membres'),
          ].where((e) => e.isNotEmpty).join(' · '),
          style: TextStyle(
            fontSize: 13,
            color: CouleursTheme.doux(context),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          '${tr('Vu par')} ${_doc.vues} ${tr('membres')}',
          style: TextStyle(
            fontSize: 13,
            color: CouleursTheme.doux(context),
          ),
        ),
        if (_doc.aAnnexe) ...[
          const SizedBox(height: 12),
          Card(
            elevation: 0,
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            child: ListTile(
              leading: const Icon(Icons.insert_drive_file_outlined),
              title: Text(_doc.annexeNom),
              trailing: IconButton(
                icon: const Icon(Icons.download_outlined),
                onPressed: _telechargerAnnexe,
              ),
            ),
          ),
        ],
        const SizedBox(height: 12),
        if (_doc.estRedige) ..._blocsContenuDocument(_doc.contenu, context),
        if (!_doc.estRedige && _doc.aFichier)
          Card(
            elevation: 0,
            color: CouleursTheme.carte(context),
            margin: EdgeInsets.zero,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(12),
              side: BorderSide(color: CouleursTheme.ligne(context)),
            ),
            child: ListTile(
              leading: const Icon(Icons.insert_drive_file_outlined),
              title: Text(
                _doc.nomFichier.isEmpty
                    ? tr('Fichier importé')
                    : _doc.nomFichier,
              ),
              trailing: IconButton(
                icon: const Icon(Icons.download_outlined),
                onPressed: _telecharger,
              ),
            ),
          ),
        if (!_doc.estRedige && !_doc.aFichier && _doc.lien.isNotEmpty)
          Text(
            _doc.lien,
            style: TextStyle(
              fontSize: 14,
              color: CouleursTheme.orTexte(context),
            ),
          ),
      ],
    );
  }

  Widget _apercuPdf() {
    return Container(
      width: double.infinity,
      color: Colors.white,
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'CONNEXION PROPHÉTIQUE',
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w800,
              color: Color(0xFF084FAE),
            ),
          ),
          const Text(
            'BUREAU NATIONAL',
            style: TextStyle(fontSize: 10, color: Color(0xFF64748B)),
          ),
          const SizedBox(height: 8),
          Container(height: 2, color: const Color(0xFF0B5ED7)),
          const SizedBox(height: 12),
          Text(
            '${tr(_doc.type)}  ·  ${tr('Réf')} ${_doc.ref}  ·  ${_dateCourteDocument(_doc.publieLe)}  ·  ${_doc.visibilite == 'bureau' ? tr('Bureau national') : tr('Tous les membres')}',
            style: const TextStyle(fontSize: 11, color: Color(0xFF084FAE)),
          ),
          const SizedBox(height: 12),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              border: Border.all(color: const Color(0xFF0B5ED7)),
            ),
            child: Text(
              _doc.titre,
              style: const TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: Color(0xFF084FAE),
              ),
            ),
          ),
          const SizedBox(height: 4),
          ..._blocsContenuDocument(_doc.contenu, context),
          if (_doc.aAnnexe) ...[
            const SizedBox(height: 8),
            Text(
              '${tr('Annexe')} : ${_doc.annexeNom}',
              style: const TextStyle(fontSize: 10, color: Color(0xFF64748B)),
            ),
          ],
          const SizedBox(height: 24),
          Text(
            '${tr('Signataire')} : ${tr(_doc.signataire)}',
            style: const TextStyle(
              fontSize: 11,
              fontWeight: FontWeight.w700,
              color: Color(0xFF084FAE),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            tr('Cachet numérique vérifié'),
            style: const TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.w700,
              color: Color(0xFF78580F),
            ),
          ),
          const SizedBox(height: 4),
          Text(
            '${tr('Réf')} ${_doc.ref} · Connexion Prophétique, Bureau national',
            style: const TextStyle(fontSize: 9, color: Color(0xFF64748B)),
          ),
        ],
      ),
    );
  }
}

/// 8 bis. Dictionnaire et personnages bibliques, 9 déc. 2026,
/// maquette validée : deux formulaires, liste du contenu
/// serveur avec dates. Publication immédiate, pas d'état
/// En attente. Toucher une ligne charge ses valeurs dans le
/// formulaire pour la modifier, sans jamais inventer de texte.
class PageDictionnaireAdmin extends StatefulWidget {
  const PageDictionnaireAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PageDictionnaireAdmin> createState() => _PageDictionnaireAdminState();
}

class _PageDictionnaireAdminState extends State<PageDictionnaireAdmin> {
  var _charge = false;

  final _mot = TextEditingController();
  String _langueMot = 'Grec';
  final _translitterationMot = TextEditingController();
  final _ecritureMot = TextEditingController();
  final _definitionMot = TextEditingController();
  final _referenceMot = TextEditingController();
  final _strongMot = TextEditingController();
  final _livreMot = TextEditingController();
  String? _motEnCours;

  final _nomPerso = TextEditingController();
  final _periodePerso = TextEditingController();
  final _livrePerso = TextEditingController();
  final _resumePerso = TextEditingController();
  final _leconPerso = TextEditingController();
  final _referencePerso = TextEditingController();
  bool _ancienPerso = true;
  bool _femmePerso = false;
  String? _persoEnCours;
  Map<String, dynamic>? _detailPersoEnCours;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _mot.dispose();
    _translitterationMot.dispose();
    _ecritureMot.dispose();
    _definitionMot.dispose();
    _referenceMot.dispose();
    _strongMot.dispose();
    _livreMot.dispose();
    _nomPerso.dispose();
    _periodePerso.dispose();
    _livrePerso.dispose();
    _resumePerso.dispose();
    _leconPerso.dispose();
    _referencePerso.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerDictionnaireAdmin();
    if (mounted) setState(() => _charge = true);
  }

  String _dateCourte(DateTime date) => '${date.day}/${date.month}/${date.year}';

  void _viderFormulaireMot() {
    _mot.clear();
    _langueMot = 'Grec';
    _translitterationMot.clear();
    _ecritureMot.clear();
    _definitionMot.clear();
    _referenceMot.clear();
    _strongMot.clear();
    _livreMot.clear();
    _motEnCours = null;
  }

  void _viderFormulairePerso() {
    _nomPerso.clear();
    _periodePerso.clear();
    _livrePerso.clear();
    _resumePerso.clear();
    _leconPerso.clear();
    _referencePerso.clear();
    _ancienPerso = true;
    _femmePerso = false;
    _persoEnCours = null;
    _detailPersoEnCours = null;
  }

  Future<void> _enregistrerMot() async {
    if (_mot.text.trim().isEmpty || _definitionMot.text.trim().isEmpty) {
      _message(context, tr('Indiquez le mot et sa définition.'));
      return;
    }
    final id = _motEnCours;
    final ok = id == null
        ? await widget.service.publierMotDictionnaire(
            mot: _mot.text.trim(),
            langueOrigine: _langueMot,
            translitteration: _translitterationMot.text.trim(),
            ecritureOriginale: _ecritureMot.text.trim(),
            definition: _definitionMot.text.trim(),
            reference: _referenceMot.text.trim(),
            strong: _strongMot.text.trim(),
            livre: _livreMot.text.trim(),
          )
        : await widget.service.modifierMotDictionnaire(
            id,
            mot: _mot.text.trim(),
            langueOrigine: _langueMot,
            translitteration: _translitterationMot.text.trim(),
            ecritureOriginale: _ecritureMot.text.trim(),
            definition: _definitionMot.text.trim(),
            reference: _referenceMot.text.trim(),
            strong: _strongMot.text.trim(),
            livre: _livreMot.text.trim(),
          );
    if (!mounted) return;
    _message(
      context,
      ok
          ? tr('Mot enregistré sur le serveur.')
          : tr('Enregistrement impossible.'),
    );
    if (ok) setState(_viderFormulaireMot);
  }

  Future<void> _enregistrerPerso() async {
    if (_nomPerso.text.trim().isEmpty || _resumePerso.text.trim().isEmpty) {
      _message(context, tr('Indiquez le nom et le résumé d’étude.'));
      return;
    }
    final id = _persoEnCours;
    final ok = id == null
        ? await widget.service.publierPersonnageBiblique(
            nom: _nomPerso.text.trim(),
            periode: _periodePerso.text.trim(),
            livrePrincipal: _livrePerso.text.trim(),
            resume: _resumePerso.text.trim(),
            lecon: _leconPerso.text.trim(),
            reference: _referencePerso.text.trim(),
            ancienTestament: _ancienPerso,
            femme: _femmePerso,
          )
        : await widget.service.modifierPersonnageBiblique(
            id,
            nom: _nomPerso.text.trim(),
            periode: _periodePerso.text.trim(),
            livrePrincipal: _livrePerso.text.trim(),
            resume: _resumePerso.text.trim(),
            lecon: _leconPerso.text.trim(),
            detail: _detailPersoEnCours,
            reference: _referencePerso.text.trim(),
            ancienTestament: _ancienPerso,
            femme: _femmePerso,
          );
    if (!mounted) return;
    _message(
      context,
      ok
          ? tr('Personnage enregistré sur le serveur.')
          : tr('Enregistrement impossible.'),
    );
    if (ok) setState(_viderFormulairePerso);
  }

  void _chargerMot(MotDictionnaire mot) {
    setState(() {
      _mot.text = mot.mot;
      _langueMot = mot.langueOrigine.isEmpty ? 'Grec' : mot.langueOrigine;
      _translitterationMot.text = mot.translitteration;
      _ecritureMot.text = mot.ecritureOriginale;
      _definitionMot.text = mot.definition;
      _referenceMot.text = mot.reference;
      _strongMot.text = mot.strong;
      _livreMot.text = mot.livre;
      _motEnCours = mot.id;
    });
  }

  void _chargerPerso(PersonnageBiblique personnage) {
    setState(() {
      _nomPerso.text = personnage.nom;
      _periodePerso.text = personnage.periode;
      _livrePerso.text = personnage.livrePrincipal;
      _resumePerso.text = personnage.resume;
      _leconPerso.text = personnage.lecon;
      _referencePerso.text = personnage.reference;
      _ancienPerso = personnage.ancienTestament;
      _femmePerso = personnage.femme;
      _persoEnCours = personnage.id;
      _detailPersoEnCours = personnage.detail;
    });
  }

  Future<void> _supprimerMot(MotDictionnaire mot) async {
    final ok = await _confirmer(
      context,
      tr('Retirer ce mot'),
      '« ${mot.mot} » ne sera plus visible.',
    );
    if (!ok) return;
    final supprime = await widget.service.supprimerMotDictionnaire(mot.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? tr('Mot retiré.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  Future<void> _supprimerPerso(PersonnageBiblique personnage) async {
    final ok = await _confirmer(
      context,
      tr('Retirer ce personnage'),
      '« ${personnage.nom} » ne sera plus visible.',
    );
    if (!ok) return;
    final supprime =
        await widget.service.supprimerPersonnageBiblique(personnage.id);
    if (!mounted) return;
    _message(
      context,
      supprime ? tr('Personnage retiré.') : tr('Suppression impossible.'),
    );
    if (supprime) setState(() {});
  }

  Widget _champAdmin(
    TextEditingController controleur,
    String libelle, {
    int lignes = 1,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: TextField(
        controller: controleur,
        maxLines: lignes,
        decoration: InputDecoration(
          labelText: libelle,
          border: const OutlineInputBorder(),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final mots = widget.service.dictionnaireMots;
    final personnages = widget.service.dictionnairePersonnages;
    final enEchec = widget.service.erreurDictionnaire;
    return PageAdmin(
      titre: tr('Dictionnaire et personnages'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : enEchec
              ? Center(
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          tr('Le contenu ne peut pas être chargé pour le moment.'),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: 12),
                        FilledButton(
                          onPressed: _charger,
                          child: Text(tr('Réessayer')),
                        ),
                      ],
                    ),
                  ),
                )
              : ListView(
                  padding: EdgeInsets.fromLTRB(
                      20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                  children: [
                    _TitreSectionMaquette(tr('Ajouter un mot au dictionnaire')),
                    Text(
                      tr('Le mot est enregistré sur le serveur. Il devient visible chez les membres après synchronisation.'),
                      style: TextStyle(color: CouleursTheme.doux(context)),
                    ),
                    const SizedBox(height: 12),
                    _champAdmin(_mot, tr('Mot')),
                    DropdownButtonFormField<String>(
                      value: _langueMot,
                      decoration: InputDecoration(
                        labelText: tr('Langue d’origine'),
                        border: const OutlineInputBorder(),
                      ),
                      items: [
                        for (final langue in [
                          'Grec',
                          'Hébreu',
                          'Araméen',
                          'Latin',
                        ])
                          DropdownMenuItem(value: langue, child: Text(langue)),
                      ],
                      onChanged: (v) {
                        if (v != null) setState(() => _langueMot = v);
                      },
                    ),
                    const SizedBox(height: 12),
                    _champAdmin(_translitterationMot, tr('Translittération')),
                    _champAdmin(_ecritureMot, tr('Écriture originale')),
                    _champAdmin(_definitionMot, tr('Définition'), lignes: 3),
                    _champAdmin(_referenceMot, tr('Référence biblique')),
                    _champAdmin(_strongMot, tr('Numéro Strong')),
                    _champAdmin(_livreMot, tr('Livre')),
                    FilledButton(
                      onPressed: _enregistrerMot,
                      child: Text(_motEnCours == null
                          ? tr('Enregistrer sur le serveur')
                          : tr('Enregistrer la modification')),
                    ),
                    if (_motEnCours != null)
                      TextButton(
                        onPressed: () => setState(_viderFormulaireMot),
                        child: Text(tr('Annuler la modification')),
                      ),
                    _TitreSectionMaquette(tr('Ajouter un personnage biblique')),
                    Text(
                      tr('La fiche d’étude est enregistrée sur le serveur. Elle devient visible chez les membres après synchronisation.'),
                      style: TextStyle(color: CouleursTheme.doux(context)),
                    ),
                    const SizedBox(height: 12),
                    _champAdmin(_nomPerso, tr('Nom')),
                    _champAdmin(_periodePerso, tr('Période')),
                    _champAdmin(_livrePerso, tr('Livre principal')),
                    _champAdmin(_resumePerso, tr('Résumé d’étude'), lignes: 3),
                    _champAdmin(_leconPerso, tr('Leçon principale')),
                    _champAdmin(_referencePerso, tr('Référence')),
                    SwitchListTile(
                      title: Text(tr('Ancien Testament')),
                      value: _ancienPerso,
                      onChanged: (v) => setState(() => _ancienPerso = v),
                    ),
                    SwitchListTile(
                      title: Text(tr('Femme')),
                      value: _femmePerso,
                      onChanged: (v) => setState(() => _femmePerso = v),
                    ),
                    FilledButton(
                      onPressed: _enregistrerPerso,
                      child: Text(_persoEnCours == null
                          ? tr('Enregistrer sur le serveur')
                          : tr('Enregistrer la modification')),
                    ),
                    if (_persoEnCours != null)
                      TextButton(
                        onPressed: () => setState(_viderFormulairePerso),
                        child: Text(tr('Annuler la modification')),
                      ),
                    _TitreSectionMaquette(tr('Contenu sur le serveur')),
                    Text(
                      tr('Les entrées sont publiées aussitôt. Les membres les reçoivent à leur prochaine synchronisation.'),
                      style: TextStyle(color: CouleursTheme.doux(context)),
                    ),
                    const SizedBox(height: 12),
                    if (mots.isEmpty && personnages.isEmpty)
                      _CarteVide(tr('Aucun contenu pour le moment.'))
                    else ...[
                      if (mots.isNotEmpty) ...[
                        _TitreSectionMaquette(
                            '${tr('Dictionnaire')} (${mots.length})'),
                        for (final mot in mots)
                          _Ligne(
                            titre: mot.mot,
                            sousTitre:
                                '${mot.langueOrigine} • ${mot.reference} • ${_dateCourte(mot.creeLe.toLocal())}',
                            trailing: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  icon: const Icon(Icons.edit_outlined),
                                  onPressed: () => _chargerMot(mot),
                                ),
                                IconButton(
                                  icon: const Icon(Icons.delete_outlined),
                                  onPressed: () => _supprimerMot(mot),
                                ),
                              ],
                            ),
                            onTap: () => _chargerMot(mot),
                          ),
                      ],
                      if (personnages.isNotEmpty) ...[
                        _TitreSectionMaquette(
                            '${tr('Personnages')} (${personnages.length})'),
                        for (final personnage in personnages)
                          _Ligne(
                            titre: personnage.nom,
                            sousTitre:
                                '${personnage.livrePrincipal} • ${_dateCourte(personnage.creeLe.toLocal())}',
                            trailing: Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                IconButton(
                                  icon: const Icon(Icons.edit_outlined),
                                  onPressed: () => _chargerPerso(personnage),
                                ),
                                IconButton(
                                  icon: const Icon(Icons.delete_outlined),
                                  onPressed: () => _supprimerPerso(personnage),
                                ),
                              ],
                            ),
                            onTap: () => _chargerPerso(personnage),
                          ),
                      ],
                    ],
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
  @override
  Widget build(BuildContext context) {
    return PageAdmin(
      titre: tr('Attestations'),
      enfant: _ContenuAttestationsAdmin(service: widget.service),
    );
  }
}

/// Contenu des attestations, partagé par
/// PageAttestationsAdmin et par l'écran regroupé
/// PagePresencesAttestationsAdmin : délivrance, liste,
/// annulation, PDF.
class _ContenuAttestationsAdmin extends StatefulWidget {
  const _ContenuAttestationsAdmin({required this.service});
  final ServiceT18 service;

  @override
  State<_ContenuAttestationsAdmin> createState() =>
      _ContenuAttestationsAdminState();
}

class _ContenuAttestationsAdminState extends State<_ContenuAttestationsAdmin> {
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
      _message(context, tr('L’activité est obligatoire.'));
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
      ok ? tr('Attestation délivrée.') : tr('Délivrance impossible.'),
    );
    if (ok) setState(() {});
  }

  Future<void> _annuler(AttestationAdmin a) async {
    final ok = await _confirmer(
      context,
      tr('Annuler cette attestation'),
      tr('L’annulation est enregistrée, l’attestation reste visible comme annulée.'),
    );
    if (!ok) return;
    final annulee = await widget.service.annulerAttestation(a.id);
    if (!mounted) return;
    _message(
      context,
      annulee ? tr('Attestation annulée.') : tr('Annulation impossible.'),
    );
    if (annulee) setState(() {});
  }

  Future<void> _telechargerPdf(AttestationAdmin a) async {
    final octets = await widget.service.telechargerAttestationPdf(a.id);
    if (!mounted) return;
    if (octets == null) {
      _message(context, tr('PDF indisponible pour le moment.'));
      return;
    }
    await downloadBytesFile(
      'attestation-${a.reference}.pdf',
      octets,
      'application/pdf',
    );
    if (!mounted) return;
    _message(context, tr('PDF téléchargé.'));
  }

  @override
  Widget build(BuildContext context) {
    final attestations = widget.service.attestations;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
          20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
      children: [
        _TitreBloc(tr('Délivrer une attestation')),
        DropdownButtonFormField<String>(
          value: _type,
          decoration: InputDecoration(
            labelText: tr('Type'),
            border: OutlineInputBorder(),
          ),
          items: [
            DropdownMenuItem(
              value: 'participation',
              child: Text(tr('Participation')),
            ),
            DropdownMenuItem(
              value: 'benevolat',
              child: Text(tr('Bénévolat')),
            ),
          ],
          onChanged: (v) => setState(() => _type = v ?? 'participation'),
        ),
        const SizedBox(height: 8),
        TextField(
          controller: _activite,
          decoration: InputDecoration(
            labelText: tr('Activité'),
            border: const OutlineInputBorder(),
          ),
        ),
        const SizedBox(height: 8),
        FilledButton(
          onPressed: _delivrer,
          child: Text(tr('Choisir le membre et délivrer')),
        ),
        _TitreBloc(tr('Attestations délivrées')),
        if (attestations.isEmpty)
          _Vide(tr('Aucune attestation.'))
        else
          for (final a in attestations)
            _Ligne(
              titre: '${a.type} · ${a.reference}',
              sousTitre: [
                if (a.membreNom.isNotEmpty) a.membreNom,
                if (a.delivreLe != null) afficherDate(a.delivreLe!),
                if (a.annulee) tr('Annulée'),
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
    );
  }
}

/// Écran regroupé, décision d'Axel 8 déc. 2026 : Présences,
/// Attestations et Exports complets deviennent une seule
/// entrée, « Présences et attestations ». Les trois
/// partagent les mêmes données, membres, présences et
/// inscriptions. Trois onglets, même contenu que les écrans
/// séparés, l'export garde son comportement, la demande
/// avec confirmation, sans téléchargement direct ici.
class PagePresencesAttestationsAdmin extends StatefulWidget {
  const PagePresencesAttestationsAdmin({super.key, required this.service});
  final ServiceT18 service;

  @override
  State<PagePresencesAttestationsAdmin> createState() =>
      _PagePresencesAttestationsAdminState();
}

class _PagePresencesAttestationsAdminState
    extends State<PagePresencesAttestationsAdmin>
    with SingleTickerProviderStateMixin {
  late final _controleurOnglets = TabController(length: 3, vsync: this);

  @override
  void dispose() {
    _controleurOnglets.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return _themeBoutonsLot(
      context,
      PageAdmin(
        titre: tr('Présences et attestations'),
        bas: PreferredSize(
          preferredSize: const Size.fromHeight(62),
          child: Container(
            height: 62,
            padding: const EdgeInsets.fromLTRB(16, 0, 16, 8),
            child: _ongletsPilule(
              context: context,
              controleur: _controleurOnglets,
              onglets: [
                Tab(text: tr('Présences')),
                Tab(text: tr('Attestations')),
                Tab(text: tr('Exports')),
              ],
            ),
          ),
        ),
        enfant: TabBarView(
          controller: _controleurOnglets,
          children: [
            _ContenuPresencesAdmin(service: widget.service),
            _ContenuAttestationsAdmin(service: widget.service),
            const _ContenuExportsAdmin(),
          ],
        ),
      ),
    );
  }
}

/// Contenu de l'onglet Exports de l'écran regroupé :
/// trois demandes, Membres, Présences, Inscriptions. Une
/// demande affiche le bandeau de confirmation, même texte
/// et même style que l'ancienne entrée Exports complets.
class _ContenuExportsAdmin extends StatefulWidget {
  const _ContenuExportsAdmin();

  @override
  State<_ContenuExportsAdmin> createState() => _ContenuExportsAdminState();
}

class _ContenuExportsAdminState extends State<_ContenuExportsAdmin> {
  var _demandeFaite = false;

  void _demander() {
    setState(() => _demandeFaite = true);
  }

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: EdgeInsets.fromLTRB(
          20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
      children: [
        if (_demandeFaite)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Container(
              decoration: BoxDecoration(
                color: const Color(0xFFECFDF5),
                borderRadius: BorderRadius.circular(13),
              ),
              padding: const EdgeInsets.fromLTRB(13, 11, 13, 11),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Icon(Icons.check, size: 18, color: Color(0xFF059669)),
                  const SizedBox(width: 9),
                  Expanded(
                    child: Text(
                      tr('Exports complets : export demandé, à confirmer.'),
                      style: const TextStyle(
                        fontSize: 14.7,
                        fontWeight: FontWeight.w600,
                        color: Color(0xFF059669),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        _Ligne(
          titre: tr('Membres'),
          sousTitre: tr('Nom, matricule, fonction, rôle, établissement.'),
          trailing: FilledButton(
            onPressed: _demander,
            child: Text(tr('Demander')),
          ),
        ),
        _Ligne(
          titre: tr('Présences'),
          sousTitre: tr('Toutes les présences scannées.'),
          trailing: FilledButton(
            onPressed: _demander,
            child: Text(tr('Demander')),
          ),
        ),
        _Ligne(
          titre: tr('Inscriptions'),
          sousTitre: tr('Inscriptions au camp.'),
          trailing: FilledButton(
            onPressed: _demander,
            child: Text(tr('Demander')),
          ),
        ),
      ],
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
      titre: tr('Journal d’audit'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                _TitreSectionMaquette(tr('Journal d’audit'), or: true),
                if (audit.isEmpty)
                  _CarteVide(
                    tr('Aucune entrée d’audit pour le moment.'),
                  )
                else
                  for (final l in audit)
                    _Ligne(
                      titre: l.action,
                      sousTitre: [
                        l.entite,
                        if (l.acteurNom.isNotEmpty) l.acteurNom,
                        if (l.horodatage != null) afficherDate(l.horodatage!),
                        if (l.details.isNotEmpty) l.details,
                      ].join(' · '),
                    ),
                const SizedBox(height: 10),
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 2),
                  child: Text(
                    tr('Traçabilité des actions de la structure. '
                        'Contenu à confirmer.'),
                    style: TextStyle(
                      fontSize: 13.8,
                      color: CouleursTheme.doux(context),
                    ),
                  ),
                ),
              ],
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
      if (mounted) _message(context, tr('Téléchargement impossible.'));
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
      titre: tr('Exports complets'),
      enfant: ListView(
        padding: EdgeInsets.fromLTRB(
            20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
        children: [
          DropdownButtonFormField<String>(
            value: _format,
            isExpanded: true,
            decoration: InputDecoration(
              labelText: tr('Format'),
              border: const OutlineInputBorder(),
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
            titre: tr('Membres'),
            sousTitre: tr('Nom, matricule, fonction, rôle, établissement.'),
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
              child: Text(tr('Télécharger')),
            ),
          ),
          _Ligne(
            titre: 'Paiements',
            sousTitre: tr('Référence, type, montant, statut, moyen, membre.'),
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
              child: Text(tr('Télécharger')),
            ),
          ),
          _Ligne(
            titre: tr('Présences'),
            sousTitre: tr('Toutes les présences scannées.'),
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
              child: Text(tr('Télécharger')),
            ),
          ),
          _TitreBloc(tr('Inscriptions par camp')),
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
              child: Text(tr('Télécharger les inscriptions')),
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
      tr('Retirer ce rôle'),
      '${p.nomComplet} ${tr('ne gèrera plus l’application. Sa fiche reste.')}',
    );
    if (!ok) return;
    final retire = await widget.service.modifierPersonneExterne(
      p.id,
      {'role_admin': null},
    );
    if (!mounted) return;
    _message(
      context,
      retire ? tr('Rôle retiré.') : tr('Retrait impossible.'),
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
        _message(context, tr('Administrateur désigné.'));
        setState(() {});
        return;
      }
      String role = 'admin_etablissement';
      String? etablissementId;
      final ok = await showDialog<bool>(
        context: context,
        builder: (context) => StatefulBuilder(
          builder: (context, setEtat) => AlertDialog(
            title: Text('${tr('Rôle de')} ${personne.nom}'),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<String>(
                  value: role,
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Rôle'),
                    border: const OutlineInputBorder(),
                  ),
                  items: [
                    for (final (valeur, libelle) in _rolesAdmin)
                      DropdownMenuItem(
                        value: valeur,
                        child: Text(tr(libelle)),
                      ),
                  ],
                  onChanged: (v) => setEtat(() => role = v ?? role),
                ),
                if (role == 'admin_etablissement') ...[
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String?>(
                    value: etablissementId,
                    isExpanded: true,
                    decoration: InputDecoration(
                      labelText: tr('Établissement'),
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
                child: Text(tr('Annuler')),
              ),
              FilledButton(
                onPressed: () => Navigator.of(context).pop(true),
                child: Text(tr('Enregistrer')),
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
      _message(
          context, defini ? tr('Rôle défini.') : tr('Définition impossible.'));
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
          title: Text('${tr('Rôle de')} ${membreChoisi.nomComplet}'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: role,
                isExpanded: true,
                decoration: InputDecoration(
                  labelText: tr('Rôle'),
                  border: const OutlineInputBorder(),
                ),
                items: [
                  for (final (valeur, libelle) in _rolesAdmin)
                    DropdownMenuItem(
                      value: valeur,
                      child: Text(tr(libelle)),
                    ),
                ],
                onChanged: (v) => setEtat(() => role = v ?? role),
              ),
              if (role == 'admin_etablissement') ...[
                const SizedBox(height: 8),
                DropdownButtonFormField<String?>(
                  value: etablissementId,
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Établissement'),
                    border: const OutlineInputBorder(),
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
                decoration: InputDecoration(
                  labelText: tr('Fonction admin (facultatif)'),
                  border: const OutlineInputBorder(),
                ),
                onChanged: (v) => fonctionAdmin = v,
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Enregistrer')),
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
    _message(
        context, defini ? tr('Rôle défini.') : tr('Définition impossible.'));
    if (defini) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final administrateurs = widget.service.administrateurs;
    final externes = widget.service.personnesExternes
        .where((p) => p.roleAdmin.isNotEmpty)
        .toList();
    return PageAdmin(
      titre: tr('Administrateurs'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _definirRole,
                  icon: const Icon(Icons.person_add_outlined),
                  label: Text(tr('Définir un rôle')),
                ),
                const SizedBox(height: 12),
                if (administrateurs.isEmpty && externes.isEmpty)
                  _Vide(tr('Aucun administrateur désigné.'))
                else ...[
                  for (final m in administrateurs)
                    _Ligne(
                      titre: m.nomComplet,
                      sousTitre: [
                        tr(_libelleRole(m.roleCompte)),
                        m.matricule,
                        if (m.etablissement.isNotEmpty) m.etablissement,
                      ].join(' · '),
                    ),
                  if (externes.isNotEmpty) ...[
                    _TitreBloc(tr('Hors système')),
                    for (final p in externes)
                      _Ligne(
                        titre: p.nomComplet,
                        sousTitre: [
                          p.roleAdminLibelle,
                          if (p.fonction.isNotEmpty) p.fonction,
                          if (p.etablissementNom.isNotEmpty) p.etablissementNom,
                          tr('Hors système'),
                        ].join(' · '),
                        trailing: TextButton(
                          onPressed: () => _retirerExterne(p),
                          child: Text(tr('Retirer')),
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
                decoration: InputDecoration(
                  labelText: tr('Fonction'),
                  border: OutlineInputBorder(),
                ),
                items: [
                  for (final code in codesFonctionNomination)
                    DropdownMenuItem(
                      value: code,
                      child: Text(tr(_libellesFonction[code] ?? code)),
                    ),
                ],
                onChanged: (v) => setEtat(() => fonction = v ?? fonction),
              ),
              const SizedBox(height: 8),
              DropdownButtonFormField<String>(
                value: portee,
                decoration: InputDecoration(
                  labelText: tr('Portée'),
                  border: const OutlineInputBorder(),
                ),
                items: [
                  DropdownMenuItem(
                    value: 'structure',
                    child: Text(tr('Structure')),
                  ),
                  DropdownMenuItem(
                    value: 'etablissement',
                    child: Text(tr('Établissement')),
                  ),
                  DropdownMenuItem(
                    value: 'activite',
                    child: Text(tr('Activité')),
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
                  decoration: InputDecoration(
                    labelText: tr('Établissement'),
                    border: const OutlineInputBorder(),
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
                  decoration: InputDecoration(
                    labelText: tr('Activité'),
                    border: const OutlineInputBorder(),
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
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Nommer')),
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
    _message(
        context, cree ? tr('Nomination créée.') : tr('Création impossible.'));
    if (cree) setState(() {});
  }

  Future<void> _revoquer(NominationAdmin n) async {
    final ok = await _confirmer(
      context,
      tr('Révoquer cette nomination'),
      '${n.nomComplet} · ${n.fonctionLibelle} · ${n.porteeLibelle}',
    );
    if (!ok) return;
    final revoquee = await widget.service.revoquerNomination(n.id);
    if (!mounted) return;
    _message(
      context,
      revoquee ? tr('Nomination révoquée.') : tr('Révocation impossible.'),
    );
    if (revoquee) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final nominations = widget.service.nominations;
    return PageAdmin(
      titre: tr('Nominations'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                FilledButton.icon(
                  onPressed: _creer,
                  icon: const Icon(Icons.person_add_outlined),
                  label: Text(tr('Nouvelle nomination')),
                ),
                const SizedBox(height: 12),
                if (nominations.isEmpty)
                  _Vide(tr('Aucune nomination.'))
                else
                  for (final n in nominations)
                    _Ligne(
                      titre: n.nomComplet,
                      sousTitre: [
                        n.fonctionLibelle,
                        n.porteeLibelle,
                        if (n.matricule.isNotEmpty) n.matricule,
                        if (n.estExterne) tr('Hors système'),
                      ].join(' · '),
                      trailing: TextButton(
                        onPressed: () => _revoquer(n),
                        child: Text(tr('Révoquer')),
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
          title: Text(tr('Nouvelle élection')),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: titre,
                  decoration: InputDecoration(labelText: tr('Titre')),
                ),
                TextField(
                  controller: description,
                  decoration: InputDecoration(
                    labelText: tr('Description (facultatif)'),
                  ),
                ),
                TextField(
                  controller: poste,
                  decoration: InputDecoration(
                    labelText: tr('Poste (facultatif)'),
                  ),
                ),
                TextField(
                  controller: matricule,
                  decoration: InputDecoration(
                    labelText: tr('Matricule du premier candidat'),
                  ),
                ),
                const SizedBox(height: 8),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(tr('Début')),
                  subtitle: Text(afficherDate(debut)),
                  trailing: TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(context, debut);
                      if (d != null) setEtat(() => debut = d);
                    },
                    child: Text(tr('Choisir')),
                  ),
                ),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(tr('Fin')),
                  subtitle: Text(afficherDate(fin)),
                  trailing: TextButton(
                    onPressed: () async {
                      final d = await _choisirDate(context, fin);
                      if (d != null) setEtat(() => fin = d);
                    },
                    child: Text(tr('Choisir')),
                  ),
                ),
                Text(
                  tr('Une seule élection à la fois : la période ne doit chevaucher aucune autre élection.'),
                  style: TextStyle(fontSize: 13, color: Colors.black54),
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
              child: Text(tr('Créer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (titre.text.trim().isEmpty || matricule.text.trim().isEmpty) {
      _message(
        context,
        tr('Titre et premier candidat sont obligatoires.'),
      );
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
      cree ? tr('Élection créée.') : tr('Création impossible.'),
    );
    if (cree) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final elections = widget.service.elections;
    return PageAdmin(
      titre: tr('Nos élections'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _creer,
                    child: Text(tr('+ Nouvelle élection')),
                  ),
                ),
                const SizedBox(height: 12),
                if (elections.isEmpty)
                  _CarteVide(tr('Aucune élection en cours.'))
                else
                  for (final e in elections)
                    _Ligne(
                      titre: e.titre,
                      sousTitre: [
                        if (e.poste.isNotEmpty) e.poste,
                        if (e.dateDebut != null)
                          'Du ${afficherDate(e.dateDebut!)}',
                        if (e.dateFin != null) 'au ${afficherDate(e.dateFin!)}',
                        e.enCours ? tr('En cours') : tr('Terminée'),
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
      ok ? tr('Candidat ajouté.') : tr('Ajout impossible.'),
    );
    if (ok) setState(() {});
  }

  Future<void> _voter(CandidatElection c) async {
    final ok = await _confirmer(
      context,
      'Voter pour ${c.nomComplet}',
      tr('Ton vote est enregistré par le serveur, un seul vote par membre.'),
    );
    if (!ok) return;
    final vote = await widget.service.voterElection(
      widget.electionId,
      c.id,
    );
    if (!mounted) return;
    _message(
      context,
      vote ? tr('Vote enregistré.') : tr('Vote impossible.'),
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
      titre: election?.titre ?? tr('Élection'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : election == null
              ? Center(child: _Vide(tr('Élection introuvable.')))
              : ListView(
                  padding: EdgeInsets.fromLTRB(
                      20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
                  children: [
                    if (election.description.isNotEmpty)
                      Text(
                        election.description,
                        style: const TextStyle(fontSize: 15, height: 1.5),
                      ),
                    _TitreBloc(tr('Candidats')),
                    if (service.candidatsElection.isEmpty)
                      _Vide(tr('Aucun candidat.'))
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
                                  child: Text(tr('Voter')),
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
                              decoration: InputDecoration(
                                labelText: tr('Matricule d’un candidat'),
                                border: OutlineInputBorder(),
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          FilledButton(
                            onPressed: _ajouterCandidat,
                            child: Text(tr('Ajouter')),
                          ),
                        ],
                      ),
                    ],
                    _TitreBloc(tr('Résultats')),
                    if (resultats == null)
                      _Vide(
                        tr('Les résultats seront disponibles après la fin de l’élection.'),
                      )
                    else if (resultats.isEmpty)
                      _Vide(tr('Aucun vote pour le moment.'))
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
    _message(context, ok ? tr('Lien validé.') : tr('Validation impossible.'));
    if (ok) setState(() {});
  }

  Future<void> _rejeter(LienAdmin l) async {
    final ok = await _confirmer(
      context,
      tr('Rejeter ce lien'),
      '${l.parentNom} · ${l.enfantNom} (${l.enfantMatricule})',
    );
    if (!ok) return;
    final rejete = await widget.service.rejeterLien(l.id);
    if (!mounted) return;
    _message(context, rejete ? tr('Lien rejeté.') : tr('Rejet impossible.'));
    if (rejete) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final liens = widget.service.liensEnAttente;
    return PageAdmin(
      titre: tr('Liens parent-enfant'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : liens.isEmpty
              ? Center(
                  child: _Vide(tr('Aucun lien en attente de validation.')),
                )
              : ListView(
                  padding: EdgeInsets.fromLTRB(
                      20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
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
                              child: Text(tr('Valider')),
                            ),
                            const SizedBox(width: 4),
                            TextButton(
                              onPressed: () => _rejeter(l),
                              child: Text(tr('Rejeter')),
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

class _PageDepartementScolaireState extends State<PageDepartementScolaire>
    with SingleTickerProviderStateMixin {
  var _charge = false;
  final _recherche = TextEditingController();
  var _filtreRecherche = '';
  String? _etablissementId;
  var _bureauSeulement = false;
  late final TabController _controleurOnglets;
  var _onglet = 0;

  /// Vue Parents : élève choisi, trimestre affiché, notes.
  String? _selectionId;
  var _trimestreVue = 1;
  List<NoteTrimestre> _notesVue = const [];

  /// Saisie Notes : élève, niveau CI, trimestre, champs.
  String? _saisieSuiviId;
  String? _saisieNiveau;
  var _saisieTrimestre = 1;
  Map<String, TextEditingController> _saisieControleurs = {};
  final _appreciation = TextEditingController();

  /// Matrice Auto : texte collé, trimestre, extraction.
  final _matriceTexte = TextEditingController();
  var _matriceTrimestre = 1;
  var _matriceExtraite = false;
  List<({LigneMatrice ligne, SuiviScolaire suivi})> _matriceReconnus = const [];
  var _matriceIgnorees = 0;

  @override
  void initState() {
    super.initState();
    _controleurOnglets = TabController(length: 3, vsync: this);
    _controleurOnglets.addListener(_surOnglet);
    _charger();
  }

  @override
  void dispose() {
    _controleurOnglets.dispose();
    _recherche.dispose();
    _appreciation.dispose();
    _matriceTexte.dispose();
    _viderSaisieControleurs();
    super.dispose();
  }

  void _surOnglet() {
    if (_controleurOnglets.index == _onglet) return;
    setState(() => _onglet = _controleurOnglets.index);
    if (_onglet == 1) _preparerSaisie();
    if (_onglet == 0) _chargerNotesVue();
  }

  void _viderSaisieControleurs() {
    for (final c in _saisieControleurs.values) {
      c.dispose();
    }
    _saisieControleurs = {};
  }

  Future<void> _charger() async {
    await widget.service.chargerSuivisScolaires(
      etablissementId: _etablissementId,
      bureauSeulement: _bureauSeulement,
    );
    await widget.service.chargerMembresAdmin();
    await widget.service.chargerEtablissements();
    if (!mounted) return;
    setState(() {
      _charge = true;
      final visibles = _visibles;
      if (_selectionId == null || !visibles.any((s) => s.id == _selectionId)) {
        _selectionId = visibles.isEmpty ? null : visibles.first.id;
      }
    });
    await _chargerNotesVue();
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

  SuiviScolaire? get _selectionne {
    final visibles = _visibles;
    if (visibles.isEmpty) return null;
    for (final s in visibles) {
      if (s.id == _selectionId) return s;
    }
    return visibles.first;
  }

  Future<void> _chargerNotesVue() async {
    final suivi = _selectionne;
    if (suivi == null) {
      if (mounted) setState(() => _notesVue = const []);
      return;
    }
    final notes = await widget.service.chargerNotesTrimestre(
      suivi.id,
      trimestre: _trimestreVue,
    );
    if (mounted) setState(() => _notesVue = notes);
  }

  Future<void> _exporterCsv() async {
    final lignes = _visibles;
    final csv = construireCsv(
      [
        tr('Membre'),
        tr('Matricule'),
        tr('Établissement'),
        tr('Classe'),
        tr('Année scolaire'),
        tr('Trimestre 1'),
        tr('Trimestre 2'),
        tr('Trimestre 3'),
        tr('Moyenne annuelle'),
        tr('Série'),
        tr('Rang'),
        tr('Examen'),
        tr('Type d’examen'),
        tr('Résultat'),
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
    if (mounted) _message(context, tr('Export fait.'));
  }

  /// Formulaire de suivi, création ou modification : classe,
  /// classe libre quand Autre, série pour 2nde, 1ère et
  /// Terminale, année, rang, examen. Les moyennes
  /// trimestrielles ne se saisissent plus : elles viennent
  /// des notes publiées, maquette Scolarité, 9 déc. 2026.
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
          title: Text('${tr('Suivi de')} $nom'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                DropdownButtonFormField<String>(
                  value: classe,
                  decoration: InputDecoration(
                    labelText: tr('Classe'),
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
                    decoration: InputDecoration(
                      labelText: tr('Classe libre'),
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
                    decoration: InputDecoration(
                      labelText: tr('Série (Côte d’Ivoire)'),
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
                  decoration: InputDecoration(
                    labelText: tr('Année scolaire'),
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 8),
                TextField(
                  controller: rang,
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: tr('Rang dans la classe (facultatif)'),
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
                    decoration: InputDecoration(
                      labelText: tr('Type d’examen'),
                      border: OutlineInputBorder(),
                    ),
                    items: [
                      DropdownMenuItem(value: 'bepc', child: Text('BEPC')),
                      DropdownMenuItem(value: 'bac', child: Text('BAC')),
                      DropdownMenuItem(
                          value: 'autre', child: Text(tr('Autre'))),
                    ],
                    onChanged: (v) =>
                        setEtat(() => typeExamen = v ?? typeExamen),
                  ),
                  const SizedBox(height: 8),
                  DropdownButtonFormField<String>(
                    value: resultat,
                    decoration: InputDecoration(
                      labelText: tr('Résultat'),
                      border: OutlineInputBorder(),
                    ),
                    items: [
                      DropdownMenuItem(
                          value: 'admis', child: Text(tr('Admis'))),
                      DropdownMenuItem(
                        value: 'ajourne',
                        child: Text(tr('Ajourné')),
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
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Enregistrer')),
            ),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) return;
    if (classe == 'Autre' && classeLibre.text.trim().isEmpty) {
      _message(context, tr('Indiquez la classe libre.'));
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
      reussi ? tr('Suivi enregistré.') : tr('Enregistrement impossible.'),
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

  /// Corps complet d'un suivi, pour enregistrer
  /// l'appréciation depuis Saisie Notes sans rien perdre.
  Map<String, dynamic> _corpsSuivi(
    SuiviScolaire s, {
    String? appreciation,
  }) =>
      {
        if (s.membreId.isNotEmpty) 'membre_id': s.membreId,
        if (s.personneExterneId.isNotEmpty)
          'personne_externe_id': s.personneExterneId,
        'classe': s.classe,
        if (s.classe == 'Autre') 'classe_libre': s.classeLibre,
        if (s.serie.isNotEmpty) 'serie': s.serie,
        'annee_scolaire': s.anneeScolaire,
        'moyenne_t1': s.moyenneT1,
        'moyenne_t2': s.moyenneT2,
        'moyenne_t3': s.moyenneT3,
        'rang': s.rang,
        'examen': s.examen,
        if (s.examen) 'type_examen': s.typeExamen,
        if (s.examen) 'resultat_examen': s.resultatExamen,
        'appreciation': appreciation ?? s.appreciation,
      };

  String _formatNote(double note) =>
      note % 1 == 0 ? note.toInt().toString() : note.toStringAsFixed(2);

  String _formatPoints(double points) =>
      points % 1 == 0 ? points.toInt().toString() : points.toStringAsFixed(2);

  /// Prénom d'un nom complet, pour les pastilles élèves.
  String _prenom(String nom) {
    final parties = nom.trim().split(RegExp(r'\s+'));
    return parties.isEmpty ? nom : parties.first;
  }

  /// Notes du trimestre, triées dans l'ordre de la table CI.
  List<NoteTrimestre> _notesTriees(
    List<NoteTrimestre> notes,
    String? niveau,
  ) {
    final ordre = <String, int>{};
    if (niveau != null) {
      final matieres = niveauxCi[niveau] ?? const [];
      for (var i = 0; i < matieres.length; i++) {
        ordre[matieres[i].code] = i;
      }
    }
    final copie = [...notes];
    copie.sort((a, b) {
      final ia = ordre[a.matiere] ?? 1000;
      final ib = ordre[b.matiere] ?? 1000;
      if (ia != ib) return ia.compareTo(ib);
      return a.matiere.compareTo(b.matiere);
    });
    return copie;
  }

  /// Pastille de trimestre, 1er, 2ème ou 3ème.
  Widget _choixTrimestre({
    required int valeur,
    required ValueChanged<int> onChoisi,
  }) {
    return Wrap(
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
            selected: valeur == t,
            onSelected: (_) => onChoisi(t),
          ),
      ],
    );
  }

  /// Pastille de mention, or sur bleu nuit.
  Widget _pastilleMention(String mention) {
    if (mention.isEmpty) return const SizedBox.shrink();
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: PaletteNouvelle.or,
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        mention,
        style: const TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w800,
          color: PaletteNouvelle.bleuNuit,
        ),
      ),
    );
  }

  /// Carte indicateur, Moyenne, Points ou Coef Total.
  Widget _indicateur(String libelle, String valeur) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 6),
        decoration: BoxDecoration(
          color: CouleursTheme.fondDoux(context),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: CouleursTheme.ligne(context)),
        ),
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
    );
  }

  /// Relevé par matière : Matière, Coef, Note, Pts.
  Widget _releve(List<NoteTrimestre> notes, String? niveau) {
    final triees = _notesTriees(notes, niveau);
    final noms = <String, String>{};
    if (niveau != null) {
      for (final m in niveauxCi[niveau] ?? const []) {
        noms[m.code] = m.nom;
      }
    }
    return Column(
      children: [
        _ligneReleve(
          tr('Matière'),
          tr('Coef'),
          tr('Note'),
          tr('Pts'),
          entete: true,
        ),
        for (final n in triees)
          _ligneReleve(
            noms[n.matiere] ?? n.matiere,
            _formatNote(n.coefficient),
            _formatNote(n.note),
            _formatPoints(n.note * n.coefficient),
          ),
      ],
    );
  }

  Widget _ligneReleve(
    String matiere,
    String coef,
    String note,
    String points, {
    bool entete = false,
  }) {
    final style = TextStyle(
      fontWeight: entete ? FontWeight.w800 : FontWeight.w400,
      color:
          entete ? CouleursTheme.doux(context) : CouleursTheme.encre(context),
      fontSize: 13,
    );
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          Expanded(flex: 5, child: Text(matiere, style: style)),
          Expanded(
            child: Text(coef, textAlign: TextAlign.center, style: style),
          ),
          Expanded(
            child: Text(note, textAlign: TextAlign.center, style: style),
          ),
          Expanded(
            child: Text(points, textAlign: TextAlign.right, style: style),
          ),
        ],
      ),
    );
  }

  /// Vue Parents : pastilles élèves, carte élève, relevé.
  List<Widget> _contenuVueParents() {
    final suivis = _visibles;
    if (suivis.isEmpty) return [_Vide(tr('Aucun suivi scolaire.'))];
    final suivi = _selectionne!;
    final niveau = niveauCiPour(suivi.classe, suivi.serie);
    final resume = ResumeBulletin.calculer(_notesVue);
    return [
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          for (final s in suivis)
            ChoiceChip(
              label: Text('${_prenom(s.membreNom)} · ${s.classeAffichee}'),
              selected: s.id == suivi.id,
              onSelected: (_) {
                setState(() => _selectionId = s.id);
                _chargerNotesVue();
              },
            ),
        ],
      ),
      const SizedBox(height: 12),
      Card(
        color: Colors.white,
        margin: EdgeInsets.zero,
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      suivi.membreNom,
                      style: const TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.w800,
                        color: PaletteNouvelle.bleuNuit,
                      ),
                    ),
                  ),
                  _pastilleMention(resume.mention),
                ],
              ),
              const SizedBox(height: 4),
              Text(
                suivi.matricule,
                style: const TextStyle(fontFamily: 'monospace'),
              ),
              const SizedBox(height: 4),
              Text(
                [
                  suivi.classeAffichee,
                  if (suivi.serie.isNotEmpty) 'Série ${suivi.serie}',
                  suivi.etablissement,
                  suivi.anneeScolaire,
                ].where((e) => e.isNotEmpty).join(' · '),
                style: const TextStyle(color: Colors.black54),
              ),
              const SizedBox(height: 12),
              _choixTrimestre(
                valeur: _trimestreVue,
                onChoisi: (t) {
                  setState(() => _trimestreVue = t);
                  _chargerNotesVue();
                },
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  _indicateur(
                    tr('Moyenne sur 20'),
                    resume.moyenne == null
                        ? '—'
                        : resume.moyenne!.toStringAsFixed(2),
                  ),
                  const SizedBox(width: 8),
                  _indicateur(
                    tr('Points'),
                    _formatPoints(resume.points),
                  ),
                  const SizedBox(width: 8),
                  _indicateur(
                    tr('Coef Total'),
                    _formatNote(resume.coefTotal),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              if (niveau == null) ...[
                Text(
                  tr('Pas de table CI pour cette classe.'),
                  style: const TextStyle(color: Colors.black54),
                ),
                const SizedBox(height: 8),
                OutlinedButton.icon(
                  onPressed: () => _ouvrirMatieres(suivi),
                  icon: const Icon(Icons.article_outlined),
                  label: Text(tr('Matières et bulletin')),
                ),
              ] else if (_notesVue.isEmpty) ...[
                _Vide(
                  tr('Aucune note publiée pour ce trimestre.'),
                ),
              ] else ...[
                _releve(_notesVue, niveau),
              ],
              if (suivi.appreciation.isNotEmpty) ...[
                const SizedBox(height: 12),
                Text(
                  tr('Appréciation'),
                  style: const TextStyle(fontWeight: FontWeight.w800),
                ),
                const SizedBox(height: 4),
                Text(suivi.appreciation),
              ],
              if (suivi.rang != null) ...[
                const SizedBox(height: 8),
                Text('${tr('Rang :')} ${suivi.rang}'),
              ],
              if (suivi.examen) ...[
                const SizedBox(height: 4),
                Text(
                  'Examen ${suivi.typeExamen} : ${suivi.resultatExamen}',
                ),
              ],
              if (suivi.aAccompagner) ...[
                const SizedBox(height: 8),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFEF3C7),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    tr('À accompagner'),
                    style: const TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: Color(0xFFB45309),
                    ),
                  ),
                ),
              ],
              const SizedBox(height: 12),
              Row(
                children: [
                  IconButton(
                    tooltip: tr('Matières et bulletin'),
                    icon: const Icon(
                      Icons.article_outlined,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                    onPressed: () => _ouvrirMatieres(suivi),
                  ),
                  IconButton(
                    tooltip: 'Absences',
                    icon: const Icon(
                      Icons.event_busy_outlined,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                    onPressed: () => _ouvrirAbsences(suivi),
                  ),
                  IconButton(
                    tooltip: 'Notes',
                    icon: const Icon(
                      Icons.assignment_outlined,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                    onPressed: () => _ouvrirNotes(suivi),
                  ),
                  IconButton(
                    tooltip: tr('Modifier'),
                    icon: const Icon(
                      Icons.edit_outlined,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                    onPressed: () => _formulaireSuivi(existant: suivi),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    ];
  }

  /// Saisie Notes : prépare les champs pour l'élève choisi,
  /// avec les notes déjà publiées pour ce trimestre.
  Future<void> _preparerSaisie({String? suiviId}) async {
    final tous = widget.service.suivisScolaires;
    if (tous.isEmpty) return;
    final id = suiviId ?? _saisieSuiviId;
    SuiviScolaire? suivi;
    for (final s in tous) {
      if (s.id == id) suivi = s;
    }
    suivi ??= tous.first;
    final niveau = niveauCiPour(suivi.classe, suivi.serie);
    final notes = await widget.service.chargerNotesTrimestre(
      suivi.id,
      trimestre: _saisieTrimestre,
    );
    _viderSaisieControleurs();
    final controleurs = <String, TextEditingController>{};
    if (niveau != null) {
      for (final m in niveauxCi[niveau]!) {
        String texte = '';
        for (final n in notes) {
          if (n.matiere == m.code) texte = _formatNote(n.note);
        }
        controleurs[m.code] = TextEditingController(text: texte);
      }
    }
    if (!mounted) return;
    setState(() {
      _saisieSuiviId = suivi!.id;
      _saisieNiveau = niveau;
      _saisieControleurs = controleurs;
      _appreciation.text = suivi.appreciation;
    });
  }

  /// Résumé en direct de la saisie, notes vides exclues.
  ResumeBulletin get _resumeSaisie {
    final niveau = _saisieNiveau;
    if (niveau == null) {
      return const ResumeBulletin(
        moyenne: null,
        points: 0,
        coefTotal: 0,
        mention: '',
      );
    }
    final notes = <NoteTrimestre>[];
    for (final m in niveauxCi[niveau]!) {
      final texte = _saisieControleurs[m.code]?.text.trim() ?? '';
      if (texte.isEmpty) continue;
      final valeur = double.tryParse(texte.replaceAll(',', '.'));
      if (valeur == null || valeur < 0 || valeur > 20) continue;
      notes.add(
        NoteTrimestre(
          id: '',
          suiviId: '',
          matiere: m.code,
          trimestre: _saisieTrimestre,
          note: valeur,
          coefficient: m.coefficient,
        ),
      );
    }
    return ResumeBulletin.calculer(notes);
  }

  Future<void> _publierSaisie() async {
    final tous = widget.service.suivisScolaires;
    SuiviScolaire? suivi;
    for (final s in tous) {
      if (s.id == _saisieSuiviId) suivi = s;
    }
    final niveau = _saisieNiveau;
    if (suivi == null || niveau == null) return;
    final notes = <Map<String, dynamic>>[];
    for (final m in niveauxCi[niveau]!) {
      final texte = _saisieControleurs[m.code]?.text.trim() ?? '';
      if (texte.isEmpty) continue;
      final valeur = double.tryParse(texte.replaceAll(',', '.'));
      if (valeur == null || valeur < 0 || valeur > 20) {
        _message(context, tr('Indiquez des notes de 0 à 20.'));
        return;
      }
      notes.add({
        'matiere': m.code,
        'note': valeur,
        'coefficient': m.coefficient,
      });
    }
    if (notes.isEmpty) {
      _message(context, tr('Saisissez au moins une note.'));
      return;
    }
    final resultat = await widget.service.publierNotesTrimestre(
      suivi.id,
      _saisieTrimestre,
      notes,
    );
    if (resultat == null) {
      if (mounted) _message(context, tr('Publication impossible.'));
      return;
    }
    final appreciation = _appreciation.text.trim();
    if (appreciation != suivi.appreciation) {
      await widget.service.modifierSuiviScolaire(
        suivi.id,
        _corpsSuivi(suivi, appreciation: appreciation),
      );
    }
    _trimestreVue = _saisieTrimestre;
    _selectionId = suivi.id;
    await _charger();
    if (!mounted) return;
    _controleurOnglets.index = 0;
    _message(context, tr('Notes publiées.'));
  }

  List<Widget> _contenuSaisie() {
    final suivis = _visibles;
    if (suivis.isEmpty) return [_Vide(tr('Aucun suivi scolaire.'))];
    SuiviScolaire? choisi;
    for (final s in suivis) {
      if (s.id == _saisieSuiviId) choisi = s;
    }
    final eleve = choisi ?? _selectionne ?? suivis.first;
    final niveau = _saisieNiveau;
    final resume = _resumeSaisie;
    return [
      Row(
        children: [
          FilledButton.icon(
            onPressed: _creer,
            icon: const Icon(Icons.add),
            label: Text(tr('+ Élève')),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: DropdownButtonFormField<String>(
              value: eleve.id,
              isExpanded: true,
              decoration: InputDecoration(
                labelText: tr('Élève'),
                border: const OutlineInputBorder(),
                filled: true,
                fillColor: Colors.white,
              ),
              items: [
                for (final s in suivis)
                  DropdownMenuItem(value: s.id, child: Text(s.membreNom)),
              ],
              onChanged: (v) => _preparerSaisie(suiviId: v),
            ),
          ),
        ],
      ),
      const SizedBox(height: 12),
      DropdownButtonFormField<String>(
        value: niveau,
        isExpanded: true,
        decoration: InputDecoration(
          labelText: tr('Niveau et Série CI'),
          border: const OutlineInputBorder(),
          filled: true,
          fillColor: Colors.white,
        ),
        items: [
          for (final n in niveauxCi.keys)
            DropdownMenuItem(value: n, child: Text(n)),
        ],
        onChanged: (v) {
          if (v == null) return;
          _viderSaisieControleurs();
          final controleurs = <String, TextEditingController>{};
          for (final m in niveauxCi[v]!) {
            controleurs[m.code] = TextEditingController();
          }
          setState(() {
            _saisieNiveau = v;
            _saisieControleurs = controleurs;
          });
        },
      ),
      const SizedBox(height: 12),
      _choixTrimestre(
        valeur: _saisieTrimestre,
        onChoisi: (t) {
          setState(() => _saisieTrimestre = t);
          _preparerSaisie();
        },
      ),
      const SizedBox(height: 12),
      if (niveau == null) ...[
        _Vide(tr('Pas de table CI pour cette classe.')),
        OutlinedButton.icon(
          onPressed: () => _ouvrirMatieres(eleve),
          icon: const Icon(Icons.article_outlined),
          label: Text(tr('Matières et bulletin')),
        ),
      ] else ...[
        for (final m in niveauxCi[niveau]!)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Row(
              children: [
                Expanded(
                  flex: 3,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        m.nom,
                        style: const TextStyle(fontWeight: FontWeight.w600),
                      ),
                      Text(
                        '${m.code} · Coef ${m.coefficient}',
                        style: const TextStyle(
                          fontSize: 12,
                          color: Colors.black54,
                        ),
                      ),
                    ],
                  ),
                ),
                SizedBox(
                  width: 84,
                  child: TextField(
                    controller: _saisieControleurs[m.code],
                    keyboardType: const TextInputType.numberWithOptions(
                      decimal: true,
                    ),
                    decoration: InputDecoration(
                      labelText: tr('Note / 20'),
                      border: const OutlineInputBorder(),
                      filled: true,
                      fillColor: Colors.white,
                    ),
                    onChanged: (_) => setState(() {}),
                  ),
                ),
                const SizedBox(width: 8),
                SizedBox(
                  width: 44,
                  child: Text(
                    () {
                      final texte =
                          _saisieControleurs[m.code]?.text.trim() ?? '';
                      final v = double.tryParse(texte.replaceAll(',', '.'));
                      if (v == null || v < 0 || v > 20) return '—';
                      return _formatPoints(v * m.coefficient);
                    }(),
                    textAlign: TextAlign.right,
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
              ],
            ),
          ),
        const SizedBox(height: 4),
        Container(
          width: double.infinity,
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: PaletteNouvelle.bleuNuit,
            borderRadius: BorderRadius.circular(12),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                resume.moyenne == null
                    ? '${tr('Moyenne')} : —'
                    : '${tr('Moyenne')} : ${resume.moyenne!.toStringAsFixed(2)}',
                style: const TextStyle(
                  color: Colors.white,
                  fontWeight: FontWeight.w800,
                  fontSize: 16,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                '${tr('Total')} : ${_formatPoints(resume.points)} · ${resume.mention}',
                style: const TextStyle(color: PaletteNouvelle.or),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        TextField(
          controller: _appreciation,
          maxLines: 3,
          decoration: InputDecoration(
            labelText: tr('Appréciation'),
            border: const OutlineInputBorder(),
            filled: true,
            fillColor: Colors.white,
          ),
        ),
        const SizedBox(height: 12),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton(
            onPressed: _publierSaisie,
            child: Text(tr('Publier vers Vue Parents')),
          ),
        ),
      ],
    ];
  }

  /// Matrice Auto : extraction par matricule ou par nom.
  Future<void> _extraireMatrice() async {
    final lignes = analyserMatrice(_matriceTexte.text);
    final reconnus = <({LigneMatrice ligne, SuiviScolaire suivi})>[];
    for (final ligne in lignes) {
      SuiviScolaire? trouve;
      for (final s in widget.service.suivisScolaires) {
        final parMatricule = ligne.matricule.isNotEmpty &&
            s.matricule.isNotEmpty &&
            s.matricule.trim().toLowerCase() ==
                ligne.matricule.trim().toLowerCase();
        final parNom = ligne.nom.isNotEmpty &&
            normaliserTexte(s.membreNom) == normaliserTexte(ligne.nom);
        if (parMatricule || parNom) {
          trouve = s;
          break;
        }
      }
      if (trouve != null && ligne.notes.isNotEmpty) {
        reconnus.add((ligne: ligne, suivi: trouve));
      }
    }
    setState(() {
      _matriceReconnus = reconnus;
      _matriceIgnorees = lignes.length - reconnus.length;
      _matriceExtraite = true;
    });
  }

  Future<void> _validerMatrice() async {
    if (_matriceReconnus.isEmpty) return;
    var publies = 0;
    for (final r in _matriceReconnus) {
      final niveau = niveauCiPour(r.suivi.classe, r.suivi.serie);
      final coefficients = <String, double>{};
      if (niveau != null) {
        for (final m in niveauxCi[niveau]!) {
          coefficients[m.code] = m.coefficient;
        }
      }
      final notes = <Map<String, dynamic>>[
        for (final e in r.ligne.notes.entries)
          {
            'matiere': e.key,
            'note': e.value,
            'coefficient': coefficients[e.key] ?? 1,
          },
      ];
      final resultat = await widget.service.publierNotesTrimestre(
        r.suivi.id,
        _matriceTrimestre,
        notes,
      );
      if (resultat != null) publies++;
    }
    await _charger();
    if (!mounted) return;
    setState(() {
      _matriceExtraite = false;
      _matriceReconnus = const [];
    });
    _controleurOnglets.index = 0;
    _message(
      context,
      '$publies ${tr('bulletin(s) publié(s).')}',
    );
  }

  List<Widget> _contenuMatrice() {
    return [
      Text(
        tr('Collez la matrice de notes. En-tête attendu : MATRICULE, NOM ET PRENOMS, puis codes matières. Les élèves hors structure sont ignorés.'),
      ),
      const SizedBox(height: 12),
      _choixTrimestre(
        valeur: _matriceTrimestre,
        onChoisi: (t) => setState(() => _matriceTrimestre = t),
      ),
      const SizedBox(height: 12),
      TextField(
        controller: _matriceTexte,
        maxLines: 8,
        decoration: InputDecoration(
          hintText: 'MATRICULE;NOM ET PRENOMS;FR;MATH;ANG;HG;SVT;PC;EDHC;EPS',
          border: const OutlineInputBorder(),
          filled: true,
          fillColor: Colors.white,
        ),
      ),
      const SizedBox(height: 12),
      SizedBox(
        width: double.infinity,
        height: 52,
        child: FilledButton.icon(
          onPressed: _extraireMatrice,
          icon: const Icon(Icons.table_chart_outlined),
          label: Text(tr('Extraire les élèves de notre structure')),
        ),
      ),
      if (_matriceExtraite) ...[
        const SizedBox(height: 12),
        Text(
          '${_matriceReconnus.length} ${tr('élève(s) reconnu(s)')} · ${_matriceIgnorees} ${tr('ligne(s) ignorée(s).')}',
          style: const TextStyle(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 8),
        if (_matriceReconnus.isEmpty)
          _Vide(tr('Aucun élève reconnu dans la matrice.'))
        else
          for (final r in _matriceReconnus)
            Card(
              color: Colors.white,
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                title: Text(r.suivi.membreNom),
                subtitle: Text(
                  [
                    r.suivi.matricule,
                    r.suivi.classeAffichee,
                    '${r.ligne.notes.length} note(s)',
                  ].where((e) => e.isNotEmpty).join(' · '),
                ),
                trailing: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: PaletteNouvelle.or,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    tr('Correspondance'),
                    style: const TextStyle(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: PaletteNouvelle.bleuNuit,
                    ),
                  ),
                ),
              ),
            ),
        const SizedBox(height: 8),
        SizedBox(
          width: double.infinity,
          height: 52,
          child: FilledButton(
            onPressed: _matriceReconnus.isEmpty ? null : _validerMatrice,
            child: Text(
              '${tr('Valider et publier')} (${_matriceReconnus.length})',
            ),
          ),
        ),
      ],
    ];
  }

  @override
  Widget build(BuildContext context) {
    final aAccompagner =
        widget.service.suivisScolaires.where((s) => s.aAccompagner).length;
    return PageAdmin(
      titre: tr('Département scolaire'),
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
                    hintText: tr('Rechercher un élève…'),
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
                  isExpanded: true,
                  decoration: InputDecoration(
                    labelText: tr('Établissement'),
                    border: OutlineInputBorder(),
                    filled: true,
                    fillColor: Colors.white,
                  ),
                  items: [
                    DropdownMenuItem(
                      value: null,
                      child: Text(tr('Tous les établissements')),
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
                  title: Text(tr('Membres du Bureau seulement')),
                  value: _bureauSeulement,
                  onChanged: (v) {
                    _bureauSeulement = v;
                    _charger();
                  },
                ),
                if (aAccompagner > 0) ...[
                  Text(
                    '$aAccompagner ${tr('suivi(s) à accompagner, avec une moyenne en dessous de 10 sur 20.')}',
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
                        label: Text(tr('Nouveau suivi')),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: OutlinedButton.icon(
                        onPressed: _exporterCsv,
                        icon: const Icon(Icons.file_download_outlined),
                        label: Text(tr('Exporter CSV')),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                _ongletsPilule(
                  context: context,
                  controleur: _controleurOnglets,
                  onglets: [
                    Tab(text: tr('Vue Parents')),
                    Tab(text: tr('Saisie Notes')),
                    Tab(text: tr('Matrice Auto')),
                  ],
                ),
                const SizedBox(height: 12),
                if (_onglet == 0) ..._contenuVueParents(),
                if (_onglet == 1) ..._contenuSaisie(),
                if (_onglet == 2) ..._contenuMatrice(),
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
    final matieres = await widget.service.chargerMatieresSuivi(widget.suivi.id);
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
    if (_matiere.text.trim().isEmpty ||
        moyenne == null ||
        moyenne < 0 ||
        moyenne > 20) {
      _message(context, tr('Indiquez la matière et une moyenne de 0 à 20.'));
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
    _message(context,
        ok ? tr('Matière enregistrée.') : tr('Enregistrement impossible.'));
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
            '${tr('Matières')}, ${widget.suivi.membreNom}',
            style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 4),
          Text(
            [
              widget.suivi.classeAffichee,
              widget.suivi.anneeScolaire,
              if (generale != null)
                '${tr('Moyenne générale :')} ${generale.toStringAsFixed(2)}',
              if (widget.suivi.rang != null)
                '${tr('Rang :')} ${widget.suivi.rang}',
            ].join(' · '),
            style: const TextStyle(color: Colors.black54),
          ),
          const SizedBox(height: 12),
          if (!_charge)
            const Center(child: CircularProgressIndicator())
          else if (_matieres.isEmpty)
            _Vide(tr('Aucune moyenne par matière.'))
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
                        ok ? tr('Matière retirée.') : tr('Retrait impossible.'),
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
                  decoration: InputDecoration(
                    labelText: tr('Matière'),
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
                  decoration: InputDecoration(
                    labelText: tr('Moyenne'),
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
              child: Text(tr('Ajouter la matière')),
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
    final absences = await widget.service.chargerAbsencesSuivi(widget.suivi.id);
    if (mounted) {
      setState(() {
        _absences = absences;
        _charge = true;
      });
    }
  }

  Future<void> _ajouter() async {
    if (_date == null) {
      _message(context, tr('Choisis la date de l’absence.'));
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
    _message(context,
        ok ? tr('Absence enregistrée.') : tr('Enregistrement impossible.'));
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
            _Vide(tr('Aucune absence.'))
          else
            for (final a in _absences)
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(afficherDate(a.dateAbsence)),
                subtitle: Text(
                  [
                    if (a.motif != null && a.motif!.isNotEmpty) a.motif!,
                    a.justifiee ? tr('Justifiée') : tr('Non justifiée'),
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
                        ok ? tr('Absence retirée.') : tr('Retrait impossible.'),
                      );
                      if (ok) _charger();
                    }
                  },
                ),
              ),
          const SizedBox(height: 8),
          ListTile(
            contentPadding: EdgeInsets.zero,
            title: Text(tr('Date de l’absence *')),
            subtitle: Text(
              _date == null ? tr('Choisir une date') : afficherDate(_date!),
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
                    child: Text(tr('Choisir')),
                  )
                : TextButton(
                    onPressed: () => setState(() => _date = null),
                    child: Text(tr('Retirer')),
                  ),
          ),
          TextField(
            controller: _motif,
            decoration: InputDecoration(
              labelText: tr('Motif (facultatif)'),
              border: OutlineInputBorder(),
            ),
          ),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            title: Text(tr('Justifiée')),
            value: _justifiee,
            onChanged: (v) => setState(() => _justifiee = v),
          ),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ajouter,
              child: Text(tr('Ajouter l’absence')),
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
      _message(
          context, tr('Indiquez la matière, une note de 0 à 20 et la date.'));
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
    _message(context,
        ok ? tr('Note enregistrée.') : tr('Enregistrement impossible.'));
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
            _Vide(tr('Aucune note.'))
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
                      icon: const Icon(Icons.delete_outline, color: Colors.red),
                      onPressed: () async {
                        final ok = await widget.service.retirerNoteSuivi(
                          widget.suivi.id,
                          n.id,
                        );
                        if (mounted) {
                          _message(
                            context,
                            ok
                                ? tr('Note retirée.')
                                : tr('Retrait impossible.'),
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
                  decoration: InputDecoration(
                    labelText: tr('Matière'),
                    border: OutlineInputBorder(),
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                flex: 2,
                child: DropdownButtonFormField<String>(
                  value: _type,
                  decoration: InputDecoration(
                    labelText: tr('Type'),
                    border: OutlineInputBorder(),
                  ),
                  items: [
                    DropdownMenuItem(
                        value: 'devoir', child: Text(tr('Devoir'))),
                    DropdownMenuItem(
                        value: 'interrogation',
                        child: Text(tr('Interrogation'))),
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
                  decoration: InputDecoration(
                    labelText: tr('Note / 20'),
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
            title: Text(tr('Date *')),
            subtitle: Text(
              _date == null ? tr('Choisir une date') : afficherDate(_date!),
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
                    child: Text(tr('Choisir')),
                  )
                : TextButton(
                    onPressed: () => setState(() => _date = null),
                    child: Text(tr('Retirer')),
                  ),
          ),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _ajouter,
              child: Text(tr('Ajouter la note')),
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
          title: Text(tr('Nouvelle offre')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: titre,
                decoration: InputDecoration(labelText: tr('Titre')),
              ),
              DropdownButtonFormField<String>(
                value: type,
                decoration: InputDecoration(labelText: tr('Type')),
                items: [
                  DropdownMenuItem(value: 'emploi', child: Text(tr('Emploi'))),
                  DropdownMenuItem(value: 'stage', child: Text(tr('Stage'))),
                  DropdownMenuItem(
                    value: 'formation',
                    child: Text(tr('Formation')),
                  ),
                ],
                onChanged: (v) => setEtat(() => type = v ?? type),
              ),
              TextField(
                controller: organisme,
                decoration: InputDecoration(
                  labelText: tr('Organisme (facultatif)'),
                ),
              ),
              TextField(
                controller: ville,
                decoration: InputDecoration(
                  labelText: tr('Ville (facultatif)'),
                ),
              ),
              TextField(
                controller: contact,
                decoration: InputDecoration(
                  labelText: tr('Contact (facultatif)'),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Ajouter')),
            ),
          ],
        ),
      ),
    );
    if (ok != true) return;
    if (titre.text.trim().isEmpty) {
      _message(context, tr('Le titre est obligatoire.'));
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
    _message(context, ajoute ? tr('Offre ajoutée.') : tr('Ajout impossible.'));
    if (ajoute) setState(() {});
  }

  Future<void> _retirer(OffreOpportunite o) async {
    final ok = await _confirmer(
      context,
      tr('Retirer cette offre'),
      '« ${o.titre} » ne sera plus visible.',
    );
    if (!ok) return;
    final retire = await widget.service.retirerOffreLocale(o.id);
    if (!mounted) return;
    _message(
        context, retire ? tr('Offre retirée.') : tr('Retrait impossible.'));
    if (retire) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final offres = widget.service.offresLocales;
    return PageAdmin(
      titre: tr('Tremplin professionnel'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                Text(
                  tr('Les offres sont stockées sur cet appareil, en attendant une route serveur.'),
                  style: TextStyle(fontSize: 13, color: Colors.black54),
                ),
                const SizedBox(height: 12),
                FilledButton.icon(
                  onPressed: _ajouter,
                  icon: const Icon(Icons.work_outline),
                  label: Text(tr('Nouvelle offre')),
                ),
                const SizedBox(height: 12),
                if (offres.isEmpty)
                  _Vide(tr('Aucune offre pour le moment.'))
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

  /// Date « 06/12/2026 », avec zéros initiaux, maquette.
  String _dateJJMMAAAA(DateTime d) => '${d.day.toString().padLeft(2, '0')}/'
      '${d.month.toString().padLeft(2, '0')}/${d.year}';

  /// Date « 6 déc. 2026 » de la feuille de création, maquette.
  static const _moisCourts = [
    'janv.',
    'févr.',
    'mars',
    'avr.',
    'mai',
    'juin',
    'juil.',
    'août',
    'sept.',
    'oct.',
    'nov.',
    'déc.',
  ];

  String _dateCourteFr(DateTime d) =>
      '${d.day} ${tr(_moisCourts[d.month - 1])} ${d.year}';

  /// Découpe « 08:00 – 12:00 » en début et fin, tiret long ou
  /// court acceptés ; sans plage valable, rien n'est envoyé.
  (String, String) _decoupePlage(String saisie) {
    final parties = saisie.split(RegExp(r'[–-]'));
    if (parties.length != 2) return ('', '');
    final debut = parties[0].trim();
    final fin = parties[1].trim();
    final heure = RegExp(r'^\d{1,2}:\d{2}$');
    if (!heure.hasMatch(debut) || !heure.hasMatch(fin)) return ('', '');
    return (debut, fin);
  }

  Future<void> _creer() async {
    // La maquette ne montre pas comment la personne du créneau
    // est choisie : le choix de personne existant est gardé en
    // amont de la feuille.
    final personne = await _choisirPersonne(context, widget.service);
    if (personne == null) return;
    final activite = TextEditingController();
    final plage = TextEditingController();
    final roleService = TextEditingController();
    DateTime date = DateTime.now();
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      builder: (context) => StatefulBuilder(
        builder: (context, setEtat) => SafeArea(
          child: Padding(
            padding: EdgeInsets.fromLTRB(
              20,
              8,
              20,
              16 +
                  MediaQuery.paddingOf(context).bottom +
                  MediaQuery.viewInsetsOf(context).bottom,
            ),
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(
                    '${tr('Créneau pour')} ${personne.nom}',
                    style: const TextStyle(fontWeight: FontWeight.w800),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 14),
                  TextField(
                    controller: activite,
                    decoration: InputDecoration(
                      labelText: tr('Activité'),
                      hintText: tr('Ex : Accueil & Protocole culte'),
                      border: const OutlineInputBorder(),
                    ),
                  ),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    title: Text(tr('Date')),
                    subtitle: Text(_dateCourteFr(date)),
                    trailing: TextButton(
                      onPressed: () async {
                        final d = await _choisirDate(context, date);
                        if (d != null) setEtat(() => date = d);
                      },
                      child: Text(tr('Choisir')),
                    ),
                  ),
                  TextField(
                    controller: plage,
                    decoration: InputDecoration(
                      labelText: tr('Plage horaire'),
                      hintText: '08:00 – 12:00',
                      border: const OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 8),
                  TextField(
                    controller: roleService,
                    decoration: InputDecoration(
                      labelText: tr('Rôle de service (facultatif)'),
                      border: const OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 14),
                  FilledButton(
                    onPressed: () => Navigator.of(context).pop(true),
                    child: Text(tr('Créer')),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
    if (ok != true) return;
    if (activite.text.trim().isEmpty) {
      _message(context, tr('L’activité est obligatoire.'));
      return;
    }
    final (heureDebut, heureFin) = _decoupePlage(plage.text);
    final cree = await widget.service.creerPlanning({
      if (!personne.externe) 'membre_id': personne.id,
      if (personne.externe) 'personne_externe_id': personne.id,
      'activite': activite.text.trim(),
      'date': _dateIso(date),
      if (heureDebut.isNotEmpty) 'heure_debut': heureDebut,
      if (heureFin.isNotEmpty) 'heure_fin': heureFin,
      if (roleService.text.trim().isNotEmpty)
        'role_service': roleService.text.trim(),
    });
    if (!mounted) return;
    _message(
      context,
      cree ? tr('Créneau créé.') : tr('Création impossible.'),
    );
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
          title: Text(tr('Modifier le créneau')),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              TextField(
                controller: activite,
                decoration: InputDecoration(labelText: tr('Activité')),
              ),
              ListTile(
                contentPadding: EdgeInsets.zero,
                title: Text(tr('Date')),
                subtitle: Text(afficherDate(date)),
                trailing: TextButton(
                  onPressed: () async {
                    final d = await _choisirDate(context, date);
                    if (d != null) setEtat(() => date = d);
                  },
                  child: Text(tr('Choisir')),
                ),
              ),
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: heureDebut,
                      decoration: InputDecoration(
                        labelText: tr('Début (HH:MM)'),
                        border: OutlineInputBorder(),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextField(
                      controller: heureFin,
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
                controller: roleService,
                decoration: InputDecoration(
                  labelText: tr('Rôle de service (facultatif)'),
                  border: OutlineInputBorder(),
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(false),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(true),
              child: Text(tr('Enregistrer')),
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
      modifie ? tr('Créneau modifié.') : tr('Modification impossible.'),
    );
    if (modifie) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final plannings = widget.service.plannings;
    return PageAdmin(
      titre: tr('Planning des responsables'),
      enfant: !_charge
          ? const Center(child: CircularProgressIndicator())
          : ListView(
              padding: EdgeInsets.fromLTRB(
                  20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
              children: [
                SizedBox(
                  width: double.infinity,
                  child: FilledButton(
                    onPressed: _creer,
                    child: Text(tr('+ Nouveau créneau')),
                  ),
                ),
                const SizedBox(height: 14),
                if (plannings.isEmpty)
                  _CarteVide(tr('Aucun créneau planifié.'))
                else
                  _CarteLignesCompta(
                    enfants: [
                      for (final p in plannings)
                        _LigneCompta(
                          pastille: Icon(
                            Icons.event_available_outlined,
                            size: 18,
                            color: CouleursTheme.orIcone(context),
                          ),
                          titre: p.titre,
                          titreWidget: Row(
                            children: [
                              Flexible(
                                child: Text(
                                  p.titre,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(
                                    fontSize: 14.7,
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                              if (p.heureDebut.isNotEmpty ||
                                  p.heureFin.isNotEmpty) ...[
                                const SizedBox(width: 8),
                                Text(
                                  [
                                    p.heureDebut,
                                    if (p.heureFin.isNotEmpty)
                                      '– ${p.heureFin}',
                                  ].join(' ').trim(),
                                  style: TextStyle(
                                    fontSize: 14.7,
                                    fontWeight: FontWeight.w600,
                                    color: CouleursTheme.doux(context),
                                  ),
                                ),
                              ],
                            ],
                          ),
                          sousTitre: [
                            if (p.date != null) _dateJJMMAAAA(p.date!),
                            if (p.membreNom.isNotEmpty)
                              p.roleService.isNotEmpty
                                  ? '${p.membreNom} (${p.roleService})'
                                  : p.membreNom,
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
              ],
            ),
    );
  }
}
