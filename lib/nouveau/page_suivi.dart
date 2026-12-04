// Parrainage & Prières, écran dédié de la maquette Espace
// structure, 1er déc. 2026, phase 5 du lot « tout conforme ».
// Remplace PageSuivi sur l'entrée « Suivi » du tiroir et de
// la coquille : même contenu réorganisé selon la maquette,
// mêmes flux serveur (GET /parrainages, GET et POST
// /demandes-priere), aucune donnée inventée.
// Maquette, mot pour mot : une seule carte « Filiation
// spirituelle » regroupant « Mon parrain » et « Mes filleuls »
// avec le compteur réel du serveur ; carte « Nouvelle demande
// de prière » avec la zone « Écrire ma demande de prière
// confidentielle... » et le bouton « Envoyer » bleu nuit, le
// formulaire avant la liste « Mes demandes de prière » ;
// cartes de demande avec pastille verte « Reçue par
// l'intercession » et date. Le statut de la demande et la note
// de suivi du Bureau restent affichés sous le texte : la
// maquette ne les montre pas, ils ne sont pas supprimés.
// Les noms des filleuls ne sont plus listés un par un, la
// maquette ne montre que le compteur ; ils restent lus du
// serveur. Le parrain n'affiche plus « Baptisé » ni son
// statut, la maquette ne montre que son nom.
import 'package:flutter/material.dart';

import '../i18n.dart';
import 'modeles_t9.dart';
import 'palette.dart';
import 'service_t9.dart';

class PageParrainagePrieres extends StatefulWidget {
  const PageParrainagePrieres({super.key, required this.service});
  final ServiceT9 service;

  @override
  State<PageParrainagePrieres> createState() => _PageParrainagePrieresState();
}

class _PageParrainagePrieresState extends State<PageParrainagePrieres> {
  var _charge = false;
  var _enCours = false;
  final _texte = TextEditingController();

  @override
  void initState() {
    super.initState();
    _charger();
  }

  @override
  void dispose() {
    _texte.dispose();
    super.dispose();
  }

  Future<void> _charger() async {
    await widget.service.chargerSuivi();
    if (mounted) setState(() => _charge = true);
  }

  Future<void> _envoyer() async {
    final texte = _texte.text.trim();
    if (texte.isEmpty || _enCours) return;
    setState(() => _enCours = true);
    final ok = await widget.service.envoyerDemande(texte);
    if (!mounted) return;
    setState(() => _enCours = false);
    if (ok) {
      _texte.clear();
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(tr('Impossible pour le moment.'))),
      );
    }
  }

  /// Compteur réel du serveur, singulier et pluriel.
  String _compteurFilleuls(int n) =>
      '$n ${n == 1 ? tr('membre suivi') : tr('membres suivis')}';

  String _dateCourte(DateTime? date) {
    if (date == null) return '';
    final j = date.day.toString().padLeft(2, '0');
    final m = date.month.toString().padLeft(2, '0');
    return '$j/$m/${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final s = widget.service;
    if (!_charge) {
      return const Center(child: CircularProgressIndicator());
    }
    return ListView(
      padding: EdgeInsets.fromLTRB(
          16, 12, 16, 24 + MediaQuery.paddingOf(context).bottom),
      children: [
        _CarteMaquette(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(14, 12, 14, 9),
                child: Text(
                  tr('Filiation spirituelle'),
                  style: TextStyle(
                    fontSize: 15.7,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
              ),
              Divider(height: 1, color: CouleursTheme.ligne(context)),
              _LigneFiliation(
                libelle: tr('Mon parrain'),
                valeur: s.monParrain == null ||
                        s.monParrain!.nom.isEmpty
                    ? tr('À confirmer')
                    : s.monParrain!.nom,
              ),
              Divider(height: 1, color: CouleursTheme.ligne(context)),
              _LigneFiliation(
                libelle: tr('Mes filleuls'),
                valeur: _compteurFilleuls(s.filleuls.length),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        _CarteMaquette(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  tr('Nouvelle demande de prière'),
                  style: TextStyle(
                    fontSize: 15.7,
                    fontWeight: FontWeight.w800,
                    color: CouleursTheme.encre(context),
                  ),
                ),
                const SizedBox(height: 10),
                TextField(
                  controller: _texte,
                  maxLines: 3,
                  decoration: InputDecoration(
                    hintText: tr(
                        tr('Écrire ma demande de prière confidentielle...')),
                    filled: true,
                    fillColor: Colors.white,
                    border: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide:
                          const BorderSide(color: Color(0xFFCBD5E1)),
                    ),
                    enabledBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide:
                          const BorderSide(color: Color(0xFFCBD5E1)),
                    ),
                    focusedBorder: OutlineInputBorder(
                      borderRadius: BorderRadius.circular(12),
                      borderSide: const BorderSide(
                          color: PaletteNouvelle.bleuNuit),
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                FilledButton(
                  style: FilledButton.styleFrom(
                    backgroundColor: PaletteNouvelle.bleuNuit,
                  ),
                  onPressed: _enCours ? null : _envoyer,
                  child: Text(tr('Envoyer')),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        _TitreSectionMaquette(tr('Mes demandes de prière')),
        if (s.demandes.isEmpty)
          _CarteMaquette(
            child: Padding(
              padding:
                  const EdgeInsets.symmetric(horizontal: 14, vertical: 16),
              child: Text(
                tr('Aucune demande pour le moment.'),
                style: TextStyle(
                    color: CouleursTheme.doux(context), fontSize: 14.7),
              ),
            ),
          )
        else
          for (final d in s.demandes)
            _CarteDemande(demande: d, date: _dateCourte(d.date)),
      ],
    );
  }
}

/// Carte blanche de la maquette : rayon 16, bordure #E5E9F0,
/// ombre légère.
class _CarteMaquette extends StatelessWidget {
  const _CarteMaquette({required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        border: Border.all(color: CouleursTheme.ligne(context)),
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0D0D1B3E),
            blurRadius: 3,
            offset: Offset(0, 1),
          ),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: child,
    );
  }
}

/// Ligne clé-valeur de la carte Filiation, maquette :
/// libellé gris, valeur encre en gras.
class _LigneFiliation extends StatelessWidget {
  const _LigneFiliation({required this.libelle, required this.valeur});
  final String libelle;
  final String valeur;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
      child: Row(
        children: [
          Expanded(
            child: Text(
              libelle,
              style:
                  TextStyle(color: CouleursTheme.doux(context), fontSize: 14.7),
            ),
          ),
          const SizedBox(width: 12),
          Flexible(
            child: Text(
              valeur,
              textAlign: TextAlign.right,
              style: TextStyle(
                fontWeight: FontWeight.w700,
                color: CouleursTheme.encre(context),
                fontSize: 14.7,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Titre de section de la maquette : capitales, 12,8 px,
/// graisse 800, souligné or 26 px, gris #475569.
class _TitreSectionMaquette extends StatelessWidget {
  const _TitreSectionMaquette(this.texte);
  final String texte;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(2, 2, 2, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            tr(texte).toUpperCase(),
            style: const TextStyle(
              color: Color(0xFF475569),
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

/// Carte de demande, maquette : pastille verte et date en
/// haut, texte dessous. Le statut et la note de suivi du
/// Bureau restent en dessous, en petit gris : la maquette
/// ne les montre pas, ils ne sont pas supprimés.
class _CarteDemande extends StatelessWidget {
  const _CarteDemande({required this.demande, required this.date});
  final DemandeSuivi demande;
  final String date;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: _CarteMaquette(
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 9, vertical: 3),
                    decoration: BoxDecoration(
                      color: const Color(0xFFCCFBF1),
                      borderRadius: BorderRadius.circular(7),
                    ),
                    child: Text(
                      tr('Reçue par l\'intercession'),
                      style: const TextStyle(
                        fontSize: 11.8,
                        fontWeight: FontWeight.w800,
                        color: Color(0xFF0F766E),
                      ),
                    ),
                  ),
                  if (date.isNotEmpty) ...[
                    const SizedBox(width: 6),
                    Text(
                      date,
                      style: TextStyle(
                          color: CouleursTheme.doux(context), fontSize: 12.5),
                    ),
                  ],
                ],
              ),
              const SizedBox(height: 8),
              Text(
                demande.texte,
                style: TextStyle(
                    color: CouleursTheme.encre(context), fontSize: 14.7),
              ),
              const SizedBox(height: 4),
              Text(
                libelleStatutDemande(demande.statut),
                style: TextStyle(
                    color: CouleursTheme.doux(context), fontSize: 12.5),
              ),
              if (demande.noteSuivi.isNotEmpty) ...[
                const SizedBox(height: 4),
                Text(
                  demande.noteSuivi,
                  style: TextStyle(
                      color: CouleursTheme.doux(context), fontSize: 12.5),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}
