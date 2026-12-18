// Découvrir des membres, lot 1 Connexion 2.0, salve 28 nov.
// 2026 : sans recherche, les membres les plus actifs du
// réseau ; avec recherche, par mot dès 1 lettre, comme la
// messagerie. Nom et établissement seulement, jamais de
// coordonnée. Suivre et ne plus suivre depuis la liste.
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:lucide_icons_flutter/lucide_icons.dart';

import 'modeles_connexion.dart';
import 'palette.dart';
import '../i18n.dart';
import 'smart.dart' show RetourEcrit;

class PageDecouvrir extends StatefulWidget {
  const PageDecouvrir({super.key, required this.service});
  final ServiceConnexion service;

  @override
  State<PageDecouvrir> createState() => _PageDecouvrirState();
}

class _PageDecouvrirState extends State<PageDecouvrir> {
  final _recherche = TextEditingController();
  List<MembreConnexion> _membres = [];
  var _chargement = true;
  var _enEchec = false;
  String _saisie = '';
  Timer? _delai;

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _delai?.cancel();
    _recherche.dispose();
    super.dispose();
  }

  Future<void> _charger({String? q}) async {
    setState(() {
      _enEchec = false;
      // Réessai ou première recherche, retour visible.
      if (_membres.isEmpty) _chargement = true;
    });
    try {
      final membres = await widget.service.chargerDecouvrir(q: q);
      if (!mounted) return;
      setState(() {
        _membres = membres;
        _chargement = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _chargement = false;
        _enEchec = true;
      });
    }
  }

  void _rechercherEnDirect(String q) {
    _delai?.cancel();
    setState(() => _saisie = q);
    if (q.trim().isEmpty) {
      _charger();
      return;
    }
    _delai = Timer(
      const Duration(milliseconds: 400),
      () => _charger(q: q.trim()),
    );
  }

  /// Sortie d'une recherche sans résultat, retour à la liste.
  void _effacerRecherche() {
    _delai?.cancel();
    _recherche.clear();
    setState(() => _saisie = '');
    _charger();
  }

  Future<void> _basculerSuivi(MembreConnexion m) async {
    try {
      if (m.suiviParMoi) {
        await widget.service.nePlusSuivre(m.id);
      } else {
        await widget.service.suivre(m.id);
      }
      if (!mounted) return;
      setState(() {
        _membres = _membres
            .map((x) => x.id == m.id ? x.avecSuivi(!m.suiviParMoi) : x)
            .toList();
      });
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Le suivi n’a pas pu être fait.'))),
      );
    }
  }

  String _initiales(String nom) {
    final mots =
        nom.trim().split(RegExp(r'\s+')).where((m) => m.isNotEmpty).toList();
    if (mots.isEmpty) return '?';
    if (mots.length == 1) return mots.first[0].toUpperCase();
    return (mots[0][0] + mots[1][0]).toUpperCase();
  }

  @override
  Widget build(BuildContext context) {
    final bordure = CouleursTheme.estSombre(context)
        ? PaletteNouvelle.ligneSombre
        : PaletteNouvelle.bordureForte;
    OutlineInputBorder contour(Color couleur, [double largeur = 1]) =>
        OutlineInputBorder(
          borderRadius: BorderRadius.circular(16),
          borderSide: BorderSide(color: couleur, width: largeur),
        );
    return Scaffold(
      backgroundColor: CouleursTheme.fond(context),
      appBar: AppBar(
        automaticallyImplyLeading: false,
        leadingWidth: 84,
        leading: ModalRoute.of(context)?.canPop == true
            ? RetourEcrit(onRetour: () => Navigator.of(context).maybePop())
            : null,
        title: Text(tr('Découvrir'),
            style: TextStyle(
                color: CouleursTheme.encre(context),
                fontWeight: FontWeight.w800)),
        backgroundColor: CouleursTheme.carte(context),
        foregroundColor: CouleursTheme.encre(context),
        elevation: 0,
        scrolledUnderElevation: 0,
        shape: Border(bottom: BorderSide(color: bordure)),
      ),
      body: ListView(
        padding: EdgeInsets.fromLTRB(
            MediaQuery.sizeOf(context).width > 1080
                ? (MediaQuery.sizeOf(context).width - 1080) / 2 + 16
                : 16,
            12,
            MediaQuery.sizeOf(context).width > 1080
                ? (MediaQuery.sizeOf(context).width - 1080) / 2 + 16
                : 16,
            24),
        children: [
          TextField(
            controller: _recherche,
            textInputAction: TextInputAction.search,
            onChanged: _rechercherEnDirect,
            style: TextStyle(color: CouleursTheme.encre(context)),
            decoration: InputDecoration(
              hintText: tr('Rechercher un membre…'),
              hintStyle: TextStyle(color: CouleursTheme.doux(context)),
              helperText:
                  tr('Dès 1 lettre, un prénom ou un mot du nom suffit.'),
              helperStyle: TextStyle(color: CouleursTheme.doux(context)),
              prefixIcon: Icon(LucideIcons.search,
                  color: CouleursTheme.accentIcone(context)),
              suffixIcon: _saisie.isEmpty
                  ? null
                  : IconButton(
                      tooltip: tr('Effacer la recherche'),
                      icon: Icon(LucideIcons.x,
                          color: CouleursTheme.encre(context)),
                      onPressed: _effacerRecherche,
                    ),
              border: contour(bordure),
              enabledBorder: contour(bordure),
              focusedBorder: contour(CouleursTheme.accentTexte(context), 1.5),
              filled: true,
              fillColor: CouleursTheme.carte(context),
            ),
          ),
          const SizedBox(height: 12),
          if (_chargement)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 24),
              child: Column(
                children: [
                  CircularProgressIndicator(
                      color: CouleursTheme.accentIcone(context)),
                  const SizedBox(height: 12),
                  Text(
                    tr('Chargement des membres…'),
                    style: TextStyle(color: CouleursTheme.doux(context)),
                  ),
                ],
              ),
            )
          else if (_enEchec)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 24),
              child: Column(
                children: [
                  Icon(LucideIcons.cloudOff,
                      size: 40, color: CouleursTheme.accentIcone(context)),
                  const SizedBox(height: 12),
                  Text(
                    tr('Les membres ne peuvent pas être chargés pour le moment.'),
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 15,
                      height: 1.4,
                    ),
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    alignment: WrapAlignment.center,
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      FilledButton(
                        onPressed: () => _charger(
                            q: _saisie.trim().isEmpty ? null : _saisie.trim()),
                        style: FilledButton.styleFrom(
                          backgroundColor: PaletteNouvelle.bleuFonce,
                          foregroundColor: Colors.white,
                          minimumSize: const Size(48, 48),
                        ),
                        child: Text(tr('Réessayer')),
                      ),
                      if (ModalRoute.of(context)?.canPop == true)
                        OutlinedButton(
                          onPressed: () => Navigator.of(context).maybePop(),
                          style: OutlinedButton.styleFrom(
                            foregroundColor: CouleursTheme.accentTexte(context),
                            side: BorderSide(
                                color: CouleursTheme.accentTexte(context)),
                            minimumSize: const Size(48, 48),
                          ),
                          child: Text(tr('Retour')),
                        ),
                    ],
                  ),
                ],
              ),
            )
          else if (_membres.isEmpty)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 24),
              child: Column(
                children: [
                  Container(
                    width: 60,
                    height: 60,
                    decoration: BoxDecoration(
                      color: CouleursTheme.pastille(context),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Icon(LucideIcons.users,
                        size: 28, color: CouleursTheme.accentIcone(context)),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    _saisie.trim().isEmpty
                        ? tr('Aucun membre pour le moment.')
                        : 'Aucun membre trouvé pour « ${_saisie.trim()} ».',
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                      height: 1.4,
                    ),
                  ),
                  if (_saisie.trim().isNotEmpty) ...[
                    const SizedBox(height: 16),
                    OutlinedButton(
                      key: const ValueKey('decouvrirEffacerRecherche'),
                      onPressed: _effacerRecherche,
                      style: OutlinedButton.styleFrom(
                        foregroundColor: CouleursTheme.accentTexte(context),
                        side: BorderSide(
                            color: CouleursTheme.accentTexte(context)),
                        minimumSize: const Size(48, 48),
                      ),
                      child: Text(tr('Effacer la recherche')),
                    ),
                  ],
                ],
              ),
            )
          else ...[
            if (_saisie.trim().isEmpty)
              Padding(
                padding: EdgeInsets.only(bottom: 8),
                child: Text(
                  tr('Membres à découvrir'),
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
            for (final m in _membres)
              Card(
                color: CouleursTheme.carte(context),
                elevation: 0,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: BorderSide(color: bordure),
                ),
                margin: const EdgeInsets.only(bottom: 8),
                child: ListTile(
                  leading: CircleAvatar(
                    backgroundColor: PaletteNouvelle.bleuFonce,
                    child: Text(
                      _initiales(m.nomComplet),
                      style: TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w800,
                      ),
                    ),
                  ),
                  title: Text(
                    m.nomComplet,
                    style: TextStyle(
                      color: CouleursTheme.encre(context),
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  subtitle: Text(
                    [
                      if (m.etablissementNom.isNotEmpty) m.etablissementNom,
                      '${m.nbPublications} ${tr('publications')}',
                      '${m.nbAbonnes} ${tr('abonnés')}',
                    ].join(' · '),
                    style: TextStyle(color: CouleursTheme.doux(context)),
                  ),
                  trailing: FilledButton(
                    onPressed: () => _basculerSuivi(m),
                    style: FilledButton.styleFrom(
                      backgroundColor: m.suiviParMoi
                          ? CouleursTheme.pastille(context)
                          : PaletteNouvelle.bleuFonce,
                      foregroundColor: m.suiviParMoi
                          ? CouleursTheme.encre(context)
                          : Colors.white,
                      side: m.suiviParMoi ? BorderSide(color: bordure) : null,
                      minimumSize: const Size(48, 48),
                      textStyle: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                    child: Text(m.suiviParMoi ? tr('Suivi') : tr('Suivre')),
                  ),
                ),
              ),
          ],
        ],
      ),
    );
  }
}
