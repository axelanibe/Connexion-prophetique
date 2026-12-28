// Nouvelle Librairie, tranche T7, 26 nov. 2026.
// Titre Connexion Prophétique sur la même ligne que le
// panier avec pastille et le bouton + Ajouter, filtres Tous,
// Nouveautés, Mes achats sur une seule ligne en pastilles
// de largeur égale, recherche tactile ouvrant une feuille
// en bas comme le tiroir de l'indicatif du pays à
// l'inscription, livres en sections repliables par
// catégorie, bouton Acheter gardé à sa place, menu trois
// points Partager, Modifier, Retirer. Données par l'API
// existante, l'espace en ligne est le modèle. Pas de cartes
// couverture 2:3, pas de page panier avec paiement : le
// sac ouvre seulement la liste du panier avec son total.
import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import '../app_models.dart';
import 'etat_vide.dart';
import 'garde_ios_paiements.dart';
import 'etats_ux.dart';
import 'modeles_librairie.dart';
import 'palette.dart';
import 'service_librairie.dart';
import '../i18n.dart';

// Gris convertis au thème, 3 déc. 2026 : en clair, les
// valeurs restent proches des anciennes, pastille #EEF2F9,
// doux #54626F, ligne #DCE2E9 ; en sombre elles suivent le
// thème, texte secondaire en blanc, consigne d'Axel.
Color _grisFond(BuildContext context) => CouleursTheme.pastille(context);
Color _grisTexte(BuildContext context) => CouleursTheme.doux(context);
Color _grisBord(BuildContext context) => CouleursTheme.ligne(context);
Color _vert(BuildContext context) => CouleursTheme.estSombre(context)
    ? const Color(0xFF81C784)
    : const Color(0xFF1B5E20);
Color _fondVert(BuildContext context) => CouleursTheme.estSombre(context)
    ? const Color(0xFF14301C)
    : const Color(0xFFE8F5E9);

class PageLibrairieNouvelle extends StatefulWidget {
  const PageLibrairieNouvelle({super.key, this.service, this.onLireLivre});
  final ServiceLibrairie? service;

  /// Ouverture du lecteur pour un livre acheté, branchée
  /// à la bascule T11. Sans elle, un message le dit.
  final void Function(Book livre)? onLireLivre;

  @override
  State<PageLibrairieNouvelle> createState() => _PageLibrairieNouvelleState();
}

class _PageLibrairieNouvelleState extends State<PageLibrairieNouvelle> {
  late final ServiceLibrairie _service;
  var _filtre = FiltreLibrairie.tous;
  var _requete = '';
  var _charge = false;
  final _repliees = <String>{};

  @override
  void initState() {
    super.initState();
    _service = widget.service ?? ServiceLibrairieReel();
    _charger();
  }

  Future<void> _charger() async {
    if (mounted) setState(() => _charge = false);
    await _service.charger();
    if (mounted) setState(() => _charge = true);
  }

  List<Book> get _visibles => filtrerLivres(
        _service.livres,
        requete: _requete,
        filtre: _filtre,
        estAchete: _service.estAchete,
      );

  void _dire(String message) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
  }

  /// Feuille de recherche, patron de choisirIndicatif :
  /// 85 % de hauteur, titre, champ en haut, liste des
  /// livres en dessous. Saisir filtre la liste et le
  /// catalogue en direct ; toucher un livre le choisit et
  /// referme la feuille.
  Future<void> _ouvrirRecherche() async {
    var requeteFeuille = _requete;
    var generation = 0;
    // Lot 3, diagnostic 10 déc. 2026 : le fond suit le thème
    // de l'appelant, et le contenu aussi. showModalBottomSheet
    // reprend les thèmes de l'appelant dans la feuille, le
    // titre bleu nuit sur fond sombre du rapport ne se
    // produit pas, le titre est clair sur fond sombre.
    final choisi = await showModalBottomSheet<String>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.fond(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
        final resultats =
            filtrerLivres(_service.livres, requete: requeteFeuille);
        return SizedBox(
          height: MediaQuery.of(ctx).size.height * 0.85,
          child: Padding(
            padding: EdgeInsets.fromLTRB(
                16, 16, 16, MediaQuery.of(ctx).viewInsets.bottom + 16),
            child: Column(children: [
              Text(tr('Rechercher un livre'),
                  style: TextStyle(
                      fontSize: 17,
                      fontWeight: FontWeight.w800,
                      color: CouleursTheme.encre(ctx))),
              const SizedBox(height: 12),
              TextFormField(
                key: ValueKey('recherche-$generation'),
                initialValue: _requete,
                autofocus: true,
                decoration: InputDecoration(
                  prefixIcon: const Icon(LucideIcons.search),
                  hintText: tr('Rechercher un titre, un auteur…'),
                  filled: true,
                  fillColor: CouleursTheme.carte(ctx),
                  border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(14)),
                ),
                onChanged: (v) {
                  setS(() => requeteFeuille = v);
                  setState(() => _requete = v);
                },
              ),
              if (requeteFeuille.trim().isNotEmpty) ...[
                const SizedBox(height: 4),
                Align(
                  alignment: Alignment.centerLeft,
                  child: TextButton(
                    onPressed: () {
                      setS(() {
                        requeteFeuille = '';
                        generation++;
                      });
                      setState(() => _requete = '');
                    },
                    child: Text(tr('Effacer la recherche')),
                  ),
                ),
              ],
              const SizedBox(height: 4),
              Expanded(
                child: resultats.isEmpty
                    ? Center(child: Text(tr('Aucun livre trouvé.')))
                    : ListView(children: [
                        for (final livre in resultats)
                          ListTile(
                            title: Text(livre.title,
                                style: const TextStyle(
                                    fontWeight: FontWeight.w600)),
                            subtitle: Text(livre.author),
                            trailing: gardeIosPaiementsActive
                                ? null
                                : Text(fcfaLivre(livre.price),
                                    style: TextStyle(
                                        color: CouleursTheme.orTexte(ctx),
                                        fontWeight: FontWeight.w700)),
                            onTap: () => Navigator.pop(ctx, livre.title),
                          ),
                      ]),
              ),
            ]),
          ),
        );
      }),
    );
    if (choisi != null && mounted) setState(() => _requete = choisi);
  }

  /// Panier, sans paiement : lignes, total, retrait. Un vrai
  /// panneau (60 % de l'écran), pas le petit carré vide que
  /// montrait la feuille à la hauteur de son contenu.
  Future<void> _ouvrirPanier() async {
    if (gardeIosPaiementsActive) return;
    // Lot 3, diagnostic 10 déc. 2026 : même remarque que la
    // feuille de recherche, le fond suit le thème de
    // l'appelant, comme le contenu de la feuille.
    await showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) {
        return SizedBox(
          height: MediaQuery.of(ctx).size.height * 0.62,
          child: StatefulBuilder(
            builder: (ctx, setFeuille) => Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      decoration: BoxDecoration(
                        color: _grisBord(ctx),
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: Text(tr('Panier'),
                            style: TextStyle(
                                fontSize: 17,
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(ctx))),
                      ),
                      IconButton(
                        tooltip: tr('Fermer'),
                        icon: const Icon(Icons.close),
                        onPressed: () => Navigator.pop(ctx),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Expanded(
                    child: _service.panier.isEmpty
                        ? Center(
                            child: Column(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                Icon(LucideIcons.shoppingBag,
                                    size: 40, color: _grisTexte(ctx)),
                                SizedBox(height: 12),
                                Text(tr('Votre panier est vide.')),
                              ],
                            ),
                          )
                        : ListView(
                            children: [
                              for (final livre in _service.panier)
                                ListTile(
                                  contentPadding: EdgeInsets.zero,
                                  title: Text(livre.title,
                                      style: const TextStyle(
                                          fontWeight: FontWeight.w600)),
                                  subtitle: gardeIosPaiementsActive
                                      ? null
                                      : Text(fcfaLivre(livre.price)),
                                  trailing: IconButton(
                                    tooltip: tr('Retirer'),
                                    icon: const Icon(Icons.delete_outlined),
                                    onPressed: () async {
                                      await _service.retirerDuPanier(livre);
                                      setFeuille(() {});
                                      if (mounted) setState(() {});
                                    },
                                  ),
                                ),
                            ],
                          ),
                  ),
                  if (_service.panier.isNotEmpty &&
                      !gardeIosPaiementsActive) ...[
                    const Divider(),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Text(tr('Total à régler'),
                            style: TextStyle(fontWeight: FontWeight.w700)),
                        Text(
                            fcfaLivre(_service.panier
                                .fold<int>(0, (s, b) => s + b.price)),
                            style: TextStyle(
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.orTexte(ctx))),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ),
        );
      },
    );
    if (mounted) setState(() {});
  }

  /// Formulaire Ajouter et Modifier, mêmes champs que la
  /// feuille en ligne, avec la catégorie (liste fermée) et
  /// l'import du fichier PDF ou EPUB, T11. Les octets sont
  /// lus par le sélecteur, jamais un chemin, pour que le
  /// web choisisse aussi le fichier.
  Future<void> _feuilleLivre({Book? livre}) async {
    if (gardeIosPaiementsActive) return;
    var titre = livre?.title ?? '';
    var auteur = livre?.author ?? '';
    var prix = livre == null ? '' : livre.price.toString();
    var format = livre?.format ?? '';
    var description = livre?.description ?? '';
    var categorie = livre == null ? 'À classer' : categorieLivre(livre);
    List<int>? fichierBytes;
    String? fichierNom;
    var erreur = '';
    // Lot 3, diagnostic 10 déc. 2026 : même remarque que la
    // feuille de recherche, le fond suit le thème de
    // l'appelant, comme le contenu de la feuille.
    final ok = await showModalBottomSheet<bool>(
      context: context,
      isScrollControlled: true,
      backgroundColor: CouleursTheme.carte(context),
      shape: const RoundedRectangleBorder(
          borderRadius: BorderRadius.vertical(top: Radius.circular(16))),
      builder: (ctx) => StatefulBuilder(builder: (ctx, setS) {
        Widget champ(String valeur, String label,
            {int lignes = 1,
            bool nombre = false,
            required void Function(String v) onChanged}) {
          return Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: TextFormField(
              initialValue: valeur,
              maxLines: lignes,
              keyboardType: nombre
                  ? TextInputType.number
                  : (lignes > 1 ? TextInputType.multiline : TextInputType.text),
              onChanged: onChanged,
              decoration: InputDecoration(
                labelText: label,
                filled: true,
                fillColor: _grisFond(ctx),
                border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(12),
                    borderSide: BorderSide.none),
              ),
            ),
          );
        }

        return Padding(
          padding: EdgeInsets.fromLTRB(
              16, 16, 16, MediaQuery.of(ctx).viewInsets.bottom + 16),
          child: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                    livre == null
                        ? tr('Nouveau livre')
                        : tr('Modifier le livre'),
                    style: TextStyle(
                        fontSize: 17,
                        fontWeight: FontWeight.w800,
                        color: CouleursTheme.encre(ctx))),
                const SizedBox(height: 12),
                champ(titre, tr('Titre'), onChanged: (v) => titre = v),
                champ(auteur, tr('Auteur'), onChanged: (v) => auteur = v),
                champ(prix, tr('Prix (FCFA)'),
                    nombre: true, onChanged: (v) => prix = v),
                champ(format, tr('Format (PDF, EPUB…)'),
                    onChanged: (v) => format = v),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: DropdownButtonFormField<String>(
                    value: categorie,
                    decoration: InputDecoration(
                      labelText: tr('Catégorie'),
                      filled: true,
                      fillColor: _grisFond(ctx),
                      border: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide.none),
                    ),
                    items: [
                      for (final c in kCategoriesLivre)
                        DropdownMenuItem(value: c, child: Text(c)),
                    ],
                    onChanged: (v) {
                      if (v != null) categorie = v;
                    },
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: OutlinedButton.icon(
                    onPressed: () async {
                      final choix = await FilePicker.platform.pickFiles(
                        type: FileType.custom,
                        allowedExtensions: const ['pdf', 'epub'],
                        withData: true,
                      );
                      final f = choix?.files.single;
                      if (f == null) return;
                      final octets = f.bytes;
                      if (octets == null || octets.isEmpty) {
                        setS(() => erreur = tr(
                            'Fichier illisible. Choisis un PDF ou un EPUB.'));
                        return;
                      }
                      setS(() {
                        fichierBytes = octets;
                        fichierNom = f.name;
                        erreur = '';
                      });
                    },
                    icon: const Icon(Icons.upload_file_outlined),
                    label: Text(fichierNom ?? tr('Fichier PDF ou EPUB')),
                  ),
                ),
                champ(description, tr('Description'),
                    lignes: 3, onChanged: (v) => description = v),
                if (erreur.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    // Lot 3, diagnostic 10 déc. 2026 : rouge qui
                    // suit le thème de la feuille. Aucun rouge
                    // fixe ne passe les 4,5 pour 1 sur les deux
                    // fonds, blanc en clair et carte sombre en
                    // sombre. Rouge clair 5,34 pour 1 en sombre,
                    // rouge foncé 6,54 pour 1 en clair.
                    child: Text(erreur,
                        style: TextStyle(
                            color: CouleursTheme.estSombre(ctx)
                                ? const Color(0xFFE57373)
                                : const Color(0xFFB3261E))),
                  ),
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: FilledButton(
                    // Lot 3, diagnostic 10 déc. 2026 : texte blanc
                    // explicite. Le fond bleu nuit est fixe, mais
                    // la couleur du texte venait du thème du
                    // bouton, bleu nuit en sombre, donc le libellé
                    // disparaissait sur le fond bleu nuit.
                    style: FilledButton.styleFrom(
                        backgroundColor: PaletteNouvelle.bleuNuit,
                        foregroundColor: Colors.white),
                    onPressed: () async {
                      final p =
                          int.tryParse(prix.replaceAll(RegExp(r'[^0-9]'), ''));
                      if (titre.trim().isEmpty ||
                          auteur.trim().isEmpty ||
                          p == null ||
                          p < 1) {
                        setS(() => erreur = tr(
                            'Titre, auteur et prix (1 FCFA minimum) sont obligatoires.'));
                        return;
                      }
                      try {
                        if (livre == null) {
                          await _service.publierLivre(
                            titre: titre.trim(),
                            auteur: auteur.trim(),
                            prixFcfa: p,
                            description: description.trim(),
                            format: format.trim(),
                            categorie: categorie,
                            fichierBytes: fichierBytes,
                            fichierNom: fichierNom,
                          );
                        } else {
                          await _service.modifierLivre(
                            livre,
                            titre: titre.trim(),
                            auteur: auteur.trim(),
                            prixFcfa: p,
                            description: description.trim(),
                            format: format.trim(),
                            categorie: categorie,
                            fichierBytes: fichierBytes,
                            fichierNom: fichierNom,
                          );
                        }
                        if (ctx.mounted) Navigator.pop(ctx, true);
                      } catch (e) {
                        setS(() => erreur = 'Publication refusée ($e).');
                      }
                    },
                    child:
                        Text(livre == null ? tr('Publier') : tr('Enregistrer')),
                  ),
                ),
              ],
            ),
          ),
        );
      }),
    );
    if (ok == true && mounted) {
      setState(() {});
      _dire(livre == null ? tr('Livre publié.') : tr('Livre modifié.'));
    }
  }

  Future<void> _retirerLivre(Book livre) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(tr('Retirer ce livre ?')),
        content: Text(tr(
            'Le livre disparaîtra du catalogue. Les achats déjà payés ne changent pas.')),
        actions: [
          TextButton(
              onPressed: () => Navigator.pop(ctx, false),
              child: Text(tr('Annuler'))),
          FilledButton(
              onPressed: () => Navigator.pop(ctx, true),
              child: Text(tr('Retirer'))),
        ],
      ),
    );
    if (ok != true) return;
    try {
      await _service.retirerLivre(livre);
      if (mounted) setState(() {});
      _dire(tr('Livre retiré du catalogue.'));
    } catch (e) {
      _dire('Retrait refusé ($e).');
    }
  }

  Future<void> _acheter(Book livre) async {
    if (gardeIosPaiementsActive && !_service.estAchete(livre)) return;
    final action = await _service.acheter(livre);
    if (!mounted) return;
    setState(() {});
    switch (action) {
      case ActionAchat.lire:
        if (widget.onLireLivre != null) {
          widget.onLireLivre!(livre);
        } else {
          _dire(tr('Ouverture du livre à la bascule.'));
        }
      case ActionAchat.voirPanier:
        _ouvrirPanier();
      case ActionAchat.ajoute:
        _dire(tr('Ajouté au panier.'));
      case ActionAchat.refuseIos:
        _dire(tr(texteAccesCompteIos));
    }
  }

  Widget _pastille(FiltreLibrairie valeur) {
    final actif = _filtre == valeur;
    return Expanded(
      child: InkWell(
        customBorder: const StadiumBorder(),
        onTap: () => setState(() => _filtre = valeur),
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 8),
          decoration: BoxDecoration(
            color: actif ? PaletteNouvelle.bleuNuit : _grisFond(context),
            borderRadius: BorderRadius.circular(20),
          ),
          alignment: Alignment.center,
          child: Text(
              tr(gardeIosPaiementsActive && valeur == FiltreLibrairie.achats
                  ? 'Mes livres'
                  : valeur.libelle),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                  color: actif ? Colors.white : _grisTexte(context),
                  fontSize: 12,
                  fontWeight: actif ? FontWeight.w700 : FontWeight.w500)),
        ),
      ),
    );
  }

  /// Carte livre, correction de suivi 27 nov. 2026 : ligne
  /// horizontale de la maquette, bookRow. Petit bouton à
  /// droite, à côté du menu trois points, libellés selon
  /// l'état : Lire l'ouvrage, Dans le panier, Acheter.
  Widget _carteLivre(Book livre) {
    final achete = _service.estAchete(livre);
    final dansPanier = _service.dansPanier(livre);
    final couleurBouton = achete
        ? PaletteNouvelle.bleuNuit
        // Gris gardé en littéral : le libellé est blanc, un fond
        // doux serait blanc en sombre et le texte invisible.
        : dansPanier
            ? const Color(0xFF6B7280)
            : PaletteNouvelle.bleuNuit;
    // Lot 7, diagnostic 10 déc. 2026 : à 320 px, la colonne du
    // texte ne mesure que 42 px quand le bouton dit « Lire
    // l'ouvrage ». Libellés courts sous 360 px.
    final etroit = MediaQuery.sizeOf(context).width < 360;
    final libelleBouton = etroit
        ? (achete
            ? tr('Lire')
            : dansPanier
                ? tr('Panier')
                : 'Acheter')
        : (achete
            ? tr("Lire l'ouvrage")
            : dansPanier
                ? tr('Dans le panier')
                : 'Acheter');
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
        child: Row(
          children: [
            Container(
              width: 36,
              height: 36,
              decoration: BoxDecoration(
                color: PaletteNouvelle.bleuNuit,
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(
                LucideIcons.bookOpen,
                color: Colors.white,
                size: 18,
              ),
            ),
            const SizedBox(width: 11),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          livre.title,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: const TextStyle(
                            fontSize: 14,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ),
                      if (livreEstNouveau(livre)) ...[
                        const SizedBox(width: 6),
                        Container(
                          padding: const EdgeInsets.symmetric(
                            horizontal: 6,
                            vertical: 2,
                          ),
                          decoration: BoxDecoration(
                            color: _fondVert(context),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text(
                            'NOUVEAU',
                            style: TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w700,
                              color: _vert(context),
                            ),
                          ),
                        ),
                      ],
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    livre.author,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(fontSize: 12, color: _grisTexte(context)),
                  ),
                  Text(
                    [
                      if (livre.format.trim().isNotEmpty) livre.format.trim(),
                      if (!gardeIosPaiementsActive) fcfaLivre(livre.price),
                    ].join(' · '),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(fontSize: 12, color: _grisTexte(context)),
                  ),
                  Text(
                    achete
                        ? tr('Fichier débloqué, prêt à lire')
                        : gardeIosPaiementsActive
                            ? tr('Accès lié à votre compte')
                            : tr('Accès immédiat après paiement'),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontSize: 12,
                      color: achete ? _vert(context) : _grisTexte(context),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 8),
            Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                if (achete || !gardeIosPaiementsActive)
                  FilledButton(
                    style: FilledButton.styleFrom(
                      backgroundColor: couleurBouton,
                      minimumSize: const Size(0, 38),
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 8,
                      ),
                      shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(9),
                      ),
                    ),
                    onPressed: () => _acheter(livre),
                    child: Text(
                      libelleBouton,
                      style: const TextStyle(
                        fontSize: 12.5,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                PopupMenuButton<String>(
                  tooltip: tr('Actions'),
                  icon: const Icon(LucideIcons.ellipsisVertical),
                  onSelected: (v) async {
                    if (v == 'partager') {
                      await _service.partager(livre);
                    } else if (v == 'modifier') {
                      await _feuilleLivre(livre: livre);
                    } else if (v == 'retirer') {
                      await _retirerLivre(livre);
                    }
                  },
                  itemBuilder: (_) => [
                    PopupMenuItem(
                        value: 'partager', child: Text(tr('Partager'))),
                    if (_service.estAdminGeneral && !gardeIosPaiementsActive)
                      PopupMenuItem(
                          value: 'modifier', child: Text(tr('Modifier'))),
                    if (_service.estAdminGeneral && !gardeIosPaiementsActive)
                      PopupMenuItem(
                          value: 'retirer',
                          child: Text(tr('Retirer'),
                              style:
                                  const TextStyle(color: Color(0xFFB3261E)))),
                  ],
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
    final visibles = _visibles;
    final compteur =
        '${visibles.length} ${visibles.length == 1 ? 'ouvrage disponible' : 'ouvrages disponibles'}';
    final sections = grouperLivresParCategorie(visibles);
    final nbPanier = _service.panier.length;
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 16, 16, 16 + MediaQuery.paddingOf(context).bottom),
      children: [
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
              color: CouleursTheme.carte(context),
              borderRadius: BorderRadius.circular(16)),
          child: Column(children: [
            Row(children: [
              Expanded(
                child: Text('CONNEXION PROPHÉTIQUE',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                        fontFamily: 'Cinzel',
                        fontSize: 11.5,
                        fontWeight: FontWeight.w700,
                        letterSpacing: 0.8,
                        color: CouleursTheme.orTexte(context))),
              ),
              const SizedBox(width: 8),
              if (!gardeIosPaiementsActive)
                Container(
                  decoration: BoxDecoration(
                      color: _grisFond(context),
                      borderRadius: BorderRadius.circular(12)),
                  child: IconButton(
                    key: const ValueKey('boutonPanier'),
                    tooltip: tr('Panier'),
                    icon: Badge(
                        backgroundColor: PaletteNouvelle.or,
                        isLabelVisible: nbPanier > 0,
                        label: Text('$nbPanier',
                            style: const TextStyle(
                                color: Colors.white,
                                fontSize: 10,
                                fontWeight: FontWeight.bold)),
                        child: Icon(LucideIcons.shoppingBag,
                            color: _grisTexte(context))),
                    onPressed: _ouvrirPanier,
                  ),
                ),
              if (_service.estAdminGeneral && !gardeIosPaiementsActive) ...[
                const SizedBox(width: 4),
                // Lot 7, diagnostic 10 déc. 2026 : avec le bouton
                // Ajouter, le titre ne garde que 101 px à 320 px.
                // Bouton en icône seule sous 360 px.
                if (MediaQuery.sizeOf(context).width < 360)
                  IconButton(
                    key: const ValueKey('boutonAjouter'),
                    tooltip: tr('Ajouter'),
                    onPressed: () => _feuilleLivre(),
                    icon: const Icon(Icons.add),
                  )
                else
                  OutlinedButton(
                    key: const ValueKey('boutonAjouter'),
                    style: OutlinedButton.styleFrom(
                        side: BorderSide(color: _grisBord(context)),
                        foregroundColor: CouleursTheme.encre(context)),
                    onPressed: () => _feuilleLivre(),
                    child: Text(tr('+ Ajouter')),
                  ),
              ],
            ]),
            const SizedBox(height: 12),
            InkWell(
              key: const ValueKey('champRecherche'),
              borderRadius: BorderRadius.circular(12),
              onTap: _ouvrirRecherche,
              child: Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
                decoration: BoxDecoration(
                    color: _grisFond(context),
                    borderRadius: BorderRadius.circular(12)),
                child: Row(children: [
                  Icon(LucideIcons.search, color: _grisTexte(context)),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                        _requete.isEmpty
                            ? tr('Rechercher un titre, un auteur…')
                            : _requete,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                            color: _requete.isEmpty
                                ? _grisTexte(context)
                                : CouleursTheme.encre(context))),
                  ),
                  if (_requete.isNotEmpty)
                    Semantics(
                      button: true,
                      label: tr('Effacer la recherche'),
                      child: InkWell(
                        key: const ValueKey('effacerRecherche'),
                        customBorder: const CircleBorder(),
                        onTap: () => setState(() => _requete = ''),
                        child: SizedBox(
                          width: 48,
                          height: 48,
                          child: Icon(LucideIcons.x,
                              size: 18, color: _grisTexte(context)),
                        ),
                      ),
                    ),
                ]),
              ),
            ),
            const SizedBox(height: 12),
            Row(children: [
              _pastille(FiltreLibrairie.tous),
              const SizedBox(width: 8),
              _pastille(FiltreLibrairie.nouveautes),
              const SizedBox(width: 8),
              _pastille(FiltreLibrairie.achats),
            ]),
          ]),
        ),
        if (gardeIosPaiementsActive) ...[
          const SizedBox(height: 12),
          const RappelAccesCompteIos(),
        ],
        Padding(
          padding: const EdgeInsets.only(top: 16, bottom: 8),
          child: Text(compteur,
              style: TextStyle(fontSize: 12, color: _grisTexte(context))),
        ),
        if (!_charge)
          const Padding(
            padding: EdgeInsets.symmetric(vertical: 16),
            child: EtatChargement(),
          )
        else if (_service.livres.isEmpty)
          _service.aEchoue
              ? EtatErreur(
                  message: tr(
                      'Le catalogue ne peut pas être chargé. Vérifiez votre connexion, puis réessayez.'),
                  onReessayer: _charger,
                )
              : EtatVide(
                  icone: Icon(
                    Icons.book_outlined,
                    color: CouleursTheme.orIcone(context),
                  ),
                  texte: tr(
                      'Le catalogue est vide. La structure ajoute les ouvrages depuis son espace.'),
                  actionLabel: tr('Actualiser'),
                  onAction: _charger,
                )
        else if (visibles.isEmpty)
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(vertical: 48, horizontal: 16),
            decoration: BoxDecoration(
                color: CouleursTheme.carte(context),
                borderRadius: BorderRadius.circular(16)),
            child: Column(children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                    color: _grisFond(context),
                    borderRadius: BorderRadius.circular(12)),
                child: Icon(Icons.book_outlined, color: _grisTexte(context)),
              ),
              const SizedBox(height: 12),
              Text(tr('Aucun livre trouvé'),
                  style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: CouleursTheme.encre(context))),
              const SizedBox(height: 4),
              Text(tr('Essayez un autre mot-clé ou réinitialisez les filtres.'),
                  textAlign: TextAlign.center,
                  style: TextStyle(color: _grisTexte(context))),
              const SizedBox(height: 16),
              OutlinedButton(
                  onPressed: () => setState(() {
                        _requete = '';
                        _filtre = FiltreLibrairie.tous;
                      }),
                  style:
                      OutlinedButton.styleFrom(minimumSize: const Size(48, 48)),
                  child: Text(tr('Afficher tout le catalogue'))),
            ]),
          )
        else
          for (final entree in sections.entries)
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                InkWell(
                  key: ValueKey('section-${entree.key}'),
                  onTap: () => setState(() {
                    if (_repliees.contains(entree.key)) {
                      _repliees.remove(entree.key);
                    } else {
                      _repliees.add(entree.key);
                    }
                  }),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    child: Row(children: [
                      Expanded(
                        child: Text(
                            '${tr(entree.key)} (${entree.value.length})',
                            style: TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w800,
                                color: CouleursTheme.encre(context))),
                      ),
                      Icon(
                          _requete.isNotEmpty || !_repliees.contains(entree.key)
                              ? LucideIcons.chevronUp
                              : LucideIcons.chevronDown,
                          color: _grisTexte(context)),
                    ]),
                  ),
                ),
                if (_requete.isNotEmpty || !_repliees.contains(entree.key))
                  for (final livre in entree.value) _carteLivre(livre),
              ],
            ),
      ],
    );
  }
}
