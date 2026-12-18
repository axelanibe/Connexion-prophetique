// Établissements, tranche T18, 27 nov. 2026.
// Disposition de l'ancienne version, décision d'Axel du
// 26 nov. 17 h 01 : le bureau est dans son établissement.
// Les compteurs viennent du serveur, jamais de données en dur.
import 'package:flutter/material.dart';

import '../i18n.dart';
import 'modeles_profil.dart';
import 'modeles_t18.dart';
import 'page_cellules.dart';
import 'palette.dart';
import 'service_t18.dart';
import 'smart.dart' show RetourEcrit;

/// Boutons du lot Espace structure : action principale bleu nuit
/// à texte blanc, action secondaire or foncé à texte blanc.
/// Les états désactivés gardent leurs couleurs par défaut (la
/// résolution à null laisse la place au style par défaut) et les
/// styles explicites aux points d'appel priment sur ce thème local.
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

/// Page « Nos établissements ».
class PageEtablissements extends StatefulWidget {
  const PageEtablissements({
    super.key,
    required this.service,
    this.onOuvrirStructure,
    this.poussee = false,
  });

  final ServiceT18 service;

  /// Ouverture de la vue Structure, pour la carte pointillée.
  final VoidCallback? onOuvrirStructure;

  /// Vrai quand la page est poussée depuis une autre page :
  /// une AppBar avec flèche retour s'affiche alors. En
  /// destination, le chevron de la coquille suffit, pas de
  /// double barre, et la barre du bas reste visible.
  final bool poussee;

  @override
  State<PageEtablissements> createState() => _PageEtablissementsState();
}

class _PageEtablissementsState extends State<PageEtablissements> {
  var _charge = false;

  /// Recherche locale et filtre « Mon étab. », lot scanner
  /// 29 nov. 2026 : aucun appel serveur, aucune écriture.
  final _recherche = TextEditingController();
  var _filtreRecherche = '';
  var _monEtabSeulement = false;

  @override
  void dispose() {
    _recherche.dispose();
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    _charger();
  }

  Future<void> _charger() async {
    await widget.service.chargerEtablissements();
    await widget.service.chargerAccesAdmin();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _renommer(EtablissementAdmin e) async {
    final nom = await _demanderNom(
      context,
      tr('Renommer l’établissement'),
      initial: e.nom,
    );
    if (nom == null || nom.trim().isEmpty || nom.trim() == e.nom) return;
    final ok = await widget.service.renommerEtablissement(e.id, nom.trim());
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          ok ? tr('Établissement renommé.') : tr('Renommage impossible.'),
        ),
      ),
    );
  }

  List<EtablissementAdmin> get _visibles {
    final saisie = _filtreRecherche.trim().toLowerCase();
    return widget.service.etablissements.where((e) {
      if (_monEtabSeulement && !e.estMien) return false;
      if (saisie.isEmpty) return true;
      return e.nom.toLowerCase().contains(saisie);
    }).toList();
  }

  void _ouvrir(EtablissementAdmin e) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => PageFicheEtablissement(
          service: widget.service,
          etablissement: e,
        ),
      ),
    );
  }

  void _renommerStructure() {
    // La ligne « Structure (Tous) » n'a pas d'objet serveur :
    // son nom ne se renomme pas depuis cet écran.
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          tr('La structure ne se renomme pas depuis cet écran.'),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final etablissements = _visibles;
    // Maquette, 1er déc. 2026 : les lignes dans une seule carte,
    // « Structure (Tous) » en dernière ligne. Les sous-titres
    // ville, « Siège » et nombre de membres de la maquette ne
    // sont pas fournis par le serveur : le sous-titre garde les
    // compteurs réels (activités, événements, actualités), sans
    // rien inventer.
    final contenu = ListView(
      padding: EdgeInsets.fromLTRB(
          20, 16, 20, 32 + MediaQuery.paddingOf(context).bottom),
      children: [
        TextField(
          controller: _recherche,
          style: TextStyle(color: CouleursTheme.encre(context)),
          decoration: InputDecoration(
            hintText: tr('Rechercher un établissement...'),
            filled: true,
            fillColor: CouleursTheme.carte(context),
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: BorderSide.none,
            ),
            suffixIcon: const Icon(Icons.search),
          ),
          onChanged: (v) => setState(() => _filtreRecherche = v),
        ),
        const SizedBox(height: 12),
        Align(
          alignment: Alignment.centerLeft,
          child: FilterChip(
            label: Text(tr('Mon établissement')),
            selected: _monEtabSeulement,
            onSelected: (v) => setState(() => _monEtabSeulement = v),
          ),
        ),
        const SizedBox(height: 14),
        if (!_charge)
          const Center(child: CircularProgressIndicator())
        else ...[
          if (widget.service.etablissements.isEmpty)
            Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: Text(
                tr('Aucun établissement pour le moment.'),
                style:
                    TextStyle(fontSize: 15, color: CouleursTheme.doux(context)),
              ),
            )
          else if (etablissements.isEmpty)
            Padding(
              padding: const EdgeInsets.only(bottom: 14),
              child: Text(
                tr('Aucun établissement trouvé.'),
                style:
                    TextStyle(fontSize: 15, color: CouleursTheme.doux(context)),
              ),
            ),
          _CarteLignes(
            enfants: [
              for (final e in etablissements)
                _LigneEtablissement(
                  nom: e.nom,
                  sousTitre: e.lieuAdresse.isEmpty
                      ? e.compteurs
                      : '${e.lieuAdresse} · ${e.compteurs}',
                  estMien: e.estMien,
                  onTap: () => _ouvrir(e),
                  onRenommer: () => _renommer(e),
                ),
              _LigneEtablissement(
                nom: tr('Structure (tous)'),
                onTap: widget.onOuvrirStructure,
                onRenommer: _renommerStructure,
              ),
            ],
          ),
          const SizedBox(height: 14),
          SectionMaCellule(etablissements: widget.service.etablissements),
        ],
      ],
    );
    if (!widget.poussee) return _themeBoutonsLot(context, contenu);
    return _themeBoutonsLot(
      context,
      Scaffold(
        backgroundColor: CouleursTheme.fond(context),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(
            tr('Nos établissements'),
            style: TextStyle(color: CouleursTheme.encre(context)),
          ),
          backgroundColor: CouleursTheme.fond(context),
          foregroundColor: CouleursTheme.encre(context),
        ),
        body: contenu,
      ),
    );
  }
}

/// Demande un nom dans un dialogue, pour renommer.
Future<String?> _demanderNom(
  BuildContext context,
  String titre, {
  String? initial,
}) async {
  final controle = TextEditingController(text: initial ?? '');
  return showDialog<String>(
    context: context,
    builder: (context) => _themeBoutonsLot(
        context,
        AlertDialog(
          title: Text(titre),
          content: TextField(
            controller: controle,
            autofocus: true,
            decoration: InputDecoration(
              labelText: tr('Nom de l’établissement'),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(),
              child: Text(tr('Annuler')),
            ),
            FilledButton(
              onPressed: () => Navigator.of(context).pop(controle.text),
              child: Text(tr('Enregistrer')),
            ),
          ],
        )),
  );
}

/// Une ligne d'établissement dans la carte unique, maquette
/// 1er déc. 2026 : pastille bâtiment 36 px, titre 14,7 px,
/// sous-titre 12,5 px, pastille or « Mon établissement »,
/// bouton outline « Renommer » sur chaque ligne.
class _LigneEtablissement extends StatelessWidget {
  const _LigneEtablissement({
    required this.nom,
    this.sousTitre,
    this.estMien = false,
    this.onTap,
    required this.onRenommer,
  });

  final String nom;
  final String? sousTitre;
  final bool estMien;
  final VoidCallback? onTap;
  final VoidCallback onRenommer;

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
                child: Icon(
                  Icons.apartment_outlined,
                  size: 18,
                  color: CouleursTheme.orIcone(context),
                ),
              ),
              const SizedBox(width: 11),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    // La pastille passe à la ligne quand le nom est
                    // long, au lieu de déborder.
                    Wrap(
                      spacing: 6,
                      runSpacing: 2,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        Text(
                          nom,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 14.7,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                        if (estMien)
                          Container(
                            padding: const EdgeInsets.symmetric(
                              horizontal: 9,
                              vertical: 3,
                            ),
                            decoration: BoxDecoration(
                              color: const Color(0xFFFEF9E0),
                              borderRadius: BorderRadius.circular(7),
                            ),
                            child: Text(
                              tr('Mon établissement'),
                              style: TextStyle(
                                fontSize: 11.8,
                                fontWeight: FontWeight.w800,
                                // Lot 4, diagnostic 10 déc. 2026 :
                                // or sur fond jaune pâle fixe, 1,9
                                // pour 1 en sombre et 3,3 pour 1 en
                                // clair. Or foncé fixe, 4,78 pour 1
                                // sur ce fond, dans les deux modes.
                                color: PaletteNouvelle.orFonce,
                              ),
                            ),
                          ),
                      ],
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
              const SizedBox(width: 11),
              OutlinedButton(
                onPressed: onRenommer,
                style: OutlinedButton.styleFrom(
                  foregroundColor: CouleursTheme.encre(context),
                  side: const BorderSide(color: Color(0xFFCBD5E1)),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                  padding: const EdgeInsets.symmetric(
                    horizontal: 14,
                    vertical: 7,
                  ),
                  minimumSize: const Size(0, 38),
                  tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                ),
                child: Text(tr('Renommer')),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Carte de lignes de la maquette, rayon 16, bordure
/// #E5E9F0, séparateur pleine largeur entre lignes.
class _CarteLignes extends StatelessWidget {
  const _CarteLignes({required this.enfants});
  final List<Widget> enfants;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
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

/// Fiche d'un établissement : actualités, activités,
/// programme à venir, responsables, mes attestations.
class PageFicheEtablissement extends StatefulWidget {
  const PageFicheEtablissement({
    super.key,
    required this.service,
    required this.etablissement,
    this.saisieActivite = false,
  });

  final ServiceT18 service;
  final EtablissementAdmin etablissement;

  /// Vrai quand on arrive pour publier une activité, salve
  /// 28 nov. 2026 : le champ de saisie prend le focus.
  final bool saisieActivite;

  @override
  State<PageFicheEtablissement> createState() => _PageFicheEtablissementState();
}

class _PageFicheEtablissementState extends State<PageFicheEtablissement> {
  var _charge = false;
  final _titreActivite = TextEditingController();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _titreActivite.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerFicheEtablissement(
      widget.etablissement.id,
    );
    await widget.service.chargerEnseignementDuJour();
    await widget.service.chargerEvenements();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _publierActivite() async {
    final titre = _titreActivite.text.trim();
    if (titre.isEmpty) return;
    final ok = await widget.service.publierActiviteEtablissement(
      widget.etablissement.id,
      titre,
    );
    if (!mounted) return;
    if (ok) _titreActivite.clear();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          ok ? tr('Activité publiée.') : tr('Publication impossible.'),
        ),
      ),
    );
  }

  /// Prochain camp de l'établissement, sinon de la structure,
  /// sinon « À confirmer ».
  EvenementAdmin? _prochainCamp() {
    final tous = widget.service.evenements;
    final ici = tous
        .where((e) => e.etablissementId == widget.etablissement.id)
        .toList();
    return EvenementAdmin.prochain(ici.isNotEmpty ? ici : tous);
  }

  @override
  Widget build(BuildContext context) {
    final fiche = widget.service.ficheEtablissement;
    final prochain = _prochainCamp();
    return _themeBoutonsLot(
      context,
      Scaffold(
        backgroundColor: CouleursTheme.fond(context),
        appBar: AppBar(
          automaticallyImplyLeading: false,
          leadingWidth: 84,
          leading: ModalRoute.of(context)?.canPop == true
              ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
              : null,
          title: Text(
            widget.etablissement.nom,
            // Lot 7, diagnostic 10 déc. 2026 : nom long sans
            // ellipsis dans le titre de la fiche.
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(color: CouleursTheme.encre(context)),
          ),
          backgroundColor: CouleursTheme.fond(context),
          foregroundColor: CouleursTheme.encre(context),
        ),
        body: !_charge
            ? const Center(child: CircularProgressIndicator())
            : ListView(
                padding: EdgeInsets.fromLTRB(
                    20, 20, 20, 32 + MediaQuery.paddingOf(context).bottom),
                children: [
                  if (widget.etablissement.lieuAdresse.isNotEmpty ||
                      widget.etablissement.joursHeuresPriere.isNotEmpty) ...[
                    _TitreSectionFiche(tr('Cellule de prière')),
                    const SizedBox(height: 10),
                    _LigneFiche(
                      titre: widget.etablissement.lieuAdresse.isEmpty
                          ? widget.etablissement.nom
                          : widget.etablissement.lieuAdresse,
                      sousTitre: formaterJoursHeuresPriere(
                          widget.etablissement.joursHeuresPriere),
                    ),
                    const SizedBox(height: 24),
                  ],
                  _TitreSectionFiche(tr('Actualités')),
                  const SizedBox(height: 10),
                  if (fiche != null && fiche.actualites.isNotEmpty)
                    for (final actu in fiche.actualites)
                      _LigneFiche(
                        titre: actu.titre,
                        sousTitre: actu.texte,
                      ),
                  const SizedBox(height: 24),
                  _TitreSectionFiche(tr('Activités')),
                  const SizedBox(height: 10),
                  if (fiche != null && fiche.activites.isNotEmpty)
                    for (final activite in fiche.activites)
                      _LigneFiche(
                        titre: activite.titre,
                        sousTitre: activite.description,
                      ),
                  if (widget.service.accesAdmin) ...[
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: TextField(
                            controller: _titreActivite,
                            autofocus: widget.saisieActivite,
                            style:
                                TextStyle(color: CouleursTheme.encre(context)),
                            decoration: InputDecoration(
                              labelText: tr('Nouvelle activité'),
                              border: OutlineInputBorder(),
                              filled: true,
                              fillColor: CouleursTheme.carte(context),
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        FilledButton(
                          onPressed: _publierActivite,
                          child: Text(tr('Publier')),
                        ),
                      ],
                    ),
                  ],
                  const SizedBox(height: 24),
                  _TitreSectionFiche(tr('Enseignement du jour')),
                  const SizedBox(height: 10),
                  if (widget.service.enseignementDuJour != null)
                    _LigneFiche(
                      titre: (widget.service.enseignementDuJour!['titre'] ?? '')
                          .toString(),
                      sousTitre: [
                        (widget.service.enseignementDuJour!['description'] ??
                                '')
                            .toString(),
                        (widget.service.enseignementDuJour!['orateur'] ?? '')
                            .toString(),
                      ].where((s) => s.isNotEmpty).join(' · '),
                    ),
                  const SizedBox(height: 24),
                  _TitreSectionFiche(tr('Programme à venir')),
                  const SizedBox(height: 10),
                  _LigneFiche(
                    titre: prochain?.nom ?? tr('À confirmer'),
                    sousTitre: prochain == null
                        ? ''
                        : [
                            if (prochain.dateDebut != null)
                              afficherDate(prochain.dateDebut!),
                            if (prochain.lieu.isNotEmpty) prochain.lieu,
                          ].join(' · '),
                  ),
                  const SizedBox(height: 24),
                  _TitreSectionFiche(tr('Responsables')),
                  const SizedBox(height: 10),
                  if (fiche != null &&
                      (fiche.bureau.isNotEmpty ||
                          fiche.nominations.isNotEmpty)) ...[
                    for (final m in fiche.bureau)
                      _LigneFiche(
                        titre: (m['nom'] ?? '').toString(),
                        sousTitre: (m['fonction'] ?? '').toString(),
                      ),
                    for (final n in fiche.nominations)
                      _LigneFiche(
                        titre: n.nomComplet,
                        sousTitre: '${n.fonctionLibelle} · ${n.porteeLibelle}',
                      ),
                  ],
                  if (widget.service.accesAdmin) ...[
                    const SizedBox(height: 12),
                    OutlinedButton.icon(
                      onPressed: () => _ajouterResponsable(context),
                      icon: const Icon(Icons.person_add_outlined),
                      label: Text(tr('Ajouter un responsable')),
                    ),
                  ],
                  const SizedBox(height: 24),
                  _TitreSectionFiche(tr('Mes attestations')),
                  const SizedBox(height: 10),
                  if (fiche != null && fiche.mesAttestations.isNotEmpty)
                    for (final a in fiche.mesAttestations)
                      _LigneFiche(
                        titre: a.type,
                        sousTitre: a.reference,
                      ),
                ],
              ),
      ),
    );
  }

  Future<void> _ajouterResponsable(BuildContext context) async {
    final nom = TextEditingController();
    final fonction = TextEditingController();
    final contact = TextEditingController();
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => _themeBoutonsLot(
          context,
          AlertDialog(
            title: Text(tr('Ajouter un responsable')),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: nom,
                  decoration: InputDecoration(labelText: tr('Nom')),
                ),
                TextField(
                  controller: fonction,
                  decoration: InputDecoration(labelText: tr('Fonction')),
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
          )),
    );
    if (ok != true) return;
    if (nom.text.trim().isEmpty || fonction.text.trim().isEmpty) return;
    final ajoute = await widget.service.ajouterResponsable(
      nom: nom.text.trim(),
      fonction: fonction.text.trim(),
      contact: contact.text.trim().isEmpty ? null : contact.text.trim(),
      etablissementId: widget.etablissement.id,
    );
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          ajoute ? tr('Responsable ajouté.') : tr('Ajout impossible.'),
        ),
      ),
    );
  }
}

class _TitreSectionFiche extends StatelessWidget {
  const _TitreSectionFiche(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Text(
      texte,
      style: TextStyle(
        fontFamily: 'Cinzel',
        fontSize: 18,
        fontWeight: FontWeight.w700,
        color: CouleursTheme.encre(context),
      ),
    );
  }
}

class _LigneFiche extends StatelessWidget {
  const _LigneFiche({required this.titre, required this.sousTitre});
  final String titre;
  final String sousTitre;

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 0,
      color: CouleursTheme.carte(context),
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
        side: BorderSide(color: CouleursTheme.ligne(context)),
      ),
      child: ListTile(
        title: Text(
          titre,
          style: const TextStyle(fontWeight: FontWeight.w600),
        ),
        subtitle: sousTitre.isEmpty ? null : Text(sousTitre),
      ),
    );
  }
}
