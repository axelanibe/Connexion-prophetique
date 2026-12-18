// Recherche globale, T11, 26 nov. 2026.
// Remplace l'ancienne RechercheGlobalePage, qui cherchait dans
// les anciennes données : livres, membres, versets et actualités,
// sur les services existants, sans rien inventer. Un toucher
// ouvre la bonne page : le livre dans la Librairie, le verset
// dans la Bible, le membre dans son profil Connexion,
// l'actualité dans Connexion. Les événements sont déjà sur
// l'accueil, ils ne sont pas repris ici.
import 'dart:async';

import 'package:flutter/material.dart';

import '../api.dart';
import '../app_models.dart';
import '../bible.dart';
import 'modeles_connexion.dart';
import 'modeles_librairie.dart';
import 'destinations.dart';
import 'page_profil_connexion.dart';
import '../visite_guidee.dart';
import 'palette.dart';
import 'roles_acces.dart';
import 'smart.dart' show RetourEcrit;
import '../i18n.dart';

class PageRechercheGlobale extends StatefulWidget {
  const PageRechercheGlobale({
    super.key,
    required this.serviceConnexion,
    this.onOuvrirLivre,
    this.onOuvrirVerset,
    this.onOuvrirActualite,
    this.onOuvrirDestination,
    this.role,
  });
  final ServiceConnexion serviceConnexion;

  /// Livre touché : la racine ouvre la Librairie, dans Plus.
  final void Function(Book livre)? onOuvrirLivre;

  /// Verset touché, livre 0..65 et chapitre : la racine ouvre
  /// l'onglet Bible à cet endroit.
  final void Function(int livre, int chapitre)? onOuvrirVerset;

  /// Actualité touchée : la racine ouvre l'onglet Connexion.
  final VoidCallback? onOuvrirActualite;
  final void Function(DestinationNouvelle)? onOuvrirDestination;

  /// Rôle du compte, actions filtrées comme les menus.
  final RoleCompte? role;

  @override
  State<PageRechercheGlobale> createState() => _PageRechercheGlobaleState();
}

class _PageRechercheGlobaleState extends State<PageRechercheGlobale> {
  final _recherche = TextEditingController();
  Timer? _delai;
  var _numeroRecherche = 0;
  var _requete = '';
  var _charge = true;
  var _livres = <Book>[];
  var _actualites = <Map<String, dynamic>>[];
  var _membres = <Map<String, dynamic>>[];
  var _versets = <BibleHit>[];

  @override
  void initState() {
    super.initState();
    _chargerCatalogues();
  }

  @override
  void dispose() {
    _delai?.cancel();
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _chargerCatalogues() async {
    try {
      final lignes = await api.fetchLivres();
      var idLocal = 0;
      _livres = [
        for (final ligne in lignes) livreDepuisServeur(ligne, ++idLocal),
      ];
    } catch (_) {}
    try {
      _actualites = await api.fetchActualites();
    } catch (_) {}
    await BibleService.instance.load();
    if (mounted) setState(() => _charge = false);
  }

  void _surRequete(String v) {
    _delai?.cancel();
    _numeroRecherche++;
    // Lot 11 : 350 ms, réponses périmées écartées.
    _delai = Timer(const Duration(milliseconds: 350), () {
      if (!mounted) return;
      setState(() => _requete = v.trim());
      _chercher();
    });
  }

  Future<void> _chercher() async {
    final numero = ++_numeroRecherche;
    final q = _requete;
    if (q.length < 2) {
      if (mounted) setState(() => _membres = []);
      return;
    }
    _versets = BibleService.instance.search(currentLang, q).take(10).toList();
    if (q.length >= 3) {
      try {
        final membres = await api.chercherMembresParNomOuMatricule(q);
        if (!mounted || numero != _numeroRecherche) return;
        _membres = membres;
      } catch (_) {
        if (!mounted || numero != _numeroRecherche) return;
        _membres = [];
      }
    } else {
      _membres = [];
    }
    if (mounted) setState(() {});
  }

  List<Book> get _livresFiltres {
    final q = _requete.toLowerCase();
    if (q.isEmpty) return const [];
    final vus = <String>{};
    return [
      for (final b in _livres)
        if ((b.title.toLowerCase().contains(q) ||
                b.author.toLowerCase().contains(q)) &&
            vus.add('${b.title.toLowerCase()}|${b.author.toLowerCase()}'))
          b,
    ];
  }

  List<Map<String, dynamic>> get _actualitesFiltrees {
    final q = _requete.toLowerCase();
    if (q.isEmpty) return const [];
    final vus = <String>{};
    return [
      for (final a in _actualites)
        if (((a['titre'] ?? '').toString().toLowerCase().contains(q) ||
                (a['texte'] ?? '').toString().toLowerCase().contains(q)) &&
            vus.add((a['id'] ?? a['titre'] ?? '').toString()))
          a,
    ];
  }

  List<(String, VoidCallback)> get _actions {
    final q = _requete.toLowerCase();
    final role = widget.role ?? RoleCompte.membre;
    // Sans doublon : onglets de la pilule, Plus et Bureau
    // (dans Structure) exclus, titres dédupliqués, rôle
    // respecté comme dans les menus membre et admin.
    const exclus = {
      DestinationNouvelle.accueil,
      DestinationNouvelle.bible,
      DestinationNouvelle.camps,
      DestinationNouvelle.connexion,
      DestinationNouvelle.plus,
      DestinationNouvelle.bureau,
      DestinationNouvelle.messagerie,
      DestinationNouvelle.notifications,
    };
    final vus = <String>{};
    final toutes = <(String, VoidCallback)>[];
    void ajouter(String titre, VoidCallback action) {
      if (vus.add(titre.toLowerCase())) toutes.add((titre, action));
    }

    ajouter(
      'Visite guidée',
      () => Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => VisiteGuideePage(
              suite: Scaffold(
                  body: Center(
                      child: FilledButton(
                          onPressed: () => Navigator.of(context).pop(),
                          child: Text(tr('Retour')))))))),
    );
    for (final d in DestinationNouvelle.values) {
      if (exclus.contains(d)) continue;
      if (!destinationAutorisee(role, d)) continue;
      ajouter(d.titre, () => widget.onOuvrirDestination?.call(d));
    }
    if (q.isEmpty) return toutes.take(8).toList();
    return toutes.where((a) => a.$1.toLowerCase().contains(q)).toList();
  }

  @override
  Widget build(BuildContext context) {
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
        title: TextField(
          controller: _recherche,
          autofocus: true,
          onChanged: _surRequete,
          decoration: InputDecoration(
            hintText: tr('Rechercher une action, un verset, un membre'),
            hintStyle: TextStyle(color: CouleursTheme.doux(context)),
            prefixIcon: Icon(Icons.search, color: CouleursTheme.doux(context)),
            filled: true,
            fillColor: CouleursTheme.fondDoux(context),
            border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(999),
                borderSide: BorderSide(color: CouleursTheme.ligne(context))),
            enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(999),
                borderSide: BorderSide(color: CouleursTheme.ligne(context))),
            focusedBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(999),
                borderSide:
                    const BorderSide(color: PaletteNouvelle.bleu, width: 1.5)),
          ),
        ),
      ),
      body: ListView(
        padding: EdgeInsets.symmetric(
            horizontal: MediaQuery.sizeOf(context).width > 1080
                ? (MediaQuery.sizeOf(context).width - 1080) / 2 + 16
                : 16,
            vertical: 16),
        children: [
          if (_charge) const LinearProgressIndicator(),
          if (_actions.isNotEmpty)
            _Section(titre: tr('Actions'), enfants: [
              for (final a in _actions)
                ListTile(
                    title: Text(tr(a.$1),
                        style: TextStyle(color: CouleursTheme.encre(context))),
                    trailing: Icon(Icons.chevron_right,
                        color: CouleursTheme.doux(context)),
                    onTap: a.$2),
            ]),
          if (_livresFiltres.isNotEmpty)
            _Section(
              titre: tr('Livres'),
              enfants: [
                for (final livre in _livresFiltres)
                  ListTile(
                    title: Text(livre.title),
                    subtitle: Text(livre.author),
                    onTap: () => widget.onOuvrirLivre?.call(livre),
                  ),
              ],
            ),
          if (_membres.isNotEmpty)
            _Section(
              titre: tr('Membres'),
              enfants: [
                for (final membre in _membres)
                  ListTile(
                    title: Text((membre['nom_complet'] ?? '').toString()),
                    subtitle: Text([
                      (membre['matricule'] ?? '').toString(),
                      (membre['etablissement'] ?? '').toString(),
                    ].where((s) => s.isNotEmpty).join(' · ')),
                    onTap: () {
                      final id = (membre['id'] ?? '').toString();
                      if (id.isEmpty) return;
                      Navigator.of(context).push(
                        MaterialPageRoute(
                          builder: (_) => PageProfilConnexion(
                            service: widget.serviceConnexion,
                            membreId: id,
                          ),
                        ),
                      );
                    },
                  ),
              ],
            ),
          if (_versets.isNotEmpty)
            _Section(
              titre: 'Versets',
              enfants: [
                for (final hit in _versets)
                  ListTile(
                    title: Text(
                        '${BibleService.instance.bookName(currentLang, hit.book)} ${hit.chapter}, ${hit.verse}'),
                    subtitle: Text(hit.text,
                        maxLines: 2, overflow: TextOverflow.ellipsis),
                    onTap: () =>
                        widget.onOuvrirVerset?.call(hit.book, hit.chapter),
                  ),
              ],
            ),
          if (_actualitesFiltrees.isNotEmpty)
            _Section(
              titre: tr('Actualités'),
              enfants: [
                for (final actu in _actualitesFiltrees)
                  ListTile(
                    title: Text((actu['titre'] ?? '').toString()),
                    subtitle: Text((actu['texte'] ?? '').toString(),
                        maxLines: 2, overflow: TextOverflow.ellipsis),
                    onTap: widget.onOuvrirActualite,
                  ),
              ],
            ),
          if (_actions.isEmpty &&
              _livresFiltres.isEmpty &&
              _membres.isEmpty &&
              _versets.isEmpty &&
              _actualitesFiltrees.isEmpty)
            Padding(
              padding: EdgeInsets.only(top: 32),
              child: Text(tr('Aucun résultat.'), textAlign: TextAlign.center),
            ),
        ],
      ),
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({required this.titre, required this.enfants});
  final String titre;
  final List<Widget> enfants;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(titre,
            style: TextStyle(
                fontSize: 15,
                fontWeight: FontWeight.w800,
                color: CouleursTheme.encre(context))),
        const SizedBox(height: 4),
        ...enfants,
        const SizedBox(height: 16),
      ],
    );
  }
}
